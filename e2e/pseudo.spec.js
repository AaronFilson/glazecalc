const { test, expect } = require('@playwright/test');
const { signUpAndSignIn } = require('./helpers');

// Every page in the pseudo-locales (docs/translating.md): each message is
// accented in en-XA, and in Japanese characters in ja-XC, Arabic letters in
// ar-XD, Devanagari in hi-XE, Tamil in ta-XF, Kannada in kn-XG, Malayalam in
// ml-XH and Ethiopic in am-XI, so interface text that is none of them was never marked for
// translation. Names, numbers, units and formulas are not messages.

const PSEUDO = {
  'en-XA': /[åƀçðéƒĝĥîĵķļɱñöþǫŕšţûṽŵẋýžÅƁÇÐÉƑĜĤÎĴĶĻṀÑÖÞǪŔŠŢÛṼŴẊÝŽ]/,
  'ja-XC': /[\u3040-\u30ff\u4e00-\u9fff]/,
  'ar-XD': /[\u0600-\u06ff]/,
  'hi-XE': /[\u0900-\u097f]/,
  'ta-XF': /[\u0b80-\u0bff]/,
  'kn-XG': /[\u0c80-\u0cff]/,
  'ml-XH': /[\u0d00-\u0d7f]/,
  'am-XI': /[\u1200-\u139f]/
};

/** Interface text on the page that is not in the pseudo-locale: headings, labels, buttons, column heads, the menu. */
const unmarked = (page, marked) =>
  page.evaluate((source) => {
    const pattern = new RegExp(source);
    const NOT_MESSAGES = [/^Glazecalc$/, /^[\d\s.,:;%°CFKgxlbozmL()–/+×·-]*$/, /^[A-Z][a-z]?\d*(?:[A-Z][a-z]?\d*)*$/];
    const selector = 'h1, h2, h3, h4, label, legend, button, th[scope="col"], caption, summary, nav a, .lead-text';
    return [...globalThis.document.querySelectorAll(selector)]
      .filter((element) => element.checkVisibility?.() ?? true)
      .filter((element) => !element.closest('[translate="no"], .standard-table tbody, .user-content'))
      .map((element) => element.innerText.replace(/\s+/g, ' ').trim())
      .filter((text) => text && /[A-Za-z]{2}/.test(text) && !pattern.test(text))
      .filter((text) => !NOT_MESSAGES.some((not) => not.test(text)));
  }, marked.source);

test.describe.configure({ mode: 'parallel' });

const VISITOR_PAGES = [
  '/',
  '/about',
  '/privacy',
  '/advice',
  '/guides',
  '/guides/firing',
  '/guides/home-safety',
  '/signin',
  '/signup',
  '/forgot'
];
const ACCOUNT_PAGES = ['/home', '/recipe', '/material', '/additive', '/firing', '/notes', '/trash', '/account'];

// en-XA checks every visitor and notebook page for text not marked for translation.
test('every visitor page marks its text for translation', async ({ page }) => {
  const marked = PSEUDO['en-XA'];
  for (const path of VISITOR_PAGES) {
    await page.goto('/en-XA' + path);
    await expect(page.locator('h1')).toHaveText(marked);
    expect(await unmarked(page, marked), path).toEqual([]);
  }
});

test('every page of the notebook marks its text for translation', async ({ page }) => {
  const marked = PSEUDO['en-XA'];
  await signUpAndSignIn(page);
  for (const path of ACCOUNT_PAGES) {
    await page.goto('/en-XA' + path);
    await expect(page.locator('h1')).toHaveText(marked);
    expect(await unmarked(page, marked), path).toEqual([]);
  }
});

// Each non-Latin pseudo-locale loads in its own script with no unmarked headings/controls.
test('non-Latin pseudo-locales draw their scripts cleanly', async ({ page }) => {
  for (const [code, marked] of Object.entries(PSEUDO)) {
    if (code === 'en-XA') continue;
    await page.goto('/' + code + '/');
    await expect(page.locator('h1')).toHaveText(marked);
    expect(await unmarked(page, marked), code).toEqual([]);
  }
});
