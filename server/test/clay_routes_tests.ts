import mongoose from 'mongoose';
import { deleteAccount } from '../lib/account_data.ts';
import { forgetRunning } from '../lib/import_data.ts';
import { countTokenDelete, TOKEN_DELETES_PER_HOUR } from '../lib/rate_limit.ts';
import { forgetStandards } from '../lib/share_links.ts';
import AccessToken from '../models/access_token.ts';
import Additive from '../models/additive.ts';
import Clay from '../models/clay.ts';
import Firing from '../models/firing.ts';
import Material from '../models/material.ts';
import Note from '../models/note.ts';
import Recipe from '../models/recipe.ts';
import RecordVersion from '../models/record_version.ts';
import ShareLink from '../models/share_link.ts';
import Trash, { TRASH_MAX_ACCOUNT } from '../models/trash.ts';
import User from '../models/user.ts';
import { api, base, expect, makeUser } from './support/app.ts';
import { makeToken } from './support/tokens.ts';

type TestUser = Awaited<ReturnType<typeof makeUser>>;
type Row = Record<string, unknown>;

const PROTOCOL = '2025-06-18';
let rpcId = 0;

interface ToolResult {
  structuredContent?: Row;
  content: Array<{ text: string }>;
  isError?: boolean;
}

const rpc = async (
  method: string,
  params: object = {},
  headers: Record<string, string> = {}
): Promise<{ status: number; body: Row | null }> => {
  const res = await fetch(base() + '/mcp', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
      'mcp-protocol-version': PROTOCOL,
      ...headers
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++rpcId, method, params })
  });
  const text = await res.text();
  const payload = text.includes('data: ')
    ? text
        .split('\n')
        .find((line) => line.startsWith('data: '))!
        .slice(6)
    : text;
  return { status: res.status, body: payload ? (JSON.parse(payload) as Row) : null };
};

const call = async (name: string, args: object, headers: Record<string, string> = {}): Promise<ToolResult> => {
  const answer = await rpc('tools/call', { name, arguments: args }, headers);
  expect(answer.status, JSON.stringify(answer.body)).to.equal(200);
  if (answer.body!.error) throw new Error(JSON.stringify(answer.body!.error));
  return answer.body!.result as ToolResult;
};

const data = async (name: string, args: object, headers: Record<string, string> = {}): Promise<Row> => {
  const result = await call(name, args, headers);
  expect(result.isError, result.content[0]?.text).to.not.equal(true);
  return result.structuredContent!;
};

const bearer = (token: string) => ({ authorization: 'Bearer ' + token });

const pendingIdFromText = (text: string): string => {
  const match = /\/confirm\/([A-Za-z0-9_-]+)/.exec(text);
  expect(match, text).to.not.equal(null);
  return match![1]!;
};

const as = (token: string) => ({
  get: (url: string) =>
    api()
      .get(url)
      .set('Authorization', 'Bearer ' + token),
  post: (url: string, body: object = {}) =>
    api()
      .post(url)
      .set('Authorization', 'Bearer ' + token)
      .send(body),
  put: (url: string, body: object = {}) =>
    api()
      .put(url)
      .set('Authorization', 'Bearer ' + token)
      .send(body),
  delete: (url: string) =>
    api()
      .delete(url)
      .set('Authorization', 'Bearer ' + token)
});

