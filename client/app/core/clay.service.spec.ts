import { TestBed } from '@angular/core/testing';
import { API, httpMock, testProviders } from '../testing/test-providers';
import { ClayService, cleanClayForSave } from './clay.service';
import type { Additive, Clay, RecipeMaterial } from './models';
import { PendingClayService } from './pending-clay.service';

describe('cleanClayForSave', () => {
  it('strips computed fields and leaves clays without materials or additives intact', () => {
    const original = {
      _id: 'c1',
      name: 'B-Mix 5',
      kind: 'clay body' as const,
      computed: { siAlRatio: 5.4 }
    };
    const cleaned = cleanClayForSave(original as Clay);
    expect('computed' in cleaned).toBe(false);
    expect(cleaned).toEqual({
      _id: 'c1',
      name: 'B-Mix 5',
      kind: 'clay body'
    });
    expect(original.computed).toEqual({ siAlRatio: 5.4 });
  });

  it('normalizes materials with and without optional metadata, chemistry defaults, traits, and sheet density', () => {
    const fullMaterial: RecipeMaterial = {
      _id: 'm1',
      name: 'EPK Kaolin',
      amount: '45',
      category: 'clay',
      ownedBy: 'Standard',
      fields: [
        { name: 'Al2O3', amount: 37.5 },
        { name: 'SiO2', amount: 45.7 }
      ],
      percentmole: 'molecular',
      loi: 13.8,
      molecularweight: 258.16,
      traits: { materialClass: 'kaolin', calcined: false },
      sheet: { density: 2.62, absorption: 11.2, mesh: '325' },
      manufacturer: 'Edgar Minerals',
      notes: 'Trimmed out on save'
    };

    const minimalMaterial = {
      name: 'Custom Grog',
      amount: '15',
      fields: undefined,
      percentmole: undefined,
      loi: null,
      sheet: { absorption: 4.0 }
    } as unknown as RecipeMaterial;

    const zeroMwMaterial: RecipeMaterial = {
      name: 'Zero MW Silica',
      amount: '40',
      fields: [{ name: 'SiO2', amount: 100 }],
      percentmole: 'percent',
      loi: 0,
      molecularweight: 0
    };

    const cleaned = cleanClayForSave({
      name: 'Porcelain Body',
      materials: [fullMaterial, minimalMaterial, zeroMwMaterial]
    });

    expect(cleaned.materials).toEqual([
      {
        _id: 'm1',
        name: 'EPK Kaolin',
        amount: '45',
        category: 'clay',
        ownedBy: 'Standard',
        fields: [
          { name: 'Al2O3', amount: 37.5 },
          { name: 'SiO2', amount: 45.7 }
        ],
        percentmole: 'molecular',
        loi: 13.8,
        molecularweight: 258.16,
        traits: { materialClass: 'kaolin', calcined: false },
        sheet: { density: 2.62 }
      },
      {
        name: 'Custom Grog',
        amount: '15',
        fields: [],
        percentmole: 'percent',
        loi: 0
      },
      {
        name: 'Zero MW Silica',
        amount: '40',
        fields: [{ name: 'SiO2', amount: 100 }],
        percentmole: 'percent',
        loi: 0,
        molecularweight: 0
      }
    ]);
  });

  it('normalizes additives with and without optional metadata, unit, fields, percentmole, and loi', () => {
    const fullAdditive: Additive = {
      _id: 'a1',
      name: 'Red Iron Oxide',
      amount: '2',
      unit: 'percent',
      category: 'colorant',
      ownedBy: 'Standard',
      fields: [{ name: 'Fe2O3', amount: 95 }],
      percentmole: 'percent',
      loi: 1.5,
      notes: 'Trimmed out on save'
    };

    const minimalAdditive = {
      name: 'CMC Gum',
      amount: '0.5',
      fields: undefined
    } as unknown as Additive;

    const zeroLoiAdditive: Additive = {
      name: 'Macaloid',
      amount: '1',
      fields: [],
      loi: 0
    };

    const cleaned = cleanClayForSave({
      name: 'Colored Slip',
      additives: [fullAdditive, minimalAdditive, zeroLoiAdditive]
    });

    expect(cleaned.additives).toEqual([
      {
        _id: 'a1',
        name: 'Red Iron Oxide',
        amount: '2',
        unit: 'percent',
        category: 'colorant',
        ownedBy: 'Standard',
        fields: [{ name: 'Fe2O3', amount: 95 }],
        percentmole: 'percent',
        loi: 1.5
      },
      {
        name: 'CMC Gum',
        amount: '0.5',
        fields: []
      },
      {
        name: 'Macaloid',
        amount: '1',
        fields: [],
        loi: 0
      }
    ]);
  });
});

