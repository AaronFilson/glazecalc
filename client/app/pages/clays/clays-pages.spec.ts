import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  Router,
  RouterOutlet,
  convertToParamMap,
  provideRouter
} from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { LocaleService } from '../../core/locale.service';
import type { Clay } from '../../core/models';
import { PendingClayService } from '../../core/pending-clay.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { formatLocale, formatTemperature } from '../../shared/format';
import { settle, testProviders } from '../../testing/test-providers';
import { ClayInfoPage } from './clay-info-page';
import { clayDescriptionSummaryResolver, clayList, clayOf, clayTitleParams, knownClay } from './clay-route';
import { ClaysPage } from './clays-page';
import { ShrinkagePage } from './shrinkage-page';
import {
  STANDARD_CLAYS,
  bodyClassSpecOf,
  clayBySlug,
  clayByUuid,
  clayConeBand,
  clayPath,
  isMissingCone6Absorption,
  numericSheetValue,
  sheetAbsorption,
  sheetTotalShrinkage
} from './standard-clays';
import { VitrificationPage } from './vitrification-page';

@Component({
  selector: 'gc-test-clays-outlet',
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
class TestClaysOutlet {}

@Component({
  selector: 'gc-test-clay-not-found',
  template: '<p class="not-found-msg">Clay not found</p>'
})
class TestClayNotFound {}

describe('standard-clays helpers', () => {
  it('resolves clays by slug, uppercase slug, uuid, and builds /clays/:slug paths', () => {
    expect(STANDARD_CLAYS.length).toBeGreaterThan(150);
    const witgert = clayBySlug('witgert-nr-11');
    expect(witgert?.name).toBe('Witgert Nr. 11');
    expect(clayBySlug('WITGERT-NR-11')).toBe(witgert);
    expect(clayBySlug('no-such-clay')).toBeUndefined();
    expect(clayBySlug(null)).toBeUndefined();
    expect(clayBySlug(undefined)).toBeUndefined();
    expect(clayBySlug('')).toBeUndefined();

    expect(clayByUuid(witgert!.uuid)).toBe(witgert);
    expect(clayByUuid('00000000-0000-0000-0000-000000000000')).toBeUndefined();
    expect(clayByUuid(null)).toBeUndefined();
    expect(clayByUuid(undefined)).toBeUndefined();
    expect(clayByUuid('')).toBeUndefined();

    expect(clayPath(witgert!)).toBe('/clays/witgert-nr-11');
    expect(clayPath({ name: 'Laguna B-Mix 5 (WC-401)' })).toBe('/clays/laguna-b-mix-5-wc-401');
  });

  it('derives broad cone bands across Orton, SK, temperature, top cones, and missing/invalid firings', () => {
    expect(clayConeBand({})).toBeNull();
    expect(clayConeBand({ firedAt: { scale: 'orton' } })).toBeNull();
    expect(clayConeBand({ firedAt: { scale: 'orton', low: '06', high: '04' } })).toBe('low');
    expect(clayConeBand({ firedAt: { scale: 'orton', low: '6' } })).toBe('mid');
    expect(clayConeBand({ firedAt: { scale: 'orton', low: '8', high: '10' } })).toBe('high');
    expect(clayConeBand({ firedAt: { scale: 'orton', low: '12', high: '14' } })).toBe('high');
    expect(clayConeBand({ firedAt: { scale: 'orton', low: 'not-a-cone' } })).toBeNull();

    expect(clayConeBand({ firedAt: { scale: 'sk', low: '06a' } })).toBe('low');
    expect(clayConeBand({ firedAt: { scale: 'sk', low: '6a', high: '8' } })).toBe('mid');
    expect(clayConeBand({ firedAt: { scale: 'sk', low: '11', high: '12' } })).toBe('high');
    expect(clayConeBand({ firedAt: { scale: 'sk', low: '15' } })).toBe('high');

    expect(clayConeBand({ firedAt: { scale: 'temperature', low: '980', high: '1140' } })).toBe('low');
    expect(clayConeBand({ firedAt: { scale: 'temperature', low: '1200' } })).toBe('mid');
    expect(clayConeBand({ firedAt: { scale: 'temperature', low: '1000', high: '1245' } })).toBe('mid');
    expect(clayConeBand({ firedAt: { scale: 'temperature', low: '1240', high: '1280' } })).toBe('high');
    expect(clayConeBand({ firedAt: { scale: 'temperature', low: 'nan-temp' } })).toBeNull();
  });

  it('parses numeric, range, inequality, decimal-comma, and invalid sheet values', () => {
    expect(numericSheetValue(2.3)).toBe(2.3);
    expect(numericSheetValue(0)).toBe(0);
    expect(numericSheetValue(Number.NaN)).toBeNull();
    expect(numericSheetValue(Number.POSITIVE_INFINITY)).toBeNull();
    expect(numericSheetValue(undefined)).toBeNull();
    expect(numericSheetValue('')).toBeNull();
    expect(numericSheetValue('   ')).toBeNull();

    expect(numericSheetValue('1.5-2.5')).toBe(2);
    expect(numericSheetValue('1.5 – 2.5')).toBe(2);
    expect(numericSheetValue('0,5–1.5')).toBe(1);
    expect(numericSheetValue('<0.5')).toBe(0.5);
    expect(numericSheetValue('<= 1.0')).toBe(1);
    expect(numericSheetValue('≥ 2,4')).toBe(2.4);
    expect(numericSheetValue('13.5')).toBe(13.5);
    expect(numericSheetValue('12,8')).toBe(12.8);
    expect(numericSheetValue('approx')).toBeNull();
    expect(numericSheetValue('1,5–2,5')).toBeNull();
  });

  it('detects wide-range clays missing a Cone 5/6 (~1180–1235 °C) absorption reading', () => {
    expect(isMissingCone6Absorption({})).toBe(false);
    expect(isMissingCone6Absorption({ firedAt: { scale: 'orton', low: '6' } })).toBe(false);
    expect(isMissingCone6Absorption({ firedAt: { scale: 'orton', low: '5', high: '7' } })).toBe(false);
    expect(isMissingCone6Absorption({ firedAt: { scale: 'orton', low: '8', high: '10' } })).toBe(false);
    expect(isMissingCone6Absorption({ firedAt: { scale: 'orton', low: '06', high: '10' } })).toBe(false);
    expect(isMissingCone6Absorption({ firedAt: { scale: 'temperature', low: '1000', high: '1240' } })).toBe(false);
    expect(isMissingCone6Absorption({ firedAt: { scale: 'temperature', low: '1250', high: '1300' } })).toBe(false);

    // Wide-range Orton without mid-fire absorption
    expect(isMissingCone6Absorption({ firedAt: { scale: 'orton', low: '5', high: '10' } })).toBe(true);
    expect(
      isMissingCone6Absorption({
        firedAt: { scale: 'orton', low: '6', high: '10' },
        sheet: {
          cone: '10',
          absorption: 1.75,
          fired: [{ cone: '6' }, { cone: '6', absorption: '' }, { cone: '10', absorption: 1.75 }]
        }
      })
    ).toBe(true);

    // Wide-range temperature without ~1180–1235 °C absorption
    expect(
      isMissingCone6Absorption({
        firedAt: { scale: 'temperature', low: '1000', high: '1300' },
        sheet: {
          fired: [
            { celsius: 1100, absorption: 8 },
            { celsius: 1300, absorption: 1 }
          ]
        }
      })
    ).toBe(true);

    // Wide-range with Cone 5/5.5/6 or ~1200 °C absorption reading -> not missing
    expect(
      isMissingCone6Absorption({
        firedAt: { scale: 'orton', low: '5', high: '10' },
        sheet: { fired: [{ cone: '5.5', absorption: 1.8 }] }
      })
    ).toBe(false);
    expect(
      isMissingCone6Absorption({
        firedAt: { scale: 'orton', low: '6', high: '10' },
        sheet: { cone: '6', absorption: 2.1 }
      })
    ).toBe(false);
    expect(isMissingCone6Absorption(clayBySlug('witgert-nr-11')!)).toBe(false);
  });

  it('extracts best sheet shrinkage & absorption, firing labels, class specs, and meta summaries', () => {
    expect(sheetTotalShrinkage({ sheet: { totalShrinkage: '11-13', fired: [{ totalShrinkage: 9 }] } })).toBe(12);
    expect(
      sheetTotalShrinkage({
        sheet: { fired: [{ cone: '04', totalShrinkage: 6 }, { cone: '6', totalShrinkage: 12.5 }, { cone: '10' }] }
      })
    ).toBe(12.5);
    expect(sheetTotalShrinkage({})).toBeNull();

    expect(sheetAbsorption({ sheet: { absorption: '<0.5', fired: [{ absorption: 4 }] } })).toBe(0.5);
    expect(
      sheetAbsorption({
        sheet: { fired: [{ cone: '6', absorption: '1.0-2.0' }, { cone: '10' }] }
      })
    ).toBe(1.5);
    expect(sheetAbsorption({})).toBeNull();

    expect(bodyClassSpecOf('stoneware')?.value).toBe('stoneware');
    expect(bodyClassSpecOf('')).toBeUndefined();
    expect(bodyClassSpecOf(undefined)).toBeUndefined();
  });
});

describe('clay-route guards and resolvers', () => {
  beforeEach(() => {
    formatLocale.set('en');
    localStorage.clear();
    sessionStorage.clear();
  });

  const routeSnap = (slug: string) => ({ paramMap: convertToParamMap({ slug }) }) as unknown as ActivatedRouteSnapshot;

  it('resolves clay records, list, titleParams, descriptionSummary, and knownClay guard', async () => {
    const canMatch = (segments: Array<{ path: string }>) =>
      (knownClay as unknown as (r: never, s: Array<{ path: string }>) => Promise<boolean>)({} as never, segments);
    TestBed.configureTestingModule({ providers: testProviders() });
    const resolve = <T>(fn: unknown, slug: string) =>
      TestBed.runInInjectionContext(() =>
        (fn as (r: ActivatedRouteSnapshot, s: never) => Promise<T>)(routeSnap(slug), {} as never)
      );

    expect(await canMatch([{ path: 'clays' }, { path: 'witgert-nr-11' }])).toBe(true);
    expect(await canMatch([{ path: 'clays' }, { path: 'unknown-clay' }])).toBe(false);
    expect(await canMatch([{ path: 'clays' }])).toBe(false);

    expect(await resolve<readonly Clay[]>(clayList, '')).toBe(STANDARD_CLAYS);
    expect((await resolve<Clay>(clayOf, 'witgert-nr-11')).name).toBe('Witgert Nr. 11');
    expect(await resolve<{ name: string }>(clayTitleParams, 'witgert-nr-11')).toEqual({ name: 'Witgert Nr. 11' });
    expect(await resolve<{ name: string }>(clayTitleParams, 'unknown-clay')).toEqual({ name: '' });

    const summary = await resolve<string>(clayDescriptionSummaryResolver, 'witgert-nr-11');
    expect(summary).toContain('Arno Witgert');
    const temperature = TestBed.inject(LocaleService).temperature();
    expect(summary).toContain(`${formatTemperature(1000, temperature)} to ${formatTemperature(1300, temperature)}`);
    expect(await resolve<string>(clayDescriptionSummaryResolver, 'unknown-clay')).toBe('');
  });

  it('renders ClayInfoPage for a known slug and falls through to NotFound for an unknown slug', async () => {
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter([
          {
            path: 'clays/:slug',
            canMatch: [knownClay],
            resolve: {
              clay: clayOf,
              titleParams: clayTitleParams,
              descriptionSummary: clayDescriptionSummaryResolver
            },
            component: ClayInfoPage
          },
          { path: '**', component: TestClayNotFound }
        ])
      ]
    });

    const fixture = TestBed.createComponent(TestClaysOutlet);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/clays/witgert-nr-11');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Witgert Nr. 11');
    expect(el.querySelector('.not-found-msg')).toBeNull();

    await router.navigateByUrl('/clays/does-not-exist-anywhere');
    await fixture.whenStable();
    expect(el.querySelector('.not-found-msg')?.textContent).toContain('Clay not found');
  });
});

