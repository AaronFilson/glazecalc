import { expect } from 'chai';
import body from '../../lib/body/index.js';
import recipe from '../../lib/recipe/index.js';
import results from '../../lib/cones/results.js';

describe('lib/body wrappers and helpers', () => {
  it('calculates zero-flux clay-body chemistry cleanly with English warnings', () => {
    const pureKaolin = {
      name: 'Pure Kaolin',
      formula: { Al2O3: 1, SiO2: 2, H2O: 2 }
    };
    const silica = { name: 'Silica', formula: { SiO2: 1 } };
    const out = body.calculateBody([
      { material: pureKaolin, amount: 70 },
      { material: silica, amount: 30 }
    ]);
    expect(out.umf).to.equal(null);
    expect(out.groups).to.equal(null);
    expect(out.alumina).to.be.an('array');
    expect(out.siAlRatio).to.be.greaterThan(2);
    expect(out.fluxMol).to.equal(0);
    expect(out.warnings).to.be.an('array');
    expect(out.warningCodes).to.be.an('array');
  });

  it('computes body makeup and worded bodyChecks warnings', () => {
    const makeup = body.bodyMakeup([
      { material: { category: 'clay' }, amount: 55 },
      { material: { category: 'feldspar' }, amount: 30 },
      { material: { category: 'silica' }, amount: 15 }
    ]);
    expect(makeup).to.not.equal(null);
    expect(makeup!.plastic).to.be.closeTo(55, 1e-6);
    expect(makeup!.silica).to.be.closeTo(15, 1e-6);

    const checks = body.bodyChecks({
      bodyClass: 'porcelain',
      forming: 'casting',
      isCastingSlip: true,
      expansion: 6.1,
      makeup,
      dryingShrinkage: 8.2
    });
    const codes = checks.map((w) => w.code);
    expect(codes).to.include('body-expansion-quartz');
    expect(codes).to.include('body-porcelain-low-silica');
    expect(codes).to.include('body-drying-shrinkage-high');
    expect(checks.every((w) => typeof w.message === 'string' && w.message.length > 0)).to.equal(true);
  });

  it('computes SHAB / ASTM C373 bar results, vitrification curves, and slip mix totals', () => {
    const bar = body.barResults({
      mark: 100,
      dry: 94,
      fired: 88,
      firedWeight: 50,
      soakedWeight: 50.8,
      suspendedWeight: 28,
      bow: 0.5,
      sag: 1.2
    });
    expect(bar.dryingShrinkage).to.be.closeTo(6, 1e-6);
    expect(bar.totalShrinkage).to.be.closeTo(12, 1e-6);
    expect(bar.absorption).to.be.closeTo(1.6, 1e-6);
    expect(bar.porosity).to.be.greaterThan(0);
    expect(bar.density).to.be.greaterThan(2);
    expect(bar.deformation).to.be.closeTo(1.7, 1e-6);

    const curve = body.vitrification([
      { cone: '6', absorption: 1.6, totalShrinkage: 12 },
      { cone: '04', absorption: 11.2, totalShrinkage: 7.5 },
      { cone: '10', absorption: 0.4, totalShrinkage: 13.5 }
    ]);
    expect(curve.map((p) => p.cone)).to.deep.equal(['04', '6', '10']);
    const range = body.maturityRange(curve, body.BODIES.classes.stoneware);
    expect(range).to.deep.equal({ low: '6', high: '6' });

    const totals = body.slipMixTotals(300, [{ deflocculant: 2, water: 20 }, { deflocculant: 1 }], 1000);
    expect(totals.deflocculant?.amount).to.equal(3);
    expect(totals.deflocculant?.percent).to.be.closeTo(0.3, 1e-6);
    expect(totals.water?.amount).to.equal(320);
    expect(body.daysBetween('2026-12-01', '2026-12-08')).to.equal(7);
  });

  it('exposes body slurry and solids-density helpers via lib/body and lib/recipe', () => {
    const water = body.waterPer100(1.78, 2.6);
    expect(water).to.be.a('number');
    expect(recipe.sgFromWaterPer100(water!, 2.6)).to.be.closeTo(1.78, 1e-6);
    expect(recipe.convertWaterBasis(25, 'dry')).to.be.closeTo(20, 1e-6);
    expect(recipe.convertWaterBasis(20, 'wet')).to.be.closeTo(25, 1e-6);
    const solids = recipe.bodySolidsSg([
      { name: 'EPK Kaolin', amount: 50, sheet: { density: 2.6 } },
      { name: 'Kyanite', amount: 50, sheet: { density: 3.61 } }
    ]);
    expect(solids.worked).to.equal(true);
    expect(solids.sg).to.be.greaterThan(2.9);
  });

  it('calculates wet <-> fired sizing, lid clearance, slugs, and empirical glaze-fit benchmarks', () => {
    expect(body.wetFromFired(100, 12)).to.be.closeTo(113.636, 1e-2);
    expect(body.firedFromWet(113.6363636, 12)).to.be.closeTo(100, 1e-2);
    expect(body.shrinkageFromSizes(100, 88)).to.be.closeTo(12, 1e-6);
    expect(body.wetFromFired(100, 99)).to.equal(null);

    const lid = body.lidWetSizes({ targetFired: 100, clearance: 3, totalShrinkagePct: 12 });
    expect(lid).to.not.equal(null);
    expect(lid!.targetLidFired).to.equal(97);
    expect(lid!.galleryWet).to.be.closeTo(113.636, 1e-2);
    expect(lid!.lidWet).to.be.closeTo(110.227, 1e-2);

    expect(body.claySlug('Laguna B-Mix 5 (WC-401)')).to.equal('laguna-b-mix-5-wc-401');
    expect(body.slugOfClay({ slug: 'shigaraki-shirotsuchi', name: '信楽白土' })).to.equal('shigaraki-shirotsuchi');

    const bench = body.clayFitBenchmark(
      7.8,
      [
        { title: 'Clear 1', expansion: 6.8, fitResult: 'passed', fitTest: 'iwct' },
        { title: 'Clear 2', expansion: 7.5, fitResult: 'crazed', fitTest: 'bwiw' }
      ],
      { umf: { SiO2: 3.2, Al2O3: 0.55, B2O3: 0.2, Li2O: 0.08 } }
    );
    expect(bench.status).to.equal('above-crazed');
    expect(bench.caveats).to.deep.equal(['matte-crystalline', 'high-boron', 'lithium']);
  });

  it('preserves coneResults entries with clayFits even when summary is empty', () => {
    const cleaned = results.cleanConeResults([
      {
        cone: '6',
        atmosphere: 'oxidation',
        summary: '',
        clayFits: [{ clayName: 'Laguna B-Mix 5', fitTest: 'iwct', fitResult: 'crazed', notes: 'Fine crazing' }]
      }
    ]);
    expect(cleaned).to.deep.equal([
      {
        cone: '6',
        atmosphere: 'oxidation',
        summary: '',
        clayFits: [{ clayName: 'Laguna B-Mix 5', fitTest: 'iwct', fitResult: 'crazed', notes: 'Fine crazing' }]
      }
    ]);
    expect(
      results.coneResultsProblem([{ cone: '6', summary: '', clayFits: [{ clayName: 'X', fitResult: 'bad' }] }])
    ).to.equal('clayFits');
  });
});
