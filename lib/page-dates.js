'use strict';

// When each public page in each language last changed what it says, for the
// sitemap's <lastmod> (server/lib/pages.ts). Search engines use lastmod only
// where it is honest, so a page's date is that of the newest commit to the
// files its words come from: its guide, its scope's messages in that
// language, the data it shows. A change to the app's code alone moves no date.
//
// The dates are worked out from git when the production image is built
// (scripts/page-dates.mjs, .github/workflows/publish.yml), into
// lib/page-dates.json, which is not committed. Without that file (a copy built
// anywhere else) the sitemap has no <lastmod>, as before.
const fs = require('node:fs');
const path = require('node:path');
const { materialSlug } = require('./material-slug');

const I18N = 'client/public/i18n/';

/**
 * Standard material pages (/materials/<slug>) whose record carries a physical data sheet or clay
 * material class, and therefore render messages from the `clay` scope (client/app/pages/materials/material-route.ts).
 */
const CLAY_MATERIAL_PAGES = new Set(
  fs
    .readFileSync(path.join(__dirname, 'catalog', 'data', 'materials.ndjson'), 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .flatMap((line) => {
      const record = JSON.parse(line);
      return record.sheet || record.traits?.materialClass ? ['/materials/' + materialSlug(record.name)] : [];
    })
);

const GUIDE_EXTRAS = {
  'glazing-basics': (scope) => [scope('regions'), 'lib/regions/food.js'],
  'making-a-glaze': (scope) => [scope('regions'), 'lib/regions/suppliers.js'],
  'safe-mixing': (scope) => [scope('regions'), 'lib/regions/workplace.js'],
  'home-safety': (scope) => [scope('safety'), 'lib/regions/safety.js'],
  'teaching-glaze-calculation': (scope) => [scope('regions'), 'lib/regions/suppliers.js', 'lib/regions/food.js']
};

/**
 * The files and folders whose change changes what a page says in a language,
 * as paths from the repository's root (a folder ends with /). The page's
 * title and description keys in client/public/i18n/<code>.json are tracked
 * separately (pageHeadKeys) so changes to unrelated UI strings do not move
 * every page's date.
 * @param {string} page
 * @param {string} code
 * @returns {string[]}
 */
function pageSources(page, code) {
  const scope = (name, ext = 'json') => `${I18N}${name}/${code}.${ext}`;
  if (page === '/materials/compare') {
    return [scope('clay'), scope('reference'), 'lib/catalog/data/materials.ndjson'];
  }
  // A material's page in its language: its labels, its notes and hazards, its clay data-sheet labels where it has one,
  // its localized generic name, and its line of the data.
  if (page.startsWith('/materials/'))
    return [
      scope('reference'),
      scope('records'),
      ...(CLAY_MATERIAL_PAGES.has(page) ? [scope('clay')] : []),
      'lib/catalog/data/materials.ndjson',
      ...(code !== 'en' ? ['data/material-names.json'] : [])
    ];
  if (page === '/clays' || page.startsWith('/clays/')) {
    return [scope('clay'), 'data/clays.ndjson'];
  }
  if (page === '/shrinkage' || page === '/vitrification') {
    return [scope('clay')];
  }
  // A famous glaze's page: its labels, its file, and the materials its recipe names; the index, all of them.
  if (page.startsWith('/famous-glazes/')) {
    const slug = page.slice('/famous-glazes/'.length);
    return [
      scope('famous'),
      scope('recipe'),
      `data/famous-glazes/${slug}.json`,
      'lib/catalog/data/materials.ndjson',
      'lib/catalog/data/additives.ndjson'
    ];
  }
  if (page === '/famous-glazes') return [scope('famous'), 'data/famous-glazes/'];
  if (page.startsWith('/guides/')) {
    const slug = page.slice('/guides/'.length);
    const extras = GUIDE_EXTRAS[slug]?.(scope) ?? [];
    return [scope(`guides/${slug}`, 'md'), scope('guides'), ...extras];
  }
  switch (page) {
    case '/guides':
      return [scope('guides')];
    case '/cones':
      // The charts' figures are in the catalog (lib/catalog/cones.ts); their sources and notes are in
      // lib/cones/index.js. The other files in both places are code.
      return [scope('reference'), scope('records'), 'lib/catalog/cones.ts', 'lib/cones/index.js'];
    case '/materials':
      return [
        scope('reference'),
        scope('records'),
        'lib/catalog/data/materials.ndjson',
        ...(code !== 'en' ? ['data/material-names.json'] : [])
      ];
    case '/advice':
      return [scope('site'), scope('records'), 'data/advice.ndjson'];
    default:
      // The home page, about, privacy, terms and assistants: the site's messages.
      return [scope('site')];
  }
}

const HEAD_KEYS = {
  '/': ['titles.landing', 'meta.description'],
  '/guides': ['titles.guides', 'meta.guides'],
  '/guides/glazing-basics': ['titles.glazingBasics', 'meta.glazingBasics'],
  '/guides/making-a-glaze': ['titles.makingAGlaze', 'meta.makingAGlaze'],
  '/guides/safe-mixing': ['titles.safeMixing', 'meta.safeMixing'],
  '/guides/home-safety': ['titles.homeSafety', 'meta.homeSafety'],
  '/guides/firing': ['titles.firing', 'meta.firing'],
  '/guides/clay-and-glaze-fit': ['titles.clayAndGlazeFit', 'meta.clayAndGlazeFit'],
  '/guides/learn-with-john-britt': ['titles.learnWithJohnBritt', 'meta.learnWithJohnBritt'],
  '/guides/teaching-glaze-calculation': ['titles.teachingGlazeCalculation', 'meta.teachingGlazeCalculation'],
  '/cones': ['titles.cones', 'meta.cones'],
  '/shrinkage': ['titles.shrinkage', 'meta.shrinkage'],
  '/vitrification': ['titles.vitrification', 'meta.vitrification'],
  '/clays': ['titles.clays', 'meta.clays'],
  '/materials': ['titles.materials', 'meta.materials'],
  '/materials/compare': ['titles.materialsCompare', 'meta.materialsCompare'],
  '/famous-glazes': ['titles.famousGlazes', 'meta.famousGlazes'],
  '/advice': ['titles.advice', 'meta.advice'],
  '/about': ['titles.about', 'meta.about'],
  '/privacy': ['titles.privacy', 'meta.privacy'],
  '/terms': ['titles.terms', 'meta.terms'],
  '/assistants': ['titles.assistants', 'meta.assistants']
};

/**
 * The keys in client/public/i18n/<code>.json whose change changes a page's title or meta description.
 * @param {string} page
 * @returns {string[]}
 */
function pageHeadKeys(page) {
  if (page === '/materials/compare') return HEAD_KEYS[page];
  if (page.startsWith('/materials/')) return ['titles.materialInfo', 'meta.materialInfo', 'meta.materialInfoLong'];
  if (page.startsWith('/clays/')) return ['titles.clayInfo', 'meta.clayInfo'];
  if (page.startsWith('/famous-glazes/')) return ['titles.famousGlaze', 'meta.famousGlaze'];
  return HEAD_KEYS[page] ?? [];
}

/**
 * The key a page's date is kept under: de/guides/firing.
 * @param {string} code
 * @param {string} page
 */
const dateKey = (code, page) => code + page;

/**
 * The key a page's first-published date is kept under in page-dates.json: published:de/guides/firing.
 * @param {string} code
 * @param {string} page
 */
const publishedDateKey = (code, page) => 'published:' + dateKey(code, page);

let loaded;

/**
 * The dates worked out when the image was built, as { 'de/guides/firing': '2026-11-04' }; empty without them.
 * @returns {Readonly<Record<string, string>>}
 */
function pageDates() {
  if (loaded === undefined) {
    try {
      loaded = Object.freeze(JSON.parse(fs.readFileSync(path.join(__dirname, 'page-dates.json'), 'utf8')));
    } catch {
      loaded = Object.freeze({});
    }
  }
  return loaded;
}

module.exports = { pageSources, pageHeadKeys, dateKey, publishedDateKey, pageDates };
