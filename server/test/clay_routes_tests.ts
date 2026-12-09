import { deleteAccount } from '../lib/account_data.ts';
import Clay from '../models/clay.ts';
import Firing from '../models/firing.ts';
import Recipe from '../models/recipe.ts';
import ShareLink from '../models/share_link.ts';
import { api, expect, makeUser } from './support/app.ts';
import { makeToken } from './support/tokens.ts';

type TestUser = Awaited<ReturnType<typeof makeUser>>;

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

describe('clays routes and lifecycle', () => {
  let alice: TestUser;
  let bob: TestUser;

  beforeEach(async () => {
    [alice, bob] = await Promise.all([makeUser(), makeUser()]);
  });

  it('saves a spec-only commercial or studio clay without any recipe materials', async () => {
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

  it('supports read-only share links for Clay records and stops sharing on Trash', async () => {
    const created = await as(alice.token).post('/clays/create', {
      name: 'Shared Stoneware Body',
      bodyClass: 'stoneware',
      materials: [{ name: 'OM-4 Ball Clay', amount: '40' }],
      notes: ['Private studio note']
    });
    const id = created.body._id as string;

    const made = await as(alice.token).post('/share/clay/' + id, { includeNotes: false });
    expect(made).to.have.status(200);
    const secret = made.body.secret as string;

    const viewed = await api().get('/shared/clay').set('X-Share-Secret', secret);
    expect(viewed).to.have.status(200);
    expect(viewed.body.recordKind).to.equal('clay');
    expect(viewed.body.name).to.equal('Shared Stoneware Body');
    expect(viewed.body.notes).to.equal(undefined);

    const del = await as(alice.token).delete('/clays/delete/' + id);
    expect(del).to.have.status(200);
    expect(await ShareLink.findOne({ recipeId: id })).to.equal(null);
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

  it('persists Recipe coneResults[].clayFits[] with empty summary and round-trips export/import + account deletion', async () => {
    const firing = await Firing.create({
      title: 'Cone 6 Ox #1',
      ownedBy: String(alice.user._id),
      fieldsIncluded: ['Time', 'Temp'],
      rows: [['1h', '100']]
    });
    const clay = await Clay.create({
      name: 'My B-Mix 5',
      ownedBy: String(alice.user._id),
      bodyClass: 'stoneware',
      bars: [{ cone: '6', firingId: String(firing._id), mark: 100, dry: 94, fired: 88 }]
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
    expect(recipeRes.body.coneResults).to.have.length(1);
    expect(recipeRes.body.coneResults[0].clayFits[0].fitResult).to.equal('crazed');

    // Link firing with clay tag.
    const linkRes = await as(alice.token).post('/recipe/firings/' + recipeRes.body._id, {
      firing: String(firing._id),
      result: 'Clear'
    });
    expect(linkRes).to.have.status(200);
    const putLink = await as(alice.token).put('/recipe/firings/' + recipeRes.body._id + '/' + firing._id, {
      clayId: String(clay._id),
      clayName: 'My B-Mix 5'
    });
    expect(putLink).to.have.status(200);
    expect(putLink.body.firings[0].clayName).to.equal('My B-Mix 5');

    // Export from Alice and import into Bob.
    const exported = await as(alice.token).get('/export');
    expect(exported).to.have.status(200);
    expect(exported.body.records.clays).to.have.length(1);

    const applied = await as(bob.token).post('/import', { file: exported.body });
    expect(applied).to.have.status(200);
    const bobClays = await Clay.find({ ownedBy: String(bob.user._id) }).lean();
    expect(bobClays).to.have.length(1);
    const bobRecipes = await Recipe.find({ ownedBy: String(bob.user._id) }).lean();
    expect(bobRecipes[0]!.coneResults[0].clayFits[0].clayId).to.equal(String(bobClays[0]!._id));

    // GDPR account deletion removes Alice's clays.
    await deleteAccount(alice.user._id);
    expect(await Clay.countDocuments({ ownedBy: String(alice.user._id) })).to.equal(0);
  });
});
