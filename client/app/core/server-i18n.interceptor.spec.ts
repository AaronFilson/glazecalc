import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TRANSLOCO_LOADER, TranslocoService, provideTransloco } from '@jsverse/transloco';
import { Subject, firstValueFrom, of } from 'rxjs';
import { serverI18nInterceptor } from './server-i18n.interceptor';

describe('serverI18nInterceptor', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  function setup(platform: 'browser' | 'server', lang: string, loader?: (path: string) => unknown) {
    const requested: string[] = [];
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: platform },
        provideHttpClient(withInterceptors([serverI18nInterceptor])),
        provideHttpClientTesting(),
        provideTransloco({
          config: { availableLangs: ['en', 'de'], defaultLang: lang }
        }),
        {
          provide: TRANSLOCO_LOADER,
          useValue: {
            getTranslation: (path: string) => {
              requested.push(path);
              return loader ? loader(path) : of({ 'trial-limit': 'Probelimit erreicht' });
            }
          }
        }
      ]
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setActiveLang(lang);
    return {
      http: TestBed.inject(HttpClient),
      mock: TestBed.inject(HttpTestingController),
      transloco,
      requested
    };
  }

  it('loads server/<lang> in parallel with a browser /api/ request and waits before delivering the response', async () => {
    const gate = new Subject<Record<string, string>>();
    const { http, mock, requested } = setup('browser', 'de', () => gate);
    let resolved = false;
    const response$ = firstValueFrom(http.get<{ ok: boolean }>('/api/preferences')).then((res) => {
      resolved = true;
      return res;
    });

    // Server messages request starts immediately alongside the API call.
    expect(requested).toEqual(['server/de']);
    mock.expectOne('/api/preferences').flush({ ok: true });
    await Promise.resolve();
    expect(resolved).toBe(false);

    gate.next({ 'record-updated': 'Gespeichert' });
    gate.complete();
    expect(await response$).toEqual({ ok: true });
    expect(resolved).toBe(true);

    // Subsequent API requests reuse the cached load.
    const second$ = firstValueFrom(http.get('/api/notes/getAll'));
    mock.expectOne('/api/notes/getAll').flush([]);
    await second$;
    expect(requested).toEqual(['server/de']);
  });

  it('waits for server/<lang> to load before propagating an /api/ HTTP error', async () => {
    const gate = new Subject<Record<string, string>>();
    const { http, mock, transloco, requested } = setup('browser', 'de', () => gate);
    let caught: unknown;
    const done = firstValueFrom(http.get('https://glazecalcapp.com/api/recipe/getAll')).catch((err) => {
      caught = err;
    });

    expect(requested).toEqual(['server/de']);
    mock
      .expectOne('https://glazecalcapp.com/api/recipe/getAll')
      .flush({ code: 'trial-limit', msg: 'Limit' }, { status: 403, statusText: 'Forbidden' });
    await Promise.resolve();
    expect(caught).toBeUndefined();

    gate.next({ 'trial-limit': 'Probelimit erreicht' });
    gate.complete();
    await done;
    expect(caught).toBeInstanceOf(HttpErrorResponse);
    expect((caught as HttpErrorResponse).status).toBe(403);
    expect(transloco.getTranslation('de')['server.trial-limit']).toBe('Probelimit erreicht');
  });

  it('passes non-/api/ requests straight through without loading server/<lang>', async () => {
    const { http, mock, requested } = setup('browser', 'de');
    const done = firstValueFrom(http.get('/i18n/reference/de.json'));
    mock.expectOne('/i18n/reference/de.json').flush({});
    await done;
    expect(requested).toEqual([]);
  });

  it('skips loading server messages when the active language is English', async () => {
    const { http, mock, requested } = setup('browser', 'en');
    const done = firstValueFrom(http.get('/api/preferences'));
    mock.expectOne('/api/preferences').flush({});
    await done;
    expect(requested).toEqual([]);
  });

  it('skips loading server messages during SSR (platformId = server)', async () => {
    const { http, mock, requested } = setup('server', 'de');
    const done = firstValueFrom(http.get('/api/preferences'));
    mock.expectOne('/api/preferences').flush({});
    await done;
    expect(requested).toEqual([]);
  });
});
