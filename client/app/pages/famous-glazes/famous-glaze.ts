import { calculateUMF } from '../../../../lib/chemistry';
import {
  ATMOSPHERES,
  PROCESSES,
  type Atmosphere,
  type FiringBlock,
  type FiringProcess,
  cleanFiring,
  firingBands,
  readFiring
} from '../../../../lib/cones/firing';
import { plainAmount } from '../../../../lib/recipe/amounts';
import type { FiringBand } from '../../../../lib/recipe/limits';
import { Additive, Material, Recipe, RecipeMaterial } from '../../core/models';
import { FamousGlaze, GlazeLine } from './famous-data';

// What a famous glaze's page shows of its chemistry (docs/famous-glazes.md): the native recipe's unity formula,
// and its versions from the materials sold where the reader is (or, for a lead glaze, from its lead-free
// version's own), which the build works out (scripts/famous-glazes.mjs, lib/famous-versions.js) and ships with
// the glaze, so the page solves nothing.

export * from './famous-data';

/** Derives a structured FiringBlock and limit band from a famous glaze's documented firing metadata. */
export function glazeFiringBlock(
  glaze: Pick<FamousGlaze, 'firing' | 'lead' | 'leadFree'>,
  forLeadFree = false
): { firedAt: FiringBlock | null; firing: FiringBand | null } {
  if (forLeadFree && glaze.lead && glaze.leadFree?.celsius) {
    const firedAt = cleanFiring({
      scale: 'temperature',
      low: String(glaze.leadFree.celsius),
      atmospheres: ['oxidation']
    });
    const bands = firingBands(firedAt);
    const band = bands[0];
    return { firedAt, firing: band && band !== 'top' ? band : null };
  }
  const { cone, celsius, atmosphere } = glaze.firing ?? {};
  const atmospheres: Atmosphere[] = ATMOSPHERES.includes(atmosphere as Atmosphere) ? [atmosphere as Atmosphere] : [];
  const processes: FiringProcess[] = PROCESSES.includes(atmosphere as FiringProcess)
    ? [atmosphere as FiringProcess]
    : [];
  let raw: FiringBlock | null = null;
  if (cone) {
    const parsed = readFiring('cone ' + cone);
    if (parsed?.scale && parsed.low) {
      raw = {
        scale: parsed.scale,
        low: parsed.low,
        ...(parsed.high && { high: parsed.high }),
        ...(atmospheres.length && { atmospheres }),
        ...(processes.length && { processes })
      };
    }
  }
  if (!raw && celsius !== undefined) {
    const [low, high] = Array.isArray(celsius) ? celsius : [celsius, undefined];
    raw = {
      scale: 'temperature',
      low: String(low),
      ...(high !== undefined && high !== low && { high: String(high) }),
      ...(atmospheres.length && { atmospheres }),
      ...(processes.length && { processes })
    };
  }
  const firedAt = cleanFiring(raw);
  const bands = firingBands(firedAt);
  const band = bands[0];
  return { firedAt, firing: band && band !== 'top' ? band : null };
}

/** The native recipe's unity formula (its base, without the colorants), or null without a recipe. */
export function nativeUnity(glaze: FamousGlaze): Record<string, number> | null {
  if (!glaze.recipe) return null;
  return calculateUMF(glaze.recipe.lines.map((line) => ({ material: line.record, amount: line.amount }))).umf;
}

export interface LocalVersion {
  /** The base, in percent, by material name. */
  materials: Array<{ name: string; amount: number }>;
  additives: Additive[];
  verdict: 'close' | 'fair' | 'poor';
}

const asAdditive = (line: GlazeLine<Additive>): Additive => ({
  ...line.record,
  amount: plainAmount(line.amount),
  unit: 'percent'
});

/**
 * The version made from the materials sold in a region of the library (US, UK, EU, AU or JP), or with none
 * chosen ('') from a lead-free version's own, as the build shipped it, with the glaze's colorants as
 * additives; null where there is none.
 */
export function localVersion(glaze: FamousGlaze, library: string): LocalVersion | null {
  const version = glaze.versions?.[library];
  if (!version) return null;
  return {
    materials: version.lines.map(([name, amount]) => ({ name, amount })),
    additives: (glaze.lead
      ? (glaze.leadFree?.additives ?? [])
      : (glaze.recipe?.additives ?? glaze.analysis?.additives ?? [])
    ).map(asAdditive),
    verdict: version.verdict
  };
}

/**
 * A version's base as a recipe's materials: each material's record, found by its name among the records given
 * (the standard materials for a region's version, a lead-free version's own for its proposal), with its amount
 * as the recipe page writes amounts. Null if any is not among them.
 */
export function versionMaterials(version: LocalVersion, records: readonly Material[]): RecipeMaterial[] | null {
  const materials: RecipeMaterial[] = [];
  for (const line of version.materials) {
    const record = records.find((material) => material.name === line.name);
    if (!record) return null;
    materials.push({ ...structuredClone(record), amount: plainAmount(line.amount) });
  }
  return materials;
}

/** The native recipe as a new recipe for the recipe page, not saved yet; null for a lead glaze or none. */
export function nativeRecipe(glaze: FamousGlaze, title: string): Recipe | null {
  if (glaze.lead || !glaze.recipe) return null;
  const { firedAt, firing } = glazeFiringBlock(glaze);
  return {
    title,
    materials: glaze.recipe.lines.map((line) => ({ ...line.record, amount: plainAmount(line.amount) })),
    additives: glaze.recipe.additives.map(asAdditive),
    ...(firedAt && { firedAt }),
    ...(firing && { firing })
  };
}
