// The public reference pages: the cone chart, the list of standard materials and a page for each material
// (docs/seo-plan.md, item 17). In English until a language is in REFERENCE_LANGUAGES (lib/regions/languages.js),
// prerendered like the other public pages in each language they are in: what a search engine reads is in the HTML
// as sent, before any script runs.
const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { default: AxeBuilder } = require('@axe-core/playwright');
const { MATERIAL_PAGES } = require('../lib/pages');
const { LIVE_LANGUAGES, REFERENCE_LANGUAGES, languageFor } = require('../lib/regions/languages');

// Two live languages the pages are not translated into yet (none once every language has them): the tests of the
// English-only pages use these, so switching a language on never breaks them.
const UNTRANSLATED = LIVE_LANGUAGES.filter((code) => !REFERENCE_LANGUAGES.includes(code));
const [OTHER, SECOND = OTHER] = UNTRANSLATED;

const NAMES = fs
  .readFileSync(path.join(__dirname, '..', 'lib', 'catalog', 'data', 'materials.ndjson'), 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((line) => JSON.parse(line).name);

// The canonical link of a page, at the site's address (the test server's own here).
const canonical = (address) => new RegExp(`<link rel="canonical" href="[^"]*${address}" />`);
const meta = (page, selector) => page.locator('head meta[' + selector + ']').getAttribute('content');
const jsonLd = async (page) =>
  (await page.locator('head script[type="application/ld+json"]').allTextContents()).map((text) => JSON.parse(text));
// The app sets data-app-ready on <html> once it has adopted the page and drawn once (client/app/app.ts).
const appStarted = (page) =>
  page.waitForFunction(() => globalThis.document.documentElement.hasAttribute('data-app-ready'));
const sideways = (page) =>
  page.evaluate(
    () => globalThis.document.documentElement.scrollWidth - globalThis.document.documentElement.clientWidth
  );

test.describe('the page of a guide', () => {
  test('names its trail, Glazecalc then Guides then the guide, in the data as sent', async ({ request }) => {
    const html = await (await request.get('/guides/glazing-basics')).text();
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"@type":"Article"');
    const trail = /"@type":"BreadcrumbList".*?"itemListElement":(\[.*?\])\}/.exec(html);
    expect(trail).not.toBeNull();
    const names = JSON.parse(trail[1]).map((item) => item.name);
    expect(names.slice(0, 2)).toEqual(['Glazecalc', 'Guides']);
    expect(names).toHaveLength(3);
    const german = await (await request.get('/de/guides/glazing-basics')).text();
    expect(german).toContain('"@type":"BreadcrumbList"');
  });

  test('gives the teacher pack the same trail, in English and in another language', async ({ request }) => {
    for (const path of ['/guides/teaching-glaze-calculation', '/de/guides/teaching-glaze-calculation']) {
      const html = await (await request.get(path)).text();
      const trail = /"@type":"BreadcrumbList".*?"itemListElement":(\[.*?\])\}/.exec(html);
      expect(trail, path).not.toBeNull();
      const items = JSON.parse(trail[1]);
      expect(items, path).toHaveLength(3);
      expect(new URL(items[2].item).pathname, path).toBe(path);
    }
  });
});

