'use strict';

// Clay bodies, slips, engobes, test bars, vitrification, data-sheet comparison,
// wet <-> fired sizing, and empirical glaze-fit benchmarking (docs/adr/0032-clays-and-clay-bodies.md).
const { HOST, withHost } = require('../chemistry/host');
const { inWords, wordedWarnings } = require('../chemistry/messages');
const materials = require('../chemistry/materials');
const slurry = require('../recipe/slurry');
const density = require('../recipe/density');
const coreBody = require('../core/body/index.ts');
const catalog = require('../catalog/host/index.ts');
const claySlugMod = require('./clay-slug');
const clayRegions = require('./clay-regions');
const sizing = require('./sizing');
const fit = require('./fit');

const lookupIn = (library) => (reference) => library[materials.normalizeName(reference)];

const aluminaFormula = inWords(withHost(coreBody.aluminaFormula));
const bodyChemistry = inWords(withHost(coreBody.bodyChemistry));

/**
 * Calculates clay-body / slip chemistry (succeeds even with zero flux) and words warnings in English.
 */
const calculateBody = function (recipe, options) {
  options = options || {};
  const library = materials.buildLibrary(options.materials);
  const { warningCodes, ...figures } = inWords(coreBody.calculateBody)(HOST, recipe, { lookup: lookupIn(library) });
  return { ...figures, ...wordedWarnings(warningCodes, { once: true }) };
};

const bodyPart = inWords(withHost(coreBody.bodyPart));
const bodyMakeup = inWords(withHost(coreBody.bodyMakeup));
const coneSortKey = inWords(withHost(coreBody.coneSortKey));
const vitrification = inWords(withHost(coreBody.vitrification));
const rawAnalysis = inWords(withHost(coreBody.rawAnalysis));
const compareAnalyses = inWords(withHost(coreBody.compareAnalyses));

/** Coded formulation cautions for a clay body or casting slip, each with its English `message`. */
const bodyChecks = inWords((input) => {
  const codes = coreBody.bodyChecks(HOST, input);
  return wordedWarnings(codes, { once: true }).warningCodes;
});

module.exports = exports = {
  // Core body chemistry & makeup
  BODY_TRACE: coreBody.BODY_TRACE,
  PLASTIC_CLASSES: coreBody.PLASTIC_CLASSES,
  isPlasticClass: coreBody.isPlasticClass,
  aluminaFormula,
  bodyChemistry,
  calculateBody,
  bodyPart,
  bodyMakeup,
  // Test bars & vitrification
  barResults: coreBody.barResults,
  coneSortKey,
  insideTargets: coreBody.insideTargets,
  vitrification,
  maturityRange: coreBody.maturityRange,
  // Slip mixing & ageing
  daysBetween: coreBody.daysBetween,
  slipMixTotals: coreBody.slipMixTotals,
  waterPer100: slurry.waterPer100,
  sgFromWaterPer100: slurry.sgFromWaterPer100,
  convertWaterBasis: slurry.convertWaterBasis,
  lineSolidsSg: density.lineSolidsSg,
  bodySolidsSg: density.bodySolidsSg,
  // Data-sheet & raw-oxide comparison
  COMPARED_SHEET_FIELDS: coreBody.COMPARED_SHEET_FIELDS,
  FIRED_SHEET_FIELDS: coreBody.FIRED_SHEET_FIELDS,
  WORD_SHEET_FIELDS: coreBody.WORD_SHEET_FIELDS,
  effectiveSheet: coreBody.effectiveSheet,
  compareSheets: coreBody.compareSheets,
  sheetCones: coreBody.sheetCones,
  rawAnalysis,
  compareAnalyses,
  // Formulation checks
  bodyChecks,
  // Catalog tables & option helpers
  BODIES: catalog.BODIES,
  BODY_CHECKS: catalog.BODY_CHECKS,
  BODY_CLASSES: catalog.BODY_CLASSES,
  FIT_RESULTS: catalog.FIT_RESULTS,
  FIT_TESTS: catalog.FIT_TESTS,
  FORMING_METHODS: catalog.FORMING_METHODS,
  MATERIAL_CLASSES: catalog.MATERIAL_CLASSES,
  RECIPE_TYPES: catalog.RECIPE_TYPES,
  SHEET_FIELDS: catalog.SHEET_FIELDS,
  SLIP_RANGES: catalog.SLIP_RANGES,
  WATER_BASES: catalog.WATER_BASES,
  optionLabel: catalog.optionLabel,
  optionNamed: catalog.optionNamed,
  // Glazecalc helpers: slugs, wet <-> fired sizing, empirical glaze-fit benchmarking
  claySlug: claySlugMod.claySlug,
  slugOfClay: claySlugMod.slugOfClay,
  FORMER_CLAY_SLUGS: claySlugMod.FORMER_CLAY_SLUGS,
  currentClaySlug: claySlugMod.currentClaySlug,
  EU_CODE: clayRegions.EU_CODE,
  COUNTRIES_WITHOUT_REGION: clayRegions.COUNTRIES_WITHOUT_REGION,
  clayRegionCode: clayRegions.clayRegionCode,
  claySoldIn: clayRegions.claySoldIn,
  wetFromFired: sizing.wetFromFired,
  firedFromWet: sizing.firedFromWet,
  shrinkageFromSizes: sizing.shrinkageFromSizes,
  lidWetSizes: sizing.lidWetSizes,
  MATTE_SI_AL_BELOW: fit.MATTE_SI_AL_BELOW,
  HIGH_BORON_MIN: fit.HIGH_BORON_MIN,
  LITHIUM_MIN: fit.LITHIUM_MIN,
  fitBenchmarkCaveats: fit.fitBenchmarkCaveats,
  clayFitBenchmark: fit.clayFitBenchmark
};
