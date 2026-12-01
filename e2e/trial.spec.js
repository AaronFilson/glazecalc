// "Try it now": using the app as a trial, then keeping or discarding the work.
const { test, expect } = require('@playwright/test');
const standardData = require('../data');
const { API, startTrial, uniqueEmail } = require('./helpers');

test.describe.configure({ mode: 'parallel' });

const trialBar = (page) => page.locator('.trial-bar');
const standard = {};
standardData.load('materials').forEach((material) => (standard[material.name] = material));

// Starts a trial from the intro page and seeds a saved recipe in it via API; returns the trial's name.
const seedTrialWithRecipe = async (page) => {
  await startTrial(page);
  await expect(page).toHaveURL(/\/recipe$/);
  await expect(trialBar(page)).toContainText("You're trying Glazecalc as");
  const name = (await trialBar(page).locator('strong').textContent()).trim();
  expect(name).toMatch(/^[a-z]+ [a-z]+ [a-z]+$/);

  const materials = [
    ['Whiting', 20],
    ['Silica', 30]
  ].map(([matName, amount]) => {
    const material = { ...standard[matName], amount: String(amount) };
    delete material._id;
    return material;
  });
  const res = await page.request.post(API + '/recipe/create', { data: { title: 'Trial matte', materials } });
  expect(res.ok()).toBe(true);
  await page.reload();
  await expect(page.locator('.saved-recipe', { hasText: 'Trial matte' })).toBeVisible();
  return name;
};

// The keys under which this browser keeps a copy of the account's choices (client/app/core/preferences.service.ts).
const PREFERENCE_COPIES = [
  'weightUnit',
  'gramPrecision',
  'theme',
  'palette',
  'lead',
  'preferredRegion',
  'format',
  'decimalMark',
  'temperature',
  'cones',
  'language',
  'density',
  'englishTerms',
  'notice',
  'recipeHelp',
  'limitSet',
  'currency',
  'calendar',
  'digits'
];
const NOT_SIGN_IN = ['offlineLanguage', 'settingsDates'];

test('a visitor tries the calculator, keeps the trial across a reload, uses an httpOnly cookie, and keeps the work by signing up', async ({
  page,
  context
}) => {
  const name = await seedTrialWithRecipe(page);
  // The menu says "Trial account"; the trial bar names it.
  await expect(page.locator('.account-link .account-label')).toHaveText('Trial account');
  await expect(page.locator('.account-email')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Sign out' })).toHaveCount(0);
  await page.reload();
  await expect(trialBar(page)).toContainText(name);
  await expect(page.locator('.saved-recipe', { hasText: 'Trial matte' })).toBeVisible();

  // The session lives in an httpOnly cookie, never readable by scripts or stored as credentials in localStorage.
  const session = (await context.cookies()).find((c) => c.name === 'glazecalc_session');
  expect(session).toMatchObject({ httpOnly: true, sameSite: 'Strict', path: '/api' });
  expect(await page.evaluate(() => globalThis.document.cookie)).not.toContain('glazecalc_session');
  const stored = await page.evaluate(() => Object.keys(localStorage).sort());
  expect(stored.filter((key) => !PREFERENCE_COPIES.includes(key) && !NOT_SIGN_IN.includes(key))).toEqual([
    'session',
    'trial'
  ]);

  await trialBar(page).getByRole('link', { name: 'Create an account to keep it' }).click();
  await expect(page.locator('h1')).toHaveText('Keep your work');
  const email = uniqueEmail('kept');
  await page.locator('#email').fill(email);
  await page.locator('#password').fill('password123');
  await page.locator('#confirmation').fill('password123');
  await page.getByRole('button', { name: 'Create account' }).click();

  await expect(page).toHaveURL(/\/home$/);
  await expect(trialBar(page)).toHaveCount(0);
  await expect(page.locator('.account-email')).toHaveText(email);
  await page.locator('.nav-links').getByRole('link', { name: 'Recipes' }).click();
  await expect(page.locator('.saved-recipe', { hasText: 'Trial matte' })).toBeVisible();
});

test('discarding a trial removes it and returns to the intro page', async ({ page }) => {
  await startTrial(page);
  await expect(trialBar(page)).toContainText("You're trying Glazecalc as");
  await trialBar(page).getByRole('button', { name: 'Discard trial' }).click();
  await expect(trialBar(page)).toContainText('Discard everything you made in this trial?');
  await trialBar(page).getByRole('button', { name: 'Discard it' }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('h1')).toHaveText('Free glaze chemistry calculator for potters.');
  await expect(trialBar(page)).toHaveCount(0);
  await page.goto('/recipe');
  await expect(page).toHaveURL(/\/signin$/);
});

test('a trial the server has removed ends at the next request', async ({ page }) => {
  await startTrial(page);
  await expect(trialBar(page)).toContainText("You're trying Glazecalc as");
  // Let /recipe finish its initial API fetches before removing the user behind the page's back.
  await expect(page.locator('.library', { hasText: 'Add materials' })).toContainText('Standard (');
  const me = await (await page.request.get('/api/verify')).json();
  expect((await page.request.delete('/api/deleteuser/' + me.id)).ok()).toBe(true);

  await page.locator('.nav-links').getByRole('link', { name: 'Notes' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('.hero-text .server-msg')).toContainText('Your trial has ended.');
});

test('signing in to an existing account brings the trial along', async ({ page, request }) => {
  const email = uniqueEmail('merge');
  expect((await request.post(API + '/signup', { data: { email, password: 'password123' } })).ok()).toBe(true);
  const name = await seedTrialWithRecipe(page);

  await page.goto('/signin');
  await expect(page.locator('.trial-note')).toContainText('Signing in brings what you made as ' + name + ' into it.');
  await page.locator('#email').fill(email);
  await page.locator('#password').fill('password123');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

  await expect(page).toHaveURL(/\/home$/);
  await expect(trialBar(page)).toHaveCount(0);
  await page.locator('.nav-links').getByRole('link', { name: 'Recipes' }).click();
  await expect(page.locator('.saved-recipe', { hasText: 'Trial matte' })).toBeVisible();
});