test.describe('the trail shown above the title', () => {
  const trail = (page) => page.locator('main nav.crumbs, nav.crumbs');
  const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

  test('on a material page in English: links up the trail, the page itself marked current, axe clean', async ({
    page
  }) => {
    await page.goto('/materials/silica');
    await expect(page.locator('h1')).toHaveText('Silica');
    await appStarted(page);
    const nav = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(nav).toHaveCount(1);
    await expect(nav.getByRole('listitem')).toHaveText(['Glazecalc', 'Materials', 'Silica']);
    await expect(nav.getByRole('link')).toHaveText(['Glazecalc', 'Materials']);
    await expect(nav.getByRole('link').first()).toHaveAttribute('href', '/');
    await expect(nav.getByRole('link').nth(1)).toHaveAttribute('href', '/materials');
    await expect(nav.locator('[aria-current="page"]')).toHaveText('Silica');
    // Above the title, and the same names the data for search engines has.
    const box = await nav.boundingBox();
    const heading = await page.locator('h1').boundingBox();
    expect(box.y).toBeLessThan(heading.y);
    const [data] = await jsonLd(page);
    expect(data['@graph'][1].itemListElement.map((item) => item.name)).toEqual(['Glazecalc', 'Materials', 'Silica']);
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(violations.map((v) => v.id + ': ' + v.help)).toEqual([]);
    // A link goes up a level.
    await nav.getByRole('link', { name: 'Materials' }).click();
    await expect(page).toHaveURL(/\/materials$/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('on a guide in German: its label and names in German, links in German, axe clean', async ({ page }) => {
    await page.goto('/de/guides/glazing-basics');
    await expect(page.locator('h1')).toBeVisible();
    await appStarted(page);
    const nav = page.getByRole('navigation', { name: 'Brotkrumennavigation' });
    await expect(nav).toHaveCount(1);
    const links = nav.getByRole('link');
    await expect(links).toHaveCount(2);
    await expect(links.first()).toHaveAttribute('href', '/de/');
    await expect(links.nth(1)).toHaveAttribute('href', '/de/guides');
    await expect(links.nth(1)).not.toHaveText('Guides');
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
    await expect(nav.locator('li').last()).toContainText(await page.locator('h1').innerText());
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
    expect(violations.map((v) => v.id + ': ' + v.help)).toEqual([]);
    await links.nth(1).click();
    await expect(page).toHaveURL(/\/de\/guides$/);
  });

  test('is in the page as sent, with JavaScript off', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const [address, label, names] of [
      ['/guides', 'Breadcrumb', ['Glazecalc', 'Guides']],
      ['/guides/firing', 'Breadcrumb', ['Glazecalc', 'Guides', '']],
      ['/cones', 'Breadcrumb', ['Glazecalc', 'Cone chart']],
      ['/materials', 'Breadcrumb', ['Glazecalc', 'Materials']]
    ]) {
      await page.goto(address);
      const nav = page.getByRole('navigation', { name: label });
      await expect(nav, address).toHaveCount(1);
      // A guide's last name is its own title, which is the page's heading.
      const last = names.at(-1) || (await page.locator('h1').innerText());
      await expect(nav.getByRole('listitem'), address).toHaveText([...names.slice(0, -1), last]);
    }
    await context.close();
  });

  test('is not on the home page, and wraps on a phone without scrolling sideways', async ({ page }) => {
    await page.goto('/');
    await appStarted(page);
    await expect(trail(page)).toHaveCount(0);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/materials/soda-feldspar-potclays-3427m-potterycrafts-p3317');
    await appStarted(page);
    await expect(trail(page)).toHaveCount(1);
    expect(await sideways(page)).toBeLessThanOrEqual(0);
  });
});

test.describe('the page of a standard material in another language', () => {
  test('names its trail at that language’s addresses, in the data as sent', async ({ request }) => {
    const html = await (await request.get('/de/materials/barium-carbonate')).text();
    const trail = /"@type":"BreadcrumbList".*?"itemListElement":(\[.*?\])\}/.exec(html);
    expect(trail).not.toBeNull();
    const items = JSON.parse(trail[1]);
    expect(items.map((item) => new URL(item.item).pathname)).toEqual([
      '/de/',
      '/de/materials',
      '/de/materials/barium-carbonate'
    ]);
    expect(items[0].name).toBe('Glazecalc');
    expect(items[1].name).not.toBe('Materials');
  });
});

