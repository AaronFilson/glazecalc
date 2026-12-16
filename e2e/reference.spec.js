// The public reference pages: the cone chart, the list of standard materials and a page for each material
// (docs/seo-plan.md, item 17). In English until a language is in REFERENCE_LANGUAGES (lib/regions/languages.js),
// prerendered like the other public pages in each language they are in: what a search engine reads is in the HTML
// as sent, before any script runs.
const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { MATERIAL_PAGES } = require('../lib/pages');
const { LIVE_LANGUAGES, REFERENCE_LANGUAGES } = require('../lib/regions/languages');

test.describe.configure({ mode: 'parallel' });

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

test('prerendered guides, teacher pack and localized material pages carry their BreadcrumbList JSON-LD', async ({
  request
}) => {
  const [guideEn, guideDe, teacherEn, teacherDe, materialDe] = await Promise.all(
    [
      '/guides/glazing-basics',
      '/de/guides/glazing-basics',
      '/guides/teaching-glaze-calculation',
      '/de/guides/teaching-glaze-calculation',
      '/de/materials/barium-carbonate'
    ].map(async (address) => [address, await (await request.get(address)).text()])
  );
  const trailItems = (address, html) => {
    const trail = /"@type":"BreadcrumbList".*?"itemListElement":(\[.*?\])\}/.exec(html);
    expect(trail, address).not.toBeNull();
    return JSON.parse(trail[1]);
  };
  expect(guideEn[1]).toContain('"@type":"Article"');
  expect(
    trailItems(...guideEn)
      .map((i) => i.name)
      .slice(0, 2)
  ).toEqual(['Glazecalc', 'Guides']);
  expect(guideDe[1]).toContain('"@type":"BreadcrumbList"');
  for (const [address, html] of [teacherEn, teacherDe]) {
    const items = trailItems(address, html);
    expect(items, address).toHaveLength(3);
    expect(new URL(items[2].item).pathname, address).toBe(address);
  }
  const deItems = trailItems(...materialDe);
  expect(deItems.map((i) => new URL(i.item).pathname)).toEqual([
    '/de/',
    '/de/materials',
    '/de/materials/barium-carbonate'
  ]);
  expect(deItems[0].name).toBe('Glazecalc');
  expect(deItems[1].name).not.toBe('Materials');
});

