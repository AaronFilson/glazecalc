// Writes the translations the standard materials' pages and the cone chart need,
// and nothing more, picked out of each language's records/<language>.json:
//
//   dist/i18n-generated/materials/<language>.json   the materials' notes and hazards
//   dist/i18n-generated/materials/<language>/<slug>.json   one material's, for its own page
//   dist/i18n-generated/cones/<language>.json       the cone charts' notes
//
// which the build serves as /i18n/materials/<language>.json and /i18n/cones/<language>.json
// (angular.json, assets).
//
//   node scripts/material-i18n.mjs     (npm run build, npm run watch and npm run dev run it first)
//
// records/ holds every standard record's words, about 90 kB in English and up
// to 180 kB in other languages. A material's page needs the materials' alone,
// and the cone chart, which is prerendered in each language and carries the
// files it loads (docs/adr/0016), three notes. The translations stay in records/,
// where the translators keep them (scripts/i18n-sources.mjs); these files are
// made from them at each build and never edited. As for the advice page's
// (scripts/advice-i18n.mjs).
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const RECORDS = path.join(ROOT, 'client', 'public', 'i18n', 'records');
const CLAY = path.join(ROOT, 'client', 'public', 'i18n', 'clay');
const MATERIAL_NAMES = path.join(ROOT, 'data', 'material-names.json');
export const OUT = path.join(ROOT, 'dist', 'i18n-generated');

const require = createRequire(import.meta.url);

/** Localized "Compare side by side" button label from `clay/<language>.json`, or undefined if missing. */
export function clayCompareLink(language) {
  if (language === 'en') return undefined;
  try {
    const raw = JSON.parse(readFileSync(path.join(CLAY, `${language}.json`), 'utf8'));
    const text = raw?.materialSheet?.compareLink;
    return typeof text === 'string' && text.trim() ? text : undefined;
  } catch {
    return undefined;
  }
}

/** Localized generic material names and synonyms by language (`data/material-names.json`). */
export const materialNames = () => JSON.parse(readFileSync(MATERIAL_NAMES, 'utf8'));

/** Published famous glazes grouped by standard material slug (`{ silica: [glaze, ...] }`). */
export function famousGlazesByMaterial() {
  const famous = require('../lib/famous-glazes.js');
  const { materialSlug } = require('../lib/material-slug.js');
  const bySlug = {};
  for (const glaze of famous.publishedGlazes()) {
    const resolved = famous.resolveGlaze(glaze);
    const records = [
      ...(resolved.recipe?.lines ?? []).map((l) => l.record),
      ...(resolved.leadFree?.prefer ?? [])
    ].filter(Boolean);
    const seen = new Set();
    for (const mat of records) {
      const slug = materialSlug(mat.name);
      if (seen.has(slug)) continue;
      seen.add(slug);
      (bySlug[slug] ??= []).push(glaze);
    }
  }
  return bySlug;
}

/** Extra localized name, alias, famous-glaze, and compare-link entries added to `/i18n/materials/<lang>[/<slug>].json`. */
export function extraMaterialEntries(
  language,
  { namesByLang = materialNames(), famousBySlug = null, materials = null, compareLink = clayCompareLink(language) } = {}
) {
  if (language === 'en') return {};
  const { materialSlug } = require('../lib/material-slug.js');
  const langNames = namesByLang[language] ?? {};
  const list = materials ?? standardMaterials();
  const out = {};
  for (const material of list) {
    const slug = materialSlug(material.name);
    const entry = langNames[material.name];
    if (entry?.name && entry.name.toLowerCase() !== material.name.toLowerCase()) {
      out[`name.${slug}`] = entry.name;
    }
    if (entry?.aliases?.length) {
      out[`alias.${slug}`] = entry.aliases.join('\t');
    }
    if (famousBySlug?.[slug]?.length) {
      out[`famous.${slug}`] = JSON.stringify(
        famousBySlug[slug].map((g) => ({ slug: g.slug, name: g.names[language] || g.names.en }))
      );
    }
  }
  if (compareLink) out.compareLink = compareLink;
  return out;
}

/** The standard materials, as lib/catalog/data/materials.ndjson has them. */
export const standardMaterials = () =>
  readFileSync(path.join(ROOT, 'lib', 'catalog', 'data', 'materials.ndjson'), 'utf8')
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));

/** The keys of one material's words in records/ (lib/regions/languages.js textKey), as its page looks them up. */
export function keysOf(material) {
  const { textKey } = require('../lib/regions/languages.js');
  const notes = Array.isArray(material.notes) ? material.notes : material.notes ? [material.notes] : [];
  const texts = [...notes, material.hazards];
  if (material.source?.name === 'Theoretical formula') texts.push(material.source.name);
  return new Set(texts.filter((text) => typeof text === 'string' && text.trim()).map(textKey));
}

/** The keys of the materials' words in records/, as the pages look them up. */
export function materialKeys() {
  const keys = new Set();
  for (const material of standardMaterials()) for (const key of keysOf(material)) keys.add(key);
  return keys;
}

