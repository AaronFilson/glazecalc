import fs from 'node:fs';
import path from 'node:path';
import chemistry from '../../lib/chemistry/index.js';
import type { Meter } from '../../lib/chemistry/index.js';
import * as famous from '../../lib/famous-glazes.js';
import type { FamousGlaze } from '../../lib/famous-glazes.js';
import * as famousVersions from '../../lib/famous-versions.js';
import type { GlazeVersion, ResolvedGlaze } from '../../lib/famous-versions.js';
import { FAMOUS_GLAZE_PAGES, famousTranslatedIn } from '../../lib/pages.js';
import { pageSources } from '../../lib/page-dates.js';
import recipe from '../../lib/recipe/index.js';
import type { MaterialRecord } from '../../lib/recipe/index.js';
import { publishedFile, publishedFiles, publishedGlazes } from '../../scripts/famous-glazes.mjs';
import { PUBLIC_PAGES, isAppOnlyPage, isPage, pageHtml, prerenderedKey, sitemap } from '../lib/pages.ts';
import { expect } from './support/app.ts';

// Famous glazes (docs/famous-glazes.md): the data, the publish bar, and the pages that follow from it.

const SITE = 'https://glazecalcapp.com';
const HTML =
  '<!doctype html><html lang="en"><head><title>Glazecalc</title>' +
  '<meta name="description" content="x" /><meta property="og:url" content="x" />' +
  '<meta property="og:image" content="x" /><meta name="twitter:image" content="x" /></head><body></body></html>';
const glazes = famous.loadGlazes();
const fixture = famous.loadGlazes(famous.FIXTURE_DIR).find((glaze) => glaze.slug === 'fixture-celadon')!;
const copy = (glaze: FamousGlaze): FamousGlaze => JSON.parse(JSON.stringify(glaze));
/** The library's regions, and '' for a lead-free version's own materials: every choice the page offers. */
const CHOICES = ['', ...famousVersions.VERSION_REGIONS];

/**
 * The files as the build writes them, worked out once for the tests here: the versions' searches take a few
 * seconds. The fixture is left out of them, as from the site.
 */
let built: Record<string, string> | undefined;
const builtFiles = () => (built ??= publishedFiles([...glazes, fixture]));

