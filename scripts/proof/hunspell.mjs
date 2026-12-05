// Zero-dependency Hunspell (.aff / .dic) spellcheck engine for Node 24.
// Uses reverse-stemming against parsed PFX / SFX rules and bounded edit-distance suggestions.

/** Parse a flag string according to Hunspell FLAG mode: default (1-char), long (2-char), num (comma), UTF-8. */
function parseFlags(raw, mode) {
  if (!raw) return [];
  if (mode === 'num') return raw.split(',').filter(Boolean);
  if (mode === 'long') {
    const out = [];
    for (let i = 0; i < raw.length; i += 2) out.push(raw.slice(i, i + 2));
    return out;
  }
  if (mode === 'UTF-8') return [...raw];
  return raw.split('');
}

/** Compile a Hunspell condition (e.g. ".", "[^aeiou]y", "e") into a prefix or suffix RegExp, cached per dictionary. */
function compileCond(cond, isPrefix, cache) {
  if (!cond || cond === '.') return null;
  const key = (isPrefix ? 'P:' : 'S:') + cond;
  if (cache.has(key)) return cache.get(key);
  let rx;
  try {
    rx = isPrefix ? new RegExp('^' + cond) : new RegExp(cond + '$');
  } catch {
    rx = null;
  }
  cache.set(key, rx);
  return rx;
}

/**
 * Load a Hunspell dictionary from `.aff` and `.dic` text strings.
 * @param {string} affText
 * @param {string} dicText
 */
