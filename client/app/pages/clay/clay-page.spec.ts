import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import type { Clay, Firing, Material, Recipe } from '../../core/models';
import { PendingClayService } from '../../core/pending-clay.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { API, httpMock, settle, testProviders, text } from '../../testing/test-providers';
import { ClayPage } from './clay-page';

const KAOLIN: Material = {
  _id: 'm-epk',
  name: 'EPK Kaolin',
  category: 'clay',
  traits: { materialClass: 'kaolin' },
  percentmole: 'percent',
  loi: 13.8,
  sheet: { density: 2.62 },
  fields: [
    { name: 'Al2O3', amount: 37.5 },
    { name: 'SiO2', amount: 45.7 },
    { name: 'Fe2O3', amount: 0.8 },
    { name: 'TiO2', amount: 0.4 }
  ]
};

const BALL_CLAY: Material = {
  _id: 'm-om4',
  name: 'OM4 Ball Clay',
  category: 'clay',
  traits: { materialClass: 'ball clay' },
  percentmole: 'percent',
  loi: 11.0,
  fields: [
    { name: 'Al2O3', amount: 29.0 },
    { name: 'SiO2', amount: 54.0 },
    { name: 'TiO2', amount: 1.5 }
  ]
};

const FELDSPAR: Material = {
  _id: 'm-spar',
  name: 'Custer Feldspar',
  category: 'feldspar',
  traits: { materialClass: 'feldspar' },
  percentmole: 'percent',
  loi: 0.3,
  fields: [
    { name: 'K2O', amount: 10.0 },
    { name: 'Na2O', amount: 3.0 },
    { name: 'Al2O3', amount: 17.0 },
    { name: 'SiO2', amount: 68.5 }
  ]
};

const SILICA: Material = {
  _id: 'm-sil',
  name: 'Silica',
  category: 'silica',
  traits: { materialClass: 'silica' },
  percentmole: 'percent',
  loi: 0,
  fields: [{ name: 'SiO2', amount: 100 }]
};

const BENTONITE: Material = {
  _id: 'm-bent',
  name: 'Bentonite',
  traits: { materialClass: 'plasticizer' },
  percentmole: 'percent',
  loi: 8.0,
  fields: [
    { name: 'SiO2', amount: 62.0 },
    { name: 'Al2O3', amount: 20.0 },
    { name: 'MgO', amount: 3.0 }
  ]
};

const WHITING: Material = {
  _id: 'm-whit',
  name: 'Whiting',
  percentmole: 'percent',
  loi: 44.0,
  fields: [{ name: 'CaO', amount: 56.0 }]
};

const PAPER_PULP: Material = {
  _id: 'm-pulp',
  name: 'Paper Pulp',
  percentmole: 'percent',
  loi: 100,
  fields: []
};

interface BootOptions {
  clays?: Clay[];
  recipes?: Recipe[];
  firings?: Firing[];
  stdMaterials?: Material[];
  myMaterials?: Material[];
  query?: Record<string, string>;
  pendingDraft?: Partial<Clay>;
  language?: string;
  trial?: boolean;
  failInit?: boolean;
  shareReply?: { shared: boolean; createdAt?: string; includeNotes?: boolean } | 'error' | 'skip';
}

type PageAccess = Record<string, any>;

