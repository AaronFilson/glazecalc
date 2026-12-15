// Types for lib/body/index.js (docs/adr/0032-clays-and-clay-bodies.md).
// Self-contained plain .d.ts (no .ts imports) so Angular's ngc compiles cleanly alongside tsc.

import type { ChemistryMessage, MaterialInput, OxideGroup, RecipeLine } from '../chemistry';
import type { SgMaterial } from '../recipe/density';

export type Oxides = Record<string, number>;
export type ConeScale = 'orton' | 'sk';
export type WordedWarning = ChemistryMessage;

export type MaterialClass =
  | 'ball clay'
  | 'kaolin'
  | 'fire clay'
  | 'stoneware clay'
  | 'earthenware clay'
  | 'plasticizer'
  | 'feldspar'
  | 'nepheline syenite'
  | 'silica'
  | 'talc'
  | 'wollastonite'
  | 'grog'
  | 'refractory'
  | 'deflocculant'
  | 'flocculant'
  | 'other';

export type BodyClass =
  'terra cotta' | 'white earthenware' | 'stoneware' | 'porcelain' | 'flameware' | 'sculpture or raku' | 'paper clay';

export type FormingMethod =
  'throwing' | 'handbuilding' | 'casting' | 'pressing' | 'jiggering' | 'extruding' | 'sculpture';

export type RecipeKind = 'glaze' | 'clay body' | 'slip' | 'engobe' | 'casting slip' | 'terra sigillata';
export type WaterBasis = 'dry' | 'wet';
export type FitTestKind = 'iwct' | 'bwiw' | 'pressure' | 'gbbt' | 'other';
export type FitResult = 'passed' | 'crazed' | 'shivered';

export interface RangeBound {
  readonly min?: number;
  readonly max?: number;
}

export interface BodyClassSpec {
  readonly coneRange?: readonly [string, string];
  readonly absorption?: RangeBound;
  readonly shrinkage?: RangeBound;
}

export interface SlipRange {
  readonly sg: RangeBound;
}

export interface BodyCheckThresholds {
  readonly porcelainSilicaMin: number;
  readonly maxDryingShrinkage: number;
  readonly castingPlasticRange: readonly [number, number];
  readonly castingPlasticizerMax: number;
}

export interface BodyTable {
  readonly classes: Readonly<Record<BodyClass, BodyClassSpec>>;
  readonly slipRanges: Readonly<Record<string, SlipRange>>;
  readonly classDensities: Readonly<Record<MaterialClass, number>>;
  readonly checks: BodyCheckThresholds;
}

export interface NamedOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  readonly also: ReadonlyArray<string>;
}

export interface RecipeTypeOption extends NamedOption<RecipeKind> {
  readonly body: boolean;
  readonly slip: boolean;
  readonly formed: boolean;
}

export interface BodyClassOption extends NamedOption<BodyClass>, BodyClassSpec {}

export interface MaterialClassOption {
  readonly value: MaterialClass;
  readonly label: string;
  readonly density: number;
}

export interface FiredReading {
  readonly cone?: string;
  readonly celsius?: number;
  readonly firingShrinkage?: number | string;
  readonly totalShrinkage?: number | string;
  readonly absorption?: number | string;
  readonly brightness?: number | string;
  readonly atmosphere?: string;
}

export interface DataSheet {
  readonly cone?: string;
  readonly dryingShrinkage?: number | string;
  readonly firingShrinkage?: number | string;
  readonly totalShrinkage?: number | string;
  readonly absorption?: number | string;
  readonly waterOfPlasticity?: number | string;
  readonly finer1um?: number | string;
  readonly finer2um?: number | string;
  readonly mesh?: string;
  readonly dryStrength?: string;
  readonly density?: number | string;
  readonly fired?: readonly FiredReading[];
}

export interface SheetFieldMeta {
  readonly field: keyof DataSheet;
  readonly label: string;
  readonly unit?: string;
  readonly placeholder?: string;
}

export interface BodyChemistry {
  percent: Array<[string, number]>;
  alumina: Array<[string, number]> | null;
  knaoMol: number;
  fluxMol: number;
  ironTitania: number;
}

export interface BodyResult extends BodyChemistry {
  analysis: Oxides;
  molePercent: Oxides;
  siAlRatio: number | null;
  loi: number;
  expansion: number | null;
  umf: Oxides | null;
  groups: Record<OxideGroup, number> | null;
  warnings: string[];
  warningCodes: WordedWarning[];
}

export type BodyPart = 'plastic' | 'silica' | 'other';

export interface BodyMakeup {
  plastic: number;
  nonPlastic: number;
  plasticizer: number;
  silica: number;
  unknown: unknown[];
}

export interface MakeupLine {
  material?: { category?: string; name?: string; traits?: Record<string, unknown> } | null;
  amount?: number | string | null;
}

export interface BarInput {
  mark?: unknown;
  dry?: unknown;
  fired?: unknown;
  firedWeight?: unknown;
  soakedWeight?: unknown;
  suspendedWeight?: unknown;
  span?: unknown;
  bow?: unknown;
  sag?: unknown;
}

export interface BarResults {
  dryingShrinkage?: number;
  firingShrinkage?: number;
  totalShrinkage?: number;
  absorption?: number;
  porosity?: number;
  density?: number;
  deformation?: number;
}

export interface Targets {
  absorption?: RangeBound;
  shrinkage?: RangeBound;
}

export interface VitrificationInput {
  cone?: string;
  bar?: BarInput;
  absorption?: number;
  totalShrinkage?: number;
}