export function loadDictionary(affText, dicText) {
  let flagMode = 'default';
  let forbiddenFlag = null;
  let keepCaseFlag = null;
  let tryChars = 'abcdefghijklmnopqrstuvwxyz';
  let afExpected = null;
  /** 1-indexed Hunspell AF flag alias table: afAliases[aliasNum] = string[] of flags. */
  const afAliases = [null];
  const iconvChar = new Map();
  const iconvMulti = [];
  const oconvSmall = [];
  let oconvUseNfc = false;
  let oconvCount = 0;
  const condCache = new Map();
  const pfxByAdd = new Map();
  const sfxByAdd = new Map();
  const pfxCrossByAdd = new Map();
  const sfxCrossByAdd = new Map();
  let maxPfxLen = 0;
  let maxSfxLen = 0;
  let maxPfxCrossLen = 0;
  let maxSfxCrossLen = 0;
  let pfxCrossRules = 0;
  let sfxCrossRules = 0;

  const pushBucket = (map, key, rule) => {
    const groups = map.get(key);
    if (!groups) {
      map.set(key, [{ strip: rule.strip, rules: [rule] }]);
      return;
    }
    for (let i = 0; i < groups.length; i++) {
      if (groups[i].strip === rule.strip) {
        groups[i].rules.push(rule);
        return;
      }
    }
    groups.push({ strip: rule.strip, rules: [rule] });
  };

  const affLines = affText.split(/\r?\n/);
  const blocks = new Map();
  const affixRuleLines = [];
  for (const rawLine of affLines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const c0 = line.charCodeAt(0);
    if ((c0 === 80 || c0 === 83) && (line.startsWith('PFX') || line.startsWith('SFX'))) {
      affixRuleLines.push(line);
      continue;
    }
    const parts = line.split(/\s+/);
    const cmd = parts[0];
    if (cmd === 'FLAG' && parts[1]) flagMode = parts[1];
    else if (cmd === 'FORBIDDENWORD' && parts[1]) forbiddenFlag = parts[1];
    else if (cmd === 'KEEPCASE' && parts[1]) keepCaseFlag = parts[1];
    else if (cmd === 'TRY' && parts[1]) tryChars = parts[1];
    else if (cmd === 'AF' && parts[1]) {
      if (afExpected === null && /^\d+$/.test(parts[1])) {
        afExpected = Number(parts[1]);
      } else {
        afAliases.push(parseFlags(parts[1], flagMode));
      }
    } else if (cmd === 'ICONV' && parts.length >= 3 && !/^\d+$/.test(parts[1])) {
      const from = parts[1];
      const to = parts[2] === '0' ? '' : parts[2];
      if (from.length === 1) iconvChar.set(from, to);
      else iconvMulti.push([from, to]);
    } else if (cmd === 'OCONV' && parts.length >= 3 && !/^\d+$/.test(parts[1])) {
      oconvCount++;
      const from = parts[1];
      const to = parts[2] === '0' ? '' : parts[2];
      if (oconvCount <= 256) oconvSmall.push([from, to]);
      else oconvUseNfc = true;
    }
  }

  /** Map<word, Set<flag> | null> */
  const roots = new Map();
  const usedFlags = new Set();
  const forbidden = new Set();
  const keepCase = new Set();
  const dicLines = dicText.split(/\r?\n/);
  const startIdx = dicLines[0] && /^\d+\s*$/.test(dicLines[0].trim()) ? 1 : 0;

  for (let i = startIdx; i < dicLines.length; i++) {
    const line = dicLines[i].trim();
    if (!line || line.startsWith('#')) continue;
    // Strip optional morphological fields separated by tab/space after word[/flags].
    const token = line.split(/\s+/)[0];
    const slash = token.indexOf('/');
    const word = slash >= 0 ? token.slice(0, slash) : token;
    if (!word) continue;
    const rawFlags = slash >= 0 ? token.slice(slash + 1) : '';
    const flags = !rawFlags
      ? []
      : afAliases.length > 1 && /^\d+$/.test(rawFlags)
        ? (afAliases[Number(rawFlags)] ?? [])
        : parseFlags(rawFlags, flagMode);
    if (forbiddenFlag && flags.includes(forbiddenFlag)) {
      forbidden.add(word);
      continue;
    }
    if (keepCaseFlag && flags.includes(keepCaseFlag)) keepCase.add(word);
    for (let f = 0; f < flags.length; f++) usedFlags.add(flags[f]);
    if (!roots.has(word)) roots.set(word, flags.length ? new Set(flags) : null);
    else if (flags.length) {
      let set = roots.get(word);
      if (!set) {
        set = new Set();
        roots.set(word, set);
      }
      for (const f of flags) set.add(f);
    }
  }

  for (let i = 0; i < affixRuleLines.length; i++) {
    const parts = affixRuleLines[i].split(/\s+/);
    const cmd = parts[0];
    if ((cmd !== 'PFX' && cmd !== 'SFX') || parts.length < 4) continue;
    const flag = parts[1];
    if (!usedFlags.has(flag)) continue;
    if ((parts[2] === 'Y' || parts[2] === 'N') && /^\d+$/.test(parts[3])) {
      blocks.set(`${cmd}:${flag}`, { cmd, flag, cross: parts[2] === 'Y' });
    } else if (parts.length >= 5) {
      const header = blocks.get(`${cmd}:${flag}`);
      const cross = header?.cross ?? false;
      const strip = parts[2] === '0' ? '' : parts[2];
      const addRaw = parts[3].split('/')[0];
      const add = addRaw === '0' ? '' : addRaw;
      const cond = compileCond(parts[4], cmd === 'PFX', condCache);
      const rule = { flag, cross, strip, add, cond };
      if (cmd === 'PFX') {
        pushBucket(pfxByAdd, add, rule);
        if (add.length > maxPfxLen) maxPfxLen = add.length;
        if (cross) {
          pushBucket(pfxCrossByAdd, add, rule);
          pfxCrossRules++;
          if (add.length > maxPfxCrossLen) maxPfxCrossLen = add.length;
        }
      } else {
        pushBucket(sfxByAdd, add, rule);
        if (add.length > maxSfxLen) maxSfxLen = add.length;
        if (cross) {
          pushBucket(sfxCrossByAdd, add, rule);
          sfxCrossRules++;
          if (add.length > maxSfxCrossLen) maxSfxCrossLen = add.length;
        }
      }
    }
  }

  const buildAffixTrie = (byAdd, reverse) => {
    const root = { next: null, groups: null };
    for (const [add, groups] of byAdd) {
      if (!add) continue;
      let node = root;
      if (reverse) {
        for (let i = add.length - 1; i >= 0; i--) {
          const code = add.charCodeAt(i);
          if (!node.next) node.next = new Map();
          let child = node.next.get(code);
          if (!child) {
            child = { next: null, groups: null };
            node.next.set(code, child);
          }
          node = child;
        }
      } else {
        for (let i = 0; i < add.length; i++) {
          const code = add.charCodeAt(i);
          if (!node.next) node.next = new Map();
          let child = node.next.get(code);
          if (!child) {
            child = { next: null, groups: null };
            node.next.set(code, child);
          }
          node = child;
        }
      }
      node.groups = groups;
    }
    return root;
  };

  const sfxEmpty = (sfxByAdd.get('') ?? []).filter((g) => g.strip !== '');
  const pfxEmpty = (pfxByAdd.get('') ?? []).filter((g) => g.strip !== '');
  const sfxTrie = buildAffixTrie(sfxByAdd, true);
  const pfxTrie = buildAffixTrie(pfxByAdd, false);
  const sfxCrossEmpty = sfxCrossByAdd.get('') ?? null;
  const pfxCrossEmpty = pfxCrossByAdd.get('') ?? null;
  const sfxCrossTrie = buildAffixTrie(sfxCrossByAdd, true);
  const pfxCrossTrie = buildAffixTrie(pfxCrossByAdd, false);

  const hasIconv = iconvChar.size > 0 || iconvMulti.length > 0;

  const applyIconv = (word) => {
    if (!hasIconv) return word;
    let out = word;
    if (iconvChar.size > 0) {
      let changed = false;
      let buf = '';
      for (let i = 0; i < out.length; i++) {
        const ch = out[i];
        const repl = iconvChar.get(ch);
        if (repl !== undefined) {
          if (!changed) {
            buf = out.slice(0, i);
            changed = true;
          }
          buf += repl;
        } else if (changed) {
          buf += ch;
        }
      }
      if (changed) out = buf;
    }
    for (let i = 0; i < iconvMulti.length; i++) {
      if (out.indexOf(iconvMulti[i][0]) >= 0) out = out.replaceAll(iconvMulti[i][0], iconvMulti[i][1]);
    }
    return out;
  };

  const applyOconv = (word) => {
    if (oconvUseNfc) return word.normalize('NFC');
    let out = word;
    for (let i = 0; i < oconvSmall.length; i++) {
      out = out.replaceAll(oconvSmall[i][0], oconvSmall[i][1]);
    }
    return out;
  };

  const largeAffixTable = pfxCrossByAdd.size + sfxCrossByAdd.size > 4000 || pfxCrossRules * sfxCrossRules > 100_000;

  const matchGroups = (base, groups, isPrefix) => {
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      const stem = isPrefix ? group.strip + base : base + group.strip;
      const flags = roots.get(stem);
      if (!flags) continue;
      const rules = group.rules;
      for (let k = 0; k < rules.length; k++) {
        const rule = rules[k];
        if (flags.has(rule.flag) && (!rule.cond || rule.cond.test(stem))) return true;
      }
    }
    return false;
  };

  const matchCrossSuffixes = (noPref, pRules) => {
    const checkSfxGroups = (sBase, sGroups) => {
      for (let j = 0; j < sGroups.length; j++) {
        const sGroup = sGroups[j];
        const stem = sBase + sGroup.strip;
        const flags = roots.get(stem);
        if (!flags) continue;
        let sMatch = false;
        const sRules = sGroup.rules;
        for (let k = 0; k < sRules.length; k++) {
          const sRule = sRules[k];
          if (flags.has(sRule.flag) && (!sRule.cond || sRule.cond.test(stem))) {
            sMatch = true;
            break;
          }
        }
        if (!sMatch) continue;
        for (let k = 0; k < pRules.length; k++) {
          const pRule = pRules[k];
          if (flags.has(pRule.flag) && (!pRule.cond || pRule.cond.test(stem))) return true;
        }
      }
      return false;
    };
    if (sfxCrossEmpty && checkSfxGroups(noPref, sfxCrossEmpty)) return true;
    const npLen = noPref.length;
    const scLim = maxSfxCrossLen < npLen ? maxSfxCrossLen : npLen;
    let node = sfxCrossTrie;
    for (let sLen = 1; sLen <= scLim; sLen++) {
      node = node.next?.get(noPref.charCodeAt(npLen - sLen));
      if (!node) break;
      if (node.groups && checkSfxGroups(noPref.slice(0, npLen - sLen), node.groups)) return true;
    }
    return false;
  };

  const checkExact = (word, allowCross = true) => {
    if (forbidden.has(word)) return false;
    if (roots.has(word)) return true;

    const wLen = word.length;
    if (sfxEmpty.length && matchGroups(word, sfxEmpty, false)) return true;
    const sLim = maxSfxLen < wLen ? maxSfxLen : wLen;
    let sNode = sfxTrie;
    for (let len = 1; len <= sLim; len++) {
      sNode = sNode.next?.get(word.charCodeAt(wLen - len));
      if (!sNode) break;
      if (sNode.groups && matchGroups(word.slice(0, wLen - len), sNode.groups, false)) return true;
    }

    if (pfxEmpty.length && matchGroups(word, pfxEmpty, true)) return true;
    const pLim = maxPfxLen < wLen ? maxPfxLen : wLen;
    let pNode = pfxTrie;
    for (let len = 1; len <= pLim; len++) {
      pNode = pNode.next?.get(word.charCodeAt(len - 1));
      if (!pNode) break;
      if (pNode.groups && matchGroups(word.slice(len), pNode.groups, true)) return true;
    }

    if (allowCross && pfxCrossByAdd.size && sfxCrossByAdd.size) {
      if (pfxCrossEmpty) {
        for (let i = 0; i < pfxCrossEmpty.length; i++) {
          const pGroup = pfxCrossEmpty[i];
          if (matchCrossSuffixes(pGroup.strip + word, pGroup.rules)) return true;
        }
      }
      const pcLim = maxPfxCrossLen < wLen ? maxPfxCrossLen : wLen;
      let pcNode = pfxCrossTrie;
      for (let pLen = 1; pLen <= pcLim; pLen++) {
        pcNode = pcNode.next?.get(word.charCodeAt(pLen - 1));
        if (!pcNode) break;
        if (!pcNode.groups) continue;
        const rest = word.slice(pLen);
        const pGroups = pcNode.groups;
        for (let i = 0; i < pGroups.length; i++) {
          const pGroup = pGroups[i];
          if (matchCrossSuffixes(pGroup.strip + rest, pGroup.rules)) return true;
        }
      }
    }
    return false;
  };

  const ELISION_PREFIX = /^(?:[ldncsjmt]|qu|un|dell|all|nell|sull|dall|gl|b|m)'(.+)$/i;
  const correctCache = new Map();

  const checkWord = (rawWord, allowCross = true) => {
    const word = applyIconv(rawWord);
    if (!word) return true;
    const checkForms = (w) => {
      if (checkExact(w, allowCross)) return true;
      const lower = w.indexOf('İ') >= 0 ? w.replaceAll('İ', 'i').toLowerCase() : w.toLowerCase();
      if (lower !== w && !keepCase.has(lower) && checkExact(lower, allowCross)) return true;
      const firstUp = w[0].toUpperCase();
      if (firstUp !== w[0] || lower !== w) {
        const title = firstUp + lower.slice(1);
        if (title !== w && !keepCase.has(title) && checkExact(title, allowCross)) return true;
      }
      return false;
    };
    if (checkForms(word)) return true;
    const asciiApos = word.indexOf('’') >= 0 ? word.replaceAll('’', "'") : word;
    if (asciiApos !== word && checkForms(asciiApos)) return true;
    if (asciiApos.indexOf("'") >= 0) {
      const elided = ELISION_PREFIX.exec(asciiApos);
      if (elided && elided[1].length >= 1 && checkWord(elided[1], allowCross)) return true;
    }
    if (asciiApos.indexOf('-') >= 0) {
      const parts = asciiApos.split('-').filter(Boolean);
      if (parts.length > 1 && parts.every((part) => checkWord(part, allowCross))) return true;
    }
    return false;
  };

  const correct = (rawWord) => {
    const cached = correctCache.get(rawWord);
    if (cached !== undefined) return cached;
    const ok = checkWord(rawWord, true);
    if (correctCache.size < 200_000) correctCache.set(rawWord, ok);
    return ok;
  };

  const add = (word) => {
    if (!word) return;
    correctCache.clear();
    if (!roots.has(word)) roots.set(word, null);
    const converted = applyIconv(word);
    if (converted && !roots.has(converted)) roots.set(converted, null);
  };

  const suggest = (rawWord, max = 3) => {
    const word = applyIconv(rawWord).replaceAll('’', "'");
    const out = [];
    const seen = new Set();
    const allowCross = !largeAffixTable;
    const chars = [...new Set([...tryChars, ...word.replaceAll('İ', 'i').toLowerCase()])]
      .filter((c) => c !== '-' && c !== "'" && c !== '’')
      .slice(0, 32);
    const isCaselessPlain =
      word.indexOf("'") < 0 &&
      word.indexOf('-') < 0 &&
      word.toLowerCase() === word &&
      word.toUpperCase() === word &&
      chars.every((c) => c.toLowerCase() === c && c.toUpperCase() === c);
    const checkCand = isCaselessPlain
      ? (cand) => {
          const w = hasIconv ? applyIconv(cand) : cand;
          return !w || checkExact(w, allowCross);
        }
      : (cand) => checkWord(cand, allowCross);
    const push = (cand) => {
      if (!seen.has(cand) && checkCand(cand)) {
        seen.add(cand);
        out.push(applyOconv(cand));
      }
    };
    // Edit distance 1: deletions, transpositions, replacements, insertions.
    for (let i = 0; i < word.length && out.length < max; i++) {
      push(word.slice(0, i) + word.slice(i + 1));
      if (i + 1 < word.length) push(word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2));
      for (const ch of chars) {
        if (ch !== word[i]) push(word.slice(0, i) + ch + word.slice(i + 1));
        push(word.slice(0, i) + ch + word.slice(i));
        if (out.length >= max) break;
      }
    }
    for (const ch of chars) {
      if (out.length >= max) break;
      push(word + ch);
    }
    return out.slice(0, max);
  };

  const stats = () => ({ roots: roots.size, flagMode });

  return { correct, suggest, add, stats };
}
