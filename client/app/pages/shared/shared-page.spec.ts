import { TestBed } from '@angular/core/testing';
import { TestRequest } from '@angular/common/http/testing';
import { TranslocoService } from '@jsverse/transloco';
import { textKey } from '../../../../lib/regions/languages';
import { useCodedMessages } from '../../i18n/coded';
import { Material } from '../../core/models';
import { API, httpMock, settle, testProviders, text } from '../../testing/test-providers';
import { evaluate } from '../recipe/recipe-analysis';
import { SharedPage, SharedRecipe, secretIn } from './shared-page';

const SECRET = 'c'.repeat(43);
const WHITING: Material = {
  name: 'Whiting',
  percentmole: 'molecular',
  loi: 43.97,
  fields: [{ name: 'CaO', amount: 1 }]
};
const SILICA: Material = { name: 'Silica', percentmole: 'molecular', loi: 0, fields: [{ name: 'SiO2', amount: 1 }] };
const BENTONITE: Material = {
  name: 'Bentonite',
  fields: [{ name: 'SiO2', amount: 60 }],
  percentmole: 'percent',
  loi: 8
};
const SHARED: SharedRecipe = {
  title: 'Class clear',
  date: '2026-10-06',
  includeAdditives: true,
  materials: [
    { ...WHITING, amount: '20' },
    { ...SILICA, amount: '30' }
  ],
  // Borrows bentonite's chemistry by name, which the server sends with the recipe.
  additives: [{ name: 'Gum', amount: '1', unit: 'percent', fields: [], chemistryOf: 'Bentonite' }],
  notes: ['Fire to cone 6.'],
  borrowed: [BENTONITE]
};

describe('secretIn', () => {
  it('reads the secret after #', () => {
    expect(secretIn('#' + SECRET)).toBe(SECRET);
    expect(secretIn('')).toBe('');
  });
});

