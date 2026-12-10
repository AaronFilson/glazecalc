import { expect } from 'chai';
import body from '../../lib/body/index.js';
import type { FitPeer } from '../../lib/body/fit.js';
import results from '../../lib/cones/results.js';
import recipe from '../../lib/recipe/index.js';

describe('lib/body wrappers and helpers', () => {
  it('calculates zero-flux, zero-alumina, and flux-bearing body chemistry cleanly with English warnings', () => {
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

    // Zero-alumina body and zero-amount skipped line; flux-bearing body computes UMF + groups.
    const pureSilica = body.calculateBody([{ material: silica, amount: 100 }]);
    expect(pureSilica.siAlRatio).to.equal(null);
    expect(pureSilica.alumina).to.equal(null);

    const fluxBody = body.calculateBody([
      { material: silica, amount: 0 },
      { material: { name: 'Spar', analysis: { SiO2: 68, Al2O3: 18, K2O: 10, Na2O: 4 } }, amount: 50 },
      { material: pureKaolin, amount: 50 }
    ]);
    expect(fluxBody.umf).to.not.equal(null);
    expect(fluxBody.groups).to.not.equal(null);
    expect(fluxBody.knaoMol).to.be.greaterThan(0);
    expect(fluxBody.fluxMol).to.be.greaterThan(0);

    expect(() => body.calculateBody([])).to.throw();

    // Direct aluminaFormula & bodyChemistry edge branches (no alumina, trace filtering, analysis-only, empty).
    expect(body.aluminaFormula({ SiO2: 3 })).to.equal(null);
    const alFormula = body.aluminaFormula({ Al2O3: 1, SiO2: 4, Fe2O3: 0.0001 });
    expect(alFormula).to.deep.equal([
      ['Al2O3', 1],
      ['SiO2', 4]
    ]);

    const fromAnalysis = body.bodyChemistry({
      analysis: { SiO2: 65, Al2O3: 20, K2O: 10, Fe2O3: 1.2, TiO2: 0.3, MnO: 0.001 }
    });
    expect(fromAnalysis.ironTitania).to.be.closeTo(1.5, 1e-6);
    expect(fromAnalysis.knaoMol).to.be.greaterThan(0);
    expect(fromAnalysis.percent.some(([ox]) => ox === 'MnO')).to.equal(false);

    const fromUmf = body.bodyChemistry({
      analysis: { SiO2: 70, Al2O3: 20, CaO: 10 },
      umf: { CaO: 1, Al2O3: 1.1, SiO2: 6.5 }
    });
    expect(fromUmf.fluxMol).to.be.greaterThan(0);

    const emptyChem = body.bodyChemistry({ analysis: {} });
    expect(emptyChem.knaoMol).to.equal(0);
    expect(emptyChem.fluxMol).to.equal(0);
    expect(emptyChem.alumina).to.equal(null);
  });

  it('computes bodyPart classifications, bodyMakeup edge cases, and all bodyChecks warnings', () => {
    expect(body.isPlasticClass('ball clay')).to.equal(true);
    expect(body.isPlasticClass('silica')).to.equal(false);
    expect(body.isPlasticClass(undefined)).to.equal(false);

    const unclassifiedMat = { name: 'Mystery Local Clay', ownedBy: 'Standard', traits: { unclassified: true } };
    const stdBall = { name: 'Std Ball Clay', ownedBy: 'Standard', traits: { materialClass: 'ball clay' } };
    const stdSilica = { name: 'Std Silica', ownedBy: 'Standard', traits: { materialClass: 'silica' } };
    const stdSpar = { name: 'Std Feldspar', ownedBy: 'Standard', traits: { materialClass: 'feldspar' } };
    const stdPlasticizer = { name: 'Std Hectorite', ownedBy: 'Standard', traits: { materialClass: 'plasticizer' } };

    expect(body.bodyPart(null)).to.equal('other');
    expect(body.bodyPart(unclassifiedMat)).to.equal(null);
    expect(body.bodyPart({ name: 'Molochite 200' })).to.equal('other');
    expect(body.bodyPart(stdBall)).to.equal('plastic');
    expect(body.bodyPart(stdSilica)).to.equal('silica');
    expect(body.bodyPart(stdSpar)).to.equal('other');
    expect(body.bodyPart({ name: 'Bentonite' })).to.equal('plastic');
    expect(body.bodyPart({ name: 'Silica' })).to.equal('silica');
    expect(body.bodyPart({ category: 'silica' })).to.equal('silica');
    expect(body.bodyPart({ name: 'Whiting' })).to.equal('other');

    expect(body.bodyMakeup([])).to.equal(null);
    expect(body.bodyMakeup([{ material: { name: 'Silica' }, amount: 0 }])).to.equal(null);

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

    // Unclassified materials + high bentonite plasticizer + null expansion + low/high casting plastic range.
    const withUnknown = body.bodyMakeup([
      { material: stdPlasticizer, amount: 5 },
      { material: unclassifiedMat, amount: 45 },
      { material: unclassifiedMat, amount: 50 }
    ]);
    expect(withUnknown!.unknown).to.deep.equal(['Mystery Local Clay']);
    expect(withUnknown!.plasticizer).to.be.closeTo(5, 1e-6);

    const unknownChecks = body.bodyChecks({
      bodyClass: 'porcelain',
      isCastingSlip: true,
      expansion: null,
      makeup: withUnknown,
      dryingShrinkage: 4.0
    });
    expect(unknownChecks.map((w) => w.code)).to.deep.equal([
      'body-unclassified-materials',
      'body-casting-bentonite-high'
    ]);

    const lowPlasticCasting = body.bodyChecks({
      forming: 'casting',
      makeup: { plastic: 15, nonPlastic: 85, plasticizer: 0, silica: 25, unknown: [] }
    });
    expect(lowPlasticCasting.map((w) => w.code)).to.include('body-casting-plastic-range');

    const highPlasticCasting = body.bodyChecks({
      isCastingSlip: true,
      makeup: { plastic: 90, nonPlastic: 10, plasticizer: 0, silica: 10, unknown: [] }
    });
    expect(highPlasticCasting.map((w) => w.code)).to.include('body-casting-plastic-range');
  });

  it('computes SHAB / ASTM C373 bar results, vitrification curves, cone sorting, and slip mix totals', () => {
    expect(body.barResults(null)).to.deep.equal({});
    expect(body.barResults(undefined)).to.deep.equal({});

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
    expect(bar.firingShrinkage).to.be.closeTo((6 / 94) * 100, 1e-6);
    expect(bar.totalShrinkage).to.be.closeTo(12, 1e-6);
    expect(bar.absorption).to.be.closeTo(1.6, 1e-6);
    expect(bar.porosity).to.be.greaterThan(0);
    expect(bar.density).to.be.greaterThan(2);
    expect(bar.deformation).to.be.closeTo(1.7, 1e-6);

    // Comma-decimal strings, missing bow, and invalid/rejected measurements.
    const commaBar = body.barResults({
      mark: '100,0',
      fired: '87,5',
      firedWeight: '40,0',
      soakedWeight: '41,0',
      sag: '0,8',
      bow: '   '
    });
    expect(commaBar.totalShrinkage).to.be.closeTo(12.5, 1e-6);
    expect(commaBar.absorption).to.be.closeTo(2.5, 1e-6);
    expect(commaBar.deformation).to.be.closeTo(0.8, 1e-6);

    const invalidBar = body.barResults({
      mark: {},
      dry: NaN,
      firedWeight: 50,
      soakedWeight: 48,
      suspendedWeight: 49,
      sag: -0.2
    });
    expect(invalidBar).to.deep.equal({});

    // Cone sorting fallbacks, target checks, vitrification from raw bars, and maturityRange edge cases.
    expect(body.coneSortKey('orton', '^04')).to.be.lessThan(body.coneSortKey('orton', '6'));
    expect(body.coneSortKey('orton', '04-02')).to.equal(-4);
    expect(body.coneSortKey('orton', '9-10')).to.equal(9);
    expect(body.coneSortKey('orton', '0.5')).to.equal(0.5);
    expect(body.coneSortKey('orton', 'bisque')).to.equal(Infinity);

    expect(body.insideTargets({ cone: '6', firings: 1, shrinkage: 12 }, { absorption: { max: 2 } })).to.equal(null);
    const hit = body.insideTargets(
      { cone: '6', firings: 1, absorption: 1.2, shrinkage: 12 },
      { absorption: { min: 0.5, max: 2 }, shrinkage: { min: 10, max: 14 } }
    );
    expect(hit).to.equal(true);
    expect(body.insideTargets({ cone: '6', firings: 1, absorption: 4.5 }, { absorption: { max: 2 } })).to.equal(false);

    const curve = body.vitrification([
      { cone: '' },
      { cone: '6' },
      { cone: '^6', bar: { mark: 100, fired: 88, firedWeight: 50, soakedWeight: 50.8 } },
      { cone: '6', absorption: 1.6, totalShrinkage: 12 },
      { cone: '04', absorption: 11.2, totalShrinkage: 7.5 },
      { cone: '10', absorption: 0.4, totalShrinkage: 13.5 },
      { cone: 'custom-b', totalShrinkage: 9 },
      { cone: 'custom-a', absorption: 5 }
    ]);
    expect(curve.map((p) => p.cone)).to.deep.equal(['04', '6', '10', 'custom-a', 'custom-b']);
    expect(curve.find((p) => p.cone === '6')!.firings).to.equal(2);
    const range = body.maturityRange(curve, body.BODIES.classes.stoneware);
    expect(range).to.deep.equal({ low: '6', high: '6' });
    expect(body.maturityRange([{ cone: '04', firings: 1, absorption: 12 }], { absorption: { max: 1 } })).to.equal(null);

    const totals = body.slipMixTotals(300, [{ deflocculant: 2, water: 20 }, { deflocculant: 1 }], 1000);
    expect(totals.deflocculant?.amount).to.equal(3);
    expect(totals.deflocculant?.percent).to.be.closeTo(0.3, 1e-6);
    expect(totals.water?.amount).to.equal(320);

    const commaTotals = body.slipMixTotals('300,5', [{ deflocculant: '2,5', water: '' }, { deflocculant: null }]);
    expect(commaTotals.deflocculant).to.deep.equal({ amount: 2.5, percent: null });
    expect(commaTotals.water).to.deep.equal({ amount: 300.5, percent: null });
    expect(body.slipMixTotals(undefined, [])).to.deep.equal({ deflocculant: null, water: null });

    expect(body.daysBetween('2026-12-01', '2026-12-08')).to.equal(7);
    expect(body.daysBetween('invalid', '2026-12-08')).to.equal(null);
    expect(body.daysBetween('2026-12-01', 'invalid')).to.equal(null);
  });

  it('compares material data sheets and raw analyses across formula, analysis, percent, and molecular shapes', () => {
    expect(body.effectiveSheet(undefined)).to.equal(undefined);
    expect(body.effectiveSheet({ dryingShrinkage: 5 })).to.deep.equal({ dryingShrinkage: 5 });

    const multiConeSheet = {
      dryingShrinkage: 6,
      fired: [
        { cone: '^6', totalShrinkage: 11.5, absorption: 2.2 },
        { cone: '10', totalShrinkage: 13.4, absorption: 0.5 }
      ]
    };
    expect(body.effectiveSheet(multiConeSheet, '6')!.totalShrinkage).to.equal(11.5);
    expect(body.effectiveSheet(multiConeSheet, '99')!.totalShrinkage).to.equal(13.4);
    expect(body.effectiveSheet({ fired: [{ celsius: 1240, totalShrinkage: 12 }] })!.cone).to.equal('1240 °C');

    const sheetRows = body.compareSheets([
      { sheet: { dryingShrinkage: '5,5', mesh: '200 mesh', totalShrinkage: 12 } },
      { sheet: { dryingShrinkage: '6,5', mesh: '325 mesh' } },
      {}
    ]);
    const dryRow = sheetRows.find((r) => r.field === 'dryingShrinkage')!;
    expect(dryRow.deltas).to.deep.equal([null, 1, null]);
    const meshRow = sheetRows.find((r) => r.field === 'mesh')!;
    expect(meshRow.deltas).to.deep.equal([null, null, null]);

    const missingFirstSheet = body.compareSheets([{}, { sheet: { dryingShrinkage: 6 } }]);
    expect(missingFirstSheet[0]!.deltas).to.deep.equal([null, null]);

    const conesDiff = body.sheetCones([
      { sheet: { cone: '^6', totalShrinkage: 12 } },
      { sheet: { cone: '10', absorption: 0.4 } },
      { sheet: { dryingShrinkage: 5 } }
    ]);
    expect(conesDiff).to.deep.equal({ cones: ['6', '10', ''], differ: true });

    expect(body.rawAnalysis(null)).to.equal(null);
    expect(body.rawAnalysis({ name: 'Empty' })).to.equal(null);
    expect(body.rawAnalysis({ name: 'Zero Formula', formula: { SiO2: 0 } })).to.equal(null);
    const zeroMol = body.rawAnalysis({
      name: 'Zero Molecular',
      fields: [{ name: 'CaO', amount: 0 }],
      percentmole: 'molecular'
    });
    expect(zeroMol).to.equal(null);

    const fromFormula = body.rawAnalysis({ name: 'Kaolinite', formula: { Al2O3: 1, SiO2: 2, H2O: 2 } });
    expect(fromFormula!.loi).to.be.greaterThan(13);

    const fromAnalysis = body.rawAnalysis({ name: 'Custom', analysis: { SiO2: 65, Al2O3: 20 }, loi: 5 });
    expect(fromAnalysis!.oxides.SiO2).to.equal(65);
    expect(fromAnalysis!.loi).to.equal(5);

    const fromPercent = body.rawAnalysis({
      name: 'Pct Mat',
      fields: [{ name: 'SiO2', amount: '60,5' }],
      percentmole: 'percent',
      loi: 4
    });
    expect(fromPercent!.oxides.SiO2).to.be.closeTo(60.5, 1e-6);

    const fromMolecularImplied = body.rawAnalysis({
      name: 'Whiting Implied',
      fields: [{ name: 'CaO', amount: 1 }],
      percentmole: 'molecular',
      molecularweight: 100.09
    });
    expect(fromMolecularImplied!.loi).to.be.closeTo(43.97, 0.1);

    const comparedOxides = body.compareAnalyses([
      null,
      { name: 'A', analysis: { SiO2: 60 }, loi: 5 },
      { name: 'B', analysis: { SiO2: 70, Al2O3: 15 }, loi: 2 }
    ]);
    expect(comparedOxides.some((r) => r.oxide === 'LOI')).to.equal(true);
    expect(comparedOxides[0]!.deltas).to.deep.equal([null, null, null]);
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

  it('calculates wet <-> fired sizing, lid clearance, slugs, and all empirical glaze-fit benchmark states', () => {
    expect(body.wetFromFired(100, 12)).to.be.closeTo(113.636, 1e-2);
    expect(body.wetFromFired(100, 0)).to.equal(100);
    expect(body.wetFromFired(0, 12)).to.equal(null);
    expect(body.wetFromFired(-10, 12)).to.equal(null);
    expect(body.wetFromFired(100, -1)).to.equal(null);
    expect(body.wetFromFired(100, 95)).to.equal(null);
    expect(body.wetFromFired(100, 99)).to.equal(null);
    expect(body.wetFromFired(100, NaN)).to.equal(null);

    expect(body.firedFromWet(113.6363636, 12)).to.be.closeTo(100, 1e-2);
    expect(body.firedFromWet(100, 0)).to.equal(100);
    expect(body.firedFromWet(0, 12)).to.equal(null);
    expect(body.firedFromWet(-5, 12)).to.equal(null);
    expect(body.firedFromWet(100, -0.5)).to.equal(null);
    expect(body.firedFromWet(100, 95)).to.equal(null);

    expect(body.shrinkageFromSizes(100, 88)).to.be.closeTo(12, 1e-6);
    expect(body.shrinkageFromSizes(100, 100)).to.equal(0);
    expect(body.shrinkageFromSizes(0, 88)).to.equal(null);
    expect(body.shrinkageFromSizes(100, 0)).to.equal(null);
    expect(body.shrinkageFromSizes(88, 100)).to.equal(null);

    const lid = body.lidWetSizes({ targetFired: 100, clearance: 3, totalShrinkagePct: 12 });
    expect(lid).to.not.equal(null);
    expect(lid!.targetLidFired).to.equal(97);
    expect(lid!.galleryWet).to.be.closeTo(113.636, 1e-2);
    expect(lid!.lidWet).to.be.closeTo(110.227, 1e-2);

    const zeroClearanceLid = body.lidWetSizes({ targetFired: 100, totalShrinkagePct: 10 });
    expect(zeroClearanceLid!.targetLidFired).to.equal(100);
    expect(body.lidWetSizes(null as unknown as { targetFired: number; totalShrinkagePct: number })).to.equal(null);
    expect(body.lidWetSizes({ targetFired: 0, clearance: 2, totalShrinkagePct: 12 })).to.equal(null);
    expect(body.lidWetSizes({ targetFired: 100, clearance: -1, totalShrinkagePct: 12 })).to.equal(null);
    expect(body.lidWetSizes({ targetFired: 100, clearance: 100, totalShrinkagePct: 12 })).to.equal(null);
    expect(body.lidWetSizes({ targetFired: 100, clearance: NaN, totalShrinkagePct: 12 })).to.equal(null);
    expect(body.lidWetSizes({ targetFired: 100, clearance: 2, totalShrinkagePct: 96 })).to.equal(null);

    // Slug generation and former-slug redirect lookup.
    expect(body.claySlug('Laguna B-Mix 5 (WC-401)')).to.equal('laguna-b-mix-5-wc-401');
    expect(body.claySlug('R&D Café')).to.equal('r-and-d-cafe');
    expect(body.claySlug(undefined as unknown as string)).to.equal('');
    expect(body.slugOfClay({ slug: 'shigaraki-shirotsuchi', name: '信楽白土' })).to.equal('shigaraki-shirotsuchi');
    expect(body.slugOfClay({ name: 'Plainsman M340' })).to.equal('plainsman-m340');
    expect(body.slugOfClay({})).to.equal('');
    expect(body.currentClaySlug('laguna-b-mix-5-wc-401')).to.equal(null);

    // Caveat detection edge cases.
    expect(body.fitBenchmarkCaveats(null)).to.deep.equal([]);
    expect(body.fitBenchmarkCaveats(undefined)).to.deep.equal([]);
    expect(body.fitBenchmarkCaveats({})).to.deep.equal([]);
    expect(body.fitBenchmarkCaveats({ umf: { SiO2: 0, Al2O3: 0 } })).to.deep.equal([]);
    expect(body.fitBenchmarkCaveats({ siAlRatio: 5.8, umf: null })).to.deep.equal(['matte-crystalline']);
    expect(body.fitBenchmarkCaveats({ siAlRatio: 8.0, umf: { B2O3: 0.1, Li2O: 0.02 } })).to.deep.equal([]);

    // All 7 clayFitBenchmark statuses: no-expansion, no-peers, above-crazed, within-passed,
    // below-shivered, between, and mixed.
    const peerList: FitPeer[] = [{ title: 'P', expansion: 6.8, fitResult: 'passed' }];
    expect(body.clayFitBenchmark(null, peerList).status).to.equal('no-expansion');
    expect(body.clayFitBenchmark(NaN, []).status).to.equal('no-expansion');
    expect(body.clayFitBenchmark(7.0, null as unknown as FitPeer[]).status).to.equal('no-peers');
    const unmeasured: FitPeer[] = [{ title: 'Unmeasured', expansion: null, fitResult: 'passed' }];
    expect(body.clayFitBenchmark(7.0, unmeasured).status).to.equal('no-peers');

    const aboveCrazed = body.clayFitBenchmark(
      7.8,
      [
        { title: 'Clear 1', expansion: 6.8, fitResult: 'passed', fitTest: 'iwct' },
        { title: 'Clear 2', expansion: 7.5, fitResult: 'crazed', fitTest: 'bwiw' }
      ],
      { umf: { SiO2: 3.2, Al2O3: 0.55, B2O3: 0.2, Li2O: 0.08 } }
    );
    expect(aboveCrazed.status).to.equal('above-crazed');
    expect(aboveCrazed.caveats).to.deep.equal(['matte-crystalline', 'high-boron', 'lithium']);

    const withinPassed = body.clayFitBenchmark(7.0, [
      { title: 'Pass Low', expansion: 6.7, fitResult: 'passed' },
      { title: 'Pass High', expansion: 7.2, fitResult: 'passed' }
    ]);
    expect(withinPassed.status).to.equal('within-passed');
    expect(withinPassed.lowestCrazed).to.equal(null);
    expect(withinPassed.highestShivered).to.equal(null);

    const belowShivered = body.clayFitBenchmark(5.9, [
      { title: 'Shiver 1', expansion: 6.0, fitResult: 'shivered' },
      { title: 'Shiver 2', expansion: 6.2, fitResult: 'shivered' }
    ]);
    expect(belowShivered.status).to.equal('below-shivered');
    expect(belowShivered.highestShivered?.expansion).to.equal(6.2);
    expect(belowShivered.lowestPassed).to.equal(null);
    expect(belowShivered.highestPassed).to.equal(null);

    const between = body.clayFitBenchmark(7.1, [
      { title: 'Shiver', expansion: 6.1, fitResult: 'shivered' },
      { title: 'Pass', expansion: 6.8, fitResult: 'passed' },
      { title: 'Craze', expansion: 7.4, fitResult: 'crazed' }
    ]);
    expect(between.status).to.equal('between');

    const mixed = body.clayFitBenchmark(7.0, [
      { title: 'Craze Low', expansion: 6.8, fitResult: 'crazed' },
      { title: 'Shiver High', expansion: 7.2, fitResult: 'shivered' }
    ]);
    expect(mixed.status).to.equal('mixed');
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
