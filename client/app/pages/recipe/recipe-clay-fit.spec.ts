import { TestBed } from '@angular/core/testing';
import type { ConeResult } from '../../../../lib/cones/results';
import type { Clay, Material, Recipe, RecipeAnalysis } from '../../core/models';
import { GcClayPicker } from '../../shared/clay-picker';
import { answer, httpMock, settle, testProviders, text } from '../../testing/test-providers';
import { STANDARD_CLAYS } from '../clays/standard-clays';
import { RecipeClayFit } from './recipe-clay-fit';
import { RecipePage } from './recipe-page';

const USER_STONEWARE: Clay = {
  _id: 'clay-user-1',
  ownedBy: 'user-1',
  uuid: 'uuid-user-stoneware',
  name: 'Studio Buff Stoneware',
  bodyClass: 'stoneware',
  firedAt: { scale: 'orton', low: '5', high: '6' },
  sheet: { cone: '6', absorption: 1.4, totalShrinkage: 11.5 }
};

const HIGH_ABS_CLAY: Clay = {
  _id: 'clay-high-abs',
  ownedBy: 'user-1',
  name: 'Porous Buff Body',
  bodyClass: 'stoneware',
  firedAt: { scale: 'orton', low: '6' },
  sheet: { cone: '6', absorption: 4.8, totalShrinkage: 10.0 }
};

const WIDE_RANGE_NO_CONE6_CLAY: Clay = {
  _id: 'clay-wide',
  ownedBy: 'user-1',
  name: 'Cone 5-10 Buff',
  bodyClass: 'stoneware',
  firedAt: { scale: 'orton', low: '5', high: '10' },
  sheet: {
    fired: [{ cone: '10', absorption: 0.8, totalShrinkage: 12.5 }]
  }
};

const DARK_IRON_CLAY: Clay = {
  _id: 'clay-dark',
  ownedBy: 'user-1',
  standardUuid: 'std-linked-dark',
  name: 'Dark Manganese Clay',
  bodyClass: 'stoneware',
  highIronOrMn: true,
  firedAt: { scale: 'orton', low: '6' },
  sheet: { cone: '6', absorption: 2.0 }
};

const NO_SHEET_CLAY: Clay = {
  _id: 'clay-plain',
  ownedBy: 'user-1',
  name: 'Plain Test Clay',
  bodyClass: 'porcelain'
};

const WHITING: Material = {
  _id: 'whiting',
  name: 'Whiting',
  percentmole: 'molecular',
  loi: 43.97,
  fields: [{ name: 'CaO', amount: 1 }]
};

function makeAnalysis(
  expansion: number | undefined,
  uList: Record<string, number> = { SiO2: 3.6, Al2O3: 0.4, CaO: 0.7, K2O: 0.3 }
): RecipeAnalysis {
  return {
    uList,
    ...(expansion !== undefined ? { expansion } : {})
  };
}

function makePeerRecipe(
  id: string,
  title: string,
  expansion: number | null,
  coneResults?: ConeResult[],
  arrayComputed = false
): Recipe {
  const comp = expansion !== null ? { uList: { SiO2: 3.5, Al2O3: 0.4, CaO: 1 }, expansion } : undefined;
  return {
    _id: id,
    title,
    materials: [],
    ...(comp ? { computed: arrayComputed ? [comp] : comp } : {}),
    ...(coneResults !== undefined ? { coneResults } : {})
  };
}

