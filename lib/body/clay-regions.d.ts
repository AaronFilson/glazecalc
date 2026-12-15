// Types for lib/body/clay-regions.js.

export const EU_CODE: 'EU';
export const COUNTRIES_WITHOUT_REGION: readonly string[];
export function clayRegionCode(code: string | null | undefined): string;
export function claySoldIn(clay: { region?: readonly string[] | null }, code: string | null | undefined): boolean;
