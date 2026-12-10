'use strict';

// Empirical glaze-to-glaze thermal-expansion benchmarking on a single clay body & cone
// (docs/adr/0032-clays-and-clay-bodies.md). Never subtracts glaze glass-factor CTE from a
// quartz-bearing clay body; compares a candidate glaze only against the potter's own
// fit-tested peer glazes on that clay, with caveats where linear glass-factor CTE breaks down.

const MATTE_SI_AL_BELOW = 6.5;
const HIGH_BORON_MIN = 0.15;
const LITHIUM_MIN = 0.05;

/**
 * Flags glaze chemistry regimes where additive glass-factor expansion is unreliable even for
 * glaze-to-glaze comparisons (matte/crystalline phase depletion, boron anomaly, lithium glass).
 * @param {{ umf?: Record<string, number> | null; siAlRatio?: number | null } | null | undefined} chem
 * @returns {Array<'matte-crystalline' | 'high-boron' | 'lithium'>}
 */
function fitBenchmarkCaveats(chem) {
  /** @type {Array<'matte-crystalline' | 'high-boron' | 'lithium'>} */
  const caveats = [];
  if (!chem) return caveats;
  const umf = chem.umf || {};
  const siAl =
    typeof chem.siAlRatio === 'number' && Number.isFinite(chem.siAlRatio)
      ? chem.siAlRatio
      : umf.Al2O3 > 0 && umf.SiO2 > 0
        ? umf.SiO2 / umf.Al2O3
        : null;
  if (siAl !== null && siAl < MATTE_SI_AL_BELOW) caveats.push('matte-crystalline');
  if ((umf.B2O3 || 0) >= HIGH_BORON_MIN) caveats.push('high-boron');
  if ((umf.Li2O || 0) > LITHIUM_MIN) caveats.push('lithium');
  return caveats;
}

/**
 * Compares a candidate glaze's calculated expansion against fit-tested peer glazes on the same clay & cone.
 * @param {number | null | undefined} candidateExpansion
 * @param {ReadonlyArray<{ title: string; recipeId?: string; expansion: number | null; fitResult: 'passed' | 'crazed' | 'shivered'; fitTest?: string }>} observations
 * @param {{ umf?: Record<string, number> | null; siAlRatio?: number | null } | null} [candidateChem]
 */
function clayFitBenchmark(candidateExpansion, observations, candidateChem) {
  const caveats = fitBenchmarkCaveats(candidateChem);
  const peers = (observations || []).filter(
    (obs) => obs && typeof obs.expansion === 'number' && Number.isFinite(obs.expansion)
  );
  if (typeof candidateExpansion !== 'number' || !Number.isFinite(candidateExpansion)) {
    return { status: 'no-expansion', peers, caveats };
  }
  if (!peers.length) {
    return { status: 'no-peers', peers, caveats };
  }

  const crazed = peers.filter((p) => p.fitResult === 'crazed').sort((a, b) => a.expansion - b.expansion);
  const passed = peers.filter((p) => p.fitResult === 'passed').sort((a, b) => a.expansion - b.expansion);
  const shivered = peers.filter((p) => p.fitResult === 'shivered').sort((a, b) => b.expansion - a.expansion);

  const lowestCrazed = crazed[0] ?? null;
  const highestPassed = passed.length ? passed[passed.length - 1] : null;
  const lowestPassed = passed[0] ?? null;
  const highestShivered = shivered[0] ?? null;

  let status = 'between';
  const aboveCrazed = lowestCrazed !== null && candidateExpansion >= lowestCrazed.expansion;
  const belowShivered = highestShivered !== null && candidateExpansion <= highestShivered.expansion;

  if (aboveCrazed && belowShivered) {
    status = 'mixed';
  } else if (aboveCrazed) {
    status = 'above-crazed';
  } else if (belowShivered) {
    status = 'below-shivered';
  } else if (
    lowestPassed !== null &&
    highestPassed !== null &&
    candidateExpansion >= lowestPassed.expansion &&
    candidateExpansion <= highestPassed.expansion
  ) {
    status = 'within-passed';
  }

  return {
    status,
    lowestCrazed,
    lowestPassed,
    highestPassed,
    highestShivered,
    peers,
    caveats
  };
}

module.exports = { MATTE_SI_AL_BELOW, HIGH_BORON_MIN, LITHIUM_MIN, fitBenchmarkCaveats, clayFitBenchmark };