export interface VitrificationPoint {
  cone: string;
  firings: number;
  absorption?: number;
  shrinkage?: number;
}

export interface SlipStepInput {
  deflocculant?: unknown;
  water?: unknown;
}

export interface SlipAdditionTotal {
  amount: number;
  percent: number | null;
}

export interface SlipMixTotals {
  deflocculant: SlipAdditionTotal | null;
  water: SlipAdditionTotal | null;
}

export type SheetFieldKey =
  | 'dryingShrinkage'
  | 'firingShrinkage'
  | 'totalShrinkage'
  | 'absorption'
  | 'waterOfPlasticity'
  | 'finer1um'
  | 'finer2um'
  | 'mesh'
  | 'dryStrength'
  | 'density';

export interface ComparedSheetRow {
  field: SheetFieldKey;
  values: string[];
  deltas: Array<number | null>;
  fired: boolean;
}

export interface ComparedOxideRow {
  oxide: string;
  values: Array<number | null>;
  deltas: Array<number | null>;
}

export interface BodyCheckInput {
  bodyClass?: BodyClass;
  forming?: FormingMethod;
  isCastingSlip?: boolean;
  expansion?: number | null;
  makeup?: BodyMakeup | null;
  dryingShrinkage?: number | null;
}

export const BODY_TRACE: number;
export const PLASTIC_CLASSES: readonly MaterialClass[];
export function isPlasticClass(materialClass: MaterialClass | undefined): boolean;
export function aluminaFormula(moles: Oxides): Array<[string, number]> | null;
export function bodyChemistry(input: { analysis: Oxides; umf?: Oxides | null; moles?: Oxides }): BodyChemistry;
export function calculateBody(
  recipe: RecipeLine[] | Record<string, unknown>,
  options?: { materials?: MaterialInput[] } | null
): BodyResult;
export function bodyPart(
  record: { category?: string; name?: string; traits?: Record<string, unknown> } | null | undefined
): BodyPart | null;
export function bodyMakeup(lines: ReadonlyArray<MakeupLine>): BodyMakeup | null;

export function barResults(bar: BarInput | null | undefined): BarResults;
export function coneSortKey(scale: ConeScale, cone: string): number;
export function insideTargets(point: VitrificationPoint, targets: Targets): boolean | null;
export function vitrification(firings: ReadonlyArray<VitrificationInput>, scale?: ConeScale): VitrificationPoint[];
export function maturityRange(
  points: ReadonlyArray<VitrificationPoint>,
  targets: Targets
): { low: string; high: string } | null;

export function daysBetween(startIso: string, endIso: string): number | null;
export function slipMixTotals(
  initialWater: unknown,
  steps: ReadonlyArray<SlipStepInput>,
  dryWeight?: unknown
): SlipMixTotals;
export function waterPer100(sg: number, dry?: number): number | null;
export function sgFromWaterPer100(water: number, dry?: number): number | null;
export function convertWaterBasis(water: number, from: 'dry' | 'wet'): number | null;
export function lineSolidsSg(material: SgMaterial | null | undefined, defaultSg?: number): number;
export function bodySolidsSg(
  lines: ReadonlyArray<SgMaterial & { amount?: string | number }>,
  defaultSg?: number
): { sg: number; worked: boolean };

export const COMPARED_SHEET_FIELDS: readonly SheetFieldKey[];
export const FIRED_SHEET_FIELDS: readonly SheetFieldKey[];
export const WORD_SHEET_FIELDS: readonly SheetFieldKey[];
export function effectiveSheet(sheet: DataSheet | undefined, preferredCone?: string): DataSheet | undefined;
export function compareSheets(
  records: ReadonlyArray<{ sheet?: DataSheet }>,
  preferredCone?: string
): ComparedSheetRow[];
export function sheetCones(
  records: ReadonlyArray<{ sheet?: DataSheet }>,
  preferredCone?: string
): { cones: string[]; differ: boolean };
export function rawAnalysis(material: MaterialInput | null | undefined): { oxides: Oxides; loi: number } | null;
export function compareAnalyses(records: ReadonlyArray<MaterialInput | null | undefined>): ComparedOxideRow[];

export function bodyChecks(input: BodyCheckInput): WordedWarning[];

export const BODIES: BodyTable;
export const BODY_CHECKS: BodyCheckThresholds;
export const BODY_CLASSES: ReadonlyArray<BodyClassOption>;
export const FIT_RESULTS: ReadonlyArray<{ readonly value: FitResult; readonly label: string }>;
export const FIT_TESTS: ReadonlyArray<{ readonly value: FitTestKind; readonly label: string; readonly short?: string }>;
export const FORMING_METHODS: ReadonlyArray<NamedOption<FormingMethod>>;
export const MATERIAL_CLASSES: ReadonlyArray<MaterialClassOption>;
export const RECIPE_TYPES: ReadonlyArray<RecipeTypeOption>;
export const SHEET_FIELDS: ReadonlyArray<SheetFieldMeta>;
export const SLIP_RANGES: Readonly<Record<string, SlipRange>>;
export const WATER_BASES: ReadonlyArray<{ readonly value: WaterBasis; readonly label: string }>;
export function optionLabel<Value extends string>(
  options: ReadonlyArray<{ readonly value: Value; readonly label: string }>,
  value?: Value
): string;
export function optionNamed<Value extends string>(
  options: ReadonlyArray<NamedOption<Value>>,
  text: string
): Value | undefined;

export * from './clay-slug';
export * from './clay-regions';
export * from './sizing';
export * from './fit';
