'use strict';

// The pages worth finding in a search. The sitemap, the server and the build's
// prerender (scripts/prerender.mjs) all read this one list.
const fs = require('node:fs');
const path = require('node:path');
const { slugOfClay } = require('./body/clay-slug');
const { materialSlug } = require('./material-slug');
const { REFERENCE_LANGUAGES } = require('./regions/languages');

/**
 * A page for each standard material (lib/catalog/data/materials.ndjson), /materials/ferro-frit-3134,
 * in the order of the file. The client's page reads the same file, and the
 * tests check that every address is its own.
 * @type {ReadonlyArray<string>}
 */
const MATERIAL_PAGES = fs
  .readFileSync(path.join(__dirname, 'catalog', 'data', 'materials.ndjson'), 'utf8')
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => '/materials/' + materialSlug(JSON.parse(line).name));

/**
 * Standard commercial and reference clay pages (/clays/<slug>) and each clay's native market language
 * (`clay.lang`, defaulting to `'en'`). Each clay page is prerendered and indexed only in its native language
 * so clay-specific catalog prose is never multiplied across 104 translations (docs/adr/0032-clays-and-clay-bodies.md).
 */
const CLAY_ENTRIES = fs
  .readFileSync(path.join(__dirname, '..', 'data', 'clays.ndjson'), 'utf8')
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => {
    const record = JSON.parse(line);
    return { page: '/clays/' + slugOfClay(record), lang: record.lang || 'en' };
  });
/** @type {ReadonlyArray<string>} */
const CLAY_PAGES = CLAY_ENTRIES.map((e) => e.page);
const CLAY_PAGE_LANG = new Map(CLAY_ENTRIES.map((e) => [e.page, e.lang]));
const CLAY_PAGE_SET = new Set(CLAY_PAGES);

/** Public clay tools & directories translated in the `clay` Transloco scope. */
const CLAY_TOOL_PAGES = ['/clays', '/shrinkage', '/vitrification', '/materials/compare'];
const CLAY_TOOL_SET = new Set(CLAY_TOOL_PAGES);

const famous = require('./famous-glazes');
/** The published famous glazes (lib/famous-glazes.js), read once. */
const PUBLISHED_GLAZES = famous.publishedGlazes();

/**
 * The famous glazes' pages: /famous-glazes and /famous-glazes/<slug> for each published glaze, or none
 * at all while none is published (docs/famous-glazes.md). An unpublished glaze's address is no page (404).
 * @type {ReadonlyArray<string>}
 */
const FAMOUS_GLAZE_PAGES = famous.famousGlazePages(PUBLISHED_GLAZES);

/** @type {ReadonlyArray<string>} */
const PUBLIC_PAGES = [
  '/',
  '/guides',
  '/guides/glazing-basics',
  '/guides/making-a-glaze',
  '/guides/safe-mixing',
  '/guides/home-safety',
  '/guides/firing',
  '/guides/clay-and-glaze-fit',
  '/guides/learn-with-john-britt',
  '/guides/teaching-glaze-calculation',
  '/cones',
  '/shrinkage',
  '/vitrification',
  '/clays',
  ...CLAY_PAGES,
  '/materials',
  '/materials/compare',
  ...MATERIAL_PAGES,
  ...FAMOUS_GLAZE_PAGES,
  '/advice',
  '/about',
  '/privacy',
  '/terms',
  '/assistants'
];

/**
 * Public pages that search engines are given in English alone: the companion to
 * John Britt's course, whose videos are in English. Each language's address
 * names the English as canonical, is noindex, and has no hreflang
 * (server/lib/pages.ts). The guide has no other copy at all (scripts/i18n-check.mjs).
 * @type {ReadonlyArray<string>}
 */
const ENGLISH_ONLY_PAGES = ['/guides/learn-with-john-britt'];

/**
 * Guides written for some languages first, by page: the languages they are
 * translated into (English, the source, first). In any other language the page
 * shows the English with the usual notice (client/app/pages/guides/guide-text.ts
 * reads the English where there is no copy), and search engines are given the
 * translated addresses alone, as for REFERENCE_PAGES: the others name the
 * English as canonical and are noindex. A test keeps each list in step with the
 * guide's files. Add a language here when its copy is written.
 * @type {Readonly<Record<string, ReadonlyArray<string>>>}
 */
const PARTLY_TRANSLATED_PAGES = {};

/**
 * The reference pages with a copy per language: the cone chart and the list of
 * materials. In a language that is not in REFERENCE_LANGUAGES
 * (lib/regions/languages.js) they show the English with a notice, and search
 * engines are given the English address alone, as for ENGLISH_ONLY_PAGES. A
 * material's own page (MATERIAL_PAGES) is the same, and more besides
 * (materialTranslatedIn).
 * @type {ReadonlyArray<string>}
 */
const REFERENCE_PAGES = ['/cones', '/materials'];
const MATERIAL_PAGE_SET = new Set(MATERIAL_PAGES);
const FAMOUS_PAGE_SET = new Set(FAMOUS_GLAZE_PAGES);