test.describe('the trail shown above the title', () => {
  test('on a material page in English: links up the trail, the page itself marked current', async ({ page }) => {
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
    // Above the title, and the same names and URLs the WebPage + BreadcrumbList data for search engines has.
    const box = await nav.boundingBox();
    const heading = await page.locator('h1').boundingBox();
    expect(box.y).toBeLessThan(heading.y);
    const [data] = await jsonLd(page);
    expect(data['@graph'][0]).toMatchObject({
      '@type': 'WebPage',
      name: 'Silica: oxide analysis and hazards',
      url: 'https://glazecalcapp.com/materials/silica',
      inLanguage: 'en'
    });
    expect(data['@graph'][1].itemListElement.map((item) => item.name)).toEqual(['Glazecalc', 'Materials', 'Silica']);
    expect(data['@graph'][1].itemListElement.map((item) => item.item)).toEqual([
      'https://glazecalcapp.com/',
      'https://glazecalcapp.com/materials',
      'https://glazecalcapp.com/materials/silica'
    ]);
    // A link goes up a level.
    await nav.getByRole('link', { name: 'Materials' }).click();
    await expect(page).toHaveURL(/\/materials$/);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('on a guide in German: its label and names in German, links in German', async ({ page }) => {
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
    await links.nth(1).click();
    await expect(page).toHaveURL(/\/de\/guides$/);
  });
});

test.describe('with JavaScript off', () => {
  test.use({ javaScriptEnabled: false });

  test('breadcrumb trail is in the page as sent', async ({ page }) => {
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
  });

  test('material detail, materials list and cone chart render full content', async ({ page }) => {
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

    await page.goto('/materials');
    await expect(page.locator('h1')).toHaveText('Standard materials');
    await expect(page.locator('.material-list a')).toHaveCount(NAMES.length);
    const hrefs = await page
      .locator('.material-list a')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
    expect(new Set(hrefs)).toEqual(new Set(MATERIAL_PAGES));
    await expect(page.locator('main')).toContainText(`The ${NAMES.length} materials in Glazecalc's standard library`);

    await page.goto('/cones');
    await expect(page.locator('h1')).toHaveText('Cone chart: Orton and SK cones');
    const orton = page.locator('#orton ~ .guide-table-scroll').first();
    const ten = orton.locator('tbody tr', { has: page.getByRole('rowheader', { name: '10', exact: true }) });
    await expect(ten).toContainText('1305');
    await expect(ten).toContainText('2381');
    const sk = page.locator('#sk ~ .guide-table-scroll');
    await expect(sk.locator('tbody tr').first()).toContainText('600');
    await expect(sk.locator('caption')).toContainText('JIS R 8101');
    const fortyTwo = orton.locator('tbody tr', { has: page.getByRole('rowheader', { name: '42', exact: true }) });
    await expect(fortyTwo).toContainText('2015');
    await expect(fortyTwo).toContainText('3659');
    await expect(page.locator('main')).toContainText('The Kiln Book, Table A-11');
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
    for (let i = 0; i < MATERIAL_PAGES.length; i += 16) {
      const batch = MATERIAL_PAGES.slice(i, i + 16);
      await Promise.all(
        batch.map(async (address) => {
          const html = await (await request.get(address)).text();
          const description = (/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '').replace(
            /&amp;/g,
            '&'
          );
          if (description.length < 100 || description.length > 155) bad.push(address + ': ' + description.length);
        })
      );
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
  test('is a collection page linking to each material, apart from /material', async ({ page, request }) => {
    const html = await (await request.get('/materials')).text();
    expect(html).toContain('<title>Standard glaze materials: analysis and hazards - Glazecalc</title>');
    expect(html).toMatch(canonical('/materials'));
    await page.goto('/materials');
    await expect(page.locator('h1')).toBeVisible();
    await expect.poll(async () => (await jsonLd(page))[0]['@graph'][0]['@type']).toBe('CollectionPage');
    await page.getByRole('link', { name: 'Ferro Frit 3134', exact: true }).click();
    await expect(page).toHaveURL(/\/materials\/ferro-frit-3134$/);
    await expect(page.locator('h1')).toHaveText('Ferro Frit 3134');
    // /material, which is for your own materials, still asks you to sign in first, and is never indexed.
    const own = await request.get('/material');
    expect(own.headers()['x-robots-tag']).toBe('noindex');
    await page.goto('/material');
    await expect(page).toHaveURL(/\/signin/);
  });
});

test.describe('the cone chart', () => {
  test('is linked from the firing guide and guides list, and safety guides point to the materials', async ({
    page
  }) => {
    await page.goto('/guides/firing');
    await page.locator('nav.more-guides a[href="/cones"]').click();
    await expect(page).toHaveURL(/\/cones$/);
    await expect(page.locator('h1')).toHaveText('Cone chart: Orton and SK cones');
    await page.goto('/guides');
    await expect(page.locator('a.guide-card[href="/cones"]')).toBeVisible();
    await expect(page.locator('a.guide-card[href="/materials"]')).toBeVisible();
    await page.goto('/guides/safe-mixing');
    await expect(page.locator('nav.more-guides a[href="/materials"]')).toBeVisible();
  });

  test('shows the unified Master Orton Table (022 to 42) with visual break after cone 14 and filters interactively', async ({
    page
  }) => {
    await page.goto('/cones');
    await appStarted(page);
    const ortonTable = page.locator('#orton ~ .guide-table-scroll').first();
    const ortonRows = ortonTable.locator('tbody tr[id^="cone-"]');
    await expect(ortonRows).toHaveCount(64);
    await expect(ortonTable.locator('.cone-high-break')).toContainText('Cones 15 to 42');

    // Filter to Common cones hides the 15-42 high-cone section, then switch to single-unit °F mode.
    await page.getByRole('button', { name: 'Common cones', exact: true }).click();
    await expect(ortonRows).toHaveCount(10);
    await expect(ortonTable.locator('.cone-high-break')).toHaveCount(0);
    await page.getByRole('button', { name: '°F', exact: true }).click();
    await expect(page.locator('#cone-6 td.cone-col-benchmark')).toHaveText('2232 °F');

    // Live text search filters by typical use ("bisque") and cone lookup works up to empirical cone 42.
    await page.locator('#cone-lookup-input').fill('bisque');
    await expect(ortonRows).toHaveCount(3);
    await page.locator('#cone-lookup-input').fill('42');
    await expect(page.locator('.cone-lookup-result')).toContainText('≈ 3659 °F');
    await page.locator('#cone-lookup-input').fill('^6');
    await expect(page.locator('.cone-lookup-result')).toContainText('Witness pack: guide 5 · target 6 · guard 7');
    const coneImg = page.locator('img.cone-pack-img');
    await expect(coneImg).toBeVisible();
    await expect.poll(() => coneImg.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.cone-pack-legend')).toBeVisible();
  });
});

test.describe('on a phone, 320 px wide', () => {
  test.use({ viewport: { width: 320, height: 800 } });

  test('the reference pages fit without scrolling sideways', async ({ page }) => {
    for (const address of [
      '/materials',
      '/cones',
      '/materials/ferro-frit-3134',
      '/materials/soda-feldspar-potclays-3427m-potterycrafts-p3317'
    ]) {
      await page.goto(address);
      await expect(page.locator('h1')).toBeVisible();
      await appStarted(page);
      expect(await sideways(page), address).toBeLessThanOrEqual(0);
      // A table too wide for the screen scrolls inside its own box, which a keyboard can reach.
      for (const box of await page.locator('.guide-table-scroll').all()) {
        await expect(box, address).toHaveAttribute('tabindex', '0');
      }
    }
  });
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
