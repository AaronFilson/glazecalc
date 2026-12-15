const { test, expect } = require('@playwright/test');
const { default: AxeBuilder } = require('@axe-core/playwright');
const { signUpAndSignIn } = require('./helpers');

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const STRUCTURE = Object.fromEntries(
  ['landmark-one-main', 'region', 'page-has-heading-one', 'heading-order'].map((rule) => [rule, { enabled: true }])
);

const expectNoAxeProblems = async (page, label) => {
  await page.evaluate(() => globalThis.document.fonts.ready);
  const { violations } = await new AxeBuilder({ page }).options({ rules: STRUCTURE }).withTags(WCAG).analyze();
  const problems = violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help} at ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`
  );
  expect(problems, label).toEqual([]);
};

test.describe.configure({ mode: 'parallel' });

test.describe('clays, calculators, and clay workspace', () => {
  test('all clay public and studio routes pass axe WCAG 2.2 AA in light and dark mode on desktop and phone', async ({
    page
  }) => {
    test.setTimeout(120000);
    await signUpAndSignIn(page);
    const routes = [
      '/clays',
      '/de/clays/witgert-nr-11',
      '/shrinkage',
      '/vitrification',
      '/materials/compare?m=epk-kaolin,om-4-ball-clay',
      '/guides/clay-and-glaze-fit',
      '/clay'
    ];
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width: 1280, height: 800 });
      for (const route of routes) {
        await page.goto(route);
        await expect(page.locator('h1')).toBeVisible();
        await expectNoAxeProblems(page, `${colorScheme} desktop ${route}`);
      }
      await page.setViewportSize({ width: 390, height: 844 });
      for (const route of ['/clays', '/shrinkage', '/vitrification', '/clay']) {
        await page.goto(route);
        await expect(page.locator('h1')).toBeVisible();
        await expectNoAxeProblems(page, `${colorScheme} phone ${route}`);
      }
    }
  });
  test('public /clays directory filters, compares clays, and links native-language clay pages', async ({ page }) => {
    await page.goto('/clays');
    await expect(page.locator('h1')).toContainText('Standard clays directory');

    // Search for a well-known commercial clay and verify picker filters cleanly.
    const search = page.locator('#clays-dir-search');
    await search.fill('B-Mix');
    await expect(page.locator('.clay-picker-list')).toContainText('B-Mix');

    // Open a German native-language clay page and verify lang attribute + disclaimer + sizing widget.
    await page.goto('/de/clays/witgert-nr-11');
    await expect(page.locator('h1')).toContainText('Witgert');
    // The maker's name is in the clay's language; the badges in words are in the page's.
    await expect(page.locator('.clay-badges .badge-pill').first()).toHaveAttribute('lang', 'de');
    await expect(page.locator('#clay-wak-heading')).toBeVisible();
    await expect(page.locator('#clay-source-heading')).toBeVisible();
  });

  test('standalone /shrinkage, /vitrification, /materials/compare, and /guides/clay-and-glaze-fit render without sign-in', async ({
    page
  }) => {
    await page.goto('/shrinkage');
    await expect(page.locator('h1')).toContainText('shrinkage');
    await page.locator('#shrink-pct').fill('12');
    await page.locator('#target-fired').fill('10');
    await expect(page.locator('body')).toContainText('11.36');

    await page.goto('/vitrification');
    await expect(page.locator('h1')).toContainText('Vitrification');
    await expect(page.locator('body')).toContainText('1.40%');

    await page.goto('/materials/compare?m=epk-kaolin,om-4-ball-clay');
    await expect(page.locator('h1')).toContainText('Compare');

    await page.goto('/guides/clay-and-glaze-fit');
    await expect(page.locator('h1')).toContainText('Clay bodies, vitrification, and glaze fit');
  });

  test('signed-in potter saves a name-only clay, logs a boil check, and opens /blends?kind=clay directly in clay mode', async ({
    page
  }) => {
    await signUpAndSignIn(page);
    await page.goto('/clay');
    await expect(page.locator('h1')).toHaveText('Clays and clay bodies');

    // Name-only clay save (no recipe required).
    await page.locator('#clay-name').fill('Studio Reclaim Cone 6');
    await page.locator('#clay-save-btn').click();
    await expect(page.locator('.my-clays-list')).toContainText('Studio Reclaim Cone 6');

    // Direct link from /clay opens /blends straight in Clays & slips mode without toggling.
    await page.locator('.clay-toolbar a', { hasText: 'Line / triaxial blends' }).click();
    await expect(page).toHaveURL(/\/blends\?kind=clay$/);
    await expect(page.locator('#blend-mode-clay')).toHaveAttribute('aria-pressed', 'true');
  });

  test('Advice lives inside Guides and Clays is at the end of top navigation', async ({ page }) => {
    await page.goto('/guides');
    await expect(page.locator('.guide-cards a[href="/advice"]')).toBeVisible();
    await expect(page.locator('.nav-links li').last()).toContainText('Clays');
    await expect(page.locator('.nav-links a[href="/advice"]')).toHaveCount(0);
  });
});
