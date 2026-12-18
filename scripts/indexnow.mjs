// Tells search engines that use IndexNow (Bing, Yandex, Seznam, Naver; https://www.indexnow.org) that the
// site's pages have changed, after a production deploy has passed its Live checks (.github/workflows/deploy.yml):
//
//   node scripts/indexnow.mjs <site> <deployed commit> [last commit sent]
//
// When the commits between the last one sent and the deployed one change only known localized or content
// files (for example a guide, one language's messages, advice, or famous glazes), only those affected
// addresses present in the live sitemaps are sent; when shared code or templates change, or with no last
// commit, every address is sent, in requests of at most MAX_URLS. Only production: any other site (staging
// is noindex) is refused. It never fails a deploy: whatever happens it exits 0, and writes what it did to
// the job's summary ($GITHUB_STEP_SUMMARY).
import { execFileSync } from 'node:child_process';
import { appendFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import indexnow from '../lib/indexnow.js';

const require = createRequire(import.meta.url);
const { PUBLIC_PAGES, ENGLISH_ONLY_PAGES, englishOnlyIn } = require('../lib/pages.js');
const { LIVE_LANGUAGES, REFERENCE_LANGUAGES, languageOfPath, languagePrefix } = require('../lib/regions/languages.js');
const { pageSources } = require('../lib/page-dates.js');

export const PRODUCTION = 'https://glazecalcapp.com';
export const ENDPOINT = 'https://api.indexnow.org/indexnow';

/** The paths whose change can change what a page shows (excluding tests and translation fingerprints). */
const CONTENT =
  /^(?!client\/i18n-fingerprints\/|lib\/(?:core|catalog)\/(?:test|scripts|docs|\.github)\/|data\/famous-glazes\/fixtures\/)(?!.*\.spec\.ts$)(?:client\/|docs\/guides\/|lib\/|data\/|server\/lib\/pages\.ts$)/;

/**
 * Whether a list of changed files (as git diff --name-only writes them) changes what a page shows.
 * @param {string[]} files
 * @returns {boolean}
 */
export const changesContent = (files) => files.some((file) => CONTENT.test(file));

const offeredLanguages = (page) =>
  ENGLISH_ONLY_PAGES.includes(page)
    ? ['en']
    : LIVE_LANGUAGES.filter((code) => !englishOnlyIn(page, code, REFERENCE_LANGUAGES));

/**
 * The specific live URLs affected by `files`, or `null` when shared code/layout changed and every
 * live URL must be sent. Returns `[]` when nothing affecting live pages changed.
 * @param {string} site
 * @param {string[]} files
 * @returns {string[] | null}
 */
export function affectedUrls(site, files) {
  site = site.replace(/\/$/, '');
  if (!changesContent(files)) return [];
  const urls = new Set();
  const addPage = (page, codes = offeredLanguages(page)) => {
    for (const code of codes) urls.add(site + languagePrefix(code) + page);
  };
  for (const file of files) {
    if (!CONTENT.test(file)) continue;
    let m;
    if ((m = /^client\/public\/i18n\/([A-Za-z0-9-]+)\.json$/.exec(file))) {
      const code = m[1];
      if (!LIVE_LANGUAGES.includes(code)) continue;
      for (const page of PUBLIC_PAGES) {
        if (offeredLanguages(page).includes(code)) urls.add(site + languagePrefix(code) + page);
      }
    } else if (
      (m =
        /^client\/public\/i18n\/(?:guides\/[^/]+|guides|site|reference|records|famous|safety|regions|recipe|clay)\/([A-Za-z0-9-]+)\.(?:json|md)$/.exec(
          file
        ))
    ) {
      const code = m[1];
      if (!LIVE_LANGUAGES.includes(code)) continue;
      for (const page of PUBLIC_PAGES) {
        if (offeredLanguages(page).includes(code) && pageSources(page, code).includes(file)) {
          urls.add(site + languagePrefix(code) + page);
        }
      }
    } else if (
      /^client\/public\/i18n\/(?:account|notebook|library|chemistry|server)\/[A-Za-z0-9-]+\.json$/.test(file) ||
      file === 'client/public/llms.txt'
    ) {
      continue;
    } else if ((m = /^data\/famous-glazes\/([^/]+)\.json$/.exec(file))) {
      addPage('/famous-glazes');
      const glazePage = `/famous-glazes/${m[1]}`;
      if (PUBLIC_PAGES.includes(glazePage)) addPage(glazePage);
    } else if (file === 'data/advice.ndjson') {
      addPage('/advice');
    } else if (file === 'data/material-names.json') {
      for (const page of PUBLIC_PAGES) {
        if (page === '/materials' || page.startsWith('/materials/') || page.startsWith('/famous-glazes/')) {
          addPage(
            page,
            offeredLanguages(page).filter((c) => c !== 'en')
          );
        }
      }
    } else if (file === 'lib/catalog/cones.ts' || file === 'lib/cones/index.js') {
      addPage('/cones');
    } else if (
      file === 'data/clays.ndjson' ||
      file === 'lib/catalog/data/materials.ndjson' ||
      file === 'lib/catalog/data/additives.ndjson' ||
      /^lib\/regions\/(?:safety|workplace|food|suppliers)\.js$/.test(file)
    ) {
      for (const page of PUBLIC_PAGES) {
        if (pageSources(page, 'en').includes(file)) addPage(page);
      }
    } else {
      return null;
    }
  }
  return [...urls];
}

/**
 * The addresses of a sitemap, each <loc> once. &amp; is read last, so an escaped entity (&amp;lt;) becomes the text
 * it stands for (&lt;), not read a second time.
 * @param {string} xml
 * @returns {string[]}
 */
export const sitemapUrls = (xml) => [
  ...new Set(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) =>
      loc
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
    )
  )
];

