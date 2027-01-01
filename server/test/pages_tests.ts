import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { isLocalUrl } from '../app.ts';
import {
  APP_PAGES,
  ENGLISH_ONLY_PAGES,
  ID_PAGES,
  MATERIAL_PAGES,
  PUBLIC_PAGES,
  REFERENCE_PAGES,
  isAppOnlyPage,
  isEnglishOnlyPage,
  isPage,
  isPrivatePage,
  looksLikeFile,
  ogLocale,
  pageHtml,
  prerenderLanguages,
  prerenderedKey,
  sitemap,
  sitemapIndex,
  withNonce
} from '../lib/pages.ts';
import {
  CLAY_PAGES,
  CLAY_TOOL_PAGES,
  FAMOUS_GLAZE_PAGES,
  PARTLY_TRANSLATED_PAGES,
  clayLanguageOf,
  clayScopeTranslated,
  englishOnlyIn,
  famousTranslatedIn,
  materialTranslatedIn
} from '../../lib/pages.js';
import languages from '../../lib/regions/languages.js';
import materialSlugs, { materialSlug } from '../../lib/material-slug.js';
import { OG_IMAGES } from '../../lib/og-images.js';
import { pageHeadKeys, pageSources } from '../../lib/page-dates.js';
import {
  GIT_PATHS,
  allPageDates,
  blameKeyDates,
  blameMaterialNameDates,
  newestDates,
  newestOf,
  submoduleLog
} from '../../scripts/page-dates.mjs';
import { base, expect, site } from './support/app.ts';

// What search engines and link previews read before the app's script runs:
// each page's language, its address, and its other languages
// (docs/adr/0013-translations.md).
const HTML = `<!doctype html>
<html lang="en">
  <head>
    <title>Glazecalc: a free glaze chemistry calculator for potters</title>
    <meta
      name="description"
      content="Enter a glaze recipe and see its unity molecular formula."
    />
    <meta property="og:title" content="Glazecalc" />
    <meta
      property="og:description"
      content="See any glaze recipe's unity molecular formula."
    />
    <meta property="og:url" content="https://glazecalcapp.com/" />
    <meta property="og:image:alt" content="Glazecalc: understand your glazes, not just mix them." />
  </head>
  <body><gc-root></gc-root></body>
</html>`;
const SITE = 'https://glazecalcapp.com';

/** Where a request for exactly this path is sent, if anywhere. HTTP clients would turn a \ in it into a /. */
const redirectOf = (pathname: string): Promise<{ status?: number; location?: string }> =>
  new Promise((resolve, reject) => {
    http
      .get(base() + '/', { path: pathname }, (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location });
      })
      .on('error', reject);
  });

