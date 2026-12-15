import { expect } from 'chai';
import standardData from '../../data/index.js';
import body from '../../lib/body/index.js';
import regions from '../../lib/regions/index.js';
import languages from '../../lib/regions/languages.js';
import Clay from '../models/clay.ts';

const RESERVED_SLUGS = new Set(['compare', 'new', 'edit', 'search']);

describe('standard clays catalog (data/clays.ndjson)', () => {
  const clays = standardData.load('clays') as Array<Record<string, unknown>>;

  it('ships a rich, primary-sourced global standard clay catalog', () => {
    expect(clays.length).to.be.at.least(100);
  });

  it('validates every standard clay against the Clay schema, unique ids/uuids/slugs, and live lang codes', async () => {
    const ids = new Set<string>();
    const uuids = new Set<string>();
    const slugs = new Set<string>();
    const live = new Set<string>(languages.LIVE_LANGUAGES);

    for (const record of clays) {
      const id = String(record._id);
      const uuid = String(record.uuid ?? '');
      const slug = body.slugOfClay(record as { slug?: string; name?: string });
      const lang = String(record.lang ?? 'en');

      expect(record.ownedBy, `${record.name}: ownedBy`).to.equal('Standard');
      expect(ids.has(id), `duplicate _id ${id}`).to.equal(false);
      ids.add(id);
      expect(uuid, `${record.name}: uuid`).to.match(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      );
      expect(uuids.has(uuid), `duplicate uuid ${uuid}`).to.equal(false);
      uuids.add(uuid);
      expect(slug, `${record.name}: slug`).to.match(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(RESERVED_SLUGS.has(slug), `reserved slug ${slug}`).to.equal(false);
      expect(slugs.has(slug), `duplicate slug ${slug}`).to.equal(false);
      slugs.add(slug);
      expect(live.has(lang), `${record.name}: unknown lang ${lang}`).to.equal(true);
      expect(record.region, `${record.name}: region`).to.be.an('array').with.length.at.least(1);

      const source = record.source as { name?: string; kind?: string } | undefined;
      expect(source?.name, `${record.name}: source.name`).to.be.a('string').and.not.equal('');
      expect(source?.kind, `${record.name}: source.kind`).to.be.a('string').and.not.equal('');

      await new Clay(record).validate();
    }
  });

  // A clay's region list says where it is sold, in lib/regions' codes (so Britain is GB, not UK), with EU for the
  // European Union; a country lib/regions has no region for yet is named in COUNTRIES_WITHOUT_REGION, so a code
  // no reader's region can match is never there by mistake.
  it('names where each clay is sold by region code, EU, or a country with no region yet', () => {
    const known = new Set<string>([...regions.REGION_CODES, body.EU_CODE, ...body.COUNTRIES_WITHOUT_REGION]);
    for (const code of body.COUNTRIES_WITHOUT_REGION) {
      expect(regions.REGION_CODES, `${code} has a region now: take it out of COUNTRIES_WITHOUT_REGION`).to.not.include(
        code
      );
    }
    for (const record of clays) {
      for (const code of (record.region as string[] | undefined) ?? []) {
        expect(known.has(code), `${record.name}: region ${code}`).to.equal(true);
      }
    }
  });

  it('finds a clay in each region it is sold in, an EU member among them for a clay sold across the EU', () => {
    const potclays = { region: ['GB', 'IE'] };
    expect(body.claySoldIn(potclays, 'GB')).to.equal(true);
    expect(body.claySoldIn(potclays, 'uk'), 'UK is read as GB').to.equal(true);
    expect(body.claySoldIn(potclays, 'IE')).to.equal(true);
    expect(body.claySoldIn(potclays, 'EU'), 'sold in Ireland, an EU member').to.equal(true);
    expect(body.claySoldIn(potclays, 'FR')).to.equal(false);

    const sio2 = { region: ['ES', 'EU'] };
    expect(body.claySoldIn(sio2, 'FR'), 'an EU member').to.equal(true);
    expect(body.claySoldIn(sio2, 'GB'), 'not in the EU').to.equal(false);
    expect(body.claySoldIn(sio2, 'US')).to.equal(false);

    expect(body.claySoldIn({ region: ['US'] }, 'EU')).to.equal(false);
    expect(body.claySoldIn({ region: ['US'] }, '')).to.equal(false);
    expect(body.claySoldIn({}, 'US')).to.equal(false);
  });
});