describe('SharedPage', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: testProviders() }));
  afterEach(() => {
    httpMock().verify();
    history.replaceState(null, '', location.pathname);
  });

  const open = async (hash: string, reply?: (req: TestRequest) => void) => {
    history.replaceState(null, '', location.pathname + hash);
    const fixture = TestBed.createComponent(SharedPage);
    await fixture.whenStable();
    if (reply) reply(httpMock().expectOne(API + '/shared/recipe'));
    await settle(fixture);
    return { fixture, root: fixture.nativeElement as HTMLElement };
  };

  it('opens the recipe by the secret, sent in a header and never in the address', async () => {
    let header: string | null = null;
    const { fixture, root } = await open('#' + SECRET, (req) => {
      header = req.request.headers.get('X-Share-Secret');
      expect(req.request.urlWithParams).not.toContain(SECRET);
      req.flush(SHARED);
    });
    expect(header).toBe(SECRET);
    expect(text(fixture, 'h1')).toBe('Class clear');
    expect(text(fixture, '.shared-table tbody')).toContain('Whiting');
    expect(text(fixture, '.shared-notes')).toContain('Fire to cone 6.');
    // The same unity formula as the owner's page, borrowed chemistry and all.
    const page = evaluate(SHARED.materials, SHARED.additives, {
      includeAdditives: true,
      chemistryOf: (name) => (name === 'Bentonite' ? BENTONITE : undefined)
    }).analysis!;
    expect(text(fixture, '.shared-chemistry')).toContain('SiO₂ : ' + page.uList['SiO2'].toFixed(3));
    expect(root.querySelector('gc-worked-calculation')).toBeNull();
  });

  it('shows the results by cone and atmosphere when the owner sends them with the notes', async () => {
    const { fixture, root } = await open('#' + SECRET, (req) =>
      req.flush({
        ...SHARED,
        firedAt: { scale: 'orton', low: '6', atmospheres: ['reduction'] },
        coneResults: [{ cone: '6', atmosphere: 'reduction', summary: 'Celadon green' }]
      })
    );
    expect(text(fixture, '.shared-cone-summaries h2')).toBe('Results by cone');
    expect(text(fixture, '.shared-cone-summaries')).toContain('Celadon green');
    expect(root.querySelector('gc-recipe-cone-cards')).toBeNull();
  });

  it('shows the working, as the recipe page does', async () => {
    const { fixture, root } = await open('#' + SECRET, (req) => req.flush(SHARED));
    (root.querySelector('#shared-view-worked') as HTMLButtonElement).click();
    await settle(fixture);
    expect(root.querySelector('#shared-view-worked')?.getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('gc-worked-calculation #worked-heading')?.getAttribute('aria-level')).toBe('2');
    expect(text(fixture, 'gc-worked-calculation')).toContain('Gum');
  });

  const SILICA_HAZARD = 'Dust can cause lung disease (silicosis) if breathed in over time.';
  const HAZARDOUS: SharedRecipe = {
    ...SHARED,
    materials: [
      { ...WHITING, amount: '20' },
      { ...SILICA, amount: '30', ownedBy: 'Standard', hazards: SILICA_HAZARD },
      {
        name: 'Lead bisilicate',
        percentmole: 'percent',
        loi: 0,
        fields: [
          { name: 'PbO', amount: 65 },
          { name: 'SiO2', amount: 35 }
        ],
        amount: '10',
        ownedBy: 'Standard',
        hazards: 'Toxic if swallowed or breathed in.'
      }
    ]
  };

  it("shows the recipe's hazards, the lead caution and the safety guides, as the recipe page does", async () => {
    const { fixture, root } = await open('#' + SECRET, (req) => req.flush(HAZARDOUS));
    const hazards = text(fixture, '.shared-hazards');
    expect(hazards).toContain('Silica: ' + SILICA_HAZARD);
    expect(hazards).toContain('Lead bisilicate: Toxic if swallowed or breathed in.');
    // The owner's own records send no hazards: named as giving none, never claimed safe.
    expect(hazards).toContain('No hazards are given for Whiting and Gum');
    expect(root.querySelector('.shared-hazards h2')?.textContent).toContain('Hazards');
    const guides = [...root.querySelectorAll('.shared-hazards a')].map((a) => a.getAttribute('href'));
    expect(guides).toEqual(expect.arrayContaining(['/guides/safe-mixing', '/guides/home-safety']));
    expect(text(fixture, '.shared-lead')).toContain('Contains lead:');
    // In the working too.
    (root.querySelector('#shared-view-worked') as HTMLButtonElement).click();
    await settle(fixture);
    expect(root.querySelector('.shared-hazards')).not.toBeNull();
    expect(root.querySelector('.shared-lead')).not.toBeNull();
  });

  it('gives the lead caution for lead in an additive too, counted or not', async () => {
    const leadAdditive = {
      name: 'Lead bisilicate',
      percentmole: 'percent' as const,
      loi: 0,
      fields: [
        { name: 'PbO', amount: 65 },
        { name: 'SiO2', amount: 35 }
      ],
      amount: '10'
    };
    for (const includeAdditives of [true, false]) {
      const { fixture } = await open('#' + SECRET, (req) =>
        req.flush({ ...SHARED, includeAdditives, additives: [...(SHARED.additives ?? []), leadAdditive] })
      );
      expect(text(fixture, '.shared-lead'), String(includeAdditives)).toContain('Contains lead:');
      fixture.destroy();
    }
  });

  it('gives a barium caution beside lead’s past BaO 0.10 in the unity formula as shown, likely to leach from 0.40', async () => {
    const BARIUM: Material = {
      name: 'Barium carbonate',
      percentmole: 'molecular',
      loi: 22.3,
      fields: [{ name: 'BaO', amount: 1 }]
    };
    const caution = async (grams: number, asAdditive = false) => {
      const barium = { ...BARIUM, amount: String(grams) };
      const { fixture, root } = await open('#' + SECRET, (req) =>
        req.flush({
          ...SHARED,
          materials: [{ ...WHITING, amount: '10' }, { ...SILICA, amount: '30' }, ...(asAdditive ? [] : [barium])],
          additives: asAdditive ? [{ ...barium, unit: 'grams' }] : [],
          includeAdditives: false
        })
      );
      const note = root.querySelector('.shared-barium') ? text(fixture, '.shared-barium') : null;
      fixture.destroy();
      return note;
    };
    // 10 g of whiting is 0.1 mol CaO; barium carbonate is 197 g a mole. 2.29 g is BaO 0.104, shown as 0.10.
    expect(await caution(2.29)).toBeNull();
    expect(await caution(2.34)).toMatch(
      /^Contains barium: BaO 0\.11 in the unity formula\. Barium can leach .* food or drink\.$/
    );
    expect(await caution(12.85)).toMatch(/^Contains barium: BaO 0\.39 .*Only a laboratory leach test/);
    expect(await caution(12.9)).toMatch(/^Contains barium: BaO 0\.40 .*likely to leach barium/);
    // An additive counts, as for lead.
    expect(await caution(13.2, true)).toMatch(/likely to leach/);
  });

  it('gives no lead caution for a recipe without lead', async () => {
    const { root } = await open('#' + SECRET, (req) => req.flush(SHARED));
    expect(root.querySelector('.shared-lead')).toBeNull();
    expect(root.querySelector('.shared-hazards')).not.toBeNull();
  });

  it("shows the library's hazards in the reader's language", async () => {
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation({ ['records.' + textKey(SILICA_HAZARD)]: 'Staub kann Silikose verursachen.' }, 'de', {
      merge: true
    });
    transloco.setActiveLang('de');
    useCodedMessages(transloco);
    try {
      const { fixture } = await open('#' + SECRET, (req) => req.flush(HAZARDOUS));
      expect(text(fixture, '.shared-hazards')).toContain('Staub kann Silikose verursachen.');
      expect(text(fixture, '.shared-hazards')).not.toContain(SILICA_HAZARD);
    } finally {
      useCodedMessages(null);
      transloco.setActiveLang('en');
    }
  });

  it('says a recipe is not shared, for a link that opens nothing or has no secret', async () => {
    const gone = await open('#' + SECRET, (req) =>
      req.flush({ code: 'not-shared', msg: 'Not shared' }, { status: 404, statusText: 'Not Found' })
    );
    expect(text(gone.fixture, 'h1')).toBe('This recipe is not shared');
    const bare = await open('');
    expect(text(bare.fixture, 'h1')).toBe('This recipe is not shared');
  });

  it('offers to try again when the server cannot answer, and opens the recipe when it can', async () => {
    const { fixture, root } = await open('#' + SECRET, (req) =>
      req.flush(
        { code: 'too-many-shared-views', msg: 'Too many shared recipes.' },
        { status: 429, statusText: 'Too Many Requests' }
      )
    );
    expect(text(fixture, '.shared-problem')).toBe('Too many shared recipes.');
    const again = [...root.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Try again')!;
    again.click();
    await settle(fixture);
    httpMock()
      .expectOne(API + '/shared/recipe')
      .flush(SHARED);
    await settle(fixture);
    expect(text(fixture, 'h1')).toBe('Class clear');
  });

  it('gives the cone it was tested at, the note for a food surface, and each material’s formula', async () => {
    const { fixture } = await open('#' + SECRET, (req) =>
      req.flush({
        ...SHARED,
        materials: [{ ...WHITING, amount: '20', rawformula: 'CaCO3' }, SHARED.materials[1]],
        foodSurface: true,
        firedAt: { scale: 'orton', low: '6', tested: ['6'], atmospheres: ['oxidation'] }
      })
    );
    expect(text(fixture, '.shared-firing-tested')).toMatch(/^Tested at .*6/);
    expect(text(fixture, '.shared-liner')).toContain(
      'Food safety depends on firing this glaze to the cone it was tested at'
    );
    expect(text(fixture, '.shared-formula')).toBe('CaCO₃');
  });

  it('moves between the recipe and the working, and prints the sheet', async () => {
    const { fixture, root } = await open('#' + SECRET, (req) => req.flush(SHARED));
    const press = async (label: string) => {
      [...root.querySelectorAll('button')].find((b) => b.textContent?.trim() === label)!.click();
      await settle(fixture);
    };
    await press('Show the working');
    expect(root.querySelector('gc-worked-calculation')).not.toBeNull();
    (root.querySelector('#shared-view-recipe') as HTMLButtonElement).click();
    await settle(fixture);
    expect(root.querySelector('gc-worked-calculation')).toBeNull();
    expect(root.querySelector('#shared-view-recipe')?.getAttribute('aria-pressed')).toBe('true');
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    await press('Print');
    expect(print).toHaveBeenCalledTimes(1);
    print.mockRestore();
  });

  it('says there is no unity formula for a recipe with no amounts', async () => {
    const { fixture } = await open('#' + SECRET, (req) =>
      req.flush({ ...SHARED, materials: SHARED.materials.map((line) => ({ ...line, amount: '' })), additives: [] })
    );
    expect(text(fixture, '.shared-chemistry')).toContain('There is no unity formula: the materials have no amounts.');
  });

  it('borrows chemistry for an additive by another name of the material', async () => {
    const { fixture } = await open('#' + SECRET, (req) =>
      req.flush({
        ...SHARED,
        additives: [{ ...SHARED.additives![0]!, chemistryOf: 'bentone' }],
        borrowed: [{ ...BENTONITE, aliases: ['Bentone'] }]
      })
    );
    const page = evaluate(SHARED.materials, SHARED.additives, {
      includeAdditives: true,
      chemistryOf: (name) => (name === 'Bentonite' ? BENTONITE : undefined)
    }).analysis!;
    expect(text(fixture, '.shared-chemistry')).toContain('SiO₂ : ' + page.uList['SiO2'].toFixed(3));
  });

  it('scales batch weights live, opens in calculator or matches shelf, and saves a copy when signed in', async () => {
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: testProviders() });
    const navigate = vi
      .spyOn(TestBed.inject((await import('@angular/router')).Router), 'navigateByUrl')
      .mockResolvedValue(true);
    const { AuthService } = await import('../../core/auth.service');
    const { PendingRecipeService } = await import('../../core/pending-recipe.service');
    const auth = TestBed.inject(AuthService);
    const pending = TestBed.inject(PendingRecipeService);

    const { fixture, root } = await open('#' + SECRET, (req) =>
      req.flush({
        ...SHARED,
        notes: ['None.'],
        foodSurface: true,
        firedAt: { scale: 'orton', low: '6' }
      })
    );
    // Batch weight scaler.
    const batchInput = root.querySelector('#shared-batch-grams') as HTMLInputElement;
    batchInput.value = '500';
    batchInput.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(text(fixture, '.shared-table')).toContain('g');
    batchInput.value = '';
    batchInput.dispatchEvent(new Event('input'));
    await settle(fixture);

    // Open and adjust in calculator for visitor starts a trial and queues recipe.
    const openBtn = [...root.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Open and adjust in calculator')
    )!;
    openBtn.click();
    await new Promise((r) => setTimeout(r, 0));
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ guest: true, name: 'calm kilns', expiresAt: '2099-01-01T00:00:00.000Z' });
    await settle(fixture);
    const handed = pending.take();
    expect(handed?.title).toBe('Class clear');
    // Literal "None." notes from saved recipes are stripped to '' when opening in the calculator.
    expect(handed?.notes).toBe('');
    expect(handed?.foodSurface).toBe(true);
    expect(handed?.firedAt?.low).toBe('6');
    expect(pending.takeAction()).toBeNull();
    expect(navigate).toHaveBeenCalledWith('/recipe');

    // Match with what I have queues action: 'shelf'.
    const matchBtn = [...root.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Match with what I have')
    )!;
    matchBtn.click();
    await settle(fixture);
    expect(pending.takeAction()).toBe('shelf');
    pending.take();

    // Save a copy when signed in (both error and success).
    expect(auth.hasSession()).toBe(true);
    const saveBtn = () =>
      [...root.querySelectorAll('button')].find((b) => b.textContent?.includes('Save a copy to my recipes'))!;
    saveBtn().click();
    await new Promise((r) => setTimeout(r, 0));
    httpMock()
      .expectOne({ method: 'POST', url: API + '/recipe/create' })
      .flush({ msg: 'Could not save' }, { status: 500, statusText: 'Server Error' });
    await settle(fixture);
    expect(text(fixture, '.shared-problem')).toContain('Could not save');

    saveBtn().click();
    await new Promise((r) => setTimeout(r, 0));
    const createReq = httpMock().expectOne({ method: 'POST', url: API + '/recipe/create' });
    expect(createReq.request.body.notes).toBe('None.');
    createReq.flush({ _id: 'saved-1', title: 'Class clear', materials: [] });
    await settle(fixture);
    expect(text(fixture, '.server-msg')).toContain('Saved to your recipes.');
  });
});
