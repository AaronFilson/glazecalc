const { test, expect } = require('@playwright/test');
const { CLAY_PAGES, MATERIAL_PAGES, PUBLIC_PAGES, clayLanguageOf } = require('../../lib/pages');
const { LIVE_LANGUAGES, languagePrefix } = require('../../lib/regions/languages');

// The deployed site, after each deploy (.github/workflows/live-checks.yml;
// playwright.live.config.js): the public pages load signed out, as most
// visitors see them, under the site's real headers (nginx's policy and the
// app's together), with no Content-Security-Policy violation and no script
// error. Read-only: it signs in nowhere and saves nothing. e2e/csp.spec.js
// checks every page, signed in, before merging; this checks what was deployed.

/** Languages whose pages take other fonts or scripts, where they are live. */
const SAMPLE = ['de', 'el', 'ja', 'ko', 'zh-Hans', 'zh-Hant', 'th', 'vi'].filter((code) =>
  LIVE_LANGUAGES.includes(code)
);
// The page of each standard material or standard clay is the same page with other data, so a browser loads a sample
// of each (first, middle, last, plus a non-English regional clay); scripts/live-check.mjs asks for every one.
const SAMPLED_MATERIALS = new Set([
  MATERIAL_PAGES[0],
  MATERIAL_PAGES[Math.floor(MATERIAL_PAGES.length / 2)],
  MATERIAL_PAGES.at(-1)
]);
const nonEnglishClay = CLAY_PAGES.find((page) => (clayLanguageOf(page) ?? 'en') !== 'en');
const SAMPLED_CLAYS = new Set(
  [CLAY_PAGES[0], CLAY_PAGES[Math.floor(CLAY_PAGES.length / 2)], CLAY_PAGES.at(-1), nonEnglishClay].filter(Boolean)
);
const canonicalAddress = (page) => languagePrefix(clayLanguageOf(page) ?? 'en') + page;
const PAGES = [
  ...PUBLIC_PAGES.filter(
    (page) =>
      (!MATERIAL_PAGES.includes(page) || SAMPLED_MATERIALS.has(page)) &&
      (!CLAY_PAGES.includes(page) || SAMPLED_CLAYS.has(page))
  ).map(canonicalAddress),
  ...SAMPLE.map((code) => languagePrefix(code) + '/'),
  ...SAMPLE.map((code) => languagePrefix(code) + '/guides/safe-mixing'),
  '/signin'
];

const mid = Math.ceil(PAGES.length / 2);
const BATCHES = [PAGES.slice(0, mid), PAGES.slice(mid)];

test.describe.configure({ mode: 'parallel' });

for (const [index, batch] of BATCHES.entries()) {
  test(`public pages load with no violations or script errors (batch ${index + 1} of ${BATCHES.length})`, async ({
    page
  }) => {
    // One shared browser context and page per batch keeps the HTTP cache warm
    // for scripts, styles and fonts across all pages in the batch.
    test.setTimeout(180_000);
    const problems = [];
    await page.exposeFunction('reportViolation', (v) => problems.push(v));
    await page.addInitScript(() => {
      globalThis.document.addEventListener('securitypolicyviolation', (e) => {
        globalThis.reportViolation(e.violatedDirective + ' ' + e.blockedURI + ' ' + e.sourceFile + ':' + e.lineNumber);
      });
    });
    page.on('console', (message) => {
      if (/content security policy|refused to/i.test(message.text())) problems.push(message.text());
    });
    page.on('pageerror', (err) => problems.push('script error: ' + err.message));

    for (const address of batch) {
      problems.length = 0;
      const response = await page.goto(address);
      expect(response.status(), address).toBe(200);
      expect(response.headers()['content-security-policy'], address).toContain("default-src 'self'");
      await expect(page.locator('h1').first(), address).toBeVisible();
      await page.waitForFunction(() => globalThis.document.documentElement.hasAttribute('data-app-ready'));
      await page.waitForLoadState('load');
      expect(problems, address).toEqual([]);
    }
  });
}
