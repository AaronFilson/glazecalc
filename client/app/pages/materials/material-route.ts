import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanMatchFn, ResolveFn } from '@angular/router';
import { TRANSLOCO_TRANSPILER, TranslocoService } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { firstValueFrom } from 'rxjs';
import type { Material } from '../../core/models';
import { REFERENCE_LANGUAGE_LIST } from './reference-text';

// What the route of a standard material's page needs before it opens. The materials come in with the
// page (standard-materials.ts is about 150 kB of text), so each reads them by import() and the first
// page, and every other route, never carry them.

/** A name this short fits the longer description in 155 characters (meta.materialInfoLong). */
export const SHORT_NAME = 24;

const atAddress = async (route: ActivatedRouteSnapshot): Promise<Material | undefined> =>
  (await import('./standard-materials')).materialBySlug(route.paramMap.get('slug'));

/** The route is a standard material's: any other address under /materials/ is the not-found page. */
export const knownMaterial: CanMatchFn = async (_route, segments) =>
  !!(await import('./standard-materials')).materialBySlug(segments[1]?.path);

/** The material at the address (the route only matches a known one). */
export const materialOf: ResolveFn<Material> = async (route) => (await atAddress(route))!;

/**
 * The material's own notes and hazards in the page's language (/i18n/materials/de/silica.json, made by
 * scripts/material-i18n.mjs from records/), added to the language's messages as materials.<key>, where
 * referenceText finds them. Only this material's: the page prerendered in each language carries the files it
 * loads, and all 170 materials' words would be most of every page (about 120 kB). None in English, or in a
 * language the reference pages are not translated into; a file that cannot be read leaves the English.
 */
const IN_FLIGHT = new WeakMap<HttpClient, Map<string, Promise<void>>>();

async function loadMergedMaterialFile(
  http: HttpClient,
  transloco: TranslocoService,
  language: string,
  cacheKey: string,
  primaryUrl: string,
  fallbackUrl?: string
): Promise<void> {
  let perClient = IN_FLIGHT.get(http);
  if (!perClient) {
    perClient = new Map();
    IN_FLIGHT.set(http, perClient);
  }
  let pending = perClient.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      try {
        let words: Record<string, string>;
        try {
          words = await firstValueFrom(http.get<Record<string, string>>(primaryUrl));
        } catch (err) {
          if (!fallbackUrl) throw err;
          words = await firstValueFrom(http.get<Record<string, string>>(fallbackUrl));
        }
        transloco.setTranslation(
          Object.fromEntries(Object.entries(words).map(([k, text]) => ['materials.' + k, text])),
          language,
          { merge: true }
        );
      } catch {
        // Each note or name falls back to its English.
      } finally {
        perClient?.delete(cacheKey);
      }
    })();
    perClient.set(cacheKey, pending);
  }
  await pending;
}

async function ensureMaterialWords(
  http: HttpClient,
  transloco: TranslocoService,
  referenceLanguages: readonly string[],
  slug: string | null
): Promise<void> {
  const language = transloco.getActiveLang();
  if (!slug || language === 'en' || !referenceLanguages.includes(language)) return;
  await loadMergedMaterialFile(
    http,
    transloco,
    language,
    `${language}/${slug}`,
    `/i18n/materials/${language}/${slug}.json`,
    `/i18n/materials/${language}.json`
  );
}

/** Loads localized material names and synonyms for the `/materials` index page in translated reference languages. */
export const materialListWords: ResolveFn<boolean> = async () => {
  const http = inject(HttpClient, { optional: true });
  const transloco = inject(TRANSLOCO_TRANSPILER, { optional: true }) ? inject(TranslocoService) : null;
  const referenceLanguages = inject(REFERENCE_LANGUAGE_LIST, { optional: true }) ?? ['en'];
  if (!http || !transloco) return true;
  const language = transloco.getActiveLang();
  if (language === 'en' || !referenceLanguages.includes(language)) return true;
  await loadMergedMaterialFile(
    http,
    transloco,
    language,
    `names/${language}`,
    `/i18n/materials/names/${language}.json`,
    `/i18n/materials/${language}.json`
  );
  return true;
};