describe('famous glazes: the data', function () {
  // The first test to read the built files waits for all 21 glazes' regional version searches, longer under c8 coverage.
  this.timeout(300_000);

  it('has a sound file for each glaze, its materials all found and its sources all listed', () => {
    expect(glazes.length).to.be.above(0);
    for (const glaze of [...glazes, fixture]) expect(famous.glazeProblems(glaze), glaze.slug).to.eql([]);
  });

  it('publishes only glazes that meet the bar: three sources opened, a firing, no gaps', () => {
    for (const glaze of glazes.filter((g) => g.published)) {
      expect(famous.publishProblems(glaze), glaze.slug).to.eql([]);
      const opened = glaze.sources.filter((source) => /^\d{4}-\d{2}-\d{2}$/.test(source.opened ?? ''));
      expect(opened.length, glaze.slug).to.be.at.least(famous.MIN_SOURCES);
    }
    // The build refuses a glaze marked published that fails the bar (scripts/famous-glazes.mjs).
    const failing = { ...copy(fixture), fixture: false, sources: fixture.sources.slice(0, 2) };
    expect(() => publishedFile([failing])).to.throw(/at least 3/);
  });

  it('keeps a glaze that does not meet the bar off the site, with why', () => {
    const published = famous.publishedGlazes(glazes);
    expect(published.map((g) => g.slug)).to.include.members(['iznik', 'oribe', 'shino']);
    for (const glaze of published) expect(famous.publishProblems(glaze), glaze.slug).to.eql([]);
    const draft = { ...copy(glazes.find((g) => g.slug === 'oribe')!), gaps: ['An open gap.'] };
    expect(famous.publishProblems(draft).join()).to.match(/gap/);
    expect(famous.publishedGlazes([draft]).map((g) => g.slug)).to.eql([]);
  });

  it('publishes a glaze whose temperature no source gives only when its note says so', () => {
    const shino = glazes.find((g) => g.slug === 'shino')!;
    expect(shino.firing!.temperatureUnknown).to.equal(true);
    expect(shino.firing!.celsius).to.equal(undefined);
    expect(famous.publishProblems(shino)).to.eql([]);
    const silent = copy(shino);
    delete silent.firing!.note;
    expect(famous.publishProblems(silent).join()).to.match(/no firing/);
    const unsaid = copy(shino);
    delete unsaid.firing!.temperatureUnknown;
    expect(famous.publishProblems(unsaid).join()).to.match(/no firing/);
  });

  it('marks the recipes of Shino and Oribe as not yet test-fired, and checks the flag', () => {
    for (const slug of ['shino', 'oribe'])
      expect(glazes.find((g) => g.slug === slug)!.recipe!.tested, slug).to.equal(false);
    const odd = copy(fixture);
    (odd.recipe as { tested?: unknown }).tested = 'no';
    expect(famous.glazeProblems(odd).join()).to.match(/tested/);
  });

  it("gives Oribe the Mie institute's 1976 recipe for reduction, and says classic Oribe is fired in oxidation", () => {
    const oribe = glazes.find((g) => g.slug === 'oribe')!;
    expect(oribe.firing!.atmosphere).to.equal('reduction');
    expect(oribe.firing!.celsius).to.eql([1250, 1280]);
    expect(oribe.recipe!.lines.map((l) => [l.material, l.amount])).to.eql([
      ['Kamado Feldspar (釜戸長石)', 65],
      ['Whiting', 19],
      ['Korean Kaolin (韓国カオリン)', 15],
      ['Silica', 1],
      ['Talc', 5]
    ]);
    expect(oribe.recipe!.additives!.map((l) => [l.material, l.amount])).to.eql([['Copper oxide', 5]]);
    const ids = oribe.sources.map((source) => source.id);
    for (const id of ['P5', 'P3', 'J8']) expect(ids, id).to.include(id);
    expect(oribe.firing!.sources).to.include('P5');
    expect(oribe.firing!.note!.en).to.match(/oxidation/);
    expect(oribe.firing!.note!.en).to.match(/reduction/);
    expect(oribe.recipe!.note!.en).to.match(/inside the 100 or on top/);
    // Copper food-safety note, as for the other copper glaze.
    expect(oribe.safety!.en).to.match(/leach-test/);
  });

  it('has every published glaze written in every language İznik is', () => {
    const iznik = glazes.find((g) => g.slug === 'iznik')!;
    for (const glaze of famous.publishedGlazes(glazes)) {
      for (const code of Object.keys(iznik.names))
        expect(famous.glazeTranslatedIn(glaze, code), `${glaze.slug} ${code}`).to.equal(true);
    }
  });

  it('never publishes the tests’ fixture, though it meets the bar', () => {
    expect(famous.publishProblems(fixture)).to.eql([]);
    expect(famous.publishedGlazes([...glazes, fixture]).map((g) => g.slug)).not.to.include('fixture-celadon');
  });

  it('shows a lead glaze as history only, with a lead-free version that says whether it was test-fired', () => {
    const iznik = glazes.find((g) => g.slug === 'iznik')!;
    expect(famous.hasLead(iznik)).to.equal(true);
    expect(iznik.history).to.equal(true);
    expect(iznik.recipe).to.equal(undefined);
    expect(iznik.leadFree!.tested).to.equal(false);
    const mixable = { ...copy(iznik), recipe: { lines: [{ material: 'Silica', amount: 50 }], sources: ['I1'] } };
    expect(famous.publishProblems(mixable).join()).to.match(/no recipe to mix/);
    const noVersion = copy(iznik);
    delete noVersion.leadFree;
    expect(famous.publishProblems(noVersion).join()).to.match(/lead-free version/);
    const unsaid = copy(iznik);
    delete (unsaid.leadFree as { tested?: boolean }).tested;
    expect(famous.glazeProblems(unsaid).join()).to.match(/tested/);
  });

  it('holds back a glaze whose material is not in the standard library yet, and finds a source not listed', () => {
    const broken = copy(fixture);
    broken.recipe!.lines.push({ material: 'No Such Spar', amount: 5 });
    broken.firing!.sources = ['T9'];
    expect(famous.publishProblems(broken).join('\n')).to.match(/No Such Spar is not in the standard library/);
    expect(famous.glazeProblems(broken).join('\n')).to.match(/T9/);
    // analysis.additives goes through the same line and library checks.
    const badAnalysisAdditive = {
      ...copy(fixture),
      analysis: {
        oxides: { SiO2: 70, Al2O3: 15, CaO: 10, K2O: 5 },
        additives: [{ material: 'No Such Colorant', amount: -1 }],
        sources: ['T2']
      }
    };
    delete badAnalysisAdditive.recipe;
    expect(famous.glazeProblems(badAnalysisAdditive).join('\n')).to.match(/No Such Colorant has no amount/);
    expect(famous.publishProblems(badAnalysisAdditive).join('\n')).to.match(
      /No Such Colorant is not in the standard library/
    );
    // No materials of a glaze's own (the owner's decision): the library holds the native ones.
    expect(famous.glazeProblems({ ...copy(fixture), records: [] } as unknown as FamousGlaze).join()).to.match(
      /no records/
    );
  });

  it('gives no colorant-flux or silica-high warning on any glaze: its recipe, with its colorants, or its analysis', () => {
    const quiet = (lines: Array<{ material: unknown; amount: number | string }>, label: string) => {
      const codes = chemistry.calculateUMF(lines as never).warningCodes.map((w) => w.code);
      expect(codes, label).to.not.include.members(['colorant-flux', 'silica-high']);
    };
    type Line = { record: { fields?: unknown[]; noChemistry?: boolean } | undefined; amount: number | string };
    for (const glaze of [...glazes, fixture]) {
      const resolved = famous.resolveGlaze(glaze) as {
        recipe: { lines: Line[]; additives: Line[] } | null;
        analysis: { oxides: Record<string, number> } | null;
      };
      if (resolved.recipe) {
        const base = resolved.recipe.lines.map((line) => ({ material: line.record, amount: line.amount }));
        quiet(base, glaze.slug);
        const total = base.reduce((sum, line) => sum + Number(line.amount), 0);
        const colorants = resolved.recipe.additives
          .filter((line) => line.record?.fields?.length && !line.record.noChemistry)
          .map((line) => ({ material: line.record, amount: (Number(line.amount) * total) / 100 }));
        quiet([...base, ...colorants], glaze.slug + ' with its colorants');
      }
      if (resolved.analysis) {
        const analysis = Object.fromEntries(
          Object.entries(resolved.analysis.oxides).filter(([oxide]) => oxide in chemistry.OXIDE_GROUPS)
        );
        quiet([{ material: { name: glaze.slug, analysis }, amount: 100 }], glaze.slug + ' analysis');
      }
    }
  });

  it('resolves each material to its full record for the page', () => {
    const resolved = famous.resolveGlaze(fixture);
    expect(resolved.recipe.lines[0].record.fields.length).to.be.above(0);
    expect(resolved.recipe.additives[0].record.name).to.equal('Red iron oxide');
    expect(resolved).not.to.have.property('gaps');
    const iznik = famous.resolveGlaze(glazes.find((g) => g.slug === 'iznik')!);
    expect(iznik.lead).to.equal(true);
    expect(iznik.analysis.additives).to.eql([]);
    expect(iznik.leadFree.prefer.map((m: { name: string }) => m.name)).to.include('Ferro Frit 3110');
    const withAnalysisAdditives = famous.resolveGlaze({
      ...copy(fixture),
      analysis: {
        oxides: { SiO2: 70, Al2O3: 15, CaO: 10, K2O: 5 },
        additives: [{ material: 'Red iron oxide', amount: 1.5 }],
        sources: ['T2']
      }
    });
    expect(withAnalysisAdditives.analysis.additives[0].record.name).to.equal('Red iron oxide');
    expect(withAnalysisAdditives.analysis.additives[0].amount).to.equal(1.5);
  });

  it("writes a lightweight index and per-glaze files per language, each with the glazes' prose in English and that language only", () => {
    const files = builtFiles();
    expect(Object.keys(files)).to.include.members([
      'en.json',
      'de.json',
      'ta.json',
      'en/iznik.json',
      'de/iznik.json',
      'ta/iznik.json'
    ]);
    expect(files).not.to.have.property('published.json');
    const iznikFile = glazes.find((g) => g.slug === 'iznik')!;
    const germanIndex = JSON.parse(files['de.json']!).find((g: { slug: string }) => g.slug === 'iznik');
    expect(germanIndex.slug).to.equal('iznik');
    expect(Object.keys(germanIndex.summary).sort()).to.eql(['de', 'en']);
    expect(germanIndex.summary.de).to.equal(iznikFile.summary!['de']);
    expect(germanIndex).not.to.have.property('recipe');
    expect(germanIndex).not.to.have.property('analysis');
    expect(germanIndex).not.to.have.property('leadFree');
    expect(germanIndex).not.to.have.property('sources');
    expect(germanIndex).not.to.have.property('versions');
    expect(germanIndex).not.to.have.property('materialNames');

    const german = JSON.parse(files['de/iznik.json']!);
    expect(german.slug).to.equal('iznik');
    expect(Object.keys(german.summary).sort()).to.eql(['de', 'en']);
    expect(german.summary.de).to.equal(iznikFile.summary!['de']);
    expect(german.leadFree.note.en).to.equal(iznikFile.leadFree!.note.en);
    expect(german.leadFree.prefer[0].fields.length).to.be.above(0);
    expect(JSON.parse(files['de/oribe.json']!).materialNames).to.include({
      Silica: 'Quarzmehl',
      Whiting: 'Schlämmkreide',
      Talc: 'Talkum'
    });
    expect(JSON.parse(files['ja/oribe.json']!).materialNames).to.include({
      Silica: '珪石',
      Whiting: '石灰石',
      Talc: 'タルク'
    });
    // A language a field is not translated into: its English alone, which the page marks.
    const bare = famous.glazeIn(famous.resolveGlaze(fixture), 'fr');
    expect(bare.origin).to.eql({ en: fixture.origin!.en });
    const english = JSON.parse(files['en/iznik.json']!);
    expect(Object.keys(english.summary)).to.eql(['en']);
    expect(english).not.to.have.property('materialNames');
    expect(JSON.parse(files['en/oribe.json']!)).not.to.have.property('materialNames');
    // Small enough for every prerendered page to carry (scripts/prerender.mjs MAX_GZIPPED).
    for (const name of ['de.json', 'ta.json', 'de/iznik.json', 'ta/iznik.json'])
      expect(files[name]!.length, name).to.be.below(40_000);
  });

  it('names each language its glaze is written in, English always', () => {
    expect(famous.glazeTranslatedIn(fixture, 'en')).to.equal(true);
    expect(famous.glazeTranslatedIn(fixture, 'de')).to.equal(true);
    expect(famous.glazeTranslatedIn(fixture, 'fr')).to.equal(false);
  });
});

