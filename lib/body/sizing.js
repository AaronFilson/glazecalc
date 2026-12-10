'use strict';

// Pure wet <-> fired linear shrinkage and fitted lid/gallery sizing arithmetic.
// Works in any linear unit (mm, cm, in) because linear shrinkage is dimensionless.

const validShrinkage = (s) => typeof s === 'number' && Number.isFinite(s) && s >= 0 && s < 95;
const positive = (n) => typeof n === 'number' && Number.isFinite(n) && n > 0;

/**
 * Wet throwing/forming dimension needed to reach `firedSize` at `totalShrinkagePct` (% of wet).
 * @param {number} firedSize
 * @param {number} totalShrinkagePct
 * @returns {number | null}
 */
function wetFromFired(firedSize, totalShrinkagePct) {
  if (!positive(firedSize) || !validShrinkage(totalShrinkagePct)) return null;
  return firedSize / (1 - totalShrinkagePct / 100);
}

/**
 * Fired dimension produced from `wetSize` at `totalShrinkagePct` (% of wet).
 * @param {number} wetSize
 * @param {number} totalShrinkagePct
 * @returns {number | null}
 */
function firedFromWet(wetSize, totalShrinkagePct) {
  if (!positive(wetSize) || !validShrinkage(totalShrinkagePct)) return null;
  return wetSize * (1 - totalShrinkagePct / 100);
}

/**
 * Linear shrinkage (%) from wet and fired lengths: `(wet - fired) / wet * 100`.
 * @param {number} wetSize
 * @param {number} firedSize
 * @returns {number | null}
 */
function shrinkageFromSizes(wetSize, firedSize) {
  if (!positive(wetSize) || !positive(firedSize) || firedSize > wetSize) return null;
  return ((wetSize - firedSize) / wetSize) * 100;
}

/**
 * Computes wet caliper dimensions for a fitted lid and its receiving gallery.
 * `clearance` is the desired fired total gap (same linear unit as `targetFired`, >= 0) so the lid
 * fires to `targetFired - clearance` inside a gallery firing to `targetFired`.
 * @param {{ targetFired: number; clearance?: number; totalShrinkagePct: number }} input
 * @returns {{ galleryWet: number; lidWet: number; targetLidFired: number } | null}
 */
function lidWetSizes(input) {
  if (!input || typeof input !== 'object') return null;
  const { targetFired, clearance = 0, totalShrinkagePct } = input;
  if (
    !positive(targetFired) ||
    typeof clearance !== 'number' ||
    !Number.isFinite(clearance) ||
    clearance < 0 ||
    clearance >= targetFired ||
    !validShrinkage(totalShrinkagePct)
  ) {
    return null;
  }
  const targetLidFired = targetFired - clearance;
  const galleryWet = wetFromFired(targetFired, totalShrinkagePct);
  const lidWet = wetFromFired(targetLidFired, totalShrinkagePct);
  if (galleryWet === null || lidWet === null) return null;
  return { galleryWet, lidWet, targetLidFired };
}

module.exports = { wetFromFired, firedFromWet, shrinkageFromSizes, lidWetSizes };
