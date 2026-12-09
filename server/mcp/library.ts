// The standard library (data/), as the MCP tools read it: the materials and
// additives every installation ships with, found by name or alias the way the
// app finds them. Loaded once, on first use, and never changed.
import standardData from '../../data/index.js';
import body from '../../lib/body/index.js';
import recipe from '../../lib/recipe/index.js';
import type { AdditiveRecord, MaterialRecord } from '../../lib/recipe/index.js';

/** A standard record as stored, with the fields the tools show. */
export interface LibraryRecord extends MaterialRecord {
  _id?: unknown;
  rawformula?: string;
  aliases?: string[];
  notes?: string[];
  hazards?: string;
  manufacturer?: string;
  replaces?: string[];
  noChemistry?: boolean;
  traits?: { materialClass?: string };
  sheet?: Record<string, unknown>;
}

/** A standard clay record from data/clays.ndjson as MCP tools read it. */
export interface StandardClayRecord {
  name: string;
  slug?: string;
  lang?: string;
  uuid?: string;
  manufacturer?: string;
  aliases?: string[];
  region?: string[];
  kind?: string;
  bodyClass?: string;
  forming?: string;
  firedAt?: { scale?: string; low?: string; high?: string; atmospheres?: string[] };
  color?: string;
  grog?: string;
  highIronOrMn?: boolean;
  wak?: { value: number; range?: string };
  analysis?: Record<string, number>;
  sheet?: Record<string, unknown>;
  notes?: string | string[];
  source?: { name?: string; url?: string; accessed?: string };
}

interface Library {
  materials: LibraryRecord[];
  additives: LibraryRecord[];
  clays: StandardClayRecord[];
  byName: Map<string, LibraryRecord>;
  additiveByName: Map<string, LibraryRecord>;
  clayBySlug: Map<string, StandardClayRecord>;
  clayByName: Map<string, StandardClayRecord>;
  /** By the database id the app's shelf keeps for a standard record (client: libraryKey). */
  byId: Map<string, LibraryRecord>;
  /** And the other way: a standard record's database id. */
  idOf: Map<LibraryRecord, string>;
}

let loaded: Library | undefined;

/** A name as compared: case, accents, spaces and dashes do not matter. */
export const nameKey = (name: string): string =>
  name
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[\s\-_.,()'’]+/g, ' ')
    .trim();

const index = (records: LibraryRecord[]): Map<string, LibraryRecord> => {
  const map = new Map<string, LibraryRecord>();
  // Names first, so an alias never hides another record's own name.
  for (const record of records) map.set(nameKey(record.name), record);
  for (const record of records) {
    for (const alias of record.aliases ?? []) {
      const key = nameKey(alias);
      if (!map.has(key)) map.set(key, record);
    }
  }
  return map;
};

const library = (): Library => {
  if (!loaded) {
    // Without the database's _id: a tool shows names, never ids of shared records.
    const byId = new Map<string, LibraryRecord>();
    const idOf = new Map<LibraryRecord, string>();
    const strip = ({ _id: id, __v: _v, ownedBy: _owner, ...rest }: Record<string, unknown>) => {
      const record = rest as unknown as LibraryRecord;
      if (id) {
        byId.set(String(id), record);
        idOf.set(record, String(id));
      }
      return record;
    };
    const materials = standardData.load<Record<string, unknown>>('materials').map(strip);
    const additives = standardData.load<Record<string, unknown>>('additives').map(strip);
    const clays = standardData
      .load<Record<string, unknown>>('clays')
      .map(({ _id: _i, __v: _v, ownedBy: _o, ...rest }) => {
        const rec = rest as unknown as StandardClayRecord;
        return { ...rec, slug: body.slugOfClay(rec) };
      });
    const clayBySlug = new Map<string, StandardClayRecord>();
    const clayByName = new Map<string, StandardClayRecord>();
    for (const c of clays) {
      if (c.slug) clayBySlug.set(c.slug.toLowerCase(), c);
      clayByName.set(nameKey(c.name), c);
    }
    for (const c of clays) {
      for (const alias of c.aliases ?? []) {
        const k = nameKey(alias);
        if (!clayByName.has(k)) clayByName.set(k, c);
      }
    }
    loaded = {
      materials,
      additives,
      clays,
      byName: index(materials),
      additiveByName: index(additives),
      clayBySlug,
      clayByName,
      byId,
      idOf
    };
  }
  return loaded;
};

/** Every standard clay body in data/clays.ndjson. */
export const standardClays = (): StandardClayRecord[] => library().clays;

/** Finds a standard clay by slug, name, or alias. */
export const findClay = (query: string): StandardClayRecord | undefined => {
  const lib = library();
  const slugHit = lib.clayBySlug.get(query.trim().toLowerCase());
  if (slugHit) return slugHit;
  return lib.clayByName.get(nameKey(query));
};

/** Every standard material. */
export const standardMaterials = (): LibraryRecord[] => library().materials;

/** The standard material with this name or alias. */
export const findMaterial = (name: string): LibraryRecord | undefined => library().byName.get(nameKey(name));

/** The standard material or additive the app's shelf names by its id. */
export const findById = (id: string): LibraryRecord | undefined => library().byId.get(id);

/**
 * The key the app's shelf and prices know a standard record by (client:
 * libraryKey): its database id, or 'name:' and its name when it has none.
 */
export const libraryKeyOf = (record: LibraryRecord): string => library().idOf.get(record) ?? 'name:' + record.name;

/** A standard record's database id, as a recipe the app saves keeps it with its copy; undefined for none. */
export const libraryIdOf = (record: LibraryRecord): string | undefined => library().idOf.get(record);

/** The standard additive (colorant, opacifier) with this name or alias. */
export const findAdditive = (name: string): (LibraryRecord & AdditiveRecord) | undefined =>
  library().additiveByName.get(nameKey(name)) as (LibraryRecord & AdditiveRecord) | undefined;

/**
 * Standard materials (and additives, with `additives`) whose name, alias or
 * maker matches every word of the query, those whose name starts with it first.
 * With a region, those its library lists, as the app's lists filter them
 * (inRegion: Japan's lists the US set too).
 */
export const searchLibrary = (
  query: string,
  {
    limit = 20,
    additives = false,
    category,
    region
  }: { limit?: number; additives?: boolean; category?: string; region?: string } = {}
): Array<LibraryRecord & { kind: 'material' | 'additive' }> => {
  const words = nameKey(query).split(' ').filter(Boolean);
  const { materials, additives: extras } = library();
  const pool = [
    ...materials.map((record) => ({ ...record, kind: 'material' as const })),
    ...(additives ? extras.map((record) => ({ ...record, kind: 'additive' as const })) : [])
  ];
  const whole = nameKey(query);
  return pool
    .filter((record) => !category || record.category === category)
    .filter((record) => recipe.inRegion(record, region ?? ''))
    .filter((record) => {
      const text = nameKey([record.name, ...(record.aliases ?? []), record.manufacturer ?? ''].join(' '));
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => Number(nameKey(b.name).startsWith(whole)) - Number(nameKey(a.name).startsWith(whole)))
    .slice(0, limit);
};

/** A record's oxides as { oxide: amount } (weight percent, or moles in a formula). */
export const oxidesOf = (record: MaterialRecord): Record<string, number> =>
  Object.fromEntries((record.fields ?? []).map((field) => [field.name, Number(field.amount)]));