describe('famous glazes: the versions', function () {
  // Every published glaze's versions are searched for twice in the test that compares them: longer under c8 coverage.
  this.timeout(300_000);

  /** A glaze as a built per-glaze file gives it (lib/famous-glazes.js resolveGlaze), with its versions. */
  type Shipped = ResolvedGlaze & { versions: Record<string, GlazeVersion> };
  const shipped = (code = 'en'): Shipped[] => {
    const files = builtFiles();
    const index: Array<{ slug: string }> = JSON.parse(files[`${code}.json`]!);
    return index.map(({ slug }) => JSON.parse(files[`${code}/${slug}.json`]!));
  };

  it("ships a version of every published glaze for each region, and İznik's from its proposal's own materials", () => {
    const names = new Set(famousVersions.standardMaterials().map((material) => material.name));
    const english = shipped();
    const bySlug = Object.fromEntries(english.map((glaze) => [glaze.slug, Object.keys(glaze.versions)]));
    expect(bySlug['iznik']).to.eql(CHOICES);
    expect(bySlug['oribe']).to.eql(famousVersions.VERSION_REGIONS);
    expect(bySlug['shino']).to.eql(famousVersions.VERSION_REGIONS);
    for (const glaze of english) {
      expect(Object.keys(glaze.versions), glaze.slug).to.include.members(famousVersions.VERSION_REGIONS);
      for (const [library, version] of Object.entries(glaze.versions)) {
        const label = `${glaze.slug} ${library || 'proposal'}`;
        const total = version.lines.reduce((sum, [, amount]) => sum + amount, 0);
        expect(total, label).to.be.closeTo(100, 0.5);
        for (const [name, amount] of version.lines) {
          expect(names.has(name), `${label}: ${name}`).to.equal(true);
          expect(amount, `${label}: ${name}`).to.be.above(0);
        }
        expect(['close', 'fair', 'poor'], label).to.include(version.verdict);
      }
    }
    const prefer = glazes.find((glaze) => glaze.slug === 'iznik')!.leadFree!.prefer!;
    expect(
      english.find((g) => g.slug === 'iznik')!.versions['']!.lines.every(([name]) => prefer.includes(name))
    ).to.equal(true);
    // Worked out once, for every language's file alike.
    const versionsIn = (code: string) => shipped(code).map((glaze) => glaze.versions);
    for (const code of ['de', 'ja', 'ta']) expect(versionsIn(code), code).to.eql(versionsIn('en'));
  });

  // As the page worked a version out in the browser until 2026-11-13 (client/app/pages/famous-glazes/famous-glaze.ts
  // then), from the glaze as its file gives it: the target (the native recipe's unity formula, or a lead glaze's
  // analysis with its lead's share of the fluxes handed to others), the materials offered (a region's base
  // materials as the app's bundle has them, or the proposal's own) and the solve, on the meter given. Kept apart
  // from lib/famous-versions.js, which does it for the build now, so that a change there that would change what a
  // page shows is seen here.
  const BASE_KINDS = ['feldspar', 'clay', 'frit', 'boron', 'flux', 'silica', 'alumina'];
  const isFlux = (oxide: string) => ['R2O', 'RO'].includes(chemistry.OXIDE_GROUPS[oxide]!);
  const STANDARD: MaterialRecord[] = fs
    .readFileSync('lib/catalog/data/materials.ndjson', 'utf8')
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => {
      const { _id, ...rest } = JSON.parse(line);
      return { ...rest, _id: typeof _id === 'string' ? _id : _id.$oid };
    });
  const COLORANT_OXIDES = new Set([
    'CuO',
    'CoO',
    'MnO',
    'NiO',
    'Cr2O3',
    'SnO2',
    'ZrO2',
    'Sb2O3',
    'Pr2O3',
    'V2O5',
    'CeO2'
  ]);
  const pageTarget = (glaze: Shipped): Record<string, number> | null => {
    if (!glaze.lead) {
      if (glaze.recipe) {
        return chemistry.calculateUMF(
          glaze.recipe.lines.map((line) => ({ material: line.record, amount: line.amount }))
        ).umf;
      }
      if (!glaze.analysis) return null;
      const additiveOxides = new Set(
        (glaze.analysis.additives ?? []).flatMap((line) => (line.record?.fields ?? []).map((field) => field.name))
      );
      const base = Object.fromEntries(
        Object.entries(glaze.analysis.oxides).filter(
          ([oxide]) => !COLORANT_OXIDES.has(oxide) && !additiveOxides.has(oxide)
        )
      );
      return recipe.targetOf({ kind: 'analysis', oxides: base }).unity;
    }
    if (!glaze.analysis || !glaze.leadFree) return null;
    const colorants = new Set(
      glaze.leadFree.additives.flatMap((line) => (line.record.fields ?? []).map((field) => field.name))
    );
    const base = Object.fromEntries(Object.entries(glaze.analysis.oxides).filter(([oxide]) => !colorants.has(oxide)));
    const target = chemistry.leadFreeTarget(recipe.targetOf({ kind: 'analysis', oxides: base }).moles, {
      celsius: glaze.leadFree.celsius
    });
    const fluxes = Object.entries(target).reduce((sum, [oxide, amount]) => (isFlux(oxide) ? sum + amount : sum), 0);
    return Object.fromEntries(Object.entries(target).map(([oxide, amount]) => [oxide, amount / fluxes]));
  };
  /** The lines the page drew, each amount as text, and how near they came; null where it drew none. */
  const pageVersion = (glaze: Shipped, library: string, meter: Meter) => {
    const target = pageTarget(glaze);
    const offered: MaterialRecord[] = library
      ? STANDARD.filter(
          (material) =>
            BASE_KINDS.includes(material.category ?? '') &&
            !material.soluble &&
            recipe.suggestable(material, { region: library })
        )
      : [...(glaze.leadFree?.prefer ?? [])];
    if (!target || !offered.length) return null;
    try {
      const solved = recipe.solveTarget(
        { kind: 'unity', oxides: target },
        offered.map((material) => ({ material, must: false })),
        { meter }
      );
      return {
        lines: solved.materials.map((material) => [material.name, material.amount]),
        verdict: solved.report.closeness!.verdict
      };
    } catch {
      return null;
    }
  };
  /** A shipped version as the page draws it: each amount as text. */
  const drawn = (version: GlazeVersion | undefined) =>
    version ? { lines: version.lines.map(([name, amount]) => [name, String(amount)]), verdict: version.verdict } : null;

  it('ships for every published glaze and region the version a fresh search makes, and the one the page made', () => {
    let compared = 0;
    let asTheBrowserMadeIt = 0;
    for (const glaze of shipped()) {
      for (const library of CHOICES) {
        const label = `${glaze.slug} ${library || 'proposal'}`;
        // Fresh, as the build searches: with no bound on the work.
        const fresh = pageVersion(glaze, library, chemistry.newMeter(Infinity));
        expect(drawn(glaze.versions[library]), label).to.eql(fresh);
        compared++;
        // As the browser searched, within the library's bound (lib/chemistry/fit.js WORK). A search it did not
        // cut short is the same search, step for step: none was cut on 2026-11-13 (Shino from the UK's materials
        // came nearest, at 0.55 of the bound), so every page shows what it showed. One that a later glaze's
        // search would have cut short is shipped in full.
        const meter = chemistry.newMeter();
        const browser = pageVersion(glaze, library, meter);
        if (!meter.cut) {
          expect(browser, label).to.eql(fresh);
          asTheBrowserMadeIt++;
        }
      }
    }
    expect(compared).to.equal(shipped().length * CHOICES.length);
    expect(asTheBrowserMadeIt).to.be.above(0);
  });

  it('stops the build for a version whose search would be cut short, naming the glaze and the materials', () => {
    const shino = glazes.find((glaze) => glaze.slug === 'shino')!;
    // The build's searches have no bound; with one far too small, every search is cut short.
    expect(() => publishedFiles([shino], { work: 1 })).to.throw(
      /^A glaze marked published has a version to fix:\n {2}shino: its version from the US library would be cut short\n/
    );
  });

  it('solves a non-lead analysis-only glaze across all 5 regions, and stops the build for a version that cannot be made', () => {
    const analysisOnly = {
      ...copy(fixture),
      fixture: false,
      analysis: {
        oxides: { SiO2: 70, Al2O3: 15, CaO: 10, K2O: 5, CuO: 2, SnO2: 1, Fe2O3: 1.5 },
        additives: [{ material: 'Red iron oxide', amount: 1.5 }],
        sources: ['T2']
      }
    };
    delete analysisOnly.recipe;
    expect(famous.publishProblems(analysisOnly)).to.eql([]);
    const [solved] = publishedGlazes([analysisOnly]);
    expect(Object.keys(solved!.versions)).to.eql(famousVersions.VERSION_REGIONS);
    const leadNames = new Set(
      famousVersions
        .standardMaterials()
        .filter((m) => recipe.hasLead(m))
        .map((m) => m.name)
    );
    for (const version of Object.values(solved!.versions)) {
      expect(version.lines.some(([name]) => leadNames.has(name))).to.equal(false);
    }
    const analysisTarget = famousVersions.targetUnity(famous.resolveGlaze(analysisOnly))!;
    expect(analysisTarget['PbO']).to.equal(undefined);
    expect(analysisTarget['CuO']).to.equal(undefined);
    expect(analysisTarget['SnO2']).to.equal(undefined);
    expect(analysisTarget['Fe2O3']).to.equal(undefined);

    // Neither a recipe nor an analysis: nothing to aim at.
    const resolved = famous.resolveGlaze(fixture);
    const noTarget = famousVersions.glazeVersions({ ...resolved, recipe: null, analysis: null });
    expect(noTarget.versions).to.eql({});
    expect(noTarget.problems).to.include(
      'fixture-celadon: no version from the US library: nothing to aim at (a recipe, or an analysis)'
    );
    // The solver's refusal, by its code: no material offered has any of the glaze's oxides.
    const tin = {
      name: 'Tin',
      category: 'silica',
      percentmole: 'molecular',
      loi: 0,
      fields: [{ name: 'SnO2', amount: 1 }]
    } as MaterialRecord;
    const refused = famousVersions.glazeVersions(resolved, { materials: [tin] });
    expect(refused.versions).to.eql({});
    expect(refused.problems).to.include('fixture-celadon: no version from the EU library (solve.noMatch)');
    // And none offered.
    expect(famousVersions.glazeVersions(resolved, { materials: [] }).problems).to.include(
      'fixture-celadon: no version from the JP library: no materials offered'
    );
  });

  it("aims a lead glaze's version at its analysis with no lead and boron for its firing, from a region's base materials", () => {
    const iznik = famous.resolveGlaze(glazes.find((glaze) => glaze.slug === 'iznik')!);
    const target = famousVersions.targetUnity(iznik)!;
    expect(target['PbO']).to.equal(undefined);
    expect(target['SnO2']).to.equal(undefined);
    expect(target['B2O3']).to.be.above(0.3);
    expect(famousVersions.targetUnity({ ...iznik, analysis: null })).to.equal(null);
    expect(famousVersions.targetUnity({ ...iznik, leadFree: null })).to.equal(null);
    const offered = famousVersions.offeredIn(iznik, 'US');
    expect(offered.length).to.be.above(10);
    for (const material of offered) {
      expect(BASE_KINDS, material.name).to.include(material.category);
      expect(material.soluble, material.name).to.not.equal(true);
      expect(recipe.hasLead(material), material.name).to.equal(false);
    }
    // With no region chosen, the proposal's own materials; a glaze with no lead-free version has none.
    expect(famousVersions.offeredIn(iznik, '').map((material) => material.name)).to.eql(
      iznik.leadFree.prefer.map((material: MaterialRecord) => material.name)
    );
    expect(famousVersions.offeredIn(famous.resolveGlaze(fixture), '')).to.eql([]);
  });
});

