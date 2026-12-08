import { APP_BASE_HREF } from '@angular/common';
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
import { filter, of } from 'rxjs';
import fixtureFile from '../../../../data/famous-glazes/fixtures/fixture-celadon.json';
import iznikFile from '../../../../data/famous-glazes/iznik.json';
import oribeFile from '../../../../data/famous-glazes/oribe.json';
import { FIRST_RENDER } from '../../core/first-render';
import { Additive } from '../../core/models';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { signedInGuard } from '../../core/signed-in.guard';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { cleanFamousDescription, cleanFamousTitle } from '../../i18n/titles';
import { saveRegion } from '../../shared/library-info';
import { API, httpMock, settle, skippedHeadings, testProviders } from '../../testing/test-providers';
import { STANDARD_MATERIALS } from '../materials/standard-materials';
import { FamousGlazePage } from './famous-glaze-page';
import {
  FamousGlaze,
  FamousGlazes,
  celsiusText,
  famousGlazeUrl,
  famousGlazesUrl,
  localVersion,
  nativeRecipe,
  nativeUnity,
  proseIn,
  versionMaterials
} from './famous-glaze';
import { FamousGlazesPage } from './famous-glazes-page';
import {
  anyFamousGlaze,
  famousGlazeList,
  famousGlazeOf,
  famousGlazeTitleParams,
  knownFamousGlaze
} from './famous-route';

// Famous glazes' pages, from the tests' fixture glaze (data/famous-glazes/fixtures) and İznik, each as
// scripts/famous-glazes.mjs writes it: every material its full record, and some of its versions as
// lib/famous-versions.js worked them out on 2026-11-13 (the server's tests check the ones the build ships).

const standard = (name: string) => STANDARD_MATERIALS.find((material) => material.name === name)!;
const additive = (name: string, oxide: string): Additive => ({ name, fields: [{ name: oxide, amount: '100' }] });

const fixture = {
  ...fixtureFile,
  lead: false,
  analysis: null,
  leadFree: null,
  recipe: {
    ...fixtureFile.recipe,
    lines: fixtureFile.recipe.lines.map((line) => ({ record: standard(line.material), amount: line.amount })),
    additives: [{ record: additive('Red iron oxide', 'Fe2O3'), amount: 1.5 }]
  },
  versions: {
    US: {
      lines: [
        ['Silica', 32.3],
        ['Whiting', 20.9],
        ['G-200 2R Feldspar', 25.1],
        ['Glomax LL Calcined Kaolin', 21.7]
      ],
      verdict: 'close'
    }
  }
} as unknown as FamousGlaze;

const iznik = {
  ...iznikFile,
  lead: true,
  recipe: null,
  leadFree: {
    ...iznikFile.leadFree,
    additives: [{ record: additive('Tin oxide', 'SnO2'), amount: 6 }],
    prefer: iznikFile.leadFree.prefer.map(standard)
  },
  versions: {
    '': {
      lines: [
        ['Ferro Frit 3110', 44.9],
        ['Ferro Frit 3124', 55.1]
      ],
      verdict: 'poor'
    },
    UK: {
      lines: [
        ['Ferro Frit 3110', 51.4],
        ['Fusion Frit F-12', 31],
        ['Calcined Alumina', 5],
        ['Standard Alkaline Frit (Potterycrafts P2961)', 12.7]
      ],
      verdict: 'close'
    }
  }
} as unknown as FamousGlaze;

const oribeWith = (lines: { material: string; amount: number }[]) =>
  ({
    ...oribeFile,
    lead: false,
    analysis: null,
    leadFree: null,
    recipe: {
      ...oribeFile.recipe,
      lines: lines.map((line) => ({ record: standard(line.material), amount: line.amount })),
      additives: [{ record: additive('Copper oxide', 'CuO'), amount: 5 }]
    },
    versions: {
      US: {
        lines: [
          ['Dolomite', 7.6],
          ['Flint', 15.6],
          ['G-200 EU Feldspar', 22],
          ['Nepheline Syenite A270', 22],
          ['Wollastonite (NYAD 400)', 18.6],
          ['New Zealand Halloysite (Imerys, Matauri Bay)', 14.3]
        ],
        verdict: 'close'
      }
    }
  }) as unknown as FamousGlaze;

/** A table's rows as their cells' text: [['Silica', '32.3'], ['+ Red iron oxide', '1.5']]. */
const rowsOf = (page: HTMLElement, selector: string): string[][] =>
  [...page.querySelectorAll(`${selector} tr`)].map((row) => [...row.children].map((cell) => cell.textContent!.trim()));

