import { APP_BASE_HREF, Location, PlatformLocation } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  NavigationEnd,
  Router,
  Routes,
  convertToParamMap,
  provideRouter
} from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { filter, of } from 'rxjs';
import { textKey } from '../../../../lib/regions/languages';
import { ORTON, SK } from '../../../../lib/cones';
import { AuthService } from '../../core/auth.service';
import { Material } from '../../core/models';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { signedInGuard } from '../../core/signed-in.guard';
import { useCodedMessages } from '../../i18n/coded';
import { LocaleService } from '../../core/locale.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { formatTemperature, upTo } from '../../shared/format';
import { API, httpMock, settle, skippedHeadings, testProviders } from '../../testing/test-providers';
import { COMMON_STUDIO_CONES, ConesPage, resolveConeLookup, witnessPackFor } from './cones-page';
import { MaterialInfoPage, analysisOf, equivalentKind, hasFlux } from './material-info-page';
import {
  knownMaterial,
  materialDescriptionKey,
  materialDescriptionSummaryResolver,
  materialListWords,
  materialOf,
  materialTitleParams,
  materialWords
} from './material-route';
import { MaterialsPage } from './materials-page';
import { REFERENCE_LANGUAGE_LIST } from './reference-text';
import {
  STANDARD_MATERIALS,
  localizedMaterialLabel,
  materialBySlug,
  materialDescriptionSummary,
  materialNamed,
  materialPath,
  materialSlug
} from './standard-materials';

// The public pages for the standard materials and the cone chart: drawn from the data the app has,
// and nothing else.

const named = (name: string) => STANDARD_MATERIALS.find((material) => material.name === name)!;

describe('the standard materials', () => {
  it("are lib/catalog/data/materials.ndjson's, each with a page address of its own", () => {
    expect(STANDARD_MATERIALS.length).toBeGreaterThan(100);
    const slugs = STANDARD_MATERIALS.map((material) => materialSlug(material.name));
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const material of STANDARD_MATERIALS) {
      expect(material.ownedBy).toBe('Standard');
      expect(material._id).toMatch(/^[0-9a-f]{24}$/);
      expect(materialBySlug(materialSlug(material.name))).toBe(material);
    }
  });

  it('are found by their address, or by another name that has a page', () => {
    expect(materialBySlug('silica')?.name).toBe('Silica');
    expect(materialBySlug('no-such-material')).toBeUndefined();
    expect(materialBySlug(undefined)).toBeUndefined();
    expect(materialPath(named('Ferro Frit 3134'))).toBe('/materials/ferro-frit-3134');
    expect(materialNamed('Fusion Frit F-12')?.name).toBe('Fusion Frit F-12');
    expect(materialNamed('Not a material')).toBeUndefined();
  });

  it('give each its analysis and unity as Glazecalc works them out', () => {
    const barium = analysisOf(named('Barium Carbonate'));
    expect(barium.rows).toEqual([{ oxide: 'BaO', amount: '1', unity: expect.closeTo(1, 6) }]);
    expect(barium.weights?.equivalent).toBeCloseTo(197.33, 1);
    expect(barium.weights?.loi).toBeCloseTo(22.3, 0);
    const frit = analysisOf(named('Ferro Frit 3134'));
    expect(frit.rows.map((row) => row.oxide)).toEqual(['SiO2', 'B2O3', 'Na2O', 'CaO', 'Al2O3']);
    // 1.0 mole of flux: Na2O and CaO.
    const unity = Object.fromEntries(frit.rows.map((row) => [row.oxide, row.unity!]));
    expect(unity['Na2O']! + unity['CaO']!).toBeCloseTo(1, 3);
    // Every material has an analysis, so no page has to say it could not be worked out.
    for (const material of STANDARD_MATERIALS) expect(analysisOf(material).weights, material.name).not.toBeNull();
  });

  it('know whether a material has a flux to base its unity on', () => {
    expect(hasFlux(named('Whiting'))).toBe(true);
    expect(hasFlux(named('Silica'))).toBe(false);
  });

  it('lead with the localized generic name and keep English in parentheses without touching trade names', () => {
    expect(localizedMaterialLabel(named('Silica'), 'de', 'Quarzmehl')).toBe('Quarzmehl (Silica)');
    expect(localizedMaterialLabel(named('Silica'), 'ja', '珪石')).toBe('珪石 (Silica)');
    expect(localizedMaterialLabel(named('Slaked Lime (Calcium Hydroxide)'), 'de', 'Gelöschter Kalk')).toBe(
      'Gelöschter Kalk (Slaked Lime)'
    );
    expect(localizedMaterialLabel(named('Amakusa Pottery Stone (天草陶石)'), 'ja')).toBe(
      '天草陶石 (Amakusa Pottery Stone)'
    );
    expect(localizedMaterialLabel(named('Colemanite (theoretical)'), 'de', 'Colemanit (theoretisch)')).toBe(
      'Colemanit — theoretisch (Colemanite)'
    );
    expect(localizedMaterialLabel(named('Colemanite (theoretical)'), 'it', 'Colemanite (teorica)')).toBe(
      'Colemanite (teorica)'
    );
    expect(localizedMaterialLabel(named('Ferro Frit 3134'), 'de')).toBe('Ferro Frit 3134');
  });
});

describe("a standard material's route", () => {
  const route = (slug: string) => ({ paramMap: convertToParamMap({ slug }) }) as unknown as ActivatedRouteSnapshot;

  it('matches a standard material only, so any other address is the not-found page', async () => {
    const matches = (segments: Array<{ path: string }>) =>
      TestBed.runInInjectionContext(() => knownMaterial({} as never, segments as never, {} as never));
    expect(await matches([{ path: 'materials' }, { path: 'silica' }])).toBe(true);
    expect(await matches([{ path: 'materials' }, { path: 'nope' }])).toBe(false);
    expect(await matches([{ path: 'materials' }])).toBe(false);
  });

  it("loads only this material's words in a translated language, as materials.<key>, and none in English", async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...testProviders(), { provide: REFERENCE_LANGUAGE_LIST, useValue: ['en', 'de'] }]
    });
    const transloco = TestBed.inject(TranslocoService);
    const run = () =>
      TestBed.runInInjectionContext(() =>
        (materialWords as (r: ActivatedRouteSnapshot, s: never) => Promise<boolean>)(route('silica'), {} as never)
      );
    expect(await run()).toBe(true);
    httpMock().expectNone(() => true);
    transloco.setActiveLang('de');
    const done = run();
    await Promise.resolve();
    httpMock().expectOne('/i18n/materials/de/silica.json').flush({ 'silica-abc': 'Quarzmehl' });
    expect(await done).toBe(true);
    expect(transloco.getTranslation('de')['materials.silica-abc']).toBe('Quarzmehl');
    transloco.setActiveLang('en');
  });

  it("gives the title and description the material's name, the longer description to a short name", async () => {
    const resolve = <T>(fn: unknown, slug: string) =>
      TestBed.runInInjectionContext(() =>
        (fn as (r: ActivatedRouteSnapshot, s: never) => Promise<T>)(route(slug), {} as never)
      );
    expect((await resolve<{ name: string }>(materialTitleParams, 'ferro-frit-3134')).name).toBe('Ferro Frit 3134');
    expect((await resolve<{ name: string }>(materialOf, 'silica')).name).toBe('Silica');
    expect(await resolve(materialDescriptionKey, 'silica')).toBe('meta.materialInfoLong');
    expect(await resolve(materialDescriptionKey, 'ferro-frit-3134')).toBe('meta.materialInfo');
    expect(await resolve(materialDescriptionKey, 'natronfeldspat-lf-90-la-75-sibelco-germany')).toBe(
      'meta.materialInfo'
    );
    expect(materialDescriptionSummary(named('Silica'))).toBe('SiO₂');
    expect(materialDescriptionSummary(named('Whiting'))).toBe('CaCO₃');
    expect(materialDescriptionSummary(named('Ferro Frit 3110'))).toBe('SiO₂ 69.8%, Na₂O 15.2%, CaO 6.3%, Al₂O₃ 3.7%');
    expect(materialDescriptionSummary(named('EPK Kaolin'))).toBe('SiO₂ 45.7%, Al₂O₃ 37.4%');
    expect(materialDescriptionSummary(named('Cornwall Stone'))).toBe('SiO₂ 8.1, Al₂O₃ 1.07, K₂O 0.36, Na₂O 0.34');
    expect((await resolve<{ name: string }>(materialTitleParams, 'nope')).name).toBe('');
    expect(await resolve(materialDescriptionSummaryResolver, 'silica')).toBe('SiO₂');
    expect(await resolve(materialDescriptionSummaryResolver, 'nope')).toBe('');
    expect(await resolve(materialDescriptionKey, 'nope')).toBe('meta.materialInfoLong');
    expect(
      await TestBed.runInInjectionContext(() =>
        (materialListWords as (r: ActivatedRouteSnapshot, s: never) => Promise<boolean>)(route(''), {} as never)
      )
    ).toBe(true);

    // With Transloco and HttpClient on a translated language, including offline fallback to /i18n/materials/<lang>.json.
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...testProviders(), { provide: REFERENCE_LANGUAGE_LIST, useValue: ['en', 'de'] }]
    });
    const transloco = TestBed.inject(TranslocoService);
    expect(
      await TestBed.runInInjectionContext(() =>
        (materialListWords as (r: ActivatedRouteSnapshot, s: never) => Promise<boolean>)(route(''), {} as never)
      )
    ).toBe(true);
    transloco.setActiveLang('de');
    const listDone = TestBed.runInInjectionContext(() =>
      (materialListWords as (r: ActivatedRouteSnapshot, s: never) => Promise<boolean>)(route(''), {} as never)
    );
    await Promise.resolve();
    httpMock().expectOne('/i18n/materials/names/de.json').error(new ProgressEvent('error'));
    await Promise.resolve();
    httpMock().expectOne('/i18n/materials/de.json').flush({ 'name.silica': 'Quarzmehl' });
    expect(await listDone).toBe(true);
    expect(transloco.getTranslation('de')['materials.name.silica']).toBe('Quarzmehl');

    const titleDone = resolve<{ name: string }>(materialTitleParams, 'silica');
    await Promise.resolve();
    httpMock().expectOne('/i18n/materials/de/silica.json').flush({ 'name.silica': 'Quarzmehl' });
    expect((await titleDone).name).toBe('Quarzmehl (Silica)');

    const keyDone = resolve<string>(materialDescriptionKey, 'silica');
    await Promise.resolve();
    httpMock().expectOne('/i18n/materials/de/silica.json').flush({ 'name.silica': 'Siliciumdioxid-Quarzmehl' });
    expect(await keyDone).toBe('meta.materialInfo');
    transloco.setActiveLang('en');
  });
});

