// Types for lib/body/clay-slug.js.

export function claySlug(name: string): string;
export function slugOfClay(record: { slug?: string | null; name?: string | null }): string;
export const FORMER_CLAY_SLUGS: Readonly<Record<string, string>>;
export function currentClaySlug(slug: string): string | null;
