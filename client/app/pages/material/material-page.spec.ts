import { TestBed } from '@angular/core/testing';
import { Material } from '../../core/models';
import { formatLocale } from '../../shared/format';
import {
  answer,
  API,
  fieldProblem,
  httpMock,
  settle,
  skippedHeadings,
  testProviders,
  text
} from '../../testing/test-providers';
import { MaterialPage } from './material-page';

describe('MaterialPage', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: testProviders() }));
  afterEach(() => httpMock().verify());

  const create = async (mine: Material[] = []) => {
    const fixture = TestBed.createComponent(MaterialPage);
    await fixture.whenStable();
    answer('/materials/getAll', mine);
    answer('/materials/getStandard', [
      {
        _id: 's1',
        name: 'Whiting',
        percentmole: 'molecular',
        loi: 43.97,
        equivalent: 100.08,
        formulaweight: 56.08,
        notes: ['Calcium carbonate'],
        rawformula: 'CaCO₃',
        fields: [{ name: 'CaO', amount: '1' }]
      }
    ]);
    await settle(fixture);
    const page = fixture.componentInstance as unknown as Record<string, any>;
    return { fixture, page };
  };

  const enterTalc = (page: Record<string, any>) => {
    page['form'].name.set('My Talc');
    page['form'].loi.set('4.75');
    for (const [oxide, amount] of [
      ['MgO', '3'],
      ['SiO2', '4']
    ]) {
      page['form'].selectedOxide.set(oxide);
      page['form'].addOxide();
      const lines = page['form'].formula();
      lines[lines.length - 1].amount = amount;
    }
  };

  it('says in the list when the standard materials could not be fetched, and asks again', async () => {
    const fixture = TestBed.createComponent(MaterialPage);
    await fixture.whenStable();
    answer('/materials/getAll', []);
    httpMock()
      .expectOne(API + '/materials/getStandard')
      .flush({}, { status: 503, statusText: 'Unavailable' });
    await settle(fixture);
    expect(text(fixture, '.standard-table tbody')).toBe('The list could not be fetched. Try again');
    (fixture.nativeElement.querySelector('.standard-table tbody button') as HTMLButtonElement).click();
    answer('/materials/getStandard', [
      { _id: 's1', name: 'Whiting', percentmole: 'molecular', loi: 43.97, fields: [] }
    ]);
    await settle(fixture);
    expect(text(fixture, '.standard-table tbody')).toContain('Whiting');
  });

  it('lists the standard materials', async () => {
    const { fixture } = await create();
    const cells = [...fixture.nativeElement.querySelectorAll('table tbody tr:first-child td')].map((td: Element) =>
      td.textContent?.trim()
    );
    expect(cells.slice(1)).toEqual(['100.08', '56.08', 'CaO : 1']);
    // Its notes and formula are in its details, folded away.
    expect(cells[0]).toMatch(/^Whiting\s+Details: Whiting\s*Calcium carbonate\s*Formula: CaCO₃$/);
  });

  it("writes the weights and analyses the reader's way", async () => {
    formatLocale.set('de-DE');
    try {
      const mine: Material = {
        _id: 'm1',
        name: 'My spar',
        percentmole: 'percent',
        loi: 0.5,
        equivalent: 556.8,
        formulaweight: 554.02,
        fields: [{ name: 'SiO2', amount: '68.5' }]
      };
      const { fixture } = await create([mine]);
      const row = (table: string) =>
        [...fixture.nativeElement.querySelectorAll(table + ' tbody tr:first-child td')].map((td: Element) =>
          td.textContent?.trim()
        );
      expect(row('.standard-table').slice(1, 3)).toEqual(['100,08', '56,08']);
      expect(row('[aria-labelledby="my-materials-heading"]').slice(1, 5)).toEqual([
        '556,8',
        '554,02',
        '',
        'SiO₂ 68,5%'
      ]);
    } finally {
      formatLocale.set('en');
    }
  });

  it('shows formulas typed with plain numbers with subscripts', async () => {
    const boneAsh: Material = {
      _id: 'm1',
      name: 'My Bone Ash',
      percentmole: 'molecular',
      loi: 0,
      rawformula: 'Ca3(PO4)2',
      fields: [
        { name: 'CaO', amount: '3' },
        { name: 'P2O5', amount: '1' }
      ]
    };
    const { fixture, page } = await create([boneAsh]);
    const row = [...fixture.nativeElement.querySelectorAll('tr')].find((tr: Element) =>
      tr.textContent?.includes('My Bone Ash')
    ) as HTMLElement;
    expect(row.textContent).toContain('CaO : 3; P₂O₅ : 1');
    expect(row.textContent).toContain('Ca₃(PO₄)₂');
    // New, mine and the standard ones are each a part of the page under its title.
    expect(skippedHeadings(fixture)).toEqual([]);

    // And the oxides chosen for a new material.
    page['form'].selectedOxide.set('Al2O3');
    page['form'].addOxide();
    await fixture.whenStable();
    expect(text(fixture, 'form li b')).toBe('Al₂O₃');
  });

  it('saves a molecular formula with weights worked out from its LOI', async () => {
    const { fixture, page } = await create();
    enterTalc(page);
    const saving = page['save']();
    const req = httpMock().expectOne(API + '/materials/create');
    const body = req.request.body as Material;
    expect(body.equivalent).toBe(126.42);
    expect(body.formulaweight).toBe(120.41);
    expect(body.loi).toBe(4.75);
    expect(body.fields).toEqual([
      { name: 'MgO', amount: '3', amountUnity: 1 },
      { name: 'SiO2', amount: '4', amountUnity: 1.3333 }
    ]);
    req.flush({ ...body, _id: 'm1' });
    await saving;
    await fixture.whenStable();

    expect(page['notices'].messages()).toEqual(['Success. Material added to database.']);
    expect(page['form'].name()).toBe('');
    expect(page['form'].formula()).toEqual([]);
    expect(text(fixture, '#my-materials-heading')).toBe('My materials');
  });

  it("takes numbers typed the reader's way, and saves them plainly", async () => {
    formatLocale.set('de-DE');
    try {
      const { fixture, page } = await create();
      const type = async (id: string, value: string) => {
        const input = fixture.nativeElement.querySelector('#' + id) as HTMLInputElement;
        input.value = value;
        input.dispatchEvent(new Event('input'));
        await fixture.whenStable();
      };
      page['form'].name.set('My spar');
      page['form'].percentmole.set('percent');
      for (const oxide of ['SiO2', 'Al2O3']) {
        page['form'].selectedOxide.set(oxide);
        page['form'].addOxide();
      }
      await fixture.whenStable();
      await type('LOI', '0,5');
      await type('oxide-amount-0', '80,5');
      await type('oxide-amount-1', '19');
      const saving = page['save']();
      const req = httpMock().expectOne(API + '/materials/create');
      expect(req.request.body.loi).toBe(0.5);
      expect(req.request.body.fields.map((field: { amount: string }) => field.amount)).toEqual(['80.5', '19']);
      req.flush({ ...req.request.body, _id: 'm1' });
      await saving;

      // Not a number, by the number parser's rules: marked, with an example the reader's way.
      enterTalc(page);
      await fixture.whenStable();
      await type('LOI', '1e3');
      await page['save']();
      await fixture.whenStable();
      httpMock().expectNone(API + '/materials/create');
      expect(fieldProblem(fixture, 'LOI')).toBe('Enter the LOI as a percent from 0 to under 100, such as 12,5.');
    } finally {
      formatLocale.set('en');
    }
  });

  it('works out the LOI from the molecular weight when no LOI is given', async () => {
    const { page } = await create();
    enterTalc(page);
    page['form'].loi.set('');
    page['form'].molecularweight.set('379.27');
    void page['save']();
    const req = httpMock().expectOne(API + '/materials/create');
    expect(req.request.body.loi).toBeCloseTo(4.75, 2);
    req.flush({});
  });

  it('refuses an LOI of 100 percent without calling the server', async () => {
    const { fixture, page } = await create();
    enterTalc(page);
    page['form'].loi.set('100');
    await page['save']();
    await fixture.whenStable();
    httpMock().expectNone(API + '/materials/create');
    expect(fieldProblem(fixture, 'LOI')).toBe('Enter the LOI as a percent from 0 to under 100, such as 12.5.');
    expect(document.activeElement?.id).toBe('LOI');
  });

  it('needs a name and an oxide, each with an amount', async () => {
    const { fixture, page } = await create();
    page['form'].addOxide();
    await fixture.whenStable();
    expect(fieldProblem(fixture, 'firedoxide')).toBe('Choose an oxide, then Add the oxide to the list.');
    await page['save']();
    await fixture.whenStable();
    expect(fieldProblem(fixture, 'material-name')).toBe('Give the material a name.');
    expect(fieldProblem(fixture, 'firedoxide')).toBe(
      'Add at least one oxide: choose it, then Add the oxide to the list.'
    );
    expect(document.activeElement?.id).toBe('material-name');

    page['form'].name.set('Mine');
    page['form'].selectedOxide.set('CaO');
    page['form'].addOxide();
    page['form'].formula()[0].amount = 'one';
    await fixture.whenStable();
    expect(fieldProblem(fixture, 'firedoxide')).toBe('');
    await page['save']();
    await fixture.whenStable();
    expect(fieldProblem(fixture, 'oxide-amount-0')).toBe('Enter the amount as a number, such as 0.5.');
    httpMock().expectNone(API + '/materials/create');
    expect(page['notices'].errors()).toEqual([]);
  });

  it('warns when a percent analysis does not total about 100', async () => {
    const { page } = await create();
    page['form'].name.set('Short spar');
    page['form'].percentmole.set('percent');
    page['form'].loi.set('0');
    page['form'].selectedOxide.set('K2O');
    page['form'].addOxide();
    page['form'].formula()[0].amount = '50';
    void page['save']();
    httpMock()
      .expectOne(API + '/materials/create')
      .flush({});
    expect(page['notices'].errors()[0]).toContain('Warning: Analysis of Short spar totals 50.00%');
  });

  describe('as a potter fills it in', () => {
    const fill = (fixture: { nativeElement: HTMLElement; whenStable(): Promise<unknown> }) => {
      const root = fixture.nativeElement;
      const type = async (id: string, value: string) => {
        const field = root.querySelector('#' + id) as HTMLInputElement | HTMLTextAreaElement;
        field.value = value;
        field.dispatchEvent(new Event('input'));
        field.dispatchEvent(new Event('blur'));
        await settle(fixture as never);
      };
      const click = async (selector: string) => {
        (root.querySelector(selector) as HTMLElement).click();
        await settle(fixture as never);
      };
      const addOxide = async (oxide: string) => {
        const select = root.querySelector('#firedoxide') as HTMLSelectElement;
        select.value = oxide;
        select.dispatchEvent(new Event('change'));
        await settle(fixture as never);
        const add = [...root.querySelectorAll('button')].find(
          (b) => b.textContent?.trim() === 'Add the oxide to the list'
        );
        add!.click();
        await settle(fixture as never);
      };
      return { type, click, addOxide };
    };

    it('saves every field typed in, and keeps them when the save fails', async () => {
      const { fixture } = await create();
      const { type, click, addOxide } = fill(fixture);
      await type('material-name', 'My Talc');
      await type('raw-formula', '3MgO•4SiO2•H2O');
      await type('related-to', 'Talc');
      await type('notes', 'From the yard.');
      await type('LOI', '4.75');
      await type('manualmolecularweight', '379.27');
      await click('#radiopercent');
      await click('#radiomole');
      for (const oxide of ['MgO', 'CaO', 'SiO2']) await addOxide(oxide);
      await type('oxide-amount-0', '3');
      await type('oxide-amount-2', '4');
      await click('button[aria-label="Remove CaO from the formula"]');
      expect([...fixture.nativeElement.querySelectorAll('.oxide-lines b')].map((b: Element) => b.textContent)).toEqual([
        'MgO',
        'SiO₂'
      ]);

      await click('form button[type="submit"]');
      const req = httpMock().expectOne(API + '/materials/create');
      expect(req.request.body).toEqual(
        expect.objectContaining({
          name: 'My Talc',
          rawformula: '3MgO•4SiO2•H2O',
          relatedTo: 'Talc',
          notes: 'From the yard.',
          percentmole: 'molecular',
          loi: 4.75,
          fields: [
            { name: 'MgO', amount: '3', amountUnity: 1 },
            { name: 'SiO2', amount: '4', amountUnity: 1.3333 }
          ]
        })
      );
      req.flush({ msg: 'Missing required information' }, { status: 400, statusText: 'Bad Request' });
      await settle(fixture);
      expect(text(fixture, '.errors-section')).toContain('Missing required information');
      expect((fixture.nativeElement.querySelector('#material-name') as HTMLInputElement).value).toBe('My Talc');
    });

    it('says why a formula of nothing cannot be saved, without calling the server', async () => {
      const { fixture } = await create();
      const { type, click, addOxide } = fill(fixture);
      await type('material-name', 'Nothing');
      await type('LOI', '0');
      await addOxide('MgO');
      await type('oxide-amount-0', '0');
      await click('form button[type="submit"]');
      httpMock().expectNone(API + '/materials/create');
      expect(text(fixture, '.errors-section')).toContain('Error: Material Nothing has no oxides');
    });

    it('moves one of my materials to the Trash once its Remove is confirmed', async () => {
      const mine: Material = {
        _id: 'm1',
        name: 'Mine',
        percentmole: 'molecular',
        loi: 0,
        fields: [{ name: 'CaO', amount: 1 }]
      };
      const { fixture } = await create([mine]);
      const { click } = fill(fixture);
      await click('button[aria-label="Remove Mine"]');
      const yes = [...fixture.nativeElement.querySelectorAll('button')].find(
        (b: HTMLButtonElement) => b.textContent?.trim() === 'Yes, remove'
      ) as HTMLButtonElement;
      yes.click();
      httpMock()
        .expectOne({ method: 'DELETE', url: API + '/materials/delete/m1' })
        .flush({});
      await settle(fixture);
      expect(text(fixture, '.server-msg')).toContain('Moved "Mine" to the Trash.');
      expect(fixture.nativeElement.querySelector('button[aria-label="Remove Mine"]')).toBeNull();
    });
  });

  it('says when my materials could not be fetched', async () => {
    const fixture = TestBed.createComponent(MaterialPage);
    await fixture.whenStable();
    httpMock()
      .expectOne(API + '/materials/getAll')
      .flush(null, { status: 500, statusText: 'Server Error' });
    answer('/materials/getStandard', []);
    await settle(fixture);
    expect(text(fixture, '.errors-section')).toContain('There was an error in getting the materials information.');
  });

  it('removes an oxide line and a saved material', async () => {
    const mine: Material = {
      _id: 'm1',
      name: 'Mine',
      percentmole: 'molecular',
      loi: 0,
      fields: [{ name: 'CaO', amount: 1 }]
    };
    const { fixture, page } = await create([mine]);
    page['form'].selectedOxide.set('CaO');
    page['form'].addOxide();
    page['form'].removeOxide(0);
    expect(page['form'].formula()).toEqual([]);

    const removing = page['removal'].remove(mine);
    httpMock()
      .expectOne({ method: 'DELETE', url: API + '/materials/delete/m1' })
      .flush({});
    await removing;
    await fixture.whenStable();
    expect(page['myMaterials']()).toEqual([]);
    expect(page['notices'].messages()).toEqual(['Moved "' + mine.name + '" to the Trash.']);
  });

  it('saves traits.materialClass and physical data sheet fields (numeric, comma-decimal, and range strings) and resets them after save', async () => {
    const { fixture, page } = await create();
    const root = fixture.nativeElement as HTMLElement;

    const setInput = async (id: string, value: string) => {
      const el = root.querySelector('#' + id) as HTMLInputElement;
      el.value = value;
      el.dispatchEvent(new Event('input'));
      await settle(fixture);
    };

    enterTalc(page);
    page['form'].name.set('Custom Ball Clay');

    const classSelect = root.querySelector('#material-class') as HTMLSelectElement;
    classSelect.value = 'ball clay';
    classSelect.dispatchEvent(new Event('change'));
    await settle(fixture);

    await setInput('sheet-cone', '6');
    await setInput('sheet-dry', '5,5');
    await setInput('sheet-fire', '7.2');
    await setInput('sheet-total', '12-13');
    await setInput('sheet-abs', '<1.5');
    await setInput('sheet-plast', '32');
    await setInput('sheet-dens', '2.61');

    const saving = page['save']();
    const req = httpMock().expectOne(API + '/materials/create');
    const body = req.request.body as Material;
    expect(body.name).toBe('Custom Ball Clay');
    expect(body.traits).toEqual({ materialClass: 'ball clay' });
    expect(body.sheet).toEqual({
      cone: '6',
      dryingShrinkage: 5.5,
      firingShrinkage: 7.2,
      totalShrinkage: '12-13',
      absorption: '<1.5',
      waterOfPlasticity: 32,
      density: 2.61
    });

    req.flush({ ...body, _id: 'm-clay-1' });
    await saving;
    await settle(fixture);

    // Form resets materialClass and all physical sheet signals after a successful save
    expect(page['materialClass']()).toBe('');
    expect(page['sheetCone']()).toBe('');
    expect(page['sheetDrying']()).toBe('');
    expect(page['sheetFiring']()).toBe('');
    expect(page['sheetTotal']()).toBe('');
    expect(page['sheetAbsorption']()).toBe('');
    expect(page['sheetPlasticity']()).toBe('');
    expect(page['sheetDensity']()).toBe('');
    expect(page['myMaterials']()[0]?.traits?.materialClass).toBe('ball clay');
    expect(page['myMaterials']()[0]?.sheet?.dryingShrinkage).toBe(5.5);
  });
});