describe('a famous glaze worked out', () => {
  it("has Oribe's unity formula match the Mie report's stated one without the talc, and add magnesia with it", () => {
    const lines = oribeFile.recipe.lines;
    const near = (value: number | undefined, wanted: number, within: number) =>
      expect(Math.abs((value ?? 0) - wanted)).toBeLessThan(within);
    const without = nativeUnity(oribeWith(lines.filter((line) => line.material !== 'Talc')))!;
    near((without['K2O'] ?? 0) + (without['Na2O'] ?? 0), 0.3, 0.02);
    near(without['CaO'], 0.7, 0.02);
    near(without['Al2O3'], 0.5, 0.02);
    near(without['SiO2'], 3.5, 0.15);
    const withTalc = nativeUnity(oribeWith(lines))!;
    near(withTalc['MgO'], 0.13, 0.02);
    near(withTalc['CaO'], 0.62, 0.02);
    near(withTalc['SiO2'], 3.15, 0.05);
  });

  it('has its native unity formula, and the version the build made from the materials sold in a region', () => {
    const unity = nativeUnity(fixture)!;
    expect(unity['CaO']! + unity['K2O']! + unity['Na2O']!).toBeGreaterThan(0.9);
    const version = localVersion(fixture, 'US')!;
    expect(version.materials).toEqual([
      { name: 'Silica', amount: 32.3 },
      { name: 'Whiting', amount: 20.9 },
      { name: 'G-200 2R Feldspar', amount: 25.1 },
      { name: 'Glomax LL Calcined Kaolin', amount: 21.7 }
    ]);
    expect(version.additives.map((a) => [a.name, a.amount, a.unit])).toEqual([['Red iron oxide', '1.5', 'percent']]);
    expect(version.verdict).toBe('close');
    // None for a region the build made none for, with none chosen (the glaze has no lead-free version of its
    // own), or in a file without versions.
    expect(localVersion(fixture, 'EU')).toBeNull();
    expect(localVersion(fixture, '')).toBeNull();
    expect(localVersion({ ...fixture, versions: undefined }, 'US')).toBeNull();
  });

  it('opens the native recipe as a new recipe, but never a lead glaze', () => {
    const recipe = nativeRecipe(fixture, 'Fixture celadon')!;
    expect(recipe.materials.map((m) => [m.name, m.amount])).toEqual([
      ['Custer Spar', '25'],
      ['Silica', '30'],
      ['Whiting', '20'],
      ['EPK Kaolin', '25']
    ]);
    expect(recipe.additives?.[0]?.unit).toBe('percent');
    expect(nativeRecipe(iznik, 'İznik')).toBeNull();
  });

  it("gives a lead glaze's versions its lead-free colorants, and with no region chosen its proposal's own materials", () => {
    const proposal = localVersion(iznik, '')!;
    expect(proposal.materials.map((m) => m.name)).toEqual(['Ferro Frit 3110', 'Ferro Frit 3124']);
    expect(proposal.materials.every((m) => iznikFile.leadFree.prefer.includes(m.name))).toBe(true);
    expect(proposal.additives.map((a) => [a.name, a.amount])).toEqual([['Tin oxide', '6']]);
    expect(proposal.verdict).toBe('poor');
    expect(localVersion(iznik, 'UK')!.additives.map((a) => a.name)).toEqual(['Tin oxide']);
    // No recipe, so no native unity formula: the page shows its analysis.
    expect(nativeUnity(iznik)).toBeNull();
  });

  it("makes a version's lines a recipe's materials, each its own record, and none with a record missing", () => {
    const version = localVersion(iznik, 'UK')!;
    const materials = versionMaterials(version, STANDARD_MATERIALS)!;
    expect(materials.map((m) => [m.name, m.amount])).toEqual([
      ['Ferro Frit 3110', '51.4'],
      ['Fusion Frit F-12', '31'],
      ['Calcined Alumina', '5'],
      ['Standard Alkaline Frit (Potterycrafts P2961)', '12.7']
    ]);
    // The whole record, a copy: the recipe page may change it, the standard materials stay as they are.
    expect(materials[0]).toEqual({ ...standard('Ferro Frit 3110'), amount: '51.4' });
    expect(materials[0]!.fields).not.toBe(standard('Ferro Frit 3110').fields);
    // The proposal's from the glaze's own records.
    expect(versionMaterials(localVersion(iznik, '')!, iznik.leadFree!.prefer)!.map((m) => m.amount)).toEqual([
      '44.9',
      '55.1'
    ]);
    // Fusion Frit F-12 is not among the proposal's materials.
    expect(versionMaterials(version, iznik.leadFree!.prefer)).toBeNull();
  });

  it('writes a trace of a material or a colorant plainly, as the recipe page reads amounts', () => {
    // String(0.0000001) is "1e-7", which the recipe page takes for not a number.
    const trace = 0.0000001;
    const glaze = {
      ...fixture,
      recipe: {
        ...fixture.recipe!,
        lines: fixture.recipe!.lines.map((line, i) => (i === 0 ? { ...line, amount: trace } : line)),
        additives: fixture.recipe!.additives.map((line) => ({ ...line, amount: trace }))
      },
      versions: {
        US: {
          lines: [
            ['Silica', 99.9999999],
            ['Whiting', trace]
          ],
          verdict: 'close'
        }
      }
    } as unknown as FamousGlaze;
    const recipe = nativeRecipe(glaze, 'Trace')!;
    expect([recipe.materials[0]!.amount, recipe.additives![0]!.amount]).toEqual(['0.0000001', '0.0000001']);
    const version = localVersion(glaze, 'US')!;
    expect(version.additives[0]!.amount).toBe('0.0000001');
    expect(versionMaterials(version, STANDARD_MATERIALS)!.map((m) => m.amount)).toEqual(['99.9999999', '0.0000001']);
  });

  it("gives a glaze's words in the page's language, or the English marked", () => {
    expect(proseIn(fixture.origin, 'de')).toEqual({ text: 'Die Tests (nie auf der Website)', english: false });
    expect(proseIn(fixture.origin, 'fr').english).toBe(true);
    expect(proseIn(fixture.origin, 'en').english).toBe(false);
  });

  it('writes the firing temperature as a range or one figure, and nothing where no source gives one', () => {
    expect(celsiusText([950, 1050])).toBe('950–1050 °C');
    expect(celsiusText(1280)).toBe('1280 °C');
    expect(celsiusText(undefined)).toBe('');
  });
});