describe('ClaysPage (/clays)', () => {
  beforeEach(() => {
    formatLocale.set('en');
    localStorage.clear();
    sessionStorage.clear();
  });

  const renderClaysPage = async (language = 'en') => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...testProviders(), { provide: PAGE_LANGUAGE, useValue: language }]
    });
    const fixture = TestBed.createComponent(ClaysPage);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  };

  it('renders directory entries, localized JSON-LD, translation notice when untranslated, and picker navigation', async () => {
    const { el } = await renderClaysPage('de');
    expect(el.textContent).toContain('Standard clays directory');
    expect(el.querySelector('.guide-note')).toBeNull();
    expect(el.querySelectorAll('.clay-dir-link').length).toBe(STANDARD_CLAYS.length);
    const witgertLink = [...el.querySelectorAll<HTMLAnchorElement>('.clay-dir-link')].find(
      (a) => a.textContent?.trim() === 'Witgert Nr. 11'
    )!;
    expect(witgertLink.getAttribute('href')).toBe('/de/clays/witgert-nr-11');
    expect(witgertLink.getAttribute('hreflang')).toBeNull();
    const enRefLink = [...el.querySelectorAll<HTMLAnchorElement>('.clay-dir-link')].find(
      (a) => a.textContent?.trim() === 'Reference Cellulose Paper Clay'
    )!;
    expect(enRefLink.getAttribute('href')).toBe('/clays/reference-paper-clay');
    expect(enRefLink.getAttribute('hreflang')).toBe('en');
    // Left-click navigates within the reader's language via Router; modifier click leaves the native href to the browser.
    const deNavSpy = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const cmdClick = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, metaKey: true });
    enRefLink.dispatchEvent(cmdClick);
    expect(cmdClick.defaultPrevented).toBe(false);
    expect(deNavSpy).not.toHaveBeenCalled();
    const leftClick = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    enRefLink.dispatchEvent(leftClick);
    expect(leftClick.defaultPrevented).toBe(true);
    expect(deNavSpy).toHaveBeenCalledWith('/clays/reference-paper-clay');
    const deLd = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(deLd['@graph'][0].inLanguage).toBe('de');
    expect(deLd['@graph'][0].mainEntity.itemListElement.length).toBe(STANDARD_CLAYS.length);

    const untranslated = await renderClaysPage('en-XA');
    expect(untranslated.el.querySelector('.guide-note')?.textContent).toContain(
      'This clay tool is not translated into this language yet'
    );
    const enLd = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(enLd['@graph'][0].inLanguage).toBe('en');

    const navigateSpy = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const firstPickerBtn = untranslated.el.querySelector<HTMLButtonElement>('.clay-picker-item')!;
    firstPickerBtn.click();
    expect(navigateSpy).toHaveBeenCalledTimes(1);
    expect(navigateSpy.mock.calls[0]?.[0]).toMatch(/^\/clays\//);
  });

  it('manages the side-by-side comparison tray (adding up to cap, disabling extra, removing one, and clearing)', async () => {
    const { fixture, el } = await renderClaysPage();
    const page = fixture.componentInstance as unknown as {
      comparedRows(): unknown[];
      classLabel(c: Clay): string;
      fieldLabel(field: string): string;
      toggleCompare(c: Clay): void;
      compared(): Clay[];
    };

    expect(page.comparedRows()).toEqual([]);
    expect(page.classLabel({ name: 'Bare' })).toBe('');
    expect(page.fieldLabel('customUnknown')).toBe('customUnknown');
    expect(el.querySelector('#clays-compare-heading')).toBeNull();

    const cardButtonFor = (name: string): HTMLButtonElement => {
      const card = [...el.querySelectorAll<HTMLLIElement>('.clay-dir-card')].find(
        (li) => li.querySelector('.clay-dir-link')?.textContent?.trim() === name
      );
      if (!card) throw new Error(`Missing card for ${name}`);
      return card.querySelector<HTMLButtonElement>('button')!;
    };

    // Add 3 distinct clays: reference clay (no manufacturer/sheet), Southern Ice (mesh + totalShrinkage), Witgert 11 (multi-temp)
    cardButtonFor('Reference Cellulose Paper Clay').click();
    cardButtonFor('Clayworks Southern Ice Porcelain').click();
    cardButtonFor('Witgert Nr. 11').click();
    await fixture.whenStable();

    expect(el.querySelector('#clays-compare-heading')?.textContent).toContain('Comparing 3 clays');
    const compareSection = el.querySelector('#clays-compare-heading')!.closest('section')!;
    const headerLinks = [...compareSection.querySelectorAll<HTMLAnchorElement>('thead th a')];
    expect(headerLinks.map((a) => [a.getAttribute('href'), a.getAttribute('hreflang')])).toEqual([
      ['/clays/reference-paper-clay', null],
      ['/clays/clayworks-southern-ice-porcelain', null],
      ['/de/clays/witgert-nr-11', 'de']
    ]);
    expect(compareSection.textContent).toContain('Total shrinkage (%)');
    expect(compareSection.textContent).toContain('Particle size');
    expect(compareSection.textContent).toContain('120 mesh');
    expect(compareSection.textContent).toContain('—');

    // 4th clay's Compare button is disabled at cap, and calling toggleCompare at cap does not add a 4th
    const fourthBtn = cardButtonFor('Laguna B-Mix 5 (WC-401)');
    expect(fourthBtn.disabled).toBe(true);
    page.toggleCompare(STANDARD_CLAYS.find((c) => c.name === 'Laguna B-Mix 5 (WC-401)')!);
    await fixture.whenStable();
    expect(page.compared().length).toBe(3);

    // Remove one clay via its × header button
    const removeBtn = compareSection.querySelector<HTMLButtonElement>(
      'button[aria-label="Remove Clayworks Southern Ice Porcelain from comparison"]'
    )!;
    removeBtn.click();
    await fixture.whenStable();
    expect(el.querySelector('#clays-compare-heading')?.textContent).toContain('Comparing 2 clays');
    expect(fourthBtn.disabled).toBe(false);

    // Clear entire comparison tray
    const clearBtn = compareSection.querySelector<HTMLButtonElement>('.compare-head button')!;
    clearBtn.click();
    await fixture.whenStable();
    expect(el.querySelector('#clays-compare-heading')).toBeNull();

    // Ungrouped / bare record fallback branches (missing lang, bodyClass, manufacturer, and firedAt)
    const bareRecord: Clay = { _id: 'tmp-bare', ownedBy: 'Standard', name: 'Bare Ungrouped Clay' };
    (STANDARD_CLAYS as Clay[]).unshift(bareRecord);
    try {
      const bareRender = await renderClaysPage();
      const bareCardBtn = [...bareRender.el.querySelectorAll<HTMLLIElement>('.clay-dir-card')]
        .find((li) => li.querySelector('.clay-dir-link')?.textContent?.trim() === 'Bare Ungrouped Clay')!
        .querySelector<HTMLButtonElement>('button')!;
      bareCardBtn.click();
      await bareRender.fixture.whenStable();
      expect(bareRender.el.querySelector('#clays-compare-heading')?.textContent).toContain('Comparing 1 clays');
    } finally {
      (STANDARD_CLAYS as Clay[]).shift();
    }
  });

  it('hands off custom studio/reclaim clays via PendingClayService across visitor trial, signed-in, error, and modifier clicks', async () => {
    const { fixture, el } = await renderClaysPage();
    const auth = TestBed.inject(AuthService);
    const pending = TestBed.inject(PendingClayService);
    const router = TestBed.inject(Router);

    vi.spyOn(auth, 'whenChecked').mockResolvedValue();
    const hasSessionSpy = vi.spyOn(auth, 'hasSession').mockReturnValue(false);
    const startTrialSpy = vi.spyOn(auth, 'startTrial').mockResolvedValue();
    const navSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    const ctaLink = el.querySelector<HTMLAnchorElement>('section[aria-labelledby="clays-custom-cta"] a.btn-primary')!;

    // Modifier and non-primary clicks are left to the browser
    for (const init of [
      { button: 1 },
      { button: 0, ctrlKey: true },
      { button: 0, metaKey: true },
      { button: 0, shiftKey: true },
      { button: 0, altKey: true }
    ]) {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true, ...init });
      ctaLink.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
    }
    expect(navSpy).not.toHaveBeenCalled();

    // Picker createCustom emission for an anonymous visitor starts trial and navigates to /clay
    const search = el.querySelector<HTMLInputElement>('#clays-dir-search')!;
    search.value = '  Studio Reclaim #1  ';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    el.querySelector<HTMLButtonElement>('.clay-picker-custom button')!.click();
    await settle(fixture);

    expect(startTrialSpy).toHaveBeenCalledTimes(1);
    expect(pending.take()).toEqual({ name: 'Studio Reclaim #1', kind: 'clay body' });
    expect(navSpy).toHaveBeenCalledWith('/clay');

    // Duplicate clicks while starting() is true only run once, and signed-in users skip startTrial
    hasSessionSpy.mockReturnValue(true);
    let releaseNav!: (ok: boolean) => void;
    navSpy.mockImplementationOnce(() => new Promise<boolean>((resolve) => (releaseNav = resolve)));

    ctaLink.click();
    ctaLink.click();
    fixture.detectChanges();
    expect(ctaLink.getAttribute('aria-busy')).toBe('true');
    await new Promise((resolve) => setTimeout(resolve));
    expect(startTrialSpy).toHaveBeenCalledTimes(1);
    expect(navSpy).toHaveBeenCalledTimes(2);
    releaseNav(true);
    await settle(fixture);
    expect(ctaLink.getAttribute('aria-busy')).toBeNull();
    expect(pending.take()).toEqual({ name: '', kind: 'clay body' });

    // When startTrial fails for a visitor, PendingClayService still holds the draft and navigates to /clay
    hasSessionSpy.mockReturnValue(false);
    startTrialSpy.mockRejectedValueOnce(new Error('offline'));
    ctaLink.click();
    await settle(fixture);
    expect(pending.take()).toEqual({ name: '', kind: 'clay body' });
    expect(navSpy).toHaveBeenCalledTimes(3);
  });
});

