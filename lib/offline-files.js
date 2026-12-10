'use strict';

// The files of one language that the app reads: its messages, one file for each part of the app
// (client/app/i18n/loader.ts), and its guides' Markdown (client/app/pages/guides/guide-text.ts). The phone keeps
// them for the language it reads in, and English, so the pages open without a network
// (client/app/core/offline-languages.ts, docs/adr/0028-service-worker.md).
const languages = require('./regions/languages');

/** The parts of the app a page loads messages for (provideTranslocoScope in client/app/app.routes.ts), '' for the app's own. */
const SCOPES = [
  '',
  'site',
  'advice',
  'guides',
  'regions',
  'safety',
  'reference',
  'famous',
  'account',
  'recipe',
  'records',
  'notebook',
  'library',
  'clay',
  'server',
  'chemistry',
  'materials',
  'cones'
];

/**
 * The parts whose English comes with the code or the data, which the app never fetches (CODED_SCOPES in
 * client/app/i18n/loader.ts). `advice`, `materials` and `cones` are written by the build (scripts/advice-i18n.mjs,
 * scripts/material-i18n.mjs), not kept in client/public/i18n.
 */
const CODED_SCOPES = ['server', 'chemistry', 'records', 'safety', 'regions', 'advice', 'materials', 'cones'];
/**
 * The parts of the cone chart, the list of materials and each material's page: a language has them only once those
 * pages are translated into it (REFERENCE_LANGUAGES, lib/regions/languages.js); in any other it reads the English.
 */
const REFERENCE_SCOPES = ['reference', 'materials', 'cones'];

/** The guides, as /guides/<slug> (the public pages in lib/pages.js; a test keeps them in step). */
const GUIDES = [
  'glazing-basics',
  'making-a-glaze',
  'safe-mixing',
  'home-safety',
  'firing',
  'clay-and-glaze-fit',
  'learn-with-john-britt',
  'teaching-glaze-calculation'
];
/** The guides written in English only. */
const ENGLISH_ONLY_GUIDES = ['learn-with-john-britt'];

/**
 * The addresses of the files the app reads for a language. A pseudo-locale reads the English. Some may not exist
 * (a part or a guide not translated yet): the app reads those as empty, or in English.
 * @param {string} code
 * @returns {string[]}
 */
function filesFor(code) {
  if (languages.languageFor(code)?.pseudo) code = 'en';
  const english = code === 'en';
  const referenced = languages.REFERENCE_LANGUAGES.includes(code);
  const parts = SCOPES.filter(
    (scope) =>
      (!english || !CODED_SCOPES.includes(scope)) && (english || referenced || !REFERENCE_SCOPES.includes(scope))
  ).map((scope) => `/i18n/${scope ? scope + '/' : ''}${code}.json`);
  const guides = GUIDES.filter((guide) => english || !ENGLISH_ONLY_GUIDES.includes(guide)).map(
    (guide) => `/i18n/guides/${guide}/${code}.md`
  );
  const extras = [`/i18n/famous-glazes/${code}.json`];
  if (!english && referenced) extras.push(`/i18n/materials/names/${code}.json`);
  return [...parts, ...guides, ...extras];
}

/**
 * The language a file under /i18n/ is in ('de' for /i18n/guides/firing/de.md or /i18n/materials/de/silica.json),
 * or null for an address that is not one.
 * @param {string} address
 * @returns {string | null}
 */
function languageOfFile(address) {
  const clean = address.split(/[?#]/)[0];
  const perSlug = /^\/i18n\/(?:materials|famous-glazes)\/(?!names\/)([A-Za-z-]+)\/[a-z0-9-]+\.json$/.exec(clean);
  if (perSlug) return languages.languageFor(perSlug[1]) ? perSlug[1] : null;
  const match = /^\/i18n\/(?:[A-Za-z0-9-]+\/)*([A-Za-z-]+)\.(?:json|md)$/.exec(clean);
  return match && languages.languageFor(match[1]) ? match[1] : null;
}

module.exports = { SCOPES, GUIDES, filesFor, languageOfFile };
