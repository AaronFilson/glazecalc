import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import type { Material } from '../../core/models';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { API, answer, httpMock, settle, testProviders, text } from '../../testing/test-providers';
import { MaterialComparePage } from './material-compare-page';

const OWN_CONE6: Material = {
  _id: 'own-c6',
  ownedBy: 'user-1',
  name: 'Studio Dug Kaolin',
  percentmole: 'percent',
  loi: 13.5,
  fields: [
    { name: 'SiO2', amount: 47.0 },
    { name: 'Al2O3', amount: 36.5 }
  ],
  sheet: {
    cone: '6',
    dryingShrinkage: 5.0,
    totalShrinkage: 11.0,
    absorption: 3.2,
    mesh: '200 mesh'
  }
};

const OWN_CONE10: Material = {
  _id: 'own-c10',
  ownedBy: 'user-1',
  name: 'High-Fire Stoneware Clay',
  percentmole: 'percent',
  loi: 9.8,
  fields: [
    { name: 'SiO2', amount: 58.2 },
    { name: 'Fe2O3', amount: 2.4 }
  ],
  sheet: {
    cone: '10',
    dryingShrinkage: 6.5,
    totalShrinkage: 13.4,
    absorption: 0.9
  }
};

const BLANK_GUM_A: Material = {
  _id: 'gum-a',
  ownedBy: 'user-1',
  name: 'CMC Gum A',
  percentmole: 'percent',
  loi: 0,
  noChemistry: true,
  fields: []
};

const BLANK_GUM_B: Material = {
  _id: 'gum-b',
  ownedBy: 'user-1',
  name: 'CMC Gum B',
  percentmole: 'percent',
  loi: 0,
  noChemistry: true,
  fields: []
};