describe('ClayPage', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    httpMock().verify();
    localStorage.clear();
    sessionStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  async function boot(opts: BootOptions = {}) {
    if (opts.trial) {
      localStorage.setItem('session', 'trial');
      localStorage.setItem(
        'trial',
        JSON.stringify({ name: 'Trial Potter', expiresAt: new Date(Date.now() + 86_400_000).toISOString() })
      );
    }

    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(opts.query ?? {}) } } },
        ...(opts.language ? [{ provide: PAGE_LANGUAGE, useValue: opts.language }] : [])
      ]
    });

    if (opts.pendingDraft) {
      TestBed.inject(PendingClayService).put(opts.pendingDraft);
    }

    const fixture = TestBed.createComponent(ClayPage);
    fixture.detectChanges();

    if (opts.failInit) {
      const serverErr = { status: 500, statusText: 'Server Error' };
      httpMock()
        .expectOne(API + '/clays/getAll')
        .flush({}, serverErr);
      httpMock()
        .expectOne(API + '/recipe/getAll')
        .flush({}, serverErr);
      httpMock()
        .expectOne(API + '/firing/getAll')
        .flush({}, serverErr);
      httpMock()
        .expectOne(API + '/materials/getStandard')
        .flush({}, serverErr);
      httpMock()
        .expectOne(API + '/materials/getAll')
        .flush({}, serverErr);
      await settle(fixture);
    } else {
      const clays = opts.clays ?? [];
      httpMock()
        .expectOne(API + '/clays/getAll')
        .flush(clays);
      httpMock()
        .expectOne(API + '/recipe/getAll')
        .flush(opts.recipes ?? []);
      httpMock()
        .expectOne(API + '/firing/getAll')
        .flush(opts.firings ?? []);
      httpMock()
        .expectOne(API + '/materials/getStandard')
        .flush(opts.stdMaterials ?? []);
      httpMock()
        .expectOne(API + '/materials/getAll')
        .flush(opts.myMaterials ?? []);

      await settle();

      const idParam = opts.query?.['id'];
      const expectedLoaded = opts.pendingDraft ? undefined : idParam ? clays.find((c) => c._id === idParam) : clays[0];

      if (expectedLoaded?._id && !opts.trial && opts.shareReply !== 'skip') {
        const shareReq = httpMock().expectOne(API + '/share/clay/' + expectedLoaded._id);
        if (opts.shareReply === 'error') {
          shareReq.flush({}, { status: 500, statusText: 'Server Error' });
        } else {
          shareReq.flush(opts.shareReply ?? { shared: false });
        }
      }

      await settle(fixture);
    }

    const el = fixture.nativeElement as HTMLElement;
    const page = fixture.componentInstance as unknown as PageAccess;
    return { fixture, el, page };
  }

  async function typeIn(
    fixture: ComponentFixture<ClayPage>,
    target: HTMLInputElement | HTMLTextAreaElement,
    value: string
  ): Promise<void> {
    target.value = value;
    target.dispatchEvent(new Event('input'));
    await settle(fixture);
  }

  async function pickIn(fixture: ComponentFixture<ClayPage>, select: HTMLSelectElement, value: string): Promise<void> {
    const match = [...select.options].find(
      (o) => o.value === value || o.value.endsWith(': ' + value) || o.textContent?.trim() === value
    );
    if (!match) throw new Error(`Option "${value}" not found in select#${select.id}`);
    select.value = match.value;
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
  }

  function findButton(root: HTMLElement, label: string): HTMLButtonElement {
    const btn = [...root.querySelectorAll('button')].find((b) => b.textContent?.trim() === label);
    if (!btn) throw new Error(`Button "${label}" not found`);
    return btn;
  }

  describe('ngOnInit flows', () => {
    it('loads clays and saves a name-only studio clay without requiring a material recipe', async () => {
      const { fixture, el } = await boot();

      const nameInput = el.querySelector<HTMLInputElement>('#clay-name')!;
      await typeIn(fixture, nameInput, 'Studio Reclaim');

      const saveBtn = el.querySelector<HTMLButtonElement>('#clay-save-btn')!;
      saveBtn.click();

      const createReq = httpMock().expectOne(API + '/clays/create');
      expect(createReq.request.body.name).toBe('Studio Reclaim');
      createReq.flush({ _id: 'c1', name: 'Studio Reclaim', kind: 'clay body', rev: 0 });
      await settle(fixture);

      expect(el.textContent).toContain('Clay saved.');
      expect(el.querySelector('.my-clays-list')?.textContent).toContain('Studio Reclaim');
    });

    it('consumes a pending clay draft handoff and marks the workspace dirty without loading myClays[0]', async () => {
      const { page } = await boot({
        clays: [{ _id: 'c1', name: 'Saved Clay' }],
        pendingDraft: { name: 'From Shrinkage Calc' }
      });

      expect(page['draft']().name).toBe('From Shrinkage Calc');
      expect(page['draft']()._id).toBeUndefined();
      expect(page['dirty']()).toBe(true);
      expect(TestBed.inject(PendingClayService).peek()).toBeNull();
    });

    it('selects the clay matching ?id=<clayId> when found, including all nested arrays and sheets', async () => {
      const fullClay: Clay = {
        _id: 'c2',
        name: 'Porcelain #2',
        kind: 'casting slip',
        bodyClass: 'porcelain',
        firedAt: { scale: 'orton', low: '9', high: '10', atmospheres: ['reduction'] },
        sheet: { totalShrinkage: 13.5, absorption: 0.4 },
        targets: { absorption: { max: 0.5 } },
        bars: [{ cone: '10', mark: 100, fired: 86.5 }],
        materials: [{ ...KAOLIN, amount: '50' }],
        additives: [{ name: 'Macaloid', amount: '1', unit: 'percent', fields: [] }],
        slipSteps: [{ date: '2026-11-01', deflocculant: 0.3, water: 38 }]
      };

      const { page } = await boot({
        clays: [{ _id: 'c1', name: 'First Clay' }, fullClay],
        query: { id: 'c2' },
        shareReply: { shared: true, includeNotes: true }
      });

      expect(page['draft']()._id).toBe('c2');
      expect(page['draft']().name).toBe('Porcelain #2');
      expect(page['draft']().additives).toHaveLength(1);
      expect(page['dirty']()).toBe(false);
      expect(page['shareStatus']()).toEqual({ shared: true, includeNotes: true });
    });

    it('keeps a blank draft when ?id=<clayId> is not found among saved clays', async () => {
      const { page } = await boot({
        clays: [{ _id: 'c1', name: 'First Clay' }],
        query: { id: 'missing-id' }
      });

      expect(page['draft']()._id).toBeUndefined();
      expect(page['draft']().name).toBe('');
    });

    it('loads the first clay by default, tolerates share-status fetch failure, and skips share fetch without _id', async () => {
      const first = await boot({
        clays: [{ _id: 'c1', name: 'Default First' }],
        shareReply: 'error'
      });
      expect(first.page['draft']()._id).toBe('c1');
      expect(first.page['shareStatus']()).toBeNull();
      first.fixture.destroy();

      localStorage.clear();
      TestBed.resetTestingModule();
      const withoutId = await boot({
        clays: [{ name: 'Id-less Clay' }]
      });
      expect(withoutId.page['draft']().name).toBe('Id-less Clay');
      expect(withoutId.page['shareStatus']()).toBeNull();
    });

    it('falls back to empty collections when initial API requests fail', async () => {
      const { fixture, page } = await boot({ failInit: true });

      expect(page['myClays']()).toEqual([]);
      expect(page['recipes']()).toEqual([]);
      expect(page['firings']()).toEqual([]);
      expect(page['availableMaterials']()).toEqual([]);
      expect(text(fixture, '.clay-sidebar')).toContain('No clays saved yet');
    });
  });

  describe('canLeave guard and beforeunload', () => {
    it('allows leaving when clean and consults globalThis.confirm (true, false, or absent) when dirty', async () => {
      const { fixture, el, page } = await boot({
        clays: [
          { _id: 'c1', name: 'Clay One' },
          { _id: 'c2', name: 'Clay Two' }
        ]
      });

      const cleanUnload = { preventDefault: vi.fn() } as unknown as BeforeUnloadEvent;
      page['onBeforeUnload'](cleanUnload);
      expect(cleanUnload.preventDefault).not.toHaveBeenCalled();
      expect(page['canLeave']()).toBe(true);

      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-name')!, 'Edited Clay One');
      expect(page['dirty']()).toBe(true);

      const dirtyUnload = { preventDefault: vi.fn() } as unknown as BeforeUnloadEvent;
      page['onBeforeUnload'](dirtyUnload);
      expect(dirtyUnload.preventDefault).toHaveBeenCalledTimes(1);

      const confirmSpy = vi.fn().mockReturnValue(false);
      vi.stubGlobal('confirm', confirmSpy);
      expect(page['canLeave']()).toBe(false);

      // Blocked navigation on both New studio clay and sidebar clay selection when confirm returns false.
      findButton(el, 'New studio clay').click();
      await settle(fixture);
      expect(page['draft']().name).toBe('Edited Clay One');

      const clayButtons = el.querySelectorAll<HTMLButtonElement>('.my-clay-btn');
      clayButtons[1]!.click();
      await settle(fixture);
      expect(page['draft']()._id).toBe('c1');

      // Allowed when confirm returns true.
      confirmSpy.mockReturnValue(true);
      clayButtons[1]!.click();
      httpMock()
        .expectOne(API + '/share/clay/c2')
        .flush({ shared: false });
      await settle(fixture);
      expect(page['draft']()._id).toBe('c2');
      expect(page['dirty']()).toBe(false);

      // Make dirty again, then verify absent confirm defaults to true and New studio clay resets.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-name')!, 'Dirty Two');
      vi.stubGlobal('confirm', undefined);
      expect(page['canLeave']()).toBe(true);
      findButton(el, 'New studio clay').click();
      await settle(fixture);
      expect(page['draft']()._id).toBeUndefined();
      expect(page['draft']().name).toBe('');
      expect(page['dirty']()).toBe(false);
    });
  });

  describe('sidebar filtering, standard clay picker, and 2-clay / reclaim mix estimator', () => {
    it('filters myClays across name, manufacturer, bodyClass, color, and grog and selects clays', async () => {
      const { fixture, el, page } = await boot({
        clays: [
          {
            _id: 'c1',
            name: 'B-Mix 5',
            manufacturer: 'Laguna',
            bodyClass: 'stoneware',
            color: 'Cream white',
            grog: 'Smooth',
            firedAt: { scale: 'orton', low: '5', high: '6' }
          },
          {
            _id: 'c2',
            name: 'Red Sculpture',
            manufacturer: 'Standard Ceramic',
            kind: 'slip',
            color: 'Brick red',
            grog: 'Coarse 35 mesh',
            firedAt: null
          },
          {
            name: 'Bare Reclaim',
            kind: undefined,
            firedAt: null
          }
        ]
      });

      expect(el.querySelectorAll('.my-clay-btn')).toHaveLength(3);
      expect(el.querySelector('.my-clays-list')?.textContent).toContain('Stoneware');
      expect(el.querySelector('.my-clays-list')?.textContent).toContain('cone 5–6');
      expect(el.querySelector('.my-clays-list')?.textContent).toContain('Slip');

      const filterInput = el.querySelector<HTMLInputElement>('#my-clays-filter')!;
      await typeIn(fixture, filterInput, 'coarse 35');
      expect(el.querySelectorAll('.my-clay-btn')).toHaveLength(1);
      expect(el.querySelector('.my-clay-name')?.textContent).toBe('Red Sculpture');

      await typeIn(fixture, filterInput, 'laguna');
      expect(el.querySelectorAll('.my-clay-btn')).toHaveLength(1);
      expect(el.querySelector('.my-clay-name')?.textContent).toBe('B-Mix 5');

      await typeIn(fixture, filterInput, 'zzznomatch');
      expect(el.querySelectorAll('.my-clay-btn')).toHaveLength(0);
      expect(el.querySelector('.clay-sidebar')?.textContent).toContain('No clays saved yet');

      await typeIn(fixture, filterInput, '');
      expect(el.querySelectorAll('.my-clay-btn')).toHaveLength(3);

      // Selecting the id-less clay updates draft without issuing a share status call.
      el.querySelectorAll<HTMLButtonElement>('.my-clay-btn')[2]!.click();
      await settle(fixture);
      expect(page['draft']().name).toBe('Bare Reclaim');
    });

    it('clones a standard clay or starts a custom-named clay from the standard picker', async () => {
      const { fixture, el, page } = await boot();

      findButton(el, 'Add from Standard Clays').click();
      await settle(fixture);
      expect(el.querySelector('#clay-std-pick-heading')).not.toBeNull();

      // Close button hides the picker.
      findButton(el, 'Close').click();
      await settle(fixture);
      expect(el.querySelector('#clay-std-pick-heading')).toBeNull();

      // Re-open and pick the first rendered standard clay item.
      findButton(el, 'Add from Standard Clays').click();
      await settle(fixture);
      const firstStdBtn = el.querySelector<HTMLButtonElement>('.clay-picker-item')!;
      firstStdBtn.click();
      await settle(fixture);

      expect(page['showStandardPicker']()).toBe(false);
      expect(page['dirty']()).toBe(true);
      expect(page['draft']()._id).toBeUndefined();
      expect(page['draft']().name.length).toBeGreaterThan(0);

      // Re-open, type a custom name, and click the custom studio clay button.
      findButton(el, 'Add from Standard Clays').click();
      await settle(fixture);
      const searchInput = el.querySelector<HTMLInputElement>('#clay-ws-std-search')!;
      await typeIn(fixture, searchInput, 'Bucket Reclaim #3');

      const customBtn = el.querySelector<HTMLButtonElement>('.clay-picker-custom button')!;
      customBtn.click();
      await settle(fixture);

      expect(page['showStandardPicker']()).toBe(false);
      expect(page['draft']().name).toBe('Bucket Reclaim #3');
      expect(page['draft']().kind).toBe('clay body');
      expect(page['dirty']()).toBe(true);
    });

    it('estimates weighted 2-clay / reclaim mixes with full and partial sheet figures and applies them to draft', async () => {
      const { fixture, el, page } = await boot({
        clays: [
          {
            _id: 'c1',
            name: 'Buff Stoneware',
            bodyClass: 'stoneware',
            firedAt: { scale: 'orton', low: '5', high: '6' },
            sheet: { totalShrinkage: 12, absorption: 1.0 }
          },
          {
            _id: 'c2',
            name: 'Open Sculpture',
            bodyClass: 'sculpture or raku',
            firedAt: { scale: 'orton', low: '4', high: '8' },
            sheet: { totalShrinkage: 8, absorption: 5.0 }
          },
          {
            name: 'Unmeasured Scrap',
            firedAt: null,
            sheet: {}
          }
        ]
      });

      // Guard when estimate is null.
      page['useReclaimEstimate']();
      expect(page['draft']().name).toBe('Buff Stoneware');

      findButton(el, '2-clay / reclaim mix').click();
      await settle(fixture);
      expect(el.querySelector('#reclaim-mix-heading')).not.toBeNull();

      findButton(el, 'Close').click();
      await settle(fixture);
      expect(el.querySelector('#reclaim-mix-heading')).toBeNull();

      findButton(el, '2-clay / reclaim mix').click();
      await settle(fixture);

      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#mix-a')!, 'my:c1');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#mix-b')!, 'my:c2');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#mix-pct')!, '75');

      const est = page['reclaimEstimate']();
      expect(est).toEqual({
        name: '75% Buff Stoneware + 25% Open Sculpture',
        bodyClass: 'stoneware',
        firedAt: { scale: 'orton', low: '5', high: '6' },
        shrinkage: 11,
        absorption: 2
      });
      expect(el.textContent).toContain('Total shrinkage: 11.0%');
      expect(el.textContent).toContain('Water absorption: 2.0%');

      findButton(el, 'Start new clay from this mix').click();
      await settle(fixture);

      expect(page['showReclaimMix']()).toBe(false);
      expect(page['dirty']()).toBe(true);
      expect(page['draft']().name).toBe('75% Buff Stoneware + 25% Open Sculpture');
      expect(page['draft']().sheet).toEqual({ totalShrinkage: 11, absorption: 2 });

      // Mix where Clay A lacks bodyClass, firedAt, and sheet numbers: falls back to Clay B metadata and null metrics.
      findButton(el, '2-clay / reclaim mix').click();
      await settle(fixture);
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#mix-a')!, 'my:Unmeasured Scrap');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#mix-b')!, 'my:c2');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#mix-pct')!, '40');

      const partialEst = page['reclaimEstimate']();
      expect(partialEst).toEqual({
        name: '40% Unmeasured Scrap + 60% Open Sculpture',
        bodyClass: 'sculpture or raku',
        firedAt: { scale: 'orton', low: '4', high: '8' },
        shrinkage: null,
        absorption: null
      });

      findButton(el, 'Start new clay from this mix').click();
      await settle(fixture);
      expect(page['draft']().bodyClass).toBe('sculpture or raku');
      expect(page['draft']().sheet).toEqual({});
    });
  });

  describe('Tier 1: profile fields, TDS sheet, sizing calculator, boil check, and tested glazes', () => {
    it('edits and clears profile fields, TDS sheet inputs, high-iron flag, notes, and triggers print', async () => {
      const printSpy = vi.fn();
      vi.stubGlobal('print', printSpy);

      const { fixture, el, page } = await boot();

      // Verify kind fallback in template when draft().kind is undefined.
      page['patch']({ kind: undefined, firedAt: null });
      await settle(fixture);

      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-name')!, 'Dark Stoneware');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-kind')!, 'slip');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-kind')!, 'clay body');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-class')!, 'stoneware');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-forming')!, 'throwing');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-maker')!, 'Kentucky Mudworks');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-color')!, 'Dark brown');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-grog')!, 'Fine 80 mesh');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-cone-low')!, '5');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-cone-high')!, '7');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-shrink')!, '12.5');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-dry')!, '6.0');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-abs')!, '1.4');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-target-abs')!, '2.0');

      const highIron = el.querySelector<HTMLInputElement>('#clay-high-iron')!;
      highIron.click();
      await settle(fixture);

      await typeIn(fixture, el.querySelector<HTMLTextAreaElement>('#clay-notes')!, 'Bisque slowly to Cone 04.');

      expect(page['draft']()).toEqual(
        expect.objectContaining({
          name: 'Dark Stoneware',
          kind: 'clay body',
          bodyClass: 'stoneware',
          forming: 'throwing',
          manufacturer: 'Kentucky Mudworks',
          color: 'Dark brown',
          grog: 'Fine 80 mesh',
          firedAt: { scale: 'orton', low: '5', high: '7' },
          sheet: { totalShrinkage: 12.5, dryingShrinkage: 6, absorption: 1.4 },
          targets: { absorption: { max: 2 } },
          highIronOrMn: true,
          notes: 'Bisque slowly to Cone 04.'
        })
      );

      // Clear optional fields back to undefined.
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-class')!, '');
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-forming')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-maker')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-color')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-grog')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-cone-low')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-cone-high')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-shrink')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-dry')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-abs')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-target-abs')!, '');
      highIron.click();
      await settle(fixture);
      await typeIn(fixture, el.querySelector<HTMLTextAreaElement>('#clay-notes')!, '');

      expect(page['draft']().bodyClass).toBeUndefined();
      expect(page['draft']().forming).toBeUndefined();
      expect(page['draft']().manufacturer).toBeUndefined();
      expect(page['draft']().color).toBeUndefined();
      expect(page['draft']().grog).toBeUndefined();
      expect(page['draft']().firedAt).toEqual({ scale: 'orton', low: undefined, high: undefined });
      expect(page['draft']().sheet).toEqual({
        totalShrinkage: undefined,
        dryingShrinkage: undefined,
        absorption: undefined
      });
      expect(page['draft']().targets).toEqual({ absorption: undefined });
      expect(page['draft']().highIronOrMn).toBeUndefined();
      expect(page['draft']().notes).toBeUndefined();

      findButton(el, 'Print').click();
      expect(printSpy).toHaveBeenCalledTimes(1);
    });

    it('calculates throwing and lid wet sizes from fallback, TDS sheet shrinkage, and measured test bars', async () => {
      const { fixture, el, page } = await boot();

      // Fallback when neither bars nor sheet totalShrinkage exist.
      expect(page['effectiveShrinkage']()).toBeNull();
      expect(page['wsWet']()).toBeNull();
      expect(page['wsLid']()).toBeNull();
      expect(el.textContent).toContain('Add a sheet total shrinkage or a fired test bar');

      // TDS sheet shrinkage.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sheet-shrink')!, '12');
      expect(page['effectiveShrinkage']()).toEqual({ rate: 12, source: 'sheet' });
      expect(el.textContent).toContain('Using published / sheet total shrinkage (12.00%)');

      await typeIn(fixture, el.querySelector<HTMLInputElement>('#ws-target-fired')!, '15');
      expect(page['wsWet']()).toBeCloseTo(15 / 0.88, 3);

      await typeIn(fixture, el.querySelector<HTMLInputElement>('#ws-lid-gallery')!, '12');
      expect(page['wsLid']()!.galleryWet).toBeCloseTo(12 / 0.88, 3);
      expect(page['wsLid']()!.lidWet).toBeCloseTo(11.75 / 0.88, 3);

      // Zero inputs hide computed wet/lid readouts while shrinkage remains active.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#ws-target-fired')!, '0');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#ws-lid-gallery')!, '0');
      expect(page['wsWet']()).toBeNull();
      expect(page['wsLid']()).toBeNull();

      // Measured test bar shrinkage overrides TDS sheet shrinkage.
      page['patch']({
        bars: [
          { cone: '6', mark: 100, fired: 86 },
          { cone: '6', mark: 100, fired: 88 }
        ]
      });
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#ws-target-fired')!, '10');
      expect(page['effectiveShrinkage']()).toEqual({ rate: 13, source: 'measured' });
      expect(el.textContent).toContain('Using your measured test bars (13.00% avg total shrinkage)');
    });

    it('computes quick 2-weight boil absorption across tight, moderate, and porous ranges and logs as a test bar', async () => {
      const { fixture, el, page } = await boot();

      // Tight vitrified reading (< 1%).
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-cone')!, '8');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-dry')!, '80');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-wet')!, '80.32');
      expect(page['boilAbsorption']()).toBeCloseTo(0.4, 3);
      expect(el.textContent).toContain('0.40% Water absorption');

      // Moderate reading (~2.2%).
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-dry')!, '100');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-wet')!, '102.2');
      expect(page['boilAbsorption']()).toBeCloseTo(2.2, 3);

      // Porous reading (~8.5%).
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-wet')!, '108.5');
      expect(page['boilAbsorption']()).toBeCloseTo(8.5, 3);

      findButton(el, 'Log as test bar').click();
      await settle(fixture);
      expect(page['draft']().bars).toHaveLength(1);
      expect(page['draft']().bars![0]).toEqual(
        expect.objectContaining({ cone: '8', firedWeight: 100, soakedWeight: 108.5 })
      );
      expect(el.textContent).toContain('Boil check added as a test bar.');

      // Blank cone defaults to '6'.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-cone')!, '   ');
      findButton(el, 'Log as test bar').click();
      await settle(fixture);
      expect(page['draft']().bars![1]!.cone).toBe('6');

      // Invalid weights (soaked < dry or dry <= 0) hide absorption and guard logBoilAsBar.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-wet')!, '95');
      expect(page['boilAbsorption']()).toBeNull();
      page['logBoilAsBar']();
      expect(page['draft']().bars).toHaveLength(2);

      await typeIn(fixture, el.querySelector<HTMLInputElement>('#boil-dry')!, '0');
      expect(page['boilAbsorption']()).toBeNull();
      page['logBoilAsBar']();
      expect(page['draft']().bars).toHaveLength(2);
    });

    it('lists glazes tested on the clay matched by clayId, clayUuid, standardUuid, or clayName', async () => {
      const recipes: Recipe[] = [
        {
          _id: 'r-pass',
          title: 'Clear Liner',
          materials: [],
          coneResults: [
            {
              cone: '6',
              atmosphere: 'oxidation',
              summary: 'Glossy',
              clayFits: [
                { clayId: 'c1', clayName: 'Other Name', fitResult: 'passed', fitTest: 'bwiw', notes: '5 cycles clean' }
              ]
            },
            { cone: '5', summary: 'No fits array' }
          ]
        },
        {
          _id: 'r-craze',
          title: '',
          materials: [],
          coneResults: [
            {
              cone: '6',
              atmosphere: 'reduction',
              summary: 'Celadon',
              clayFits: [{ clayUuid: 'uuid-studio-1', clayName: 'X', fitResult: 'crazed', fitTest: 'iwct' }]
            }
          ]
        },
        {
          _id: 'r-shiver',
          title: 'High Silica Matte',
          materials: [],
          coneResults: [
            {
              cone: '10',
              summary: 'Matte',
              clayFits: [{ clayUuid: 'std-uuid-99', clayName: 'Y', fitResult: 'shivered' }]
            }
          ]
        },
        {
          _id: 'r-name',
          title: 'Amber Tenmoku',
          materials: [],
          coneResults: [
            {
              cone: '6',
              summary: 'Dark',
              clayFits: [
                { clayName: '  b-mix 5  ' },
                { clayId: 'other-id', clayName: 'Unrelated Clay', fitResult: 'passed' }
              ]
            }
          ]
        },
        {
          title: 'Unsaved Recipe Without Id',
          materials: [],
          coneResults: [{ cone: '6', summary: 'Skip', clayFits: [{ clayId: 'c1', clayName: 'B-Mix 5' }] }]
        },
        {
          _id: 'r-empty',
          title: 'No Cone Results',
          materials: []
        }
      ];

      // Blank draft returns no tested glazes.
      const empty = await boot({ recipes });
      expect(empty.page['testedGlazes']()).toEqual([]);
      expect(empty.el.textContent).toContain('No glaze recipes are linked to this clay yet.');
      empty.fixture.destroy();

      localStorage.clear();
      TestBed.resetTestingModule();
      const { el, page } = await boot({
        clays: [
          {
            _id: 'c1',
            uuid: 'uuid-studio-1',
            standardUuid: 'std-uuid-99',
            name: 'B-Mix 5'
          }
        ],
        recipes
      });

      const hits = page['testedGlazes']();
      expect(hits).toHaveLength(4);
      expect(hits.map((h: { recipeId: string; fitResult?: string }) => [h.recipeId, h.fitResult])).toEqual([
        ['r-pass', 'passed'],
        ['r-craze', 'crazed'],
        ['r-shiver', 'shivered'],
        ['r-name', undefined]
      ]);
      expect(el.textContent).toContain('Clear Liner');
      // Results and tests in words (the test by its short name), not their codes.
      expect(el.textContent).toContain('Passed');
      expect(el.textContent).toContain('Crazed');
      expect(el.textContent).toContain('Shivered');
      expect(el.textContent).toContain('BWIW');
      expect(el.textContent).not.toContain('bwiw');
      expect(el.textContent).toContain('5 cycles clean');
    });
  });

  describe('Tier 2: SHAB / ASTM C373 test bars, vitrification summary, and maturity range', () => {
    it('adds, edits, links firings, summarizes multi-cone vitrification & maturity, and removes bars', async () => {
      const firings: Firing[] = [
        { _id: 'f1', title: 'Glaze Kiln #12', date: '2026-11-01', fieldsIncluded: [], rows: [] },
        { _id: 'f2', title: '', date: '2026-11-05', fieldsIncluded: [], rows: [] },
        { _id: 'f3', title: '', fieldsIncluded: [], rows: [] }
      ];

      const { fixture, el, page } = await boot({ firings });

      // When firedAt.high is cleared, addBar defaults cone to '6'.
      page['patchFiredAt']('high', '');
      await settle(fixture);
      findButton(el, 'Add test bar').click();
      await settle(fixture);
      expect(page['draft']().bars![0]!.cone).toBe('6');

      // Add a second bar when firedAt.high is '8'.
      page['patchFiredAt']('high', '8');
      await settle(fixture);
      findButton(el, 'Add test bar').click();
      await settle(fixture);
      expect(page['draft']().bars).toHaveLength(2);
      expect(page['draft']().bars![1]!.cone).toBe('8');

      // Edit every input cell on bar 0 via DOM events.
      const tier2 = el.querySelectorAll('details.panel')[0]!;
      const barsTable = tier2.querySelector('table')!;
      const row0Inputs = barsTable.querySelectorAll<HTMLInputElement>('tbody tr:first-child input');
      const row0Select = barsTable.querySelector<HTMLSelectElement>('tbody tr:first-child select')!;

      await typeIn(fixture, row0Inputs[0]!, '5');
      await typeIn(fixture, row0Inputs[1]!, '120');
      await typeIn(fixture, row0Inputs[2]!, '113.4');
      await typeIn(fixture, row0Inputs[3]!, '105.6');
      await typeIn(fixture, row0Inputs[4]!, '50');
      await typeIn(fixture, row0Inputs[5]!, '50.75');
      await typeIn(fixture, row0Inputs[6]!, '28.5');
      await pickIn(fixture, row0Select, 'f1');

      const bar0 = page['draft']().bars![0]!;
      expect(bar0).toEqual(
        expect.objectContaining({
          cone: '5',
          mark: 120,
          dry: 113.4,
          fired: 105.6,
          firedWeight: 50,
          soakedWeight: 50.75,
          suspendedWeight: 28.5,
          firingId: 'f1'
        })
      );

      // Verify warpage/sag fields in computeBar as well.
      page['updateBar'](0, { span: 100, bow: 1.2, sag: 2.5 });
      const computed0 = page['computeBar'](page['draft']().bars![0]!);
      expect(computed0.totalShrinkage).toBeCloseTo(12, 2);
      expect(computed0.absorption).toBeCloseTo(1.5, 2);
      expect(computed0.porosity).toBeGreaterThan(0);

      // Unlink firingId back to undefined and clear bar 1 mark so bar 1 has absorption only, plus add a shrinkage-only bar & cone-less bar.
      await pickIn(fixture, row0Select, '');
      expect(page['draft']().bars![0]!.firingId).toBeUndefined();

      const row1Inputs = barsTable.querySelectorAll<HTMLInputElement>('tbody tr:nth-child(2) input');
      await typeIn(fixture, row1Inputs[1]!, '');
      await typeIn(fixture, row1Inputs[4]!, '60');
      await typeIn(fixture, row1Inputs[5]!, '60.3');

      page['patch']({
        bars: [...page['draft']().bars!, { cone: '04', mark: 100, fired: 93 }, { cone: '', mark: 100, fired: 90 }]
      });
      await settle(fixture);

      // Without targets, maturity() is null.
      expect(page['vitrificationPoints']()).toHaveLength(3);
      expect(page['maturity']()).toBeNull();

      // Set target absorption max (2.0%) so Cone 5 (1.5%) and Cone 8 (0.5%) fall inside maturity window.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-target-abs')!, '2.0');
      expect(page['maturity']()).toEqual({ low: '5', high: '8' });
      expect(tier2.textContent).toContain('Inside target window: Cone 5–8');

      // Also verify shrinkage-only targets and Seger Kegel ('sk') cone scale.
      page['patch']({
        firedAt: { scale: 'sk', low: '6a', high: '8' },
        targets: { shrinkage: { min: 10, max: 14 } }
      });
      await settle(fixture);
      expect(page['vitrificationPoints']().length).toBeGreaterThan(0);
      expect(page['maturity']()).not.toBeNull();

      // Remove a bar via the row delete button.
      const removeBtns = barsTable.querySelectorAll<HTMLButtonElement>('tbody button.text-danger');
      removeBtns[0]!.click();
      await settle(fixture);
      expect(page['draft']().bars).toHaveLength(3);
    });
  });

  describe('Tier 3: materials, batch scaling, chemistry, checks, water / slip SG, slipSteps, and baseClay', () => {
    it('links and clears baseClay across slip, engobe, casting slip, and terra sigillata kinds', async () => {
      const { fixture, el, page } = await boot({
        clays: [
          { _id: 'c-slip', name: 'White Slip', kind: 'slip', baseClay: { clayUuid: 'u-base', name: 'Base' } },
          { _id: 'c-base', uuid: 'u-base', name: 'Throwing Stoneware', kind: 'clay body' }
        ]
      });

      for (const kind of ['slip', 'engobe', 'casting slip', 'terra sigillata'] as const) {
        page['patch']({ kind });
        await settle(fixture);
        expect(page['isSlipOrEngobe']()).toBe(true);
      }

      const baseSelect = el.querySelector<HTMLSelectElement>('#clay-base-clay')!;
      // Current clay c-slip is excluded; c-base is offered.
      expect([...baseSelect.options].map((o) => o.textContent?.trim())).toEqual(['—', 'Throwing Stoneware']);

      await pickIn(fixture, baseSelect, 'c-base');
      expect(page['draft']().baseClay).toEqual({
        clayId: 'c-base',
        clayUuid: 'u-base',
        name: 'Throwing Stoneware'
      });

      await pickIn(fixture, baseSelect, '');
      expect(page['draft']().baseClay).toBeUndefined();
    });

    it('adds, scales, edits, and removes raw materials and computes body chemistry, makeup, and cautions', async () => {
      const { fixture, el, page } = await boot({
        stdMaterials: [KAOLIN, FELDSPAR, SILICA, BENTONITE, WHITING],
        myMaterials: [BALL_CLAY]
      });

      // Unknown material name is safely ignored.
      page['pickedMaterialName'].set('Nonexistent Mineral');
      page['addMaterialLine']();
      expect(page['draft']().materials).toEqual([]);

      const tier3 = el.querySelectorAll('details.panel')[1]!;
      const matSelect = tier3.querySelector<HTMLSelectElement>('.add-mat-row select')!;

      // Add EPK Kaolin via the UI picker.
      await pickIn(fixture, matSelect, 'EPK Kaolin');
      findButton(tier3 as HTMLElement, 'Add material').click();
      await settle(fixture);
      expect(page['draft']().materials).toHaveLength(1);

      // With amount 0 and batchGrams > 0, scaledGrams returns '0' and chemistry is null.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-batch-g')!, '1000');
      expect(page['scaledGrams']('0')).toBe('0');
      expect(page['bodyChemistry']()).toBeNull();

      // Add Feldspar and Bentonite, then enter parts to trigger porcelain & casting cautions.
      await pickIn(fixture, matSelect, 'Custer Feldspar');
      findButton(tier3 as HTMLElement, 'Add material').click();
      await settle(fixture);

      await pickIn(fixture, matSelect, 'Bentonite');
      findButton(tier3 as HTMLElement, 'Add material').click();
      await settle(fixture);

      const amountInputs = tier3.querySelectorAll<HTMLInputElement>('table tbody input[type="number"]');
      await typeIn(fixture, amountInputs[0]!, '70');
      await typeIn(fixture, amountInputs[1]!, '20');
      await typeIn(fixture, amountInputs[2]!, '10');

      expect(page['materialTotal']()).toBe(100);
      expect(page['scaledGrams']('70')).toBe('700.0');
      expect(page['scaledGrams'](undefined)).toBe('0.0');
      expect(tier3.textContent).toContain('700.0 g');

      // Trigger bodyChecks cautions: porcelain with 0% free silica, casting slip with high bentonite, high drying shrinkage.
      page['patch']({
        kind: 'casting slip',
        bodyClass: 'porcelain',
        sheet: { dryingShrinkage: 14 }
      });
      await settle(fixture);

      expect(page['bodyChemistry']()!.siAlRatio).not.toBeNull();
      expect(page['makeup']()!.plastic).toBe(80);
      expect(page['checks']().length).toBeGreaterThanOrEqual(3);
      expect(tier3.textContent).toContain('Calculated body chemistry');
      expect(tier3.textContent).toContain('SiO₂:Al₂O₃');
      expect(tier3.textContent).toContain('Makeup:');

      // Null amount update exercises nullish coercion branch, and removing lines works.
      page['updateMaterialAmount'](2, null as unknown as string);
      expect(page['draft']().materials![2]!.amount).toBe('');

      const removeBtns = tier3.querySelectorAll<HTMLButtonElement>('table tbody button.text-danger');
      removeBtns[2]!.click();
      await settle(fixture);
      expect(page['draft']().materials).toHaveLength(2);

      // Zero-alumina body (Whiting only) renders chemistry without SiO2:Al2O3 ratio.
      page['patch']({ materials: [{ ...WHITING, amount: '100' }] });
      await settle(fixture);
      expect(page['bodyChemistry']()!.siAlRatio).toBeNull();

      // Zero-oxide material (Paper Pulp) triggers calculateBody throw -> caught cleanly as null.
      page['patch']({ materials: [{ ...PAPER_PULP, amount: '25' }] });
      await settle(fixture);
      expect(page['bodyChemistry']()).toBeNull();
      expect(page['makeup']()).not.toBeNull();
    });

    it('converts plastic water (dry vs wet basis), target slip SG, SLIP_RANGES, and slip mixing steps', async () => {
      const { fixture, el, page } = await boot({ stdMaterials: [KAOLIN] });

      // Set water basis before amount is entered (covers undefined d.water fallback), then switch to dry and back to wet.
      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-water-basis')!, 'wet');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-water-amt')!, '22');
      expect(page['waterSummary']()).toContain('22.0% wet ≈ 28.2% dry');
      expect(page['waterSummary']()).toContain('Est. SG');

      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-water-basis')!, 'dry');
      expect(page['waterSummary']()).toContain('22.0% dry ≈ 18.0% wet');

      await pickIn(fixture, el.querySelector<HTMLSelectElement>('#clay-water-basis')!, 'wet');

      // Wet basis >= 100% makes convertWaterBasis return null, covering fallback branch.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-water-amt')!, '100');
      expect(page['waterSummary']()).toContain('Est. SG');

      // Water without explicit basis defaults to 'dry', and body with materials uses bodySolidsSg.
      page['patch']({
        kind: 'casting slip',
        materials: [{ ...KAOLIN, amount: '100' }],
        water: { amount: 35 }
      });
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sg-target')!, '1.75');
      expect(page['waterSummary']()).toContain('35.0% dry');
      expect(page['waterSummary']()).toContain('SG 1.75 →');
      expect(page['waterSummary']()).toContain('Typical casting slip SG:');

      // Impossible SG target (> solids SG) hits waterPer100 === null branch; clearing resets water & sgTarget.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sg-target')!, '3.2');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-sg-target')!, '');
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-water-amt')!, '');
      expect(page['draft']().water).toBeUndefined();
      expect(page['draft']().sgTarget).toBeUndefined();

      // Add two slip steps, edit every column, verify totals & elapsed ageing days, then remove a step.
      findButton(el, 'Add deflocculation / slip step').click();
      findButton(el, 'Add deflocculation / slip step').click();
      await settle(fixture);
      expect(page['draft']().slipSteps).toHaveLength(2);

      const slipTable = el.querySelector('input[type="date"]')!.closest('table')!;
      const stepRows = slipTable.querySelectorAll('tbody tr');
      const row0Inputs = stepRows[0]!.querySelectorAll<HTMLInputElement>('input');
      const row1Inputs = stepRows[1]!.querySelectorAll<HTMLInputElement>('input');

      await typeIn(fixture, row0Inputs[0]!, '2026-11-01');
      await typeIn(fixture, row0Inputs[1]!, '0.35');
      await typeIn(fixture, row0Inputs[2]!, '38');
      await typeIn(fixture, row0Inputs[3]!, '1.76');
      await typeIn(fixture, row0Inputs[4]!, 'Initial Darvan 7');

      await typeIn(fixture, row1Inputs[0]!, '2026-11-05');
      await typeIn(fixture, row1Inputs[1]!, '0.05');
      await typeIn(fixture, row1Inputs[2]!, '2');

      expect(page['slipTotalsSummary']()).toContain('Deflocculant: 0.40');
      expect(page['slipTotalsSummary']()).toContain('Total water: 40.0');
      expect(page['slipTotalsSummary']()).toContain('4 d');

      // Invalid date and cleared numbers exercise undefined/null branches; negative initial water yields empty summary.
      page['updateSlipStep'](0, { date: '' });
      page['updateSlipStep'](1, { date: 'invalid-date' });
      await typeIn(fixture, row0Inputs[1]!, '');
      await typeIn(fixture, row1Inputs[1]!, '');
      await typeIn(fixture, row0Inputs[2]!, '');
      await typeIn(fixture, row1Inputs[2]!, '');
      await typeIn(fixture, row0Inputs[3]!, '');
      await typeIn(fixture, row0Inputs[4]!, '');
      page['patch']({ water: { amount: -1 } });
      await settle(fixture);
      expect(page['slipTotalsSummary']()).toBe('');

      const delStepBtn = slipTable.querySelector<HTMLButtonElement>('tbody tr button.text-danger')!;
      delStepBtn.click();
      await settle(fixture);
      expect(page['draft']().slipSteps).toHaveLength(1);
    });

    it('handles undefined optional sub-collections on draft when adding or removing items', async () => {
      const { page } = await boot({ stdMaterials: [KAOLIN] });

      page['patch']({
        bars: undefined,
        materials: undefined,
        slipSteps: undefined,
        sheet: undefined,
        targets: undefined,
        firedAt: null
      });

      expect(page['barsOpen']()).toBe(false);
      expect(page['recipeOpen']()).toBe(false);
      expect(page['effectiveShrinkage']()).toBeNull();
      expect(page['vitrificationPoints']()).toEqual([]);
      expect(page['materialTotal']()).toBe(0);
      expect(page['bodyChemistry']()).toBeNull();
      expect(page['makeup']()).toBeNull();
      expect(page['waterSummary']()).toBe('');
      expect(page['slipTotalsSummary']()).toBe('');

      page['patchSheet']('totalShrinkage', 'not-a-number');
      page['patchTargetAbsMax'](1.5);
      page['patchTargetAbsMax'](2.0);
      page['addBar']();
      page['patch']({ bars: undefined });
      page['logBoilAsBar']();
      page['patch']({ bars: undefined });
      page['updateBar'](0, { cone: '6' });
      page['patch']({ bars: undefined });
      page['removeBar'](0);

      page['pickedMaterialName'].set('EPK Kaolin');
      page['addMaterialLine']();
      page['patch']({ materials: undefined });
      page['updateMaterialAmount'](0, '10');
      page['patch']({ materials: undefined });
      page['removeMaterial'](0);

      page['addSlipStep']();
      page['patch']({ slipSteps: undefined });
      page['updateSlipStep'](0, { notes: 'test' });
      page['patch']({ slipSteps: undefined });
      page['removeSlipStep'](0);

      expect(page['draft']().targets?.absorption?.max).toBe(2);
    });
  });

  describe('saving, deleting, and read-only share links', () => {
    it('validates missing name, updates existing clays in place, and reports save errors', async () => {
      const { fixture, el, page } = await boot({
        clays: [
          { _id: 'c1', name: 'Stoneware One' },
          { _id: 'c2', name: 'Stoneware Two' }
        ]
      });

      // Missing name validation.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-name')!, '   ');
      el.querySelector<HTMLButtonElement>('#clay-save-btn')!.click();
      await settle(fixture);
      httpMock().expectNone(API + '/clays/change/c1');
      expect(el.textContent).toContain('Give this clay a name before saving.');

      // Update existing clay in place while keeping sibling clays untouched.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-name')!, 'Stoneware One v2');
      el.querySelector<HTMLButtonElement>('#clay-save-btn')!.click();
      const putReq = httpMock().expectOne({ method: 'PUT', url: API + '/clays/change/c1' });
      expect(putReq.request.body.name).toBe('Stoneware One v2');
      putReq.flush({ code: 'record-updated', rev: 2 });
      await settle(fixture);

      expect(page['dirty']()).toBe(false);
      expect(page['myClays']().map((c: Clay) => c.name)).toEqual(['Stoneware One v2', 'Stoneware Two']);
      expect(el.textContent).toContain('Clay saved.');

      // Save failure leaves dirty = true and displays error message.
      await typeIn(fixture, el.querySelector<HTMLInputElement>('#clay-name')!, 'Failing Update');
      el.querySelector<HTMLButtonElement>('#clay-save-btn')!.click();
      httpMock()
        .expectOne({ method: 'PUT', url: API + '/clays/change/c1' })
        .flush({ msg: 'Quota exceeded on clays' }, { status: 403, statusText: 'Forbidden' });
      await settle(fixture);

      expect(page['dirty']()).toBe(true);
      expect(el.textContent).toContain('Quota exceeded on clays');
    });

    it('moves the current clay to Trash (selecting next clay or empty draft) and handles delete errors', async () => {
      const { fixture, el, page } = await boot({
        clays: [
          { _id: 'c1', name: 'First Clay' },
          { _id: 'c2', name: 'Second Clay' }
        ]
      });

      // Delete failure shows error notice and preserves clay.
      findButton(el, 'Move to Trash').click();
      httpMock()
        .expectOne({ method: 'DELETE', url: API + '/clays/delete/c1' })
        .flush({}, { status: 500, statusText: 'Server Error' });
      await settle(fixture);
      expect(el.textContent).toContain('Could not move this clay to the Trash.');
      expect(page['myClays']()).toHaveLength(2);

      // Delete c1 succeeds and advances draft to c2.
      findButton(el, 'Move to Trash').click();
      httpMock()
        .expectOne({ method: 'DELETE', url: API + '/clays/delete/c1' })
        .flush({ trashId: 't1' });
      await settle(fixture);
      expect(el.textContent).toContain('Clay moved to the Trash.');
      expect(page['draft']()._id).toBe('c2');

      // Delete last clay c2 succeeds and resets draft to emptyClay().
      findButton(el, 'Move to Trash').click();
      httpMock()
        .expectOne({ method: 'DELETE', url: API + '/clays/delete/c2' })
        .flush({ trashId: 't2' });
      await settle(fixture);
      expect(page['myClays']()).toEqual([]);
      expect(page['draft']()._id).toBeUndefined();
      expect(page['draft']().name).toBe('');

      // Guard when draft has no _id.
      await page['removeCurrent']();
    });

    it('hides share links during a trial and creates, replaces, stops, and handles errors on share links', async () => {
      // Trial session hides share UI and skips loadShareStatus.
      const trialView = await boot({
        clays: [{ _id: 'c1', name: 'Trial Clay' }],
        trial: true
      });
      expect(trialView.el.textContent).not.toContain('Read-only share link');
      trialView.fixture.destroy();

      localStorage.clear();
      TestBed.resetTestingModule();
      const { fixture, el, page } = await boot({
        clays: [{ _id: 'c1', name: 'Shared Porcelain' }],
        language: 'de'
      });

      // Guards when draft has no _id.
      const savedDraft = page['draft']();
      page['draft'].set({ name: 'Unsaved' });
      await page['createShareLink']();
      await page['stopShareLink']();
      page['draft'].set(savedDraft);
      await settle(fixture);

      // Create share link -> renders localized URL with secret in # fragment and switches to Replace / Stop sharing.
      findButton(el, 'Create share link').click();
      const createReq = httpMock().expectOne({ method: 'POST', url: API + '/share/clay/c1' });
      expect(createReq.request.body).toEqual({ includeNotes: true });
      createReq.flush({
        shared: true,
        createdAt: '2026-12-09T12:00:00.000Z',
        includeNotes: true,
        secret: 'secret-token-xyz'
      });
      await settle(fixture);

      expect(page['shareUrl']()).toContain('/de/shared?kind=clay#secret-token-xyz');
      expect(el.querySelector<HTMLAnchorElement>('a[target="_blank"]')?.href).toContain(
        '/de/shared?kind=clay#secret-token-xyz'
      );

      // Replace share link without a secret returned keeps status updated without crashing.
      findButton(el, 'Replace share link').click();
      httpMock()
        .expectOne({ method: 'POST', url: API + '/share/clay/c1' })
        .flush({ shared: true });
      await settle(fixture);
      expect(page['shareStatus']()?.shared).toBe(true);

      // Create/replace share failure shows error notice.
      findButton(el, 'Replace share link').click();
      httpMock()
        .expectOne({ method: 'POST', url: API + '/share/clay/c1' })
        .flush({}, { status: 500, statusText: 'Server Error' });
      await settle(fixture);
      expect(el.textContent).toContain('Could not update the share link.');

      // Stop sharing failure shows error notice, then stop sharing success clears status & URL.
      findButton(el, 'Stop sharing').click();
      httpMock()
        .expectOne({ method: 'DELETE', url: API + '/share/clay/c1' })
        .flush({}, { status: 500, statusText: 'Server Error' });
      await settle(fixture);
      expect(page['shareStatus']()?.shared).toBe(true);

      findButton(el, 'Stop sharing').click();
      httpMock()
        .expectOne({ method: 'DELETE', url: API + '/share/clay/c1' })
        .flush({});
      await settle(fixture);
      expect(page['shareStatus']()).toEqual({ shared: false });
      expect(page['shareUrl']()).toBe('');
    });
  });
});
