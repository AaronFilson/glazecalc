// Works out when each public page in each language last changed what it says (lib/page-dates.js), from one
// pass over git's history, and writes lib/page-dates.json for the sitemap's <lastmod>:
//
//   node scripts/page-dates.mjs
//
// Run where the whole history is checked out (fetch-depth: 0), before the image is built
// (.github/workflows/publish.yml). A page whose files have no commit gets no date.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { PUBLIC_PAGES, FAMOUS_GLAZE_PAGES, prerenderLanguages } = require('../lib/pages.js');
const languages = require('../lib/regions/languages.js');
const { materialSlug } = require('../lib/material-slug.js');
const { pageSources, pageHeadKeys, dateKey, publishedDateKey } = require('../lib/page-dates.js');

/**
 * Files that moved, by their old names: their history before the move is theirs. The move itself changes
 * nothing a page says, so git log leaves out a file moved unchanged (-M100% --diff-filter=r).
 * @type {Record<string, string>}
 */
export const MOVED = {
  'data/materials.ndjson': 'lib/catalog/data/materials.ndjson',
  'data/additives.ndjson': 'lib/catalog/data/additives.ndjson',
  'lib/core/cones/charts.ts': 'lib/catalog/cones.ts',
  'lib/core/cones/charts.js': 'lib/catalog/cones.ts'
};

/**
 * Paths passed to git log: every file or folder pageSources (lib/page-dates.js) can name, plus pre-move
 * locations in MOVED so commits before a rename still count.
 */
export const GIT_PATHS = [
  'client/public/i18n',
  'data',
  'lib/catalog/cones.ts',
  'lib/catalog/data',
  'lib/cones/index.js',
  'lib/core/cones',
  'lib/regions'
];

/**
 * The newest commit date (YYYY-MM-DD) of each file, from git log's output, newest commit first:
 * a line "@2026-11-04" before the files each commit touched.
 * @param {string} log
 * @returns {Map<string, string>}
 */
export function newestDates(log) {
  const dates = new Map();
  let date = '';
  for (const line of log.split('\n')) {
    const file = MOVED[line] ?? line;
    if (line.startsWith('@')) date = line.slice(1).trim();
    else if (line && date && !dates.has(file)) dates.set(file, date);
  }
  return dates;
}

/**
 * The earliest commit date (YYYY-MM-DD) of each file, from git log's output (newest commit first).
 * @param {string} log
 * @returns {Map<string, string>}
 */
export function oldestDates(log) {
  const dates = new Map();
  let date = '';
  for (const line of log.split('\n')) {
    const file = MOVED[line] ?? line;
    if (line.startsWith('@')) date = line.slice(1).trim();
    else if (line && date) dates.set(file, date);
  }
  return dates;
}

const PUBLISHED_FAMOUS_FILES = new Set(
  FAMOUS_GLAZE_PAGES.filter((p) => p.startsWith('/famous-glazes/')).map(
    (p) => `data/famous-glazes/${p.slice('/famous-glazes/'.length)}.json`
  )
);

/**
 * The newest date among a page's sources: a file's own, or for a folder (ending /) any file in it
 * (excluding test fixtures and unpublished drafts under data/famous-glazes/).
 * @param {string[]} sources
 * @param {Map<string, string>} dates
 * @returns {string | undefined}
 */
export function newestOf(sources, dates) {
  const found = sources.flatMap((source) =>
    source.endsWith('/')
      ? [...dates]
          .filter(
            ([file]) =>
              file.startsWith(source) && (source !== 'data/famous-glazes/' || PUBLISHED_FAMOUS_FILES.has(file))
          )
          .map(([, date]) => date)
      : [dates.get(source)]
  );
  return found.filter(Boolean).sort().at(-1);
}