describe('MaterialComparePage', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    localStorage.clear();
    httpMock().verify();
  });

  const setup = (query: Record<string, string> = {}, options: { signedIn?: boolean; language?: string } = {}) => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        ...(options.language ? [{ provide: PAGE_LANGUAGE, useValue: options.language }] : []),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap(query) } }
        }
      ]
    });
    if (options.signedIn) {
      vi.spyOn(TestBed.inject(AuthService), 'shownSession').mockReturnValue(true);
    }
  };

  it('compares selected standard materials side by side from ?m query parameter', async () => {
    setup({ m: 'epk-kaolin,om-4-ball-clay' });
    const fixture = TestBed.createComponent(MaterialComparePage);
    await settle(fixture);

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Compare raw clay & ceramic materials');
    expect(el.textContent).toContain('SiO₂');
    // Standard materials render routerLinks to their info pages
    expect(el.querySelector('a[href="/materials/epk-kaolin"]')).not.toBeNull();
  });

  it('falls back to default pair when ?m is absent, has one slug, or has only unknown slugs, and shows untranslated banner', async () => {
    // 1. Single slug ?m=epk-kaolin pairs with grolleg-china-clay; untranslated language shows guide-note
    setup({ m: 'epk-kaolin' }, { language: 'zz' });
    const single = TestBed.createComponent(MaterialComparePage);
    await settle(single);
    expect(text(single, '.guide-note')).toContain('not translated');
    const selects1 = single.nativeElement.querySelectorAll('select') as NodeListOf<HTMLSelectElement>;
    expect(selects1[0]!.value).toBe('epk-kaolin');
    expect(selects1[1]!.value).toBe('grolleg-china-clay');
    single.destroy();

    // 2. Single slug ?m=grolleg-china-clay pairs with epk-kaolin, and a non-default material pairs with its own substitute/replaces target
    TestBed.resetTestingModule();
    setup({ m: 'grolleg-china-clay' });
    const second = TestBed.createComponent(MaterialComparePage);
    await settle(second);
    const selects2 = second.nativeElement.querySelectorAll('select') as NodeListOf<HTMLSelectElement>;
    expect(selects2[0]!.value).toBe('grolleg-china-clay');
    expect(selects2[1]!.value).toBe('epk-kaolin');
    second.destroy();

    TestBed.resetTestingModule();
    setup({ m: 'custer-spar' });
    const spar = TestBed.createComponent(MaterialComparePage);
    await settle(spar);
    const sparSelects = spar.nativeElement.querySelectorAll('select') as NodeListOf<HTMLSelectElement>;
    expect(sparSelects[0]!.value).toBe('custer-spar');
    expect(sparSelects[1]!.value).toBe('g-200-eu-feldspar');
    spar.destroy();

    TestBed.resetTestingModule();
    setup({ m: 'silica' });
    const noSubs = TestBed.createComponent(MaterialComparePage);
    await settle(noSubs);
    const noSubsSelects = noSubs.nativeElement.querySelectorAll('select') as NodeListOf<HTMLSelectElement>;
    expect(noSubsSelects[0]!.value).toBe('silica');
    expect(noSubsSelects[1]!.value).toBe('epk-kaolin');
    noSubs.destroy();

    // 3. Unknown slug only & signed-in /materials/getAll failure falls back cleanly to default pair
    TestBed.resetTestingModule();
    setup({ m: 'does-not-exist' }, { signedIn: true });
    const unknown = TestBed.createComponent(MaterialComparePage);
    await unknown.whenStable();
    httpMock()
      .expectOne(API + '/materials/getAll')
      .flush(null, { status: 500, statusText: 'Server Error' });
    await settle(unknown);
    const selects3 = unknown.nativeElement.querySelectorAll('select') as NodeListOf<HTMLSelectElement>;
    expect(selects3[0]!.value).toBe('epk-kaolin');
    expect(selects3[1]!.value).toBe('grolleg-china-clay');
  });

  it('adds up to 4 slots, removes slots, compares custom own:<id> materials, flags differing cones, formats +/- deltas, and handles empty sheet/oxides', async () => {
    setup({}, { signedIn: true });
    const replaceSpy = vi.spyOn(TestBed.inject(Location), 'replaceState');
    const fixture = TestBed.createComponent(MaterialComparePage);
    await fixture.whenStable();
    answer('/materials/getAll', [OWN_CONE6, OWN_CONE10, BLANK_GUM_A, BLANK_GUM_B]);
    await settle(fixture);

    const root = fixture.nativeElement as HTMLElement;
    const page = fixture.componentInstance as unknown as {
      addSlot(): void;
      removeSlot(index: number): void;
      setSlot(index: number, value: string): void;
      fieldLabel(field: string): string;
    };

    // Guard when trying to remove below 2 slots
    page.removeSlot(0);
    await settle(fixture);
    expect(root.querySelectorAll('.compare-slot').length).toBe(2);

    // Unknown fieldLabel fallback returns raw field key
    expect(page.fieldLabel('customUnknownMetric')).toBe('customUnknownMetric');

    // Add 3rd and 4th slots up to MAX_ITEMS=4
    const addBtn = () => root.querySelector('button.btn-outline-primary') as HTMLButtonElement | null;
    expect(addBtn()).not.toBeNull();
    addBtn()!.click();
    await settle(fixture);
    expect(root.querySelectorAll('.compare-slot').length).toBe(3);

    addBtn()!.click();
    await settle(fixture);
    expect(root.querySelectorAll('.compare-slot').length).toBe(4);
    expect(addBtn()).toBeNull();

    // Guard when trying to add past MAX_ITEMS=4
    page.addSlot();
    await settle(fixture);
    expect(root.querySelectorAll('.compare-slot').length).toBe(4);

    // Select two own:<id> materials with different cones (Cone 6 vs Cone 10), a no-chemistry gum (null oxide cells), and a missing own id
    const selects = () => root.querySelectorAll('.compare-slot select') as NodeListOf<HTMLSelectElement>;
    selects()[0]!.value = 'own:own-c6';
    selects()[0]!.dispatchEvent(new Event('change'));
    selects()[1]!.value = 'own:own-c10';
    selects()[1]!.dispatchEvent(new Event('change'));
    selects()[2]!.value = 'own:gum-a';
    selects()[2]!.dispatchEvent(new Event('change'));
    await settle(fixture);
    // Slot 3 gets an unresolved own key
    page.setSlot(3, 'own:deleted');
    await settle(fixture);

    // URL sync omits own:<id> keys so query string is empty
    expect(replaceSpy).toHaveBeenLastCalledWith('/materials/compare');

    // Cones differ warning renders with '6, 10'
    const sheetPanel = root.querySelector('[aria-labelledby="compare-sheet-heading"]') as HTMLElement;
    expect(sheetPanel.textContent).toContain('different cones (6, 10)');
    // Custom materials render plain text headers (not standard material links)
    expect(sheetPanel.querySelector('thead a')).toBeNull();
    // Positive (+2.40) and negative (-2.30) deltas and missing '—' values render
    expect(sheetPanel.textContent).toContain('(+2.40)');
    expect(sheetPanel.textContent).toContain('(-2.30)');
    expect(sheetPanel.textContent).toContain('200 mesh');
    expect(sheetPanel.textContent).toContain('—');

    // Oxide table renders positive and negative deltas and '—' for missing oxides
    const oxidePanel = root.querySelector('[aria-labelledby="compare-oxides-heading"]') as HTMLElement;
    expect(oxidePanel.textContent).toContain('(+11.20)');
    expect(oxidePanel.textContent).toContain('(-3.70)');
    expect(oxidePanel.textContent).toContain('—');

    // Remove slots 3 and 2 via remove buttons, leaving 2 slots
    const removeBtns = () => root.querySelectorAll('.slot-row button') as NodeListOf<HTMLButtonElement>;
    expect(removeBtns().length).toBe(4);
    removeBtns()[3]!.click();
    await settle(fixture);
    removeBtns()[2]!.click();
    await settle(fixture);
    expect(root.querySelectorAll('.compare-slot').length).toBe(2);

    // Selecting materials with no physical sheet and no oxides renders noSheetData & noOxides messages
    selects()[0]!.value = 'own:gum-a';
    selects()[0]!.dispatchEvent(new Event('change'));
    selects()[1]!.value = 'own:gum-b';
    selects()[1]!.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(text(fixture, '[aria-labelledby="compare-sheet-heading"]')).toContain(
      'None of the selected materials have physical sheet figures yet.'
    );
    expect(text(fixture, '[aria-labelledby="compare-oxides-heading"]')).toContain(
      'None of the selected materials have oxide analyses to compare.'
    );

    // Selecting 1 standard material and clearing slot 1 syncs ?m=epk-kaolin and hides comparison panels (< 2 selected)
    selects()[0]!.value = 'epk-kaolin';
    selects()[0]!.dispatchEvent(new Event('change'));
    selects()[1]!.value = '';
    selects()[1]!.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(replaceSpy).toHaveBeenLastCalledWith('/materials/compare?m=epk-kaolin');
    expect(root.querySelector('[aria-labelledby="compare-sheet-heading"]')).toBeNull();
  });
});