/**
 * Each language's words for each material's page alone, by language and the page's slug
 * ({ de: { silica: '{…}' } }), from records/: a material's page loads only its own
 * (/i18n/materials/de/silica.json, pages/materials/material-route.ts), so the page
 * prerendered in each language carries a few hundred bytes of them, not every material's.
 */
export function perMaterialFiles() {
  const { materialSlug } = require('../lib/material-slug.js');
  const rawMaterials = standardMaterials();
  const materials = rawMaterials.map((material) => [material, materialSlug(material.name), keysOf(material)]);
  const namesByLang = materialNames();
  const famousBySlug = famousGlazesByMaterial();
  const out = {};
  for (const name of readdirSync(RECORDS)
    .filter((file) => file.endsWith('.json') && file !== 'en.json')
    .sort()) {
    const language = name.slice(0, -'.json'.length);
    const records = JSON.parse(readFileSync(path.join(RECORDS, name), 'utf8'));
    const compareLink = clayCompareLink(language);
    const files = (out[language] = {});
    for (const [material, slug, keys] of materials) {
      const fromRecords = Object.fromEntries(
        [...keys].filter((key) => key in records).map((key) => [key, records[key]])
      );
      const extras = extraMaterialEntries(language, {
        namesByLang,
        famousBySlug,
        materials: [material],
        compareLink
      });
      files[slug] = JSON.stringify({ ...fromRecords, ...extras });
    }
  }
  return out;
}

/** The keys of the cone charts' notes in records/. */
export function coneKeys() {
  const { textKey } = require('../lib/regions/languages.js');
  return new Set(require('../lib/cones/index.js').texts().map(textKey));
}

/** Each language's file for the keys given, by its name ('de.json'), from records/. */
function filesFor(keys, extrasForLang = null) {
  const files = {};
  for (const name of readdirSync(RECORDS)
    .filter((file) => file.endsWith('.json'))
    .sort()) {
    const language = name.slice(0, -'.json'.length);
    const records = JSON.parse(readFileSync(path.join(RECORDS, name), 'utf8'));
    const base = Object.fromEntries(Object.entries(records).filter(([key]) => keys.has(key)));
    const extras = extrasForLang ? extrasForLang(language) : {};
    files[name] = JSON.stringify({ ...base, ...extras });
  }
  return files;
}

/** Each language's materials file, by its name ('de.json'). */
export const materialFiles = () => {
  const namesByLang = materialNames();
  const famousBySlug = famousGlazesByMaterial();
  const materials = standardMaterials();
  return filesFor(materialKeys(), (language) =>
    extraMaterialEntries(language, { namesByLang, famousBySlug, materials })
  );
};

/** Each language's lightweight material-names file ('de.json') for the /materials index page. */
export const materialNameFiles = () => {
  const namesByLang = materialNames();
  const materials = standardMaterials();
  const out = {};
  for (const name of readdirSync(RECORDS)
    .filter((file) => file.endsWith('.json') && file !== 'en.json')
    .sort()) {
    const language = name.slice(0, -'.json'.length);
    out[name] = JSON.stringify(extraMaterialEntries(language, { namesByLang, materials, compareLink: null }));
  }
  return out;
};

/** Extra localized famous-glaze display names (`{ 'famous.shino': '志野' }`) added to `/i18n/cones/<lang>.json`. */
export function extraConeEntries(language, { glazes = null } = {}) {
  if (language === 'en') return {};
  const famous = require('../lib/famous-glazes.js');
  const list = glazes ?? famous.publishedGlazes();
  const out = {};
  for (const glaze of list) {
    const loc = glaze.names?.[language];
    if (loc && loc !== glaze.names.en) {
      out[`famous.${glaze.slug}`] = loc;
    }
  }
  return out;
}

/** Each language's cone notes file, by its name ('de.json'). */
export const coneFiles = () => {
  const famous = require('../lib/famous-glazes.js');
  const glazes = famous.publishedGlazes();
  return filesFor(coneKeys(), (language) => extraConeEntries(language, { glazes }));
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  let count = 0;
  for (const [folder, files] of [
    ['materials', materialFiles()],
    ['cones', coneFiles()]
  ]) {
    const dir = path.join(OUT, folder);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (const [name, text] of Object.entries(files)) writeFileSync(path.join(dir, name), text + '\n');
    count = Object.keys(files).length;
  }
  for (const [language, files] of Object.entries(perMaterialFiles())) {
    const dir = path.join(OUT, 'materials', language);
    mkdirSync(dir, { recursive: true });
    for (const [slug, text] of Object.entries(files)) writeFileSync(path.join(dir, slug + '.json'), text + '\n');
  }
  const namesDir = path.join(OUT, 'materials', 'names');
  mkdirSync(namesDir, { recursive: true });
  for (const [name, text] of Object.entries(materialNameFiles())) {
    writeFileSync(path.join(namesDir, name), text + '\n');
  }
  console.log(`Wrote the standard materials' and the cone charts' words for ${count} languages.`);
}