describe("a famous glaze's route", () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: testProviders() }));

  it('matches a published glaze only, from the built file', async () => {
    const matched = TestBed.runInInjectionContext(() =>
      knownFamousGlaze({} as never, [{ path: 'famous-glazes' }, { path: 'fixture-celadon' }] as never, {} as never)
    ) as Promise<boolean>;
    await settle();
    httpMock().expectNone(famousGlazesUrl('en'));
    httpMock().expectOne(famousGlazeUrl('en', 'fixture-celadon')).flush(fixture);
    expect(await matched).toBe(true);
    const service = TestBed.inject(FamousGlazes);
    const missing = service.bySlug('shino');
    await settle();
    httpMock().expectOne(famousGlazeUrl('en', 'shino')).flush(null, { status: 404, statusText: 'Not Found' });
    expect(await missing).toBeUndefined();
    const route = { paramMap: convertToParamMap({ slug: 'fixture-celadon' }) } as unknown as ActivatedRouteSnapshot;
    const glaze = await TestBed.runInInjectionContext(() => famousGlazeOf(route, {} as never) as Promise<FamousGlaze>);
    expect(glaze.slug).toBe('fixture-celadon');
  });

  it("opens the index once a glaze is published, with the glazes listed, and titles a glaze's page with its names", async () => {
    const opens = TestBed.runInInjectionContext(() =>
      anyFamousGlaze({} as never, [] as never, {} as never)
    ) as Promise<boolean>;
    await settle();
    httpMock().expectOne(famousGlazesUrl('en')).flush([fixture, iznik]);
    expect(await opens).toBe(true);
    const listed = await TestBed.runInInjectionContext(
      () => famousGlazeList({} as never, {} as never) as Promise<FamousGlaze[]>
    );
    expect(listed.map((glaze) => glaze.slug)).toEqual(['fixture-celadon', 'iznik']);
    const titleOf = (slug: string) =>
      TestBed.runInInjectionContext(
        () =>
          famousGlazeTitleParams(
            { paramMap: convertToParamMap({ slug }) } as unknown as ActivatedRouteSnapshot,
            {} as never
          ) as Promise<{ name: string; native: string }>
      );
    expect(await titleOf('iznik')).toEqual({ name: 'İznik', native: 'İznik çinisi' });
    expect(await titleOf('shino')).toEqual({ name: '', native: '' });
  });

  it('keeps the index closed while the file cannot be read, and reads it again the next time', async () => {
    const opens = TestBed.runInInjectionContext(() =>
      anyFamousGlaze({} as never, [] as never, {} as never)
    ) as Promise<boolean>;
    await settle();
    httpMock().expectOne(famousGlazesUrl('en')).flush(null, { status: 503, statusText: 'Service Unavailable' });
    expect(await opens).toBe(false);
    const again = TestBed.inject(FamousGlazes).all();
    await settle();
    httpMock().expectOne(famousGlazesUrl('en')).flush([fixture]);
    expect((await again).map((glaze) => glaze.slug)).toEqual(['fixture-celadon']);
  });

  it("reads the file of the page's language only", async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [...testProviders(), { provide: PAGE_LANGUAGE, useValue: 'ta' }] });
    const all = TestBed.inject(FamousGlazes).all();
    await settle();
    httpMock().expectOne('/i18n/famous-glazes/ta.json').flush([fixture]);
    expect((await all).map((glaze) => glaze.slug)).toEqual(['fixture-celadon']);
  });

  it('fetches and caches the per-glaze file when the index entry is lightweight, and retries after an error', async () => {
    const service = TestBed.inject(FamousGlazes);
    const indexEntry = {
      slug: fixture.slug,
      lead: fixture.lead,
      names: fixture.names,
      native: fixture.native,
      origin: fixture.origin,
      period: fixture.period,
      summary: fixture.summary
    };
    const list = service.all();
    await settle();
    httpMock().expectOne(famousGlazesUrl('en')).flush([indexEntry]);
    await list;

    const first = service.bySlug('fixture-celadon');
    await settle();
    httpMock()
      .expectOne(famousGlazeUrl('en', 'fixture-celadon'))
      .flush(null, { status: 503, statusText: 'Service Unavailable' });
    expect(await first).toBeUndefined();

    // Retries after failure, then caches the resolved detail across subsequent calls.
    const second = service.bySlug('fixture-celadon');
    await settle();
    httpMock().expectOne(famousGlazeUrl('en', 'fixture-celadon')).flush(fixture);
    expect((await second)?.slug).toBe('fixture-celadon');
    expect((await service.bySlug('fixture-celadon'))?.slug).toBe('fixture-celadon');
    httpMock().expectNone(famousGlazeUrl('en', 'fixture-celadon'));
    expect(await service.bySlug('shino')).toBeUndefined();
    httpMock().expectNone(famousGlazeUrl('en', 'shino'));
  });
});

