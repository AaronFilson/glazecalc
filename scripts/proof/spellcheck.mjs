// Tier 1 lexical & optional LanguageTool proofing for Glazecalc translations.
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { TYPE, parse } from '@formatjs/icu-messageformat-parser';
import { loadDictionary } from './hunspell.mjs';
import { DEFAULT_CACHE_DIR, loadRegistry } from './fetch-dictionaries.mjs';
import { parseGlossary } from './parse-glossary.mjs';
import { translatedSurfaces } from './surfaces.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const require = createRequire(import.meta.url);
const { SUPPLIERS } = require('../../lib/regions/suppliers.js');

const DEFAULT_ALLOW_TERMS = [
  'Glazecalc',
  'Orton',
  'Seger',
  'Skutt',
  'Ferro',
  'Digitalfire',
  'Glazy',
  'OSHA',
  'HSE',
  'NIOSH',
  'EPA',
  'FDA',
  'EU',
  'EEC',
  'CEE',
  'EWG',
  'REACH',
  'CLP',
  'GHS',
  'SDS',
  'PPE',
  'RCS',
  'TWA',
  'STEL',
  'OEL',
  'UMF',
  'SG',
  'LOI',
  'COE',
  'XRF',
  'XRD',
  'ASTM',
  'ISO',
  'DIN',
  'EN',
  'CFR',
  'FFP2',
  'FFP3',
  'P100',
  'N95',
  'N99',
  'N100',
  'KN95',
  'KF94',
  'EPK',
  'OM4',
  'G2926B',
  '3134',
  '3124',
  '3110',
  '3195',
  '3249',
  'Passkey',
  'TOTP',
  'QR',
  'URL',
  'JSON',
  'CSV',
  'PDF',
  'MCP',
  'API',
  'OAuth',
  'OIDC',
  'GitHub',
  'Google',
  'Apple',
  'Microsoft',
  'Unicode',
  'CLDR',
  'UTC',
  'Kiln',
  'Sitter',
  'Stull',
  'Bartlett',
  'Bracker',
  'DynaTrol',
  'Potclays',
  'Laguna',
  'Mayco',
  'Hammill',
  'Gillespie',
  'Britt',
  'Leach',
  'Cardew',
  'Hesselberth',
  'Roy',
  'Dawson',
  'Au',
  'Zamek',
  'Colomban',
  'Iznik',
  'Oribe',
  'Celadon',
  'Tenmoku',
  'Pinatubo',
  'Jaipur',
  'Multan',
  'Kashan',
  'Longquan',
  'Sawankhalok',
  'Ababi',
  'Abuja',
  'Harlaa',
  'Ngongo',
  'Mbata',
  'Talavera',
  'Poblana',
  'Gzhel',
  'Shino',
  'Bát',
  'Tràng',
  'Dayao',
  'Lampang',
  'Jingdezhen',
  'Karatsu',
  'Mino',
  'Toki',
  'Arita',
  'Kyoto',
  'Gifu',
  'Mie',
  'Kongo',
  'Bangka',
  '福島',
  '長石',
  '紫金土',
  '登窯',
  '青織部',
  'et',
  'al',
  'arXiv',
  'abcde',
  'Aaron',
  'Filson',
  'Derek',
  'Zakin',
  'Motoyashiki',
  'Dereli',
  'Öztürk',
  'Labrincha',
  'Oliveira',
  'Katz',
  'Leal',
  'Sundari',
  'Yuko',
  'Boone',
  'Branco',
  'Cardew',
  'Kwali',
  'Ladi',
  'Hermann',
  'Freer',
  'Hopper',
  'Britt',
  'Glendale',
  'Charotar',
  'Shahdara',
  'Lahore',
  'Puebla',
  'Ibaraki',
  'Sukhothai',
  'Satchanalai',
  'Westerwald',
  'Netrokona',
  'Aksum',
  'İznik',
  "Bracker's",
  'Bracker’s',
  'Blackwattle',
  'Cock',
  'Superpax',
  'Vanderbilt',
  'Elementis',
  'keramikbedarf',
  'online.de',
  'Amazon',
  'Claude',
  'Gemini',
  'Cursor',
  'Copilot',
  'GitHub',
  'Google',
  'Anvisa',
  'mcp.json',
  'Antiveleni',
  'Giftnotruf',
  'antipoison',
  'Gendarmerie',
  'Sapeurs',
  'Pompiers',
  'Bomberos',
  'rạn',
  'kashigari',
  'burnay',
  'palayok',
  'azulejos',
  'fincan',
  'jebena',
  'porcelanato',
  'glost',
  'µg',
  'Bé',
  'pH',
  '耐火'
];

let cachedCatalogTokens = null;