describe('the page of a standard material', () => {
  beforeEach(() => localStorage.clear());

  /** A page of the material, as its route opens it; a test may open more than one. */
  const render = async (
    name: string | Material,
    language = 'en',
    translated: readonly string[] = ['en'],
    routes: Routes = [],
    extraMessages?: Record<string, string>
  ) => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter(routes),
        { provide: PAGE_LANGUAGE, useValue: language },
        { provide: REFERENCE_LANGUAGE_LIST, useValue: translated },
        { provide: ActivatedRoute, useValue: { data: of({ material: typeof name === 'string' ? named(name) : name }) } }
      ]
    });
    if (extraMessages) TestBed.inject(TranslocoService).setTranslation(extraMessages, language, { merge: true });
    const fixture = TestBed.createComponent(MaterialInfoPage);
    await fixture.whenStable();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  };

  it('links the materials it is like or replaces that have a page of their own, and names the others', async () => {
    const { page } = await render({
      ...named('Minspar 200'),
      substitutes: ['Custer Spar', 'Chromium Oxide'],
      replaces: ['Kona F-4 Feldspar', 'Old Hill Spar']
    });
    const said = (term: string) => {
      const dt = [...page.querySelectorAll('.facts dt')].find((one) => one.textContent?.trim() === term)!;
      const dd = dt.nextElementSibling!;
      return {
        // As the line reads: each name followed straight by its comma.
        text: dd.textContent?.replace(/\s+/g, ' ').trim(),
        links: [...dd.querySelectorAll('a')].map((a) => a.getAttribute('href'))
      };
    };
    expect(said('Similar materials')).toEqual({
      text: 'Custer Spar, Chromium Oxide',
      links: ['/materials/custer-spar']
    });
    expect(said('Replaces')).toEqual({
      text: 'Kona F-4 Feldspar, Old Hill Spar',
      links: ['/materials/kona-f-4-feldspar']
    });
  });

  it('says so where a record has no hazard statement, or an analysis Glazecalc cannot work out', async () => {
    const { page } = await render({ ...named('Silica'), hazards: undefined, loi: 120 });
    const section = (id: string) => page.querySelector('#' + id)!.closest('section')!.textContent;
    expect(section('hazards')).toContain('The library has no hazard statement for this material.');
    expect(section('analysis')).toContain('Glazecalc could not work out an analysis for this material.');
    expect(analysisOf({ ...named('Silica'), loi: 120 }).weights).toBeNull();
  });

  it('says what the record says, shows the analysis and unity, and the hazards with links to the safety guides', async () => {
    const { fixture, page } = await render('Ferro Frit 3134');
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Ferro Frit 3134');
    expect(page.querySelector('#about')?.closest('section')?.textContent).toContain('Vibrantz Technologies');
    expect(page.querySelector('#about')?.closest('section')?.textContent).toContain('Frit 3134-2');
    // A similar material that has a page is a link to it.
    expect(page.querySelector<HTMLAnchorElement>('#about ~ dl a')?.getAttribute('href')).toBe(
      '/materials/fusion-frit-f-12'
    );
    const rows = [...page.querySelectorAll('#analysis ~ div table tbody tr')].map((tr) =>
      [...tr.querySelectorAll('th, td')].map((cell) => cell.textContent?.trim())
    );
    expect(rows).toEqual([
      ['SiO₂', '45.56', '1.482'],
      ['B₂O₃', '22.79', '0.640'],
      ['Na₂O', '10.14', '0.320'],
      ['CaO', '19.51', '0.680'],
      ['Al₂O₃', '2', '0.038']
    ]);
    expect(
      [...page.querySelectorAll('#analysis ~ dl dt, #analysis ~ dl dd')].map((item) => item.textContent?.trim())
    ).toEqual(['Equivalent weight', '195.5', 'Fired weight', '195.5', 'Loss on ignition', '0%']);
    const hazards = page.querySelector('#hazards')!.closest('section')!;
    expect(hazards.textContent).toContain('Hazards: Non-hazardous glass powder per supplier SDS');
    expect([...hazards.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
      '/guides/safe-mixing',
      '/guides/home-safety'
    ]);
    expect(page.querySelector<HTMLAnchorElement>('#use ~ p a.btn-primary')?.getAttribute('href')).toBe('/recipe');
    expect(skippedHeadings(fixture)).toEqual([]);
  });

  it('is a table that scrolls on its own and is named, so the page never scrolls sideways', async () => {
    const { page } = await render('Silica');
    const scroll = page.querySelector('.guide-table-scroll');
    expect(scroll?.getAttribute('role')).toBe('region');
    expect(scroll?.getAttribute('tabindex')).toBe('0');
    expect(scroll?.getAttribute('aria-label')).toBe('Oxides in Silica');
  });

  // "Per formula as written" was false for a material given by an analysis: its unity is per the 100 g it is for.
  it('says when a material has no flux, so its unity is per formula as written, or per 100 g for an analysis', async () => {
    const said = async (name: string) =>
      (await render(name)).page.querySelector('#analysis')?.closest('section')?.textContent;
    expect(await said('Silica')).toContain(
      'Silica has no flux oxide, so its unity contribution is per formula as written.'
    );
    const analysis = await said('Alumina Hydrate');
    expect(analysis).toContain(
      'Alumina Hydrate has no flux oxide, so its unity contribution is per 100 g, the amount its analysis is given for.'
    );
    expect(analysis).not.toContain('per formula as written');
    expect((await render('Whiting')).page.textContent).not.toContain('has no flux oxide');
  });

  it('reads percent and moles as the chemistry does, in any case, as a record kept before lower case may give them', async () => {
    const alumina = { ...named('Alumina Hydrate'), percentmole: 'Percent' } as unknown as Material;
    const section = (await render(alumina)).page.querySelector('#analysis')?.closest('section');
    expect(section?.textContent).toContain('Alumina Hydrate as weight percent of the raw material');
    expect(section?.textContent).toContain('per 100 g, the amount its analysis is given for');
    expect(section?.querySelector('thead')?.textContent).toContain('Weight %');
    expect(equivalentKind(alumina, analysisOf(alumina).weights!)).toBe('analysis');
    const silica = { ...named('Silica'), percentmole: 'Molecular' } as unknown as Material;
    expect((await render(silica)).page.querySelector('#analysis')?.closest('section')?.textContent).toContain(
      'Silica as moles of each fired oxide per formula'
    );
  });

  // "The grams that hold 1.0 mole of flux" was false where there is no flux, and misleading where there is little.
  it('says what the equivalent weight is: per mole of flux, large for little flux, per formula or 100 g for none', async () => {
    const shown = async (name: string) => {
      const { page } = await render(name);
      return {
        note: page.querySelector('#analysis ~ p.muted')?.textContent?.trim(),
        equivalent: page.querySelector('#analysis ~ dl dd')?.textContent?.trim()
      };
    };
    const fired = 'The fired weight is what is left of that after firing.';
    expect(await shown('Whiting')).toEqual({
      note: `The equivalent weight is the grams of Whiting that hold 1.0 mole of flux. ${fired}`,
      equivalent: '100.08'
    });
    expect(await shown('EPK Kaolin')).toEqual({
      note:
        'The equivalent weight is the grams of EPK Kaolin that hold 1.0 mole of flux. EPK Kaolin has little flux, so ' +
        `its equivalent weight is large, and so are its unity contributions. ${fired}`,
      equivalent: '9840.14'
    });
    expect(await shown('Silica')).toEqual({
      note: `Silica has no flux, so its equivalent weight is the weight in grams of its formula as written. ${fired}`,
      equivalent: '60.08'
    });
    expect(await shown('Alumina Hydrate')).toEqual({
      note: `Alumina Hydrate has no flux, so its equivalent weight is 100 g, the amount its analysis is given for. ${fired}`,
      equivalent: '100'
    });
    // A frit or a flux never reads as one with little flux, or none.
    for (const material of STANDARD_MATERIALS.filter((m) => m.category === 'frit' || m.category === 'flux')) {
      expect(equivalentKind(material, analysisOf(material).weights!), material.name).toBe('flux');
    }
  });

  it('says a material has lead, and when it is no longer sold', async () => {
    const { page } = await render('Litharge');
    expect(page.querySelector('#hazards')?.closest('section')?.textContent).toContain(
      'This material contains lead oxide (PbO).'
    );
    const { page: old } = await render('Cornwall Stone');
    expect(old.querySelector('#about ~ dl')?.textContent).toContain('Discontinued 2006');
  });

  it('notes in another language that the page is in English, as the guide in English only does', async () => {
    expect((await render('Silica')).page.textContent).not.toContain('not translated yet');
    expect((await render('Silica', 'de')).page.textContent).toContain(
      'This page is not translated yet, so it is shown in English.'
    );
  });

  describe('in a language the reference pages are translated into', () => {
    /** The page in German, with the translations given (materials/de, as the app loads them). */
    const german = async (name: string, translations: Record<string, string>, translated = ['en', 'de']) => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          ...testProviders(),
          provideRouter([]),
          { provide: PAGE_LANGUAGE, useValue: 'de' },
          { provide: REFERENCE_LANGUAGE_LIST, useValue: translated },
          { provide: ActivatedRoute, useValue: { data: of({ material: named(name) }) } }
        ]
      });
      const transloco = TestBed.inject(TranslocoService);
      transloco.setTranslation(
        Object.fromEntries(Object.entries(translations).map(([text, de]) => ['materials.' + textKey(text), de])),
        'de'
      );
      transloco.setActiveLang('de');
      useCodedMessages(transloco);
      const fixture = TestBed.createComponent(MaterialInfoPage);
      await fixture.whenStable();
      return fixture.nativeElement as HTMLElement;
    };
    afterEach(() => {
      useCodedMessages(null);
      TestBed.inject(TranslocoService).setActiveLang('en');
    });

    it('shows the notes and the hazards translated, with no notice that it is in English', async () => {
      const frit = named('Ferro Frit 3134');
      const page = await german('Ferro Frit 3134', {
        [[frit.notes!].flat()[0]!]: 'Eine deutsche Anmerkung.',
        [frit.hazards!]: 'Ungefährliches Glaspulver laut Sicherheitsdatenblatt'
      });
      expect(page.querySelector('#about')?.closest('section')?.textContent).toContain('Eine deutsche Anmerkung.');
      expect(page.querySelector('#hazards')?.closest('section')?.textContent).toContain(
        'Ungefährliches Glaspulver laut Sicherheitsdatenblatt'
      );
      expect(page.textContent).not.toContain('not translated yet');
      // The record's trade names and formulas are exactly as written.
      expect(page.querySelector('h1')?.textContent?.trim()).toBe('Ferro Frit 3134');
      expect(page.querySelector('#about')?.closest('section')?.querySelector('dd[translate="no"]')).not.toBeNull();
    });

    it('shows a note with no translation in English, marked as such, beside the translated ones', async () => {
      const frit = named('Ferro Frit 3134');
      const page = await german('Ferro Frit 3134', { [frit.hazards!]: 'Ungefährlich' });
      const notes = [...page.querySelectorAll('#about ~ p')];
      const english = [frit.notes!].flat();
      expect(notes.length).toBe(english.length);
      for (const note of notes) expect(note.getAttribute('lang')).toBe('en');
      expect(notes[0]?.textContent?.trim()).toBe(english[0]);
      // The translated hazards are not marked.
      expect(page.querySelector('#hazards')?.closest('section')?.querySelector('[lang="en"]')).toBeNull();
    });

    it('says "Theoretical formula" in German for the materials whose source it is', async () => {
      const theoretical = STANDARD_MATERIALS.find((m) => m.source?.name === 'Theoretical formula')!;
      const page = await german(theoretical.name, { 'Theoretical formula': 'Theoretische Formel' });
      expect(page.querySelector('#about')?.closest('section')?.textContent).toContain('Theoretische Formel');
    });

    it('stays English with the notice in a language not among them, translations or not', async () => {
      const frit = named('Ferro Frit 3134');
      const page = await german('Ferro Frit 3134', { [frit.hazards!]: 'Ungefährlich' }, ['en']);
      expect(page.textContent).toContain('This page is not translated yet, so it is shown in English.');
      expect(page.querySelector('#hazards')?.closest('section')?.textContent).toContain(frit.hazards!);
      expect(page.querySelector('[lang="en"]')).toBeNull();
    });
  });

  describe('its buttons, for a visitor who comes from a search', () => {
    /** The page with the visitor signed in or not; the trial and the move to the recipe page are watched. */
    const opened = async (session: boolean, trialFails = false) => {
      const { fixture, page } = await render('Silica');
      const auth = TestBed.inject(AuthService);
      vi.spyOn(auth, 'whenChecked').mockResolvedValue(undefined as never);
      vi.spyOn(auth, 'hasSession').mockReturnValue(session);
      const startTrial = vi
        .spyOn(auth, 'startTrial')
        .mockImplementation(() => (trialFails ? Promise.reject(new Error('down')) : Promise.resolve()));
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
      return { fixture, page, startTrial, navigate };
    };
    const click = async (page: HTMLElement, init: MouseEventInit = {}) => {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...init });
      page.querySelector<HTMLAnchorElement>('#material-try')!.dispatchEvent(event);
      await new Promise((resolve) => setTimeout(resolve));
      return event;
    };

    it('opens a new recipe with the material in it, starting a trial without asking when not signed in', async () => {
      const { page, startTrial, navigate } = await opened(false);
      expect(page.querySelector('#material-try')?.getAttribute('href')).toBe('/recipe');
      const event = await click(page);
      expect(event.defaultPrevented).toBe(true);
      expect(startTrial).toHaveBeenCalledTimes(1);
      expect(navigate).toHaveBeenCalledWith('/recipe');
      const recipe = TestBed.inject(PendingRecipeService).take()!;
      expect(recipe.title).toBe('Silica');
      expect(recipe.materials).toEqual([expect.objectContaining({ name: 'Silica', amount: '', ownedBy: 'Standard' })]);
    });

    it('starts no trial for someone signed in, and still opens the recipe when a trial cannot start', async () => {
      const signedIn = await opened(true);
      await click(signedIn.page);
      expect(signedIn.startTrial).not.toHaveBeenCalled();
      expect(signedIn.navigate).toHaveBeenCalledWith('/recipe');
      const failing = await opened(false, true);
      await click(failing.page);
      // The recipe page's guard asks for a sign-in, with the recipe waiting.
      expect(failing.navigate).toHaveBeenCalledWith('/recipe');
      expect(TestBed.inject(PendingRecipeService).take()?.materials?.[0]?.name).toBe('Silica');
    });

    it('takes a visitor to the recipe page in their trial without passing the sign-in page', async () => {
      @Component({ selector: 'gc-test-recipe', template: '' })
      class Stand {}
      const { page } = await render(
        'Silica',
        'en',
        ['en'],
        [
          { path: 'recipe', canActivate: [signedInGuard], component: Stand },
          { path: 'signin', component: Stand }
        ]
      );
      const shown: string[] = [];
      TestBed.inject(Router)
        .events.pipe(filter((event) => event instanceof NavigationEnd))
        .subscribe((event) => shown.push(event.urlAfterRedirects));
      await click(page);
      // While the trial starts, the page stays as it is.
      expect(shown).toEqual([]);
      httpMock()
        .expectOne({ method: 'POST', url: API + '/guest' })
        .flush({ guest: true, name: 'quiet kilns', expiresAt: '2099-01-01T00:00:00.000Z' });
      await settle();
      await settle();
      expect(shown).toEqual(['/recipe']);
    });

    it('opens the recipe once when pressed twice', async () => {
      const { page, startTrial, navigate } = await opened(false);
      const button = page.querySelector<HTMLAnchorElement>('#material-try')!;
      button.click();
      button.click();
      await settle();
      expect(startTrial).toHaveBeenCalledTimes(1);
      expect(navigate).toHaveBeenCalledTimes(1);
      expect(navigate).toHaveBeenCalledWith('/recipe');
    });

    it('leaves a click for a new tab to the link', async () => {
      const { page, startTrial, navigate } = await opened(false);
      const event = await click(page, { ctrlKey: true });
      expect(event.defaultPrevented).toBe(false);
      expect(startTrial).not.toHaveBeenCalled();
      expect(navigate).not.toHaveBeenCalled();
    });

    it('offers to sign up below it, coming back to this page, and links the guides for a beginner', async () => {
      const { page } = await render('Silica');
      const signup = page.querySelector<HTMLAnchorElement>('#material-signup')!;
      expect(signup.textContent?.trim()).toBe('Create a free account');
      expect(signup.getAttribute('href')).toBe('/signup?next=%2Fmaterials%2Fsilica');
      const use = page.querySelector('#use')!.closest('section')!;
      expect(
        [...use.querySelectorAll('.guide-links a')].map((a) => [a.getAttribute('href'), a.textContent?.trim()])
      ).toEqual([
        ['/guides/glazing-basics', 'Glazing from first principles'],
        ['/guides/making-a-glaze', 'How to make a glaze']
      ]);
    });
  });

  it('writes its data for search engines in its own language where translated: a web page and its trail', async () => {
    await render('Silica', 'de', ['en', 'de']);
    const german = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(german['@graph'][0]).toMatchObject({
      inLanguage: 'de',
      url: 'https://glazecalcapp.com/de/materials/silica'
    });
    expect(german['@graph'][1].itemListElement[0].item).toBe('https://glazecalcapp.com/de/');
    await render('Silica', 'de', ['en']);
    const english = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(english['@graph'][0]).toMatchObject({ inLanguage: 'en', url: 'https://glazecalcapp.com/materials/silica' });
  });

  it('writes its data for search engines: a web page and its trail', async () => {
    await render('Ferro Frit 3134');
    const block = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(block['@graph'][0]).toMatchObject({
      '@type': 'WebPage',
      name: 'Ferro Frit 3134: oxide analysis and hazards',
      url: 'https://glazecalcapp.com/materials/ferro-frit-3134',
      inLanguage: 'en'
    });
    expect(block['@graph'][0].description).toContain('SiO₂');
    expect(block['@graph'][1].itemListElement.map((item: { name: string }) => item.name)).toEqual([
      'Glazecalc',
      'Materials',
      'Ferro Frit 3134'
    ]);
  });

  it('uses the full bilingual display name in headings and captions, and the concise localized name in prose', async () => {
    const { page } = await render('Amakusa Pottery Stone (天草陶石)', 'ja', ['en', 'ja']);
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('天草陶石 (Amakusa Pottery Stone)');
    expect(page.querySelector('.guide-table caption')?.textContent?.trim()).toBe(
      'Oxides in 天草陶石 (Amakusa Pottery Stone)'
    );
    const analysisProse = page.querySelector('#analysis')?.closest('section')?.querySelector('p')?.textContent ?? '';
    expect(analysisProse).toContain('analysis of 天草陶石 as');
    expect(analysisProse).not.toContain('(Amakusa Pottery Stone)');
    expect(page.querySelector('#use')?.closest('section')?.textContent).toContain('Add 天草陶石 to a recipe');

    const { page: silicaPage } = await render('Silica', 'ja', ['en', 'ja'], [], { 'materials.name.silica': '珪石' });
    expect(silicaPage.querySelector('h1')?.textContent?.trim()).toBe('珪石 (Silica)');
    expect(silicaPage.querySelector('.guide-table caption')?.textContent?.trim()).toBe('Oxides in 珪石 (Silica)');
    const silicaProse =
      silicaPage.querySelector('#analysis')?.closest('section')?.querySelector('p')?.textContent ?? '';
    expect(silicaProse).toContain('analysis of 珪石 as');
    expect(silicaProse).not.toContain('(Silica)');
    expect(silicaPage.querySelector('#use')?.closest('section')?.textContent).toContain('Add 珪石 to a recipe');
  });

  it('renders physical data sheet, multi-cone fired table, materialClass fact, and Compare side by side link, and hides them when clay scope is untranslated', async () => {
    const clayMat: Material = {
      ...named('EPK Kaolin'),
      traits: { materialClass: 'ball clay' },
      relatedTo: 'Edgar Plastic Kaolin, Silica',
      sheet: {
        cone: '6',
        dryingShrinkage: 5.4,
        waterOfPlasticity: 31,
        mesh: '',
        fired: [
          { cone: '6', celsius: 1222, firingShrinkage: 6.2, totalShrinkage: 11.6, absorption: 3.1 },
          { cone: '10' },
          { celsius: 1100, absorption: 8.5 },
          {}
        ]
      }
    };

    const { page } = await render(clayMat, 'de', ['en', 'de'], [], {
      'materials.alias.epk-kaolin': 'EPK Ton\tEdgar Kaolin'
    });

    // Material class row in About facts + localizedAliases and string relatedTo
    const aboutText = (page.querySelector('[aria-labelledby="about"]')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    expect(aboutText).toContain('Material class');
    expect(aboutText).toContain('Ball clay');
    expect(aboutText).toContain('EPK Ton');
    expect(aboutText).toContain('Edgar Kaolin');
    expect(aboutText).toContain('Edgar Plastic Kaolin');

    // Physical properties panel with top-level sheet facts and multi-cone fired table
    const sheetSection = page.querySelector('[aria-labelledby="physical-sheet"]') as HTMLElement;
    expect(sheetSection).not.toBeNull();
    const sheetText = (sheetSection.textContent ?? '').replace(/\s+/g, ' ').trim();
    expect(sheetText).toContain('Physical properties');
    // Figures in the reader's number format, temperatures in their scale (the region's, not the page's language).
    const temperature = (celsius: number) =>
      formatTemperature(celsius, TestBed.inject(LocaleService).temperature()).replace(/\s+/g, ' ');
    expect(sheetText).toContain(`${upTo(5.4, 2)} %`);
    expect(sheetText).toContain('31 %');
    expect(sheetText).toContain(`cone 6 (${temperature(1222)})`);
    expect(sheetText).toContain(`${upTo(6.2, 2)}%`);
    expect(sheetText).toContain(`${upTo(11.6, 2)}%`);
    expect(sheetText).toContain(`${upTo(3.1, 2)}%`);
    expect(sheetText).toContain('cone 10');
    expect(sheetText).toContain(temperature(1100));
    expect(sheetText).toContain(`${upTo(8.5, 2)}%`);
    expect(sheetText).toContain('—');

    // "Compare side by side" link with ?m=epk-kaolin
    const compareLink = page.querySelector('a[href="/materials/compare?m=epk-kaolin"]');
    expect(compareLink).not.toBeNull();
    expect(compareLink?.textContent?.trim()).toBe('Compare side by side');

    // Fired-only sheet (no top-level sheet fields) renders the fired table without an empty facts list
    const { page: firedOnlyPage } = await render({
      ...named('EPK Kaolin'),
      sheet: { fired: [{ cone: '8', totalShrinkage: 12.0, absorption: 1.8 }] }
    });
    const firedOnlySection = firedOnlyPage.querySelector('[aria-labelledby="physical-sheet"]') as HTMLElement;
    expect(firedOnlySection).not.toBeNull();
    expect(firedOnlySection.querySelector('dl.facts')).toBeNull();
    expect(firedOnlySection.querySelector('table')?.textContent).toContain('cone 8');

    // When language is not in CLAY_SCOPE_LANGUAGES ('zz'), materialClass, physical sheet, and compare link are hidden
    const { page: untranslatedPage } = await render(clayMat, 'zz', ['en']);
    expect(untranslatedPage.querySelector('[aria-labelledby="physical-sheet"]')).toBeNull();
    expect(untranslatedPage.querySelector('a[href*="/materials/compare"]')).toBeNull();
    expect(untranslatedPage.querySelector('[aria-labelledby="about"]')?.textContent).not.toContain('Material class');
  });

  it('displays shelf problem alert and guards toggleShelf when shelf load fails', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter([]),
        { provide: PAGE_LANGUAGE, useValue: 'en' },
        { provide: REFERENCE_LANGUAGE_LIST, useValue: ['en'] },
        { provide: ActivatedRoute, useValue: { data: of({ material: named('Silica') }) } }
      ]
    });
    vi.spyOn(TestBed.inject(AuthService), 'hasSession').mockReturnValue(true);
    const fixture = TestBed.createComponent(MaterialInfoPage);
    await fixture.whenStable();

    // Initial GET /shelf fails -> keys() remains null and shelf.problem() alert renders
    httpMock()
      .expectOne(API + '/shelf')
      .flush({ msg: 'Shelf unavailable' }, { status: 500, statusText: 'Server Error' });
    await settle(fixture);

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Shelf unavailable');

    // Clicking On hand when keys() is null retries shelf.load(); failing again hits current === null guard
    const shelfBtn = page.querySelector('#material-on-shelf') as HTMLButtonElement;
    expect(shelfBtn).not.toBeNull();
    shelfBtn.click();
    await Promise.resolve();
    httpMock()
      .expectOne(API + '/shelf')
      .flush({ msg: 'Still unavailable' }, { status: 500, statusText: 'Server Error' });
    await settle(fixture);
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Still unavailable');
    httpMock().verify();
  });
});

