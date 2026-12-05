// Unified corpus reader across Glazecalc's five translated surfaces:
// 1. i18n-json: client/public/i18n/**/<lang>.json (14 scopes)
// 2. guide: client/public/i18n/guides/<guide>/<lang>.md (6 translated guides, per segment)
// 3. famous-glaze: data/famous-glazes/<slug>.json (published glazes, localized fields)
// 4. mail: server/i18n/mail/<lang>.json (account emails)
// 5. material-names: data/material-names.json (localized generic standard material names & aliases)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { ENGLISH_ONLY_GUIDES, guideSegments } from '../i18n-fingerprints.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const { LIVE_LANGUAGES } = createRequire(import.meta.url)('../../lib/regions/languages.js');

export const FAMOUS_PROSE_FIELDS = ['names', 'origin', 'period', 'summary', 'safety'];
export const FAMOUS_NOTE_PATHS = [
  ['firing', 'note'],
  ['recipe', 'note'],
  ['analysis', 'note'],
  ['leadFree', 'note']
];

/** Flatten a nested JSON object into dotted key -> string pairs. */
export function flattenMessages(messages, prefix = '', into = {}) {
  for (const [key, value] of Object.entries(messages)) {
    const name = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) flattenMessages(value, name, into);
    else into[name] = value;
  }
  return into;
}

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

const SAFETY_RECORD_HINT =
  /\b(?:hazard|warning|danger|toxic|poison|silica|quartz|dust|respirator|lead|cadmium|fume|vapor|vapour|ventilation|protective|mask|skin|eye|inhale|swallow|burn|fire)\b/i;

/** Whether a surface/key/english text carries safety or security consequences. */
export function isSafetyEntry(surface, scopeOrSlug, key, english = '') {
  if (surface === 'guide') return scopeOrSlug === 'home-safety' || scopeOrSlug === 'safe-mixing';
  if (surface === 'mail') return true;
  if (surface === 'famous-glaze') return key === 'safety';
  if (surface === 'material-names') {
    return /\b(?:Lead|Litharge|Barium|Bichromate|Cryolite|Silica|Slaked Lime|Borax|Boric|Fluorspar)\b/i.test(key);
  }
  if (scopeOrSlug === 'safety' || scopeOrSlug === 'regions') return true;
  if (scopeOrSlug === 'account' && key.includes('lead')) return true;
  if (scopeOrSlug === 'recipe' && /^(?:checks\.|lead|replaceLead|limits\.)/.test(key)) return true;
  if (scopeOrSlug === 'guides' && /^(?:poison|silica|food)\./.test(key)) return true;
  if (scopeOrSlug === 'records' && SAFETY_RECORD_HINT.test(english)) return true;
  return false;
}

/** Collect `{ scope: { lang: path } }` for client/public/i18n JSON files. */
export function jsonScopeFiles(i18nDir) {
  const files = {};
  if (!existsSync(i18nDir)) return files;
  for (const entry of readdirSync(i18nDir, { recursive: true })) {
    const file = String(entry).replaceAll('\\', '/');
    if (!file.endsWith('.json')) continue;
    const scope = path.posix.dirname(file) === '.' ? '' : path.posix.dirname(file);
    (files[scope] ??= {})[path.posix.basename(file, '.json')] = path.join(i18nDir, file);
  }
  return files;
}

/**
 * Iterate translated records across all 4 surfaces.
 * @param {{ root?: string, language?: string, surface?: string }} [options]
 */