describe('ClayService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: testProviders() });
  });

  afterEach(() => {
    httpMock().verify();
  });

  it('fetches all saved clays via GET /clays/getAll', async () => {
    const service = TestBed.inject(ClayService);
    const pending = service.getAll();
    httpMock()
      .expectOne({ method: 'GET', url: API + '/clays/getAll' })
      .flush([{ _id: 'c1', name: 'Studio Stoneware' }]);

    expect(await pending).toEqual([{ _id: 'c1', name: 'Studio Stoneware' }]);
  });

  it('cleans a clay payload before creating via POST /clays/create', async () => {
    const service = TestBed.inject(ClayService);
    const draft = {
      name: 'New Porcelain',
      computed: { loi: 6.2 },
      materials: [
        {
          _id: 'm1',
          name: 'Silica',
          amount: '25',
          fields: [{ name: 'SiO2', amount: 100 }],
          percentmole: 'percent' as const,
          loi: 0,
          notes: 'Strip extra fields'
        }
      ]
    };

    const creating = service.create(draft as Clay);
    const req = httpMock().expectOne({ method: 'POST', url: API + '/clays/create' });
    expect(req.request.body).toEqual({
      name: 'New Porcelain',
      materials: [
        {
          _id: 'm1',
          name: 'Silica',
          amount: '25',
          fields: [{ name: 'SiO2', amount: 100 }],
          percentmole: 'percent',
          loi: 0
        }
      ]
    });
    req.flush({ ...req.request.body, _id: 'c-new', rev: 0 });

    expect(await creating).toEqual({
      _id: 'c-new',
      rev: 0,
      name: 'New Porcelain',
      materials: [
        {
          _id: 'm1',
          name: 'Silica',
          amount: '25',
          fields: [{ name: 'SiO2', amount: 100 }],
          percentmole: 'percent',
          loi: 0
        }
      ]
    });
  });

  it('updates a clay via PUT /clays/change/:id both with and without rev/updatedAt in the server response', async () => {
    const service = TestBed.inject(ClayService);
    const clayWithComputed = {
      name: 'Updated Stoneware',
      kind: 'clay body' as const,
      computed: { temp: true }
    };

    const withMeta = service.update('c1', clayWithComputed as Clay);
    const put1 = httpMock().expectOne({ method: 'PUT', url: API + '/clays/change/c1' });
    expect(put1.request.body).toEqual({ name: 'Updated Stoneware', kind: 'clay body' });
    put1.flush({ code: 'record-updated', rev: 3, updatedAt: '2026-12-09T10:30:00.000Z' });
    expect(await withMeta).toEqual({
      _id: 'c1',
      name: 'Updated Stoneware',
      kind: 'clay body',
      rev: 3,
      updatedAt: '2026-12-09T10:30:00.000Z'
    });

    const withoutMeta = service.update('c2', { name: 'Plain Update' });
    const put2 = httpMock().expectOne({ method: 'PUT', url: API + '/clays/change/c2' });
    put2.flush({});
    expect(await withoutMeta).toEqual({
      _id: 'c2',
      name: 'Plain Update'
    });

    const nullRes = service.update('c3', { name: 'Null Reply' });
    const put3 = httpMock().expectOne({ method: 'PUT', url: API + '/clays/change/c3' });
    put3.flush(null);
    expect(await nullRes).toEqual({
      _id: 'c3',
      name: 'Null Reply'
    });
  });

  it('removes a clay via DELETE /clays/delete/:id', async () => {
    const service = TestBed.inject(ClayService);
    const removing = service.remove({ _id: 'c9', name: 'Old Reclaim' });
    httpMock()
      .expectOne({ method: 'DELETE', url: API + '/clays/delete/c9' })
      .flush({ trashId: 't-c9' });

    expect(await removing).toEqual({ trashId: 't-c9' });
  });
});

describe('PendingClayService', () => {
  const DRAFT_KEY = 'gcPendingClay';

  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it('starts empty when sessionStorage has no pending clay draft', () => {
    const service = new PendingClayService();
    expect(service.peek()).toBeNull();
    expect(service.take()).toBeNull();
  });

  it('stores a cloned draft with put, persists to sessionStorage, peeks without clearing, and takes once', () => {
    const service = new PendingClayService();
    const input: Partial<Clay> = {
      name: 'Shrinkage Handoff',
      sheet: { totalShrinkage: 12.5 }
    };

    service.put(input);
    input.name = 'Mutated After Put';

    expect(service.peek()).toEqual({
      name: 'Shrinkage Handoff',
      sheet: { totalShrinkage: 12.5 }
    });
    expect(sessionStorage.getItem(DRAFT_KEY)).not.toBeNull();

    // A fresh service instance (as after a sign-in redirect) restores the draft from sessionStorage.
    const reloaded = new PendingClayService();
    expect(reloaded.peek()).toEqual({
      name: 'Shrinkage Handoff',
      sheet: { totalShrinkage: 12.5 }
    });

    expect(reloaded.take()).toEqual({
      name: 'Shrinkage Handoff',
      sheet: { totalShrinkage: 12.5 }
    });
    expect(reloaded.peek()).toBeNull();
    expect(reloaded.take()).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();
  });

  it('discards corrupt, null, missing-timestamp, expired, or clay-less sessionStorage entries', () => {
    sessionStorage.setItem(DRAFT_KEY, '{not-valid-json');
    expect(new PendingClayService().peek()).toBeNull();

    sessionStorage.setItem(DRAFT_KEY, 'null');
    expect(new PendingClayService().peek()).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();

    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ clay: { name: 'Bad Timestamp' }, at: 'bad' }));
    expect(new PendingClayService().peek()).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();

    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ clay: { name: 'Expired Draft' }, at: Date.now() - 31 * 60 * 1000 })
    );
    expect(new PendingClayService().peek()).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();

    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ at: Date.now() }));
    expect(new PendingClayService().peek()).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();
  });

  it('keeps the draft in memory when sessionStorage throws or is undefined', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    const blocked = new PendingClayService();
    blocked.put({ name: 'Blocked Storage Clay' });
    expect(blocked.peek()).toEqual({ name: 'Blocked Storage Clay' });
    expect(blocked.take()).toEqual({ name: 'Blocked Storage Clay' });
    expect(blocked.peek()).toBeNull();

    vi.restoreAllMocks();
    vi.stubGlobal('sessionStorage', undefined);
    const memoryOnly = new PendingClayService();
    expect(memoryOnly.peek()).toBeNull();
    memoryOnly.put({ name: 'SSR Memory Clay' });
    expect(memoryOnly.peek()).toEqual({ name: 'SSR Memory Clay' });
    expect(memoryOnly.take()).toEqual({ name: 'SSR Memory Clay' });
    expect(memoryOnly.take()).toBeNull();
  });
});