describe('the list of standard materials', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [...testProviders(), provideRouter([])] });
  });

  it('links every material, by kind, and says how many there are', async () => {
    const fixture = TestBed.createComponent(MaterialsPage);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const links = [...page.querySelectorAll<HTMLAnchorElement>('.material-list a')].map((a) => a.getAttribute('href'));
    expect(links).toHaveLength(STANDARD_MATERIALS.length);
    expect(new Set(links)).toEqual(new Set(STANDARD_MATERIALS.map((material) => materialPath(material))));
    expect(page.querySelector('.lead-text')?.textContent).toContain(`The ${STANDARD_MATERIALS.length} materials`);
    expect([...page.querySelectorAll('h2')].map((h) => h.textContent?.trim())).toContain('Frits');
    expect(skippedHeadings(fixture)).toEqual([]);
    // The safety guides, the signed-in page of your own materials and the cone chart.
    const others = [...page.querySelectorAll<HTMLAnchorElement>(':scope > p a')].map((a) => a.getAttribute('href'));
    expect(others).toEqual(['/guides/safe-mixing', '/guides/home-safety', '/material', '/cones']);
  });

  it('has the notice that it is in English only in a language it is not translated into', async () => {
    const notice = async (translated: string[]) => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          ...testProviders(),
          provideRouter([]),
          { provide: PAGE_LANGUAGE, useValue: 'de' },
          { provide: REFERENCE_LANGUAGE_LIST, useValue: translated }
        ]
      });
      const fixture = TestBed.createComponent(MaterialsPage);
      await fixture.whenStable();
      return (fixture.nativeElement as HTMLElement).querySelector('.guide-note') !== null;
    };
    expect(await notice(['en'])).toBe(true);
    expect(await notice(['en', 'de'])).toBe(false);
  });
});