/** Whether a page has a copy in each of REFERENCE_LANGUAGES alone: the reference pages and each material's. */
const isReferencePage = (page) => REFERENCE_PAGES.includes(page) || MATERIAL_PAGE_SET.has(page);

const i18nDir = (scope) => {
  const src = path.join(__dirname, '..', 'client', 'public', 'i18n', scope);
  if (fs.existsSync(src)) return src;
  return path.join(__dirname, '..', 'dist', 'glazecalc', 'browser', 'i18n', scope);
};
const RECORDS = i18nDir('records');
/** Each standard material's words that a translation must have, by its page: its notes, hazards and "Theoretical formula". */
let materialTexts;
/** The keys each language's records/ has, by language; null where the file cannot be read. */
const recordKeys = new Map();

/**
 * Whether a material's page is translated for search in a language: every note and
 * hazard of the material (and "Theoretical formula") has a translation in
 * records/<code>.json, so no English stands in for any of them. English is. The
 * check needs records/, which the build has and the server's image does not: where
 * the file cannot be read the answer is yes, and the build's own list of the pages
 * it found in English (materialFallback) decides.
 * @param {string} page
 * @param {string} code
 * @returns {boolean}
 */
function materialTranslatedIn(page, code) {
  if (code === 'en' || !MATERIAL_PAGE_SET.has(page)) return true;
  if (!materialTexts) {
    const { textKey } = require('./regions/languages');
    materialTexts = new Map();
    for (const line of fs
      .readFileSync(path.join(__dirname, 'catalog', 'data', 'materials.ndjson'), 'utf8')
      .split(/\r?\n/)
      .filter(Boolean)) {
      const material = JSON.parse(line);
      const notes = Array.isArray(material.notes) ? material.notes : material.notes ? [material.notes] : [];
      const texts = [...notes, material.hazards];
      if (material.source?.name === 'Theoretical formula') texts.push(material.source.name);
      materialTexts.set(
        '/materials/' + materialSlug(material.name),
        texts.filter((text) => typeof text === 'string' && text.trim()).map(textKey)
      );
    }
  }
  if (!recordKeys.has(code)) {
    try {
      recordKeys.set(
        code,
        new Set(Object.keys(JSON.parse(fs.readFileSync(path.join(RECORDS, code + '.json'), 'utf8'))))
      );
    } catch {
      recordKeys.set(code, null);
    }
  }
  const keys = recordKeys.get(code);
  return !keys || (materialTexts.get(page) ?? []).every((key) => keys.has(key));
}

const FAMOUS_SCOPE = i18nDir('famous');
/** The famous scope's keys by language; null where the file cannot be read. */
const famousKeys = new Map();
const keysOf = (code) => {
  if (!famousKeys.has(code)) {
    try {
      famousKeys.set(
        code,
        new Set(Object.keys(JSON.parse(fs.readFileSync(path.join(FAMOUS_SCOPE, code + '.json'), 'utf8'))))
      );
    } catch {
      famousKeys.set(code, null);
    }
  }
  return famousKeys.get(code);
};

/**
 * Whether a famous glaze's page (or their index) is translated for search in a language: every message
 * of the famous scope (client/public/i18n/famous/) and the glaze's own words (glazeTranslatedIn) are.
 * English is. Without the English scope file (the server's image has none) the scope is taken as
 * translated and the glaze's own words decide. Other pages: yes.
 * @param {string} page
 * @param {string} code
 * @param {ReadonlyArray<any>} [glazes]
 * @returns {boolean}
 */
function famousTranslatedIn(page, code, glazes = PUBLISHED_GLAZES) {
  if (code === 'en' || !page.startsWith(famous.INDEX_PAGE)) return true;
  const english = keysOf('en');
  if (english) {
    const theirs = keysOf(code);
    if (!theirs) return false;
    for (const key of english) if (!theirs.has(key)) return false;
  }
  const slug = page.slice(famous.INDEX_PAGE.length + 1);
  const shown = slug ? glazes.filter((glaze) => glaze.slug === slug) : glazes;
  return shown.every((glaze) => famous.glazeTranslatedIn(glaze, code));
}

/** The file the prerender writes the material pages it found in English into, beside the pages. */
const MATERIAL_FALLBACK_FILE = path.join(__dirname, '..', 'dist', 'glazecalc', 'prerendered', 'material-fallback.json');
let fallback;

/**
 * The material pages the build rendered with English standing in, by language
 * ({ de: ['/materials/silica'] }; scripts/prerender.mjs): empty without the file.
 * Read once; the pages are fixed for the life of the process.
 * @returns {Readonly<Record<string, ReadonlyArray<string>>>}
 */
function materialFallback() {
  if (fallback === undefined) {
    try {
      fallback = Object.freeze(JSON.parse(fs.readFileSync(MATERIAL_FALLBACK_FILE, 'utf8')));
    } catch {
      fallback = Object.freeze({});
    }
  }
  return fallback;
}

