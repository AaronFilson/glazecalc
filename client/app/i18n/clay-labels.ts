import { translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { FIT_TESTS, SHEET_FIELDS } from '../../../lib/body';
import type {
  BodyClass,
  DataSheet,
  FiredReading,
  FitResult,
  FitTestKind,
  FormingMethod,
  MaterialClass,
  RecipeKind,
  WaterBasis
} from '../../../lib/body';
import type { Clay } from '../core/models';
import { coneText, rangeText, type Reader } from '../pages/recipe/firing-text';
import { formatTemperature, upTo } from '../shared/format';

// The clay catalog's words in the page's language (docs/clay-labels-i18n-plan.md). The catalog's lists
// (lib/catalog/bodies.ts) keep their English for the server and the MCP tools; the app shows each code by a key
// of the clay scope, kept here and wrapped in marker() so the keys manager finds it. Each map covers its whole
// union, so a value the catalog adds fails the typecheck until it has a key, and clay-labels.spec.ts holds each
// key's English to the catalog's label. Numbers go through shared/format.ts and temperatures and cones through
// the firing words (pages/recipe/firing-text.ts), so they follow the reader's region, not the page's language.

/** A data sheet's fields, as headings. */
export const SHEET_FIELD_KEYS: Readonly<Record<Exclude<keyof DataSheet, 'fired'>, string>> = {
  cone: marker('clay.sheet.firedAtCone'),
  dryingShrinkage: marker('clay.sheet.dryingShrinkage'),
  firingShrinkage: marker('clay.sheet.firingShrinkage'),
  totalShrinkage: marker('clay.sheet.totalShrinkage'),
  absorption: marker('clay.sheet.absorption'),
  waterOfPlasticity: marker('clay.sheet.waterOfPlasticity'),
  finer1um: marker('clay.sheet.finer1um'),
  finer2um: marker('clay.sheet.finer2um'),
  mesh: marker('clay.sheet.mesh'),
  dryStrength: marker('clay.sheet.dryStrength'),
  density: marker('clay.sheet.density')
};

export const BODY_CLASS_KEYS: Readonly<Record<BodyClass, string>> = {
  'terra cotta': marker('clay.bodyClasses.terraCotta'),
  'white earthenware': marker('clay.bodyClasses.whiteEarthenware'),
  stoneware: marker('clay.bodyClasses.stoneware'),
  porcelain: marker('clay.bodyClasses.porcelain'),
  flameware: marker('clay.bodyClasses.flameware'),
  'sculpture or raku': marker('clay.bodyClasses.sculptureOrRaku'),
  'paper clay': marker('clay.bodyClasses.paperClay')
};

export const FORMING_KEYS: Readonly<Record<FormingMethod, string>> = {
  throwing: marker('clay.forming.throwing'),
  handbuilding: marker('clay.forming.handbuilding'),
  casting: marker('clay.forming.casting'),
  pressing: marker('clay.forming.pressing'),
  jiggering: marker('clay.forming.jiggering'),
  extruding: marker('clay.forming.extruding'),
  sculpture: marker('clay.forming.sculpture')
};

/** The kinds a clay record can be: every recipe type but a glaze. */
export const CLAY_KIND_KEYS: Readonly<Record<Exclude<RecipeKind, 'glaze'>, string>> = {
  'clay body': marker('clay.kinds.clayBody'),
  slip: marker('clay.kinds.slip'),
  engobe: marker('clay.kinds.engobe'),
  'casting slip': marker('clay.kinds.castingSlip'),
  'terra sigillata': marker('clay.kinds.terraSigillata')
};

export const WATER_BASIS_KEYS: Readonly<Record<WaterBasis, string>> = {
  dry: marker('clay.waterBases.dry'),
  wet: marker('clay.waterBases.wet')
};

export const MATERIAL_CLASS_KEYS: Readonly<Record<MaterialClass, string>> = {
  'ball clay': marker('clay.materialClasses.ballClay'),
  kaolin: marker('clay.materialClasses.kaolin'),
  'fire clay': marker('clay.materialClasses.fireClay'),
  'stoneware clay': marker('clay.materialClasses.stonewareClay'),
  'earthenware clay': marker('clay.materialClasses.earthenwareClay'),
  plasticizer: marker('clay.materialClasses.plasticizer'),
  feldspar: marker('clay.materialClasses.feldspar'),
  'nepheline syenite': marker('clay.materialClasses.nephelineSyenite'),
  silica: marker('clay.materialClasses.silica'),
  talc: marker('clay.materialClasses.talc'),
  wollastonite: marker('clay.materialClasses.wollastonite'),
  grog: marker('clay.materialClasses.grog'),
  refractory: marker('clay.materialClasses.refractory'),
  deflocculant: marker('clay.materialClasses.deflocculant'),
  flocculant: marker('clay.materialClasses.flocculant'),
  other: marker('clay.materialClasses.other')
};

export const FIT_TEST_KEYS: Readonly<Record<FitTestKind, string>> = {
  iwct: marker('clay.fitTests.iwct'),
  bwiw: marker('clay.fitTests.bwiw'),
  pressure: marker('clay.fitTests.pressure'),
  gbbt: marker('clay.fitTests.gbbt'),
  other: marker('clay.fitTests.other')
};

export const FIT_RESULT_KEYS: Readonly<Record<FitResult, string>> = {
  passed: marker('clay.fitResults.passed'),
  crazed: marker('clay.fitResults.crazed'),
  shivered: marker('clay.fitResults.shivered')
};

/** A code's words, or '' for no code or one the map does not know (a record saved before a value was retired). */
const wordsFor = <Code extends string>(keys: Readonly<Record<Code, string>>, code: string | null | undefined) =>
  code && Object.hasOwn(keys, code) ? translate(keys[code as Code]) : '';

export const bodyClassLabel = (code: string | null | undefined): string => wordsFor(BODY_CLASS_KEYS, code);
export const formingLabel = (code: string | null | undefined): string => wordsFor(FORMING_KEYS, code);
export const clayKindLabel = (code: string | null | undefined): string => wordsFor(CLAY_KIND_KEYS, code);
export const waterBasisLabel = (code: string | null | undefined): string => wordsFor(WATER_BASIS_KEYS, code);
export const materialClassLabel = (code: string | null | undefined): string => wordsFor(MATERIAL_CLASS_KEYS, code);
export const fitResultLabel = (code: string | null | undefined): string => wordsFor(FIT_RESULT_KEYS, code);

/** A fit test by its short name where it has one (IWCT, BWIW, GBBT, the tests' own names), else in words. */
export function fitTestLabel(code: string | null | undefined): string {
  const short = FIT_TESTS.find((test) => test.value === code)?.short;
  return short ?? wordsFor(FIT_TEST_KEYS, code);
}

/** A field's heading, with its unit where it has one: "Total shrinkage (%)". */
export function sheetFieldHeading(field: string): string {
  const meta = SHEET_FIELDS.find((f) => f.field === field);
  if (!meta || meta.field === 'fired') return field;
  const label = translate(SHEET_FIELD_KEYS[meta.field]);
  return meta.unit ? translate('clay.sheet.withUnit', { label, unit: meta.unit }) : label;
}

/** A figure from a data sheet: a number in the reader's format, words as the sheet prints them. */
export function sheetFigure(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '';
  return typeof value === 'number' ? upTo(value, 2) : value;
}

export interface SheetRow {
  field: string;
  label: string;
  value: string;
  /** The value is words as the sheet prints them ("0.5% on 325 mesh"), in the sheet's language, not a number. */
  printed: boolean;
}

/** A data sheet's figures as heading and value, in the catalog's order, leaving out the fired table. */
export function sheetRows(sheet: DataSheet | null | undefined): SheetRow[] {
  if (!sheet) return [];
  const rows: SheetRow[] = [];
  for (const meta of SHEET_FIELDS) {
    if (meta.field === 'fired') continue;
    const raw = sheet[meta.field] as number | string | undefined;
    const value = sheetFigure(raw);
    if (!value) continue;
    rows.push({
      field: meta.field,
      label: translate(SHEET_FIELD_KEYS[meta.field]),
      value: meta.unit ? `${value} ${meta.unit}` : value,
      printed: typeof raw === 'string'
    });
  }
  return rows;
}

export interface FiredRow {
  label: string;
  firingShrinkage: string;
  totalShrinkage: string;
  absorption: string;
}

const percentOrDash = (value: number | string | undefined): string => {
  const figure = sheetFigure(value);
  return figure ? `${figure}%` : '—';
};

/** Where a fired reading was taken: "cone 6 (1222 °C)", "1240 °C", in the reader's scale. Sheets give Orton cones. */
export function firedRowLabel(row: FiredReading, reader: Reader): string {
  const temperature = row.celsius !== undefined ? formatTemperature(row.celsius, reader.temperature) : '';
  if (!row.cone) return temperature || '—';
  const cone = coneText('orton', row.cone, reader);
  return temperature ? translate('clay.sheet.coneAt', { cone, temperature }) : cone;
}

export function firedRows(sheet: DataSheet | null | undefined, reader: Reader): FiredRow[] {
  return (sheet?.fired ?? []).map((row) => ({
    label: firedRowLabel(row, reader),
    firingShrinkage: percentOrDash(row.firingShrinkage),
    totalShrinkage: percentOrDash(row.totalShrinkage),
    absorption: percentOrDash(row.absorption)
  }));
}

/** A clay's firing range in its own scale, in words: "cone 5–6", "SK 8", "1260 °C to 1300 °C". */
export function clayFiringText(clay: Pick<Clay, 'firedAt'>, reader: Reader): string {
  const f = clay.firedAt;
  if (!f?.low) return '';
  return rangeText(f.scale, f.low, f.high, reader);
}

/** "shrinkage 12%", "absorption 1.5%": a clay's figure in a list of its facts. */
export const shrinkageText = (value: number | string): string =>
  translate('clay.summary.shrinkage', { value: sheetFigure(value) });
export const absorptionText = (value: number | string): string =>
  translate('clay.summary.absorption', { value: sheetFigure(value) });

/**
 * A clay in a line, for its page's lead and its description: maker, body class, firing range, published
 * shrinkage and absorption ("Laguna · Stoneware · cone 5–6 · shrinkage 12% · absorption 1%").
 */
export function claySummary(clay: Clay, reader: Reader): string {
  const parts: string[] = [];
  if (clay.manufacturer) parts.push(clay.manufacturer);
  const cls = bodyClassLabel(clay.bodyClass);
  if (cls) parts.push(cls);
  const firing = clayFiringText(clay, reader);
  if (firing) parts.push(firing);
  const shrink = clay.sheet?.totalShrinkage ?? clay.sheet?.fired?.at(-1)?.totalShrinkage;
  if (shrink !== undefined && shrink !== '') parts.push(shrinkageText(shrink));
  const abs = clay.sheet?.absorption ?? clay.sheet?.fired?.at(-1)?.absorption;
  if (abs !== undefined && abs !== '') parts.push(absorptionText(abs));
  return parts.join(' · ');
}

/** How the reader fires, from Settings or their region: for cones and temperatures in words. */
export const readerOf = (locale: {
  cones: () => Reader['cones'];
  temperature: () => Reader['temperature'];
}): Reader => ({
  cones: locale.cones(),
  temperature: locale.temperature()
});