/**
 * Parses `git blame HEAD --line-porcelain` output for a Prettier-formatted i18n JSON file
 * into a Map from `'titles.<key>'` or `'meta.<key>'` to its newest commit date (YYYY-MM-DD).
 * @param {string} porcelain
 * @returns {Map<string, string>}
 */
export function blameKeyDates(porcelain) {
  const dates = new Map();
  let commit = '';
  let ts = 0;
  let tz = '+0000';
  let section = null;
  for (const line of porcelain.split(/\r?\n/)) {
    const header = /^([0-9a-f]{40}) \d+ \d+/.exec(line);
    if (header) {
      commit = header[1];
      ts = 0;
      tz = '+0000';
    } else if (line.startsWith('committer-time ')) {
      ts = Number(line.slice(15));
    } else if (line.startsWith('committer-tz ')) {
      tz = line.slice(13).trim();
    } else if (line.startsWith('\t')) {
      const txt = line.slice(1);
      if (/^ {2}"(titles|meta)": \{/.test(txt)) {
        section = /^ {2}"(titles|meta)"/.exec(txt)[1];
      } else if (/^ {2}\},?$/.test(txt)) {
        section = null;
      } else if (section && !/^0{40}$/.test(commit) && ts) {
        const keyMatch = /^ {4}"([^"]+)":/.exec(txt);
        if (keyMatch) {
          const sign = tz[0] === '-' ? -1 : 1;
          const offsetSec = sign * (Number(tz.slice(1, 3)) * 60 + Number(tz.slice(3, 5))) * 60;
          const date = new Date((ts + offsetSec) * 1000).toISOString().slice(0, 10);
          const id = `${section}.${keyMatch[1]}`;
          const prev = dates.get(id);
          if (!prev || date > prev) dates.set(id, date);
          dates.set('__last', id);
        } else if (/^ {6}"/.test(txt) && dates.has('__last')) {
          const id = dates.get('__last');
          const sign = tz[0] === '-' ? -1 : 1;
          const offsetSec = sign * (Number(tz.slice(1, 3)) * 60 + Number(tz.slice(3, 5))) * 60;
          const date = new Date((ts + offsetSec) * 1000).toISOString().slice(0, 10);
          const prev = dates.get(id);
          if (!prev || date > prev) dates.set(id, date);
        }
      }
    }
  }
  dates.delete('__last');
  return dates;
}

/**
 * Parses `git blame HEAD --line-porcelain` on materials.ndjson into a Map from `/materials/<slug>` to YYYY-MM-DD.
 * @param {string} porcelain
 * @returns {Map<string, string>}
 */
export function blameMaterialDates(porcelain) {
  const dates = new Map();
  let commit = '';
  let ts = 0;
  let tz = '+0000';
  for (const line of porcelain.split(/\r?\n/)) {
    const header = /^([0-9a-f]{40}) \d+ \d+/.exec(line);
    if (header) {
      commit = header[1];
      ts = 0;
      tz = '+0000';
    } else if (line.startsWith('committer-time ')) {
      ts = Number(line.slice(15));
    } else if (line.startsWith('committer-tz ')) {
      tz = line.slice(13).trim();
    } else if (line.startsWith('\t') && !/^0{40}$/.test(commit) && ts) {
      const txt = line.slice(1).trim();
      if (!txt) continue;
      try {
        const record = JSON.parse(txt);
        if (typeof record.name === 'string') {
          const sign = tz[0] === '-' ? -1 : 1;
          const offsetSec = sign * (Number(tz.slice(1, 3)) * 60 + Number(tz.slice(3, 5))) * 60;
          const date = new Date((ts + offsetSec) * 1000).toISOString().slice(0, 10);
          dates.set('/materials/' + materialSlug(record.name), date);
        }
      } catch {
        // Ignore malformed lines.
      }
    }
  }
  return dates;
}

/**
 * Parses `git blame HEAD --line-porcelain` on `data/material-names.json` into a Map from
 * `<code>:/materials/<slug>` to YYYY-MM-DD so editing one entry does not bump `<lastmod>` on all 18,620 pages.
 * @param {string} porcelain
 * @returns {Map<string, string>}
 */
