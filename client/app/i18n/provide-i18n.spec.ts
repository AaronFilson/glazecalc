import { APP_BASE_HREF, DOCUMENT } from '@angular/common';
import { ApplicationInitStatus, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { TRANSLOCO_CONFIG, TRANSLOCO_LOADER, TranslocoConfig, TranslocoService } from '@jsverse/transloco';
import { firstValueFrom, of, throwError } from 'rxjs';
import { OG_IMAGES } from '../../../lib/og-images';
import { PAGE_LANGUAGE } from './language';
import { ensureServerMessages, provideI18n } from './provide-i18n';

// The page's language comes from the document's address, so the same code reads
// the browser's address in the browser and the page being rendered at build time.

describe('provideI18n', () => {
  const FILES: Record<string, Record<string, string>> = {
    en: { 'meta.description': 'A description', 'meta.imageAlt': 'A picture' },
    de: { 'meta.description': 'Eine Beschreibung', 'meta.imageAlt': 'Ein Bild' }
  };

  const ENGLISH_IMAGE = 'https://glazecalcapp.com/og-image.png';
  const image = (doc: Document) => [
    doc.querySelector('meta[property="og:image"]')?.getAttribute('content'),
    doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content')
  ];

  // A document of its own with the address given: the one the render has, not the test page's.
  const withAddress = (doc: Document, pathname: string): Document =>
    new Proxy(doc, {
      get: (target, key) => {
        if (key === 'location') return { pathname };
        const value = Reflect.get(target, key, target);
        return typeof value === 'function' ? value.bind(target) : value;
      }
    });

  let requested: string[] = [];

  async function start(pathname: string, language?: string, platform = 'server', failPath?: string) {
    requested = [];
    const doc = document.implementation.createHTMLDocument('');
    for (const [attr, name] of [
      ['name', 'description'],
      ['property', 'og:description'],
      ['property', 'og:image:alt'],
      ['property', 'og:image'],
      ['name', 'twitter:image']
    ]) {
      const tag = doc.createElement('meta');
      tag.setAttribute(attr, name);
      tag.setAttribute('content', name.endsWith('image') ? ENGLISH_IMAGE : 'English');
      doc.head.append(tag);
    }
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: platform },
        { provide: DOCUMENT, useValue: withAddress(doc, pathname) },
        ...provideI18n(language),
        {
          provide: TRANSLOCO_LOADER,
          useValue: {
            getTranslation: (path: string) => {
              requested.push(path);
              if (path === failPath) return throwError(() => new Error('load failed'));
              return of(FILES[path] ?? {});
            }
          }
        }
      ]
    });
    await TestBed.inject(ApplicationInitStatus).donePromise;
    return doc;
  }

  it('takes the language from the address of the document', async () => {
    const doc = await start('/de/guides');
    expect(TestBed.inject(PAGE_LANGUAGE)).toBe('de');
    expect(TestBed.inject(APP_BASE_HREF)).toBe('/de/');
    expect(TestBed.inject(TranslocoService).getActiveLang()).toBe('de');
    expect(doc.documentElement.lang).toBe('de');
    expect(doc.documentElement.dir).toBe('ltr');
  });

  it('is English for an address with no language', async () => {
    await start('/guides');
    expect(TestBed.inject(PAGE_LANGUAGE)).toBe('en');
    expect(TestBed.inject(APP_BASE_HREF)).toBe('/');
  });

  it('uses a language it is given over the address', async () => {
    await start('/guides', 'de');
    expect(TestBed.inject(PAGE_LANGUAGE)).toBe('de');
  });

  it('writes the description and the preview text through the document when rendering', async () => {
    const doc = await start('/de/guides');
    const meta = TestBed.inject(Meta);
    expect(meta.getTag('name="description"')?.content).toBe('Eine Beschreibung');
    expect(doc.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe('Eine Beschreibung');
    expect(doc.querySelector('meta[property="og:image:alt"]')?.getAttribute('content')).toBe('Ein Bild');
  });

  it("writes the language's preview image, on index.html's site, when rendering", async () => {
    const german = 'https://glazecalcapp.com/' + OG_IMAGES['de'];
    expect(OG_IMAGES['de']).toMatch(/^og\/de\.[0-9a-f]{8}\.(png|jpg)$/);
    expect(image(await start('/de/guides'))).toEqual([german, german]);
    TestBed.resetTestingModule();
    const english = 'https://glazecalcapp.com/' + OG_IMAGES['en'];
    expect(image(await start('/guides'))).toEqual([english, english]);
  });

  it("starting in the browser leaves the server's preview image", async () => {
    expect(image(await start('/de/guides', undefined, 'browser'))).toEqual([ENGLISH_IMAGE, ENGLISH_IMAGE]);
  });

  it("starting in the browser leaves the page's own description and its og:description as they are", async () => {
    // start() gives each tag the content "English", standing in for the page's own.
    const doc = await start('/de/guides/firing', undefined, 'browser');
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe('English');
    expect(doc.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe('English');
    expect(doc.querySelector('meta[property="og:image:alt"]')?.getAttribute('content')).toBe('Ein Bild');
  });

  it('disables English fallback fetching for complete live languages and keeps it enabled for non-live languages', async () => {
    await start('/de/guides');
    const germanConfig = TestBed.inject(TRANSLOCO_CONFIG) as TranslocoConfig;
    expect(germanConfig.missingHandler.useFallbackTranslation).toBe(false);

    TestBed.resetTestingModule();
    await start('/guides', 'en-XA');
    const pseudoConfig = TestBed.inject(TRANSLOCO_CONFIG) as TranslocoConfig;
    expect(pseudoConfig.missingHandler.useFallbackTranslation).toBe(true);
  });

  it('does not preload server/<lang> during app init, and ensureServerMessages loads and caches it once', async () => {
    await start('/de/guides');
    expect([...requested].sort()).toEqual(['chemistry/de', 'de']);
    expect(requested).not.toContain('server/de');

    const transloco = TestBed.inject(TranslocoService);
    await firstValueFrom(ensureServerMessages(transloco));
    await firstValueFrom(ensureServerMessages(transloco));
    expect(requested.filter((p) => p === 'server/de')).toHaveLength(1);

    TestBed.resetTestingModule();
    await start('/guides');
    expect(requested).toEqual(['en']);
    await firstValueFrom(ensureServerMessages(TestBed.inject(TranslocoService)));
    expect(requested).not.toContain('server/en');

    TestBed.resetTestingModule();
    await start('/de/guides', undefined, 'browser', 'server/de');
    expect(await firstValueFrom(ensureServerMessages(TestBed.inject(TranslocoService)))).toEqual({});
  });
});
