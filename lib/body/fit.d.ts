// Types for lib/body/fit.js.

export type FitCaveat = 'matte-crystalline' | 'high-boron' | 'lithium';

export interface FitPeer {
  title: string;
  recipeId?: string;
  expansion: number | null;
  fitResult: 'passed' | 'crazed' | 'shivered';
  fitTest?: string;
}

export type FitBenchmarkStatus =
  'no-expansion' | 'no-peers' | 'above-crazed' | 'within-passed' | 'below-shivered' | 'between' | 'mixed';

export interface FitBenchmarkResult {
  status: FitBenchmarkStatus;
  lowestCrazed?: FitPeer | null;
  lowestPassed?: FitPeer | null;
  highestPassed?: FitPeer | null;
  highestShivered?: FitPeer | null;
  peers: FitPeer[];
  caveats: FitCaveat[];
}

export const MATTE_SI_AL_BELOW: number;
export const HIGH_BORON_MIN: number;
export const LITHIUM_MIN: number;

export function fitBenchmarkCaveats(
  chem: { umf?: Record<string, number> | null; siAlRatio?: number | null } | null | undefined
): FitCaveat[];

export function clayFitBenchmark(
  candidateExpansion: number | null | undefined,
  observations: ReadonlyArray<FitPeer>,
  candidateChem?: { umf?: Record<string, number> | null; siAlRatio?: number | null } | null
): FitBenchmarkResult;
