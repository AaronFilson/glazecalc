import fs from 'node:fs';
import chemistry from '../../lib/chemistry/index.js';
import type { Meter } from '../../lib/chemistry/index.js';
import * as famous from '../../lib/famous-glazes.js';
import * as famousVersions from '../../lib/famous-versions.js';
import type { GlazeVersion, ResolvedGlaze } from '../../lib/famous-versions.js';
import recipe from '../../lib/recipe/index.js';
import type { MaterialRecord } from '../../lib/recipe/index.js';
import { publishedGlazes } from '../../scripts/famous-glazes.mjs';
import { expect } from './support/app.ts';

// Famous glazes (docs/famous-glazes.md): parity between shipped versions and a fresh/browser page search.
// Kept in its own spec so Mocha runs it on a separate worker in parallel with famous_glazes_tests.ts.

const glazes = famous.loadGlazes();
/** The library's regions, and '' for a lead-free version's own materials: every choice the page offers. */
const CHOICES = ['', ...famousVersions.VERSION_REGIONS];
/** A resolved published glaze with its shipped versions. */
type Shipped = ResolvedGlaze & { versions: Record<string, GlazeVersion> };

describe('famous glazes: the versions parity', function () {
  // Every published glaze's versions are solved and compared against a fresh search: longer under c8 coverage.
  this.timeout(300_000);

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
    const shipped = publishedGlazes(glazes) as unknown as Shipped[];
    let compared = 0;
    let asTheBrowserMadeIt = 0;
    for (const glaze of shipped) {
      for (const library of CHOICES) {
        const label = `${glaze.slug} ${library || 'proposal'}`;
        // solveTarget is deterministic, so when the bounded browser search (lib/chemistry/fit.js WORK) is not
        // cut short (!meter.cut), it takes the exact same path and yields the exact same result as an unbounded
        // Infinity meter. Run the bounded search first and only fall back to Infinity when cut short.
        const meter = chemistry.newMeter();
        const browser = pageVersion(glaze, library, meter);
        if (!meter.cut) {
          expect(drawn(glaze.versions[library]), label).to.eql(browser);
          asTheBrowserMadeIt++;
        } else {
          const fresh = pageVersion(glaze, library, chemistry.newMeter(Infinity));
          expect(drawn(glaze.versions[library]), label).to.eql(fresh);
        }
        compared++;
      }
    }
    expect(compared).to.equal(shipped.length * CHOICES.length);
    expect(asTheBrowserMadeIt).to.be.above(0);
  });
});