describe('ClayInfoPage (/clays/:slug)', () => {
  beforeEach(() => {
    formatLocale.set('en');
    localStorage.clear();
    sessionStorage.clear();
  });

  const renderInfoPage = async (clay: Clay, language = 'en') => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        { provide: PAGE_LANGUAGE, useValue: language },
        {
          provide: ActivatedRoute,
          useValue: { data: of({ clay }), snapshot: { data: { clay } } }
        }
      ]
    });
    const fixture = TestBed.createComponent(ClayInfoPage);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  };

  /** A temperature as the page writes it, in the test reader's scale. */
  const readerTemperature = (celsius: number) =>
    formatTemperature(celsius, TestBed.inject(LocaleService).temperature());

  it("shows the catalog's words by their keys, so a translation replaces every one", async () => {
    TestBed.resetTestingModule();
    const clay: Clay = {
      name: 'Marked Body',
      manufacturer: 'Maker',
      bodyClass: 'stoneware',
      forming: 'throwing',
      firedAt: { scale: 'orton', low: '5', high: '6' },
      sheet: { mesh: '200 mesh', dryStrength: '550 psi', totalShrinkage: 12, fired: [{ cone: '6', absorption: 1 }] }
    };
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        { provide: PAGE_LANGUAGE, useValue: 'en' },
        { provide: ActivatedRoute, useValue: { data: of({ clay }), snapshot: { data: { clay } } } }
      ]
    });
    const transloco = TestBed.inject(TranslocoService);
    for (const [key, text] of [
      ['clay.sheet.mesh', '«Particle size»'],
      ['clay.sheet.dryStrength', '«Dry strength»'],
      ['clay.bodyClasses.stoneware', '«Stoneware»'],
      ['clay.forming.throwing', '«Throwing»'],
      ['clay.summary.shrinkage', '«shrinkage {value}%»'],
      ['firingScale.span.orton', '«cone {low}–{high}»'],
      ['firingScale.one.orton', '«cone {cone}»']
    ]) {
      transloco.setTranslationKey(key!, text!);
    }
    const fixture = TestBed.createComponent(ClayInfoPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';
    for (const marked of ['«Particle size»', '«Dry strength»', '«Stoneware»', '«Throwing»', '«cone 5–6»', '«cone 6»']) {
      expect(text).toContain(marked);
    }
    expect(el.querySelector('.lead-text')?.textContent).toContain('«shrinkage 12%»');
    for (const english of ['Particle size', 'Dry strength', 'Stoneware', 'Throwing', 'cone 5–6']) {
      expect(text.replaceAll(/«[^»]*»/g, '')).not.toContain(english);
    }
  });

  it('renders an Orton dark clay with high-iron warning and interactive wet <-> fired sizing preview', async () => {
    const darkOrton = STANDARD_CLAYS.find((c) => c.name === 'Keane Mid Fire Dark Matter (KC638)')!;
    const { fixture, el } = await renderInfoPage(darkOrton);

    expect(el.textContent).toContain('cone 5–6');
    expect(el.querySelector('dd a[href="/cones#cone-6"]')?.textContent?.trim()).toBe('cone 5–6');
    expect(el.querySelector('th a[href="/cones#cone-6"]')?.textContent?.trim()).toBe(
      `cone 6 (${readerTemperature(1222)})`
    );
    expect(el.textContent).toContain('Dark iron or manganese body');
    expect(el.textContent).toContain(`cone 6 (${readerTemperature(1222)})`);
    expect(el.textContent).toContain('Using published total shrinkage of 12.5%:');
    expect(el.textContent).toContain('Throw / form to 11.43 cm wet.');

    const firedInput = el.querySelector<HTMLInputElement>('#clay-info-fired')!;
    firedInput.value = '14';
    firedInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el.textContent).toContain('Throw / form to 16.00 cm wet.');

    firedInput.value = '0';
    firedInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el.textContent).not.toContain('Throw / form to');

    const wetInput = el.querySelector<HTMLInputElement>('#clay-info-wet')!;
    wetInput.value = '20';
    wetInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el.textContent).toContain('Expected fired size: 17.50 cm.');

    wetInput.value = '0';
    wetInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el.textContent).not.toContain('Expected fired size:');
  });

  it('renders German WAK, multi-temperature fired sheets, grog, and oxide analysis tables', async () => {
    const witgert11 = clayBySlug('witgert-nr-11')!;
    const { el } = await renderInfoPage(witgert11);

    // The maker's name is in the clay's language; the badges in words are in the page's.
    expect(el.querySelector('.clay-badges')?.getAttribute('lang')).toBeNull();
    expect(el.querySelector('.clay-badges .badge-pill')?.getAttribute('lang')).toBe('de');
    expect(el.textContent).toContain('Witgert Nr. 11');
    expect(el.textContent).toContain(`${readerTemperature(1000)} to ${readerTemperature(1300)}`);
    expect(el.textContent).toContain('6 × 10⁻⁶ / °C');
    expect(el.textContent).toContain('(20–400 °C)');
    expect(el.textContent).toContain('quartz inversion at 573 °C');
    expect(el.textContent).toContain(readerTemperature(1100));
    expect(el.textContent).toContain(readerTemperature(1200));
    expect(el.textContent).toContain(readerTemperature(1300));
    expect(el.textContent).toContain('batch to batch');
    expect(el.textContent).not.toContain('does not publish a Cone 5/6 water absorption figure');

    const gs254 = clayBySlug('goerg-schneider-masse-254')!;
    const gsRender = await renderInfoPage(gs254);
    expect(gsRender.el.textContent).toContain('25 % Schamotte 0–0,2 mm');
    expect(gsRender.el.textContent).toContain('Published oxide analysis');
    expect(gsRender.el.textContent).toContain('SiO₂');
    expect(gsRender.el.textContent).toContain('71.50%');
    expect(gsRender.el.textContent).toContain('Al₂O₃');
    expect(gsRender.el.textContent).toContain('22.40%');
  });

  it('renders the missing-Cone-6 absorption warning on wide-range Cone 6–10 bodies', async () => {
    const soldate60 = STANDARD_CLAYS.find((c) => c.name === 'Laguna Soldate 60 (WC-843)')!;
    const { el } = await renderInfoPage(soldate60);

    expect(el.textContent).toContain('does not publish a Cone 5/6 water absorption figure');
    const boilLink = el.querySelector<HTMLAnchorElement>('a[href="/vitrification#boil-check"]');
    expect(boilLink).not.toBeNull();
    expect(el.textContent).toContain('Cone 10');
  });

  it('handles untranslated language notice, sparse/edge-case clay fields, and rangeText bounds', async () => {
    const sparse: Clay = {
      name: 'Sparse Experimental Body',
      notes: 'Single string note.',
      wak: { value: 5.5 },
      analysis: { SiO2: 65.5, Al2O3: 0, Na2O: Number.NaN },
      sheet: { dryingShrinkage: '', finer1um: null as unknown as undefined, fired: [{}] },
      source: { name: '' }
    };
    const { fixture, el } = await renderInfoPage(sparse, 'en-XA');
    const page = fixture.componentInstance as unknown as {
      previewWet(): number | null;
      previewFired(): number | null;
      rangeText(min: number | undefined, max: number | undefined, unit: string): string;
    };

    expect(el.querySelector('.guide-note')?.textContent).toContain(
      'This clay tool is not translated into this language yet'
    );
    expect(el.querySelector('.clay-badges')?.getAttribute('lang')).toBeNull();
    expect(el.textContent).toContain('Single string note.');
    expect(el.textContent).toContain('5.5 × 10⁻⁶ / °C');
    expect(el.textContent).toContain('65.50%');
    expect(el.querySelector('#clay-sizing-heading')).toBeNull();
    expect(page.previewWet()).toBeNull();
    expect(page.previewFired()).toBeNull();

    expect(page.rangeText(1, 3, '%')).toBe('1–3%');
    expect(page.rangeText(undefined, 2, '%')).toBe('≤ 2%');
    expect(page.rangeText(5, undefined, '%')).toBe('≥ 5%');
    expect(page.rangeText(undefined, undefined, '%')).toBe('—');

    // Completely bare clay with no sheet, no notes, no analysis, no source, and top-only sheet clay
    const bare = await renderInfoPage({ name: 'Bare Clay' });
    expect(bare.el.querySelector('#clay-sheet-heading')).toBeNull();
    expect(bare.el.querySelector('#clay-analysis-heading')).toBeNull();

    const topOnly = await renderInfoPage({
      name: 'Top Sheet Only',
      firedAt: { scale: 'sk', low: '6a', high: '8' },
      sheet: { totalShrinkage: 11 }
    });
    expect(topOnly.el.querySelector('dd a[href="/cones#sk-8"]')?.textContent?.trim()).toBe('SK 6a–8');
    expect(topOnly.el.querySelector('#clay-sheet-heading')).not.toBeNull();
    expect(topOnly.el.querySelector('#clay-sheet-heading')?.closest('section')?.querySelector('table')).toBeNull();
  });

  it('hands off standard clay copy to PendingClayService on "Track my tests & glazes on this clay"', async () => {
    const witgert11 = clayBySlug('witgert-nr-11')!;
    const { fixture, el } = await renderInfoPage(witgert11);
    const auth = TestBed.inject(AuthService);
    const pending = TestBed.inject(PendingClayService);
    const router = TestBed.inject(Router);

    vi.spyOn(auth, 'whenChecked').mockResolvedValue();
    const hasSessionSpy = vi.spyOn(auth, 'hasSession').mockReturnValue(false);
    const startTrialSpy = vi.spyOn(auth, 'startTrial').mockResolvedValue();
    const navSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    const cta = el.querySelector<HTMLAnchorElement>('#clay-track-cta')!;

    for (const init of [
      { button: 1 },
      { button: 0, ctrlKey: true },
      { button: 0, metaKey: true },
      { button: 0, shiftKey: true },
      { button: 0, altKey: true }
    ]) {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true, ...init });
      cta.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
    }
    expect(navSpy).not.toHaveBeenCalled();

    // Anonymous visitor starts trial, strips _id/ownedBy/slug, sets standardUuid, and navigates to /clay
    cta.click();
    await settle(fixture);
    expect(startTrialSpy).toHaveBeenCalledTimes(1);
    const draft = pending.take()!;
    expect(draft.name).toBe('Witgert Nr. 11');
    expect(draft.standardUuid).toBe(witgert11.uuid);
    expect(draft._id).toBeUndefined();
    expect(draft.ownedBy).toBeUndefined();
    expect(draft.slug).toBeUndefined();
    expect(navSpy).toHaveBeenCalledWith('/clay');

    // Signed-in user skips trial and re-entrant click while starting() is ignored
    hasSessionSpy.mockReturnValue(true);
    let releaseNav!: (ok: boolean) => void;
    navSpy.mockImplementationOnce(() => new Promise<boolean>((resolve) => (releaseNav = resolve)));
    cta.click();
    cta.click();
    fixture.detectChanges();
    expect(cta.getAttribute('aria-busy')).toBe('true');
    await new Promise((resolve) => setTimeout(resolve));
    expect(startTrialSpy).toHaveBeenCalledTimes(1);
    expect(navSpy).toHaveBeenCalledTimes(2);
    releaseNav(true);
    await settle(fixture);
    expect(cta.getAttribute('aria-busy')).toBeNull();
    expect(pending.take()?.standardUuid).toBe(witgert11.uuid);

    // Trial failure still saves pending draft and navigates to /clay
    hasSessionSpy.mockReturnValue(false);
    startTrialSpy.mockRejectedValueOnce(new Error('unavailable'));
    cta.click();
    await settle(fixture);
    expect(pending.take()?.standardUuid).toBe(witgert11.uuid);
    expect(navSpy).toHaveBeenCalledTimes(3);
  });
});