export function* translatedSurfaces({ root = ROOT, language, surface } = {}) {
  const i18nDir = path.join(root, 'client', 'public', 'i18n');
  const mailDir = path.join(root, 'server', 'i18n', 'mail');
  const famousDir = path.join(root, 'data', 'famous-glazes');
  const materialNamesFile = path.join(root, 'data', 'material-names.json');
  const want = (kind) => !surface || surface === kind;

  if (want('i18n-json')) {
    for (const [scope, languages] of Object.entries(jsonScopeFiles(i18nDir))) {
      const english = languages.en ? flattenMessages(readJson(languages.en)) : {};
      for (const [lang, file] of Object.entries(languages)) {
        if (lang === 'en' || (language && lang !== language)) continue;
        const messages = flattenMessages(readJson(file));
        for (const [key, translated] of Object.entries(messages)) {
          if (typeof translated !== 'string') continue;
          const enText = typeof english[key] === 'string' ? english[key] : '';
          yield {
            surface: 'i18n-json',
            scope: scope || 'app',
            file: path.relative(root, file).replaceAll('\\', '/'),
            label: `${scope || 'app'} ${lang} ${key}`,
            key,
            language: lang,
            english: enText,
            translated,
            isSafety: isSafetyEntry('i18n-json', scope || 'app', key, enText)
          };
        }
      }
    }
  }

  if (want('guide')) {
    const guidesDir = path.join(i18nDir, 'guides');
    if (existsSync(guidesDir)) {
      for (const entry of readdirSync(guidesDir, { withFileTypes: true }).filter((e) => e.isDirectory())) {
        if (ENGLISH_ONLY_GUIDES.includes(entry.name)) continue;
        const folder = path.join(guidesDir, entry.name);
        const enFile = path.join(folder, 'en.md');
        const enSegments = existsSync(enFile) ? guideSegments(readFileSync(enFile, 'utf8')) : [];
        const enById = new Map(enSegments.map((s) => [s.id, s.text]));
        for (const file of readdirSync(folder).filter((n) => n.endsWith('.md') && n !== 'en.md')) {
          const lang = path.basename(file, '.md');
          if (language && lang !== language) continue;
          const full = path.join(folder, file);
          for (const seg of guideSegments(readFileSync(full, 'utf8'))) {
            if (seg.english) continue;
            const segId = seg.id || 'intro';
            const enText = enById.get(seg.id) ?? '';
            yield {
              surface: 'guide',
              scope: entry.name,
              file: path.relative(root, full).replaceAll('\\', '/'),
              label: `guides/${entry.name}/${file} ${segId}`,
              key: segId,
              language: lang,
              english: enText,
              translated: seg.text,
              isSafety: isSafetyEntry('guide', entry.name, segId, enText)
            };
          }
        }
      }
    }
  }

  if (want('famous-glaze') && existsSync(famousDir)) {
    for (const file of readdirSync(famousDir)
      .filter((n) => n.endsWith('.json'))
      .sort()) {
      const full = path.join(famousDir, file);
      const glaze = readJson(full);
      if (glaze.published !== true) continue;
      const slug = glaze.slug ?? path.basename(file, '.json');
      const maps = [
        ...FAMOUS_PROSE_FIELDS.map((field) => [field, glaze[field]]),
        ...FAMOUS_NOTE_PATHS.map(([parent, child]) => [`${parent}.${child}`, glaze[parent]?.[child]])
      ];
      for (const [field, map] of maps) {
        if (!map || typeof map !== 'object') continue;
        const enText = typeof map.en === 'string' ? map.en : '';
        for (const [lang, translated] of Object.entries(map)) {
          if (lang === 'en' || (language && lang !== language)) continue;
          if (typeof translated !== 'string') continue;
          yield {
            surface: 'famous-glaze',
            scope: slug,
            file: path.relative(root, full).replaceAll('\\', '/'),
            label: `famous-glazes/${slug} ${lang} ${field}`,
            key: field,
            language: lang,
            english: enText,
            translated,
            isSafety: isSafetyEntry('famous-glaze', slug, field, enText)
          };
        }
      }
    }
  }

  if (want('mail') && existsSync(mailDir)) {
    const enPath = path.join(mailDir, 'en.json');
    const enFlat = existsSync(enPath) ? flattenMessages(readJson(enPath)) : {};
    for (const file of readdirSync(mailDir)
      .filter((n) => n.endsWith('.json') && n !== 'en.json')
      .sort()) {
      const lang = path.basename(file, '.json');
      if (language && lang !== language) continue;
      const full = path.join(mailDir, file);
      const trFlat = flattenMessages(readJson(full));
      for (const [key, translated] of Object.entries(trFlat)) {
        if (typeof translated !== 'string') continue;
        const enText = typeof enFlat[key] === 'string' ? enFlat[key] : '';
        yield {
          surface: 'mail',
          scope: 'mail',
          file: path.relative(root, full).replaceAll('\\', '/'),
          label: `mail ${lang} ${key}`,
          key,
          language: lang,
          english: enText,
          translated,
          isSafety: true
        };
      }
    }
  }

  if (want('material-names') && existsSync(materialNamesFile)) {
    const byLang = readJson(materialNamesFile);
    for (const [lang, materials] of Object.entries(byLang)) {
      if (lang === 'en' || (language && lang !== language)) continue;
      if (!materials || typeof materials !== 'object') continue;
      for (const [enName, entry] of Object.entries(materials)) {
        if (!entry || typeof entry !== 'object') continue;
        const safety = isSafetyEntry('material-names', 'material-names', enName, enName);
        if (typeof entry.name === 'string' && entry.name.trim()) {
          yield {
            surface: 'material-names',
            scope: 'material-names',
            file: 'data/material-names.json',
            label: `material-names ${lang} ${enName}.name`,
            key: `${enName}.name`,
            language: lang,
            english: enName,
            translated: entry.name,
            isSafety: safety
          };
        }
        if (Array.isArray(entry.aliases) && entry.aliases.length > 0) {
          const joined = entry.aliases.filter((a) => typeof a === 'string' && a.trim()).join('; ');
          if (joined) {
            yield {
              surface: 'material-names',
              scope: 'material-names',
              file: 'data/material-names.json',
              label: `material-names ${lang} ${enName}.aliases`,
              key: `${enName}.aliases`,
              language: lang,
              english: enName,
              translated: joined,
              isSafety: safety
            };
          }
        }
      }
    }
  }
}

/** Non-English live language codes from lib/regions/languages.js. */
export function nonEnglishLiveLanguages() {
  return LIVE_LANGUAGES.filter((code) => code !== 'en');
}
