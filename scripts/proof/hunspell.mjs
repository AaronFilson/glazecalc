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

/** Compile a Hunspell condition (e.g. ".", "[^aeiou]y", "e") into a prefix or suffix RegExp. */
function compileCond(cond, isPrefix) {
  if (!cond || cond === '.') return null;
  try {
    return isPrefix ? new RegExp('^' + cond) : new RegExp(cond + '$');
  } catch {
    return null;
  }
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
  const iconv = [];
  const pfxByStart = new Map();
  const sfxByEnd = new Map();
  const pfxCross = [];
  const sfxCross = [];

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
    else if (cmd === 'ICONV' && parts.length >= 3 && !/^\d+$/.test(parts[1])) {
      iconv.push([parts[1], parts[2] === '0' ? '' : parts[2]]);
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
        const cond = compileCond(parts[4], cmd === 'PFX');
        const rule = { flag, cross, strip, add, cond };
        if (cmd === 'PFX') {
          const key = add ? add[0] : '';
          if (!pfxByStart.has(key)) pfxByStart.set(key, []);
          pfxByStart.get(key).push(rule);
          if (cross) pfxCross.push(rule);
        } else {
          const key = add ? add[add.length - 1] : '';
          if (!sfxByEnd.has(key)) sfxByEnd.set(key, []);
          sfxByEnd.get(key).push(rule);
          if (cross) sfxCross.push(rule);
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
    const flags = slash >= 0 ? parseFlags(token.slice(slash + 1), flagMode) : [];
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
    for (const [from, to] of iconv) out = out.replaceAll(from, to);
    return out;
  };

  const hasFlag = (stem, flag) => {
    const flags = roots.get(stem);
    return !!flags && flags.has(flag);
  };

  const checkExact = (word) => {
    if (forbidden.has(word)) return false;
    if (roots.has(word)) return true;

    const sfxBuckets = [sfxByEnd.get(''), word ? sfxByEnd.get(word[word.length - 1]) : null].filter(Boolean);
    for (const bucket of sfxBuckets) {
      for (const rule of bucket) {
        if (rule.add && !word.endsWith(rule.add)) continue;
        const stem = (rule.add ? word.slice(0, -rule.add.length) : word) + rule.strip;
        if (!hasFlag(stem, rule.flag)) continue;
        if (!rule.cond || rule.cond.test(stem)) return true;
      }
    }

    const pfxBuckets = [pfxByStart.get(''), word ? pfxByStart.get(word[0]) : null].filter(Boolean);
    for (const bucket of pfxBuckets) {
      for (const rule of bucket) {
        if (rule.add && !word.startsWith(rule.add)) continue;
        const stem = rule.strip + (rule.add ? word.slice(rule.add.length) : word);
        if (!hasFlag(stem, rule.flag)) continue;
        if (!rule.cond || rule.cond.test(stem)) return true;
      }
    }

    if (pfxCross.length && sfxCross.length) {
      for (const bucket of pfxBuckets) {
        for (const pRule of bucket) {
          if (!pRule.cross || (pRule.add && !word.startsWith(pRule.add))) continue;
          const noPref = pRule.strip + (pRule.add ? word.slice(pRule.add.length) : word);
          const sBuckets = [sfxByEnd.get(''), noPref ? sfxByEnd.get(noPref[noPref.length - 1]) : null].filter(Boolean);
          for (const sBucket of sBuckets) {
            for (const sRule of sBucket) {
              if (!sRule.cross || (sRule.add && !noPref.endsWith(sRule.add))) continue;
              const stem = (sRule.add ? noPref.slice(0, -sRule.add.length) : noPref) + sRule.strip;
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

  const correct = (rawWord) => {
    const word = applyIconv(rawWord);
    if (!word) return true;
    if (checkExact(word)) return true;
    const lower = word.toLowerCase();
    if (lower !== word && !keepCase.has(lower) && checkExact(lower)) return true;
    const title = word[0].toUpperCase() + word.slice(1).toLowerCase();
    if (title !== word && !keepCase.has(title) && checkExact(title)) return true;
    if (word.includes('-')) {
      const parts = word.split('-').filter(Boolean);
      if (parts.length > 1 && parts.every((part) => correct(part))) return true;
    }
    return false;
  };

  const add = (word) => {
    if (word && !roots.has(word)) roots.set(word, null);
  };

  const suggest = (rawWord, max = 3) => {
    const word = applyIconv(rawWord);
    const out = [];
    const seen = new Set();
    const push = (cand) => {
      if (!seen.has(cand) && correct(cand)) {
        seen.add(cand);
        out.push(cand);
      }
    };
    const chars = [...new Set([...tryChars, ...word.toLowerCase()])].slice(0, 40);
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