const CLAY_SCOPE = i18nDir('clay');
const clayKeys = new Map();
const clayKeysOf = (code) => {
  if (!clayKeys.has(code)) {
    try {
      const readFlat = (obj, prefix = '', into = new Set()) => {
        for (const [k, v] of Object.entries(obj)) {
          const name = prefix ? prefix + '.' + k : k;
          if (v && typeof v === 'object') readFlat(v, name, into);
          else into.add(name);
        }
        return into;
      };
      clayKeys.set(code, readFlat(JSON.parse(fs.readFileSync(path.join(CLAY_SCOPE, code + '.json'), 'utf8'))));
    } catch {
      clayKeys.set(code, null);
    }
  }
  return clayKeys.get(code);
};

/** Native market language of a /clays/:slug page (e.g. 'de', 'ja', 'en'), or null for any other page. */
const clayLanguageOf = (page) => CLAY_PAGE_LANG.get(page) ?? null;

/** Whether the `clay` Transloco scope is completely translated in `code` (English always is). */
function clayScopeTranslated(code) {
  if (code === 'en') return true;
  const english = clayKeysOf('en');
  if (!english) return false;
  const theirs = clayKeysOf(code);
  if (!theirs) return false;
  for (const key of english) if (!theirs.has(key)) return false;
  return true;
}

/** Whether a clay tool/directory page is translated for search in `code`. */
const clayTranslatedIn = (page, code) => !CLAY_TOOL_SET.has(page) || clayScopeTranslated(code);

/**
 * Whether a public page has no copy in a language that search engines should
 * read: ENGLISH_ONLY_PAGES in every language; a /clays/:slug page in any language
 * other than its native market language; a clay tool page not yet translated in `code`;
 * REFERENCE_PAGES and the material pages in a language not yet translated; and a material's
 * page in a language that lacks a translation of any of its notes and hazards, or that the build
 * found English in (materialFallback). Such a page is still drawn for readers.
 * @param {string} page
 * @param {string} code
 * @param {ReadonlyArray<string>} [reference]
 * @param {Readonly<Record<string, ReadonlyArray<string>>>} [fallback]
 * @returns {boolean}
 */
const englishOnlyIn = (page, code, reference = REFERENCE_LANGUAGES, fallback = materialFallback()) =>
  ENGLISH_ONLY_PAGES.includes(page) ||
  (CLAY_PAGE_SET.has(page) && clayLanguageOf(page) !== code) ||
  (CLAY_TOOL_SET.has(page) && !clayTranslatedIn(page, code)) ||
  (page in PARTLY_TRANSLATED_PAGES && !PARTLY_TRANSLATED_PAGES[page].includes(code)) ||
  (FAMOUS_PAGE_SET.has(page) && !famousTranslatedIn(page, code)) ||
  (isReferencePage(page) && !reference.includes(code)) ||
  (MATERIAL_PAGE_SET.has(page) &&
    code !== 'en' &&
    (!materialTranslatedIn(page, code) || (fallback[code] ?? []).includes(page)));

/**
 * The languages a page is prerendered in, of those given:
 * - /clays/:slug -> only its native market language (clayLanguageOf)
 * - clay tool pages -> only languages where the `clay` scope is translated
 * - reference/material pages -> REFERENCE_LANGUAGES
 * - all others -> every live language given.
 * @param {string} page
 * @param {ReadonlyArray<string>} codes
 * @param {ReadonlyArray<string>} [reference]
 * @returns {string[]}
 */
const prerenderLanguages = (page, codes, reference = REFERENCE_LANGUAGES) => {
  const nativeClay = clayLanguageOf(page);
  if (nativeClay) return codes.filter((code) => code === nativeClay);
  if (CLAY_TOOL_SET.has(page)) return codes.filter((code) => clayTranslatedIn(page, code));
  return isReferencePage(page) ? codes.filter((code) => reference.includes(code)) : [...codes];
};

/**
 * Where a prerendered page is kept, under dist/glazecalc/prerendered, with
 * slashes: / in German is de/index.html, and /guides/firing is de/guides/firing.html.
 * @param {string} code
 * @param {string} page
 * @returns {string}
 */
const prerenderedFile = (code, page) => code + (page === '/' ? '/index' : page) + '.html';

module.exports = {
  PUBLIC_PAGES,
  ENGLISH_ONLY_PAGES,
  PARTLY_TRANSLATED_PAGES,
  FAMOUS_GLAZE_PAGES,
  REFERENCE_PAGES,
  MATERIAL_PAGES,
  CLAY_PAGES,
  CLAY_TOOL_PAGES,
  clayLanguageOf,
  clayScopeTranslated,
  clayTranslatedIn,
  famousTranslatedIn,
  MATERIAL_FALLBACK_FILE,
  englishOnlyIn,
  isReferencePage,
  materialFallback,
  materialTranslatedIn,
  prerenderedFile,
  prerenderLanguages
};
