'use strict';

// The recipe tools the app and the server share (docs/adr/0019-shared-recipe-tools.md):
// amounts and scaling, cost per batch, hazards, typed numbers, temperatures, limits, chemistry
// against the stated cone, substitutions, matching with the materials on hand, solving for a
// target unity formula or analysis, replacing lead,
// reading pasted recipes, blends for test tiles, and the unity formula worked step by step. Plain
// functions of plain data; what they say is message codes (messages.js), never words.

const amounts = require('./amounts');
const analysis = require('./analysis');
const blends = require('./blends');
const checks = require('./checks');
const coneFit = require('./cone-fit');
const compare = require('./compare');
const cost = require('./cost');
const density = require('./density');
const hazards = require('./hazards');
const lead = require('./lead');
const library = require('./library');
const limits = require('./limits');
const materials = require('./materials');
const messages = require('./messages');
const numbers = require('./numbers');
const paste = require('./paste');
const pool = require('./pool');
const shelf = require('./shelf');
const slurry = require('./slurry');
const solve = require('./solve');
const suggest = require('./suggest');
const swaps = require('./swaps');
const temperature = require('./temperature');
const worked = require('./worked');

module.exports = exports = {
  BLEND_CORNERS: blends.BLEND_CORNERS,
  BLEND_STEPS: blends.BLEND_STEPS,
  CHECK_LIMITS: limits.CHECK_LIMITS,
  CODES: messages.CODES,
  CONE_FIT: coneFit.CONE_FIT,
  CONE_FIT_SOURCES: coneFit.CONE_FIT_SOURCES,
  UNITY_COLUMNS: compare.UNITY_COLUMNS,
  DEFAULT_LIMIT_SET: limits.DEFAULT_LIMIT_SET,
  SG_TARGET_RANGE: slurry.SG_TARGET_RANGE,
  FIRING: limits.FIRING,
  FIRING_BANDS: limits.FIRING_BANDS,
  GRAMS_PER_KG: cost.GRAMS_PER_KG,
  GLAZECALC_LIMITS: limits.GLAZECALC_LIMITS,
  HESSELBERTH_ROY_LIMITS: limits.HESSELBERTH_ROY_LIMITS,
  LIKE_FOR_LIKE_GRAMS: materials.LIKE_FOR_LIKE_GRAMS,
  LIMIT_SETS: limits.LIMIT_SETS,
  LITRES: slurry.LITRES,
  RecipeError: messages.RecipeError,
  STULL: analysis.STULL,
  amountOf: amounts.amountOf,
  asShown: limits.asShown,
  bandOf: limits.bandOf,
  bandIn: limits.bandIn,
  batchForVolume: slurry.batchForVolume,
  batchCost: cost.batchCost,
  blendTiles: blends.blendTiles,
  batchWeights: amounts.batchWeights,
  bariumIn: lead.bariumIn,
  bariumSeverity: checks.bariumSeverity,
  baumeFromSg: slurry.baumeFromSg,
  celsius: temperature.celsius,
  clayFor: lead.clayFor,
  dryPerLitre: slurry.dryPerLitre,
  compactName: paste.compactName,
  coneFit: coneFit.coneFit,
  compareUnity: compare.compareUnity,
  silicaAluminaRatio: compare.silicaAluminaRatio,
  unityColumnOf: compare.unityColumnOf,
  expansionOf: materials.expansionOf,
  explain: pool.explain,
  fahrenheit: temperature.fahrenheit,
  figure: messages.figure,
  figureText: messages.figureText,
  fluxesOf: materials.fluxesOf,
  foldedName: paste.foldedName,
  formatAmount: amounts.formatAmount,
  formatScaled: amounts.formatScaled,
  forTyping: numbers.forTyping,
  gramsApart: materials.gramsApart,
  hasLead: library.hasLead,
  hazardsOf: hazards.hazardsOf,
  importAmounts: paste.importAmounts,
  inRegion: library.inRegion,
  inScale: temperature.inScale,
  isAmount: amounts.isAmount,
  isIdealMineral: library.isIdealMineral,
  isLikely: limits.isLikely,
  isPrice: cost.isPrice,
  isRawClay: checks.isRawClay,
  isThin: limits.isThin,
  joinedNumber: paste.joinedNumber,
  leadFreeBases: lead.leadFreeBases,
  leadIn: lead.leadIn,
  likeness: paste.likeness,
  likeForLike: materials.likeForLike,
  limitRows: limits.limitRows,
  matchFromShelf: shelf.matchFromShelf,
  matchName: paste.matchName,
  nameMatcher: paste.nameMatcher,
  mixRecipes: blends.mixRecipes,
  sameKey: blends.sameKey,
  varyMaterial: blends.varyMaterial,
  modernMaterials: swaps.modernMaterials,
  materialSg: density.materialSg,
  recipeDrySg: density.recipeDrySg,
  lineSolidsSg: density.lineSolidsSg,
  bodySolidsSg: density.bodySolidsSg,
  molePercent: analysis.molePercent,
  molesOf: materials.molesOf,
  oxidePercent: materials.oxidePercent,
  oxidesPerGram: materials.oxidesPerGram,
  paramsText: messages.paramsText,
  parseNumber: numbers.parseNumber,
  parseTarget: solve.parseTarget,
  ambiguousNumbers: paste.ambiguousNumbers,
  parsePaste: paste.parsePaste,
  PASTE_LIMITS: paste.PASTE_LIMITS,
  pasteTooLong: paste.pasteTooLong,
  pastLimits: checks.pastLimits,
  pastSide: limits.pastSide,
  pintFromSg: slurry.pintFromSg,
  placesFor: pool.placesFor,
  plainAmount: amounts.plainAmount,
  plainFigure: messages.plainFigure,
  plainDigits: numbers.plainDigits,
  plainNumber: numbers.plainNumber,
  planSuggestion: suggest.planSuggestion,
  rawClayHigh: checks.rawClayHigh,
  rawClayPercent: checks.rawClayPercent,
  reachedAlready: slurry.reachedAlready,
  rebase: amounts.rebase,
  recipeCost: cost.recipeCost,
  recipeFrom: pool.recipeFrom,
  recipeHasLead: lead.recipeHasLead,
  replaceLead: lead.replaceLead,
  roleOf: materials.roleOf,
  selectHoldingClay: pool.selectHoldingClay,
  separators: numbers.separators,
  sgFromBaume: slurry.sgFromBaume,
  sgFromPint: slurry.sgFromPint,
  sizeNotes: checks.sizeNotes,
  slurryContents: slurry.slurryContents,
  SOLVE_BATCH: solve.SOLVE_BATCH,
  solveCautions: solve.solveCautions,
  solveTarget: solve.solveTarget,
  spacedReading: paste.spacedReading,
  stullPoint: analysis.stullPoint,
  suggestable: library.suggestable,
  suggestAmounts: suggest.suggestAmounts,
  targetOf: solve.targetOf,
  temperatureText: temperature.temperatureText,
  toPlain: numbers.toPlain,
  totalOf: amounts.totalOf,
  unitOf: amounts.unitOf,
  unityFor: limits.unityFor,
  unityOf: materials.unityOf,
  upTo: messages.upTo,
  waterForBatch: slurry.waterForBatch,
  waterToReach: slurry.waterToReach,
  waterPer100: slurry.waterPer100,
  sgFromWaterPer100: slurry.sgFromWaterPer100,
  convertWaterBasis: slurry.convertWaterBasis,
  wholePartsFactor: amounts.wholePartsFactor,
  withoutDirectionMarks: numbers.withoutDirectionMarks,
  workedCalculation: worked.workedCalculation
};