describe('the cone chart', () => {
  beforeEach(() => {
    localStorage.clear();
    // A reader who fires in °C to Orton cones, which Settings can change.
    localStorage.setItem('temperature', 'C');
    localStorage.setItem('cones', 'orton');
    TestBed.configureTestingModule({ providers: [...testProviders(), provideRouter([])] });
    TestBed.inject(Location).replaceState('/cones');
  });

  const render = async () => {
    const fixture = TestBed.createComponent(ConesPage);
    await fixture.whenStable();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  };

  it('renders one unified Master Orton Table (022 to 42) with recent Orton data through 14, a visual break, and empirical/NBS data from 15 to 42', async () => {
    const { fixture, page } = await render();
    const ortonSection = page.querySelector('#orton')!.closest('section')!;
    const masterScroll = [...page.querySelectorAll('#orton ~ .guide-table-scroll')][0]!;
    const heads = [...masterScroll.querySelectorAll('thead th')].map((th) => th.textContent?.trim());
    expect(heads).toEqual([
      'Cone',
      'Slow (15 °C / 27 °F an hour)',
      'Medium (60 °C / 108 °F an hour)',
      'Fast (150 °C / 270 °F an hour)',
      'Typical use'
    ]);

    const publishedRows = [...masterScroll.querySelectorAll('tbody:not(.cone-high-tbody) tr')].map((tr) =>
      [...tr.querySelectorAll('th, td')].map((cell) => cell.textContent?.replace(/\s+/g, ' ').trim())
    );
    expect(publishedRows).toHaveLength(38);
    expect(publishedRows[0]).toEqual([
      '022',
      '–',
      '586 °C / 1087 °F',
      '590 °C / 1094 °F',
      'Overglaze, decals and lusters'
    ]);
    expect(publishedRows.find((r) => r[0] === '6')).toEqual([
      '6',
      '1185 °C / 2165 °F',
      '1222 °C / 2232 °F',
      '1243 °C / 2269 °F',
      'Mid-fire stoneware and porcelain'
    ]);
    expect(publishedRows.find((r) => r[0] === '10')).toEqual([
      '10',
      '1251 °C / 2284 °F',
      '1285 °C / 2345 °F',
      '1305 °C / 2381 °F',
      'High-fire stoneware and porcelain'
    ]);
    expect(publishedRows.at(-1)?.[0]).toBe('14');

    // Visual break row sits directly between Cone 14 and Cone 15 inside the dedicated high-cone tbody.
    const highBreak = masterScroll.querySelector('tbody.cone-high-tbody tr.cone-high-break')!;
    expect(highBreak).not.toBeNull();
    expect(highBreak.textContent).toContain('Cones 15 to 42');
    expect(highBreak.textContent).toContain('stops at cone 14');
    expect(highBreak.textContent).toContain('The Kiln Book, Table A-11');

    const highRows = [...masterScroll.querySelectorAll('tbody.cone-high-tbody tr.cone-high-row')].map((tr) =>
      [...tr.querySelectorAll('th, td')].map((cell) => cell.textContent?.replace(/\s+/g, ' ').trim())
    );
    expect(highRows).toHaveLength(26);
    expect(highRows[0]).toEqual([
      '15',
      '–',
      '1424 °C / 2595 °F (large)',
      '1431 °C / 2608 °F (large)',
      'Wood-fire and high-fire porcelain'
    ]);
    expect(highRows.find((r) => r[0] === '31½')).toEqual([
      '31½',
      '–',
      '–',
      '1699 °C / 3090 °F (PCE)',
      'Refractory testing (firebricks, clays and castables)'
    ]);
    expect(highRows.at(-1)).toEqual([
      '42',
      '–',
      '–',
      '≈ 2015 °C / 3659 °F (PCE, empirical)',
      'Refractory testing (firebricks, clays and castables)'
    ]);

    expect(masterScroll.querySelector('caption')?.textContent).toContain('022 to 42');
    expect(masterScroll.querySelector('caption')?.textContent).toContain('temperatures in °C / °F');
    // Leading-zero boundary row 1 is visually marked, and old "no chart we found" blurb is gone.
    expect(page.querySelector('#cone-1')?.classList.contains('cone-zero-flip')).toBe(true);
    expect(ortonSection.textContent).not.toContain('no chart we found');
    expect(ortonSection.textContent).toContain('Fred Olsen');
    const legacyTable = ortonSection.querySelector('details.cone-legacy-details table')!;
    expect(legacyTable.querySelector('caption')?.textContent).toContain('150 °C an hour (270 °F an hour)');
    expect(legacyTable.querySelectorAll('tbody tr')).toHaveLength(37);
    expect(skippedHeadings(fixture)).toEqual([]);
  });

  it('toggles + Large cones (including PCE) columns, Common vs All cones row scope, °F / °C single-unit views, quick chips, and print', async () => {
    const { fixture, page } = await render();
    const toolbar = page.querySelector('.cone-toolbar')!;
    const buttonNamed = (label: string) =>
      [...toolbar.querySelectorAll('button')].find((b) => b.textContent?.trim() === label)!;

    // Expand + Large cones -> 8 columns (Cone + 3 Self-supporting + 2 Large + PCE 150 + Typical use).
    buttonNamed('+ Large cones').click();
    await fixture.whenStable();
    const masterScroll = [...page.querySelectorAll('#orton ~ .guide-table-scroll')][0]!;
    expect([...masterScroll.querySelectorAll('thead th')].map((th) => th.textContent?.trim())).toEqual([
      'Cone',
      'Self-supporting, 15 °C / 27 °F an hour',
      'Self-supporting, 60 °C / 108 °F an hour',
      'Self-supporting, 150 °C / 270 °F an hour',
      'Large, 60 °C / 108 °F an hour',
      'Large, 150 °C / 270 °F an hour',
      'PCE, 150 °C / 270 °F an hour',
      'Typical use'
    ]);
    const cone10Cells = [...page.querySelector('#cone-10')!.querySelectorAll('th, td')].map((c) =>
      c.textContent?.replace(/\s+/g, ' ').trim()
    );
    expect(cone10Cells).toEqual([
      '10',
      '1251 °C / 2284 °F',
      '1285 °C / 2345 °F',
      '1305 °C / 2381 °F',
      '1282 °C / 2340 °F',
      '1303 °C / 2377 °F',
      '–',
      'High-fire stoneware and porcelain'
    ]);
    const cone15Large = [...page.querySelector('#cone-15')!.querySelectorAll('th, td')].map((c) =>
      c.textContent?.replace(/\s+/g, ' ').trim()
    );
    expect(cone15Large).toEqual([
      '15',
      '–',
      '–',
      '–',
      '1424 °C / 2595 °F',
      '1431 °C / 2608 °F',
      '1430 °C / 2606 °F',
      'Wood-fire and high-fire porcelain'
    ]);
    const cone42Large = [...page.querySelector('#cone-42')!.querySelectorAll('th, td')].map((c) =>
      c.textContent?.replace(/\s+/g, ' ').trim()
    );
    expect(cone42Large).toEqual([
      '42',
      '–',
      '–',
      '–',
      '–',
      '–',
      '≈ 2015 °C / 3659 °F (empirical)',
      'Refractory testing (firebricks, clays and castables)'
    ]);

    // Collapse back to Self-supporting only.
    buttonNamed('Self-supporting').click();
    await fixture.whenStable();
    expect(masterScroll.querySelectorAll('thead th')).toHaveLength(5);

    // Switch to °F only, then °C only, then back to dual °C / °F.
    buttonNamed('°F').click();
    await fixture.whenStable();
    expect(page.querySelector('#cone-6 td.cone-col-benchmark')?.textContent?.trim()).toBe('2232 °F');
    expect(
      [...page.querySelectorAll('#sk ~ .guide-table-scroll thead th')].map((th) => th.textContent?.trim())
    ).toEqual(['Cone', '°F']);

    buttonNamed('°C').click();
    await fixture.whenStable();
    expect(page.querySelector('#cone-6 td.cone-col-benchmark')?.textContent?.trim()).toBe('1222 °C');
    expect(
      [...page.querySelectorAll('#sk ~ .guide-table-scroll thead th')].map((th) => th.textContent?.trim())
    ).toEqual(['Cone', '°C']);

    buttonNamed('°C / °F').click();
    await fixture.whenStable();

    // Common cones filter narrows 64 data rows down to the 10 common studio cones and hides the 15-42 visual break.
    buttonNamed('Common cones').click();
    await fixture.whenStable();
    expect(masterScroll.querySelectorAll('tbody tr[id^="cone-"]')).toHaveLength(COMMON_STUDIO_CONES.length);
    expect(masterScroll.querySelector('.cone-high-break')).toBeNull();

    // Quick-jump cone chip selects Cone 04 and clicking it again clears the filter; switching back to All cones restores 64 data rows.
    const chip04 = [...toolbar.querySelectorAll('.cone-chip')].find(
      (b) => b.textContent?.trim() === '04'
    ) as HTMLButtonElement;
    chip04.click();
    await fixture.whenStable();
    expect(chip04.getAttribute('aria-pressed')).toBe('true');
    expect(page.querySelector('.cone-lookup-result')?.textContent).toContain('Cone 04');
    chip04.click();
    await fixture.whenStable();
    expect(chip04.getAttribute('aria-pressed')).toBe('false');

    chip04.click();
    await fixture.whenStable();
    buttonNamed('All cones').click();
    await fixture.whenStable();
    expect(masterScroll.querySelectorAll('tbody tr[id^="cone-"]')).toHaveLength(64);
    expect(masterScroll.querySelector('.cone-high-break')).not.toBeNull();

    // Print button invokes globalThis.print.
    const printSpy = vi.fn();
    const prevPrint = globalThis.print;
    globalThis.print = printSpy;
    try {
      buttonNamed('Print').click();
      expect(printSpy).toHaveBeenCalledTimes(1);
    } finally {
      globalThis.print = prevPrint;
    }
  });

  it('shows the SK cones with their nominal temperatures and reading guide with witness-pack diagram', async () => {
    const { page } = await render();
    const sk = page.querySelector('#sk')!.closest('section')!;
    const table = [...sk.querySelectorAll('tbody tr')].map((tr) =>
      [...tr.querySelectorAll('th, td')].map((cell) => cell.textContent?.trim())
    );
    expect(table[0]).toEqual(['022', '600', '1112']);
    expect(table).toContainEqual(['7', '1230', '2246']);
    expect(table.at(-1)).toEqual(['20', '1530', '2786']);
    expect(sk.textContent).toContain('JIS R 8101:1999');
    expect(sk.textContent).toContain('do not correspond 1:1');
    expect(sk.querySelector('caption')?.textContent).toContain('nominal melt-down temperatures');

    const reading = page.querySelector('#reading-cones')!.closest('section')!;
    const img = reading.querySelector<HTMLImageElement>('img.cone-pack-img');
    expect(img).not.toBeNull();
    expect(img?.getAttribute('src')).toBe('/images/cone-pack-reading-1200.webp');
    expect(img?.getAttribute('alt')).toContain('guide cone 5');
    expect(img?.getAttribute('alt')).toContain('target cone 6');
    expect(img?.getAttribute('alt')).toContain('guard cone 7');
    const legendLabels = [...reading.querySelectorAll('.cone-pack-legend .cone-pack-label')].map((el) =>
      el.textContent?.trim()
    );
    expect(legendLabels).toEqual(['Guide (5)', 'Target (6)', 'Guard (7)']);
    expect(reading.textContent).toContain('Leading zero (06 vs 6)');
    expect(reading.textContent).toContain('Heating rate & hold');
    expect(reading.textContent).toContain('self-supporting cones sit on the shelf');
  });

  it('gives stable, unique #cone-* and #sk-* row anchors across charts (including half cones and cones 15 to 42)', async () => {
    const { page } = await render();
    expect(page.querySelector('#cone-06 th')?.textContent?.trim()).toBe('06');
    expect(page.querySelector('#cone-6 th')?.textContent?.trim()).toBe('6');
    expect(page.querySelector('#cone-5-5 th')?.textContent?.trim()).toBe('5½');
    expect(page.querySelector('#cone-15 th')?.textContent?.trim()).toBe('15');
    expect(page.querySelector('#cone-31-5 th')?.textContent?.trim()).toBe('31½');
    expect(page.querySelector('#cone-42 th')?.textContent?.trim()).toBe('42');
    expect(page.querySelector('#sk-10 th')?.textContent?.trim()).toBe('10');
    expect(page.querySelectorAll('#cone-6')).toHaveLength(1);
  });

  it('resolves Orton shorthands (^6, o5, 5½, 42), SK cones (SK 8, 6a), high temperatures, typical-use text filters, and witness packs', async () => {
    expect(witnessPackFor('022')).toEqual({ guide: '–', target: '022', guard: '021' });
    expect(witnessPackFor('05.5')).toEqual({ guide: '06', target: '05½', guard: '05' });
    expect(witnessPackFor('01')).toEqual({ guide: '02', target: '01', guard: '1' });
    expect(witnessPackFor('5.5')).toEqual({ guide: '5', target: '5½', guard: '6' });
    expect(witnessPackFor('15')).toEqual({ guide: '14', target: '15', guard: '16' });
    expect(witnessPackFor('31.5')).toEqual({ guide: '31', target: '31½', guard: '32' });
    expect(witnessPackFor('42')).toEqual({ guide: '41', target: '42', guard: '–' });

    expect(resolveConeLookup('   ', false)).toBeNull();
    expect(resolveConeLookup('cone 5½', false)).toMatchObject({ kind: 'cone', cone: '5.5', slug: '5-5', band: 'mid' });
    expect(resolveConeLookup('^6', false)).toMatchObject({
      kind: 'cone',
      cone: '6',
      witness: { guide: '5', target: '6', guard: '7' }
    });
    expect(resolveConeLookup('o5', false)).toMatchObject({ kind: 'cone', cone: '05', slug: '05' });
    expect(resolveConeLookup('C04', false)).toMatchObject({ kind: 'cone', cone: '04', slug: '04' });
    expect(resolveConeLookup('15', false)).toMatchObject({
      kind: 'cone',
      cone: '15',
      isHighEmpirical: true,
      large60: 1424,
      large150: 1431,
      pce150: 1430
    });
    expect(resolveConeLookup('PCE 42', false)).toMatchObject({
      kind: 'cone',
      cone: '42',
      isHighEmpirical: true,
      approximate: true,
      pce150: 2015
    });
    expect(resolveConeLookup('SK 8', false)).toMatchObject({ kind: 'sk', cone: '8', celsius: 1250 });
    expect(resolveConeLookup('6a', false)).toMatchObject({ kind: 'sk', cone: '6a', celsius: 1200 });
    expect(resolveConeLookup('SK 99', false)).toEqual({ kind: 'empty', query: 'SK 99' });
    expect(resolveConeLookup('2,232 F', false)).toMatchObject({ kind: 'temperature', matches: [{ cone: '6' }] });
    expect(resolveConeLookup('1945', true)).toMatchObject({ kind: 'temperature', matches: [{ cone: '04' }] });
    expect(resolveConeLookup('2015 C', false)).toMatchObject({
      kind: 'temperature',
      matches: [{ cone: '42', approximate: true }]
    });
    expect(resolveConeLookup('200 C', false)).toEqual({ kind: 'empty', query: '200 C' });
    expect(resolveConeLookup('not-a-cone', false)).toEqual({ kind: 'empty', query: 'not-a-cone' });

    const { fixture, page } = await render();
    const input = page.querySelector<HTMLInputElement>('#cone-lookup-input')!;
    const masterScroll = [...page.querySelectorAll('#orton ~ .guide-table-scroll')][0]!;

    input.value = '6';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const box = page.querySelector('.cone-lookup-result')!;
    expect(box.textContent).toContain('Cone 6 (Mid fire');
    expect(box.textContent).toContain('1185 °C / 2165 °F');
    expect(box.textContent).toContain('1222 °C / 2232 °F');
    expect(box.textContent).toContain('Witness pack: guide 5 · target 6 · guard 7');
    expect(box.querySelector('a[href="/cones#cone-6"]')).not.toBeNull();
    // Both 06 and 6 are shown side-by-side in the filtered table so leading-zero confusion is immediately visible.
    expect([...masterScroll.querySelectorAll('tbody tr[id^="cone-"] th')].map((th) => th.textContent?.trim())).toEqual([
      '06',
      '6'
    ]);

    // High empirical cone lookup shows large/PCE figures and witness pack.
    input.value = '42';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(page.querySelector('.cone-lookup-result')!.textContent).toContain('≈ 2015 °C / 3659 °F');
    expect(page.querySelector('.cone-lookup-result')!.textContent).toContain('empirical / NBS');

    // Clear button resets the search query and restores all 64 Orton data rows.
    page.querySelector<HTMLButtonElement>('.cone-clear-btn')!.click();
    await fixture.whenStable();
    expect(masterScroll.querySelectorAll('tbody tr[id^="cone-"]')).toHaveLength(64);

    // SK cone lookup filters the SK table and shows JIS nominal temperature + cross-system warning.
    input.value = 'SK 8';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(page.querySelector('.cone-lookup-result')!.textContent).toContain('SK 8 (JIS R 8101:1999 nominal)');
    expect(page.querySelectorAll('#sk ~ .guide-table-scroll tbody tr')).toHaveLength(1);

    // Temperature lookup narrows both Orton and SK rows around the requested temperature.
    input.value = '1220';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(page.querySelector('.cone-lookup-result')!.textContent).toContain('Cone 6');
    expect(masterScroll.querySelectorAll('tbody tr[id^="cone-"]').length).toBeLessThan(10);

    // Typical-use keyword filter ("bisque") filters rows in place and reports match count.
    input.value = 'bisque';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(masterScroll.querySelectorAll('tbody tr[id^="cone-"]')).toHaveLength(3);
    expect(page.querySelector('.cone-lookup-result')!.textContent).toContain('3 matches');

    input.value = 'xyz';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(page.querySelector('.cone-lookup-result')!.textContent).toContain('No Orton cone');
  });

  it('offers firing-band cards and lookup CTAs with zero-popup trial entry into the recipe calculator', async () => {
    const auth = TestBed.inject(AuthService);
    const startTrial = vi.spyOn(auth, 'startTrial').mockResolvedValue();
    vi.spyOn(auth, 'whenChecked').mockResolvedValue();
    vi.spyOn(auth, 'hasSession').mockReturnValue(false);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);

    const { fixture, page } = await render();
    const section = page.querySelector('#firing-bands')!.closest('section')!;
    const cta = section.querySelector<HTMLAnchorElement>('a[href^="/recipe?firing=mid&cone=6"]')!;
    expect(cta).not.toBeNull();
    expect(section.querySelector('a[href="/famous-glazes/iznik"]')).not.toBeNull();
    expect(section.querySelector('a[href="/materials/ferro-frit-3134"]')).not.toBeNull();
    expect(section.querySelector('a[href="/famous-glazes/oribe"]')).not.toBeNull();
    expect(section.textContent).toContain('SiO₂ 2.5–4');

    // Ctrl-click leaves native link navigation untouched.
    cta.dispatchEvent(new MouseEvent('click', { button: 0, ctrlKey: true, bubbles: true }));
    expect(startTrial).not.toHaveBeenCalled();

    cta.click();
    await settle();
    expect(startTrial).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith('/recipe');
    const pending = TestBed.inject(PendingRecipeService).take();
    expect(pending).toMatchObject({ firing: 'mid', firedAt: { scale: 'orton', low: '6' } });

    // SK lookup CTA hands off scale: 'sk' even if startTrial rejects, and Orton/temperature lookup CTAs hand off scale: 'orton'.
    startTrial.mockRejectedValueOnce(new Error('offline'));
    const input = page.querySelector<HTMLInputElement>('#cone-lookup-input')!;
    input.value = 'SK 8';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const skCta = page.querySelector<HTMLAnchorElement>('.cone-lookup-result a.btn-primary')!;
    skCta.click();
    await settle();
    expect(TestBed.inject(PendingRecipeService).take()).toMatchObject({
      title: 'Cone SK 8 glaze',
      firing: 'mid',
      firedAt: { scale: 'sk', low: '8' }
    });

    vi.spyOn(auth, 'hasSession').mockReturnValue(true);
    input.value = '04';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    page.querySelector<HTMLAnchorElement>('.cone-lookup-result a.btn-primary')!.click();
    await settle();
    expect(TestBed.inject(PendingRecipeService).take()).toMatchObject({
      firing: 'low',
      firedAt: { scale: 'orton', low: '04' }
    });

    input.value = '1285';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    page.querySelectorAll<HTMLAnchorElement>('.cone-lookup-list a')[1]!.click();
    await settle();
    expect(TestBed.inject(PendingRecipeService).take()).toMatchObject({
      firing: 'high',
      firedAt: { scale: 'orton', low: '10' }
    });
  });

  it('puts the reader’s cones first and Fahrenheit first for a reader who uses it, with calculator cards below the charts', async () => {
    const order = async () => [...(await render()).page.querySelectorAll('section h2')].map((h) => h.id);
    expect(await order()).toEqual(['orton', 'sk', 'reading-cones', 'firing-bands']);
    TestBed.resetTestingModule();
    localStorage.setItem('cones', 'sk');
    localStorage.setItem('temperature', 'F');
    TestBed.configureTestingModule({ providers: [...testProviders(), provideRouter([])] });
    const { page } = await render();
    expect([...page.querySelectorAll('section h2')].map((h) => h.id)).toEqual([
      'sk',
      'orton',
      'reading-cones',
      'firing-bands'
    ]);
    const head = [...page.querySelectorAll('#sk ~ .guide-table-scroll thead th')].map((th) => th.textContent?.trim());
    expect(head).toEqual(['Cone', '°F', '°C']);
    expect(page.querySelectorAll('#orton ~ .guide-table-scroll')[0]?.querySelector('caption')?.textContent).toContain(
      'temperatures in °F / °C'
    );
  });

  it('links section and cone anchors to the cones page address (not /) and moves focus in place', async () => {
    const { fixture, page } = await render();
    const jumpLinks = [...page.querySelectorAll<HTMLAnchorElement>('.cone-jump-links a')];
    expect(jumpLinks.map((a) => a.getAttribute('href'))).toEqual(['/cones#orton', '/cones#sk']);

    // Ctrl-click leaves opening in a new tab to the browser.
    let leftToBrowser = false;
    jumpLinks[1]!.addEventListener('click', (event) => {
      leftToBrowser = !event.defaultPrevented;
      event.preventDefault();
    });
    jumpLinks[1]!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true }));
    expect(leftToBrowser).toBe(true);

    // Plain click stays on /cones, updates the hash, and focuses the heading.
    jumpLinks[1]!.click();
    expect(document.activeElement).toBe(page.querySelector('#sk'));
    expect(TestBed.inject(Location).path(true)).toBe('/cones#sk');

    jumpLinks[0]!.click();
    expect(document.activeElement).toBe(page.querySelector('#orton'));
    expect(TestBed.inject(Location).path(true)).toBe('/cones#orton');

    // Lookup jump links (Orton, SK, and temperature match) also resolve under /cones and focus the row.
    const input = page.querySelector<HTMLInputElement>('#cone-lookup-input')!;
    input.value = '6';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const coneJump = page.querySelector<HTMLAnchorElement>('.cone-lookup-actions a.btn-light')!;
    expect(coneJump.getAttribute('href')).toBe('/cones#cone-6');
    coneJump.click();
    expect(document.activeElement).toBe(page.querySelector('#cone-6'));
    expect(TestBed.inject(Location).path(true)).toBe('/cones#cone-6');

    input.value = 'SK 8';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const skJump = page.querySelector<HTMLAnchorElement>('.cone-lookup-actions a.btn-light')!;
    expect(skJump.getAttribute('href')).toBe('/cones#sk-8');
    skJump.click();
    expect(document.activeElement).toBe(page.querySelector('#sk-8'));
    expect(TestBed.inject(Location).path(true)).toBe('/cones#sk-8');

    input.value = '1220';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const tempJump = page.querySelector<HTMLAnchorElement>('.cone-lookup-list a')!;
    expect(tempJump.getAttribute('href')).toBe('/cones#cone-6');
    tempJump.click();
    expect(document.activeElement).toBe(page.querySelector('#cone-6'));
    expect(TestBed.inject(Location).path(true)).toBe('/cones#cone-6');

    // Under a localized base href (/de/), the anchors keep the language prefix too.
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter([]),
        { provide: APP_BASE_HREF, useValue: '/de/' },
        { provide: PAGE_LANGUAGE, useValue: 'de' }
      ]
    });
    TestBed.inject(Location).replaceState('/cones');
    const localized = await render();
    const deLinks = [...localized.page.querySelectorAll<HTMLAnchorElement>('.cone-jump-links a')];
    expect(deLinks.map((a) => a.getAttribute('href'))).toEqual(['/de/cones#orton', '/de/cones#sk']);
    deLinks[1]!.click();
    expect(document.activeElement).toBe(localized.page.querySelector('#sk'));
    expect(TestBed.inject(PlatformLocation).pathname + TestBed.inject(PlatformLocation).hash).toBe('/de/cones#sk');
  });

  describe('in German', () => {
    const notes = [SK.note, ORTON.chart.note, ORTON.published.note];
    afterEach(() => {
      useCodedMessages(null);
      TestBed.inject(TranslocoService).setActiveLang('en');
    });

    const german = async (translated: string[], translations: Record<string, string>) => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          ...testProviders(),
          provideRouter([]),
          { provide: PAGE_LANGUAGE, useValue: 'de' },
          { provide: REFERENCE_LANGUAGE_LIST, useValue: translated }
        ]
      });
      const transloco = TestBed.inject(TranslocoService);
      transloco.setTranslation(
        Object.fromEntries(Object.entries(translations).map(([text, de]) => ['cones.' + textKey(text), de])),
        'de'
      );
      transloco.setActiveLang('de');
      useCodedMessages(transloco);
      const fixture = TestBed.createComponent(ConesPage);
      await fixture.whenStable();
      return fixture.nativeElement as HTMLElement;
    };

    it('shows the charts’ notes translated, each only for exactly the English it was made from', async () => {
      const page = await german(['en', 'de'], {
        [notes[0]!]: 'Setzen Sie einen Kontrollkegel.',
        [notes[1]!]: 'Der ältere Orton-Chart; Kontrollkegel setzen.'
      });
      const text = page.textContent;
      expect(text).toContain('Setzen Sie einen Kontrollkegel.');
      expect(text).toContain('Der ältere Orton-Chart; Kontrollkegel setzen.');
      expect(text).not.toContain('not translated yet');
      // The third has no translation: its English stands, and is marked as English.
      const english = [...page.querySelectorAll('[lang="en"]')].map((el) => el.textContent?.trim());
      expect(english).toEqual([ORTON.published.note]);
      // Named at its own address, in German, for search engines.
      const block = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
      expect(block['@graph'][0]).toMatchObject({ inLanguage: 'de', url: 'https://glazecalcapp.com/de/cones' });
      expect(block['@graph'][1].itemListElement[0].item).toBe('https://glazecalcapp.com/de/');
    });

    it('shows the English with the notice where the page is not among the translated languages', async () => {
      const page = await german(['en'], { [notes[0]!]: 'Setzen Sie einen Kontrollkegel.' });
      expect(page.textContent).toContain('This page is not translated yet, so it is shown in English.');
      expect(page.textContent).toContain(SK.note);
      expect(page.textContent).not.toContain('Setzen Sie');
      expect(page.querySelector('[lang="en"]')).toBeNull();
    });
  });

  it('links the firing guide, localizes band-card famous glaze names, and writes Dataset data for search engines', async () => {
    const { page } = await render();
    expect(page.querySelector<HTMLAnchorElement>('p a[href^="/guides/firing"]')).not.toBeNull();
    const block = JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(block['@graph'][0]).toMatchObject({
      name: 'Cone chart: Orton and SK cone temperatures',
      url: 'https://glazecalcapp.com/cones',
      mainEntity: { '@type': 'Dataset', url: 'https://glazecalcapp.com/cones' }
    });

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter([]),
        { provide: PAGE_LANGUAGE, useValue: 'de' },
        { provide: REFERENCE_LANGUAGE_LIST, useValue: ['en', 'de'] }
      ]
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation({ 'cones.famous.seger-porcelain': 'Seger-Porzellanglasur' }, 'de', { merge: true });
    transloco.setActiveLang('de');
    const dePage = (await render()).page;
    expect(dePage.querySelector('a[href="/famous-glazes/seger-porcelain"]')?.textContent).toBe('Seger-Porzellanglasur');
    transloco.setActiveLang('en');
  });

  it('leads with localized material names, filters /materials client-side, and deduplicates per-material i18n loads', async () => {
    expect(localizedMaterialLabel(named('Silica'), 'en', 'Quarzmehl')).toBe('Silica');
    expect(localizedMaterialLabel(named('Silica'), 'de', 'Quarzmehl')).toBe('Quarzmehl (Silica)');
    expect(localizedMaterialLabel(named('Ferro Frit 3134'), 'de', undefined)).toBe('Ferro Frit 3134');
    expect(localizedMaterialLabel(named('Amakusa Pottery Stone (天草陶石)'), 'ja', undefined)).toBe(
      '天草陶石 (Amakusa Pottery Stone)'
    );
    expect(localizedMaterialLabel({ name: 'Rice Hull Ash (Tro trấu)' }, 'vi', undefined)).toBe(
      'Tro trấu (Rice Hull Ash)'
    );
    expect(localizedMaterialLabel({ name: 'Orthoclase (theoretical)' }, 'de', 'Kalifeldspat (theoretisch)')).toBe(
      'Kalifeldspat — theoretisch (Orthoclase)'
    );

    // Filter input on MaterialsPage narrows displayed links and shows nothingMatches when empty.
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [...testProviders(), provideRouter([])]
    });
    const listFixture = TestBed.createComponent(MaterialsPage);
    await listFixture.whenStable();
    const filterInput = listFixture.nativeElement.querySelector('#materials-search') as HTMLInputElement;
    expect(filterInput).not.toBeNull();
    filterInput.value = 'wollastonite';
    filterInput.dispatchEvent(new Event('input'));
    await settle(listFixture);
    expect(listFixture.nativeElement.textContent).toContain('Wollastonite');

    filterInput.value = 'zzzz-no-match-material';
    filterInput.dispatchEvent(new Event('input'));
    await settle(listFixture);
    expect(listFixture.nativeElement.textContent).toContain('Nothing matches');

    // Deduplicated per-material i18n fetch between materialWords and materialTitleParams in non-English browser mode.
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter([]),
        { provide: PAGE_LANGUAGE, useValue: 'de' },
        { provide: REFERENCE_LANGUAGE_LIST, useValue: ['en', 'de'] }
      ]
    });
    TestBed.inject(TranslocoService).setActiveLang('de');
    const route = { paramMap: convertToParamMap({ slug: 'silica' }) } as unknown as ActivatedRouteSnapshot;
    const [wordsPromise, paramsPromise, descKeyPromise] = TestBed.runInInjectionContext(() => [
      materialWords(route, {} as never) as Promise<boolean>,
      materialTitleParams(route, {} as never) as Promise<{ name: string }>,
      materialDescriptionKey(route, {} as never) as Promise<string>
    ]);
    httpMock().expectOne('/i18n/materials/de/silica.json').flush({ 'name.silica': 'Quarzmehl' });
    const [, params, descKey] = await Promise.all([wordsPromise, paramsPromise, descKeyPromise]);
    expect(params).toEqual({ name: 'Quarzmehl (Silica)' });
    expect(descKey).toBe('meta.materialInfoLong');
    TestBed.inject(TranslocoService).setActiveLang('en');

    // MaterialDescriptionSummaryResolver, materialListWords, offline fallback, and localizedMaterialLabel paren handling.
    expect(localizedMaterialLabel({ name: 'Colemanite (theoretical)' }, 'de', 'Colemanit (theoretisch)')).toBe(
      'Colemanit — theoretisch (Colemanite)'
    );
    expect(localizedMaterialLabel({ name: 'Colemanite (theoretical)' }, 'it', 'Colemanite (teorica)')).toBe(
      'Colemanite (teorica)'
    );

    const { materialDescriptionSummaryResolver, materialListWords } = await import('./material-route');
    const summary = await TestBed.runInInjectionContext(() => materialDescriptionSummaryResolver(route, {} as never));
    expect(summary).toContain('SiO₂');

    TestBed.inject(TranslocoService).setActiveLang('de');
    const listPromise = TestBed.runInInjectionContext(() => materialListWords(route, {} as never) as Promise<boolean>);
    // Primary names file offline (status 0) falls back to cached /i18n/materials/de.json.
    httpMock().expectOne('/i18n/materials/names/de.json').flush(null, { status: 0, statusText: 'Offline' });
    await Promise.resolve();
    httpMock().expectOne('/i18n/materials/de.json').flush({ 'name.talc': 'Talkum' });
    expect(await listPromise).toBe(true);
    expect(TestBed.inject(TranslocoService).getTranslation('de')['materials.name.talc']).toBe('Talkum');
    TestBed.inject(TranslocoService).setActiveLang('en');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter([]),
        { provide: PAGE_LANGUAGE, useValue: 'de' },
        { provide: REFERENCE_LANGUAGE_LIST, useValue: ['en', 'de'] },
        { provide: ActivatedRoute, useValue: { data: of({ material: named('Silica') }) } }
      ]
    });
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(
      { 'materials.famous.silica': JSON.stringify([{ slug: 'shino', name: 'Shino-Glasur' }]) },
      'de'
    );
    transloco.setActiveLang('de');
    vi.spyOn(TestBed.inject(AuthService), 'hasSession').mockReturnValue(true);
    const infoFixture = TestBed.createComponent(MaterialInfoPage);
    await infoFixture.whenStable();
    httpMock()
      .expectOne(API + '/shelf')
      .flush({ shelf: ['name:Silica'] });
    await settle(infoFixture);
    expect(infoFixture.nativeElement.textContent).toContain('Shino-Glasur');

    const shelfBtn = [...infoFixture.nativeElement.querySelectorAll('button')].find((b: HTMLButtonElement) =>
      b.textContent?.includes('On hand')
    ) as HTMLButtonElement;
    expect(shelfBtn).not.toBeUndefined();
    // Already on shelf on initial render -> aria-pressed="true", and clicking removes it instead of silently clobbering.
    expect(shelfBtn.getAttribute('aria-pressed')).toBe('true');
    shelfBtn.click();
    httpMock()
      .expectOne({ method: 'PUT', url: API + '/shelf' })
      .flush({ shelf: [] });
    await settle(infoFixture);
    expect(shelfBtn.getAttribute('aria-pressed')).toBe('false');
    transloco.setActiveLang('en');
  });
});