/** The addresses IndexNow takes in one request, at most (https://www.indexnow.org/documentation). */
export const MAX_URLS = 10000;

/**
 * Whether a sitemap is an index of other sitemaps (<sitemapindex>), as the site's /sitemap.xml is.
 * @param {string} xml
 * @returns {boolean}
 */
export const isSitemapIndex = (xml) => /<sitemapindex\b/.test(xml);

/**
 * The request IndexNow takes: the host, the key, where the key is, and the addresses on that host.
 * @param {string} site
 * @param {string[]} urls
 */
export const payload = (site, urls) => {
  const { host } = new URL(site);
  return {
    host,
    key: indexnow.INDEXNOW_KEY,
    keyLocation: `${site}/${indexnow.INDEXNOW_KEY}.txt`,
    urlList: urls.filter((url) => new URL(url).host === host)
  };
};

/** What IndexNow's answer means (https://www.indexnow.org/documentation, "Response format"). */
const MEANING = {
  200: 'accepted',
  202: 'accepted; the key is still to be checked',
  400: 'bad request',
  403: 'the key was not found at its address',
  422: 'addresses not on the host, or the key does not match',
  429: 'too many requests'
};

/**
 * Sends the site's changed pages; resolves to a line saying what happened, and never rejects.
 * @param {{ site: string, to: string, from?: string, changedFiles?: (from: string, to: string) => string[],
 *   fetch?: typeof fetch }} options
 * @returns {Promise<string>}
 */
const timedFetch = (url, init = {}) => fetch(url, { signal: AbortSignal.timeout(25_000), ...init });