describe('famous glazes: the pages', () => {
  it('has an index and a page per published glaze, and none at all while none is published', () => {
    expect(famous.famousGlazePages([])).to.eql([]);
    expect(famous.famousGlazePages([fixture])).to.eql(['/famous-glazes', '/famous-glazes/fixture-celadon']);
    expect(FAMOUS_GLAZE_PAGES).to.eql(famous.famousGlazePages(famous.publishedGlazes()));
    for (const page of FAMOUS_GLAZE_PAGES) {
      expect(PUBLIC_PAGES, page).to.include(page);
      expect(isAppOnlyPage(page), page).to.equal(false);
    }
  });

  it('gives an unpublished glaze no page: the not-found page, out of the sitemap and the prerender', () => {
    for (const address of ['/famous-glazes/nope', '/de/famous-glazes/nope', '/famous-glazes/fixture-celadon']) {
      expect(isPage(address), address).to.equal(false);
      expect(prerenderedKey(address), address).to.equal(null);
    }
    const map = sitemap(SITE, ['en', 'de'], ['en'], {});
    expect(map).to.include('/famous-glazes/shino</loc>');
    expect(map).not.to.include('fixture-celadon');
  });

  it('lists a published glaze in the sitemap in English, and in a language only once it is translated', () => {
    const map = sitemap(SITE, ['en', 'de'], ['en'], {});
    for (const page of FAMOUS_GLAZE_PAGES) {
      expect(map, page).to.include(`<loc>${SITE}${page}</loc>`);
      // German is translated (famous/de.json and the glaze's own text, its name included): its own address.
      expect(map, page).to.include(`<loc>${SITE}/de${page}</loc>`);
      const german = pageHtml(HTML, '/de' + page, SITE, {}, ['en', 'de']);
      expect(german, page).to.include(`<link rel="canonical" href="${SITE}/de${page}" />`);
      expect(german, page).not.to.include('<meta name="robots" content="noindex" />');
      expect(prerenderedKey('/de' + page, ['en', 'de']), page).to.equal('de' + page + '.html');
    }
    // A glaze whose text lacks a language (here its name) is not translated in it, so stays out of that index.
    const [glaze] = famous.publishedGlazes(famous.loadGlazes());
    expect(famous.glazeTranslatedIn(glaze, 'de')).to.equal(true);
    expect(famous.glazeTranslatedIn({ ...glaze, names: { en: glaze.names.en } }, 'de')).to.equal(false);
  });

  it('offers a page in a language once the scope and the glaze are translated there', () => {
    const scope = fs.existsSync(
      path.join(import.meta.dirname, '..', '..', 'client', 'public', 'i18n', 'famous', 'de.json')
    );
    expect(famousTranslatedIn('/famous-glazes/fixture-celadon', 'en', [fixture])).to.equal(true);
    expect(famousTranslatedIn('/famous-glazes/fixture-celadon', 'de', [fixture])).to.equal(scope);
    expect(famousTranslatedIn('/famous-glazes/fixture-celadon', 'fr', [fixture])).to.equal(false);
    expect(famousTranslatedIn('/guides', 'fr', [fixture])).to.equal(true);
  });

  it("dates a glaze's page by its scope, its file and the library", () => {
    expect(pageSources('/famous-glazes/iznik', 'de')).to.include('data/famous-glazes/iznik.json');
    expect(pageSources('/famous-glazes/iznik', 'de')).to.include('client/public/i18n/famous/de.json');
    expect(pageSources('/famous-glazes', 'en')).to.include('data/famous-glazes/');
  });
});