/** Collect standard material, additive, and regional supplier proper names to allowlist automatically. */
function catalogAndSupplierTokens(root = ROOT) {
  if (cachedCatalogTokens && root === ROOT) return cachedCatalogTokens;
  const tokens = new Set(DEFAULT_ALLOW_TERMS);
  const ndjsonPaths = [
    path.join(root, 'lib', 'catalog', 'data', 'materials.ndjson'),
    path.join(root, 'lib', 'catalog', 'data', 'additives.ndjson')
  ];
  for (const file of ndjsonPaths) {
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      if (!line.trim()) continue;
      const rec = JSON.parse(line);
      for (const str of [rec.name, ...(rec.aliases ?? [])]) {
        for (const word of String(str).split(/[\s,/()]+/)) {
          if (word.length >= 2) tokens.add(word);
        }
      }
    }
  }
  for (const region of Object.values(SUPPLIERS ?? {})) {
    const shops = Array.isArray(region) ? region : (region?.shops ?? []);
    for (const shop of shops) {
      for (const word of String(shop.name ?? '').split(/[\s,/()]+/)) {
        if (word.length >= 2) tokens.add(word);
      }
    }
  }
  if (root === ROOT) cachedCatalogTokens = tokens;
  return tokens;
}

/** Build the combined allowlist for a language (catalog + glossary + committed allowlist file). */
export function buildAllowlist(language, { root = ROOT } = {}) {
  const allow = new Set(catalogAndSupplierTokens(root));
  const glossary = parseGlossary(language, path.join(root, 'docs', 'translations'));
  if (glossary) {
    for (const term of glossary.terms) {
      for (const variant of term.targetVariants) {
        for (const token of variant.split(/[\s,;/()]+/)) {
          if (token.length >= 2) allow.add(token);
        }
      }
    }
    for (const nt of glossary.neverTranslated) {
      for (const token of nt.split(/[\s,;/()]+/)) {
        if (token.length >= 2) allow.add(token);
      }
    }
  }
  const customFile = path.join(root, 'docs', 'translations', 'proof', 'allowlist', `${language}.txt`);
  if (existsSync(customFile)) {
    for (const line of readFileSync(customFile, 'utf8').split(/\r?\n/)) {
      const w = line.trim();
      if (w && !w.startsWith('#')) allow.add(w);
    }
  }
  return allow;
}

/** Extract plain prose from an ICU message without placeholders, `<en>` glosses, or tags. */
export function stripIcu(message) {
  const parts = [];
  const walk = (elements) => {
    for (const el of elements) {
      if (el.type === TYPE.literal) parts.push(el.value);
      else if (el.type === TYPE.tag) {
        if (el.value !== 'en') walk(el.children);
      } else if (el.type === TYPE.plural || el.type === TYPE.select) {
        for (const opt of Object.values(el.options)) walk(opt.value);
      }
    }
  };
  try {
    walk(parse(message));
    return parts.join(' ');
  } catch {
    return message;
  }
}

