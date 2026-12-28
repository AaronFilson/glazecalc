// The UUIDs (docs/adr/0030-nameless-chemistry-core.md): every material and additive has one, a new
// one gets one, and a UUID brought on create is kept only when no other record already holds it.
import standardData from '../../data/index.js';
import Material from '../models/material.ts';
import { expect, makeUser } from './support/app.ts';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe('UUIDs: records and recipe lines', () => {
  it('gives every standard record its own, fixed in data/', () => {
    const records = [...standardData.load('materials'), ...standardData.load('additives')] as Array<{ uuid?: string }>;
    expect(records.every((record) => UUID.test(record.uuid ?? ''))).to.equal(true);
    expect(new Set(records.map((record) => record.uuid)).size).to.equal(records.length);
  });

  it('gives a new record one of its own', async () => {
    const { user } = await makeUser();
    const made = await Material.create({
      name: 'My spar',
      ownedBy: String(user._id),
      fields: [{ name: 'SiO2', amount: '70' }],
      percentmole: 'percent',
      equivalent: 1,
      formulaweight: 1,
      loi: 0,
      molecularweight: 1
    });
    expect(made.uuid).to.match(UUID);
  });

  it('keeps a UUID a new record brings only if no other record has it', async () => {
    const { user } = await makeUser();
    const shape = {
      ownedBy: String(user._id),
      fields: [{ name: 'SiO2', amount: '70' }],
      percentmole: 'percent' as const,
      equivalent: 1,
      formulaweight: 1,
      loi: 0,
      molecularweight: 1
    };
    const first = await Material.create({ ...shape, name: 'Mine', uuid: '00000000-0000-4000-8000-0000000000aa' });
    expect(first.uuid).to.equal('00000000-0000-4000-8000-0000000000aa');
    // A copy of it (or of a standard record) is another record: it gets its own.
    const copy = await Material.create({ ...shape, name: 'Mine (copy)', uuid: first.uuid });
    expect(copy.uuid).to.match(UUID).and.not.equal(first.uuid);
  });
});
