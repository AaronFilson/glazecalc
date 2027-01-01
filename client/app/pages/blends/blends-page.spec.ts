import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { Clay, Material, Recipe } from '../../core/models';
import { API, answer, httpMock, settle, skippedHeadings, testProviders, text } from '../../testing/test-providers';
import { BlendsPage } from './blends-page';

const material = (name: string, fields: Array<[string, number]>, loi: number): Material => ({
  _id: name,
  name,
  percentmole: 'molecular',
  loi,
  fields: fields.map(([oxide, amount]) => ({ name: oxide, amount }))
});
const WHITING = material('Whiting', [['CaO', 1]], 43.97);
const SILICA = material('Silica', [['SiO2', 1]], 0);
const SPAR = material(
  'Custer',
  [
    ['K2O', 1],
    ['Al2O3', 1],
    ['SiO2', 6]
  ],
  0
);
const DOLOMITE = material(
  'Dolomite',
  [
    ['CaO', 1],
    ['MgO', 1]
  ],
  47.73
);

const CELADON: Recipe = {
  _id: 'cel',
  title: 'Celadon',
  materials: [
    { ...SPAR, amount: '40' },
    { ...WHITING, amount: '20' },
    { ...SILICA, amount: '40' }
  ],
  additives: [
    { _id: 'rio', name: 'Red iron oxide', fields: [{ name: 'Fe2O3', amount: '1' }], amount: '2', unit: 'percent' }
  ]
};
// In grams: a 500 g batch.
const MATTE: Recipe = {
  _id: 'mat',
  title: 'Matte',
  materials: [
    { ...SPAR, amount: '250' },
    { ...DOLOMITE, amount: '100' },
    { ...SILICA, amount: '150' }
  ]
};
const SHINO: Recipe = {
  _id: 'shi',
  title: 'Shino',
  materials: [
    { ...SPAR, amount: '70' },
    { ...SILICA, amount: '30' }
  ]
};
const EMPTY: Recipe = { _id: 'emp', title: 'Empty', materials: [{ ...SILICA, amount: '' }] };

type Page = Record<string, any>;

