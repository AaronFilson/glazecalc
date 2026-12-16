import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { PLATFORM_ID, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { catchError, map, mergeMap, of, switchMap, throwError } from 'rxjs';
import { ensureServerMessages } from '../i18n/provide-i18n';

function isApiRequest(url: string): boolean {
  if (url.startsWith('/api/')) return true;
  try {
    return new URL(url, 'http://localhost').pathname.startsWith('/api/');
  } catch {
    return false;
  }
}

/**
 * Lazily loads `/i18n/server/<lang>.json` in parallel with the browser's first `/api/` request,
 * ensuring coded server responses and errors have translated messages ready without embedding
 * `/i18n/server/<lang>.json` in public prerendered HTML.
 */
export const serverI18nInterceptor: HttpInterceptorFn = (req, next) => {
  if (!isPlatformBrowser(inject(PLATFORM_ID)) || !isApiRequest(req.url)) return next(req);
  const transloco = inject(TranslocoService, { optional: true });
  if (!transloco || transloco.getActiveLang() === 'en') return next(req);

  const loaded$ = ensureServerMessages(transloco);
  loaded$.subscribe();
  return next(req).pipe(
    mergeMap((event) => (event instanceof HttpResponse ? loaded$.pipe(map(() => event)) : of(event))),
    catchError((err: unknown) => loaded$.pipe(switchMap(() => throwError(() => err))))
  );
};
