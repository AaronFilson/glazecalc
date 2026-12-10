// Types for lib/body/sizing.js.

export function wetFromFired(firedSize: number, totalShrinkagePct: number): number | null;
export function firedFromWet(wetSize: number, totalShrinkagePct: number): number | null;
export function shrinkageFromSizes(wetSize: number, firedSize: number): number | null;

export interface LidWetSizes {
  galleryWet: number;
  lidWet: number;
  targetLidFired: number;
}

export function lidWetSizes(input: {
  targetFired: number;
  clearance?: number;
  totalShrinkagePct: number;
}): LidWetSizes | null;
