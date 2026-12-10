import text from '../../../../data/clays.ndjson';
import { BODY_CLASSES, claySlug, slugOfClay } from '../../../../lib/body';
import type { BodyClass } from '../../../../lib/body';
import { coneBand } from '../../../../lib/cones/firing';
import type { Clay } from '../../core/models';

/**
 * The standard clays, from the file the database is seeded from (data/clays.ndjson),
 * bundled so /clays and /clays/:slug prerender cleanly at build time with zero API fetch.
 */
export const STANDARD_CLAYS: readonly Clay[] = text
  .split('\n')
  .filter((line) => line.trim())
  .map((line) => {
    const record = JSON.parse(line) as Omit<Clay, '_id'> & { _id: string | { $oid: string } };
    const { _id, ...rest } = record;
    return { ...rest, _id: typeof _id === 'string' ? _id : _id.$oid };
  });

const BY_SLUG = new Map(STANDARD_CLAYS.map((clay) => [slugOfClay(clay), clay]));
const BY_UUID = new Map(STANDARD_CLAYS.filter((clay) => clay.uuid).map((clay) => [clay.uuid!, clay]));

export { claySlug, slugOfClay };

export const clayBySlug = (slug: string | null | undefined): Clay | undefined =>
  slug ? BY_SLUG.get(slug.toLowerCase()) : undefined;

export const clayByUuid = (uuid: string | null | undefined): Clay | undefined => (uuid ? BY_UUID.get(uuid) : undefined);

export const clayPath = (clay: Pick<Clay, 'slug' | 'name'>): string => '/clays/' + slugOfClay(clay);

/** Broad firing band ('low' | 'mid' | 'high') derived from a clay's firedAt block. */
export function clayConeBand(clay: Pick<Clay, 'firedAt'>): 'low' | 'mid' | 'high' | null {
  const f = clay.firedAt;
  if (!f?.low) return null;
  if (f.scale === 'temperature') {
    const high = Number(f.high ?? f.low);
    if (!Number.isFinite(high)) return null;
    if (high <= 1140) return 'low';
    if (high <= 1245) return 'mid';
    return 'high';
  }
  const b = coneBand(f.scale, f.high ?? f.low);
  if (b === 'top') return 'high';
  return b ?? null;
}

/** Numeric midpoint of a sheet figure such as 2.3, "1.5-2.5", "<0.5", "0-0.5". */
export function numericSheetValue(value: number | string | undefined): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const s = value.trim().replace(',', '.');
  if (!s) return null;
  const range = /^([0-9.]+)\s*[-–]\s*([0-9.]+)$/.exec(s);
  if (range) return (Number(range[1]) + Number(range[2])) / 2;
  const cmp = /^[<>≤≥]=?\s*([0-9.]+)$/.exec(s);
  if (cmp) return Number(cmp[1]);
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/**
 * Flags "Cone 5–10" or wide-range bodies (reaching >= Cone 9 or >= 1260 °C) that do not publish
 * a Cone 5/6 (~1185–1230 °C) absorption reading, so Cone 6 potters are warned to run a boil check.
 */
export function isMissingCone6Absorption(clay: Pick<Clay, 'firedAt' | 'sheet'>): boolean {
  const f = clay.firedAt;
  if (!f?.low || !f.high) return false;
  const spansMidToHigh =
    f.scale === 'temperature'
      ? Number(f.low) <= 1225 && Number(f.high) >= 1260
      : Number(f.low) <= 6 && Number(f.high) >= 9 && !f.low.startsWith('0');
  if (!spansMidToHigh) return false;
  const fired = clay.sheet?.fired ?? [];
  const hasMid = fired.some((row) => {
    const hasAbs = row.absorption !== undefined && row.absorption !== '';
    if (!hasAbs) return false;
    if (row.cone && /^(?:5|5\.5|6)$/.test(String(row.cone).trim())) return true;
    if (typeof row.celsius === 'number' && row.celsius >= 1180 && row.celsius <= 1235) return true;
    return false;
  });
  if (hasMid) return false;
  if (clay.sheet?.absorption !== undefined && clay.sheet?.cone && /^(?:5|5\.5|6)$/.test(clay.sheet.cone)) {
    return false;
  }
  return true;
}

/** Best available total shrinkage (%) from a clay's TDS sheet, if numeric. */
export function sheetTotalShrinkage(clay: Pick<Clay, 'sheet'>): number | null {
  const top = numericSheetValue(clay.sheet?.totalShrinkage);
  if (top !== null) return top;
  for (const row of [...(clay.sheet?.fired ?? [])].reverse()) {
    const v = numericSheetValue(row.totalShrinkage);
    if (v !== null) return v;
  }
  return null;
}

/** Best available water absorption (%) from a clay's TDS sheet, if numeric. */
export function sheetAbsorption(clay: Pick<Clay, 'sheet'>): number | null {
  const top = numericSheetValue(clay.sheet?.absorption);
  if (top !== null) return top;
  for (const row of [...(clay.sheet?.fired ?? [])].reverse()) {
    const v = numericSheetValue(row.absorption);
    if (v !== null) return v;
  }
  return null;
}

/** Concise firing summary for a clay's firedAt block ("Cone 5–6" or "1120–1280 °C"). */
export function clayFiringLabel(clay: Pick<Clay, 'firedAt'>): string {
  const f = clay.firedAt;
  if (!f?.low) return '';
  if (f.scale === 'temperature') {
    return f.high && f.high !== f.low ? `${f.low}–${f.high} °C` : `${f.low} °C`;
  }
  const prefix = f.scale === 'sk' ? 'SK ' : 'Cone ';
  return f.high && f.high !== f.low ? `${prefix}${f.low}–${f.high}` : `${prefix}${f.low}`;
}

export const bodyClassSpecOf = (cls: BodyClass | '' | undefined) =>
  cls ? BODY_CLASSES.find((c) => c.value === cls) : undefined;

/** Concise plain-text summary for meta descriptions on /clays/:slug. */
export function clayDescriptionSummary(clay: Clay): string {
  const parts: string[] = [];
  if (clay.manufacturer) parts.push(clay.manufacturer);
  if (clay.bodyClass) parts.push(clay.bodyClass);
  const fired = clayFiringLabel(clay);
  if (fired) parts.push(fired);
  const shrink = clay.sheet?.totalShrinkage ?? clay.sheet?.fired?.at(-1)?.totalShrinkage;
  if (shrink !== undefined) parts.push(`shrinkage ${shrink}%`);
  const abs = clay.sheet?.absorption ?? clay.sheet?.fired?.at(-1)?.absorption;
  if (abs !== undefined) parts.push(`absorption ${abs}%`);
  return parts.join(' · ');
}
