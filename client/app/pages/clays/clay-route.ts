import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanMatchFn, ResolveFn } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { LocaleService } from '../../core/locale.service';
import type { Clay } from '../../core/models';

const atAddress = async (route: ActivatedRouteSnapshot): Promise<Clay | undefined> =>
  (await import('./standard-clays')).clayBySlug(route.paramMap.get('slug'));

/** Matches only known standard clay slugs; any other /clays/:slug renders NotFoundPage. */
export const knownClay: CanMatchFn = async (_route, segments) =>
  !!(await import('./standard-clays')).clayBySlug(segments[1]?.path);

export const clayOf: ResolveFn<Clay> = async (route) => (await atAddress(route))!;

export const clayList: ResolveFn<readonly Clay[]> = async () => (await import('./standard-clays')).STANDARD_CLAYS;

export const clayTitleParams: ResolveFn<{ name: string }> = async (route) => {
  const clay = await atAddress(route);
  return { name: clay?.name ?? '' };
};

/**
 * The clay in a line for its page's description, in the page's language. It runs beside the resolver that
 * loads the clay scope (scopeTranslations), so it waits for the same load (Transloco loads a file once) before
 * it reads the words.
 */
export const clayDescriptionSummaryResolver: ResolveFn<string> = async (route) => {
  const transloco = inject(TranslocoService);
  const locale = inject(LocaleService);
  const [clay, labels] = await Promise.all([atAddress(route), import('../../i18n/clay-labels')]);
  if (!clay) return '';
  await firstValueFrom(transloco.load(`clay/${transloco.getActiveLang()}`));
  return labels.claySummary(clay, labels.readerOf(locale));
};