test.describe('the page of a standard material', () => {
  test('has its own title, description, canonical address and data, as sent', async ({ request }) => {
    const response = await request.get('/materials/ferro-frit-3134');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-language']).toBe('en');
    const html = await response.text();
    expect(html).toContain('<title>Ferro Frit 3134: oxide analysis and hazards - Glazecalc</title>');
    expect(html).toMatch(canonical('/materials/ferro-frit-3134'));
    expect(html).not.toContain('noindex');
    // Each translated language's copy beside it (e2e/material-pages.spec.js has the German).
    for (const code of REFERENCE_LANGUAGES.filter((c) => LIVE_LANGUAGES.includes(c)))
      expect(html, code).toContain(`hreflang="${code}"`);
    expect(html).toMatch(/<meta name="description" content="Ferro Frit 3134 \(SiO₂ [^)]+\): oxide analysis/);
    expect(html).toContain('"@type":"BreadcrumbList"');
    // The analysis and the hazards are in the HTML itself.
    expect(html).toContain('Weight %');
    expect(html).toContain('Non-hazardous glass powder per supplier SDS');
  });

  test('shows what the library has, with JavaScript off', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/materials/ferro-frit-3134');
    await expect(page.locator('h1')).toHaveText('Ferro Frit 3134');
    await expect(page.locator('main')).toContainText('Vibrantz Technologies');
    const rows = page.locator('table tbody tr');
    await expect(rows).toHaveCount(5);
    await expect(rows.first()).toContainText('SiO₂');
    await expect(rows.first()).toContainText('45.56');
    await expect(rows.first()).toContainText('1.482');
    await expect(page.getByRole('link', { name: 'Safe mixing and ventilation' })).toHaveAttribute(
      'href',
      '/guides/safe-mixing'
    );
    await expect(page.getByRole('link', { name: "Don't poison your family" })).toHaveAttribute(
      'href',
      '/guides/home-safety'
    );
    await expect(page.getByRole('link', { name: 'Open the recipe calculator' })).toHaveAttribute('href', '/recipe');
    await context.close();
  });

  test('is a web page with a trail, whose data is read after the app starts as before it', async ({ page }) => {
    await page.goto('/materials/silica');
    await expect(page.locator('h1')).toHaveText('Silica');
    await appStarted(page);
    const [data] = await jsonLd(page);
    expect(data['@graph'][0]).toMatchObject({
      '@type': 'WebPage',
      name: 'Silica: oxide analysis and hazards',
      url: 'https://glazecalcapp.com/materials/silica',
      inLanguage: 'en'
    });
    expect(data['@graph'][1].itemListElement.map((item) => item.item)).toEqual([
      'https://glazecalcapp.com/',
      'https://glazecalcapp.com/materials',
      'https://glazecalcapp.com/materials/silica'
    ]);
  });

  test('says a material has lead, and links the similar materials that have pages', async ({ page }) => {
    await page.goto('/materials/litharge');
    await expect(page.getByText('This material contains lead oxide (PbO).')).toBeVisible();
    await page.goto('/materials/ferro-frit-3134');
    await page.getByRole('link', { name: 'Fusion Frit F-12' }).click();
    await expect(page).toHaveURL(/\/materials\/fusion-frit-f-12$/);
    await expect(page.locator('h1')).toHaveText('Fusion Frit F-12');
    // Going between pages in the app keeps the head right.
    await expect(page).toHaveTitle('Fusion Frit F-12: oxide analysis and hazards - Glazecalc');
    expect(await meta(page, 'name="description"')).toContain('Fusion Frit F-12');
    expect(await jsonLd(page)).toHaveLength(1);
  });

  test('every description is a good length: 100 to 155 characters', async ({ request }) => {
    const bad = [];
    for (const address of MATERIAL_PAGES) {
      const html = await (await request.get(address)).text();
      const description = (/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '').replace(/&amp;/g, '&');
      if (description.length < 100 || description.length > 155) bad.push(address + ': ' + description.length);
    }
    expect(bad).toEqual([]);
  });

  test('an address that is no standard material is the not-found page', async ({ page, request }) => {
    expect((await request.get('/materials/no-such-material')).status()).toBe(404);
    await page.goto('/materials/no-such-material');
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  });
});

