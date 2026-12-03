// Tier 2 deterministic audit: English prose leaks, false friends, safety negation parity,
// confusable-pair contamination, UI length fit, and non-safety famous-glaze figure warnings.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { numbersIn } from '../i18n-check.mjs';
import { stripIcu, stripMarkdownProse } from './spellcheck.mjs';
import { translatedSurfaces } from './surfaces.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
export const RULES_PATH = path.join(import.meta.dirname, 'false-friends.json');

const ENGLISH_STOPWORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'that',
  'this',
  'from',
  'are',
  'was',
  'were',
  'have',
  'has',
  'had',
  'your',
  'you',
  'not',
  'never',
  'always',
  'when',
  'where',
  'which',
  'while',
  'before',
  'after',
  'should',
  'must',
  'may',
  'can',
  'could',
  'would',
  'will',
  'only',
  'use',
  'using',
  'used',
  'into',
  'than',
  'then',
  'about',
  'between',
  'under',
  'over',
  'such',
  'other',
  'each',
  'every',
  'all',
  'any'
]);

const ENGLISH_PROHIBITION = /\b(?:never|do\s+not|don['’]t|must\s+not|mustn['’]t)\b/i;

const SHORT_UI_KEY =
  /^(?:nav|titles|firingFields|unity)\.|(?:\.(?:save|cancel|delete|close|back|next|done|add|edit|remove|label|title))$/;

const normalizePercent = (text) =>
  text.replace(/(\d)\s*(?:wt|vol|mol)?\s*(?:percent|%)\b/gi, '$1 %').replace(/(\d)\s*(?:wt|vol|mol)%/gi, '$1 %');

const stripPctUnit = (n) => n.replace(/\s*%$/, '');

/** Load false-friends & negation rule definitions. */
export function loadRules(rulesPath = RULES_PATH) {
  return JSON.parse(readFileSync(rulesPath, 'utf8'));
}

/**
 * Detect probable untranslated English leaks in a translated record.
 * @param {{ surface: string, scope?: string, key: string, language: string, english: string, translated: string, label: string }} rec
 * @param {Set<string>} allowSet
 */
export function detectEnglishLeak(rec, allowSet) {
  if (!rec.english || rec.english.length < 24) return null;
  // Poison-centre names (safety scope) and bibliographic Sources sections intentionally keep original names/titles.
  if (
    rec.scope === 'safety' ||
    rec.key === 'names' ||
    rec.key === 'origin' ||
    rec.key === 'sources' ||
    rec.key === 'poison.online'
  ) {
    return null;
  }
  const plainTr = (rec.surface === 'guide' ? stripMarkdownProse(rec.translated) : stripIcu(rec.translated)).trim();
  const plainEn = (rec.surface === 'guide' ? stripMarkdownProse(rec.english) : stripIcu(rec.english)).trim();
  if (!plainTr || !plainEn || plainTr.length < 18) return null;
  if (plainTr === plainEn && !allowSet.has(plainEn) && /[a-z]{4,}/i.test(plainEn)) {
    return `${rec.label}: identical to English source (${plainTr.slice(0, 60)})`;
  }
  // Check for runs of >= 5 consecutive ASCII words containing at least 3 English stopwords.
  const withoutQuotesOrEn = plainTr.replace(/"[^"]*"|«[^»]*»|「[^」]*」|\([^)]*\)/g, ' ');
  for (const run of withoutQuotesOrEn.matchAll(/\b[A-Za-z]{2,}(?:\s+[A-Za-z]{2,}){4,}/g)) {
    const words = run[0].toLowerCase().split(/\s+/);
    const stopHits = words.filter((w) => ENGLISH_STOPWORDS.has(w)).length;
    if (stopHits >= 3 && !words.every((w) => allowSet.has(w))) {
      return `${rec.label}: possible untranslated English prose ("${run[0].slice(0, 60)}")`;
    }
  }
  return null;
}

/**
 * Audit one language across all 4 surfaces for Tier 2 glossary, false-friend, leak, negation, and fit issues.
 */
export function auditLanguage(language, { root = ROOT, rulesPath = RULES_PATH } = {}) {
  const rules = loadRules(rulesPath);
  const allowSet = new Set((rules.englishLeakAllowlist ?? []).map((s) => s.toLowerCase()));
  const negMarkers = rules.negationMarkers?.[language] ?? null;
  const falseFriends = (rules.falseFriends ?? [])
    .filter((f) => f.language === language)
    .map((f) => ({ ...f, rx: new RegExp(f.forbiddenPattern, 'iu') }));
  const contaminationRules = (rules.contamination ?? [])
    .filter((c) => c.language === language)
    .map((c) => ({ ...c, rx: new RegExp(c.pattern, 'iu') }));

  const englishLeaks = [];
  const falseFriendHits = [];
  const negationWarnings = [];
  const contaminationHits = [];
  const lengthWarnings = [];
  const famousFigureWarnings = [];

  for (const rec of translatedSurfaces({ root, language })) {
    const leak = detectEnglishLeak(rec, allowSet);
    if (leak) englishLeaks.push(leak);

    for (const ff of falseFriends) {
      if (ff.englishIncludes && !rec.english.toLowerCase().includes(ff.englishIncludes.toLowerCase())) continue;
      if (ff.englishExcludes && rec.english.toLowerCase().includes(ff.englishExcludes.toLowerCase())) continue;
      if (ff.rx.test(rec.translated)) {
        falseFriendHits.push(`${rec.label}: ${ff.message}`);
      }
    }

    for (const contam of contaminationRules) {
      const m = contam.rx.exec(rec.translated);
      if (m && !rec.english.toLowerCase().includes(m[0].toLowerCase())) {
        contaminationHits.push(`${rec.label}: ${contam.message} ("${m[0]}")`);
      }
    }

    if (rec.isSafety && negMarkers && ENGLISH_PROHIBITION.test(rec.english)) {
      const lowerTr = rec.translated.toLowerCase();
      const hasNeg = negMarkers.some((marker) => lowerTr.includes(marker.toLowerCase()));
      if (!hasNeg) {
        negationWarnings.push(
          `${rec.label}: English has a safety prohibition, but no expected negation marker matched`
        );
      }
    }

    if (rec.surface === 'i18n-json' && SHORT_UI_KEY.test(rec.key) && rec.english.length >= 4) {
      const plainTr = stripIcu(rec.translated).trim();
      const plainEn = stripIcu(rec.english).trim();
      if (plainTr.length > 30 && plainTr.length > plainEn.length * 2.8) {
        lengthWarnings.push(`${rec.label}: UI label length ${plainTr.length} > 2.8x English (${plainEn.length})`);
      }
    }

    if (rec.surface === 'famous-glaze' && rec.key !== 'names' && rec.key !== 'period' && rec.key !== 'safety') {
      const eN = numbersIn(normalizePercent(rec.english), 'en').map(stripPctUnit);
      const tN = numbersIn(normalizePercent(rec.translated), language).map(stripPctUnit);
      if (eN.join('|') !== tN.join('|')) {
        famousFigureWarnings.push(`${rec.label}: figures differ (${eN.join(', ')} vs ${tN.join(', ')})`);
      }
    }
  }

  return {
    language,
    englishLeaks,
    falseFriends: falseFriendHits,
    negationWarnings,
    contamination: contaminationHits,
    lengthWarnings,
    famousFigureWarnings
  };
}