/** Strip Markdown directives, front matter keys, `{{...}}` tokens, code, and URLs before word segmentation. */
export function stripMarkdownProse(markdown) {
  let text = markdown;
  text = text.replace(/^---\n([\s\S]*?)\n---/m, (_, fm) =>
    fm.replace(/^(?:title|lead):\s*/gm, '').replace(/^lang:\s*\S+$/gm, '')
  );
  text = text.replace(/```[\s\S]*?```/g, ' ');
  text = text.replace(/`[^`]+`/g, ' ');
  text = text.replace(/\{\{[^}]*\}\}/g, ' ');
  text = text.replace(/\{#[\w-]+(?: lang=en)?\}/g, ' ');
  text = text.replace(
    /^(?::::(?:orton|sk|temperature)?|::(?:poison-lines|shops|silica-limit|food-limits|local-equivalents))$/gm,
    ' '
  );
  text = text.replace(/^(?:Table|Label):\s*/gm, '');
  text = text.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1');
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  text = text.replace(/https?:\/\/\S+/g, ' ');
  text = text.replace(/(?<![\p{L}\d])_([^_\n]+)_(?![\p{L}\d])/gu, '$1');
  return text;
}

const OXIDE_OR_CODE =
  /^(?:SiO2|Al2O3|B2O3|CaO|MgO|K2O|Na2O|Li2O|Fe2O3|TiO2|P2O5|PbO|ZnO|BaO|SrO|CuO|CoO|MnO|SnO2|ZrO2|Cr2O3|FeO|NiO|V2O5)$/;
const UNIT_OR_ALLCAPS = /^(?:mg|kg|mL|µm|mm|cm|ppm|kWh|lb|lbs|oz|wt|mol|vol|SK\d*|[A-Z]{2,5}\d*)$/;

/** Extract word-like tokens from a surface record using Intl.Segmenter. */
export function extractWords(text, language, surface = 'i18n-json') {
  let plain = surface === 'guide' ? stripMarkdownProse(text) : stripIcu(text);
  plain = plain
    .replace(/https?:\/\/\S+|\S+@\S+/g, ' ')
    .replace(/\b(?:[ldncsjmt]|dell|nell|all|sull|dall)['’](?=[A-Z]{2,})/gi, ' ')
    .replace(/(?:(?:[A-Z][a-z]?(?:[₀-₉]|\d)*){2,}|[A-Za-z]*[\d₀-₉]+[A-Za-z0-9₀-₉]*[%°℃℉]?)(?:[-'’]\p{L}{1,6})?/gu, ' ')
    .replace(/[₀-₉⁰-⁹]+/g, '');
  let segmenter;
  try {
    segmenter = new Intl.Segmenter(language, { granularity: 'word' });
  } catch {
    segmenter = new Intl.Segmenter('en', { granularity: 'word' });
  }
  const words = [];
  for (const seg of segmenter.segment(plain)) {
    if (!seg.isWordLike) continue;
    const w = seg.segment.replace(/^[\s\u00a0\u202f_]+|[\s\u00a0\u202f_]+$/g, '');
    if (w.length < 2) continue;
    if (/^\d+$/.test(w)) continue;
    if (OXIDE_OR_CODE.test(w) || UNIT_OR_ALLCAPS.test(w)) continue;
    words.push(w);
  }
  return words;
}

/**
 * Run Tier 1 Hunspell spellchecking for a language if its dictionary is cached in `.cache/dictionaries/<code>/`.
 * Optionally sends stripped prose to a local LanguageTool server (`languagetoolUrl`).
 */
export async function spellcheckLanguage(
  language,
  {
    root = ROOT,
    cacheDir = DEFAULT_CACHE_DIR,
    registryPath,
    languagetoolUrl = null,
    dictionary: injectedDict = null
  } = {}
) {
  const registry = loadRegistry(registryPath);
  const entry = registry[language];
  const spellcheckTier = entry?.tier ?? '1C';

  let dict = injectedDict;
  let dictionaryCached = !!injectedDict;
  if (!dict) {
    const affPath = path.join(cacheDir, language, 'index.aff');
    const dicPath = path.join(cacheDir, language, 'index.dic');
    if (existsSync(affPath) && existsSync(dicPath)) {
      dict = loadDictionary(readFileSync(affPath, 'utf8'), readFileSync(dicPath, 'utf8'));
      dictionaryCached = true;
    }
  }

  if (!dict) {
    return {
      language,
      spellcheckTier,
      dictionaryCached: false,
      status: spellcheckTier === '1C' ? 'not-applicable' : 'missing-cache',
      totalWords: 0,
      probableTypos: [],
      unknownFrequent: [],
      languagetoolMatches: []
    };
  }

  const allow = buildAllowlist(language, { root });
  for (const w of allow) dict.add(w);

  const counts = new Map();
  const sampleLocation = new Map();
  let totalWords = 0;
  const ltProseChunks = [];

  for (const rec of translatedSurfaces({ root, language })) {
    if (rec.key === 'sources' || rec.key === 'names') continue;
    const words = extractWords(rec.translated, language, rec.surface);
    for (const w of words) {
      totalWords++;
      if (allow.has(w) || allow.has(w.toLowerCase())) continue;
      if (dict.correct(w)) continue;
      counts.set(w, (counts.get(w) ?? 0) + 1);
      if (!sampleLocation.has(w)) sampleLocation.set(w, rec.label);
    }
    if (languagetoolUrl && entry?.languagetool && (rec.surface === 'guide' || rec.translated.length > 80)) {
      ltProseChunks.push({
        label: rec.label,
        text: rec.surface === 'guide' ? stripMarkdownProse(rec.translated) : stripIcu(rec.translated)
      });
    }
  }

  const probableTypos = [];
  const unknownFrequent = [];
  for (const [word, count] of [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    const loc = sampleLocation.get(word) ?? '';
    if (count <= 3) {
      const suggestions = dict.suggest(word, 3);
      if (suggestions.length) {
        probableTypos.push({ word, count, suggestions, sample: loc });
        continue;
      }
    }
    unknownFrequent.push({ word, count, sample: loc });
  }

  const languagetoolMatches = [];
  if (languagetoolUrl && entry?.languagetool && ltProseChunks.length) {
    // Batch into ~8 KB requests to keep local LanguageTool fast.
    let batch = [];
    let chars = 0;
    const flush = async () => {
      if (!batch.length) return;
      const body = new URLSearchParams({
        language: entry.languagetool,
        text: batch.map((b) => b.text).join('\n\n')
      });
      try {
        const res = await fetch(`${languagetoolUrl.replace(/\/$/, '')}/v2/check`, {
          method: 'POST',
          body
        });
        if (res.ok) {
          const data = await res.json();
          for (const m of data.matches ?? []) {
            if (m.rule?.issueType === 'misspelling') continue;
            languagetoolMatches.push({
              ruleId: m.rule?.id ?? 'unknown',
              category: m.rule?.category?.id ?? '',
              message: m.message,
              context: m.context?.text ?? ''
            });
          }
        }
      } catch {
        // Ignore unreachable local LanguageTool unless explicitly surfaced.
      }
      batch = [];
      chars = 0;
    };
    for (const chunk of ltProseChunks) {
      if (chars + chunk.text.length > 8000) await flush();
      batch.push(chunk);
      chars += chunk.text.length + 2;
    }
    await flush();
  }

  return {
    language,
    spellcheckTier,
    dictionaryCached,
    status: probableTypos.length ? 'suspects' : 'clean',
    totalWords,
    probableTypos,
    unknownFrequent,
    languagetoolMatches
  };
}