describe('BlendsPage', () => {
  const setup = (query: Record<string, string> = {}) =>
    TestBed.configureTestingModule({
      providers: [
        testProviders(),
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(query) } } }
      ]
    });
  afterEach(() => httpMock().verify());

  const create = async (recipes: Recipe[] = [CELADON, MATTE, SHINO, EMPTY], query: Record<string, string> = {}) => {
    setup(query);
    const fixture = TestBed.createComponent(BlendsPage);
    await fixture.whenStable();
    answer('/recipe/getAll', recipes);
    await settle(fixture);
    const root: HTMLElement = fixture.nativeElement;
    const page = fixture.componentInstance as unknown as Page;
    const pick = async (id: string, value: string) => {
      const select = root.querySelector('#' + id) as HTMLSelectElement;
      select.value = [...select.options].find((o) => o.textContent?.trim() === value || o.value === value)!.value;
      select.dispatchEvent(new Event('change'));
      await settle(fixture);
    };
    const tiles = () => [...root.querySelectorAll('.blend-tile')];
    return { fixture, root, page, pick, tiles };
  };

  it('starts a line blend from the recipe it was opened with, and asks for the other', async () => {
    const { fixture, root } = await create(undefined, { recipe: 'cel' });
    expect((root.querySelector('#blend-corner-0') as HTMLSelectElement).value).toBe('cel');
    expect(text(fixture, '.blend-problem')).toBe('Choose a recipe for each letter.');
    expect(root.querySelector('.blend-tile')).toBeNull();
    expect((root.querySelector('#blend-name') as HTMLInputElement | null)?.value).toBeUndefined();
  });

  it('asks for nothing in red before a letter has a recipe', async () => {
    const { fixture, root, pick } = await create();
    expect(root.querySelector('.blend-problem')).toBeNull();
    await pick('blend-corner-0', 'Celadon');
    expect(text(fixture, '.blend-problem')).toBe('Choose a recipe for each letter.');
  });

  it('with fewer than two recipes, offers ways to make them in place of the form', async () => {
    const { fixture, root } = await create([CELADON]);
    expect(text(fixture, '.blend-need-two')).toContain('save at least two first');
    const links = [...root.querySelectorAll('.blend-need-two a')].map((a) => [
      a.textContent?.trim(),
      a.getAttribute('href')
    ]);
    expect(links).toEqual([
      ['Start a recipe', '/recipe'],
      ['Paste in recipes', '/import']
    ]);
    expect(root.querySelector('#blend-setup-heading')).toBeNull();
    expect(root.querySelector('.blend-problem')).toBeNull();
  });

  it('draws a line blend’s tiles, numbered, with each tile’s mix, and lists what to weigh', async () => {
    const { fixture, root, pick, tiles } = await create(undefined, { recipe: 'cel' });
    await pick('blend-corner-1', 'Matte');
    await pick('blend-steps', '3');
    expect(tiles().map((t) => t.querySelector('.blend-tile-number')?.textContent?.trim())).toEqual(['1', '2', '3']);
    expect(tiles().map((t) => t.querySelector('.blend-tile-shares')?.textContent?.trim())).toEqual([
      'A 100%',
      'A 50% B 50%',
      'B 100%'
    ]);
    expect(text(fixture, '.blend-diagram-panel p')).toBe('A Celadon · B Matte');
    // Tile 2 of a 100 g test batch: half of each recipe as percents.
    const middle = root.querySelectorAll('.blend-list-tile')[1];
    expect(middle.querySelector('h3')?.textContent?.trim()).toBe('Tile 2: 50% A, 50% B');
    const rows = [...middle.querySelectorAll('tr')]
      .slice(1)
      .map((tr) => [...tr.querySelectorAll('th, td')].map((c) => c.textContent?.replace(/\s+/g, ' ').trim()));
    expect(rows).toEqual([
      ['Custer', '45 g'],
      ['Whiting', '10 g'],
      ['Silica', '35 g'],
      ['Dolomite', '10 g'],
      ['+ Red iron oxide', '1 g']
    ]);
    expect((root.querySelector('#blend-name') as HTMLInputElement).value).toBe('Celadon / Matte blend');
    expect(skippedHeadings(fixture)).toEqual([]);
  });

  it('weighs for the test batch chosen', async () => {
    const { fixture, root, pick } = await create(undefined, { recipe: 'shi' });
    await pick('blend-corner-1', 'Shino');
    const batch = root.querySelector('#blend-batch') as HTMLInputElement;
    batch.value = '250';
    batch.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(text(fixture, '.blend-list-tile td')).toBe('175 g');
    expect(text(fixture, '.blend-print-title')).toBe('Each tile: 250 g of base, and its additions on top.');
  });

  it('draws a biaxial blend as a square and a triaxial blend as a triangle', async () => {
    const { fixture, root, pick, tiles } = await create();
    (root.querySelector('#blend-kind-biaxial') as HTMLInputElement).click();
    await settle(fixture);
    expect(root.querySelectorAll('.blend-corner').length).toBe(4);
    await pick('blend-corner-0', 'Celadon');
    await pick('blend-corner-1', 'Matte');
    await pick('blend-corner-2', 'Shino');
    await pick('blend-corner-3', 'Celadon');
    expect(tiles().length).toBe(16);
    expect(new Set(tiles().map((t) => t.getAttribute('data-row'))).size).toBe(4);
    expect(text(fixture, '.blend-count')).toBe('16 tiles');

    (root.querySelector('#blend-kind-triaxial') as HTMLInputElement).click();
    await settle(fixture);
    expect(root.querySelectorAll('.blend-corner').length).toBe(3);
    expect(tiles().length).toBe(15);
    const perRow = [0, 1, 2, 3, 4].map(
      (row) => tiles().filter((t) => t.getAttribute('data-row') === String(row)).length
    );
    expect(perRow).toEqual([1, 2, 3, 4, 5]);
    // The top tile is in the middle, the bottom row from the edge: grid columns half a tile wide.
    expect((tiles()[0] as HTMLElement).style.gridColumn).toBe('5 / span 2');
    expect((tiles()[10] as HTMLElement).style.gridColumn).toBe('1 / span 2');
    expect(root.querySelector('.blend-diagram')?.classList).toContain('is-triaxial');
    expect(tiles()[0].querySelector('.visually-hidden')?.textContent?.trim()).toBe(
      'Tile 1: 100% A. Choose it to save.'
    );
  });

  it('says when a corner recipe has no amounts', async () => {
    const { fixture, pick } = await create(undefined, { recipe: 'cel' });
    await pick('blend-corner-1', 'Empty');
    expect(text(fixture, '.blend-problem')).toBe('Empty has no amounts to blend.');
  });

  it('says to save two recipes first when there are fewer', async () => {
    const { fixture } = await create([CELADON]);
    expect(text(fixture)).toContain('save at least two first');
  });

  it('saves the chosen tiles as recipes in percent, with the analysis', async () => {
    const { fixture, root, pick, tiles } = await create(undefined, { recipe: 'cel' });
    await pick('blend-corner-1', 'Matte');
    await pick('blend-steps', '3');
    (tiles()[1].querySelector('input') as HTMLInputElement).click();
    await settle(fixture);
    expect(tiles()[1].classList).toContain('is-chosen');
    expect(text(fixture, '.blend-save button')).toBe('Save 1 tile');
    (root.querySelector('.blend-save button') as HTMLButtonElement).click();
    await settle(fixture);
    const req = httpMock().expectOne({ method: 'POST', url: API + '/recipe/create' });
    const sent = req.request.body as Recipe;
    expect(sent.title).toBe('Celadon / Matte blend, tile 2');
    expect(sent.notes).toBe('Blend tile: 50% A, 50% B (A Celadon · B Matte).');
    expect(sent.materials.map((m) => [m.name, m.amount])).toEqual([
      ['Custer', '45'],
      ['Whiting', '10'],
      ['Silica', '35'],
      ['Dolomite', '10']
    ]);
    expect(sent.additives?.map((a) => [a.name, a.amount, a.unit])).toEqual([['Red iron oxide', '1', 'percent']]);
    expect((sent.computed as { uList: Record<string, number> }).uList['CaO']).toBeGreaterThan(0);
    req.flush({ ...sent, _id: 'new' });
    await settle(fixture);
    expect(text(fixture, '.server-msg')).toContain('Saved 1 tile as a recipe.');
    expect(tiles()[1].classList).not.toContain('is-chosen');
  });

  it('asks for tiles to save, and stops where the server refuses', async () => {
    const { fixture, root, pick } = await create(undefined, { recipe: 'cel' });
    await pick('blend-corner-1', 'Shino');
    await pick('blend-steps', '2');
    const save = async () => {
      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
    };
    await save();
    expect(text(fixture, '.blend-save .blend-problem')).toBe('Choose at least one tile to save.');
    (root.querySelectorAll('.blend-save-fields button')[0] as HTMLButtonElement).click();
    await settle(fixture);
    await save();
    httpMock()
      .expectOne(API + '/recipe/create')
      .flush({ msg: 'A trial keeps up to 25 recipes.' }, { status: 403, statusText: 'Forbidden' });
    await settle(fixture);
    expect(text(fixture, '.blend-save .blend-problem')).toBe('Nothing was saved: A trial keeps up to 25 recipes.');
  });

  it('after a failure part way, says which tiles were saved and does not save them again on retry', async () => {
    const { fixture, root, pick, tiles } = await create(undefined, { recipe: 'cel' });
    await pick('blend-corner-1', 'Shino');
    await pick('blend-steps', '3');
    (root.querySelectorAll('.blend-save-fields button')[0] as HTMLButtonElement).click();
    await settle(fixture);
    const save = async () => {
      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
    };
    await save();
    httpMock()
      .expectOne({ method: 'POST', url: API + '/recipe/create' })
      .flush({ _id: 'one' });
    await settle(fixture);
    httpMock()
      .expectOne(API + '/recipe/create')
      .flush({ msg: 'A trial keeps up to 25 recipes.' }, { status: 403, statusText: 'Forbidden' });
    await settle(fixture);
    expect(text(fixture, '.blend-save .blend-problem')).toBe(
      'Saved tiles: 1. Not saved: 2, 3. A trial keeps up to 25 recipes.'
    );
    expect(tiles()[0].classList).toContain('is-saved');
    expect(tiles()[1].classList).not.toContain('is-saved');
    await save();
    const titles: string[] = [];
    for (const id of ['two', 'three']) {
      const req = httpMock().expectOne(API + '/recipe/create');
      titles.push(req.request.body.title);
      req.flush({ _id: id });
      await settle(fixture);
    }
    expect(titles).toEqual(['Celadon / Shino blend, tile 2', 'Celadon / Shino blend, tile 3']);
    expect(text(fixture, '.server-msg')).toContain('Saved 2 tiles as recipes.');
    // Choosing only tiles saved already saves nothing.
    (root.querySelectorAll('.blend-save-fields button')[0] as HTMLButtonElement).click();
    await settle(fixture);
    await save();
    httpMock().expectNone(API + '/recipe/create');
    expect(text(fixture, '.blend-save .blend-problem')).toBe('The tiles chosen are saved already.');
  });

  it('carries whether additives count from the first corner, and says when the corners differ', async () => {
    const counted = {
      ...CELADON,
      includeAdditives: true,
      additives: CELADON.additives!.map((a) => ({ ...a, loi: 0, percentmole: 'molecular' as const }))
    };
    const { fixture, root, pick, tiles } = await create([counted, MATTE, SHINO, EMPTY], { recipe: 'cel' });
    await pick('blend-corner-1', 'Matte');
    expect(text(fixture, '.blend-diagram-panel .blend-problem')).toContain(
      'The tiles follow recipe A, Celadon: counted.'
    );
    await pick('blend-steps', '2');
    (tiles()[0].querySelector('input') as HTMLInputElement).click();
    await settle(fixture);
    (root.querySelector('.blend-save button') as HTMLButtonElement).click();
    await settle(fixture);
    const sent = httpMock().expectOne(API + '/recipe/create').request.body as Recipe;
    expect(sent.includeAdditives).toBe(true);
    // Counted: the iron oxide adds Fe2O3 to the analysis.
    expect(JSON.stringify(sent.computed)).toContain('Fe2O3');
  });

  it('prints the list', async () => {
    const { fixture, root, pick } = await create(undefined, { recipe: 'cel' });
    await pick('blend-corner-1', 'Shino');
    const print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    (root.querySelector('.blend-batch button') as HTMLButtonElement).click();
    await settle(fixture);
    expect(print).toHaveBeenCalled();
  });

  describe('Chemistry per tile', () => {
    const open = async (fixture: { nativeElement: HTMLElement } & Parameters<typeof settle>[0]) => {
      const details = (fixture.nativeElement as HTMLElement).querySelector('.blend-chemistry') as HTMLDetailsElement;
      details.open = true;
      details.dispatchEvent(new Event('toggle'));
      await settle(fixture);
    };
    const cells = (root: HTMLElement) =>
      [...root.querySelectorAll('.blend-chemistry-table tbody tr')].map((tr) =>
        [...tr.children].map((cell) => cell.textContent?.trim())
      );

    it('is closed until opened, and works nothing out while closed', async () => {
      const { fixture, root, pick, page } = await create(undefined, { recipe: 'cel' });
      await pick('blend-corner-1', 'Matte');
      const details = root.querySelector('.blend-chemistry') as HTMLDetailsElement;
      expect(details.open).toBe(false);
      expect(details.querySelector('summary')?.textContent?.trim()).toBe('Chemistry per tile');
      expect(root.querySelector('.blend-chemistry-table')).toBeNull();
      expect(page['chemistry']()).toEqual([]);
      await open(fixture);
      expect(root.querySelectorAll('.blend-chemistry-table tbody tr').length).toBe(page['blend']().tiles.length);
    });

    it('gives each tile its silica to alumina, boron, expansion and caution count, and no cone fit without a firing', async () => {
      const { root, fixture, pick } = await create(undefined, { recipe: 'cel' });
      await pick('blend-corner-1', 'Matte');
      await pick('blend-steps', '3');
      await open(fixture);
      const headers = [...root.querySelectorAll('.blend-chemistry-table thead th')].map((th) => th.textContent?.trim());
      expect(headers).toEqual(['Tile', 'Silica to alumina', 'B₂O₃', 'Expansion, ×10⁻⁶/°C', 'Cautions']);
      const rows = cells(root);
      expect(rows.map((r) => r[0])).toEqual(['1', '2', '3']);
      // Silica to alumina differs between the two recipes, so down the line.
      expect(rows[0][1]).not.toBe(rows[2][1]);
      expect(rows[0][2]).toBe('0.00');
      for (const row of rows) {
        expect(row[1]).toMatch(/^\d+\.\d\d$/);
        expect(row[3]).toMatch(/^\d+\.\d\d$/);
        expect(row[4]).toMatch(/^\d+$/);
      }
      expect(root.querySelector('.blend-chemistry')?.textContent).not.toContain('follow the firing');
    });

    it('adds a cone fit column when a recipe has a firing, and says whose', async () => {
      const fired: Recipe = { ...CELADON, firedAt: { scale: 'orton', low: '6' } };
      const { root, fixture, pick } = await create([fired, MATTE, SHINO, EMPTY], { recipe: 'cel' });
      await pick('blend-corner-1', 'Matte');
      await pick('blend-steps', '3');
      await open(fixture);
      const headers = [...root.querySelectorAll('.blend-chemistry-table thead th')].map((th) => th.textContent?.trim());
      expect(headers.at(-1)).toBe('Cone fit');
      expect(root.querySelector('.blend-chemistry')?.textContent).toContain('follow the firing of recipe A');
      for (const row of cells(root)) {
        expect(['Nothing against it', 'Looks cooler', 'Looks hotter', 'Not judged']).toContain(row[5]);
      }
    });

    it('scrolls inside its own box, which can be reached by keyboard', async () => {
      const { root, fixture, pick } = await create(undefined, { recipe: 'cel' });
      await pick('blend-corner-1', 'Matte');
      await open(fixture);
      const box = root.querySelector('.blend-chemistry-scroll') as HTMLElement;
      expect(box.getAttribute('tabindex')).toBe('0');
      expect(box.getAttribute('role')).toBe('region');
      expect(box.querySelector('table')).not.toBeNull();
    });

    it('works out and saves a tile with a trace of a material, written plainly', async () => {
      // A millionth of a percent of whiting in A: half of that in tile 2 is 5e-7 as String writes it, which nothing
      // reads as an amount, so the tile had no figures and could not be saved.
      const TRACE: Recipe = {
        _id: 'tra',
        title: 'Trace',
        materials: [
          { ...SPAR, amount: '70' },
          { ...SILICA, amount: '29.999999' },
          { ...WHITING, amount: '0.000001' }
        ]
      };
      const { fixture, root, pick } = await create([TRACE, MATTE], { recipe: 'tra' });
      await pick('blend-corner-1', 'Matte');
      await pick('blend-steps', '3');
      await open(fixture);
      for (const row of cells(root)) expect(row[1]).toMatch(/^\d+\.\d\d$/);
      (root.querySelectorAll('.blend-tile input')[1] as HTMLInputElement).click();
      await settle(fixture);
      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
      const req = httpMock().expectOne({ method: 'POST', url: API + '/recipe/create' });
      expect((req.request.body as Recipe).materials.find((m) => m.name === 'Whiting')?.amount).toBe('0.0000005');
      req.flush({ ...(req.request.body as Recipe), _id: 'new' });
      await settle(fixture);
      expect(text(fixture, '.server-msg')).toContain('Saved 1 tile as a recipe.');
    });

    it('marks a tile with no unity formula, and saving stops there, saying why', async () => {
      // A wash of a material with no analysis: its tile has nothing to work out.
      const WASH: Recipe = { _id: 'was', title: 'Wash', materials: [{ ...material('Mystery', [], 0), amount: '100' }] };
      const { fixture, root, pick } = await create([CELADON, WASH], { recipe: 'cel' });
      await pick('blend-corner-1', 'Wash');
      await pick('blend-steps', '2');
      await open(fixture);
      expect(cells(root)[1]!.slice(0, 4)).toEqual(['2', '–', '–', '–']);
      (root.querySelectorAll('.blend-save-fields button')[0] as HTMLButtonElement).click();
      await settle(fixture);
      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
      httpMock()
        .expectOne({ method: 'POST', url: API + '/recipe/create' })
        .flush({ _id: 'one' });
      await settle(fixture);
      expect(text(fixture, '.blend-save .blend-problem')).toMatch(
        /^Saved tiles: 1\. Not saved: 2\. Tile 2 was not saved: /
      );
    });
  });

  describe('the name of the saved tiles', () => {
    const typeName = async (fixture: { nativeElement: HTMLElement } & Parameters<typeof settle>[0], name: string) => {
      const field = (fixture.nativeElement as HTMLElement).querySelector('#blend-name') as HTMLInputElement;
      field.value = name;
      field.dispatchEvent(new Event('input'));
      await settle(fixture);
      return field;
    };

    it('stays as the potter typed it when a corner changes, and is asked for when left empty', async () => {
      const { fixture, root, pick } = await create(undefined, { recipe: 'cel' });
      await pick('blend-corner-1', 'Shino');
      const field = root.querySelector('#blend-name') as HTMLInputElement;
      expect(field.value).toBe('Celadon / Shino blend');
      await typeName(fixture, 'Green line');
      await pick('blend-corner-1', 'Matte');
      expect(field.value).toBe('Green line');

      (root.querySelectorAll('.blend-save-fields button')[0] as HTMLButtonElement).click();
      await settle(fixture);
      await typeName(fixture, '  ');
      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
      httpMock().expectNone(API + '/recipe/create');
      expect(text(fixture, '.blend-save .blend-problem')).toBe('Give the saved tiles a name.');
      expect(document.activeElement).toBe(field);
    });

    it('takes every tile off with Choose none', async () => {
      const { fixture, root, pick, tiles } = await create(undefined, { recipe: 'cel' });
      await pick('blend-corner-1', 'Shino');
      const [all, none] = [...root.querySelectorAll<HTMLButtonElement>('.blend-save-fields button')];
      all!.click();
      await settle(fixture);
      expect(tiles().every((tile) => tile.classList.contains('is-chosen'))).toBe(true);
      expect(none!.textContent?.trim()).toBe('Choose none');
      none!.click();
      await settle(fixture);
      expect(tiles().some((tile) => tile.classList.contains('is-chosen'))).toBe(false);
    });
  });

  it('says when the recipes could not be fetched', async () => {
    setup();
    const fixture = TestBed.createComponent(BlendsPage);
    await fixture.whenStable();
    httpMock()
      .expectOne(API + '/recipe/getAll')
      .flush(null, { status: 500, statusText: 'Server Error' });
    await settle(fixture);
    expect(text(fixture, '.errors-section')).toContain('There was an error in getting your recipes.');
  });

  describe('clays and slips mode (?kind=clay)', () => {
    const KAOLIN: Material = {
      _id: 'epk',
      name: 'EPK Kaolin',
      category: 'Clay',
      traits: { materialClass: 'kaolin' },
      percentmole: 'percent',
      loi: 13.8,
      fields: [
        { name: 'SiO2', amount: 45.7 },
        { name: 'Al2O3', amount: 37.4 }
      ]
    };

    const BALL_CLAY: Material = {
      _id: 'om4',
      name: 'OM4 Ball Clay',
      category: 'Clay',
      traits: { materialClass: 'ball clay' },
      percentmole: 'percent',
      loi: 11.2,
      fields: [
        { name: 'SiO2', amount: 52.4 },
        { name: 'Al2O3', amount: 31.2 },
        { name: 'K2O', amount: 1.1 }
      ]
    };

    const PORCELAIN_CLAY: Clay = {
      _id: 'clay-porc',
      name: 'Cone 6 Porcelain',
      kind: 'clay body',
      firedAt: { scale: 'orton', low: '6' },
      materials: [
        { ...KAOLIN, amount: '50' },
        { ...SPAR, traits: { materialClass: 'feldspar' }, amount: '25' },
        { ...SILICA, traits: { materialClass: 'silica' }, amount: '25' }
      ],
      additives: [{ _id: 'mac', name: 'Macaloid', fields: [], amount: '2', unit: 'percent' }]
    };

    const STONEWARE_CLAY: Clay = {
      _id: 'clay-stnw',
      name: 'Buff Stoneware',
      kind: 'clay body',
      materials: [
        { ...BALL_CLAY, amount: '60' },
        { ...SPAR, traits: { materialClass: 'feldspar' }, amount: '20' },
        { ...SILICA, traits: { materialClass: 'silica' }, amount: '20' }
      ]
    };

    const SILICA_SLIP: Clay = {
      _id: 'clay-sil',
      name: 'Flint Engobe',
      kind: 'engobe',
      materials: [{ ...SILICA, traits: { materialClass: 'silica' }, amount: '100' }]
    };

    const UNFORMULATED_CLAY: Clay = {
      _id: 'clay-bagged',
      name: 'Commercial Bagged Clay'
    };

    const createClayBlends = async (
      clays: Clay[] = [PORCELAIN_CLAY, STONEWARE_CLAY, SILICA_SLIP, UNFORMULATED_CLAY],
      query: Record<string, string> = { kind: 'clay' }
    ) => {
      setup(query);
      const fixture = TestBed.createComponent(BlendsPage);
      await fixture.whenStable();
      answer('/recipe/getAll', [CELADON, MATTE]);
      if (query['kind'] === 'clay') {
        answer('/clays/getAll', clays);
      }
      await settle(fixture);
      const root: HTMLElement = fixture.nativeElement;
      const pick = async (id: string, value: string) => {
        const select = root.querySelector('#' + id) as HTMLSelectElement;
        select.value = [...select.options].find((o) => o.textContent?.trim() === value || o.value === value)!.value;
        select.dispatchEvent(new Event('change'));
        await settle(fixture);
      };
      return { fixture, root, pick };
    };

    it('shows the < 2 formulated clays empty prompt when fewer than two clays have material recipes', async () => {
      const { fixture, root } = await createClayBlends([PORCELAIN_CLAY, UNFORMULATED_CLAY]);
      expect(text(fixture, '.blend-need-two')).toContain('Save at least two clays or slips with material recipes');
      const links = [...root.querySelectorAll('.blend-need-two a')].map((a) => [
        a.textContent?.trim(),
        a.getAttribute('href')
      ]);
      expect(links).toEqual([
        ['Go to my clays', '/clay'],
        ['Paste in recipes', '/import?kind=clay']
      ]);
    });

    it('handles /clays/getAll error gracefully and supports toggling Glazes | Clays & slips modes', async () => {
      setup({ kind: 'clay' });
      const fixture = TestBed.createComponent(BlendsPage);
      await fixture.whenStable();
      answer('/recipe/getAll', [CELADON, MATTE]);
      httpMock()
        .expectOne(API + '/clays/getAll')
        .flush(null, { status: 500, statusText: 'Server Error' });
      await settle(fixture);

      const root: HTMLElement = fixture.nativeElement;
      expect(text(fixture, '.blend-need-two')).toContain('Save at least two clays');
      expect(root.querySelector('nav.crumbs a[href="/clay"]')?.textContent?.trim()).toBe('Clays');
      expect(root.querySelector('p a[href="/clay"]')?.textContent?.trim()).toBe('Back to clays');

      // Clicking Clays & slips while already in clay mode is a no-op
      (root.querySelector('#blend-mode-clay') as HTMLButtonElement).click();
      await settle(fixture);
      expect(root.querySelector('#blend-mode-clay')?.getAttribute('aria-pressed')).toBe('true');

      // Toggle to Glazes mode -> loads glaze form without re-fetching clays
      (root.querySelector('#blend-mode-glaze') as HTMLButtonElement).click();
      await settle(fixture);
      expect(root.querySelector('#blend-mode-glaze')?.getAttribute('aria-pressed')).toBe('true');
      expect(root.querySelector('nav.crumbs a[href="/recipe"]')?.textContent?.trim()).toBe('Recipes');
      expect(root.querySelector('p a[href="/recipe"]')?.textContent?.trim()).toBe('Back to your recipes');

      // Toggle back to Clays & slips mode -> does not re-fetch /clays/getAll once already loaded
      (root.querySelector('#blend-mode-clay') as HTMLButtonElement).click();
      await settle(fixture);
      expect(root.querySelector('#blend-mode-clay')?.getAttribute('aria-pressed')).toBe('true');
    });

    it('lazily loads clays when toggling from Glazes to Clays & slips on /blends', async () => {
      const { fixture, root } = await create([CELADON, MATTE]);
      (root.querySelector('#blend-mode-clay') as HTMLButtonElement).click();
      answer('/clays/getAll', [PORCELAIN_CLAY, STONEWARE_CLAY]);
      await settle(fixture);

      const corner0 = root.querySelector('#blend-corner-0') as HTMLSelectElement;
      expect(corner0.options[0]?.textContent?.trim()).toBe('Choose a clay or slip');
      expect([...corner0.options].map((o) => o.textContent?.trim())).toContain('Cone 6 Porcelain');
    });

    it('computes line and triaxial clay blends with body chemistry (SiO2:Al2O3, LOI, plastic %) and saves blended tiles to /clays/create', async () => {
      const { fixture, root, pick } = await createClayBlends(undefined, { kind: 'clay', clay: 'clay-porc' });

      // Preselected clay A from ?clay=clay-porc; pick clay B for a 3-step line blend
      expect((root.querySelector('#blend-corner-0') as HTMLSelectElement).value).toBe('clay-porc');
      await pick('blend-corner-1', 'Buff Stoneware');
      await pick('blend-steps', '3');

      const summarySection = root.querySelector('[aria-labelledby="clay-blend-summary-heading"]') as HTMLElement;
      expect(summarySection).not.toBeNull();
      expect(summarySection.querySelector('h2')?.textContent?.trim()).toBe('Body chemistry per tile');

      const summaryRows = [...summarySection.querySelectorAll('tbody tr')].map((tr) =>
        [...tr.querySelectorAll('th, td')].map((cell) => cell.textContent?.trim())
      );
      expect(summaryRows.length).toBe(3);
      // Tile 1 (100% Porcelain: 50% plastic), Tile 2 (50/50: 55% plastic), Tile 3 (100% Stoneware: 60% plastic)
      expect(summaryRows[0]![0]).toBe('1');
      expect(summaryRows[0]![1]).toMatch(/^\d+\.\d\d$/);
      expect(summaryRows[0]![2]).toMatch(/^\d+\.\d%$/);
      expect(summaryRows[0]![3]).toBe('50%');
      expect(summaryRows[1]![3]).toBe('55%');
      expect(summaryRows[2]![3]).toBe('60%');

      // Save middle blended tile to /clays/create (first simulate server error, then succeed)
      (root.querySelectorAll('.blend-tile input')[1] as HTMLInputElement).click();
      await settle(fixture);
      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
      httpMock()
        .expectOne({ method: 'POST', url: API + '/clays/create' })
        .flush({ msg: 'Clay save error' }, { status: 500, statusText: 'Server Error' });
      await settle(fixture);
      expect(text(fixture, '.blend-save .blend-problem')).toContain('Clay save error');

      (root.querySelector('.blend-save button') as HTMLButtonElement).click();
      await settle(fixture);
      const createReq = httpMock().expectOne({ method: 'POST', url: API + '/clays/create' });
      const body = createReq.request.body as Clay;
      expect(body.kind).toBe('clay body');
      expect(body.name).toBe('Cone 6 Porcelain / Buff Stoneware blend, tile 2');
      expect(body.materials?.length).toBe(4);
      expect(body.additives?.length).toBe(1);
      createReq.flush({ ...body, _id: 'clay-blend-2' });
      await settle(fixture);
      expect(text(fixture, '.server-msg')).toContain('Saved 1 tile');

      // Switch to triaxial blend with 3rd corner having zero alumina (Flint Engobe -> SiO2:Al2O3 is '–')
      const triaxialRadio = root.querySelector('#blend-kind-triaxial') as HTMLInputElement;
      triaxialRadio.click();
      triaxialRadio.dispatchEvent(new Event('change'));
      await settle(fixture);
      await pick('blend-steps', '3');
      await pick('blend-corner-2', 'Flint Engobe');

      const triRows = [...root.querySelectorAll('[aria-labelledby="clay-blend-summary-heading"] tbody tr')].map((tr) =>
        [...tr.querySelectorAll('th, td')].map((cell) => cell.textContent?.trim())
      );
      expect(triRows.length).toBe(6);
      // Pure Flint Engobe corner has no Al2O3, so siAlRatio renders '–' and plastic renders '0%'
      expect(triRows.some((r) => r[1] === '–' && r[3] === '0%')).toBe(true);
    });
  });
});
