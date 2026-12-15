'use strict';

// Where a standard clay is sold: its `region` list in data/clays.ndjson. Each
// code is a region as lib/regions lists them (ISO 3166-1, so Britain is GB),
// or EU for a clay sold across the European Union, or one of the countries
// Glazecalc has no region for yet (CA, CH): those say where the clay is sold,
// and no reader's region matches them until lib/regions has them. A region is
// where a potter works, not a language: a clay's language is its `lang`
// (lib/regions/index.js). clays_catalog_tests.ts checks every code.

const { regionFor } = require('../regions');

/** The European Union, as a clay's region list names it. */
const EU_CODE = 'EU';

/** Countries a clay may name that lib/regions has no region for yet. */
const COUNTRIES_WITHOUT_REGION = Object.freeze(['CA', 'CH']);

/** Other names for a region's code: UK, ISO 3166-1's reserved code for Britain, is GB. */
const ALIASES = Object.freeze({ UK: 'GB' });

/**
 * A code as a clay's region list writes it: upper case, with an alias read as its region's code.
 * @param {string | null | undefined} code
 * @returns {string}
 */
const clayRegionCode = (code) => {
  const upper = String(code ?? '')
    .trim()
    .toUpperCase();
  return ALIASES[upper] ?? upper;
};

/**
 * Whether a clay is sold in a region: its list names the region, or the region is in the EU and the list
 * names the EU. Asked about the EU itself, whether the list names the EU or any of its members.
 * @param {{ region?: readonly string[] | null }} clay
 * @param {string | null | undefined} code
 * @returns {boolean}
 */
const claySoldIn = (clay, code) => {
  const wanted = clayRegionCode(code);
  if (!wanted) return false;
  const listed = (clay?.region ?? []).map(clayRegionCode);
  if (listed.includes(wanted)) return true;
  if (wanted === EU_CODE) return listed.some((listedCode) => regionFor(listedCode)?.eu === true);
  return regionFor(wanted)?.eu === true && listed.includes(EU_CODE);
};

module.exports = { EU_CODE, COUNTRIES_WITHOUT_REGION, clayRegionCode, claySoldIn };