describe('RecipeClayFit', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: testProviders() });
  });
  afterEach(() => httpMock().verify());

  it('renders empty state, opens and closes picker, and links user, standard, and custom clays', async () => {
    const fixture = TestBed.createComponent(RecipeClayFit);
    const openedSpy = vi.fn();
    fixture.componentInstance.pickerOpened.subscribe(openedSpy);
    fixture.componentRef.setInput('myClays', [USER_STONEWARE]);
    await settle(fixture);

    expect(text(fixture)).toContain('Link a commercial or studio clay');
    expect(fixture.nativeElement.querySelector('gc-clay-picker')).toBeNull();

    // Open picker
    const toggleBtn = fixture.nativeElement.querySelector('.clay-fit-head button') as HTMLButtonElement;
    toggleBtn.click();
    await settle(fixture);
    expect(openedSpy).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelector('gc-clay-picker')).not.toBeNull();

    // Close picker without selecting
    toggleBtn.click();
    await settle(fixture);
    expect(openedSpy).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelector('gc-clay-picker')).toBeNull();

    // Reopen picker and pick user clay with default cone ('6' when firedAt is null)
    toggleBtn.click();
    await settle(fixture);
    const coneInput = fixture.nativeElement.querySelector('#clay-fit-cone') as HTMLInputElement;
    expect(coneInput.placeholder).toBe('6');

    const userBtn = [...fixture.nativeElement.querySelectorAll('.clay-picker-item')].find((el) =>
      el.textContent?.includes('Studio Buff Stoneware')
    ) as HTMLButtonElement;
    expect(userBtn).toBeTruthy();
    userBtn.click();
    await settle(fixture);

    // Picker closes after selection; fit entry added with clayId & clayUuid
    expect(fixture.nativeElement.querySelector('gc-clay-picker')).toBeNull();
    expect(fixture.componentInstance.results()).toEqual([
      {
        cone: '6',
        summary: '',
        clayFits: [
          {
            clayId: 'clay-user-1',
            clayUuid: 'uuid-user-stoneware',
            clayName: 'Studio Buff Stoneware'
          }
        ]
      }
    ]);

    // Set firedAt with single atmosphere and high cone, override target cone in input, and pick a standard clay
    fixture.componentRef.setInput('firedAt', {
      scale: 'orton',
      low: '5',
      high: '10',
      atmospheres: ['reduction']
    });
    toggleBtn.click();
    await settle(fixture);
    const coneInput2 = fixture.nativeElement.querySelector('#clay-fit-cone') as HTMLInputElement;
    expect(coneInput2.placeholder).toBe('10');
    coneInput2.value = '8';
    coneInput2.dispatchEvent(new Event('input'));
    await settle(fixture);

    const stdClay = STANDARD_CLAYS[0]!;
    const stdBtn = [...fixture.nativeElement.querySelectorAll('.clay-picker-item')].find((el) =>
      el.textContent?.includes(stdClay.name)
    ) as HTMLButtonElement;
    expect(stdBtn).toBeTruthy();
    stdBtn.click();
    await settle(fixture);

    // Standard clay omits clayId (ownedBy === 'Standard') and records atmosphere
    const atCone8 = fixture.componentInstance.results().find((r) => r.cone === '8');
    expect(atCone8).toBeTruthy();
    expect(atCone8?.atmosphere).toBe('reduction');
    expect(atCone8?.clayFits?.[0]?.clayId).toBeUndefined();
    expect(atCone8?.clayFits?.[0]?.clayUuid).toBe(stdClay.uuid);
    expect(atCone8?.clayFits?.[0]?.clayName).toBe(stdClay.name);

    // Add a custom inline clay (no _id, no uuid) onto an existing summary-only ConeResult at firedAt.low
    fixture.componentRef.setInput('firedAt', {
      scale: 'orton',
      low: '04',
      atmospheres: ['oxidation', 'neutral']
    });
    fixture.componentInstance.results.update((list) => [...list, { cone: '04', summary: 'Satin surface' }]);
    toggleBtn.click();
    await settle(fixture);
    const coneInput3 = fixture.nativeElement.querySelector('#clay-fit-cone') as HTMLInputElement;
    coneInput3.value = '   ';
    coneInput3.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(coneInput3.placeholder).toBe('04');

    // Emit a custom inline clay directly through the picker's picked output
    (fixture.componentInstance as unknown as { addClayFit(c: Clay): void }).addClayFit({
      name: 'Wild Creek Dug Clay'
    });
    await settle(fixture);

    const at04 = fixture.componentInstance.results().find((r) => r.cone === '04');
    expect(at04?.summary).toBe('Satin surface');
    expect(at04?.atmosphere).toBeUndefined();
    expect(at04?.clayFits).toEqual([{ clayName: 'Wild Creek Dug Clay' }]);
  });

  it('updates fitResult, fitTest, preserves notes, and removes fit entries cleanly', async () => {
    const fixture = TestBed.createComponent(RecipeClayFit);
    fixture.componentRef.setInput('myClays', [USER_STONEWARE]);
    const initial: ConeResult[] = [
      {
        cone: '6',
        atmosphere: 'oxidation',
        summary: 'Keep this summary when clay fit removed',
        clayFits: [
          { clayId: 'clay-user-1', clayName: '', notes: 'Survived 5 thermal cycles' },
          { clayId: 'missing-id', clayUuid: 'missing-uuid', clayName: '' }
        ]
      },
      {
        cone: '10',
        summary: '',
        clayFits: [{ clayName: 'Grolleg Body', fitResult: 'passed', fitTest: 'bwiw' }]
      }
    ];
    fixture.componentInstance.results.set(initial);
    await settle(fixture);

    const rows = fixture.nativeElement.querySelectorAll('.clay-fit-row') as NodeListOf<HTMLLIElement>;
    expect(rows.length).toBe(3);
    // First row falls back to resolved clay.name when fit.clayName is empty
    expect(rows[0]!.querySelector('strong')?.textContent?.trim()).toBe('Studio Buff Stoneware');
    // Second row falls back to unnamedClay translation when neither clayName nor resolved clay exists
    expect(rows[1]!.querySelector('strong')?.textContent?.trim()).toBeTruthy();

    // Update fitResult and fitTest on first row via <select> controls
    const selectsRow0 = rows[0]!.querySelectorAll('select');
    const resultSelect = selectsRow0[0] as HTMLSelectElement;
    const testSelect = selectsRow0[1] as HTMLSelectElement;

    resultSelect.value = 'passed';
    resultSelect.dispatchEvent(new Event('change'));
    testSelect.value = 'iwct';
    testSelect.dispatchEvent(new Event('change'));
    await settle(fixture);

    expect(fixture.componentInstance.results()[0]!.clayFits![0]).toEqual({
      clayId: 'clay-user-1',
      clayName: '',
      notes: 'Survived 5 thermal cycles',
      fitResult: 'passed',
      fitTest: 'iwct'
    });

    // Also test setting fitResult to 'shivered' and 'crazed', fitTest to 'bwiw', and unsetting both back to undefined
    resultSelect.value = 'shivered';
    resultSelect.dispatchEvent(new Event('change'));
    testSelect.value = 'bwiw';
    testSelect.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(fixture.componentInstance.results()[0]!.clayFits![0]!.fitResult).toBe('shivered');
    expect(fixture.componentInstance.results()[0]!.clayFits![0]!.fitTest).toBe('bwiw');

    resultSelect.value = '';
    resultSelect.dispatchEvent(new Event('change'));
    testSelect.value = '';
    testSelect.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(fixture.componentInstance.results()[0]!.clayFits![0]!.fitResult).toBeUndefined();
    expect(fixture.componentInstance.results()[0]!.clayFits![0]!.fitTest).toBeUndefined();

    // Remove second row on Cone 6 (leaves 1 fit on Cone 6)
    const removeBtns = fixture.nativeElement.querySelectorAll('.clay-fit-row button') as NodeListOf<HTMLButtonElement>;
    removeBtns[1]!.click();
    await settle(fixture);
    expect(fixture.componentInstance.results()[0]!.clayFits!.length).toBe(1);

    // Remove remaining row on Cone 6: ConeResult is kept because summary is non-empty, with clayFits cleared
    const removeBtns2 = fixture.nativeElement.querySelectorAll('.clay-fit-row button') as NodeListOf<HTMLButtonElement>;
    removeBtns2[0]!.click();
    await settle(fixture);
    expect(fixture.componentInstance.results()[0]).toEqual({
      cone: '6',
      atmosphere: 'oxidation',
      summary: 'Keep this summary when clay fit removed',
      clayFits: undefined
    });

    // Remove row on Cone 10 (empty summary): ConeResult is pruned entirely
    const removeBtns3 = fixture.nativeElement.querySelectorAll('.clay-fit-row button') as NodeListOf<HTMLButtonElement>;
    removeBtns3[0]!.click();
    await settle(fixture);
    expect(fixture.componentInstance.results().length).toBe(1);
    expect(fixture.componentInstance.results()[0]!.cone).toBe('6');
  });

  it('surfaces Day-1 functional-ware and dark-clay warnings based on foodSurface, absorption, wide cone range, crazing, and iron', async () => {
    const stdClay = STANDARD_CLAYS[0]!;
    const fixture = TestBed.createComponent(RecipeClayFit);
    fixture.componentRef.setInput('myClays', [
      USER_STONEWARE,
      HIGH_ABS_CLAY,
      WIDE_RANGE_NO_CONE6_CLAY,
      DARK_IRON_CLAY,
      NO_SHEET_CLAY
    ]);
    fixture.componentInstance.results.set([
      // ConeResult without clayFits to verify empty/undefined handling
      { cone: '5', summary: 'Summary without fits' },
      {
        cone: '6',
        summary: '',
        clayFits: [
          // High absorption (> 3%) + crazed
          { clayId: 'clay-high-abs', clayName: 'Porous Buff Body', fitResult: 'crazed' },
          // Low absorption (<= 3%) + passed
          { clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'passed' },
          // Wide-range Cone 5-10 missing Cone 6 absorption
          { clayId: 'clay-wide', clayName: 'Cone 5-10 Buff' },
          // Resolved via standardUuid -> highIronOrMn true
          { clayUuid: 'std-linked-dark', clayName: 'Dark Manganese Clay' },
          // Resolved via STANDARD_CLAYS uuid
          { clayUuid: stdClay.uuid, clayName: stdClay.name },
          // Resolved via user clay name fallback (no id/uuid)
          { clayName: '  plain test clay  ' },
          // Resolved via standard clay name fallback (no id/uuid)
          { clayName: stdClay.name.toUpperCase() }
        ]
      }
    ]);

    // With foodSurface = false, only the dark-clay highIron note renders
    fixture.componentRef.setInput('foodSurface', false);
    await settle(fixture);
    expect(fixture.nativeElement.querySelectorAll('.clay-fit-warn').length).toBe(0);
    expect(fixture.nativeElement.querySelectorAll('.clay-fit-note').length).toBeGreaterThanOrEqual(1);
    expect(text(fixture, '.clay-fit-note')).toContain('iron');

    // With foodSurface = true, high absorption (4.8%), missing Cone 6 boil check, and food-surface crazing warnings appear
    fixture.componentRef.setInput('foodSurface', true);
    await settle(fixture);
    const warnings = [...fixture.nativeElement.querySelectorAll('.clay-fit-warn')].map((el) =>
      (el.textContent ?? '').replace(/\s+/g, ' ').trim()
    );
    expect(warnings.some((w) => w.includes('4.8%'))).toBe(true);
    expect(warnings.some((w) => w.toLowerCase().includes('boil'))).toBe(true);
    expect(warnings.some((w) => w.toLowerCase().includes('craz'))).toBe(true);
  });

  it('computes empirical CTE benchmark statuses (above-crazed, within-passed, below-shivered, between, mixed, no-peers, no-expansion) and caveats', async () => {
    const stdClay = STANDARD_CLAYS[0]!;
    const fixture = TestBed.createComponent(RecipeClayFit);
    fixture.componentRef.setInput('myClays', [USER_STONEWARE]);
    fixture.componentRef.setInput('currentRecipeId', 'self-recipe');

    fixture.componentInstance.results.set([
      {
        cone: '6',
        summary: '',
        clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware' }]
      }
    ]);

    // Peer recipes covering self-skip, array computed, missing computed, different cone, unset fitResult, and matching clayId/clayUuid/clayName
    const basePeers: Recipe[] = [
      // Self recipe: must be ignored even though it has a fitResult
      makePeerRecipe('self-recipe', 'Self Glaze', 5.0, [
        {
          cone: '6',
          summary: '',
          clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'shivered' }]
        }
      ]),
      // Peer with no coneResults
      makePeerRecipe('no-cr', 'No Results', 7.0),
      // Peer at different cone (Cone 10) or without clayFits or without fitResult
      makePeerRecipe('other-cone', 'Cone 10 Glaze', 7.1, [
        {
          cone: '10',
          summary: '',
          clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'crazed' }]
        },
        { cone: '6', summary: 'No clayFits array' },
        {
          cone: '6',
          summary: '',
          clayFits: [
            { clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware' },
            { clayId: 'different-clay', clayName: 'Other Clay', fitResult: 'passed' }
          ]
        }
      ]),
      // Peer with null expansion (ignored by clayFitBenchmark numeric filter)
      makePeerRecipe('no-exp', 'Uncomputed Peer', null, [
        {
          cone: '6',
          summary: '',
          clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'passed' }]
        }
      ]),
      // Passed peers spanning 6.6 .. 7.0 (array computed on one)
      makePeerRecipe(
        'pass-low',
        'Clear Liner A',
        6.6,
        [
          {
            cone: '6',
            summary: '',
            clayFits: [
              { clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'passed', fitTest: 'iwct' }
            ]
          }
        ],
        true
      ),
      makePeerRecipe('pass-high', 'Clear Liner B', 7.0, [
        {
          cone: '6',
          summary: '',
          clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'passed', fitTest: 'bwiw' }]
        }
      ]),
      // Crazed peer at 7.4
      makePeerRecipe('crazed-1', 'High Alkali Celadon', 7.4, [
        {
          cone: '6',
          summary: '',
          clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'crazed' }]
        }
      ]),
      // Shivered peer at 6.1
      makePeerRecipe('shivered-1', 'Low Expansion Matte', 6.1, [
        {
          cone: '6',
          summary: '',
          clayFits: [{ clayId: 'clay-user-1', clayName: 'Studio Buff Stoneware', fitResult: 'shivered' }]
        }
      ])
    ];

    // 1. No analysis -> no benchmark rendered
    fixture.componentRef.setInput('allRecipes', basePeers);
    fixture.componentRef.setInput('analysis', null);
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.clay-fit-bench')).toBeNull();

    // 2. Analysis without expansion -> 'no-expansion' (no benchmark sentence, caveats still evaluated)
    fixture.componentRef.setInput(
      'analysis',
      makeAnalysis(undefined, { SiO2: 2.2, Al2O3: 0.5, B2O3: 0.22, Li2O: 0.1, CaO: 0.9 })
    );
    await settle(fixture);
    expect(fixture.nativeElement.querySelector('.clay-fit-bench')).toBeNull();
    // All 3 caveats (matte-crystalline, high-boron, lithium) should render
    const caveats = fixture.nativeElement.querySelectorAll('.clay-fit-caveat');
    expect(caveats.length).toBe(3);

    // 3. 'above-crazed' (candidate expansion 7.6 >= 7.4)
    fixture.componentRef.setInput('analysis', makeAnalysis(7.6));
    await settle(fixture);
    const aboveText = text(fixture, '.clay-fit-bench');
    expect(aboveText).toBeTruthy();

    // 4. 'within-passed' (candidate expansion 6.8 within 6.6..7.0)
    fixture.componentRef.setInput('analysis', makeAnalysis(6.8));
    await settle(fixture);
    const withinText = text(fixture, '.clay-fit-bench');
    expect(withinText).toBeTruthy();
    expect(withinText).not.toBe(aboveText);

    // 5. 'below-shivered' (candidate expansion 5.9 <= 6.1)
    fixture.componentRef.setInput('analysis', makeAnalysis(5.9));
    await settle(fixture);
    const belowText = text(fixture, '.clay-fit-bench');
    expect(belowText).toBeTruthy();
    expect(belowText).not.toBe(withinText);

    // 6. 'between' (candidate expansion 7.2 between highestPassed 7.0 and lowestCrazed 7.4)
    fixture.componentRef.setInput('analysis', makeAnalysis(7.2));
    await settle(fixture);
    const betweenText = text(fixture, '.clay-fit-bench');
    expect(betweenText).toBeTruthy();
    expect(betweenText).not.toBe(belowText);

    // 7. 'mixed' (overlapping peer data where crazed expansion <= shivered expansion) + matching by clayUuid & clayName
    fixture.componentInstance.results.set([
      {
        cone: '6',
        summary: '',
        clayFits: [{ clayUuid: stdClay.uuid, clayName: stdClay.name }, { clayName: 'Custom Studio Body' }]
      }
    ]);
    fixture.componentRef.setInput('currentRecipeId', null);
    fixture.componentRef.setInput('allRecipes', [
      makePeerRecipe('mix-crazed', 'Odd Crazed', 6.5, [
        { cone: '6', summary: '', clayFits: [{ clayUuid: stdClay.uuid, clayName: stdClay.name, fitResult: 'crazed' }] }
      ]),
      makePeerRecipe('mix-shivered', 'Odd Shivered', 7.0, [
        {
          cone: '6',
          summary: '',
          clayFits: [{ clayUuid: stdClay.uuid, clayName: stdClay.name, fitResult: 'shivered' }]
        }
      ]),
      makePeerRecipe('name-match', 'Custom Name Peer', 6.8, [
        { cone: '6', summary: '', clayFits: [{ clayName: '  custom studio body ', fitResult: 'passed' }] }
      ])
    ]);
    fixture.componentRef.setInput('analysis', makeAnalysis(6.8));
    await settle(fixture);
    const benchEls = fixture.nativeElement.querySelectorAll('.clay-fit-bench');
    // Row 0 ('mixed' on stdClay) and Row 1 ('within-passed' on single passed peer 6.8..6.8)
    expect(benchEls.length).toBe(2);
    expect(benchEls[0]!.textContent?.trim()).not.toBe(betweenText);
  });

  it('filters clays in GcClayPicker by search, region, body class, cone band, showAll, and custom clay output', async () => {
    const fixture = TestBed.createComponent(GcClayPicker);
    const customSpy = vi.fn();
    fixture.componentInstance.createCustom.subscribe(customSpy);
    fixture.componentRef.setInput('myClays', [USER_STONEWARE]);
    fixture.componentRef.setInput('standardClays', STANDARD_CLAYS);
    fixture.componentRef.setInput('selectedId', 'clay-user-1');
    fixture.componentRef.setInput('selectedUuid', STANDARD_CLAYS[0]!.uuid);
    fixture.componentRef.setInput('allowCustom', true);
    fixture.componentRef.setInput('cap', 5);
    await settle(fixture);

    // Selected state marks matching user clay and standard clay
    expect(fixture.nativeElement.querySelectorAll('.clay-picker-item.selected').length).toBeGreaterThanOrEqual(1);

    // Custom clay button with empty query emits ''
    const customBtn = fixture.nativeElement.querySelector('.clay-picker-custom button') as HTMLButtonElement;
    customBtn.click();
    expect(customSpy).toHaveBeenCalledWith('');

    // Show all expands beyond cap=5
    const showAllBtn = [...fixture.nativeElement.querySelectorAll('button')].find(
      (b) => b !== customBtn && !b.classList.contains('chip') && !b.classList.contains('clay-picker-item')
    ) as HTMLButtonElement;
    expect(showAllBtn).toBeTruthy();
    showAllBtn.click();
    await settle(fixture);
    expect(fixture.nativeElement.querySelectorAll('.clay-picker-item').length).toBeGreaterThan(5);

    // Filter by region if multiple regions exist
    const regionSelect = fixture.nativeElement.querySelector('.clay-picker-region') as HTMLSelectElement | null;
    if (regionSelect && regionSelect.options.length > 1) {
      regionSelect.value = regionSelect.options[1]!.value;
      regionSelect.dispatchEvent(new Event('change'));
      await settle(fixture);
      regionSelect.value = '';
      regionSelect.dispatchEvent(new Event('change'));
      await settle(fixture);
    }

    // Filter by bodyClass chip and toggle off, plus reset via All classes chip
    const groups = fixture.nativeElement.querySelectorAll('.clay-picker-chips');
    const classChips = groups[0]!.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    classChips[1]!.click();
    await settle(fixture);
    classChips[1]!.click();
    await settle(fixture);
    classChips[2]!.click();
    await settle(fixture);
    classChips[0]!.click();
    await settle(fixture);

    // Filter by coneBand chip and toggle off, plus reset via All cones chip
    const bandChips = groups[1]!.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    bandChips[2]!.click();
    await settle(fixture);
    bandChips[2]!.click();
    await settle(fixture);
    bandChips[1]!.click();
    await settle(fixture);
    bandChips[0]!.click();
    await settle(fixture);

    // Search query with no matches renders noMatches state and custom named button emits trimmed query
    const searchInput = fixture.nativeElement.querySelector('#clay-picker-search') as HTMLInputElement;
    searchInput.value = '  Unlisted Studio Mix ZZZ999  ';
    searchInput.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(fixture.nativeElement.querySelectorAll('.clay-picker-item').length).toBe(0);
    customBtn.click();
    expect(customSpy).toHaveBeenLastCalledWith('Unlisted Studio Mix ZZZ999');
  });

  it('loads user clays lazily on RecipePage when opening the clay fit picker', async () => {
    const fixture = TestBed.createComponent(RecipePage);
    await fixture.whenStable();
    answer('/materials/getStandard', [WHITING]);
    answer('/materials/getAll', []);
    answer('/additives/getAll', []);
    answer('/additives/getStandard', []);
    answer('/recipe/getAll', []);
    await settle(fixture);

    const openBtn = fixture.nativeElement.querySelector(
      'gc-recipe-clay-fit .clay-fit-head button'
    ) as HTMLButtonElement;
    expect(openBtn).toBeTruthy();
    openBtn.click();
    answer('/clays/getAll', [USER_STONEWARE]);
    await settle(fixture);

    expect(text(fixture, 'gc-recipe-clay-fit')).toContain('Studio Buff Stoneware');
  });
});