export const materialWords: ResolveFn<boolean> = async (route) => {
  await ensureMaterialWords(
    inject(HttpClient),
    inject(TranslocoService),
    inject(REFERENCE_LANGUAGE_LIST),
    route.paramMap.get('slug')
  );
  return true;
};

/**
 * Loads the `clay` scope only for materials that carry a physical data sheet or clay material class
 * (or in English, which has no per-material i18n file carrying `compareLink`). Non-clay materials in
 * translated languages skip the 20–50 kB clay scope entirely.
 */
export const materialClayScope: ResolveFn<boolean> = async (route) => {
  const transloco = inject(TRANSLOCO_TRANSPILER, { optional: true }) ? inject(TranslocoService) : null;
  if (!transloco) return true;
  const language = transloco.getActiveLang();
  const material = language === 'en' ? undefined : await atAddress(route);
  if (language === 'en' || Boolean(material?.sheet || material?.traits?.materialClass)) {
    try {
      await firstValueFrom(transloco.load(`clay/${language}`));
    } catch {
      // Leave the page to render with its remaining messages if the scope cannot load.
    }
  }
  return true;
};

/** The values the title and description have in them (i18n/titles.ts). */
export const materialTitleParams: ResolveFn<{ name: string }> = async (route) => {
  const http = inject(HttpClient, { optional: true });
  const transloco = inject(TRANSLOCO_TRANSPILER, { optional: true }) ? inject(TranslocoService) : null;
  const referenceLanguages = inject(REFERENCE_LANGUAGE_LIST, { optional: true }) ?? ['en'];
  const slug = route.paramMap.get('slug');
  const [mod] = await Promise.all([
    import('./standard-materials'),
    http && transloco ? ensureMaterialWords(http, transloco, referenceLanguages, slug) : Promise.resolve()
  ]);
  const material = mod.materialBySlug(slug);
  if (!material) return { name: '' };
  if (!transloco) return { name: material.name };
  const language = transloco.getActiveLang();
  const translated = referenceLanguages.includes(language);
  const loc =
    translated && slug
      ? (transloco.getTranslation(language)['materials.name.' + slug] as string | undefined)
      : undefined;
  return { name: mod.localizedMaterialLabel(material, translated ? language : 'en', loc) };
};

/** The material's chemistry summary for its meta description, resolved from the route. */
export const materialDescriptionSummaryResolver: ResolveFn<string> = async (route) => {
  const mod = await import('./standard-materials');
  const material = mod.materialBySlug(route.paramMap.get('slug'));
  return material ? mod.materialDescriptionSummary(material) : '';
};

/** The description's key: the longer text where the name leaves room, so it fills a result's line. */
export const materialDescriptionKey: ResolveFn<string> = async (route) => {
  const http = inject(HttpClient, { optional: true });
  const transloco = inject(TRANSLOCO_TRANSPILER, { optional: true }) ? inject(TranslocoService) : null;
  const referenceLanguages = inject(REFERENCE_LANGUAGE_LIST, { optional: true }) ?? ['en'];
  const slug = route.paramMap.get('slug');
  const [mod] = await Promise.all([
    import('./standard-materials'),
    http && transloco ? ensureMaterialWords(http, transloco, referenceLanguages, slug) : Promise.resolve()
  ]);
  const material = mod.materialBySlug(slug);
  if (!material) return marker('meta.materialInfoLong');
  const language = transloco?.getActiveLang() ?? 'en';
  const translated = referenceLanguages.includes(language);
  const loc =
    transloco && translated && slug
      ? (transloco.getTranslation(language)['materials.name.' + slug] as string | undefined)
      : undefined;
  const displayName = mod.localizedMaterialLabel(material, translated ? language : 'en', loc);
  const shortName = displayName.length <= SHORT_NAME;
  const shortSummary = mod.materialDescriptionSummary(material).length <= 12;
  return shortName && shortSummary ? marker('meta.materialInfoLong') : marker('meta.materialInfo');
};
