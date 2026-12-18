import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { expect } from 'chai';
import { INDEXNOW_KEY } from '../../lib/indexnow.js';
import languages from '../../lib/regions/languages.js';
import {
  ENDPOINT,
  MAX_URLS,
  affectedUrls,
  changesContent,
  gitChangedFiles,
  isSitemapIndex,
  payload,
  ping,
  shouldRecord,
  sitemapUrls
} from '../../scripts/indexnow.mjs';
import { sitemap, sitemapIndex, sitemapPath } from '../lib/pages.ts';

// Telling search engines about changed pages after a production deploy (scripts/indexnow.mjs).
const SITE = 'https://glazecalcapp.com';

/** Every address in the app's sitemaps, as the site serves them: one per language. */
let cachedIndex: string | undefined;
const cachedSitemaps = new Map<string, string>();
const cachedSitemapIndex = () => (cachedIndex ??= sitemapIndex(SITE));
const cachedSitemap = (code: string) => {
  let xml = cachedSitemaps.get(code);
  if (!xml) {
    xml = sitemap(SITE, undefined, undefined, undefined, code);
    cachedSitemaps.set(code, xml);
  }
  return xml;
};
const allUrls = () => languages.LIVE_LANGUAGES.flatMap((code) => sitemapUrls(cachedSitemap(code)));

/**
 * A fetch that answers the sitemap index and each language's sitemap with the app's own, and IndexNow
 * with `status`, keeping what was posted.
 */
function fakeFetch(status: number | Error) {
  const posted: Array<Record<string, unknown>> = [];
  const get = (async (url: string, init?: RequestInit) => {
    if (url === SITE + '/sitemap.xml') return new Response(cachedSitemapIndex(), { status: 200 });
    const code = languages.LIVE_LANGUAGES.find((live) => url === SITE + sitemapPath(live));
    if (code) return new Response(cachedSitemap(code), { status: 200 });
    expect(url).to.equal(ENDPOINT);
    posted.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
    if (status instanceof Error) throw status;
    return new Response(null, { status });
  }) as typeof fetch;
  return { get, posted };
}