export function blameMaterialNameDates(porcelain) {
  const dates = new Map();
  let commit = '';
  let ts = 0;
  let tz = '+0000';
  let currentLang = null;
  let currentSlug = null;
  for (const line of porcelain.split(/\r?\n/)) {
    const header = /^([0-9a-f]{40}) \d+ \d+/.exec(line);
    if (header) {
      commit = header[1];
      ts = 0;
      tz = '+0000';
    } else if (line.startsWith('committer-time ')) {
      ts = Number(line.slice(15));
    } else if (line.startsWith('committer-tz ')) {
      tz = line.slice(13).trim();
    } else if (line.startsWith('\t')) {
      const txt = line.slice(1);
      const langMatch = /^ {2}"([^"]+)": \{$/.exec(txt);
      if (langMatch) {
        currentLang = langMatch[1];
        currentSlug = null;
        continue;
      }
      if (/^ {2}\},?$/.test(txt)) {
        currentLang = null;
        currentSlug = null;
        continue;
      }
      const matMatch = /^ {4}"([^"]+)": \{$/.exec(txt);
      if (matMatch && currentLang) {
        currentSlug = '/materials/' + materialSlug(matMatch[1]);
      } else if (/^ {4}\},?$/.test(txt)) {
        currentSlug = null;
        continue;
      }
      if (currentLang && currentSlug && !/^0{40}$/.test(commit) && ts) {
        const sign = tz[0] === '-' ? -1 : 1;
        const offsetSec = sign * (Number(tz.slice(1, 3)) * 60 + Number(tz.slice(3, 5))) * 60;
        const date = new Date((ts + offsetSec) * 1000).toISOString().slice(0, 10);
        const key = `${currentLang}:${currentSlug}`;
        const prev = dates.get(key);
        if (!prev || date > prev) dates.set(key, date);
      }
    }
  }
  return dates;
}

/**
 * Every page's date (and first-published date for guides and famous glazes), keyed as lib/page-dates.js keeps them.
 * @param {Map<string, string>} dates
 * @param {Map<string, string>} [headDates]  `'<code>:<titles|meta>.<key>' -> 'YYYY-MM-DD'`
 * @param {{ materialDates?: Map<string, string>; materialNameDates?: Map<string, string>; firstDates?: Map<string, string> }} [extra]
 * @returns {Record<string, string>}
 */
export function allPageDates(dates, headDates = new Map(), extra = {}) {
  const { materialDates, materialNameDates, firstDates } = extra;
  const out = {};
  for (const page of PUBLIC_PAGES) {
    const headKeys = pageHeadKeys(page);
    const isArticle = page.startsWith('/guides/') || page.startsWith('/famous-glazes/');
    for (const code of prerenderLanguages(page, languages.LIVE_LANGUAGES)) {
      const sources = pageSources(page, code);
      const hasMatDate = page.startsWith('/materials/') && materialDates?.has(page);
      const hasNameDate = page.startsWith('/materials/') && materialNameDates?.has(`${code}:${page}`);
      const effectiveSources = sources.filter(
        (s) =>
          !(hasMatDate && s === 'lib/catalog/data/materials.ndjson') &&
          !(hasNameDate && s === 'data/material-names.json')
      );
      const candidates = [
        newestOf(effectiveSources, dates),
        hasMatDate ? materialDates.get(page) : undefined,
        hasNameDate ? materialNameDates.get(`${code}:${page}`) : undefined,
        ...headKeys.map((key) => headDates.get(`${code}:${key}`))
      ];
      const date = candidates.filter(Boolean).sort().at(-1);
      if (date) out[dateKey(code, page)] = date;
      if (isArticle && firstDates) {
        const primarySource = page.startsWith('/guides/')
          ? `client/public/i18n/guides/${page.slice('/guides/'.length)}/${code}.md`
          : `data/famous-glazes/${page.slice('/famous-glazes/'.length)}.json`;
        const published =
          firstDates.get(primarySource) ?? firstDates.get(primarySource.replace(`/${code}.md`, '/en.md'));
        if (published) out[publishedDateKey(code, page)] = date && published > date ? date : published;
      }
    }
  }
  return out;
}