export async function ping({ site, to, from, changedFiles = gitChangedFiles, fetch: get = timedFetch }) {
  try {
    site = site.replace(/\/$/, '');
    if (site !== PRODUCTION) return `Not sent: ${site} is not ${PRODUCTION}.`;
    let targeted = null;
    if (from) {
      let files;
      try {
        files = changedFiles(from, to);
      } catch {
        files = null;
      }
      if (files && !changesContent(files)) return `Not sent: nothing a page shows changed from ${from} to ${to}.`;
      if (files) {
        targeted = affectedUrls(site, files);
        if (targeted && !targeted.length) return `Not sent: nothing a live page shows changed from ${from} to ${to}.`;
      }
    }
    const index = await get(site + '/sitemap.xml');
    if (!index.ok) return `Not sent: ${site}/sitemap.xml answered ${index.status}.`;
    const xml = await index.text();
    const wanted = targeted ? new Set(targeted) : null;
    const neededSitemaps = targeted
      ? new Set(targeted.map((url) => `${site}/sitemaps/${languageOfPath(new URL(url).pathname)}.xml`))
      : null;
    let urls;
    if (isSitemapIndex(xml)) {
      // The index names one sitemap per language (server/lib/pages.ts sitemapIndex); only those on the site are read.
      urls = [];
      for (const part of sitemapUrls(xml).filter(
        (url) => new URL(url).host === new URL(site).host && (!neededSitemaps || neededSitemaps.has(url))
      )) {
        const sitemap = await get(part);
        if (!sitemap.ok) return `Not sent: ${part} answered ${sitemap.status}.`;
        urls.push(...sitemapUrls(await sitemap.text()));
      }
    } else {
      urls = sitemapUrls(xml);
    }
    const filtered = wanted ? urls.filter((url) => wanted.has(url)) : urls;
    const { urlList, ...rest } = payload(site, [...new Set(filtered)]);
    if (!urlList.length) return 'Not sent: the sitemap has no addresses.';
    const answers = [];
    for (let start = 0; start < urlList.length; start += MAX_URLS) {
      const reply = await get(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ ...rest, urlList: urlList.slice(start, start + MAX_URLS) })
      });
      answers.push(`${reply.status} (${MEANING[reply.status] ?? 'unexpected'})`);
    }
    return answers.length === 1
      ? `Sent ${urlList.length} addresses: IndexNow answered ${answers[0]}.`
      : `Sent ${urlList.length} addresses in ${answers.length} requests: IndexNow answered ${answers.join(', ')}.`;
  } catch (error) {
    return `Not sent: ${error instanceof Error ? error.message : String(error)}.`;
  }
}

/**
 * The files changed between two commits, by git. The last commit sent comes back from the job's cache, so it is taken
 * only as a full SHA (anything else throws, and every address is sent), and git reads both commits as revisions,
 * never as options.
 * @param {string} from
 * @param {string} to
 * @returns {string[]}
 */
const SUBMODULES = new Set(['lib/core', 'lib/catalog']);

export function gitChangedFiles(from, to) {
  if (!/^[0-9a-f]{40}$/.test(from)) throw new Error(`the last commit sent (${from}) is not a full SHA`);
  const top = execFileSync('git', ['diff', '--name-only', '--end-of-options', from, to], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
  const expanded = [];
  for (const file of top) {
    if (!SUBMODULES.has(file)) {
      expanded.push(file);
      continue;
    }
    const raw = execFileSync('git', ['diff', '--raw', '--no-abbrev', '--end-of-options', from, to, '--', file], {
      encoding: 'utf8'
    });
    const m = /^:160000 160000 ([0-9a-f]{40}) ([0-9a-f]{40})\b/m.exec(raw);
    if (!m || /^0+$/.test(m[1]) || /^0+$/.test(m[2])) {
      expanded.push(file);
      continue;
    }
    const inner = execFileSync('git', ['-C', file, 'diff', '--name-only', '--end-of-options', m[1], m[2]], {
      encoding: 'utf8'
    })
      .split('\n')
      .filter(Boolean);
    expanded.push(...inner.map((sub) => `${file}/${sub}`));
  }
  return expanded;
}

/**
 * Whether `ping`'s summary line means every changed page was handled (either IndexNow accepted every
 * batch with 200/202, or nothing affecting live pages changed) so the deploy commit can be recorded.
 * @param {string} line
 * @returns {boolean}
 */
export const shouldRecord = (line) => {
  if (/^Not sent: nothing a (?:live )?page shows changed /.test(line)) return true;
  const m = /^Sent \d+ addresses(?: in \d+ requests)?: IndexNow answered (.+)\.$/.exec(line);
  if (!m) return false;
  return m[1].split(', ').every((entry) => /^20[02] \(/.test(entry));
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [site = '', to = '', from = ''] = process.argv.slice(2);
  const line = await ping({ site, to, from: from || undefined });
  console.log(line);
  if (process.env.INDEXNOW_LAST_FILE && shouldRecord(line) && /^[0-9a-f]{40}$/.test(to)) {
    writeFileSync(process.env.INDEXNOW_LAST_FILE, `${to}\n`);
  }
  if (process.env.GITHUB_STEP_SUMMARY) {
    try {
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, `IndexNow: ${line}\n`);
    } catch {
      // A summary not written is no reason to fail.
    }
  }
  process.exit(0);
}
