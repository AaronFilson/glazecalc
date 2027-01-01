import fs from 'node:fs';
import path from 'node:path';
import {
  SEO_SAMPLE_PAGES,
  headerProblems,
  oembedFor,
  pagesToCheck,
  robotsProblems,
  seoPageProblems,
  sitemapIndexProblems,
  sitemapProblems,
  videosIn
} from '../../scripts/live-check.mjs';
import languages from '../../lib/regions/languages.js';
import { pageHtml, prerenderedKey, sitemap, sitemapIndex } from '../lib/pages.ts';
import { expect } from './support/app.ts';

// The checks of a deployed site (scripts/live-check.mjs): the headers it asks
// for are the ones nginx's files add, production's and staging's.
describe('the live checks', () => {
  /** The headers an nginx file adds (add_header ... always), as a reply carries them. */
  const nginxHeaders = (file: string): Record<string, string> =>
    Object.fromEntries(
      [
        ...fs
          .readFileSync(path.join(import.meta.dirname, '..', '..', 'deploy', 'nginx', file), 'utf8')
          .matchAll(/^\s*add_header ([\w-]+) (?:"([^"]*)"|(\S+)) always;/gm)
      ].map(([, name, quoted, bare]) => [name.toLowerCase(), quoted ?? bare])
    );
  const production = {
    ...nginxHeaders('glazecalc.conf'),
    ...nginxHeaders('glazecalc-proxy.conf')
  };
  const staging = nginxHeaders('glazecalc-staging.conf');

  it("passes production's and staging's headers as nginx's files set them", () => {
    expect(headerProblems(production, 'https://glazecalcapp.com')).to.deep.equal([]);
    expect(headerProblems(staging, 'https://staging.glazecalcapp.com')).to.deep.equal([]);
  });

  it('fails a reply without the policy, or with only the app’s', () => {
    const appOnly = { ...production, 'content-security-policy': "connect-src 'self'; form-action 'self'" };
    expect(headerProblems(appOnly, 'https://glazecalcapp.com')).to.have.length(1);
    const none = { ...production };
    delete none['content-security-policy'];
    expect(headerProblems(none, 'https://glazecalcapp.com')[0]).to.match(/Content-Security-Policy/);
  });

  it("fails staging's site on production and production's on staging", () => {
    expect(headerProblems(staging, 'https://glazecalcapp.com')).to.deep.equal([
      'production says X-Robots-Tag: noindex (a staging file?)'
    ]);
    expect(headerProblems(production, 'https://staging.glazecalcapp.com')).to.deep.equal([
      'staging lacks X-Robots-Tag: noindex'
    ]);
  });

  it('reads two policies in one header, as fetch joins them', () => {
    const both = new Headers(production);
    both.set('content-security-policy', "connect-src 'self', " + production['content-security-policy']);
    expect(headerProblems(both, 'https://glazecalcapp.com')).to.deep.equal([]);
  });

  it('checks each live language’s home and every public page at its prerendered canonical address, once each', () => {
    const list = pagesToCheck();
    expect(list).to.include.members([
      '/',
      '/de/',
      '/guides/firing',
      '/cones',
      '/clays',
      '/shrinkage',
      '/vitrification',
      '/materials/compare',
      '/clays/reference-stoneware-cone-6',
      '/de/clays/witgert-nr-10'
    ]);
    expect(list).not.to.include('/clays/witgert-nr-10');
    expect(list).not.to.include('/signup');
    expect(new Set(list).size).to.equal(list.length);
    for (const sample of SEO_SAMPLE_PAGES) {
      expect(list, sample).to.include(sample);
    }
    for (const address of list) {
      expect(prerenderedKey(address), address).to.be.a('string');
    }
  });

  it('checks robots.txt, the sitemap index, per-language sitemaps and page head metadata on production and staging', () => {
    const prod = 'https://glazecalcapp.com';
    const stage = 'https://staging.glazecalcapp.com';
    const robots = fs.readFileSync(
      path.join(import.meta.dirname, '..', '..', 'client', 'public', 'robots.txt'),
      'utf8'
    );
    expect(robotsProblems(200, robots, prod)).to.eql([]);
    expect(robotsProblems(200, robots.replace(/Disallow: \/mcp\r?\n/, ''), prod)).to.include('does not disallow /mcp');
    expect(
      robotsProblems(
        200,
        'User-agent: *\nDisallow: /api/\nDisallow: /mcp\n\nUser-agent: Applebot\nCrawl-delay: 5\nDisallow: /api/\n\nSitemap: https://glazecalcapp.com/sitemap.xml\n',
        prod
      )
    ).to.include('applebot does not disallow /mcp');
    expect(robotsProblems(200, robots, stage)).to.include('staging does not disallow /');
    expect(robotsProblems(200, 'User-agent: *\nDisallow: /\n', stage)).to.eql([]);
    expect(robotsProblems(200, 'User-agent: *\nDisallow: /\n', prod)).to.include('production disallows /');

    expect(sitemapIndexProblems(200, sitemapIndex(prod), prod)).to.eql([]);
    expect(sitemapIndexProblems(404, 'Not found', stage)).to.eql([]);
    expect(sitemapIndexProblems(200, sitemapIndex(stage), stage)).to.eql(['staging answered 200 instead of 404']);
    expect(sitemapProblems(200, sitemap(prod, undefined, undefined, {}, 'en'), prod, 'en')).to.eql([]);
    expect(sitemapProblems(200, sitemap(prod, undefined, undefined, {}, 'de'), prod, 'de')).to.eql([]);
    expect(sitemapProblems(404, 'Not found', stage, 'en')).to.eql([]);

    const shell =
      '<!doctype html><html lang="en"><head>' +
      '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Article"}</script>' +
      '</head><body><h1>Firing</h1></body></html>';
    const indexed = pageHtml(shell, '/de/guides/firing', prod);
    expect(seoPageProblems(indexed, '/de/guides/firing', prod)).to.eql([]);
    expect(seoPageProblems(indexed.replace('application/ld+json', 'text/plain'), '/de/guides/firing', prod)).to.eql([
      'has 0 ld+json blocks, expected 1'
    ]);
    const fallback = pageHtml(shell, '/de/guides/learn-with-john-britt', prod);
    expect(seoPageProblems(fallback, '/de/guides/learn-with-john-britt', prod, { englishOnly: true })).to.eql([]);
    expect(seoPageProblems(fallback, '/de/guides/learn-with-john-britt', prod)).to.include(
      'carries meta noindex on an indexed page'
    );
    const nativeClay = pageHtml(shell, '/de/clays/witgert-nr-10', prod);
    expect(seoPageProblems(nativeClay, '/de/clays/witgert-nr-10', prod, { singleLanguage: true })).to.eql([]);
    const wantedHreflangs =
      languages.LIVE_LANGUAGES.reduce((sum, code) => sum + languages.hreflangTagsFor(code).length, 0) + 1;
    expect(seoPageProblems(indexed, '/de/guides/firing', prod, { singleLanguage: true })).to.include(
      `has ${wantedHreflangs} hreflang links on a single-language page`
    );
    expect(
      seoPageProblems(indexed.replace('hreflang="es-MX"', 'hreflang="es-419"'), '/de/guides/firing', prod)
    ).to.include('carries invalid hreflang="es-419"');
    expect(sitemapProblems(200, sitemap(prod, undefined, undefined, {}, 'ceb'), prod, 'ceb')).to.eql([]);
    const cebPage = pageHtml(shell, '/ceb/guides/firing', prod);
    expect(seoPageProblems(cebPage, '/ceb/guides/firing', prod)).to.eql([]);
  });

  it("can check John Britt's videos the course companion links, by YouTube's oEmbed, when asked", () => {
    const guide = fs.readFileSync(
      path.join(
        import.meta.dirname,
        '..',
        '..',
        'client',
        'public',
        'i18n',
        'guides',
        'learn-with-john-britt',
        'en.md'
      ),
      'utf8'
    );
    const videos = videosIn(guide);
    expect(videos).to.have.length(49);
    expect(videos[0]).to.eql({
      title: 'Description of UMF (Unity Molecular Formula) Structure (Free Online Glaze Class Pt. 1 )',
      url: 'https://www.youtube.com/watch?v=YNWdd6R6a4Q'
    });
    expect(videosIn('[a](https://www.youtube.com/watch?v=x1) [b](https://www.youtube.com/watch?v=x1)')).to.have.length(
      1
    );
    expect(oembedFor('https://www.youtube.com/watch?v=_r1pAjX_RQU')).to.equal(
      'https://www.youtube.com/oembed?format=json&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D_r1pAjX_RQU'
    );
    // Never part of the checks after a deploy.
    const workflow = fs.readFileSync(
      path.join(import.meta.dirname, '..', '..', '.github', 'workflows', 'live-checks.yml'),
      'utf8'
    );
    expect(workflow).not.to.include('--videos');
  });
});
