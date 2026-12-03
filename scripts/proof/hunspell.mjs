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

  const pushBucket = (map, key, rule) => {
    let list = map.get(key);
    if (!list) {
      list = [];
      map.set(key, list);
    }
    list.push(rule);
  };

  const affLines = affText.split(/\r?\n/);
  const blocks = new Map();
  for (const rawLine of affLines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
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
    } else if ((cmd === 'PFX' || cmd === 'SFX') && parts.length >= 4) {
      const flag = parts[1];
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
            if (add.length > maxPfxCrossLen) maxPfxCrossLen = add.length;
          }
        } else {
          pushBucket(sfxByAdd, add, rule);
          if (add.length > maxSfxLen) maxSfxLen = add.length;
          if (cross) {
            pushBucket(sfxCrossByAdd, add, rule);
            if (add.length > maxSfxCrossLen) maxSfxCrossLen = add.length;
          }
        }
      }
    }
  }

  /** Map<word, Set<flag> | null> */
  const roots = new Map();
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

  const applyIconv = (word) => {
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
      out = out.replaceAll(iconvMulti[i][0], iconvMulti[i][1]);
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

  const hasFlag = (stem, flag) => {
    const flags = roots.get(stem);
    return !!flags && flags.has(flag);
  };

  const largeAffixTable = pfxCrossByAdd.size + sfxCrossByAdd.size > 4000;

  const checkExact = (word, allowCross = true) => {
    if (forbidden.has(word)) return false;
    if (roots.has(word)) return true;

    const wLen = word.length;
    const sLim = maxSfxLen < wLen ? maxSfxLen : wLen;
    for (let len = 0; len <= sLim; len++) {
      const add = len === 0 ? '' : word.slice(wLen - len);
      const bucket = sfxByAdd.get(add);
      if (!bucket) continue;
      const base = len === 0 ? word : word.slice(0, wLen - len);
      for (let i = 0; i < bucket.length; i++) {
        const rule = bucket[i];
        const stem = base + rule.strip;
        if (!hasFlag(stem, rule.flag)) continue;
        if (!rule.cond || rule.cond.test(stem)) return true;
      }
    }

    const pLim = maxPfxLen < wLen ? maxPfxLen : wLen;
    for (let len = 0; len <= pLim; len++) {
      const add = len === 0 ? '' : word.slice(0, len);
      const bucket = pfxByAdd.get(add);
      if (!bucket) continue;
      const rest = len === 0 ? word : word.slice(len);
      for (let i = 0; i < bucket.length; i++) {
        const rule = bucket[i];
        const stem = rule.strip + rest;
        if (!hasFlag(stem, rule.flag)) continue;
        if (!rule.cond || rule.cond.test(stem)) return true;
      }
    }

    if (allowCross && pfxCrossByAdd.size && sfxCrossByAdd.size) {
      const pcLim = maxPfxCrossLen < wLen ? maxPfxCrossLen : wLen;
      for (let pLen = 0; pLen <= pcLim; pLen++) {
        const pAdd = pLen === 0 ? '' : word.slice(0, pLen);
        const pBucket = pfxCrossByAdd.get(pAdd);
        if (!pBucket) continue;
        const rest = pLen === 0 ? word : word.slice(pLen);
        for (let i = 0; i < pBucket.length; i++) {
          const pRule = pBucket[i];
          const noPref = pRule.strip + rest;
          const npLen = noPref.length;
          const scLim = maxSfxCrossLen < npLen ? maxSfxCrossLen : npLen;
          for (let sLen = 0; sLen <= scLim; sLen++) {
            const sAdd = sLen === 0 ? '' : noPref.slice(npLen - sLen);
            const sBucket = sfxCrossByAdd.get(sAdd);
            if (!sBucket) continue;
            const sBase = sLen === 0 ? noPref : noPref.slice(0, npLen - sLen);
            for (let j = 0; j < sBucket.length; j++) {
              const sRule = sBucket[j];
              const stem = sBase + sRule.strip;
              const flags = roots.get(stem);
              if (!flags || !flags.has(pRule.flag) || !flags.has(sRule.flag)) continue;
              if ((!pRule.cond || pRule.cond.test(stem)) && (!sRule.cond || sRule.cond.test(stem))) return true;
            }
          }
        }
      }
    }
    return false;
  };

  const ELISION_PREFIX = /^(?:[ldncsjmt]|qu|un|dell|all|nell|sull|dall|gl|b|m)'(.+)$/i;

  const correct = (rawWord, allowCross = true) => {
    const word = applyIconv(rawWord);
    if (!word) return true;
    const checkForms = (w) => {
      if (checkExact(w, allowCross)) return true;
      const lower = w.replaceAll('İ', 'i').toLowerCase();
      if (lower !== w && !keepCase.has(lower) && checkExact(lower, allowCross)) return true;
      const title = w[0].toUpperCase() + lower.slice(1);
      if (title !== w && !keepCase.has(title) && checkExact(title, allowCross)) return true;
      return false;
    };
    if (checkForms(word)) return true;
    const asciiApos = word.includes('’') ? word.replaceAll('’', "'") : word;
    if (asciiApos !== word && checkForms(asciiApos)) return true;
    const elided = ELISION_PREFIX.exec(asciiApos);
    if (elided && elided[1].length >= 1 && correct(elided[1], allowCross)) return true;
    if (asciiApos.includes('-')) {
      const parts = asciiApos.split('-').filter(Boolean);
      if (parts.length > 1 && parts.every((part) => correct(part, allowCross))) return true;
    }
    return false;
  };

  const add = (word) => {
    if (!word) return;
    if (!roots.has(word)) roots.set(word, null);
    const converted = applyIconv(word);
    if (converted && !roots.has(converted)) roots.set(converted, null);
  };

  const suggest = (rawWord, max = 3) => {
    const word = applyIconv(rawWord).replaceAll('’', "'");
    const out = [];
    const seen = new Set();
    const allowCross = !largeAffixTable;
    const push = (cand) => {
      if (!seen.has(cand) && correct(cand, allowCross)) {
        seen.add(cand);
        out.push(applyOconv(cand));
      }
    };
    const chars = [...new Set([...tryChars, ...word.replaceAll('İ', 'i').toLowerCase()])]
      .filter((c) => c !== '-' && c !== "'" && c !== '’')
      .slice(0, 32);
    // Edit distance 1: deletions, transpositions, replacements, insertions.
    for (let i = 0; i < word.length && out.length < max; i++) {
      push(word.slice(0, i) + word.slice(i + 1));
      if (i + 1 < word.length) push(word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2));
      for (const ch of chars) {
        push(word.slice(0, i) + ch + word.slice(i + 1));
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
