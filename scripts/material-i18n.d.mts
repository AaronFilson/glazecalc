export const OUT: string;
/** Localized generic material names and synonyms by language (`data/material-names.json`). */
export function materialNames(): Record<string, Record<string, { name: string; aliases: string[] }>>;
/** Published famous glazes grouped by standard material slug. */
export function famousGlazesByMaterial(): Record<string, Array<{ slug: string; names: Record<string, string> }>>;
/** Extra localized name, alias, and famous-glaze entries added to `/i18n/materials/<lang>[/<slug>].json`. */
export function extraMaterialEntries(
  language: string,
  options?: {
    namesByLang?: Record<string, Record<string, { name: string; aliases: string[] }>>;
    famousBySlug?: Record<string, Array<{ slug: string; names: Record<string, string> }>> | null;
    materials?: Array<{ name: string }> | null;
    compareLink?: string;
  }
): Record<string, string>;
/** The standard materials, as lib/catalog/data/materials.ndjson has them. */
export function standardMaterials(): Array<{
  name: string;
  notes?: string[];
  hazards?: string;
  source?: { name: string };
}>;
/** The keys of one material's words in records/, as its page looks them up. */
export function keysOf(material: {
  notes?: string[] | string;
  hazards?: string;
  source?: { name: string };
}): Set<string>;
/** Each language's words for each material's page alone, by language and slug: { de: { silica: '{…}' } }. */
export function perMaterialFiles(): Record<string, Record<string, string>>;
/** The keys of the materials' notes and hazards in records/. */
export function materialKeys(): Set<string>;
/** The keys of the cone charts' notes in records/. */
export function coneKeys(): Set<string>;
/** Extra localized famous-glaze display names added to `/i18n/cones/<lang>.json`. */
export function extraConeEntries(language: string, options?: { glazes?: unknown[] | null }): Record<string, string>;
/** Each language's materials file, by its name ('de.json'), from records/. */
export function materialFiles(): Record<string, string>;
/** Each language's lightweight material-names file ('de.json') for the /materials index page. */
export function materialNameFiles(): Record<string, string>;
/** Each language's cone notes file, by its name ('de.json'), from records/. */
export function coneFiles(): Record<string, string>;