describe("a famous glaze's page", () => {
  const setUp = (glaze: FamousGlaze, language = 'en', routes: Routes = []) => {
    // A session another spec left in localStorage would hide the sign-up link.
    localStorage.clear();
    // And a region another spec chose (the signal outlives the spec file in this worker) would change which
    // materials the recipe is made from: these tests are for a reader who has chosen none.
    saveRegion('');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        provideRouter(routes),
        { provide: PAGE_LANGUAGE, useValue: language },
        { provide: ActivatedRoute, useValue: { data: of({ glaze }) } }
      ]
    });
  };
  const render = async (glaze: FamousGlaze, language = 'en', routes: Routes = []) => {
    setUp(glaze, language, routes);
    const fixture = TestBed.createComponent(FamousGlazePage);
    await settle(fixture);
    await settle(fixture);
    return { fixture, page: fixture.nativeElement as HTMLElement };
  };

  it('shows the recipe, its unity formula and limits, the sources, and opens the recipe', async () => {
    const { fixture: rendered, page } = await render(fixture);
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Fixture celadon');
    expect(page.textContent).toContain('試験青磁');
    expect(page.querySelector('#famous-recipe')?.closest('section')?.textContent).toContain('Custer Spar');
    const recipeTable = page.querySelector('#famous-recipe')?.closest('section')?.querySelector('table');
    expect(
      [...(recipeTable?.querySelectorAll<HTMLAnchorElement>('tbody a') ?? [])].map((a) => a.getAttribute('href'))
    ).toEqual(['/materials/custer-spar', '/materials/silica', '/materials/whiting', '/materials/epk-kaolin']);
    expect(page.querySelectorAll('#famous-unity tr').length).toBeGreaterThan(3);
    expect(page.querySelector('gc-recipe-limits')).not.toBeNull();
    expect(page.querySelectorAll('.famous-sources li')).toHaveLength(3);
    expect(page.querySelector('#famous-open')?.textContent?.trim()).toBe('Open this recipe');
    expect(page.querySelector<HTMLAnchorElement>('#famous-signup')?.getAttribute('href')).toBe(
      '/signup?next=%2Ffamous-glazes%2Ffixture-celadon'
    );
    expect(page.querySelector('#famous-history')).toBeNull();
    expect(page.querySelector('#famous-untested')).toBeNull();
    expect(skippedHeadings(rendered)).toEqual([]);
  });

  it('shows a lead glaze as history, with its lead-free version marked calculated, not yet test-fired', async () => {
    const { page } = await render(iznik);
    expect(page.querySelector('#famous-history')?.textContent).toContain('History only');
    expect(page.querySelector('#famous-recipe')).toBeNull();
    expect(page.querySelector('#famous-analysis')?.closest('section')?.textContent).toContain('PbO');
    expect(page.querySelector('#famous-untested')?.textContent).toContain('Calculated, not yet test-fired.');
    expect(page.querySelector('#famous-open')?.textContent?.trim()).toBe('Open the lead-free version');
    // A version once tested has no such label.
    const tested = { ...iznik, leadFree: { ...iznik.leadFree!, tested: true } };
    expect((await render(tested)).page.querySelector('#famous-untested')).toBeNull();
  });

  it('notes in another language what is still in English', async () => {
    expect((await render(fixture, 'de')).page.querySelector('.guide-note')).toBeNull();
    expect((await render(fixture, 'fr')).page.querySelector('.guide-note')).not.toBeNull();
  });

  it('localizes generic and embedded Japanese material names and uses the Japanese glaze title on ja pages', async () => {
    const oribeJa = {
      ...oribeWith(oribeFile.recipe.lines),
      materialNames: { Whiting: '石灰石', Silica: '珪石', Talc: 'タルク' }
    };
    const { page } = await render(oribeJa, 'ja');
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('織部釉');
    const recipeTable = page.querySelector('#famous-recipe')?.closest('section')?.querySelector('table');
    const links = [...(recipeTable?.querySelectorAll<HTMLAnchorElement>('tbody a') ?? [])];
    expect(links.map((a) => a.textContent?.trim())).toEqual([
      '釜戸長石 (Kamado Feldspar)',
      '石灰石 (Whiting)',
      '韓国カオリン (Korean Kaolin)',
      '珪石 (Silica)',
      'タルク (Talc)'
    ]);
    expect(links[0]?.getAttribute('href')).toBe('/materials/kamado-feldspar');
    expect(links[2]?.getAttribute('href')).toBe('/materials/korean-kaolin');
  });

  it('marks a recipe not yet test-fired, gives its own note, and makes it from the materials sold where the reader buys', async () => {
    const { fixture: rendered, page } = await render(oribeWith(oribeFile.recipe.lines));
    const local = () => page.querySelector('#famous-local')!.closest('section')!;
    expect(page.querySelector('#famous-untested')?.textContent).toContain('Calculated, not yet test-fired.');
    expect(page.querySelector('#famous-recipe')?.closest('section')?.textContent).toContain(oribeFile.recipe.note.en);
    // Where the reader buys is asked first.
    expect(page.querySelector('#famous-local-recipe')).toBeNull();
    expect(local().textContent).toContain('Choose where you buy materials to see it made from those sold there.');
    const region = page.querySelector('#famous-region') as HTMLSelectElement;
    region.value = 'US';
    region.dispatchEvent(new Event('change'));
    await settle(rendered);
    // The version the build made, line for line, with the recipe's colorant, and how near it comes.
    expect(rowsOf(page, '#famous-local-recipe')).toEqual([
      ['Dolomite', '7.6'],
      ['Flint', '15.6'],
      ['G-200 EU Feldspar', '22'],
      ['Nepheline Syenite A270', '22'],
      ['Wollastonite (NYAD 400)', '18.6'],
      ['New Zealand Halloysite (Imerys, Matauri Bay)', '14.3'],
      ['+ Copper oxide', '5']
    ]);
    expect(
      [...page.querySelectorAll<HTMLAnchorElement>('#famous-local-recipe a')].map((a) => a.getAttribute('href'))
    ).toEqual([
      '/materials/dolomite',
      '/materials/flint',
      '/materials/g-200-eu-feldspar',
      '/materials/nepheline-syenite-a270',
      '/materials/wollastonite-nyad-400',
      '/materials/new-zealand-halloysite-imerys-matauri-bay'
    ]);
    expect(local().textContent).toContain('It comes close to the target formula.');
    // A region the build made none for says so.
    region.value = 'EU';
    region.dispatchEvent(new Event('change'));
    await settle(rendered);
    expect(page.querySelector('#famous-local-recipe')).toBeNull();
    expect(local().textContent).toContain('The materials sold there cannot make it.');
  });

  it('shows the deterministic lead-free proposal on first render, then switches to a saved region once hydrated', async () => {
    setUp(iznik);
    saveRegion('UK');
    const firstRender = TestBed.inject(FIRST_RENDER);
    firstRender.set(true);
    const rendered = TestBed.createComponent(FamousGlazePage);
    await settle(rendered);
    const page = rendered.nativeElement as HTMLElement;
    const local = () => page.querySelector('#famous-local')!.closest('section')!;
    // During first render (matching prerendered HTML), the deterministic `''` proposal is shown for search engines.
    expect(rowsOf(page, '#famous-local-recipe')).toEqual([
      ['Ferro Frit 3110', '44.9'],
      ['Ferro Frit 3124', '55.1'],
      ['+ Tin oxide', '6']
    ]);
    expect(local().textContent).not.toContain('Choose where you buy');
    firstRender.set(false);
    await settle(rendered);
    // Once hydrated, the reader's saved region ('UK') takes over cleanly.
    expect(rowsOf(page, '#famous-local-recipe')).toEqual([
      ['Ferro Frit 3110', '51.4'],
      ['Fusion Frit F-12', '31'],
      ['Calcined Alumina', '5'],
      ['Standard Alkaline Frit (Potterycrafts P2961)', '12.7'],
      ['+ Tin oxide', '6']
    ]);
    saveRegion('');
  });

  it('renders related glazes and extra guide links configured on a famous glaze', async () => {
    const { page } = await render({
      ...fixture,
      guides: ['/guides/glazing-basics', '/guides/teaching-glaze-calculation'],
      related: [
        { slug: 'oribe', names: { en: 'Oribe', de: 'Oribe-Glasur' } },
        { slug: 'shino', names: { en: 'Shino' } }
      ]
    });
    const relatedLinks = [...page.querySelectorAll<HTMLAnchorElement>('#famous-related ~ ul a')].map((a) =>
      a.getAttribute('href')
    );
    expect(relatedLinks).toEqual(['/famous-glazes/oribe', '/famous-glazes/shino']);
    const guideLinks = [...page.querySelectorAll<HTMLAnchorElement>('#famous-safety ~ ul a')].map((a) =>
      a.getAttribute('href')
    );
    expect(guideLinks).toContain('/guides/glazing-basics');
    expect(guideLinks).toContain('/guides/teaching-glaze-calculation');
  });

  describe('its main button', () => {
    // A region a test chose ends with it.
    afterEach(() => saveRegion(''));

    /** A click as a person makes it; whether the page left it to the browser (it follows the link) is noted. */
    const press = async (
      rendered: { whenStable(): Promise<unknown> },
      page: HTMLElement,
      init: MouseEventInit = {}
    ) => {
      let leftToBrowser = false;
      page.addEventListener(
        'click',
        (event) => {
          leftToBrowser = !event.defaultPrevented;
          // The test browser cannot open another page.
          event.preventDefault();
        },
        { once: true }
      );
      page
        .querySelector('#famous-open')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...init }));
      await settle(rendered as never);
      return leftToBrowser;
    };
    const TRIAL = { guest: true, name: 'quiet kilns', expiresAt: '2099-01-01T00:00:00.000Z' };

    it('leaves a click for a new tab to the link, and opens the recipe for a visitor in a new trial', async () => {
      const { fixture: rendered, page } = await render(fixture);
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
      expect(await press(rendered, page, { ctrlKey: true })).toBe(true);
      httpMock().expectNone(API + '/guest');
      expect(navigate).not.toHaveBeenCalled();

      expect(await press(rendered, page)).toBe(false);
      httpMock()
        .expectOne({ method: 'POST', url: API + '/guest' })
        .flush(TRIAL);
      await settle(rendered);
      expect(navigate).toHaveBeenCalledWith('/recipe');
      const recipe = TestBed.inject(PendingRecipeService).take()!;
      expect(recipe.title).toBe('Fixture celadon');
      expect(recipe.materials.map((line) => line.name)).toEqual(['Custer Spar', 'Silica', 'Whiting', 'EPK Kaolin']);
    });

    it('takes a visitor to the recipe page in their trial without passing the sign-in page', async () => {
      @Component({ selector: 'gc-test-recipe', template: '' })
      class Stand {}
      const { fixture: rendered, page } = await render(fixture, 'en', [
        { path: 'recipe', canActivate: [signedInGuard], component: Stand },
        { path: 'signin', component: Stand }
      ]);
      const shown: string[] = [];
      TestBed.inject(Router)
        .events.pipe(filter((event) => event instanceof NavigationEnd))
        .subscribe((event) => shown.push(event.urlAfterRedirects));
      await press(rendered, page);
      // While the trial starts, the page stays as it is.
      expect(shown).toEqual([]);
      httpMock()
        .expectOne({ method: 'POST', url: API + '/guest' })
        .flush(TRIAL);
      await settle(rendered);
      await settle(rendered);
      expect(shown).toEqual(['/recipe']);
    });

    it("links the recipe page in the page's language, for a new tab", async () => {
      setUp(fixture, 'de');
      TestBed.overrideProvider(APP_BASE_HREF, { useValue: '/de/' });
      const rendered = TestBed.createComponent(FamousGlazePage);
      await settle(rendered);
      expect((rendered.nativeElement as HTMLElement).querySelector('#famous-open')?.getAttribute('href')).toBe(
        '/de/recipe'
      );
    });

    /** Opens the lead-free version, signed in, pressing twice at once; the recipe it opens. */
    const openTwice = async () => {
      localStorage.setItem('session', 'account');
      const rendered = TestBed.createComponent(FamousGlazePage);
      rendered.detectChanges();
      const page = rendered.nativeElement as HTMLElement;
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
      const open = page.querySelector('#famous-open') as HTMLAnchorElement;
      open.click();
      open.click();
      // Signed in: no trial is started. A region's version reads the standard materials in first, which takes
      // as long as loading a module does, so each step is waited for rather than timed.
      const verify = await vi.waitFor(() => httpMock().expectOne(API + '/verify'));
      verify.flush({ msg: 'User verified', id: 'u1', email: 'a@b.com' });
      await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/recipe'));
      await settle(rendered);
      expect(navigate.mock.calls.filter(([address]) => address === '/recipe')).toHaveLength(1);
      return TestBed.inject(PendingRecipeService).take()!;
    };

    it("opens the lead-free version once, even when pressed twice, from the proposal's own materials", async () => {
      setUp(iznik);
      const recipe = await openTwice();
      expect(recipe.title).toBe('İznik style, lead-free');
      expect(recipe.notes).toBe('Calculated, not yet test-fired: fire test tiles before use.');
      expect(recipe.materials).toEqual([
        { ...standard('Ferro Frit 3110'), amount: '44.9' },
        { ...standard('Ferro Frit 3124'), amount: '55.1' }
      ]);
      expect(recipe.additives?.map((line) => [line.name, line.amount])).toEqual([['Tin oxide', '6']]);
    });

    it("opens the region's lead-free version with the standard materials' records, which come in only then", async () => {
      setUp(iznik);
      saveRegion('UK');
      const recipe = await openTwice();
      expect(recipe.materials.map((line) => [line.name, line.amount])).toEqual([
        ['Ferro Frit 3110', '51.4'],
        ['Fusion Frit F-12', '31'],
        ['Calcined Alumina', '5'],
        ['Standard Alkaline Frit (Potterycrafts P2961)', '12.7']
      ]);
      expect(recipe.materials[1]).toEqual({ ...standard('Fusion Frit F-12'), amount: '31' });
      expect(recipe.additives?.map((line) => line.name)).toEqual(['Tin oxide']);
    });

    it('opens no recipe for a region the build made no version for, nor one naming a material it cannot find', async () => {
      setUp(iznik);
      saveRegion('EU');
      expect(await openTwice()).toBeNull();
      // A file from another build, say, whose proposal names a material this one's records do not have.
      const versions = { '': { lines: [['No Such Frit', 100]], verdict: 'poor' } };
      setUp({ ...iznik, versions } as unknown as FamousGlaze);
      expect(await openTwice()).toBeNull();
    });

    it('opens the regional version from #famous-open-local when a native glaze has a regional version', async () => {
      setUp(fixture);
      localStorage.setItem('session', 'account');
      const rendered = TestBed.createComponent(FamousGlazePage);
      await settle(rendered);
      await settle(rendered);
      const page = rendered.nativeElement as HTMLElement;
      expect(page.querySelector('#famous-open-local')).toBeNull();

      const region = page.querySelector('#famous-region') as HTMLSelectElement;
      region.value = 'US';
      region.dispatchEvent(new Event('change'));
      await settle(rendered);
      const openLocalBtn = page.querySelector('#famous-open-local') as HTMLAnchorElement | null;
      expect(openLocalBtn).not.toBeNull();
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
      openLocalBtn!.click();
      const verify = await vi.waitFor(() => httpMock().expectOne(API + '/verify'));
      verify.flush({ msg: 'User verified', id: 'u1', email: 'a@b.com' });
      await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/recipe'));
      const recipe = TestBed.inject(PendingRecipeService).take()!;
      expect(recipe.title).toBe('Fixture celadon');
      expect(recipe.notes).toBe('Calculated, not yet test-fired: fire test tiles before use.');
      expect(recipe.materials.map((m) => [m.name, m.amount])).toEqual([
        ['Silica', '32.3'],
        ['Whiting', '20.9'],
        ['G-200 2R Feldspar', '25.1'],
        ['Glomax LL Calcined Kaolin', '21.7']
      ]);
      expect(recipe.additives?.map((a) => [a.name, a.amount])).toEqual([['Red iron oxide', '1.5']]);
    });

    it('shows calculated warning and opens the US regional version for a non-lead analysis-only glaze', async () => {
      const analysisOnly = {
        ...fixture,
        recipe: null,
        analysis: {
          oxides: { SiO2: 68, Al2O3: 14, CaO: 11, K2O: 4 },
          additives: [{ record: additive('Copper oxide', 'CuO'), amount: 2 }],
          sources: ['T2']
        }
      } as unknown as FamousGlaze;
      const { page } = await render(analysisOnly);
      expect(page.querySelector('#famous-recipe')).toBeNull();
      expect(page.querySelector('#famous-history')).toBeNull();
      expect(page.querySelector('#famous-analysis')).not.toBeNull();
      expect(page.querySelector('#famous-untested')?.textContent).toContain('Calculated, not yet test-fired.');
      expect(page.querySelector('#famous-open-local')).toBeNull();

      const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
      (page.querySelector('#famous-open') as HTMLAnchorElement).click();
      const guest = await vi.waitFor(() => httpMock().expectOne({ method: 'POST', url: API + '/guest' }));
      guest.flush(TRIAL);
      await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/recipe'));
      const recipe = TestBed.inject(PendingRecipeService).take()!;
      expect(recipe.title).toBe('Fixture celadon');
      expect(recipe.notes).toBe('Calculated, not yet test-fired: fire test tiles before use.');
      expect(recipe.materials.map((m) => [m.name, m.amount])).toEqual([
        ['Silica', '32.3'],
        ['Whiting', '20.9'],
        ['G-200 2R Feldspar', '25.1'],
        ['Glomax LL Calcined Kaolin', '21.7']
      ]);
      expect(recipe.additives?.map((a) => [a.name, a.amount])).toEqual([['Copper oxide', '2']]);
    });
  });
});