describe('pages in each language', () => {
  it('writes the language, direction and address of an English page, with no other languages while none is offered', () => {
    const html = pageHtml(HTML, '/guides/firing', SITE, {}, ['en']);
    expect(html).to.include('<html lang="en" dir="ltr">');
    expect(html).to.include('<link rel="canonical" href="https://glazecalcapp.com/guides/firing" />');
    expect(html).to.include('<meta property="og:url" content="https://glazecalcapp.com/guides/firing" />');
    expect(html).not.to.include('hreflang');
    expect(html).not.to.include('noindex');
  });

  it('links each page to itself in every language offered, with English as the default', () => {
    const html = pageHtml(HTML, '/de/guides', SITE, {}, ['en', 'de', 'fr']);
    expect(html).to.include('<html lang="de" dir="ltr">');
    expect(html).to.include('<link rel="canonical" href="https://glazecalcapp.com/de/guides" />');
    for (const [code, address] of [
      ['en', '/guides'],
      ['de', '/de/guides'],
      ['fr', '/fr/guides'],
      ['x-default', '/guides']
    ]) {
      expect(html).to.include(`<link rel="alternate" hreflang="${code}" href="https://glazecalcapp.com${address}" />`);
    }
  });

  it("keeps a language not yet offered out of search results, and sets a right-to-left one's direction", () => {
    const html = pageHtml(HTML, '/ar/recipe', SITE);
    expect(html).to.include('<html lang="ar" dir="rtl">');
    expect(html).to.include('<meta name="robots" content="noindex" />');
    expect(html).not.to.include('hreflang');
  });

  it('offers Japanese now it is live, indexed and in the sitemap', () => {
    const japanese = languages.languageFor('ja');
    expect(japanese).to.include({ name: '日本語', english: 'Japanese', dir: 'ltr', live: true });
    expect(japanese).not.to.have.property('plainNotice');
    expect(languages.LIVE_LANGUAGES).to.include('ja');
    const html = pageHtml(HTML, '/ja/guides', SITE);
    expect(html).to.include('<html lang="ja" dir="ltr">');
    expect(html).not.to.include('<meta name="robots" content="noindex" />');
    expect(sitemap(SITE)).to.include('/ja/');
  });

  it('offers Turkish, with the standard notice rather than the plainer one', () => {
    const turkish = languages.languageFor('tr');
    expect(turkish).to.include({ name: 'Türkçe', english: 'Turkish', dir: 'ltr', live: true });
    expect(turkish).not.to.have.property('plainNotice');
    expect(languages.LIVE_LANGUAGES).to.include('tr');
    const html = pageHtml(HTML, '/tr/guides', SITE);
    expect(html).to.include('<html lang="tr" dir="ltr">');
    expect(html).not.to.include('<meta name="robots" content="noindex" />');
    expect(sitemap(SITE)).to.include('/tr/');
  });

  it('offers Thai, Vietnamese and Indonesian, with the standard notice rather than the plainer one', () => {
    for (const [code, name, english] of [
      ['th', 'ภาษาไทย', 'Thai'],
      ['vi', 'Tiếng Việt', 'Vietnamese'],
      ['id', 'Bahasa Indonesia', 'Indonesian']
    ]) {
      const language = languages.languageFor(code);
      expect(language).to.include({ name, english, dir: 'ltr', live: true });
      expect(language).not.to.have.property('plainNotice');
      expect(languages.LIVE_LANGUAGES).to.include(code);
      const html = pageHtml(HTML, `/${code}/guides`, SITE);
      expect(html).to.include(`<html lang="${code}" dir="ltr">`);
      expect(html).not.to.include('<meta name="robots" content="noindex" />');
      expect(html).to.include(`hreflang="${code}"`);
      expect(sitemap(SITE)).to.include(`/${code}/`);
    }
  });

  it('offers Traditional Chinese, Korean and Simplified Chinese, with the standard notice rather than the plainer one', () => {
    for (const [code, name, english] of [
      ['zh-Hant', '繁體中文', 'Traditional Chinese'],
      ['ko', '한국어', 'Korean'],
      ['zh-Hans', '简体中文', 'Simplified Chinese']
    ]) {
      const language = languages.languageFor(code);
      expect(language).to.include({ name, english, dir: 'ltr', live: true });
      expect(language).not.to.have.property('plainNotice');
      expect(languages.LIVE_LANGUAGES).to.include(code);
      const html = pageHtml(HTML, `/${code}/guides`, SITE);
      expect(html).to.include(`<html lang="${code}" dir="ltr">`);
      expect(html).not.to.include('<meta name="robots" content="noindex" />');
      expect(sitemap(SITE)).to.include(`/${code}/`);
    }
    expect(languages.canonicalLanguagePath('/zh-hans/recipe')).to.equal('/zh-Hans/recipe');
  });

  it('offers Arabic, right to left, and Hindi, with the standard notice rather than the plainer one', () => {
    for (const [code, name, english, dir] of [
      ['ar', 'العربية', 'Arabic', 'rtl'],
      ['hi', 'हिन्दी', 'Hindi', 'ltr']
    ]) {
      const language = languages.languageFor(code);
      expect(language).to.include({ name, english, dir, live: true });
      expect(language).not.to.have.property('plainNotice');
      expect(language).not.to.have.property('base');
      expect(languages.LIVE_LANGUAGES).to.include(code);
      const html = pageHtml(HTML, `/${code}/guides`, SITE);
      expect(html).to.include(`<html lang="${code}" dir="${dir}">`);
      expect(html).not.to.include('<meta name="robots" content="noindex" />');
      expect(html).to.include(`hreflang="${code}"`);
      expect(sitemap(SITE)).to.include(`/${code}/`);
    }
    expect(languages.languageOfPath('/hi/recipe')).to.equal('hi');
    expect(languages.canonicalLanguagePath('/HI/recipe')).to.equal('/hi/recipe');
  });

  it('offers Urdu, right to left, and Bengali, with the standard notice rather than the plainer one', () => {
    for (const [code, name, english, dir] of [
      ['ur', 'اردو', 'Urdu', 'rtl'],
      ['bn', 'বাংলা', 'Bengali', 'ltr']
    ]) {
      const language = languages.languageFor(code);
      expect(language).to.include({ name, english, dir, live: true });
      expect(language).not.to.have.property('plainNotice');
      expect(language).not.to.have.property('base');
      expect(languages.LIVE_LANGUAGES).to.include(code);
      const html = pageHtml(HTML, `/${code}/guides`, SITE);
      expect(html).to.include(`<html lang="${code}" dir="${dir}">`);
      expect(html).not.to.include('<meta name="robots" content="noindex" />');
      expect(html).to.include(`hreflang="${code}"`);
      expect(sitemap(SITE)).to.include(`/${code}/`);
    }
    // Bengali's text shows its figures in the digits its numbers are in; Urdu's stays 0–9, as Pakistan writes.
    expect(languages.languageFor('bn')).to.include({ textDigits: true });
    expect(languages.languageFor('ur')).not.to.have.property('textDigits');
    expect(languages.languageOfPath('/bn/recipe')).to.equal('bn');
    expect(languages.canonicalLanguagePath('/UR/recipe')).to.equal('/ur/recipe');
  });

  it('offers Tamil, Marathi, Kannada, Telugu, Gujarati, Malayalam, Punjabi and Odia, written for India, and Nepali and Sinhala, for Nepal and Sri Lanka, with the standard notice', () => {
    // Built once: the whole site's sitemap is slow enough that ten builds ran close to the timeout.
    const map = sitemap(SITE);
    for (const [code, name, english] of [
      ['ta', 'தமிழ்', 'Tamil'],
      ['mr', 'मराठी', 'Marathi'],
      ['kn', 'ಕನ್ನಡ', 'Kannada'],
      ['te', 'తెలుగు', 'Telugu'],
      ['gu', 'ગુજરાતી', 'Gujarati'],
      ['ml', 'മലയാളം', 'Malayalam'],
      ['pa', 'ਪੰਜਾਬੀ'.normalize('NFC'), 'Punjabi'],
      ['or', 'ଓଡ଼ିଆ'.normalize('NFC'), 'Odia'],
      ['ne', 'नेपाली', 'Nepali'],
      ['si', 'සිංහල', 'Sinhala']
    ]) {
      const language = languages.languageFor(code);
      expect(language).to.include({ name, english, dir: 'ltr', live: true });
      expect(language).not.to.have.property('plainNotice');
      expect(language).not.to.have.property('base');
      // Their pages show figures as the reader's settings format numbers; the text itself stays 0–9.
      expect(language).not.to.have.property('textDigits');
      expect(languages.LIVE_LANGUAGES).to.include(code);
      const html = pageHtml(HTML, `/${code}/guides`, SITE);
      expect(html).to.include(`<html lang="${code}" dir="ltr">`);
      expect(html).not.to.include('<meta name="robots" content="noindex" />');
      expect(html).to.include(`hreflang="${code}"`);
      expect(map).to.include(`/${code}/`);
      expect(languages.languageOfPath(`/${code}/recipe`)).to.equal(code);
    }
    expect(languages.canonicalLanguagePath('/KN/recipe')).to.equal('/kn/recipe');
  });

  it("puts the language's title and description in, written safely", () => {
    const html = pageHtml(
      HTML,
      '/de/',
      SITE,
      { title: 'Glazecalc: Glasurrechner "frei"', description: 'Rezepte & mehr' },
      ['en', 'de']
    );
    expect(html).to.include('<title>Glazecalc: Glasurrechner &quot;frei&quot;</title>');
    expect(html).to.include('<meta property="og:title" content="Glazecalc: Glasurrechner &quot;frei&quot;" />');
    expect(html).to.include('content="Rezepte &amp; mehr"');
    // An address with quotes in it cannot end the attribute.
    expect(pageHtml(HTML, '/a"><script>', SITE)).to.include(
      'content="https://glazecalcapp.com/a&quot;&gt;&lt;script&gt;"'
    );
  });

  it("gives link previews the language's description and image text too", () => {
    const html = pageHtml(
      HTML,
      '/de/guides',
      SITE,
      { description: 'Glasurrezept eingeben', imageAlt: 'Glazecalc: Verstehen Sie Ihre Glasuren' },
      ['en', 'de']
    );
    expect(html).to.match(/property="og:description"\s+content="Glasurrezept eingeben"/);
    expect(html).to.include('<meta property="og:image:alt" content="Glazecalc: Verstehen Sie Ihre Glasuren" />');
    expect(html).not.to.include('See any glaze');
    expect(html).not.to.include('understand your glazes');
  });

  describe('the preview image', () => {
    const WITH_IMAGE = HTML.replace(
      '</head>',
      '<meta property="og:image" content="https://glazecalcapp.com/og-image.png" />\n' +
        '<meta name="twitter:card" content="summary_large_image" />\n' +
        '<meta name="twitter:image" content="https://glazecalcapp.com/og-image.png" />\n</head>'
    );
    const images = (html: string) => [
      /property="og:image"\s+content="([^"]*)"/.exec(html)?.[1],
      /name="twitter:image"\s+content="([^"]*)"/.exec(html)?.[1]
    ];
    const german = SITE + '/' + OG_IMAGES['de'];
    const english = SITE + '/' + OG_IMAGES['en'];

    it("is the language's own, in og:image and twitter:image", () => {
      expect(OG_IMAGES['de']).to.match(/^og\/de\.[0-9a-f]{8}\.(png|jpg)$/);
      expect(images(pageHtml(WITH_IMAGE, '/de/', SITE, {}, ['en', 'de']))).to.deep.equal([german, german]);
      expect(images(pageHtml(WITH_IMAGE, '/de/guides/firing', SITE, {}, ['en', 'de']))).to.deep.equal([german, german]);
    });

    it('is the English on an English page, in a language not offered, and on a page in English only', () => {
      expect(images(pageHtml(WITH_IMAGE, '/', SITE, {}, ['en', 'de']))).to.deep.equal([english, english]);
      expect(images(pageHtml(WITH_IMAGE, '/de/', SITE, {}, ['en']))).to.deep.equal([english, english]);
      expect(images(pageHtml(WITH_IMAGE, '/de/guides/learn-with-john-britt', SITE, {}, ['en', 'de']))).to.deep.equal([
        english,
        english
      ]);
      const localized = WITH_IMAGE.replace('</head>', '<meta property="og:image:alt" content="German alt" /></head>');
      const replaced = pageHtml(
        localized,
        '/de/guides/learn-with-john-britt',
        SITE,
        { imageAlt: 'German alt', englishImageAlt: 'English alt' },
        ['en', 'de'],
        true
      );
      expect(/property="og:image:alt"\s+content="([^"]*)"/.exec(replaced)?.[1]).to.equal('English alt');
    });

    it('keeps one twitter:card', () => {
      expect(pageHtml(WITH_IMAGE, '/de/', SITE, {}, ['en', 'de']).match(/twitter:card/g)).to.have.length(1);
    });

    it("is in the page the server sends, with index.html's twitter:card", async function () {
      const html = (await site().get('/de/')).text;
      // Needs a client build (CI builds before testing; locally: npm run build).
      if (!/property="og:image"/.test(html)) this.skip();
      const origin = new URL(/property="og:url"\s+content="([^"]*)"/.exec(html)![1]!).origin;
      expect(images(html)).to.deep.equal([origin + '/' + OG_IMAGES['de'], origin + '/' + OG_IMAGES['de']]);
      expect(html.match(/name="twitter:card"/g)).to.have.length(1);
    });
  });

  it("keeps a prerendered page's own title and description, and still writes its address and languages", () => {
    const html = pageHtml(
      HTML,
      '/de/guides/firing',
      SITE,
      { title: 'Titel der Startseite', description: 'Beschreibung der Startseite', imageAlt: 'Bildtext' },
      ['en', 'de'],
      true
    );
    expect(html).to.include('<title>Glazecalc: a free glaze chemistry calculator for potters</title>');
    expect(html).to.include('content="Enter a glaze recipe and see its unity molecular formula."');
    expect(html).not.to.include('Startseite');
    expect(html).to.include('<html lang="de" dir="ltr">');
    expect(html).to.include('<link rel="canonical" href="https://glazecalcapp.com/de/guides/firing" />');
    expect(html).to.include('<meta property="og:url" content="https://glazecalcapp.com/de/guides/firing" />');
    expect(html).to.include('hreflang="en" href="https://glazecalcapp.com/guides/firing"');
    expect(pageHtml(HTML, '/ar/', SITE, {}, ['en'], true)).to.include('<meta name="robots" content="noindex" />');
  });

  it('names the prerendered file of a public page in a language offered, and no other', () => {
    expect(prerenderedKey('/')).to.equal('en/index.html');
    expect(prerenderedKey('/de/')).to.equal('de/index.html');
    expect(prerenderedKey('/guides/firing')).to.equal('en/guides/firing.html');
    expect(prerenderedKey('/el/guides/firing')).to.equal('el/guides/firing.html');
    expect(prerenderedKey('/de/advice')).to.equal('de/advice.html');
    // Pages once signed in, unknown pages, and languages not offered.
    for (const address of [
      '/signin',
      '/signup',
      '/recipe',
      '/de/recipe',
      '/home',
      '/no-such-page',
      '/xx/guides',
      '/de/nope'
    ]) {
      expect(prerenderedKey(address), address).to.equal(null);
    }
    expect(prerenderedKey('/de/guides', ['en'])).to.equal(null);
    expect(prerenderedKey('/guides', ['en'])).to.equal('en/guides.html');
  });

  it("replaces every nonce placeholder with the reply's, and leaves none", () => {
    const html =
      '<gc-root ngcspnonce="__GC_NONCE__"><style nonce="__GC_NONCE__">a{}</style><style nonce="__GC_NONCE__">';
    const out = withNonce(html, 'ab+/=$&');
    expect(out.match(/nonce="ab\+\/=\$&"/g)).to.have.length(3);
    expect(out).not.to.include('__GC_NONCE__');
  });

  it("gives link previews the page's og:locale, Chinese by its script, and a country code for every live language", () => {
    expect(pageHtml(HTML, '/de/guides', SITE, {}, ['en', 'de'])).to.include(
      '<meta property="og:locale" content="de_DE" />'
    );
    expect(pageHtml(HTML, '/guides', SITE)).to.include('<meta property="og:locale" content="en_US" />');
    expect(
      ['en', 'de', 'pt-PT', 'es-419', 'ga', 'mt', 'ar', 'en-XA', 'zh-Hans', 'zh-Hant', 'ja', 'ko'].map((code) =>
        ogLocale(code)
      )
    ).to.eql([
      'en_US',
      'de_DE',
      'pt_PT',
      'es_MX',
      'ga_IE',
      'mt_MT',
      'ar_EG',
      'en_US',
      'zh_CN',
      'zh_TW',
      'ja_JP',
      'ko_KR'
    ]);
    const locales = languages.LIVE_LANGUAGES.map((code) => ogLocale(code));
    for (const locale of locales) expect(locale).to.match(/^[a-z]{2,3}_[A-Z]{2}$/);
    const seen = new Map<string, string[]>();
    languages.LIVE_LANGUAGES.forEach((code, i) => {
      const list = seen.get(locales[i]!) ?? [];
      list.push(code);
      seen.set(locales[i]!, list);
    });
    expect([...seen.entries()].filter(([, codes]) => codes.length > 1)).to.eql(
      languages.LIVE_LANGUAGES.includes('sr') && languages.LIVE_LANGUAGES.includes('sr-Latn')
        ? [['sr_RS', ['sr', 'sr-Latn']]]
        : []
    );
  });

  it("writes a language's part of an address as its code is written, and nothing else", () => {
    expect(languages.canonicalLanguagePath('/DE/guides')).to.equal('/de/guides');
    expect(languages.canonicalLanguagePath('/pt-pt')).to.equal('/pt-PT');
    expect(languages.canonicalLanguagePath('/PT-pt/guides/firing')).to.equal('/pt-PT/guides/firing');
    expect(languages.canonicalLanguagePath('/EN-xa/recipe')).to.equal('/en-XA/recipe');
    for (const address of ['/de/guides', '/pt-PT/', '/guides', '/', '/EN/guides', '/deutsch', '/xx/recipe']) {
      expect(languages.canonicalLanguagePath(address), address).to.equal(null);
    }
  });

  it('writes a $ in an address or a text as it is', () => {
    for (const [address, written] of [
      ["/x$'", "/x$'"],
      ['/x$&y', '/x$&amp;y'],
      ['/x$1y', '/x$1y'],
      ["/x$2/data-injected='yes'/", "/x$2/data-injected='yes'/"]
    ]) {
      const html = pageHtml(HTML, address!, SITE, { title: "$' and $&", description: '$1$2' });
      expect(html, address).to.include(`<meta property="og:url" content="https://glazecalcapp.com${written}" />`);
      expect(html, address).to.include("<title>$' and $&amp;</title>");
      expect(html, address).to.include('content="$1$2"');
      expect(html.match(/<gc-root>/g), address).to.have.length(1);
    }
  });

  it("names each page's og:locale and the other languages offered as alternates", () => {
    const html = pageHtml(HTML, '/pt-PT/guides', SITE, {}, ['en', 'de', 'pt-PT', 'el']);
    expect(html).to.include('<meta property="og:locale" content="pt_PT" />');
    for (const other of ['en_US', 'de_DE', 'el_GR']) {
      expect(html).to.include(`<meta property="og:locale:alternate" content="${other}" />`);
    }
    expect(html).to.not.include('og:locale:alternate" content="pt_PT"');
    const alone = pageHtml(HTML, '/guides', SITE, {}, ['en']);
    expect(alone).to.include('og:locale" content="en_US"');
    expect(alone).to.not.include('og:locale:alternate');
    // Languages that share Open Graph's language_TERRITORY (Serbian in Cyrillic and Latin) name sr_RS once.
    const serbian = pageHtml(HTML, '/sr/guides', SITE, {}, ['en', 'sr', 'sr-Latn']);
    expect(serbian).to.include('<meta property="og:locale" content="sr_RS" />');
    expect(serbian).to.not.include('og:locale:alternate" content="sr_RS"');
    const englishWithSerbian = pageHtml(HTML, '/guides', SITE, {}, ['en', 'sr', 'sr-Latn']);
    expect(englishWithSerbian.match(/og:locale:alternate" content="sr_RS"/g)).to.have.length(1);
  });

  it('gives a page not offered yet, and an address that is no page, no og:locale', () => {
    expect(pageHtml(HTML, '/ar/guides', SITE, {}, ['en', 'de'])).to.not.include('og:locale');
    expect(pageHtml(HTML, '/nowhere', SITE, {}, ['en', 'de'])).to.not.include('og:locale');
  });

  it('gives an address that is no page of the app no canonical address and no other languages', () => {
    for (const address of ['/no-such-page', '/xx/recipe', '/DE/guides', '/pt/guides', '/de/no-such-page', '/guides/']) {
      const html = pageHtml(HTML, address, SITE, {}, ['en', 'de']);
      expect(html, address).not.to.include('rel="canonical"');
      expect(html, address).not.to.include('hreflang');
    }
  });

  it('tells search engines not to index the pages for signing in and once signed in, with no canonical address or other languages', () => {
    for (const address of ['/recipe', '/de/recipe', '/signin', '/signup', '/de/signup', '/th/account', '/ar/home']) {
      const html = pageHtml(HTML, address, SITE, {}, ['en', 'de', 'th']);
      expect(html.match(/<meta name="robots" content="noindex" \/>/g), address).to.have.length(1);
      expect(html, address).not.to.include('rel="canonical"');
      expect(html, address).not.to.include('hreflang');
      expect(html, address).not.to.include('og:locale');
    }
    // The public pages stay indexed, with their canonical address.
    const guides = pageHtml(HTML, '/de/guides', SITE, {}, ['en', 'de']);
    expect(guides).not.to.include('noindex');
    expect(guides).to.include('<link rel="canonical" href="https://glazecalcapp.com/de/guides" />');
  });

  it('says noindex in a header too, for the pages for signing in and once signed in only', async () => {
    for (const address of ['/recipe', '/de/signin', '/signup', '/account']) {
      const res = await site().get(address);
      expect(res.headers['x-robots-tag'], address).to.equal('noindex');
    }
    for (const address of ['/', '/de/guides', '/advice']) {
      const res = await site().get(address);
      expect(res.headers['x-robots-tag'], address).to.equal(undefined);
    }
  });

  it("sends /index.html to the home page, and a language's bare home to its address with a slash", async () => {
    for (const [from, to] of [
      ['/index.html', '/'],
      ['/index.html?x=1', '/?x=1'],
      ['/de', '/de/'],
      ['/pt-PT?x=1', '/pt-PT/?x=1'],
      ['/zh-Hans', '/zh-Hans/']
    ]) {
      const res = await redirectOf(from!);
      expect(res.status, from).to.equal(301);
      expect(res.location, from).to.equal(to);
    }
    for (const from of ['/de/', '/', '/recipe', '/xx']) {
      expect((await redirectOf(from)).status, from).not.to.equal(301);
    }
  });

  it('keeps a shared recipe out of search results and Referers, with no canonical address or other languages', () => {
    for (const address of ['/shared', '/de/shared']) {
      const html = pageHtml(HTML, address, SITE, {}, ['en', 'de']);
      expect(html, address).to.include('<meta name="robots" content="noindex, nofollow" />');
      expect(html, address).to.include('<meta name="referrer" content="no-referrer" />');
      expect(html, address).not.to.include('rel="canonical"');
      expect(html, address).not.to.include('hreflang');
      expect(html, address).not.to.include('og:locale');
    }
    expect(sitemap(SITE, ['en', 'de'])).not.to.include('shared');
    expect(prerenderedKey('/shared')).to.equal(null);
    expect(pageHtml(HTML, '/recipe', SITE, {}, ['en', 'de'])).not.to.include('name="referrer"');
  });

  it("knows every page in the app's routes", () => {
    const routes = fs.readFileSync(
      path.join(import.meta.dirname, '..', '..', 'client', 'app', 'app.routes.ts'),
      'utf8'
    );
    const pages = [...routes.matchAll(/^\s*path: '([^']*)'/gm)].map((m) => '/' + m[1]).filter((page) => page !== '/**');
    // A page with an id in its address (/connect/:uid) is one of ID_PAGES; the one route of the standard
    // materials' pages (/materials/:slug) stands for MATERIAL_PAGES, a page for each material in the data.
    const ofMaterials = '/materials/:slug';
    const ofClays = '/clays/:slug';
    // Likewise /famous-glazes/:slug for FAMOUS_GLAZE_PAGES; the index is a page only once a glaze is published.
    const ofGlazes = '/famous-glazes/:slug';
    expect(pages).to.include(ofMaterials);
    expect(pages).to.include(ofClays);
    expect(pages).to.include(ofGlazes);
    expect(
      [...APP_PAGES]
        .filter(
          (page) => !MATERIAL_PAGES.includes(page) && !CLAY_PAGES.includes(page) && !FAMOUS_GLAZE_PAGES.includes(page)
        )
        .sort()
    ).to.eql(pages.filter((page) => !page.includes(':') && page !== '/famous-glazes').sort());
    expect(Object.keys(ID_PAGES).sort()).to.eql(
      pages.filter((page) => page.includes(':') && page !== ofMaterials && page !== ofClays && page !== ofGlazes).sort()
    );
  });

  it('knows the consent page by its id, as a private page in any language', () => {
    const uid = 'aB3_dE5-gH7iJ9kL1mN';
    for (const address of ['/connect/' + uid, '/de/connect/' + uid]) {
      expect(isPage(address), address).to.equal(true);
      expect(isPrivatePage(address), address).to.equal(true);
      expect(isAppOnlyPage(address), address).to.equal(false);
      const html = pageHtml(HTML, address, SITE, {}, ['en', 'de']);
      expect(html, address).to.include('<meta name="robots" content="noindex, nofollow" />');
      expect(html, address).to.include('<meta name="referrer" content="no-referrer" />');
      expect(html, address).not.to.include('rel="canonical"');
    }
    for (const address of [
      '/connect',
      '/connect/',
      '/connect/short',
      '/connect/' + uid + '/more',
      '/connect/a.b' + uid
    ]) {
      expect(isPage(address), address).to.equal(false);
    }
    expect(prerenderedKey('/connect/' + uid)).to.equal(null);
  });

  it('tells a file from a page in one pass, even on a long path of dots', () => {
    expect(looksLikeFile('/main-ABC12345.js')).to.equal(true);
    expect(looksLikeFile('/llms.txt')).to.equal(true);
    expect(looksLikeFile('/guides/firing')).to.equal(false);
    expect(looksLikeFile('/a.b/c')).to.equal(false);
    const start = performance.now();
    expect(looksLikeFile('/' + '.'.repeat(50000) + '/')).to.equal(false);
    // A pattern took 2 seconds over this, holding up every other request.
    expect(performance.now() - start).to.be.below(50);
  });

  it('lists each public page in each language offered', () => {
    const one = sitemap(SITE, ['en'], ['en'], {});
    expect(one).to.include('<url><loc>https://glazecalcapp.com/guides/firing</loc></url>');
    expect(one).not.to.include('xhtml:link');
    // No language has the reference pages translated here, whichever are on in lib/regions/languages.js.
    const two = sitemap(SITE, ['en', 'de'], ['en'], {});
    expect(two).to.include(
      '<url><loc>https://glazecalcapp.com/de/guides</loc><xhtml:link rel="alternate" hreflang="en" href="https://glazecalcapp.com/guides"/><xhtml:link rel="alternate" hreflang="de" href="https://glazecalcapp.com/de/guides"/><xhtml:link rel="alternate" hreflang="x-default" href="https://glazecalcapp.com/guides"/></url>'
    );
    // Each public page once in each of the two languages, except:
    // - English-only, reference, material, partly-translated, untranslated famous, and untranslated clay tool pages (1×).
    // - Native-language standard clay pages (/clays/:slug): 1× when their clay.lang is 'en' or 'de', 0× otherwise.
    const partly = Object.values(PARTLY_TRANSLATED_PAGES).filter((codes) => !codes.includes('de')).length;
    const famousOnce = FAMOUS_GLAZE_PAGES.filter((page) => !famousTranslatedIn(page, 'de')).length;
    const clayToolsOnce = clayScopeTranslated('de') ? 0 : CLAY_TOOL_PAGES.length;
    const clayPagesIncluded = CLAY_PAGES.filter((page) => {
      const lang = clayLanguageOf(page);
      return lang === 'en' || lang === 'de';
    }).length;
    const nonClayPages = PUBLIC_PAGES.length - CLAY_PAGES.length;
    const once =
      ENGLISH_ONLY_PAGES.length + REFERENCE_PAGES.length + MATERIAL_PAGES.length + partly + famousOnce + clayToolsOnce;
    expect(two.match(/<url>/g)).to.have.length((nonClayPages - once) * 2 + once + clayPagesIncluded);
  });

  it('indexes each standard clay page only in its native market language', () => {
    const enClay = CLAY_PAGES.find((page) => clayLanguageOf(page) === 'en')!;
    const deClay = CLAY_PAGES.find((page) => clayLanguageOf(page) === 'de')!;
    expect(enClay).to.be.a('string');
    expect(deClay).to.be.a('string');
    expect(prerenderLanguages(enClay, ['en', 'de', 'ja'])).to.deep.equal(['en']);
    expect(prerenderLanguages(deClay, ['en', 'de', 'ja'])).to.deep.equal(['de']);
    expect(englishOnlyIn(deClay, 'de')).to.equal(false);
    expect(englishOnlyIn(deClay, 'en')).to.equal(true);
    const htmlOnWrongLang = pageHtml(
      '<head><title>x</title></head><body></body>',
      deClay,
      SITE,
      { title: 'Clay', description: 'Desc' },
      ['en', 'de']
    );
    expect(htmlOnWrongLang).to.include(`rel="canonical" href="${SITE}/de${deClay}"`);
    expect(htmlOnWrongLang).to.include('noindex');
    expect(pageSources('/clays', 'en')).to.include('data/clays.ndjson');
    expect(pageSources(deClay, 'de')).to.include('data/clays.ndjson');
  });

  it("gives each page the day what it says last changed, in its own language, and no date it doesn't have", () => {
    const dates = { 'en/guides/firing': '2026-10-01', 'de/guides/firing': '2026-11-04', 'en/terms': 'soon' };
    const map = sitemap(SITE, ['en', 'de'], ['en'], dates);
    expect(map).to.include('<loc>https://glazecalcapp.com/guides/firing</loc><lastmod>2026-10-01</lastmod><xhtml:link');
    expect(map).to.include(
      '<loc>https://glazecalcapp.com/de/guides/firing</loc><lastmod>2026-11-04</lastmod><xhtml:link'
    );
    // Not a date: left out, never written into the XML.
    expect(map).to.include('<loc>https://glazecalcapp.com/terms</loc><xhtml:link');
    expect(map).not.to.include('soon');
    expect(map.match(/<lastmod>/g)).to.have.length(2);
  });

  it("dates a page from its own sources: a guide's text in that language, never the app's code", () => {
    // Only content scopes, never the whole root <code>.json; title and meta keys are tracked per key (pageHeadKeys).
    expect(pageSources('/guides/firing', 'de')).to.deep.equal([
      'client/public/i18n/guides/firing/de.md',
      'client/public/i18n/guides/de.json'
    ]);
    // A material's page in a language: that language's labels, notes and hazards, localized generic names, and the data;
    // materials with a physical data sheet or clay material class also read the clay scope.
    expect(pageSources('/materials/cornwall-stone', 'de')).to.deep.equal([
      'client/public/i18n/reference/de.json',
      'client/public/i18n/records/de.json',
      'lib/catalog/data/materials.ndjson',
      'data/material-names.json'
    ]);
    expect(pageSources('/materials/epk-kaolin', 'de')).to.deep.equal([
      'client/public/i18n/reference/de.json',
      'client/public/i18n/records/de.json',
      'client/public/i18n/clay/de.json',
      'lib/catalog/data/materials.ndjson',
      'data/material-names.json'
    ]);
    expect(pageSources('/materials/epk-kaolin', 'en')).to.include('client/public/i18n/clay/en.json');
    expect(pageSources('/materials/cornwall-stone', 'en')).to.include('client/public/i18n/records/en.json');
    expect(pageSources('/terms', 'fr')).to.deep.equal(['client/public/i18n/site/fr.json']);
    // The cone chart's figures, not the code beside them.
    expect(pageSources('/cones', 'de')).to.include('lib/cones/index.js');
    expect(pageSources('/cones', 'de')).to.include('lib/catalog/cones.ts');
    expect(pageSources('/cones', 'de')).not.to.include('lib/cones/');
    // Every source named is in the repository and read by scripts/page-dates.mjs, so no page goes undated.
    const coveredByGit = (source: string) =>
      GIT_PATHS.some((entry) => source === entry || source.startsWith(entry.replace(/\/?$/, '/')));
    const enMessages = JSON.parse(
      fs.readFileSync(path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n', 'en.json'), 'utf8')
    ) as { titles: Record<string, string>; meta: Record<string, string> };
    for (const page of PUBLIC_PAGES) {
      for (const source of pageSources(page, 'en')) {
        expect(fs.existsSync(path.join(import.meta.dirname, '..', '..', source)), `${page}: ${source}`).to.equal(true);
        expect(coveredByGit(source), `${page}: ${source} in GIT_PATHS`).to.equal(true);
      }
      const keys = pageHeadKeys(page);
      expect(
        keys.some((k) => k.startsWith('titles.')),
        `${page} title key`
      ).to.equal(true);
      expect(
        keys.some((k) => k.startsWith('meta.')),
        `${page} meta key`
      ).to.equal(true);
      for (const k of keys) {
        const [section, name] = k.split('.') as ['titles' | 'meta', string];
        expect(enMessages[section], `${page}: ${k}`).to.have.property(name);
      }
    }
    for (const code of languages.REFERENCE_LANGUAGES.filter((live) => languages.LIVE_LANGUAGES.includes(live))) {
      for (const source of pageSources('/materials/silica', code)) {
        expect(fs.existsSync(path.join(import.meta.dirname, '..', '..', source)), `${code}: ${source}`).to.equal(true);
      }
    }
  });

  it('works out the dates from git log: the newest commit of any file a page reads', () => {
    const dates = newestDates(
      [
        '@2026-11-04',
        'client/public/i18n/guides/firing/de.md',
        '',
        '@2026-10-01',
        'client/public/i18n/guides/de.json',
        'client/public/i18n/guides/firing/de.md',
        'lib/cones/index.js'
      ].join('\n')
    );
    expect(dates.get('client/public/i18n/guides/firing/de.md')).to.equal('2026-11-04');
    expect(newestOf(pageSources('/guides/firing', 'de'), dates)).to.equal('2026-11-04');
    expect(newestOf(['lib/cones/'], dates)).to.equal('2026-10-01');
    expect(newestOf(['client/public/i18n/site/de.json'], dates)).to.equal(undefined);
    // Changing an unrelated key in de.json does not bump any page; changing meta.firing bumps only de/guides/firing.
    const porcelain = [
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 1 1 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t{',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 2 2 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t  "titles": {',
      'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 3 3 1',
      'committer-time 1790812800',
      'committer-tz +0000',
      '\t    "firing": "Brennen"',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 4 4 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t  },',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 5 5 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t  "meta": {',
      'cccccccccccccccccccccccccccccccccccccccc 6 6 1',
      'committer-time 1795996800',
      'committer-tz +0000',
      '\t    "firing": "Elektroofen"',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 7 7 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t  },',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 8 8 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t  "safety": {',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 9 9 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t    "dust": "Staub"',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 10 10 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t  }',
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 11 11 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t}'
    ].join('\n');
    const parsed = blameKeyDates(porcelain);
    expect(parsed.get('titles.firing')).to.equal('2026-10-01');
    expect(parsed.get('meta.firing')).to.equal('2026-11-30');
    expect(parsed.has('safety.dust')).to.equal(false);
    // CRLF input must produce the exact same keys and not leak subsequent sections.
    const parsedCrlf = blameKeyDates(porcelain.replace(/\n/g, '\r\n'));
    expect([...parsedCrlf.entries()]).to.deep.equal([...parsed.entries()]);
    const headDates = new Map(Array.from(parsed, ([k, v]) => [`de:${k}`, v]));
    const computed = allPageDates(dates, headDates);
    expect(computed['de/guides/firing']).to.equal('2026-11-30');
    expect(computed['de/terms']).to.equal(undefined);
    expect(allPageDates(dates)['de/guides/firing']).to.equal('2026-11-04');
    expect(allPageDates(dates)['en/guides/firing']).to.equal(undefined);
    // A file that moved keeps its history under its new name.
    const moved = newestDates(
      [
        '@2026-11-20',
        'lib/catalog/data/additives.ndjson',
        '@2026-11-05',
        'lib/core/cones/charts.ts',
        '@2026-11-01',
        'data/materials.ndjson'
      ].join('\n')
    );
    expect(moved.get('lib/catalog/data/materials.ndjson')).to.equal('2026-11-01');
    expect(moved.get('lib/catalog/cones.ts')).to.equal('2026-11-05');
    expect(moved.has('data/materials.ndjson')).to.equal(false);
    expect(moved.has('lib/core/cones/charts.ts')).to.equal(false);

    const namePorcelain = [
      'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 1 1 1',
      'committer-time 1790899200',
      'committer-tz +0000',
      '\t  "de": {',
      'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 2 2 1',
      'committer-time 1790899200',
      'committer-tz +0000',
      '\t    "Silica": {',
      'cccccccccccccccccccccccccccccccccccccccc 3 3 1',
      'committer-time 1796083200',
      'committer-tz +0000',
      '\t      "name": "Quarzmehl"',
      'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 4 4 1',
      'committer-time 1790899200',
      'committer-tz +0000',
      '\t    }',
      'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 5 5 1',
      'committer-time 1790899200',
      'committer-tz +0000',
      '\t  }'
    ].join('\n');
    expect(blameMaterialNameDates(namePorcelain).get('de:/materials/silica')).to.equal('2026-12-01');
  });

  it("dates a library's files by the commit that moved its submodule's pointer, and none by its first", () => {
    const [a, b, c] = ['a'.repeat(40), 'b'.repeat(40), 'c'.repeat(40)];
    const raw = [
      '@2026-12-09',
      `:160000 160000 ${b} ${c} M\tlib/catalog`,
      '@2026-12-01',
      `:160000 160000 ${a} ${b} M\tlib/catalog`,
      '@2026-11-25',
      `:000000 160000 ${'0'.repeat(40)} ${a} A\tlib/catalog`
    ].join('\n');
    const asked: string[] = [];
    const log = submoduleLog(raw, (dir: string, from: string, to: string) => {
      asked.push(`${dir} ${from[0]}..${to[0]}`);
      return from === a ? ['cones.ts', 'data/materials.ndjson'] : ['english.ts'];
    });
    // The pointer first added asks nothing: the files were Glazecalc's own until then.
    expect(asked).to.eql(['lib/catalog b..c', 'lib/catalog a..b']);
    const dates = newestDates(log + '\n@2026-11-01\nlib/catalog/cones.ts');
    expect(dates.get('lib/catalog/english.ts')).to.equal('2026-12-09');
    expect(dates.get('lib/catalog/cones.ts')).to.equal('2026-12-01');
    expect(dates.get('lib/catalog/data/materials.ndjson')).to.equal('2026-12-01');
  });

  it('gives the guide in English only one address for search engines: the English, alone in the sitemap', () => {
    const page = '/guides/learn-with-john-britt';
    expect(ENGLISH_ONLY_PAGES).to.include(page);
    expect(PUBLIC_PAGES).to.include(page);
    expect(isEnglishOnlyPage('/de/guides/learn-with-john-britt')).to.equal(true);
    expect(isEnglishOnlyPage('/de/guides/firing')).to.equal(false);
    const live = ['en', 'de', 'ja'];
    const canonical = '<link rel="canonical" href="https://glazecalcapp.com/guides/learn-with-john-britt" />';

    const english = pageHtml(HTML, page, SITE, {}, live);
    expect(english).to.include(canonical);
    expect(english).not.to.include('noindex');
    expect(english).not.to.include('hreflang');
    expect(english).to.include('<meta property="og:locale" content="en_US" />');
    expect(english).not.to.include('og:locale:alternate');

    for (const code of ['de', 'ja', 'ar']) {
      const copy = pageHtml(HTML, `/${code}${page}`, SITE, {}, live);
      expect(copy, code).to.include(`<html lang="${code}"`);
      expect(copy, code).to.include(canonical);
      expect(copy, code).to.include('<meta name="robots" content="noindex" />');
      expect(copy, code).not.to.include('hreflang');
      expect(copy, code).not.to.include('og:locale');
    }
    // Still prerendered in each language offered, for a quick first paint.
    expect(prerenderedKey('/de' + page, live)).to.equal('de/guides/learn-with-john-britt.html');

    const map = sitemap(SITE, live, languages.REFERENCE_LANGUAGES, {});
    expect(map).to.include('<url><loc>https://glazecalcapp.com/guides/learn-with-john-britt</loc></url>');
    expect(map).not.to.include('/de/guides/learn-with-john-britt');
    expect(map).not.to.match(/hreflang="[^"]*" href="[^"]*learn-with-john-britt"/);
  });

  it('offers the teaching pack to search engines in every language, as the other guides', () => {
    const page = '/guides/teaching-glaze-calculation';
    expect(PUBLIC_PAGES).to.include(page);
    expect(PARTLY_TRANSLATED_PAGES).not.to.have.property(page);
    const live = ['en', 'de', 'ja'];
    const hreflang = (code: string) =>
      `<link rel="alternate" hreflang="${code}" href="https://glazecalcapp.com${code === 'en' ? '' : '/' + code}${page}" />`;

    for (const code of live) {
      const html = pageHtml(HTML, (code === 'en' ? '' : '/' + code) + page, SITE, {}, live);
      expect(html, code).not.to.include('noindex');
      for (const other of live) expect(html, code).to.include(hreflang(other));
      expect(html, code).to.include(
        `<link rel="canonical" href="https://glazecalcapp.com${code === 'en' ? '' : '/' + code}${page}" />`
      );
    }
    expect(prerenderedKey('/de' + page, live)).to.equal('de/guides/teaching-glaze-calculation.html');

    const map = sitemap(SITE, live, languages.REFERENCE_LANGUAGES, {});
    for (const code of ['ja', 'de']) expect(map).to.include(`<loc>https://glazecalcapp.com/${code}${page}</loc>`);
  });

  it("keeps each partly translated guide's languages in step with its files", () => {
    for (const [page, codes] of Object.entries(PARTLY_TRANSLATED_PAGES)) {
      const folder = path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n', 'guides', page.slice(8));
      const files = fs
        .readdirSync(folder)
        .filter((name) => name.endsWith('.md'))
        .map((name) => name.slice(0, -3))
        .sort();
      expect(files, page).to.eql([...codes].sort());
    }
  });

  describe('the reference pages: the cone chart, the materials and a page for each standard material', () => {
    const names = fs
      .readFileSync(path.join(import.meta.dirname, '..', '..', 'lib', 'catalog', 'data', 'materials.ndjson'), 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((line) => (JSON.parse(line) as { name: string }).name);

    it('has a page for each standard material, each at an address of its own', () => {
      expect(MATERIAL_PAGES).to.have.length(names.length);
      expect(new Set(MATERIAL_PAGES).size).to.equal(names.length);
      for (const address of MATERIAL_PAGES) expect(address).to.match(/^\/materials\/[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(MATERIAL_PAGES).to.include('/materials/ferro-frit-3134');
      expect(MATERIAL_PAGES).to.include('/materials/mondre-and-manz-frit-m-1233');
      // The Japanese in a name is left out, and the Latin name before it stays.
      expect(MATERIAL_PAGES).to.include('/materials/amakusa-pottery-stone');
      expect(materialSlug('Lead, Red')).to.equal('lead-red');
      expect(materialSlug('Tile #6 Kaolin')).to.equal('tile-6-kaolin');
    });

    it('lists them, the index and the cone chart among the public pages, each with a copy per translated language', () => {
      for (const address of ['/cones', '/materials', ...MATERIAL_PAGES]) {
        expect(PUBLIC_PAGES, address).to.include(address);
        expect(isPage(address), address).to.equal(true);
        expect(isAppOnlyPage(address), address).to.equal(false);
      }
      for (const address of MATERIAL_PAGES) expect(ENGLISH_ONLY_PAGES, address).not.to.include(address);
      expect(ENGLISH_ONLY_PAGES).to.eql(['/guides/learn-with-john-britt']);
      expect(REFERENCE_PAGES).to.eql(['/cones', '/materials']);
      for (const address of REFERENCE_PAGES) expect(ENGLISH_ONLY_PAGES, address).not.to.include(address);
      // The signed-in page of your own materials is another address, and stays out of the index.
      expect(PUBLIC_PAGES).not.to.include('/material');
      expect(isAppOnlyPage('/material')).to.equal(true);
      expect(isPage('/materials/no-such-material')).to.equal(false);
    });

    it('gives each one its own address for search engines in every translated language, with hreflang and x-default', () => {
      const live = ['en', 'de', 'ja'];
      const english = pageHtml(HTML, '/materials/silica', SITE, {}, live, true);
      expect(english).to.include('<link rel="canonical" href="https://glazecalcapp.com/materials/silica" />');
      expect(english).not.to.include('noindex');
      expect(english).to.include('hreflang="de" href="https://glazecalcapp.com/de/materials/silica"');
      const german = pageHtml(HTML, '/de/materials/silica', SITE, {}, live, true);
      expect(german).to.include('<link rel="canonical" href="https://glazecalcapp.com/de/materials/silica" />');
      expect(german).not.to.include('noindex');
      for (const code of live) {
        const address = 'https://glazecalcapp.com' + (code === 'en' ? '' : '/' + code) + '/materials/silica';
        expect(german, code).to.include(`<link rel="alternate" hreflang="${code}" href="${address}" />`);
      }
      expect(german).to.include(
        '<link rel="alternate" hreflang="x-default" href="https://glazecalcapp.com/materials/silica" />'
      );
      expect(german).to.include('<meta property="og:locale" content="de_DE" />');
      expect(isEnglishOnlyPage('/de/materials/silica')).to.equal(false);
    });

    // A material added in English stays out of the index in another language until its notes are translated
    // (the next test); the round-14 materials were translated before merging, so none is waiting today.
    it('has every note and hazard of every material translated in every live language today', () => {
      for (const code of languages.LIVE_LANGUAGES.filter((live) => languages.REFERENCE_LANGUAGES.includes(live))) {
        expect(
          MATERIAL_PAGES.filter((page) => !materialTranslatedIn(page, code)),
          code
        ).to.eql([]);
      }
      expect(materialTranslatedIn('/materials/silica', 'en')).to.equal(true);
    });

    it('keeps a material out of a language for search while any of its notes or hazards is not translated there', () => {
      const page = '/materials/silica';
      expect(englishOnlyIn(page, 'de')).to.equal(false);
      // The build's list of pages it rendered with English standing in (material-fallback.json) decides too,
      // and is what the server has: its image has no records/, where the answer is yes.
      expect(englishOnlyIn(page, 'de', languages.REFERENCE_LANGUAGES, { de: [page] })).to.equal(true);
      expect(englishOnlyIn(page, 'en', languages.REFERENCE_LANGUAGES, { en: [page] })).to.equal(false);
      const other = MATERIAL_PAGES.find((address) => address !== page)!;
      expect(englishOnlyIn(other, 'de', languages.REFERENCE_LANGUAGES, { de: [page] })).to.equal(false);
      expect(materialTranslatedIn(page, 'xx')).to.equal(true);
      // Such a page is drawn as before, and points to the English, out of the index (as a language not translated).
      const live = ['en', 'de', 'ja'];
      const german = pageHtml(HTML, '/de' + page, SITE, {}, live, true, '', ['en', 'ja']);
      expect(german).to.include(`<link rel="canonical" href="https://glazecalcapp.com${page}" />`);
      expect(german).to.include('<meta name="robots" content="noindex" />');
      expect(german).not.to.include('hreflang');
      // And the English and Japanese name each other alone.
      const japanese = pageHtml(HTML, '/ja' + page, SITE, {}, live, true, '', ['en', 'ja']);
      expect(japanese).to.include('hreflang="ja"');
      expect(japanese).not.to.include('hreflang="de"');
    });

    it('prerenders them in English only while no language has them translated', () => {
      const live = ['en', 'de', 'ja'];
      const reference = ['en'];
      for (const address of ['/cones', '/materials', '/materials/silica']) {
        expect(prerenderedKey(address, live, reference), address).to.equal('en' + address + '.html');
        expect(prerenderedKey('/de' + address, live, reference), address).to.equal(null);
      }
      // The guides in other languages are still rendered, the one in English only too.
      expect(prerenderedKey('/de/guides/firing', live, reference)).to.equal('de/guides/firing.html');
      expect(prerenderLanguages('/materials/silica', live, reference)).to.eql(['en']);
      expect(prerenderLanguages('/guides/firing', live, reference)).to.eql(live);
      // By default, the languages switched on in lib/regions/languages.js.
      const on = languages.LIVE_LANGUAGES.filter((code) => languages.REFERENCE_LANGUAGES.includes(code));
      expect(prerenderLanguages('/cones', languages.LIVE_LANGUAGES)).to.eql(on);
    });

    it('puts each in the sitemap once, at its English address, while no language has them translated', () => {
      const map = sitemap(SITE, ['en', 'de'], ['en'], {});
      for (const address of ['/cones', '/materials', ...MATERIAL_PAGES]) {
        expect(map, address).to.include(`<url><loc>https://glazecalcapp.com${address}</loc></url>`);
        expect(map, address).not.to.include(`/de${address}</loc>`);
      }
    });

    describe('in a language they are translated into', () => {
      const live = ['en', 'de', 'ja'];
      const reference = ['en', 'de'];

      it('renders the cone chart, the list and each material in it', () => {
        for (const address of ['/cones', '/materials', '/materials/silica']) {
          expect(prerenderedKey('/de' + address, live, reference), address).to.equal('de' + address + '.html');
          expect(prerenderedKey('/ja' + address, live, reference), address).to.equal(null);
          expect(prerenderLanguages(address, live, reference), address).to.eql(['en', 'de']);
        }
      });

      it('gives it its own address for search engines, with hreflang among the translated languages alone', () => {
        const german = pageHtml(HTML, '/de/materials', SITE, {}, live, true, '', reference);
        expect(german).to.include('<link rel="canonical" href="https://glazecalcapp.com/de/materials" />');
        expect(german).not.to.include('noindex');
        expect(german).to.include(
          '<link rel="alternate" hreflang="de" href="https://glazecalcapp.com/de/materials" />'
        );
        expect(german).to.include('<link rel="alternate" hreflang="en" href="https://glazecalcapp.com/materials" />');
        expect(german).to.include('hreflang="x-default" href="https://glazecalcapp.com/materials"');
        expect(german).not.to.include('hreflang="ja"');
        expect(german).to.include('<meta property="og:locale:alternate" content="en_US" />');
        expect(german).not.to.include('ja_JP');
        // English lists German as its alternate; Japanese, not translated, still points to the English alone.
        expect(pageHtml(HTML, '/cones', SITE, {}, live, true, '', reference)).to.include('hreflang="de"');
        const japanese = pageHtml(HTML, '/ja/cones', SITE, {}, live, true, '', reference);
        expect(japanese).to.include('<link rel="canonical" href="https://glazecalcapp.com/cones" />');
        expect(japanese).to.include('<meta name="robots" content="noindex" />');
        expect(japanese).not.to.include('hreflang');
        expect(isEnglishOnlyPage('/de/cones', reference)).to.equal(false);
        expect(isEnglishOnlyPage('/ja/cones', reference)).to.equal(true);
      });

      it('gives a material its own address there too, with hreflang among the translated languages alone', () => {
        const german = pageHtml(HTML, '/de/materials/silica', SITE, {}, live, true, '', reference);
        expect(german).to.include('<link rel="canonical" href="https://glazecalcapp.com/de/materials/silica" />');
        expect(german).not.to.include('noindex');
        expect(german).to.include('hreflang="en" href="https://glazecalcapp.com/materials/silica"');
        expect(german).not.to.include('hreflang="ja"');
        const japanese = pageHtml(HTML, '/ja/materials/silica', SITE, {}, live, false, '', reference);
        expect(japanese).to.include('<link rel="canonical" href="https://glazecalcapp.com/materials/silica" />');
        expect(japanese).to.include('<meta name="robots" content="noindex" />');
      });

      it('lists it in the sitemap in the translated languages, each with the others beside it', () => {
        const map = sitemap(SITE, live, reference, {});
        expect(map).to.include(
          '<url><loc>https://glazecalcapp.com/de/cones</loc><xhtml:link rel="alternate" hreflang="en" href="https://glazecalcapp.com/cones"/><xhtml:link rel="alternate" hreflang="de" href="https://glazecalcapp.com/de/cones"/><xhtml:link rel="alternate" hreflang="x-default" href="https://glazecalcapp.com/cones"/></url>'
        );
        expect(map).not.to.include('/ja/cones');
        expect(map).to.include('<url><loc>https://glazecalcapp.com/de/materials/silica</loc>');
        expect(map).not.to.include('/ja/materials</loc>');
        for (const page of MATERIAL_PAGES) expect(map).not.to.include(`/ja${page}</loc>`);
        expect(map).to.include('<url><loc>https://glazecalcapp.com/ja/guides</loc>');
      });
    });

    it('lists a material in the sitemaps once in each live language, each with all of them and x-default beside it', function () {
      this.timeout(60_000);
      const live = languages.LIVE_LANGUAGES;
      const page = '/materials/silica';
      const address = (code: string) => SITE + languages.languagePrefix(code) + page;
      const wantedHreflangs = live.reduce((sum, code) => sum + languages.hreflangTagsFor(code).length, 0) + 1;
      for (const code of live) {
        const map = sitemap(SITE, live, languages.REFERENCE_LANGUAGES, {}, code);
        const entry = new RegExp(`<url><loc>${address(code)}</loc>.*?</url>`).exec(map)?.[0] ?? '';
        expect(entry, code).not.to.equal('');
        if (languages.hreflangTagsFor(code).length > 0) {
          expect(entry.match(/hreflang="/g), code).to.have.length(wantedHreflangs);
          expect(entry, code).to.include(`hreflang="x-default" href="${address('en')}"`);
        } else {
          expect(entry, code).not.to.include('hreflang=');
        }
      }
      // Valid ISO 639-1 / ISO 15924 / ISO 3166-1 alpha-2 hreflang tags for regional and 3-letter URL locales.
      const es419Html = pageHtml(HTML, '/es-419/guides', SITE);
      expect(es419Html).to.include('<html lang="es-419" dir="ltr">');
      expect(es419Html).not.to.include('hreflang="es-419"');
      for (const tag of ['es-MX', 'es-AR', 'es-CO', 'es-CL', 'es-PE', 'es-US']) {
        expect(es419Html).to.include(
          `<link rel="alternate" hreflang="${tag}" href="https://glazecalcapp.com/es-419/guides" />`
        );
      }
      expect(es419Html).to.include(
        '<link rel="alternate" hreflang="es-ES" href="https://glazecalcapp.com/es/guides" />'
      );
      expect(es419Html).to.include(
        '<link rel="alternate" hreflang="pt" href="https://glazecalcapp.com/pt-PT/guides" />'
      );
      expect(es419Html).to.include(
        '<link rel="alternate" hreflang="tl-PH" href="https://glazecalcapp.com/fil/guides" />'
      );
      expect(es419Html).not.to.include('hreflang="fil"');
      expect(es419Html).to.include(
        '<link rel="alternate" hreflang="ku-Arab" href="https://glazecalcapp.com/ckb/guides" />'
      );
      expect(es419Html).not.to.include('hreflang="ckb"');
      expect(es419Html).not.to.include('hreflang="ceb"');
      // Cebuano has no ISO 639-1 code: self-canonical and indexed in its own sitemap with no non-reciprocal hreflang cluster.
      const cebHtml = pageHtml(HTML, '/ceb/guides', SITE);
      expect(cebHtml).to.include('<html lang="ceb" dir="ltr">');
      expect(cebHtml).to.include('<link rel="canonical" href="https://glazecalcapp.com/ceb/guides" />');
      expect(cebHtml).not.to.include('noindex');
      expect(cebHtml).not.to.include('hreflang=');
      const cebMap = sitemap(SITE, live, languages.REFERENCE_LANGUAGES, {}, 'ceb');
      expect(cebMap).to.include('<loc>https://glazecalcapp.com/ceb/guides</loc>');
      expect(cebMap).not.to.include('hreflang=');
      // When only one offered language has an ISO 639-1 hreflang tag (e.g. ['en', 'ceb']), neither emits a 1-language cluster.
      expect(pageHtml(HTML, '/guides', SITE, {}, ['en', 'ceb'])).not.to.include('hreflang=');
      expect(sitemap(SITE, ['en', 'ceb'], ['en', 'ceb'], {})).not.to.include('hreflang=');
      const all = sitemap(SITE, live, languages.REFERENCE_LANGUAGES, {});
      expect(all.match(new RegExp(`<loc>[^<]*${page}</loc>`, 'g'))).to.have.length(live.length);
    });
  });

  describe('the sitemap index and the sitemaps by language', () => {
    it('names one sitemap per live language, with the newest date of its pages', () => {
      const index = sitemapIndex(SITE, ['en', 'de'], { 'de/guides/firing': '2026-11-04', 'de/terms': '2026-10-01' });
      expect(index).to.include('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
      expect(index).to.include('<sitemap><loc>https://glazecalcapp.com/sitemaps/en.xml</loc></sitemap>');
      expect(index).to.include(
        '<sitemap><loc>https://glazecalcapp.com/sitemaps/de.xml</loc><lastmod>2026-11-04</lastmod></sitemap>'
      );
      expect(sitemapIndex(SITE).match(/<sitemap>/g)).to.have.length(languages.LIVE_LANGUAGES.length);
    });

    it("keeps each language's addresses in its own file, every file far under 50 MB and 50,000 addresses", function () {
      this.timeout(60_000);
      const live = languages.LIVE_LANGUAGES;
      let total = 0;
      for (const code of live) {
        const map = sitemap(SITE, live, languages.REFERENCE_LANGUAGES, undefined, code);
        const locs = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc!);
        expect(locs.length, code).to.be.above(0).and.below(50000);
        expect(Buffer.byteLength(map), code).to.be.below(10 * 1024 * 1024);
        for (const loc of locs) expect(languages.languageOfPath(new URL(loc).pathname), loc).to.equal(code);
        total += locs.length;
      }
      // Each address once across the files, as in the whole.
      expect(total).to.equal(sitemap(SITE, live, languages.REFERENCE_LANGUAGES).match(/<url>/g)!.length);
    });

    it('serves the index at /sitemap.xml and each language at /sitemaps/<code>.xml; any other is not found', async () => {
      const text = (address: string) =>
        site()
          .get(address)
          .buffer(true)
          .parse((res, done) => {
            let body = '';
            res.on('data', (chunk: Buffer) => (body += chunk.toString()));
            res.on('end', () => done(null, body));
          });
      const index = await text('/sitemap.xml');
      expect(index.body).to.include('<sitemapindex');
      const german = await text('/sitemaps/de.xml');
      expect(german).to.have.status(200);
      expect(german.headers['content-type']).to.match(/^application\/xml/);
      expect(german.body).to.include('/de/materials/silica</loc>');
      expect(german.body).not.to.include('<loc>https://glazecalcapp.com/guides/firing</loc>');
      expect((await site().get('/sitemaps/xx.xml')).status).to.equal(404);
    });
  });

  it('serves the sitemap, and sends /en/ addresses to the plain English ones', async () => {
    // XML is not read as text by default.
    const map = await site()
      .get('/sitemaps/en.xml')
      .buffer(true)
      .parse((res, done) => {
        let text = '';
        res.on('data', (chunk: Buffer) => (text += chunk.toString()));
        res.on('end', () => done(null, text));
      });
    expect(map).to.have.status(200);
    expect(map.headers['content-type']).to.match(/^application\/xml/);
    expect(map.body).to.include('/guides/home-safety</loc>');
    // Built once and kept: the same text again.
    const again = await site()
      .get('/sitemaps/en.xml')
      .buffer(true)
      .parse((res, done) => {
        let text = '';
        res.on('data', (chunk: Buffer) => (text += chunk.toString()));
        res.on('end', () => done(null, text));
      });
    expect(again.body).to.equal(map.body);
    for (const [from, to] of [
      ['/en', '/'],
      ['/en/guides/firing?x=1', '/guides/firing?x=1']
    ]) {
      const res = await site().get(from).redirects(0);
      expect(res, from).to.have.status(301);
      expect(res.headers['location'], from).to.equal(to);
    }
  });

  it('sends /en/ addresses only to paths on this site, never to another site', async () => {
    for (const [from, to] of [
      ['/en//evil.example', '/evil.example'],
      ['/en//evil.example/x?y=1', '/evil.example/x?y=1'],
      ['/en/\\evil.example', '/evil.example'],
      ['/en/\\/evil.example', '/evil.example']
    ]) {
      const res = await redirectOf(from!);
      expect(res.status, from).to.equal(301);
      expect(res.location, from).to.equal(to);
    }
    for (const path of ['/', '/guides/firing?x=1', '/?url=https://evil.example', '/evil.example']) {
      expect(isLocalUrl(path), path).to.equal(true);
    }
    for (const bad of [
      '//evil.example',
      '/\\evil.example',
      'https://evil.example',
      'http://evil.example',
      'javascript:alert(1)',
      'http://['
    ]) {
      expect(isLocalUrl(bad), bad).to.equal(false);
    }
  });

  it("sends a language's code written in other letters to the code as written, on this site", async () => {
    for (const [from, to] of [
      ['/DE/guides', '/de/guides'],
      ['/DE/cones/', '/de/cones'],
      ['/pt-pt/guides/firing?x=1', '/pt-PT/guides/firing?x=1'],
      ['/Pt-Pt', '/pt-PT/'],
      ['/EN/guides', '/guides'],
      ['/En', '/'],
      ['/DE//evil.example', '/de//evil.example'],
      ['/EN//evil.example', '/evil.example']
    ]) {
      const res = await redirectOf(from!);
      expect(res.status, from).to.equal(301);
      expect(res.location, from).to.equal(to);
    }
    for (const from of ['/de/guides', '/pt-PT/guides', '/deutsch', '/enamel', '/xx/guides']) {
      expect((await redirectOf(from)).status, from).not.to.equal(301);
    }
  });

  it('sends a renamed standard material’s old page to its page now, in every language', async () => {
    for (const [from, to] of [
      ['/materials/nepheline-syenite', '/materials/nepheline-syenite-typical'],
      ['/de/materials/nepheline-syenite', '/de/materials/nepheline-syenite-typical'],
      ['/zh-Hans/materials/nepheline-syenite?x=1', '/zh-Hans/materials/nepheline-syenite-typical?x=1'],
      // With a slash at the end too, straight to the page as it is written now.
      ['/materials/nepheline-syenite/', '/materials/nepheline-syenite-typical'],
      ['/de/materials/nepheline-syenite/?x=1', '/de/materials/nepheline-syenite-typical?x=1']
    ]) {
      const res = await redirectOf(from!);
      expect(res.status, from).to.equal(301);
      expect(res.location, from).to.equal(to);
    }
    // Its page now, another material's, and a former name under another path stay where they are.
    for (const from of [
      '/materials/nepheline-syenite-typical',
      '/materials/silica',
      '/guides/nepheline-syenite',
      '/materials/nepheline-syenite/x'
    ]) {
      expect((await redirectOf(from)).status, from).not.to.equal(301);
    }
    // Every former address leads to a standard material's page that exists.
    const slugs = new Set(MATERIAL_PAGES.map((page) => page.split('/').pop()));
    for (const [former, now] of Object.entries(materialSlugs.FORMER_SLUGS)) {
      expect(slugs.has(now), now).to.equal(true);
      expect(slugs.has(former), former).to.equal(false);
    }
  });

  it('sends an address with a slash at the end to the page without it', async () => {
    for (const [from, to] of [
      ['/guides/', '/guides'],
      ['/de/guides/firing/?x=1', '/de/guides/firing?x=1'],
      ['/recipe//', '/recipe'],
      ['/en/cones/', '/cones']
    ]) {
      const res = await redirectOf(from!);
      expect(res.status, from).to.equal(301);
      expect(res.location, from).to.equal(to);
    }
    // Not a language's home page, nor an address that is no page.
    for (const from of ['/de/', '/no-such-page/', '//evil.example/', '/\\evil.example/']) {
      expect((await redirectOf(from)).status, from).not.to.equal(301);
    }
  });

  it('serves each page written for its language', async function () {
    // Needs a client build (CI builds before testing; locally: npm run build).
    const client = path.join(import.meta.dirname, '..', '..', 'dist', 'glazecalc', 'browser');
    if (!fs.existsSync(path.join(client, 'index.html'))) {
      this.skip();
    }
    const english = await site().get('/');
    expect(english.text).to.include('<html lang="en" dir="ltr">');
    const german = await site().get('/de/guides');
    type Meta = { meta: { guides?: string; imageAlt?: string } };
    const messages = (code: string): Meta['meta'] =>
      (JSON.parse(fs.readFileSync(path.join(client, 'i18n', code + '.json'), 'utf8')) as Meta).meta;
    // A message changed in English and not yet translated again is missing
    // from de.json (npm run i18n:sources), and the page shows the English.
    const meta = { ...messages('en'), ...messages('de') };
    // The guides page's own description, not the site's.
    expect(german.text).to.include(`<meta property="og:description" content="${meta.guides}"`);
    expect(german.text).to.include(`<meta property="og:image:alt" content="${meta.imageAlt}"`);
    expect(german.text).to.include('<meta property="og:locale" content="de_DE"');
    // For search engines that read no hreflang.
    expect(german.headers['content-language']).to.equal('de');
    expect(english.headers['content-language']).to.equal('en');
    const arabic = await site().get('/ar/guides');
    expect(arabic).to.have.status(200);
    expect(arabic.text).to.include('<html lang="ar" dir="rtl">');
    expect(arabic.text).not.to.include('<meta name="robots" content="noindex" />');
    expect(arabic.headers['content-language']).to.equal('ar');
  });
});

describe('search result descriptions', () => {
  // Search results cut a description at about 155-160 characters; every offered language's
  // non-parameterized meta.* descriptions stay within 160 codepoints.
  it('keeps meta descriptions to 160 characters across all languages and cone labels concise', () => {
    const skip = new Set(['materialInfo', 'materialInfoLong', 'famousGlaze', 'clayInfo', 'imageAlt']);
    for (const { code } of languages.LANGUAGES) {
      const file = path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n', code + '.json');
      if (!fs.existsSync(file)) continue;
      const { titles, meta } = JSON.parse(fs.readFileSync(file, 'utf8')) as {
        titles: Record<string, string>;
        meta: Record<string, string>;
      };
      for (const [key, text] of Object.entries(meta)) {
        if (skip.has(key)) continue;
        expect([...text].length, `${code} meta.${key}`).to.be.at.most(160);
      }
      const coneLabel = titles
        .cones!.replace(/ [-–] Glazecalc$/, '')
        .split(/[:：፥։․]/)[0]!
        .trim();
      expect([...coneLabel].length, `${code} titles.cones`).to.be.within(1, 30);
    }
  });

  it('publishes llms.txt naming only real public pages and endpoints of the site', () => {
    const llms = fs.readFileSync(path.join(import.meta.dirname, '..', '..', 'client', 'public', 'llms.txt'), 'utf8');
    expect(llms).to.match(/^# Glazecalc\n/);
    const urls = [...llms.matchAll(/https:\/\/glazecalcapp\.com(\/[^\s)`]*)/g)].map(([, pathname]) => pathname!);
    expect(urls).to.include.members([
      '/mcp',
      '/assistants',
      '/guides',
      '/materials',
      '/cones',
      '/famous-glazes',
      '/sitemap.xml'
    ]);
    for (const pathname of urls) {
      expect(
        PUBLIC_PAGES.includes(pathname) ||
          pathname === '/mcp' ||
          pathname === '/sitemap.xml' ||
          pathname === '/.well-known/oauth-protected-resource' ||
          pathname === '/downloads/glazecalc-dictation.zip',
        pathname
      ).to.equal(true);
    }
  });
});