describe('ShrinkagePage (/shrinkage)', () => {
  beforeEach(() => {
    formatLocale.set('en');
    localStorage.clear();
    sessionStorage.clear();
  });

  const renderShrinkage = async (language = 'en') => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...testProviders(), { provide: PAGE_LANGUAGE, useValue: language }]
    });
    const fixture = TestBed.createComponent(ShrinkagePage);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  };

  const setNum = async (
    fixture: ReturnType<typeof TestBed.createComponent<ShrinkagePage>>,
    selector: string,
    value: string
  ) => {
    const input = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  it('renders localized JSON-LD when translated and shows fallback notice when untranslated', async () => {
    const de = await renderShrinkage('de');
    expect(de.el.querySelector('.guide-note')).toBeNull();
    const deLd = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(deLd['@graph'][0].inLanguage).toBe('de');

    const pseudo = await renderShrinkage('en-XA');
    expect(pseudo.el.querySelector('.guide-note')?.textContent).toContain(
      'This clay tool is not translated into this language yet'
    );
    const enLd = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(enLd['@graph'][0].inLanguage).toBe('en');
  });

  it('toggles units, applies presets & standard clays, calculates wet/fired/lid sizes, and applies measured bar shrinkage', async () => {
    const { fixture, el } = await renderShrinkage();
    expect(el.textContent).toContain('11.36 cm');

    // Toggle units across mm, in, cm
    const unitSelect = el.querySelector<HTMLSelectElement>('#shrink-unit')!;
    unitSelect.value = 'mm';
    unitSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(el.textContent).toContain('11.36 mm');

    unitSelect.value = 'in';
    unitSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(el.textContent).toContain('11.36 in');

    unitSelect.value = 'cm';
    unitSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    // Pick a standard clay with published shrinkage, then one without shrinkage, then click a body-class preset chip
    const pickerDebug = fixture.debugElement.query(By.css('gc-clay-picker'));
    const tuckers1080 = STANDARD_CLAYS.find((c) => c.name === "Tucker's 10-80 Functional Porcelain")!;
    pickerDebug.triggerEventHandler('picked', tuckers1080);
    await fixture.whenStable();
    expect(el.textContent).toContain("Using Tucker's 10-80 Functional Porcelain (15% total shrinkage)");
    expect(el.textContent).toContain('11.76 cm');

    const paperClay = clayBySlug('reference-paper-clay')!;
    pickerDebug.triggerEventHandler('picked', paperClay);
    await fixture.whenStable();
    expect(el.textContent).toContain('Using Reference Cellulose Paper Clay (15% total shrinkage)');

    const firstPreset = el.querySelector<HTMLButtonElement>('.preset-row button')!;
    firstPreset.click();
    await fixture.whenStable();
    expect(el.textContent).not.toContain('Using Reference Cellulose Paper Clay');

    // Direct shrinkage input (finite vs NaN)
    await setNum(fixture, '#shrink-pct', '10');
    fixture.debugElement.query(By.css('#shrink-pct')).triggerEventHandler('ngModelChange', Number.NaN);
    await fixture.whenStable();

    // Wet-from-fired and fired-from-wet (valid and zero)
    await setNum(fixture, '#target-fired', '18');
    expect(el.querySelector('section[aria-labelledby="wet-from-fired-heading"]')?.textContent).toContain('20.00 cm');
    await setNum(fixture, '#target-fired', '0');
    expect(el.querySelector('section[aria-labelledby="wet-from-fired-heading"] .calc-result')).toBeNull();

    await setNum(fixture, '#actual-wet', '20');
    expect(el.querySelector('section[aria-labelledby="fired-from-wet-heading"]')?.textContent).toContain('18.00 cm');
    await setNum(fixture, '#actual-wet', '0');
    expect(el.querySelector('section[aria-labelledby="fired-from-wet-heading"] .calc-result')).toBeNull();

    // Lid gallery and flange with clearance (valid and zero)
    await setNum(fixture, '#lid-opening', '10');
    await setNum(fixture, '#lid-gap', '0.5');
    const lidSection = el.querySelector('section[aria-labelledby="lid-heading"]')!;
    expect(lidSection.textContent).toContain('11.11 cm');
    expect(lidSection.textContent).toContain('10.56 cm');
    await setNum(fixture, '#lid-opening', '0');
    expect(lidSection.querySelector('dl.facts')).toBeNull();

    // Measure shrinkage from test bar marks and click "Use this shrinkage rate"
    await setNum(fixture, '#bar-wet', '100');
    await setNum(fixture, '#bar-fired', '86.5');
    const measureSection = el.querySelector('section[aria-labelledby="measure-heading"]')!;
    expect(measureSection.textContent).toContain('13.50%');
    measureSection.querySelector<HTMLButtonElement>('button')!.click();
    await settle(fixture);
    expect((el.querySelector('#shrink-pct') as HTMLInputElement).value).toBe('13.5');

    await setNum(fixture, '#bar-wet', '0');
    expect(measureSection.querySelector('.calc-result')).toBeNull();
  });

  it('saves default or picked standard clay to PendingClayService for signed-in, trial, and signup-fallback flows', async () => {
    const { fixture, el } = await renderShrinkage();
    const auth = TestBed.inject(AuthService);
    const pending = TestBed.inject(PendingClayService);
    const router = TestBed.inject(Router);

    const shownSessionSpy = vi.spyOn(auth, 'shownSession').mockReturnValue(true);
    const startTrialSpy = vi.spyOn(auth, 'startTrial').mockResolvedValue();
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const saveBtn = el.querySelector<HTMLButtonElement>('.cta-panel button.btn-primary')!;

    // Signed-in without pickedClay saves default studio clay
    saveBtn.click();
    await settle(fixture);
    expect(startTrialSpy).not.toHaveBeenCalled();
    expect(pending.take()).toEqual({
      name: 'Studio clay (12%)',
      bodyClass: 'stoneware',
      sheet: { totalShrinkage: 12 }
    });
    expect(navSpy).toHaveBeenCalledWith(['/clay']);

    // Visitor with picked standard clay starts trial and navigates to /clay
    shownSessionSpy.mockReturnValue(false);
    const tuckers1080 = STANDARD_CLAYS.find((c) => c.name === "Tucker's 10-80 Functional Porcelain")!;
    fixture.debugElement.query(By.css('gc-clay-picker')).triggerEventHandler('picked', tuckers1080);
    await fixture.whenStable();

    saveBtn.click();
    await settle(fixture);
    expect(startTrialSpy).toHaveBeenCalledTimes(1);
    const pickedDraft = pending.take()!;
    expect(pickedDraft.name).toBe(tuckers1080.name);
    expect(pickedDraft.standardUuid).toBe(tuckers1080.uuid);
    expect(pickedDraft.sheet?.totalShrinkage).toBe(15);
    expect(navSpy).toHaveBeenLastCalledWith(['/clay']);

    // Visitor when startTrial rejects redirects to /signup?next=/clay
    startTrialSpy.mockRejectedValueOnce(new Error('trial down'));
    saveBtn.click();
    await settle(fixture);
    expect(pending.take()?.standardUuid).toBe(tuckers1080.uuid);
    expect(navSpy).toHaveBeenLastCalledWith(['/signup'], { queryParams: { next: '/clay' } });
  });
});