describe('the famous glazes index', () => {
  it('links each published glaze and says more are coming', async () => {
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        { provide: PAGE_LANGUAGE, useValue: 'en' },
        { provide: ActivatedRoute, useValue: { data: of({ glazes: [fixture, iznik] }) } }
      ]
    });
    const rendered = TestBed.createComponent(FamousGlazesPage);
    await settle(rendered);
    await settle(rendered);
    const page = rendered.nativeElement as HTMLElement;
    expect([...page.querySelectorAll('.famous-list a')].map((a) => a.getAttribute('href'))).toEqual([
      '/famous-glazes/fixture-celadon',
      '/famous-glazes/iznik'
    ]);
    expect(page.textContent).toContain('More glazes are coming');
  });

  it('deduplicates glaze words in famous glaze titles and caps descriptions at <= 160 chars without native duplication', () => {
    expect(cleanFamousTitle('{name} glaze - Glazecalc'.replace('{name}', '\uE000'), 'Seger Porcelain Glaze')).toBe(
      'Seger Porcelain Glaze - Glazecalc'
    );
    expect(cleanFamousTitle('{name} glaze - Glazecalc'.replace('{name}', '\uE000'), 'Oribe')).toBe(
      'Oribe glaze - Glazecalc'
    );
    expect(cleanFamousTitle('{name}釉 - Glazecalc'.replace('{name}', '\uE000'), '織部釉')).toBe('織部釉 - Glazecalc');
    expect(cleanFamousTitle('Esmalte {name} - Glazecalc'.replace('{name}', '\uE000'), 'Esmalte de basalto')).toBe(
      'Esmalte de basalto - Glazecalc'
    );

    const desc = cleanFamousDescription(
      '\uE000 (\uE001) glaze: its traditional recipe or historic analysis, firing, unity formula and sources, and a version from the materials sold where you are.',
      'Bangladeshi Porcelain Tableware Clear Glaze',
      'পোর্সেলিন গ্লেজ'
    );
    expect(desc.length).toBeLessThanOrEqual(160);
    expect(desc).not.toContain('Glaze glaze');

    const sameNative = cleanFamousDescription(
      '\uE000 (\uE001)釉：伝統的な調合または歴史的な分析値、焼成、ゼーゲル式と出典。',
      '織部釉',
      '織部釉'
    );
    expect(sameNative).not.toContain('織部釉 (織部釉)');
    expect(sameNative).not.toContain('織部釉釉');
  });
});