/** The libraries, git submodules since Glazecalc mounted them (.gitmodules). */
export const SUBMODULES = ['lib/core', 'lib/catalog'];

/**
 * A submodule's changes as log lines like git log's (newest first): for each Glazecalc commit that moves a
 * library's pointer ("@date", then a raw line ":160000 160000 <old> <new> M<TAB>lib/catalog"), the files the
 * library changed between the two, as Glazecalc paths (lib/catalog/cones.ts). A pointer first added (old all
 * zeros) changes nothing: at that commit the library's files were already Glazecalc's own, with their history.
 * @param {string} raw  git log --format=@%cs --raw --no-abbrev, over the submodules
 * @param {(dir: string, from: string, to: string) => string[]} changed  the files a library changed between two commits
 * @returns {string}
 */
export function submoduleLog(raw, changed) {
  const out = [];
  for (const line of raw.split('\n')) {
    if (line.startsWith('@')) out.push(line);
    const m = /^:160000 160000 ([0-9a-f]{40}) ([0-9a-f]{40}) M\t(.+)$/.exec(line);
    if (m && !/^0+$/.test(m[1])) out.push(...changed(m[3], m[1], m[2]).map((file) => `${m[3]}/${file}`));
  }
  return out.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });
  // Deletions are left out with exact renames (diff-filter dr): when the libraries became submodules their files
  // left Glazecalc's own tree unchanged, and no page reads a file it no longer has.
  const log = git(['log', '--format=@%cs', '--name-only', '-M100%', '--diff-filter=dr', '--', ...GIT_PATHS]);
  // The libraries' own changes since, each dated by the Glazecalc commit that took it in, which is when the live
  // pages changed. They come first: they are newer than any of the libraries' history inside Glazecalc.
  const raw = git(['log', '--format=@%cs', '--raw', '--no-abbrev', '--', ...SUBMODULES]);
  const bumps = submoduleLog(raw, (dir, from, to) => {
    try {
      return git(['diff', '--name-only', from, to], dir).split('\n').filter(Boolean);
    } catch {
      // A check that quietly dated nothing would say the pages never changed.
      throw new Error(`${dir} lacks ${from.slice(0, 7)}..${to.slice(0, 7)}: fetch it with its whole history.`);
    }
  });
  const headDates = new Map();
  for (const code of languages.LIVE_LANGUAGES) {
    const porcelain = git(['blame', 'HEAD', '--line-porcelain', '--', `client/public/i18n/${code}.json`]);
    for (const [key, date] of blameKeyDates(porcelain)) headDates.set(`${code}:${key}`, date);
  }
  const materialPorcelain = git(['blame', 'HEAD', '--line-porcelain', '--', 'data/materials.ndjson'], 'lib/catalog');
  const materialDates = blameMaterialDates(materialPorcelain);
  const materialNamePorcelain = git(['blame', 'HEAD', '--line-porcelain', '--', 'data/material-names.json']);
  const materialNameDates = blameMaterialNameDates(materialNamePorcelain);
  const combinedLog = bumps + '\n' + log;
  const out = allPageDates(newestDates(combinedLog), headDates, {
    materialDates,
    materialNameDates,
    firstDates: oldestDates(combinedLog)
  });
  writeFileSync(fileURLToPath(new URL('../lib/page-dates.json', import.meta.url)), JSON.stringify(out) + '\n');
  console.log(`Wrote the dates of ${Object.keys(out).length} pages to lib/page-dates.json.`);
}