describe('VitrificationPage (/vitrification)', () => {
  beforeEach(() => {
    formatLocale.set('en');
    localStorage.clear();
    sessionStorage.clear();
  });

  const renderVitrification = async (language = 'en') => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...testProviders(), { provide: PAGE_LANGUAGE, useValue: language }]
    });
    const fixture = TestBed.createComponent(VitrificationPage);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  };

  const setNum = async (
    fixture: ReturnType<typeof TestBed.createComponent<VitrificationPage>>,
    selector: string,
    value: string
  ) => {
    const input = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  it('renders localized JSON-LD when translated and shows fallback notice when untranslated', async () => {
    const de = await renderVitrification('de');
    expect(de.el.querySelector('.guide-note')).toBeNull();
    const deLd = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(deLd['@graph'][0].inLanguage).toBe('de');

    const pseudo = await renderVitrification('en-XA');
    expect(pseudo.el.querySelector('.guide-note')?.textContent).toContain(
      'This clay tool is not translated into this language yet'
    );
    const enLd = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(enLd['@graph'][0].inLanguage).toBe('en');
  });

  it('evaluates 2-weight boil checks across stoneware and earthenware body classes and handles invalid weights', async () => {
    const { fixture, el } = await renderVitrification();
    const page = fixture.componentInstance as unknown as { verdictKind(): 'tight' | 'moderate' | 'porous' };

    // Default stoneware: 50 -> 50.7 g = 1.40% (tight)
    expect(el.textContent).toContain('1.40% water absorption');
    expect(el.querySelector('.verdict-tight')).not.toBeNull();

    // Stoneware moderate: 50 -> 51.2 g = 2.40%
    await setNum(fixture, '#boil-wet', '51.2');
    expect(el.textContent).toContain('2.40% water absorption');
    expect(el.querySelector('.verdict-moderate')).not.toBeNull();

    // Stoneware porous: 50 -> 52.5 g = 5.00%
    await setNum(fixture, '#boil-wet', '52.5');
    expect(el.textContent).toContain('5.00% water absorption');
    expect(el.querySelector('.verdict-porous')).not.toBeNull();

    // Earthenware classes (terra cotta & white earthenware): <= 12% is moderate, > 12% is porous
    const classSelect = el.querySelector<HTMLSelectElement>('#boil-class')!;
    classSelect.value = 'terra cotta';
    classSelect.dispatchEvent(new Event('change'));
    await setNum(fixture, '#boil-wet', '55');
    expect(el.textContent).toContain('10.00% water absorption');
    expect(el.querySelector('.verdict-moderate')).not.toBeNull();

    await setNum(fixture, '#boil-wet', '57');
    expect(el.textContent).toContain('14.00% water absorption');
    expect(el.querySelector('.verdict-porous')).not.toBeNull();

    classSelect.value = 'white earthenware';
    classSelect.dispatchEvent(new Event('change'));
    await setNum(fixture, '#boil-wet', '54');
    expect(el.querySelector('.verdict-moderate')).not.toBeNull();

    // Invalid / zero dry weight hides verdict and returns 'moderate' fallback
    await setNum(fixture, '#boil-dry', '0');
    expect(el.querySelector('.vitr-verdict')).toBeNull();
    expect(page.verdictKind()).toBe('moderate');
  });

  it('computes full SHAB / ASTM C373 bar metrics and casting-slip SG <-> water conversions', async () => {
    const { fixture, el } = await renderVitrification();

    await setNum(fixture, '#boil-dry', '50');
    await setNum(fixture, '#boil-wet', '51');
    await setNum(fixture, '#shab-mark', '100');
    await setNum(fixture, '#shab-dry', '94');
    await setNum(fixture, '#shab-fired', '88');
    await setNum(fixture, '#shab-susp', '30');
    await setNum(fixture, '#shab-bow', '1.2');
    await setNum(fixture, '#shab-sag', '2.5');

    const shabSection = el.querySelector('section[aria-labelledby="shab-heading"]')!;
    expect(shabSection.textContent).toContain('6.00%');
    expect(shabSection.textContent).toContain('6.38%');
    expect(shabSection.textContent).toContain('12.00%');
    expect(shabSection.textContent).toContain('4.76%');
    expect(shabSection.textContent).toContain('2.38 g/cm³');
    expect(shabSection.textContent).toContain('3.70 mm');

    // Clearing optional suspendedWeight, bow, and sag inputs with '' resets them to null
    fixture.debugElement.query(By.css('#shab-susp')).triggerEventHandler('ngModelChange', '');
    fixture.debugElement.query(By.css('#shab-bow')).triggerEventHandler('ngModelChange', '');
    fixture.debugElement.query(By.css('#shab-sag')).triggerEventHandler('ngModelChange', '');
    await fixture.whenStable();
    expect(shabSection.textContent).not.toContain('g/cm³');
    expect(shabSection.textContent).not.toContain('3.70 mm');

    // Zero marks hide drying, firing, and total shrinkage entries
    await setNum(fixture, '#shab-mark', '0');
    await setNum(fixture, '#shab-dry', '0');
    await setNum(fixture, '#shab-fired', '0');
    expect(shabSection.textContent).not.toContain('Drying shrinkage');
    expect(shabSection.textContent).not.toContain('Firing shrinkage');
    expect(shabSection.textContent).not.toContain('Total shrinkage');

    // Casting slip SG <-> water per 100 g dry conversions (valid and out-of-range)
    const slipSection = el.querySelector('section[aria-labelledby="slip-sg-heading"]')!;
    await setNum(fixture, '#slip-sg', '1.75');
    await setNum(fixture, '#slip-solids', '2.5');
    await setNum(fixture, '#slip-water', '40');
    expect(slipSection.textContent).toContain('40.0 g / 100 g dry');
    expect(slipSection.textContent).toContain('SG 1.750');

    await setNum(fixture, '#slip-sg', '0.5');
    await setNum(fixture, '#slip-water', '0');
    expect(slipSection.textContent).not.toContain('Approx. water needed');
    expect(slipSection.textContent).not.toContain('Estimated slip SG');
  });

  it('saves SHAB test bar to PendingClayService across signed-in, visitor trial, and signup-fallback flows', async () => {
    const { fixture, el } = await renderVitrification();
    const auth = TestBed.inject(AuthService);
    const pending = TestBed.inject(PendingClayService);
    const router = TestBed.inject(Router);

    const shownSessionSpy = vi.spyOn(auth, 'shownSession').mockReturnValue(true);
    const startTrialSpy = vi.spyOn(auth, 'startTrial').mockResolvedValue();
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const saveBtn = el.querySelector<HTMLButtonElement>('.cta-panel button.btn-primary')!;

    // Signed-in with optional suspendedWeight, bow, and sag populated
    await setNum(fixture, '#shab-susp', '29.5');
    await setNum(fixture, '#shab-bow', '0.8');
    await setNum(fixture, '#shab-sag', '1.4');
    saveBtn.click();
    await settle(fixture);

    expect(startTrialSpy).not.toHaveBeenCalled();
    const fullDraft = pending.take()!;
    expect(fullDraft.name).toBe('Studio test clay');
    expect(fullDraft.bodyClass).toBe('stoneware');
    expect(fullDraft.bars?.[0]).toMatchObject({
      mark: 100,
      dry: 94.5,
      fired: 88,
      firedWeight: 50,
      soakedWeight: 50.7,
      suspendedWeight: 29.5,
      bow: 0.8,
      sag: 1.4
    });
    expect(navSpy).toHaveBeenCalledWith(['/clay']);

    // Visitor with optional fields cleared starts trial and navigates to /clay
    shownSessionSpy.mockReturnValue(false);
    fixture.debugElement.query(By.css('#shab-susp')).triggerEventHandler('ngModelChange', '');
    fixture.debugElement.query(By.css('#shab-bow')).triggerEventHandler('ngModelChange', '');
    fixture.debugElement.query(By.css('#shab-sag')).triggerEventHandler('ngModelChange', '');
    await fixture.whenStable();

    saveBtn.click();
    await settle(fixture);
    expect(startTrialSpy).toHaveBeenCalledTimes(1);
    const basicBar = pending.take()?.bars?.[0];
    expect(basicBar?.suspendedWeight).toBeUndefined();
    expect(basicBar?.bow).toBeUndefined();
    expect(basicBar?.sag).toBeUndefined();
    expect(navSpy).toHaveBeenLastCalledWith(['/clay']);

    // Visitor when startTrial rejects redirects to /signup?next=/clay
    startTrialSpy.mockRejectedValueOnce(new Error('trial unavailable'));
    saveBtn.click();
    await settle(fixture);
    expect(pending.take()?.name).toBe('Studio test clay');
    expect(navSpy).toHaveBeenLastCalledWith(['/signup'], { queryParams: { next: '/clay' } });
  });
});
