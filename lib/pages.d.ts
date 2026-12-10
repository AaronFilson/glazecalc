/** The pages worth finding in a search, for the sitemap and the prerender (lib/pages.js). */
export const PUBLIC_PAGES: ReadonlyArray<string>;
/** Public pages that search engines are given in English alone (lib/pages.js). */
export const ENGLISH_ONLY_PAGES: ReadonlyArray<string>;
/** Guides translated into some languages so far, by page: those languages, English first (lib/pages.js). */
export const PARTLY_TRANSLATED_PAGES: Readonly<Record<string, ReadonlyArray<string>>>;
/** The cone chart and the list of materials: a copy per language in REFERENCE_LANGUAGES (lib/pages.js). */
export const REFERENCE_PAGES: ReadonlyArray<string>;
/** A public page for each standard material, /materials/<slug> (lib/pages.js). */
export const MATERIAL_PAGES: ReadonlyArray<string>;
/** A public page for each standard clay, /clays/<slug> (lib/pages.js). */
export const CLAY_PAGES: ReadonlyArray<string>;
/** Public clay tool and directory pages translated in the clay scope. */
export const CLAY_TOOL_PAGES: ReadonlyArray<string>;
/** Native market language of a /clays/:slug page, or null for any other page. */
export function clayLanguageOf(page: string): string | null;
/** Whether the clay Transloco scope is fully translated in a language. */
export function clayScopeTranslated(code: string): boolean;
/** Whether a clay tool/directory page is translated for search in a language. */
export function clayTranslatedIn(page: string, code: string): boolean;
/** The famous glazes' pages: the index and one per published glaze, or none while none is published. */
export const FAMOUS_GLAZE_PAGES: ReadonlyArray<string>;
/** Whether a famous glaze's page (or the index) has its scope and the glaze's own words in a language. */
export function famousTranslatedIn(page: string, code: string, glazes?: ReadonlyArray<unknown>): boolean;
/** Where the prerender lists the material pages it found English in, by language. */
export const MATERIAL_FALLBACK_FILE: string;
/** Whether a page has a copy in each of REFERENCE_LANGUAGES alone: REFERENCE_PAGES and MATERIAL_PAGES. */
export function isReferencePage(page: string): boolean;
/** Whether every note and hazard of a material's page has a translation in records/<code>.json (yes without the file). */
export function materialTranslatedIn(page: string, code: string): boolean;
/** The material pages the build rendered with English standing in, by language. */
export function materialFallback(): Readonly<Record<string, ReadonlyArray<string>>>;
/**
 * Whether search engines get a page in English alone in this language: ENGLISH_ONLY_PAGES, a reference or
 * material page not yet translated, or a material page whose notes and hazards are not all translated.
 */
export function englishOnlyIn(
  page: string,
  code: string,
  reference?: ReadonlyArray<string>,
  fallback?: Readonly<Record<string, ReadonlyArray<string>>>
): boolean;
/** Where a prerendered page is kept under dist/glazecalc/prerendered: de/guides/firing.html. */
export function prerenderedFile(code: string, page: string): string;
/** The languages a public page is prerendered in, of those given: the translated ones for a reference or material page. */
export function prerenderLanguages(
  page: string,
  codes: ReadonlyArray<string>,
  reference?: ReadonlyArray<string>
): string[];
