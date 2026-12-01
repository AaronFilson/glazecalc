// What the guides say for where the potter works (docs/i18n-plan.md, Phase 4):
// shops, the materials sold there, the silica limit and the food-contact rules,
// each from lib/regions, for the region in Settings or another chosen to look at.
// Per-country content snapshots live in client/app/pages/guides/region-output.spec.ts;
// these browser tests verify localStorage wiring, combobox switching, mobile layout and widget accessibility.
const { test, expect } = require('@playwright/test');
const { default: AxeBuilder } = require('@axe-core/playwright');
const { choosePicked } = require('./helpers');

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test.describe.configure({ mode: 'parallel' });

const accessibleWidget = async (page, selector) => {
  await expect(page.locator(selector)).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include(selector).withTags(WCAG).analyze();
  expect(
    violations.map((v) => v.id + ': ' + v.help),
    selector
  ).toEqual([]);
};

test('German region widgets load shops, equivalents, silica and food limits and let a visitor inspect another country', async ({
  page
}) => {
  await page.addInitScript(() => globalThis.localStorage.setItem('preferredRegion', 'DE'));
  await page.goto('/guides/making-a-glaze');
  const shops = page.locator('gc-shops');
  await expect(shops.locator('caption')).toContainText('Some shops selling raw glaze materials in Germany');
  await expect(shops.getByRole('link', { name: 'Carl Jäger Tonindustriebedarf' })).toHaveAttribute(
    'href',
    /^https:\/\/shop\.carl-jaeger\.de\//
  );
  // Another country's, to look at; Settings are not changed.
  await choosePicked(shops.getByRole('combobox', { name: 'Shops in', exact: true }), 'Luxembourg');
  await expect(shops).toContainText('We found no shop selling raw glaze materials in Luxembourg.');
  await expect(shops.locator('caption')).toContainText('Shops elsewhere that say they deliver to Luxembourg');
  expect(await page.evaluate(() => globalThis.localStorage.getItem('preferredRegion'))).toBe('DE');

  // The standard library, compared by chemistry: a US feldspar and what Europe sells closest to it.
  const equivalents = page.locator('gc-local-equivalents');
  await expect(equivalents.locator('caption')).toContainText('Materials not sold in the EU');
  const custer = equivalents.locator('tbody tr', { hasText: 'Custer Spar' });
  await expect(custer).toContainText('Feldspath potassique FP325 (Ceradel)');
  await expect(custer).toContainText(/differs by \d+,\d g per 100 g/);
  await accessibleWidget(page, 'gc-shops');
  await accessibleWidget(page, 'gc-local-equivalents');

  await page.goto('/guides/safe-mixing');
  const silica = page.locator('gc-silica-limit');
  await expect(silica.locator('tbody th')).toHaveText(['Quartz and cristobalite']);
  await expect(silica.locator('tbody td')).toHaveText(['0,05 mg/m³']);
  await accessibleWidget(page, 'gc-silica-limit');

  await page.goto('/guides/glazing-basics');
  const food = page.locator('gc-food-limits');
  await expect(food.locator('tbody tr').first()).toContainText('0,8 mg/dm²');
  // The Netherlands' limits since 2026 are far lower.
  await choosePicked(food.getByRole('combobox', { name: 'Rules in', exact: true }), 'Netherlands');
  await expect(food.locator('tbody tr').first()).toContainText('6 µg/dm²');
  await accessibleWidget(page, 'gc-food-limits');
});

test('complex tables and poison lines (India, Taiwan -> South Korea) fit a 375px phone cleanly', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.addInitScript(() => {
    if (!globalThis.localStorage.getItem('preferredRegion')) {
      globalThis.localStorage.setItem('preferredRegion', 'IN');
    }
  });

  await page.goto('/guides/home-safety');
  const lines = page.locator('gc-poison-lines');
  await expect(lines.locator('a[href="tel:112"]')).toBeVisible();
  await expect(lines.locator('a[href="tel:1800116117"]')).toHaveText('1800 116 117');
  await expect(lines).toContainText('(Charotar region, Gujarat)');
  await accessibleWidget(page, 'gc-poison-lines');

  await page.goto('/guides/safe-mixing');
  const silica = page.locator('gc-silica-limit');
  await expect(silica.locator('tbody th')).toHaveText(['Andhra Pradesh', 'Rajasthan']);
  await expect(
    page.evaluate(() => globalThis.document.documentElement.scrollWidth - globalThis.innerWidth)
  ).resolves.toBeLessThanOrEqual(0);

  await page.goto('/guides/making-a-glaze');
  await expect(page.locator('gc-shops').getByRole('link', { name: 'Bhoomi Pottery' })).toBeVisible();
  await expect(
    page.evaluate(() => globalThis.document.documentElement.scrollWidth - globalThis.innerWidth)
  ).resolves.toBeLessThanOrEqual(0);

  // Switch to Taiwan food limits and South Korea's 5-row table at phone width.
  await page.evaluate(() => globalThis.localStorage.setItem('preferredRegion', 'TW'));
  await page.goto('/guides/glazing-basics');
  const food = page.locator('gc-food-limits');
  await expect(food.locator('tbody tr')).toHaveCount(3);
  await choosePicked(food.getByRole('combobox', { name: 'Rules in', exact: true }), 'South Korea');
  await expect(food.locator('tbody tr')).toHaveCount(5);
  await expect(
    page.evaluate(() => globalThis.document.documentElement.scrollWidth - globalThis.innerWidth)
  ).resolves.toBeLessThanOrEqual(0);
});

test('Morocco poison centre renders on a French guide at 375px with no overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.addInitScript(() => globalThis.localStorage.setItem('preferredRegion', 'MA'));
  await page.goto('/fr/guides/home-safety');
  await expect(page.locator('gc-poison-lines a[href="tel:0801000180"]')).toBeVisible();
  await expect(
    page.evaluate(() => globalThis.document.documentElement.scrollWidth - globalThis.innerWidth)
  ).resolves.toBeLessThanOrEqual(0);
});