test.describe('the list of materials', () => {
  test('links the page of every standard material, with JavaScript off', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/materials');
    await expect(page.locator('h1')).toHaveText('Standard materials');
    await expect(page.locator('.material-list a')).toHaveCount(NAMES.length);
    const hrefs = await page
      .locator('.material-list a')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    expect(new Set(hrefs)).toEqual(new Set(MATERIAL_PAGES));
    await expect(page.locator('main')).toContainText(`The ${NAMES.length} materials in Glazecalc's standard library`);
    await context.close();
  });

  test('is a collection page, apart from the signed-in page of your own materials', async ({ page, request }) => {
    const html = await (await request.get('/materials')).text();
    expect(html).toContain('<title>Standard glaze materials: analysis and hazards - Glazecalc</title>');
    expect(html).toMatch(canonical('/materials'));
    await page.goto('/materials');
    await expect(page.locator('h1')).toBeVisible();
    await expect.poll(async () => (await jsonLd(page))[0]['@graph'][0]['@type']).toBe('CollectionPage');
    // /material, which is for your own materials, still asks you to sign in first, and is never indexed.
    const own = await request.get('/material');
    expect(own.headers()['x-robots-tag']).toBe('noindex');
    await page.goto('/material');
    await expect(page).toHaveURL(/\/signin/);
  });

  test('opens a material from the list', async ({ page }) => {
    await page.goto('/materials');
    await page.getByRole('link', { name: 'Ferro Frit 3134', exact: true }).click();
    await expect(page).toHaveURL(/\/materials\/ferro-frit-3134$/);
    await expect(page.locator('h1')).toHaveText('Ferro Frit 3134');
  });
});