describe('IndexNow', function () {
  this.timeout(60000);
  it('serves its key from client/public as <key>.txt, with the key alone', () => {
    expect(INDEXNOW_KEY).to.match(/^[0-9a-f]{32}$/);
    const file = path.join(import.meta.dirname, '..', '..', 'client', 'public', INDEXNOW_KEY + '.txt');
    expect(fs.readFileSync(file, 'utf8')).to.equal(INDEXNOW_KEY);
  });

  it('counts a change to the client, the guides, lib or data as one to the pages', () => {
    expect(changesContent(['client/public/i18n/de.json'])).to.equal(true);
    expect(changesContent(['docs/guides/firing.md'])).to.equal(true);
    expect(changesContent(['lib/catalog/data/materials.ndjson'])).to.equal(true);
    expect(changesContent(['lib/pages.js'])).to.equal(true);
    expect(changesContent(['server/lib/pages.ts'])).to.equal(true);
    expect(changesContent(['server/routes/recipes.ts', '.github/workflows/ci.yml', 'deploy/deploy.sh'])).to.equal(
      false
    );
    expect(
      changesContent([
        'client/i18n-fingerprints/de.json',
        'client/app/app.spec.ts',
        'lib/core/test/math.test.js',
        'lib/catalog/docs/README.md'
      ])
    ).to.equal(false);
    expect(changesContent([])).to.equal(false);
  });

  it("sends the sitemap's addresses: each language's pages, and a page in English only in English alone", () => {
    const urls = sitemapUrls(sitemap(SITE, ['en', 'de']));
    expect(urls).to.include(SITE + '/de/');
    expect(urls).to.include(SITE + '/de/guides/firing');
    expect(urls).to.include(SITE + '/guides/learn-with-john-britt');
    expect(urls).not.to.include(SITE + '/de/guides/learn-with-john-britt');
    expect(urls).to.include(SITE + '/materials/silica');
    expect(urls).to.include(SITE + '/de/materials/silica');
    expect(new Set(urls).size).to.equal(urls.length);
    // Signs in and the pages once signed in are noindex and never sent.
    expect(urls).not.to.include(SITE + '/recipe');
  });

  it('reads each escaped character once, &amp; last', () => {
    expect(sitemapUrls('<loc>https://glazecalcapp.com/a?b=1&amp;c=2&amp;lt;3</loc>')).to.deep.equal([
      'https://glazecalcapp.com/a?b=1&c=2&lt;3'
    ]);
    expect(sitemapUrls('<loc>https://glazecalcapp.com/&lt;&gt;&quot;</loc>')).to.deep.equal([
      'https://glazecalcapp.com/<>"'
    ]);
  });

  it('reads the sitemap index, and each sitemap it names', () => {
    const index = sitemapIndex(SITE, ['en', 'de'], {});
    expect(isSitemapIndex(index)).to.equal(true);
    expect(isSitemapIndex(sitemap(SITE, ['en', 'de']))).to.equal(false);
    expect(sitemapUrls(index)).to.deep.equal([SITE + '/sitemaps/en.xml', SITE + '/sitemaps/de.xml']);
  });

  it('sends the key, where it is, and only addresses on the host', () => {
    expect(payload(SITE, [SITE + '/', 'https://elsewhere.example/'])).to.deep.equal({
      host: 'glazecalcapp.com',
      key: INDEXNOW_KEY,
      keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
      urlList: [SITE + '/']
    });
  });

  it('sends every address once when there is no last commit, in requests of at most 10,000, and says what IndexNow answered', async () => {
    const { get, posted } = fakeFetch(202);
    const line = await ping({ site: SITE + '/', to: 'b', fetch: get });
    const all = allUrls();
    expect(posted).to.have.length(Math.ceil(all.length / MAX_URLS));
    for (const body of posted) expect((body['urlList'] as string[]).length).to.be.at.most(MAX_URLS);
    expect(posted.flatMap((body) => body['urlList'] as string[])).to.deep.equal(all);
    expect(line).to.match(/^Sent \d+ addresses( in \d+ requests)?: IndexNow answered 202/);
  });

  it('sends nothing when nothing a page shows changed, targets localized or content edits, and sends all for shared code', async () => {
    const unchanged = fakeFetch(200);
    expect(
      await ping({ site: SITE, from: 'a', to: 'b', changedFiles: () => ['deploy/deploy.sh'], fetch: unchanged.get })
    ).to.match(/^Not sent: nothing a page shows changed/);
    expect(unchanged.posted).to.have.length(0);

    // Non-live language changes affect no live URLs.
    const nonLive = fakeFetch(200);
    expect(
      await ping({
        site: SITE,
        from: 'a',
        to: 'b',
        changedFiles: () => ['client/public/i18n/en-XA.json'],
        fetch: nonLive.get
      })
    ).to.match(/^Not sent: nothing a live page shows changed/);
    expect(nonLive.posted).to.have.length(0);

    // A single guide translation sends only that guide's localized URL.
    const guide = fakeFetch(200);
    await ping({
      site: SITE,
      from: 'a',
      to: 'b',
      changedFiles: () => ['client/public/i18n/guides/firing/de.md'],
      fetch: guide.get
    });
    expect(guide.posted).to.have.length(1);
    expect(guide.posted[0]!['urlList']).to.deep.equal([SITE + '/de/guides/firing']);

    // A single live language file sends only that language's live pages (no English-only guide under /de/).
    const lang = fakeFetch(200);
    await ping({
      site: SITE,
      from: 'a',
      to: 'b',
      changedFiles: () => ['client/public/i18n/de.json'],
      fetch: lang.get
    });
    expect(lang.posted).to.have.length(1);
    const deUrls = lang.posted[0]!['urlList'] as string[];
    expect(deUrls).to.include(SITE + '/de/');
    expect(deUrls).not.to.include(SITE + '/de/guides/learn-with-john-britt');
    expect(deUrls.every((u) => u.startsWith(SITE + '/de/'))).to.equal(true);

    // Non-public app scopes and llms.txt do not trigger IndexNow blasts.
    expect(
      affectedUrls(SITE, [
        'client/public/i18n/account/de.json',
        'client/public/i18n/notebook/de.json',
        'client/public/i18n/library/de.json',
        'client/public/i18n/chemistry/de.json',
        'client/public/i18n/server/de.json',
        'client/public/llms.txt'
      ])
    ).to.deep.equal([]);

    // Localized material names target non-English material and famous-glaze detail pages.
    const matNameUrls = affectedUrls(SITE, ['data/material-names.json'])!;
    expect(matNameUrls).to.include(SITE + '/de/materials');
    expect(matNameUrls).to.include(SITE + '/de/materials/silica');
    expect(matNameUrls).to.include(SITE + '/de/famous-glazes/oribe');
    expect(matNameUrls).not.to.include(SITE + '/materials');
    expect(matNameUrls).not.to.include(SITE + '/materials/silica');
    expect(matNameUrls).not.to.include(SITE + '/famous-glazes/oribe');

    // Unpublishing a famous glaze still pings /famous-glazes across live languages without pinging the removed slug.
    const unpubUrls = affectedUrls(SITE, ['data/famous-glazes/unpublished-example.json'])!;
    expect(unpubUrls).to.include(SITE + '/famous-glazes');
    expect(unpubUrls).to.include(SITE + '/de/famous-glazes');
    expect(unpubUrls).not.to.include(SITE + '/famous-glazes/unpublished-example');

    // Clay scope edits target that language's clay tools, native clays, and clay/data-sheet materials only.
    const deClayUrls = affectedUrls(SITE, ['client/public/i18n/clay/de.json'])!;
    expect(deClayUrls).to.be.an('array');
    expect(deClayUrls).to.include(SITE + '/de/clays');
    expect(deClayUrls).to.include(SITE + '/de/clays/witgert-nr-10');
    expect(deClayUrls).to.include(SITE + '/de/shrinkage');
    expect(deClayUrls).to.include(SITE + '/de/vitrification');
    expect(deClayUrls).to.include(SITE + '/de/materials/compare');
    expect(deClayUrls).to.include(SITE + '/de/materials/epk-kaolin');
    expect(deClayUrls).not.to.include(SITE + '/de/materials/cornwall-stone');
    expect(deClayUrls).not.to.include(SITE + '/de/cones');
    expect(deClayUrls).not.to.include(SITE + '/clays/reference-stoneware-cone-6');
    expect(deClayUrls).not.to.include(SITE + '/ja/clays/seto-jikido');

    // Standard clay catalog edits target /clays across live languages and each /clays/<slug> in its native language.
    const clayDataUrls = affectedUrls(SITE, ['data/clays.ndjson'])!;
    expect(clayDataUrls).to.be.an('array');
    expect(clayDataUrls).to.include(SITE + '/clays');
    expect(clayDataUrls).to.include(SITE + '/de/clays');
    expect(clayDataUrls).to.include(SITE + '/clays/reference-stoneware-cone-6');
    expect(clayDataUrls).to.include(SITE + '/de/clays/witgert-nr-10');
    expect(clayDataUrls).to.include(SITE + '/ja/clays/seto-jikido');
    expect(clayDataUrls).not.to.include(SITE + '/de/clays/reference-stoneware-cone-6');
    expect(clayDataUrls).not.to.include(SITE + '/clays/witgert-nr-10');
    expect(clayDataUrls).not.to.include(SITE + '/materials/epk-kaolin');

    // Every i18n scope folder under client/public/i18n is classified (either targeted URLs or [] for app-only scopes).
    const i18nRoot = path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n');
    for (const entry of fs.readdirSync(i18nRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      expect(affectedUrls(SITE, [`client/public/i18n/${entry.name}/de.json`]), entry.name).to.be.an('array');
    }

    // Advice data sends only /advice across all live languages.
    expect(affectedUrls(SITE, ['data/advice.ndjson'])).to.have.length(languages.LIVE_LANGUAGES.length);
    const advice = fakeFetch(200);
    await ping({ site: SITE, from: 'a', to: 'b', changedFiles: () => ['data/advice.ndjson'], fetch: advice.get });
    expect(advice.posted).to.have.length(1);
    expect(advice.posted[0]!['urlList']).to.have.length(languages.LIVE_LANGUAGES.length);

    // Shared client code falls back to every live sitemap URL.
    const appEdit = fakeFetch(200);
    await ping({ site: SITE, from: 'a', to: 'b', changedFiles: () => ['client/app/app.ts'], fetch: appEdit.get });
    expect(appEdit.posted.flatMap((body) => body['urlList'] as string[])).to.deep.equal(allUrls());

    // A last commit git does not know (history rewritten): everything.
    const unknown = fakeFetch(200);
    const failing = () => {
      throw new Error('bad revision');
    };
    await ping({ site: SITE, from: 'gone', to: 'b', changedFiles: failing, fetch: unknown.get });
    expect(unknown.posted.length).to.be.at.least(1);
  });

  it('gives git the last commit sent only as a full SHA, and both commits as revisions', () => {
    // The last commit sent comes from the job's cache: never an option such as --output=<file>.
    for (const from of ['--output=/tmp/indexnow', 'HEAD~1', 'ABCDEF' + '0'.repeat(34), '']) {
      expect(() => gitChangedFiles(from, 'HEAD'), from).to.throw(/not a full SHA/);
    }
    const head = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    expect(gitChangedFiles(head, head)).to.deep.equal([]);
  });

  it('refuses any site but production, staging first', async () => {
    const { get, posted } = fakeFetch(200);
    expect(await ping({ site: 'https://staging.glazecalcapp.com', to: 'b', fetch: get })).to.match(/^Not sent/);
    expect(await ping({ site: 'http://localhost:3000', to: 'b', fetch: get })).to.match(/^Not sent/);
    expect(posted).to.have.length(0);
  });

  it('never rejects: a network error, a refusal or a missing sitemap is a line for the summary', async () => {
    expect(await ping({ site: SITE, to: 'b', fetch: fakeFetch(new Error('ECONNRESET')).get })).to.equal(
      'Not sent: ECONNRESET.'
    );
    expect(await ping({ site: SITE, to: 'b', fetch: fakeFetch(403).get })).to.match(
      /answered 403 \(the key was not found/
    );
    expect(await ping({ site: SITE, to: 'b', fetch: fakeFetch(429).get })).to.match(/answered 429/);
    const noSitemap = (async () => new Response('', { status: 502 })) as typeof fetch;
    expect(await ping({ site: SITE, to: 'b', fetch: noSitemap })).to.equal(
      `Not sent: ${SITE}/sitemap.xml answered 502.`
    );
  });

  it('records a commit only when every batch was accepted or nothing live changed', () => {
    expect(
      shouldRecord(
        'Sent 19490 addresses in 2 requests: IndexNow answered 200 (accepted), 202 (accepted; the key is still to be checked).'
      )
    ).to.equal(true);
    expect(shouldRecord('Not sent: nothing a page shows changed from a to b.')).to.equal(true);
    expect(shouldRecord('Not sent: nothing a live page shows changed from a to b.')).to.equal(true);
    expect(shouldRecord('Not sent: https://glazecalcapp.com/sitemaps/lg.xml answered 502.')).to.equal(false);
    expect(shouldRecord('Not sent: ECONNRESET.')).to.equal(false);
    expect(shouldRecord('Sent 10 addresses: IndexNow answered 429 (too many requests).')).to.equal(false);
    expect(
      shouldRecord(
        'Sent 19490 addresses in 2 requests: IndexNow answered 200 (accepted), 403 (the key was not found at its address).'
      )
    ).to.equal(false);
  });

  it('checks out submodules and guards read-only artifact saving in the deploy workflow indexnow job', () => {
    const workflow = fs.readFileSync(
      path.join(import.meta.dirname, '..', '..', '.github', 'workflows', 'deploy.yml'),
      'utf8'
    );
    const indexnowJob = workflow.slice(workflow.indexOf('\n  indexnow:\n'));
    expect(indexnowJob).to.match(/submodules:\s*true/);
    expect(indexnowJob).to.match(/actions:\s*read/);
    expect(indexnowJob).not.to.match(/:\s*write\b/);
    expect(indexnowJob).to.include('actions/download-artifact@');
    expect(indexnowJob).to.include('actions/upload-artifact@');
    expect(indexnowJob).to.match(/if:\s*steps\.send\.outputs\.save\s*==\s*'true'/);
  });
});