describe('clays routes, MCP tools, share links, and import lifecycle', () => {
  let alice: TestUser;
  let bob: TestUser;

  beforeEach(async () => {
    forgetRunning();
    [alice, bob] = await Promise.all([makeUser(), makeUser()]);
  });

  afterEach(() => {
    process.env.RATE_LIMITS = 'off';
  });

  it('saves a spec-only commercial or studio clay without any recipe materials and validates water fields', async () => {
    const created = await as(alice.token).post('/clays/create', {
      name: 'Studio Cone 6 Reclaim',
      bodyClass: 'stoneware',
      forming: 'throwing',
      color: 'Warm buff',
      sheet: { cone: '6', totalShrinkage: 12.2, absorption: 1.4 },
      notes: ['Wedged from studio scrap buckets']
    });
    expect(created).to.have.status(200);
    expect(created.body.name).to.equal('Studio Cone 6 Reclaim');
    expect(created.body.kind).to.equal('clay body');
    expect(created.body.materials).to.equal(undefined);
    expect(created.body.uuid).to.be.a('string');

    const listed = await as(alice.token).get('/clays/getAll');
    expect(listed).to.have.status(200);
    expect(listed.body.map((c: { name: string }) => c.name)).to.include('Studio Cone 6 Reclaim');

    // Ownership isolation: Bob cannot see or modify Alice's clay.
    const bobList = await as(bob.token).get('/clays/getAll');
    expect(bobList.body).to.deep.equal([]);
    const bobEdit = await as(bob.token).put('/clays/change/' + created.body._id, { name: 'Stolen' });
    expect(bobEdit).to.have.status(404);

    // Clay water schema validation: rejects non-objects, out-of-range numbers, and unknown basis; accepts wet & null.
    for (const badWater of [[], { amount: -1 }, { amount: 1500 }, { amount: 'nan' }, { amount: 30, basis: 'litres' }]) {
      const bad = await as(alice.token).post('/clays/create', { name: 'Bad Water', water: badWater });
      expect(bad.status).to.be.within(400, 422);
    }
    const wetClay = await as(alice.token).post('/clays/create', {
      name: 'Wet Basis Slip',
      kind: 'slip',
      water: { amount: 28, basis: 'wet' }
    });
    expect(wetClay).to.have.status(200);
    const nullWaterClay = await as(alice.token).post('/clays/create', { name: 'Null Water', water: null });
    expect(nullWaterClay).to.have.status(200);
  });

  it('saves a formulated casting slip with bars, slipSteps, water, sgTarget, and supports Trash + restore', async () => {
    const created = await as(alice.token).post('/clays/create', {
      name: 'Porcelain Casting Slip #1',
      kind: 'casting slip',
      bodyClass: 'porcelain',
      forming: 'casting',
      water: { amount: 34, basis: 'dry' },
      sgTarget: 1.78,
      materials: [
        { name: 'Grolleg China Clay', amount: '50' },
        { name: 'Custer Feldspar', amount: '25' },
        { name: 'Silica', amount: '25' }
      ],
      additives: [{ name: 'Darvan 7', amount: '0.35', unit: 'percent' }],
      slipSteps: [{ date: '2026-12-01', water: 340, deflocculant: 3.5, sg: 1.78 }],
      bars: [{ date: '2026-12-03', cone: '6', mark: 100, dry: 94.5, fired: 87.2, firedWeight: 48, soakedWeight: 48.2 }]
    });
    expect(created).to.have.status(200);
    const id = created.body._id as string;

    const removed = await as(alice.token).delete('/clays/delete/' + id);
    expect(removed).to.have.status(200);
    expect(await Clay.findById(id)).to.equal(null);

    const trash = await as(alice.token).get('/trash/getAll');
    const entry = trash.body.find((t: { recordId: string }) => t.recordId === id);
    expect(entry).to.not.equal(undefined);
    expect(entry.fromCollection).to.equal('clays');

    const restored = await as(alice.token).post('/trash/restore/' + entry._id);
    expect(restored).to.have.status(200);
    expect(await Clay.findById(id)).to.not.equal(null);
  });

  it('serves standard clays from GET /api/clays/getStandard', async () => {
    const res = await as(alice.token).get('/clays/getStandard');
    expect(res).to.have.status(200);
    expect(res.body).to.be.an('array');
  });

  it('supports read-only share links for Clay records, borrowed custom chemistry, note gating, and lifecycle errors', async () => {
    await Material.create({
      name: 'Private Studio Kaolin',
      aliases: ['studio kaolin'],
      ownedBy: String(alice.user._id),
      fields: [
        { name: 'SiO2', amount: 46 },
        { name: 'Al2O3', amount: 38 }
      ],
      percentmole: 'percent',
      loi: 14,
      molecularweight: 258,
      formulaweight: 222,
      equivalent: 258,
      notes: ['Private bin #3']
    });
    await Additive.create({
      name: 'Private Organic Deflocculant',
      ownedBy: String(alice.user._id),
      fields: [],
      noChemistry: true,
      notes: ['Supplier secret']
    });

    const created = await as(alice.token).post('/clays/create', {
      name: 'Shared Stoneware Body',
      date: '2026-12-05',
      kind: 'casting slip',
      bodyClass: 'stoneware',
      forming: 'casting',
      color: 'Toasted buff',
      grog: '5% 80 mesh molochite',
      highIronOrMn: true,
      firedAt: { scale: 'orton', low: '5', high: '6', atmospheres: ['oxidation'], schedule: 'Slow cool to 750C' },
      sheet: { cone: '6', totalShrinkage: 12.0, absorption: 1.1 },
      wak: { value: 6.4, range: '20-400 C' },
      analysis: { SiO2: 66.2, Al2O3: 24.1 },
      targets: { absorption: { max: 1.5 }, shrinkage: { max: 13 } },
      water: { amount: 33.5, basis: 'dry' },
      sgTarget: 1.77,
      materials: [
        {
          name: 'OM-4 Ball Clay',
          amount: '40',
          fields: [{ name: 'SiO2', amount: 59.7 }],
          percentmole: 'percent',
          loi: 9.3,
          notes: ['Do not leak line note']
        }
      ],
      additives: [
        { name: 'Slip Binder', amount: '0.4', unit: 'percent', chemistryOf: 'studio kaolin' },
        { name: 'Dispersant', amount: '0.3', unit: 'percent', chemistryOf: 'Private Organic Deflocculant' }
      ],
      bars: [{ cone: '6', firingId: '64b7f0c2a1b2c3d4e5f60718', mark: 100, dry: 95, fired: 88 }],
      slipSteps: [{ date: '2026-12-05', water: 335, deflocculant: 3.0, sg: 1.77 }],
      notes: ['Private studio note']
    });
    expect(created).to.have.status(200);
    const id = created.body._id as string;

    // Invalid IDs, wrong owner, and unshared PUT/GET status checks on /share/clay/:id.
    expect(await as(alice.token).get('/share/clay/not-an-id')).to.have.status(400);
    expect(await as(bob.token).get('/share/clay/' + id)).to.have.status(404);
    expect((await as(alice.token).get('/share/clay/' + id)).body).to.deep.equal({ shared: false });
    expect(await as(alice.token).put('/share/clay/' + id, { includeNotes: true })).to.have.status(404);

    // Create share link without notes: notes, schedule, bars, slipSteps, and private material notes stay hidden.
    const made = await as(alice.token).post('/share/clay/' + id, { includeNotes: false });
    expect(made).to.have.status(200);
    const firstSecret = made.body.secret as string;

    const status = await as(alice.token).get('/share/clay/' + id);
    expect(status).to.have.status(200);
    expect(status.body.shared).to.equal(true);
    expect(status.body.includeNotes).to.equal(false);

    const viewed = await api().get('/shared/clay').set('X-Share-Secret', firstSecret);
    expect(viewed).to.have.status(200);
    expect(viewed.body).to.include({
      recordKind: 'clay',
      name: 'Shared Stoneware Body',
      title: 'Shared Stoneware Body',
      date: '2026-12-05',
      kind: 'casting slip',
      bodyClass: 'stoneware',
      forming: 'casting',
      color: 'Toasted buff',
      grog: '5% 80 mesh molochite',
      highIronOrMn: true,
      sgTarget: 1.77
    });
    expect(viewed.body.wak).to.deep.equal({ value: 6.4, range: '20-400 C' });
    expect(viewed.body.targets).to.deep.equal({ absorption: { max: 1.5 }, shrinkage: { max: 13 } });
    expect(viewed.body.water).to.deep.equal({ amount: 33.5, basis: 'dry' });
    expect(viewed.body.firedAt).to.not.have.property('schedule');
    expect(viewed.body.notes).to.equal(undefined);
    expect(viewed.body.bars).to.equal(undefined);
    expect(viewed.body.slipSteps).to.equal(undefined);
    expect(viewed.body.borrowed).to.have.length(2);
    const organic = viewed.body.borrowed.find((b: { name: string }) => b.name === 'Private Organic Deflocculant');
    expect(organic.noChemistry).to.equal(true);
    const rawJson = JSON.stringify(viewed.body);
    for (const privateText of ['Private Studio Kaolin', 'Private bin #3', 'Supplier secret', 'Do not leak']) {
      expect(rawJson).to.not.include(privateText);
    }

    // Toggle includeNotes: true via PUT /share/clay/:id -> reveals notes, schedule, slipSteps, and bars (without firingId).
    const toggled = await as(alice.token).put('/share/clay/' + id, { includeNotes: true });
    expect(toggled).to.have.status(200);
    expect(toggled.body.includeNotes).to.equal(true);

    const withNotes = await api().get('/shared/clay').set('X-Share-Secret', firstSecret);
    expect(withNotes).to.have.status(200);
    expect(withNotes.body.notes).to.deep.equal(['Private studio note']);
    expect(withNotes.body.firedAt.schedule).to.equal('Slow cool to 750C');
    expect(withNotes.body.bars).to.have.length(1);
    expect(withNotes.body.bars[0]).to.not.have.property('firingId');
    expect(withNotes.body.slipSteps).to.have.length(1);

    // Listing /share/recipes includes both shared recipes and shared clays (with recordKind: 'clay').
    const sharedRecipe = await Recipe.create({
      title: 'Companion Clear',
      ownedBy: String(alice.user._id),
      materials: [{ name: 'Silica', amount: '30' }]
    });
    const recipeShare = await as(alice.token).post('/share/recipe/' + sharedRecipe._id);
    expect(recipeShare).to.have.status(200);
    const recipeSecret = recipeShare.body.secret as string;

    const allShared = await as(alice.token).get('/share/recipes');
    expect(allShared).to.have.status(200);
    expect(allShared.body).to.have.length(2);
    const clayEntry = allShared.body.find((r: { recordKind?: string }) => r.recordKind === 'clay');
    expect(clayEntry.title).to.equal('Shared Stoneware Body');

    // Recipe share secret cannot open /shared/clay, and invalid/missing secrets return 404.
    expect(await api().get('/shared/clay').set('X-Share-Secret', recipeSecret)).to.have.status(404);
    expect(await api().get('/shared/clay')).to.have.status(404);
    expect(await api().get('/shared/clay').set('X-Share-Secret', 'x'.repeat(43))).to.have.status(404);

    // Replacing a clay share link invalidates the first secret.
    const replaced = await as(alice.token).post('/share/clay/' + id, { includeNotes: false });
    expect(replaced).to.have.status(200);
    const secondSecret = replaced.body.secret as string;
    expect(secondSecret).to.not.equal(firstSecret);
    expect(await api().get('/shared/clay').set('X-Share-Secret', firstSecret)).to.have.status(404);
    expect(await api().get('/shared/clay').set('X-Share-Secret', secondSecret)).to.have.status(200);

    // Explicit DELETE /share/clay/:id stops sharing.
    const stopped = await as(alice.token).delete('/share/clay/' + id);
    expect(stopped).to.have.status(200);
    expect(stopped.body.code).to.equal('share-stopped');
    expect(await api().get('/shared/clay').set('X-Share-Secret', secondSecret)).to.have.status(404);

    // Race condition: if the clay disappears while POST /share/clay/:id is creating the link, it cleans up and returns 404.
    const realExists = Clay.exists.bind(Clay);
    let existsCalls = 0;
    (Clay as unknown as { exists: unknown }).exists = (filter: object) =>
      existsCalls++ === 0 ? realExists(filter) : Promise.resolve(null);
    try {
      const raced = await as(alice.token).post('/share/clay/' + id, { includeNotes: false });
      expect(raced).to.have.status(404);
    } finally {
      (Clay as unknown as { exists: unknown }).exists = realExists;
    }
    expect(await ShareLink.countDocuments({ recipeId: id })).to.equal(0);

    // Re-share and verify stop-on-trash.
    const reshared = await as(alice.token).post('/share/clay/' + id, { includeNotes: false });
    expect(reshared).to.have.status(200);
    const thirdSecret = reshared.body.secret as string;

    const del = await as(alice.token).delete('/clays/delete/' + id);
    expect(del).to.have.status(200);
    expect(await ShareLink.findOne({ recipeId: id })).to.equal(null);
    expect(await api().get('/shared/clay').set('X-Share-Secret', thirdSecret)).to.have.status(404);

    // Orphaned clay ShareLink (e.g. clay deleted directly) cleanly returns 404 on /shared/clay.
    const tempClay = await Clay.create({ name: 'Ephemeral Clay', ownedBy: String(alice.user._id) });
    const tempShare = await as(alice.token).post('/share/clay/' + tempClay._id);
    const tempSecret = tempShare.body.secret as string;
    await Clay.deleteOne({ _id: tempClay._id });
    expect(await api().get('/shared/clay').set('X-Share-Secret', tempSecret)).to.have.status(404);
    forgetStandards();
  });

  it('respects PAT read/write scopes for /api/clays', async () => {
    const readTok = await makeToken(alice.user, { scopes: ['data:read'] });
    const writeTok = await makeToken(alice.user, { scopes: ['data:write'] });

    const denied = await as(readTok).post('/clays/create', { name: 'ReadOnly' });
    expect(denied).to.have.status(403);

    const created = await as(writeTok).post('/clays/create', { name: 'Via Token' });
    expect(created).to.have.status(200);

    const listed = await as(readTok).get('/clays/getAll');
    expect(listed).to.have.status(200);
    expect(listed.body.some((c: { name: string }) => c.name === 'Via Token')).to.equal(true);
  });

  it('exercises public MCP clay & material tools across filters, custom oxides, sheets, and bar inputs', async () => {
    // search_clays: unfiltered, non-en catalog clays, bodyClass + region + limit, alias match, and zero matches.
    const allClays = await data('search_clays', {});
    expect(allClays.total).to.be.greaterThan(20);
    expect((allClays.clays as Row[]).length).to.equal(20);

    const brClays = await data('search_clays', { region: 'br', bodyClass: 'porcelain', limit: 5 });
    expect(brClays.total).to.be.greaterThan(0);
    const brRows = brClays.clays as Array<{ lang: string; bodyClass: string }>;
    expect(brRows.every((c) => c.bodyClass === 'porcelain')).to.equal(true);
    expect(brRows.some((c) => c.lang === 'pt-BR')).to.equal(true);

    // Regions by lib/regions' codes: Britain is GB (UK is read as GB), and an EU member finds clays sold across the EU.
    const names = (found: Row) => (found.clays as Array<{ name: string }>).map((c) => c.name);
    const gb = await data('search_clays', { region: 'GB', query: 'Valentine', limit: 50 });
    expect(gb.total).to.be.greaterThan(0);
    expect(await data('search_clays', { region: 'uk', query: 'Valentine', limit: 50 })).to.deep.equal(gb);
    const fr = await data('search_clays', { region: 'FR', query: 'Witgert', limit: 50 });
    expect(names(fr)).to.include('Witgert Nr. 11');
    expect((await data('search_clays', { region: 'US', query: 'Witgert' })).total).to.equal(0);

    const flameware = await data('search_clays', { query: 'spodumene', bodyClass: 'flameware' });
    expect(flameware.total).to.be.greaterThan(0);

    const noMatches = await data('search_clays', { query: 'nonexistent-clay-body-xyz' });
    expect(noMatches).to.deep.equal({ total: 0, clays: [] });

    // get_clay: by slug, exact name, alias, and not-found error path.
    const bySlug = await data('get_clay', { clay: 'reference-stoneware-cone-6' });
    expect(bySlug.name).to.equal('Reference Mid-Fire Stoneware (Cone 6)');
    const byName = await data('get_clay', { clay: 'Plainsman M340' });
    expect(byName.slug).to.equal('plainsman-m340');
    const byAlias = await data('get_clay', { clay: 'Southern Ice' });
    expect(byAlias.name).to.equal('Clayworks Southern Ice Porcelain');
    const missingClay = await call('get_clay', { clay: 'no-such-standard-clay' });
    expect(missingClay.isError).to.equal(true);
    expect(missingClay.content[0]!.text).to.include('No standard clay matching');

    // get_material: materialClass + sheet, fritRole, and soluble flags.
    const om4 = await data('get_material', { name: 'OM-4 Ball Clay' });
    expect((om4.material as Row).materialClass).to.equal('ball clay');
    expect((om4.material as Row).sheet).to.be.an('object');
    const frit = await data('get_material', { name: 'Ferro Frit 3134' });
    expect((frit.material as Row).fritRole).to.equal('base');
    const soda = await data('get_material', { name: 'Soda Ash' });
    expect((soda.material as Row).soluble).to.equal(true);

    // analyze_body: zero-flux kaolin+silica, zero-alumina pure silica, custom oxide material, casting slip checks, unknown material.
    const zeroFlux = await data('analyze_body', {
      lines: [
        { material: 'EPK', amount: 70 },
        { material: 'Silica', amount: 30 }
      ],
      bodyClass: 'porcelain',
      forming: 'casting',
      isCastingSlip: true,
      dryingShrinkage: 9.2,
      language: 'es'
    });
    expect(zeroFlux.silicaToAlumina).to.be.greaterThan(2);
    expect((zeroFlux.checks as Array<{ code: string }>).map((c) => c.code)).to.include('body-drying-shrinkage-high');

    const pureSilicaBody = await data('analyze_body', {
      lines: [{ material: 'Silica', amount: 100 }]
    });
    expect(pureSilicaBody.silicaToAlumina).to.equal(null);

    const customOxideBody = await data('analyze_body', {
      lines: [
        { material: 'Local Dug Clay', amount: 75, analysis: { SiO2: 58, Al2O3: 26, Fe2O3: 4, K2O: 2 }, loi: 9.5 },
        { material: 'Silica', amount: 25 }
      ],
      bodyClass: 'stoneware'
    });
    expect((customOxideBody.firedAnalysis as Record<string, number>).Fe2O3).to.be.greaterThan(3);

    const badBody = await call('analyze_body', {
      lines: [{ material: 'Unknown Raw Clay XYZ', amount: 100 }]
    });
    expect(badBody.isError).to.equal(true);

    // compare_materials: 4 materials with sheets at differing cones, and unknown material error path.
    const compared = await data('compare_materials', {
      materials: ['OM-4 Ball Clay', 'Hawthorn Bond Fireclay', 'EPK Kaolin', 'Custer Spar']
    });
    expect((compared.materials as Row[]).length).to.equal(4);
    expect((compared.cones as { differ: boolean }).differ).to.equal(true);
    expect((compared.sheetComparison as Row[]).length).to.be.greaterThan(0);
    expect((compared.oxideComparison as Row[]).length).to.be.greaterThan(0);

    const badCompare = await call('compare_materials', { materials: ['EPK', 'Unknown Material XYZ'] });
    expect(badCompare.isError).to.equal(true);
    expect(badCompare.content[0]!.text).to.include('Not in the standard material library: Unknown Material XYZ');

    // calculate_test_bar: full ASTM C373 + sizing without lid + custom solidsSg, and boil-only 2-weight input (no sizing, no slip).
    const fullBar = await data('calculate_test_bar', {
      mark: 100,
      dry: 94.2,
      fired: 88.0,
      firedWeight: 52.0,
      soakedWeight: 52.9,
      suspendedWeight: 29.5,
      span: 100,
      bow: 0.3,
      sag: 0.9,
      targetFiredSize: 120,
      targetSlipSg: 1.76,
      solidsSg: 2.65
    });
    expect((fullBar.bar as Record<string, number>).porosity).to.be.greaterThan(0);
    expect((fullBar.bar as Record<string, number>).density).to.be.greaterThan(2);
    expect((fullBar.bar as Record<string, number>).deformation).to.be.closeTo(1.2, 1e-6);
    expect((fullBar.sizing as Row).wetSize).to.be.a('number');
    expect(fullBar.sizing).to.not.have.property('lid');
    expect((fullBar.slip as Row).waterPer100gDry).to.be.a('number');

    const boilOnly = await data('calculate_test_bar', {
      firedWeight: 48.0,
      soakedWeight: 48.96
    });
    expect((boilOnly.bar as Record<string, number>).absorption).to.be.closeTo(2.0, 1e-6);
    expect(boilOnly).to.not.have.property('sizing');
    expect(boilOnly).to.not.have.property('slip');
  });

  it('exercises authenticated MCP clay, material sheet, recipe clayFits, error paths, and confirmChanges approval', async () => {
    const readHeaders = bearer(await makeToken(alice.user, { scopes: ['data:read'] }));
    const tokenStr = await makeToken(alice.user, { scopes: ['data:read', 'data:write'] });
    const writeHeaders = bearer(tokenStr);

    // Empty list_clays initially.
    const emptyList = await data('list_clays', {}, readHeaders);
    expect(emptyList).to.deep.equal({ total: 0, clays: [] });

    // Create a rich clay via MCP create_clay with all optional arguments.
    const created = await data(
      'create_clay',
      {
        name: 'Iron Stoneware #4',
        kind: 'clay body',
        bodyClass: 'stoneware',
        forming: 'handbuilding',
        manufacturer: 'Studio North',
        color: 'Dark brown',
        grog: '10% 40-mesh',
        highIronOrMn: true,
        sheet: { cone: '6', dryingShrinkage: 6.0, totalShrinkage: 12.5, absorption: 1.2 },
        bars: [{ cone: '6', mark: 100, dry: 94, fired: 87.5, firedWeight: 50, soakedWeight: 50.6 }],
        notes: 'Throws and slabs well'
      },
      writeHeaders
    );
    const clayId = created.id as string;

    // Also create a formulated casting slip via REST so list_clays & get_my_clay exercise materials, water, sgTarget, slipSteps, targets, firedAt.
    const slipRes = await as(alice.token).post('/clays/create', {
      name: 'Translucent Slip',
      kind: 'casting slip',
      bodyClass: 'porcelain',
      forming: 'casting',
      manufacturer: 'Porcelain Lab',
      firedAt: { scale: 'orton', low: '6', high: '10', atmospheres: ['oxidation'] },
      targets: { absorption: { max: 0.5 } },
      materials: [
        { name: 'Grolleg China Clay', amount: '50' },
        { name: 'Silica', amount: '25' },
        { name: 'Custer Spar', amount: '25' }
      ],
      water: { amount: 35, basis: 'dry' },
      sgTarget: 1.79,
      slipSteps: [{ date: '2026-12-01', water: 350, deflocculant: 3.2 }],
      notes: ['Age 48 hours']
    });
    const slipId = slipRes.body._id as string;

    const listedAll = await data('list_clays', {}, readHeaders);
    expect(listedAll.total).to.equal(2);
    const listedByMaker = await data('list_clays', { search: 'Porcelain Lab' }, readHeaders);
    expect(listedByMaker.total).to.equal(1);
    expect((listedByMaker.clays as Row[])[0]!.hasRecipe).to.equal(true);

    const fullSlip = await data('get_my_clay', { id: slipId }, readHeaders);
    expect(fullSlip).to.include({
      name: 'Translucent Slip',
      kind: 'casting slip',
      bodyClass: 'porcelain',
      forming: 'casting',
      manufacturer: 'Porcelain Lab',
      sgTarget: 1.79,
      notes: 'Age 48 hours'
    });
    expect(fullSlip.materials).to.have.length(3);
    expect(fullSlip.water).to.deep.equal({ amount: 35, basis: 'dry' });
    expect(fullSlip.slipSteps).to.have.length(1);
    expect(fullSlip.targets).to.deep.equal({ absorption: { max: 0.5 } });
    expect(fullSlip.firedAt).to.be.an('object');

    const fullIron = await data('get_my_clay', { id: clayId }, readHeaders);
    expect(fullIron).to.include({
      color: 'Dark brown',
      grog: '10% 40-mesh',
      highIronOrMn: true
    });

    // get_my_clay not-found & invalid-id error paths.
    const missingId = new mongoose.Types.ObjectId().toString();
    expect((await call('get_my_clay', { id: 'not-an-id' }, readHeaders)).isError).to.equal(true);
    expect((await call('get_my_clay', { id: missingId }, readHeaders)).isError).to.equal(true);

    // update_clay: update all scalar fields + appendBar onto existing bars, then replace bars array directly.
    const appended = await data(
      'update_clay',
      {
        id: clayId,
        rev: 0,
        name: 'Iron Stoneware #4B',
        kind: 'engobe',
        bodyClass: 'sculpture or raku',
        forming: 'sculpture',
        manufacturer: 'Studio South',
        color: 'Black-brown',
        grog: '15% 30-mesh',
        highIronOrMn: false,
        sheet: { cone: '10', totalShrinkage: 13.5, absorption: 0.8 },
        appendBar: { cone: '10', mark: 100, fired: 86.5 },
        notes: 'Updated notes'
      },
      writeHeaders
    );
    expect(appended.rev).to.equal(1);
    expect((await data('get_my_clay', { id: clayId }, readHeaders)).bars).to.have.length(2);

    const replacedBars = await data(
      'update_clay',
      {
        id: clayId,
        rev: 1,
        bars: [{ cone: '6', mark: 100, fired: 88 }]
      },
      writeHeaders
    );
    expect(replacedBars.rev).to.equal(2);
    expect((await data('get_my_clay', { id: clayId }, readHeaders)).bars).to.have.length(1);

    // update_clay error paths: empty changes, invalid id, missing id, stale rev.
    const emptyClayUpdate = await call('update_clay', { id: clayId }, writeHeaders);
    expect(emptyClayUpdate.content[0]!.text).to.include('Give at least one field to change.');
    expect((await call('update_clay', { id: 'bad-id', name: 'X' }, writeHeaders)).isError).to.equal(true);
    expect((await call('update_clay', { id: missingId, name: 'X' }, writeHeaders)).isError).to.equal(true);
    const staleUpdate = await call('update_clay', { id: clayId, rev: 0, name: 'Stale' }, writeHeaders);
    expect(staleUpdate.isError).to.equal(true);
    expect(staleUpdate.content[0]!.text).to.include('rev is now 2');

    // trash_clay error paths: invalid id, missing id, stale rev, full Trash, and hourly delete limit.
    expect((await call('trash_clay', { id: 'bad-id' }, writeHeaders)).isError).to.equal(true);
    expect((await call('trash_clay', { id: missingId }, writeHeaders)).isError).to.equal(true);
    const staleTrash = await call('trash_clay', { id: clayId, rev: 0 }, writeHeaders);
    expect(staleTrash.isError).to.equal(true);

    const ownedBy = String(alice.user._id);
    await Trash.insertMany(
      Array.from({ length: TRASH_MAX_ACCOUNT }, () => ({
        ownedBy,
        fromCollection: 'notes',
        record: {},
        trashedAt: new Date()
      }))
    );
    const fullTrash = await call('trash_clay', { id: clayId }, writeHeaders);
    expect(fullTrash.isError).to.equal(true);
    expect(fullTrash.content[0]!.text).to.include('Trash is full');
    await Trash.deleteMany({ ownedBy });

    const tokenDoc = (await AccessToken.findOne({ userId: alice.user._id }).sort({ _id: -1 }))!;
    process.env.RATE_LIMITS = 'on';
    try {
      for (let i = 0; i < TOKEN_DELETES_PER_HOUR; i++) {
        expect(await countTokenDelete(String(tokenDoc._id))).to.equal(true);
      }
      const rateLimitedTrash = await call('trash_clay', { id: clayId }, writeHeaders);
      expect(rateLimitedTrash.isError).to.equal(true);
      expect(rateLimitedTrash.content[0]!.text).to.include(`moved ${TOKEN_DELETES_PER_HOUR} records to the Trash`);
    } finally {
      process.env.RATE_LIMITS = 'off';
    }

    // move_to_trash with kind: 'clay' stops any active share link on the clay.
    const sharedSlip = await as(alice.token).post('/share/clay/' + slipId);
    expect(sharedSlip).to.have.status(200);
    const movedClay = await data('move_to_trash', { kind: 'clay', id: slipId }, writeHeaders);
    expect(movedClay).to.include({ kind: 'clay', id: slipId });
    expect(await ShareLink.countDocuments({ recipeId: slipId })).to.equal(0);

    // add_my_material & update_my_material with materialClass + sheet, plus validation errors.
    expect((await call('add_my_material', { name: 'Empty Mat', analysis: {} }, writeHeaders)).isError).to.equal(true);
    const addedMat = await data(
      'add_my_material',
      {
        name: 'Kentucky Test Ball Clay',
        analysis: { SiO2: 58.5, Al2O3: 27.2, Fe2O3: 1.1, K2O: 1.4 },
        loi: 9.8,
        materialClass: 'ball clay',
        sheet: { cone: '6', dryingShrinkage: 6.2, totalShrinkage: 12.4, absorption: 2.1, density: 2.6 },
        notes: 'Tested Dec 2026'
      },
      writeHeaders
    );
    const matId = addedMat.id as string;
    const savedMat = (await Material.findById(matId).lean()) as Row;
    expect((savedMat.traits as Row).materialClass).to.equal('ball clay');
    expect((savedMat.sheet as Row).totalShrinkage).to.equal(12.4);

    expect((await call('update_my_material', { id: matId }, writeHeaders)).isError).to.equal(true);
    expect((await call('update_my_material', { id: matId, analysis: {} }, writeHeaders)).isError).to.equal(true);
    const updatedMat = await data(
      'update_my_material',
      {
        id: matId,
        materialClass: 'stoneware clay',
        sheet: { cone: '10', totalShrinkage: 14.0, absorption: 0.5 },
        notes: 'Refired at cone 10'
      },
      writeHeaders
    );
    expect(updatedMat.rev).to.equal(1);
    const reloadedMat = (await Material.findById(matId).lean()) as Row;
    expect((reloadedMat.traits as Row).materialClass).to.equal('stoneware clay');
    expect((reloadedMat.sheet as Row).cone).to.equal('10');

    // Recipe via MCP + coneResults[].clayFits[] read back via get_recipe, plus unknown colorant refusal.
    const badColorant = await call(
      'create_recipe',
      {
        title: 'Bad Stain',
        lines: [
          { material: 'Custer Spar', amount: 50 },
          { material: 'Whiting', amount: 25 },
          { material: 'Silica', amount: 25 }
        ],
        colorants: [{ name: 'Nonexistent Stain 999', amount: 2 }]
      },
      writeHeaders
    );
    expect(badColorant.isError).to.equal(true);

    const createdRecipe = await data(
      'create_recipe',
      {
        title: 'Fit-Tested Liner',
        lines: [
          { material: 'Custer Spar', amount: 40 },
          { material: 'Whiting', amount: 20 },
          { material: 'EPK', amount: 20 },
          { material: 'Silica', amount: 20 }
        ],
        foodSurface: true,
        firing: 'mid'
      },
      writeHeaders
    );
    const recId = createdRecipe.id as string;
    await as(alice.token).put('/recipe/change/' + recId, {
      recipe: {
        coneResults: [
          {
            cone: '6',
            atmosphere: 'oxidation',
            summary: '',
            clayFits: [{ clayId, clayName: 'Iron Stoneware #4B', fitTest: 'iwct', fitResult: 'passed' }]
          }
        ]
      }
    });
    const fetchedRecipe = await data('get_recipe', { id: recId }, readHeaders);
    expect(((fetchedRecipe.coneResults as Row[])[0]!.clayFits as Row[])[0]!.fitResult).to.equal('passed');

    // confirmChanges: 'all' pending-change preview & approval flow for create_clay, update_clay, trash_clay,
    // add_my_material, and update_my_material.
    await User.updateOne({ _id: alice.user._id }, { $set: { confirmChanges: 'all' } });

    // Non-existent or invalid IDs during confirmChanges: 'all' return null from describeClayWrite and refuse immediately.
    const unconfirmedBad = await call('update_clay', { id: 'bad-id', name: 'Nope' }, writeHeaders);
    expect(unconfirmedBad.content[0]!.text).to.include('No clay with id');
    const unconfirmedMissing = await call('trash_clay', { id: missingId }, writeHeaders);
    expect(unconfirmedMissing.content[0]!.text).to.include('No clay with id');

    const approveMcpCall = async (toolName: string, toolArgs: object): Promise<Row> => {
      const waiting = await call(toolName, toolArgs, writeHeaders);
      expect(waiting.isError).to.equal(true);
      const pid = pendingIdFromText(waiting.content[0]!.text);
      const preview = await as(alice.token).get('/pending-changes/' + pid);
      expect(preview).to.have.status(200);
      const approved = await as(alice.token).post('/pending-changes/' + pid + '/approve');
      expect(approved).to.have.status(200);
      expect(approved.body.status).to.equal('done');
      return preview.body as Row;
    };

    const createClayPreview = await approveMcpCall('create_clay', {
      name: 'Confirmed Porcelain',
      kind: 'clay body',
      bodyClass: 'porcelain',
      manufacturer: 'Kiln Co',
      notes: 'Approved on web'
    });
    expect(createClayPreview.changes).to.be.an('array');
    const confirmedClay = await Clay.findOne({ ownedBy, name: 'Confirmed Porcelain' }).lean();
    expect(confirmedClay).to.not.equal(null);

    const updateClayPreview = await approveMcpCall('update_clay', {
      id: String(confirmedClay!._id),
      name: 'Confirmed Porcelain v2',
      manufacturer: 'Kiln Co Ltd',
      notes: 'Edited after approval'
    });
    expect(updateClayPreview.changes).to.be.an('array');
    expect((await Clay.findById(confirmedClay!._id).lean())!.name).to.equal('Confirmed Porcelain v2');

    await approveMcpCall('trash_clay', { id: String(confirmedClay!._id) });
    expect(await Clay.findById(confirmedClay!._id)).to.equal(null);

    const addMatPreview = await approveMcpCall('add_my_material', {
      name: 'Confirmed Feldspar',
      analysis: { SiO2: 67, Al2O3: 18, K2O: 11, Na2O: 3 },
      loi: 0.4,
      notes: 'Approved material'
    });
    expect(addMatPreview.changes).to.be.an('array');
    const confirmedMat = await Material.findOne({ ownedBy, name: 'Confirmed Feldspar' }).lean();
    expect(confirmedMat).to.not.equal(null);

    const updateMatPreview = await approveMcpCall('update_my_material', {
      id: String(confirmedMat!._id),
      loi: 0.6,
      notes: 'Updated LOI'
    });
    expect(updateMatPreview.changes).to.be.an('array');
    expect((await Material.findById(confirmedMat!._id).lean())!.loi).to.equal(0.6);
  });

  it('persists firing links with clay tags across Trash/restore/delete, and imports clays with collisions + Undo', async () => {
    const aliceId = String(alice.user._id);
    const firing = await Firing.create({
      title: 'Cone 6 Ox #1',
      ownedBy: aliceId,
      fieldsIncluded: ['Time', 'Temp'],
      rows: [['1h', '100']]
    });
    const baseBody = await Clay.create({
      name: 'Studio Stoneware Base',
      ownedBy: aliceId,
      bodyClass: 'stoneware'
    });
    const clay = await Clay.create({
      name: 'My B-Mix 5',
      ownedBy: aliceId,
      kind: 'engobe',
      bodyClass: 'stoneware',
      baseClay: { clayId: String(baseBody._id), clayName: 'Studio Stoneware Base' },
      bars: [
        { cone: '6', firingId: String(firing._id), mark: 100, dry: 94, fired: 88 },
        { cone: '04', mark: 100, fired: 94 }
      ]
    });
    await Note.create({
      title: 'Slip fit note',
      content: 'Apply leather-hard',
      ownedBy: aliceId,
      relatedCollection: 'clays',
      relatedId: String(clay._id)
    });

    const recipeRes = await as(alice.token).post('/recipe/create', {
      title: 'Test Clear',
      materials: [{ name: 'Silica', amount: '30' }],
      coneResults: [
        {
          cone: '6',
          atmosphere: 'oxidation',
          summary: '',
          clayFits: [{ clayId: String(clay._id), clayName: 'My B-Mix 5', fitTest: 'iwct', fitResult: 'crazed' }]
        }
      ]
    });
    expect(recipeRes).to.have.status(200);
    const recId = recipeRes.body._id as string;

    // Link firing with clay tag, clayUuid, and test validation + clearing fields + pending-change previews.
    expect(await as(alice.token).post('/recipe/firings/bad-id', { firing: String(firing._id) })).to.have.status(400);
    expect(await as(alice.token).put('/recipe/firings/bad-id/' + firing._id, { result: 'ok' })).to.have.status(400);
    expect(await as(alice.token).delete('/recipe/firings/bad-id/' + firing._id)).to.have.status(400);

    const linkRes = await as(alice.token).post('/recipe/firings/' + recId, {
      firing: String(firing._id),
      result: 'Clear'
    });
    expect(linkRes).to.have.status(200);

    const badClayLink = await as(alice.token).put('/recipe/firings/' + recId + '/' + firing._id, {
      clayId: 'not-an-object-id'
    });
    expect(badClayLink).to.have.status(400);

    const putLink = await as(alice.token).put('/recipe/firings/' + recId + '/' + firing._id, {
      clayId: String(clay._id),
      clayUuid: clay.uuid,
      clayName: 'My B-Mix 5'
    });
    expect(putLink).to.have.status(200);
    expect(putLink.body.firings[0]).to.include({
      clayId: String(clay._id),
      clayUuid: clay.uuid,
      clayName: 'My B-Mix 5'
    });

    // Clear result via null, then restore it via PAT under confirmChanges: 'all' to exercise firing_links previews.
    const clearedResult = await as(alice.token).put('/recipe/firings/' + recId + '/' + firing._id, { result: null });
    expect(clearedResult.body.firings[0]).to.not.have.property('result');

    const patTok = await makeToken(alice.user, { scopes: ['data:read', 'data:write'] });
    const secondFiring = await Firing.create({
      title: 'Cone 6 Ox #2',
      ownedBy: aliceId,
      fieldsIncluded: ['Time'],
      rows: [['2h']]
    });
    await User.updateOne({ _id: alice.user._id }, { $set: { confirmChanges: 'all' } });
    expect(await as(patTok).post('/recipe/firings/bad-id', { firing: String(firing._id) })).to.have.status(400);
    const missingRecId = new mongoose.Types.ObjectId().toString();
    const noRecipeLink = await as(patTok).post('/recipe/firings/' + missingRecId, { firing: String(firing._id) });
    expect(noRecipeLink).to.have.status(404);

    const pendingAddLink = await as(patTok).post('/recipe/firings/' + recId, {
      firing: String(secondFiring._id),
      result: 'Second kiln test'
    });
    expect(pendingAddLink).to.have.status(202);
    const addLinkPreview = await as(alice.token).get('/pending-changes/' + (pendingAddLink.body.pendingId as string));
    expect(addLinkPreview).to.have.status(200);
    await as(alice.token).post('/pending-changes/' + (pendingAddLink.body.pendingId as string) + '/decline');

    const pendingChangeLink = await as(patTok).put('/recipe/firings/' + recId + '/' + firing._id, {
      result: 'Glossy on B-Mix'
    });
    expect(pendingChangeLink).to.have.status(202);
    const linkPreview = await as(alice.token).get('/pending-changes/' + (pendingChangeLink.body.pendingId as string));
    expect(linkPreview).to.have.status(200);
    await as(alice.token).post('/pending-changes/' + (pendingChangeLink.body.pendingId as string) + '/approve');
    await User.updateOne({ _id: alice.user._id }, { $set: { confirmChanges: 'off' } });

    // Trashing the firing hides the recipe link in MCP get_recipe while keeping it stored; restoring brings it back.
    const trashedFiring = await as(alice.token).delete('/firing/delete/' + firing._id);
    expect(trashedFiring).to.have.status(200);
    const readHeaders = bearer(patTok);
    expect((await data('get_recipe', { id: recId }, readHeaders)).firings).to.equal(undefined);

    const restoredFiring = await as(alice.token).post('/trash/restore/' + (trashedFiring.body.trashId as string));
    expect(restoredFiring).to.have.status(200);
    expect((await data('get_recipe', { id: recId }, readHeaders)).firings).to.have.length(1);

    // Export from Alice and import into Bob (relinking clayId on baseClay, recipe.firings, coneResults.clayFits, and notes).
    const exported = await as(alice.token).get('/export');
    expect(exported).to.have.status(200);
    expect(exported.body.records.clays).to.have.length(2);

    const applied = await as(bob.token).post('/import', { file: exported.body });
    expect(applied).to.have.status(200);
    const bobId = String(bob.user._id);
    const bobClays = await Clay.find({ ownedBy: bobId }).sort({ name: 1 }).lean();
    expect(bobClays).to.have.length(2);
    const bobBmix = bobClays.find((c) => c.name === 'My B-Mix 5')!;
    const bobBase = bobClays.find((c) => c.name === 'Studio Stoneware Base')!;
    expect((bobBmix.baseClay as { clayId: string }).clayId).to.equal(String(bobBase._id));

    const bobFiring = (await Firing.findOne({ ownedBy: bobId, title: 'Cone 6 Ox #1' }).lean())!;
    expect((bobBmix.bars![0] as { firingId: string }).firingId).to.equal(String(bobFiring._id));

    const bobRecipes = await Recipe.find({ ownedBy: bobId }).lean();
    expect(bobRecipes[0]!.coneResults[0].clayFits[0].clayId).to.equal(String(bobBmix._id));
    expect((bobRecipes[0]!.firings![0] as { clayId?: string }).clayId).to.equal(String(bobBmix._id));

    const bobNote = await Note.findOne({ ownedBy: bobId, relatedCollection: 'clays' }).lean();
    expect(bobNote!.relatedId).to.equal(String(bobBmix._id));

    // Name collision handling on clays ('skip', 'both', 'replace', and Undo of the replace import),
    // plus dangling clayId / firingId unlinking when referenced records are absent from the archive.
    const orphanId = new mongoose.Types.ObjectId().toString();
    const modifiedArchive = {
      format: 'glazecalc-export',
      version: 1,
      records: {
        clays: [
          {
            name: '  my b-mix 5 ',
            kind: 'engobe',
            bodyClass: 'porcelain',
            notes: ['Updated porcelain variant'],
            baseClay: { clayId: orphanId, clayName: 'Missing Base' },
            bars: [{ cone: '6', firingId: orphanId, mark: 100, fired: 87 }]
          }
        ],
        recipes: [
          {
            title: 'Orphan Fit Glaze',
            materials: [{ name: 'Silica', amount: '50' }],
            firings: [{ firing: orphanId, result: 'dropped' }],
            coneResults: [
              {
                cone: '6',
                summary: 'ok',
                clayFits: [{ clayId: orphanId, clayName: 'Missing Clay', fitResult: 'passed' }]
              }
            ]
          }
        ]
      }
    };

    const preview = await as(bob.token).post('/import/preview', { file: modifiedArchive });
    expect(preview).to.have.status(200);
    expect(preview.body.counts.clays).to.deep.equal({ inFile: 1, new: 0, identical: 0, similar: 1 });
    expect(preview.body.warnings['firing-link-dropped']).to.equal(1);

    // Choice 'skip' leaves Bob's clay untouched.
    const skipped = await as(bob.token).post('/import', {
      file: modifiedArchive,
      choices: { 'clays:0': 'skip' }
    });
    expect(skipped).to.have.status(200);
    expect(skipped.body.counts.clays).to.deep.equal({ added: 0, replaced: 0, skipped: 1 });
    expect((await Clay.findById(bobBmix._id).lean())!.bodyClass).to.equal('stoneware');

    // Choice 'replace' updates Bob's clay in place, strips dangling baseClay.clayId and bar.firingId, and saves a RecordVersion.
    const replaced = await as(bob.token).post('/import', {
      file: { ...modifiedArchive, records: { clays: modifiedArchive.records.clays } },
      choices: { 'clays:0': 'replace' }
    });
    expect(replaced).to.have.status(200);
    expect(replaced.body.counts.clays).to.deep.equal({ added: 0, replaced: 1, skipped: 0 });
    const afterReplace = (await Clay.findById(bobBmix._id).lean())!;
    expect(afterReplace.bodyClass).to.equal('porcelain');
    expect(afterReplace.rev).to.equal(1);
    expect(afterReplace.baseClay as Row).to.not.have.property('clayId');
    expect(afterReplace.bars![0] as Row).to.not.have.property('firingId');
    expect(await RecordVersion.countDocuments({ recordId: String(bobBmix._id) })).to.equal(1);

    // Undo of the import restores Bob's replaced clay back to stoneware!
    const undone = await as(bob.token).post('/import/undo/' + (replaced.body.importId as string));
    expect(undone).to.have.status(200);
    const afterUndo = (await Clay.findById(bobBmix._id).lean())!;
    expect(afterUndo.bodyClass).to.equal('stoneware');
    expect(afterUndo.rev).to.equal(2);

    // Choice 'both' adds a duplicate-named clay alongside Bob's existing clay.
    const keptBoth = await as(bob.token).post('/import', {
      file: { ...modifiedArchive, records: { clays: modifiedArchive.records.clays } },
      choices: { 'clays:0': 'both' }
    });
    expect(keptBoth).to.have.status(200);
    expect(await Clay.countDocuments({ ownedBy: bobId })).to.equal(3);

    // Permanently deleting Alice's firing from Trash pulls the link off Alice's recipe.
    const reTrashedFiring = await as(alice.token).delete('/firing/delete/' + firing._id);
    const permDel = await as(alice.token).delete('/trash/delete/' + (reTrashedFiring.body.trashId as string));
    expect(permDel).to.have.status(200);
    expect((await Recipe.findById(recId).lean())!.firings).to.deep.equal([]);

    // GDPR account deletion removes Alice's clays.
    await deleteAccount(alice.user._id);
    expect(await Clay.countDocuments({ ownedBy: aliceId })).to.equal(0);
  });
});