test.describe('the cone chart', () => {
  test("has Orton's and the SK cones with their temperatures, with JavaScript off", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/cones');
    await expect(page.locator('h1')).toHaveText('Cone chart: Orton and SK cones');
    const orton = page.locator('#orton ~ .guide-table-scroll').first();
    const ten = orton.locator('tbody tr', { has: page.getByRole('rowheader', { name: '10', exact: true }) });
    await expect(ten).toContainText('1305');
    await expect(ten).toContainText('2381');
    const sk = page.locator('#sk ~ .guide-table-scroll');
    await expect(sk.locator('tbody tr').first()).toContainText('600');
    await expect(sk.locator('caption')).toContainText('JIS R 8101');
    await expect(page.locator('main')).toContainText('Orton publishes no temperature for them');
    await context.close();
  });

  test('has its own title, description and canonical address, as sent', async ({ request }) => {
    const html = await (await request.get('/cones')).text();
    expect(html).toContain('<title>Cone chart: Orton and SK cone temperatures - Glazecalc</title>');
    expect(html).toMatch(canonical('/cones'));
    const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  test('is linked from the firing guide, which a reader opens it from', async ({ page }) => {
    await page.goto('/guides/firing');
    await page.locator('nav.more-guides a[href="/cones"]').click();
    await expect(page).toHaveURL(/\/cones$/);
    await expect(page.locator('h1')).toHaveText('Cone chart: Orton and SK cones');
  });

  test('is a link in the guides list too, and the safety guides point to the materials', async ({ page }) => {
    await page.goto('/guides');
    await expect(page.locator('a.guide-card[href="/cones"]')).toBeVisible();
    await expect(page.locator('a.guide-card[href="/materials"]')).toBeVisible();
    await page.goto('/guides/safe-mixing');
    await expect(page.locator('nav.more-guides a[href="/materials"]')).toBeVisible();
  });
});

test.describe('in English only, in a language they are not translated into', () => {
  test.skip(!OTHER, 'every live language has the reference pages translated');

  test("another language's address shows the English with its notice, and is not indexed", async ({
    page,
    request
  }) => {
    const html = await (await request.get(`/${OTHER}/materials/silica`)).text();
    expect(html).toMatch(canonical('/materials/silica'));
    expect(html).toContain('<meta name="robots" content="noindex" />');
    expect(html).not.toContain('hreflang');
    await page.goto(`/${OTHER}/materials/silica`);
    await expect(page.locator('h1')).toHaveText('Silica');
    await expect(page.locator('main')).toContainText('This page is not translated yet, so it is shown in English.');
    await expect(page.locator('html')).toHaveAttribute('lang', languageFor(OTHER).code);
    await page.goto(`/${SECOND}/cones`);
    await expect(page.locator('main')).toContainText('Cone chart: Orton and SK cones');
  });

  test('the guides list and the guides offer these pages in English alone', async ({ page }) => {
    await page.goto(`/${OTHER}/guides`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator(`a.guide-card[href="/${OTHER}/cones"]`)).toHaveCount(0);
    await page.goto(`/${OTHER}/guides/firing`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('#see-also')).toHaveCount(0);
  });

  test('the sitemaps list each at its English address, and not in that language', async ({ request }) => {
    const map = await (await request.get('/sitemaps/en.xml')).text();
    const other = await (await request.get(`/sitemaps/${OTHER}.xml`)).text();
    // The chart, the list and each material: at the English address, with alternates only for the languages
    // they are translated into.
    for (const address of ['/cones', '/materials', '/materials/silica']) {
      expect(other).not.toContain(`/${OTHER}${address}</loc>`);
      const entry = new RegExp(`<url><loc>[^<]*${address}</loc>(.*?)</url>`).exec(map)?.[1] ?? '';
      expect(map, address).toMatch(new RegExp(`<loc>[^<]*${address}</loc>`));
      for (const code of REFERENCE_LANGUAGES.filter((c) => c !== 'en'))
        expect(entry, `${address} ${code}`).toContain(`hreflang="${code}"`);
      expect(entry, address).not.toContain(`hreflang="${OTHER}"`);
      expect(map).not.toContain(`/${OTHER}${address}</loc>`);
    }
    for (const address of MATERIAL_PAGES) {
      expect(map, address).toMatch(new RegExp(`<loc>[^<]*${address}</loc>`));
    }
  });
});

test.describe('on a phone, 320 px wide', () => {
  test.use({ viewport: { width: 320, height: 800 } });

  for (const address of [
    '/materials',
    '/cones',
    '/materials/ferro-frit-3134',
    '/materials/soda-feldspar-potclays-3427m-potterycrafts-p3317'
  ]) {
    test(`${address} does not scroll sideways`, async ({ page }) => {
      await page.goto(address);
      await expect(page.locator('h1')).toBeVisible();
      await appStarted(page);
      expect(await sideways(page)).toBeLessThanOrEqual(0);
      // A table too wide for the screen scrolls inside its own box, which a keyboard can reach.
      for (const box of await page.locator('.guide-table-scroll').all()) {
        await expect(box).toHaveAttribute('tabindex', '0');
      }
    });
  }
});

test.describe('hydration', () => {
  test('the app adopts each reference page where it is, with no mismatch and no early messages', async ({ page }) => {
    const problems = [];
    const early = [];
    let ready = false;
    page.on('console', (message) => {
      if (/NG050[0-7]/.test(message.text())) problems.push(message.text());
    });
    page.on('request', (request) => {
      if (!ready && request.url().includes('/i18n/')) early.push(request.url());
    });
    for (const address of ['/materials', '/cones', '/materials/ferro-frit-3134']) {
      ready = false;
      await page.goto(address);
      await expect(page.locator('h1')).toBeVisible();
      await appStarted(page);
      ready = true;
    }
    expect(problems).toEqual([]);
    expect(early).toEqual([]);
  });
});
