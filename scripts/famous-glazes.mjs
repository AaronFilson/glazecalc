// Writes the published famous glazes (lib/famous-glazes.js, docs/famous-glazes.md) for their pages:
//
//   dist/i18n-generated/famous-glazes/<language>.json          served as /i18n/famous-glazes/<language>.json (lightweight index)
//   dist/i18n-generated/famous-glazes/<language>/<slug>.json   served as /i18n/famous-glazes/<language>/<slug>.json (full glaze)
//
//   node scripts/famous-glazes.mjs     (npm run build, npm run watch and npm run dev run it first)
//
// Only the glazes marked published that meet the publish bar are written, each with its materials'
// full records, so a page needs no other request; the build's prerender reads the same files. Each glaze
// carries its versions too (lib/famous-versions.js): the glaze made from each region's materials, and a
// lead glaze from its lead-free version's own, worked out here once for all the languages, with no bound
// on the search's work, so the page solves nothing. Each file holds the glazes' prose in English and its
// own language only (lib/famous-glazes.js glazeIn): every prerendered page carries the file it loads, and
// all the languages at once made the pages too big (scripts/prerender.mjs MAX_GZIPPED). A glaze marked
// published that fails the bar, or has a version that cannot be made or would be cut short, stops the
// build, naming why.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const MATERIAL_NAMES = path.join(ROOT, 'data', 'material-names.json');
export const OUT = path.join(ROOT, 'dist', 'i18n-generated', 'famous-glazes');

const loadMaterialNames = () => JSON.parse(readFileSync(MATERIAL_NAMES, 'utf8'));

/** Localized generic names from data/material-names.json for the materials used in one glaze and its versions. */
const materialNamesFor = ({ recipe, versions = {} }, code, namesByLang) => {
  if (!code || code === 'en') return undefined;
  const dict = namesByLang?.[code];
  if (!dict) return undefined;
  const used = new Set([
    ...(recipe?.lines ?? []).map((line) => line.record?.name ?? line.material),
    ...Object.values(versions).flatMap((version) => (version?.lines ?? []).map(([name]) => name))
  ]);
  const out = {};
  for (const name of used) {
    if (!name) continue;
    const loc = dict[name]?.name?.trim();
    if (loc && loc.toLowerCase() !== name.toLowerCase()) out[name] = loc;
  }
  return Object.keys(out).length ? out : undefined;
};

const require = createRequire(import.meta.url);
const famous = require('../lib/famous-glazes.js');
const { glazeVersions } = require('../lib/famous-versions.js');
const { LANGUAGE_CODES } = require('../lib/regions/languages.js');

/**
 * The published glazes, resolved, each with its versions (by region, '' for a lead-free version's own
 * materials). Throws for a glaze marked published that fails the bar, then for one with a version that
 * cannot be made or would be cut short. `work` bounds each version's search; none does unless a test gives one.
 */
export function publishedGlazes(glazes = famous.loadGlazes(), { work } = {}) {
  const failing = glazes.filter((glaze) => glaze.published === true).flatMap((glaze) => famous.publishProblems(glaze));
  if (failing.length) throw new Error('A glaze marked published fails the bar:\n  ' + failing.join('\n  '));
  const made = famous.publishedGlazes(glazes).map((glaze) => {
    const resolved = famous.resolveGlaze(glaze);
    return { glaze: resolved, ...glazeVersions(resolved, { work }) };
  });
  const problems = made.flatMap((glaze) => glaze.problems);
  if (problems.length) throw new Error('A glaze marked published has a version to fix:\n  ' + problems.join('\n  '));
  return made.map(({ glaze, versions }) => ({ ...glaze, versions }));
}

/** Published glazes (publishedGlazes) as one language's full-array JSON: the prose in that language and English, the versions as they are. */
const fileIn = (published, code) =>
  JSON.stringify(published.map(({ versions, ...glaze }) => ({ ...famous.glazeIn(glaze, code), versions }))) + '\n';

/** The lightweight index fields kept in `<language>.json` for the list and route matching. */
const indexEntry = ({ slug, lead, history, names, native, origin, period, summary, firing }) => ({
  slug,
  lead,
  ...(history !== undefined && { history }),
  names,
  native,
  origin,
  period,
  summary,
  ...(firing && {
    firing: {
      ...(firing.cone && { cone: firing.cone }),
      ...(firing.celsius !== undefined && { celsius: firing.celsius }),
      atmosphere: firing.atmosphere
    }
  })
});

const peakCelsius = (glaze) => {
  const c = glaze.firing?.celsius;
  if (Array.isArray(c)) return (c[0] + c[1]) / 2;
  if (typeof c === 'number') return c;
  return glaze.lead ? 1000 : 1250;
};

/** Up to 4 related published glazes (closest by lead/firing regime and atmosphere). */
const relatedFor = (target, published) =>
  published
    .filter((other) => other.slug !== target.slug)
    .map((other) => {
      let score = 0;
      if (other.lead === target.lead) score += 3;
      if (other.firing?.atmosphere && other.firing.atmosphere === target.firing?.atmosphere) score += 2;
      const diff = Math.abs(peakCelsius(other) - peakCelsius(target));
      if (diff <= 80) score += 4;
      else if (diff <= 180) score += 2;
      return { other, score, diff };
    })
    .sort((a, b) => b.score - a.score || a.diff - b.diff || a.other.slug.localeCompare(b.other.slug))
    .slice(0, 4)
    .map(({ other }) => ({ slug: other.slug, names: other.names }));

/** Published glazes (publishedGlazes) as one language's lightweight index file. */
const indexIn = (published, code) =>
  JSON.stringify(published.map((glaze) => famous.glazeIn(indexEntry(glaze), code))) + '\n';

/** One published glaze as its own language file: the prose in that language and English, the versions as they are. */
const detailIn = ({ versions, ...glaze }, code, published = [], namesByLang = null) => {
  const materialNames = materialNamesFor({ recipe: glaze.recipe, versions }, code, namesByLang);
  return (
    JSON.stringify({
      ...famous.glazeIn({ ...glaze, related: relatedFor(glaze, published) }, code),
      ...(materialNames && { materialNames }),
      versions
    }) + '\n'
  );
};

/** The published glazes in one language, as a full-array file's text. Throws as publishedGlazes does. */
export function publishedFile(glazes = famous.loadGlazes(), code = 'en', options = {}) {
  return fileIn(publishedGlazes(glazes, options), code);
}

/** Each language's index file ('de.json') and per-glaze files ('de/iznik.json'); the versions are worked out once for all of them. */
export function publishedFiles(glazes = famous.loadGlazes(), options = {}) {
  const published = publishedGlazes(glazes, options);
  const namesByLang = loadMaterialNames();
  const files = {};
  for (const code of LANGUAGE_CODES) {
    files[code + '.json'] = indexIn(published, code);
    for (const glaze of published) files[`${code}/${glaze.slug}.json`] = detailIn(glaze, code, published, namesByLang);
  }
  return files;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const files = publishedFiles();
  rmSync(OUT, { recursive: true, force: true });
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(OUT, name);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, text);
  }
  const glazes = JSON.parse(files['en.json']);
  const versions = glazes.reduce(
    (sum, glaze) => sum + Object.keys(JSON.parse(files[`en/${glaze.slug}.json`]).versions).length,
    0
  );
  console.log(
    `Wrote ${glazes.length} published famous glaze(s), with ${versions} versions, in ${LANGUAGE_CODES.length} languages.`
  );
}
