import { ActivatedRouteSnapshot, CanMatchFn, ResolveFn } from '@angular/router';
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

export const clayDescriptionSummaryResolver: ResolveFn<string> = async (route) => {
  const mod = await import('./standard-clays');
  const clay = mod.clayBySlug(route.paramMap.get('slug'));
  return clay ? mod.clayDescriptionSummary(clay) : '';
};
