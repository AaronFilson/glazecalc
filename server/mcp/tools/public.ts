// The MCP tools anyone may use, with no account (docs/integrations-plan.md,
// Phase 2, item 20): the library, a recipe's unity formula, the limit checks
// (with the chemistry against the firing, docs/adr/0022), substitutions for old
// materials, a match from given materials, a recipe for a target unity formula
// or analysis (docs/adr/0026; from the shelf too, for a caller that may read
// it), and cones.
// Each runs the same code as the app (lib/chemistry, lib/recipe) and answers
// with structured data, sentences in the caller's language, and the same as
// JSON text. Nothing a caller sends is stored.
import * as z from 'zod';
import type { McpServer } from '@modelcontextprotocol/server';
import body from '../../../lib/body/index.js';
import type { BodyClass, DataSheet, FormingMethod } from '../../../lib/body/index.js';
import chemistry from '../../../lib/chemistry/index.js';
import cones from '../../../lib/cones/index.js';
import firingLib from '../../../lib/cones/firing.js';
import type { ApproxBasis, Band, FiringBlock } from '../../../lib/cones/firing.js';
import recipe from '../../../lib/recipe/index.js';
import type { ConeFit, MaterialRecord, TryMaterial } from '../../../lib/recipe/index.js';
import {
  type Caller,
  cautionOut,
  coneOf,
  CUT_SHORT,
  firingArg,
  type Firing,
  firingOf,
  fitFor,
  guarded,
  type Line,
  languageArg,
  languageOf,
  linesArg,
  MOST_MATERIALS,
  ok,
  resolveLines,
  ToolProblem,
  type RecipeLine
} from '../common.ts';
import {
  findAdditive,
  findClay,
  findMaterial,
  nameKey,
  oxidesOf,
  searchLibrary,
  standardClays,
  standardMaterials,
  type LibraryRecord,
  type StandardClayRecord
} from '../library.ts';
import { chemistryText, recipeText } from '../words.ts';
import { allows } from '../../lib/scopes.ts';
import { settingsOf } from '../settings.ts';
import { shelfMaterials } from '../shelf.ts';

/** Whether the tool only reads and changes nothing anywhere: true for every tool here. */
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

/** The library's regions (lib/regions: each region's library); JP lists the US set too (lib/recipe/library.js). */
const REGIONS = ['US', 'UK', 'EU', 'AU', 'JP'] as const;
const regionArg = z
  .enum(REGIONS)
  .optional()
  .describe(
    "Where the potter buys materials, so suggestions are ones sold there: US, UK, EU, AU or JP (Japan's list has the US materials too). Leave it out for any."
  );

/** A library record, short, for a list. */
const summaryOf = (record: LibraryRecord & { kind?: string }) => ({
  name: record.name,
  ...(record.kind && { kind: record.kind }),
  ...(record.category && { category: record.category }),
  ...(record.manufacturer && { manufacturer: record.manufacturer }),
  ...(record.status && { status: record.status }),
  ...(record.region?.length && { regions: record.region })
});

/** A library record in full: its chemistry and what the library says of it. */
export const materialOut = (record: LibraryRecord) => ({
  name: record.name,
  ...(record.aliases?.length && { aliases: record.aliases }),
  ...(record.category && { category: record.category }),
  ...(record.rawformula && { formula: record.rawformula }),
  oxides: oxidesOf(record),
  // As the chemistry reads them, in any case: a record may keep 'Molecular'.
  oxidesAre: chemistry.oxidesGivenIn(record) === 'percent' ? 'weight percent' : 'moles in the formula',
  loi: Number(record.loi ?? 0),
  ...(record.status && { status: record.status }),
  ...(record.statusSince && { statusSince: record.statusSince }),
  ...(record.substitutes?.length && { substitutes: record.substitutes }),
  ...(record.region?.length && { regions: record.region }),
  ...(record.fritRole && { fritRole: record.fritRole }),
  ...(record.manufacturer && { manufacturer: record.manufacturer }),
  ...(record.soluble && { soluble: true }),
  ...(record.hazards && { hazards: record.hazards }),
  ...(record.traits?.materialClass && { materialClass: record.traits.materialClass }),
  ...(record.sheet && { sheet: record.sheet }),
  ...(record.notes?.length && { notes: record.notes }),
  ...(record.source && { source: record.source })
});

const rounded = (value: number, places = 3): number => Number(value.toFixed(places));
const roundAll = (values: Record<string, number>, places = 3): Record<string, number> =>
  Object.fromEntries(Object.entries(values).map(([key, value]) => [key, rounded(value, places)]));

/**
 * Where a unity formula sits on Stull's chart (the recipe page's chart, lib/recipe/analysis.js): silica and
 * alumina in moles, their ratio, the region (unfused, matte, semi-matte, bright, underfired; null off the chart,
 * onChart false) and whether it is in the crazed area. Null without silica or alumina.
 */
export const stullOut = (unity: Record<string, number>) => {
  const point = recipe.stullPoint(unity);
  return (
    point && {
      silica: rounded(point.silica, 2),
      alumina: rounded(point.alumina, 2),
      ratio: rounded(point.ratio, 2),
      region: point.region,
      onChart: point.region !== null,
      crazed: point.crazed
    }
  );
};

/** A recipe's unity formula and what goes with it, with the chemistry's warnings in the language. */
export const analysisOf = (lines: RecipeLine[], language: string) => {
  const result = chemistry.calculateUMF(lines.map((line) => ({ material: line, amount: line.amount })));
  return {
    result,
    out: {
      unityFormula: roundAll(result.umf),
      stull: stullOut(result.umf),
      groups: roundAll(result.groups),
      silicaToAlumina: result.siAlRatio === null ? null : rounded(result.siAlRatio, 2),
      firedAnalysis: roundAll(result.analysis, 2),
      loi: rounded(result.loi, 2),
      expansion: result.expansion === null ? null : rounded(result.expansion, 2),
      warnings: result.warningCodes.map((warning) => ({ code: warning.code, text: chemistryText(warning, language) }))
    }
  };
};

/** A firing asked about as a firing block, for the cone check: a cone of its chart, or a temperature. */
export const firingBlockOf = (firing: Firing): FiringBlock | null => firingOf(firing).block;

/**
 * What the tools say when the limits are not checked because the firing is
 * past every set's figures (the 'top' band: cone 12 up, about 1320 °C).
 */
export const TOP_NOTE =
  'No limit set has figures for a firing from cone 12 up (about 1320 °C): the published glaze limits Glazecalc found (Hesselberth & Roy, the UK traditional limits, Green & Cooper) stop at cone 10, and Glazecalc reads them no further than cone 11. So only the checks that do not depend on the firing are made here; test tiles decide.';

/**
 * Whether the chemistry fits the firing (lib/recipe/cone-fit.js), as the tools answer it: the
 * verdict and its figures as data, what the recipe page says in the language, and the sources.
 */
export const coneFitOut = (fit: ConeFit | null, language: string) =>
  fit && {
    verdict: fit.verdict,
    looksLike: fit.looksLike,
    ...(fit.closerTo && { closerTo: fit.closerTo }),
    strength: fit.strength,
    ...(fit.skipped && { skipped: fit.skipped }),
    against: fit.stated,
    signals: fit.signals.map((signal) => ({
      oxide: signal.key,
      value: rounded(signal.value, 2),
      figure: rounded(signal.figure, 2),
      side: signal.side,
      band: signal.band,
      source: signal.source
    })),
    text: fit.sentences.map((sentence) => recipeText(sentence, language)).join(' '),
    sources: fit.sources.map((source) => ({ title: source.title, url: source.url }))
  };

/** The limit set a caller chose, or the app's own. */
const limitSetOf = (id: string | undefined) => {
  const set = recipe.LIMIT_SETS[id ?? 'glazecalc'];
  if (!set) throw new ToolProblem(`No limit set ${id}. Choose one of: ${Object.keys(recipe.LIMIT_SETS).join(', ')}.`);
  return set;
};

/**
 * The cautions for a recipe against a limit set: what the app shows beside a
 * recipe. The firing is a temperature, or a cone's band (and its temperature
 * where Glazecalc has one), as firingOf reads it; the band wins.
 */
export const checksOf = (
  lines: RecipeLine[],
  firing: { celsius?: number; band?: Band },
  limitSetId: string | undefined,
  language: string
) => {
  const set = limitSetOf(limitSetId);
  const { celsius } = firing;
  const band = firing.band !== undefined ? recipe.bandIn(set, firing.band) : recipe.bandOf(set, celsius);
  const { result, out } = analysisOf(lines, language);
  const checkLines = lines.map((line) => ({ material: line, amount: line.amount }));
  const cautions = [
    ...recipe.pastLimits({
      lines: checkLines,
      unity: result.umf,
      celsius,
      band: firing.band,
      expansion: { was: null, now: result.expansion },
      limitSet: set
    }),
    ...recipe.sizeNotes(checkLines, band === 'low')
  ];
  return {
    limitSet: { id: set.id, name: set.name, source: set.source },
    band: band ?? null,
    bandUsed: band ?? set.whenUnknown,
    ...(celsius !== undefined && { celsius }),
    ...(band === 'top' && { limitsNote: TOP_NOTE }),
    unityFormula: out.unityFormula,
    cautions: cautions.map((caution) => cautionOut(caution, language))
  };
};

/** How a recipe's dry SG was estimated, in words (lib/recipe/density.js). */
const SG_BASIS_WORDS: Record<string, string> = {
  mineral: "each material's mineral, as measured",
  kind: '2.6 for feldspars and clays',
  glass: "frits from their oxides, by Appen's glass factors",
  mixed: "minerals as measured, 2.6 for feldspars and clays, frits from their oxides by Appen's glass factors",
  none: 'none'
};

/**
 * The lines as the dry SG estimate reads them: a library material, then a
 * library additive (bentonite, stains, zircon), marked standard so it is known
 * by name. A line with its own analysis, or a name in neither, is kept by name
 * only, so the estimate counts it with the materials it has no SG for and
 * never refuses for it: the water to add needs none of this.
 */
const sgLinesOf = (lines: Line[]) =>
  lines.map((line) => {
    // Written plainly: the estimate reads String(0.0000001), "1e-7", as no amount.
    const amount = recipe.plainAmount(line.amount);
    const found = line.analysis ? undefined : (findMaterial(line.material) ?? findAdditive(line.material));
    return found ? { ...found, ownedBy: 'Standard', amount } : { name: line.material, amount };
  });

/** What the cone answers say of every figure. */
const CONES_NOTE =
  'Cones measure heat work, not temperature alone: the figures are for the heating rate each chart states. Set a witness cone.';
const SK_BASIS = `the nominal figure of ${cones.SK.standard}, the standard's reference temperature, not a measured bend`;

/**
 * A cone and its temperature, as convert_cone_temperature answers: for Orton,
 * Glazecalc's figure (Orton's older chart, ORTON.chart; null from cone 16 up,
 * where no chart we found has one) and Orton's own current figures beside it
 * where it publishes them; for SK, the JIS nominal figure.
 */
export const coneAnswer = (cone: string, chart: 'orton' | 'sk') => {
  if (chart === 'sk') {
    const found = cones.SK.cones.find((c) => c.cone === cone)!;
    return {
      cone,
      chart,
      celsius: found.celsius,
      fahrenheit: Math.round(recipe.fahrenheit(found.celsius)),
      basis: SK_BASIS,
      note: cones.SK.note
    };
  }
  const at = firingLib.approxCelsius('orton', cone);
  const published = cones.ORTON.published.cones.find((c) => c.cone === cone);
  const highCone = cones.ORTON.highCones.cones.find((c) => c.cone === cone);
  // What the figure rests on, as the recipe page says it (approxCelsius): the older chart's for a whole cone; a half
  // cone put halfway between its neighbours on it; and for 05½, which that chart lacks, Orton's 2016 figure for
  // large cones, the one half cone it gives one.
  const bases: Partial<Record<ApproxBasis, string>> = {
    'orton-150': cones.ORTON.chart.basis,
    'orton-150-halfway': cones.ORTON.chart.basis + ', a half cone put halfway between its neighbours',
    'orton-2016-150': "Orton's 2016 chart, large cones at 150 °C an hour"
  };
  return {
    cone,
    chart,
    celsius: at?.celsius ?? null,
    fahrenheit: at ? Math.round(recipe.fahrenheit(at.celsius)) : null,
    basis: at ? (bases[at.basis] ?? null) : null,
    ...(published && {
      ortonCurrent: {
        ratesAre: '°C an hour over the last 100 °C of the firing',
        selfSupporting: published.selfSupporting,
        ...(published.large && { large: published.large }),
        ...(published.largeDiffers && { largeDiffers: true }),
        source: cones.ORTON.published.source
      }
    }),
    ...(highCone && {
      highCone: {
        ratesAre: '°C an hour (large cones at 60 and 150 °C/h; PCE refractory cones at 150 °C/h)',
        ...(highCone.large && { large: highCone.large }),
        pce150: highCone.pce150,
        ...(highCone.approximate && { approximate: true }),
        source: `${cones.ORTON.highCones.author}, ${cones.ORTON.highCones.book} (${cones.ORTON.highCones.primarySource})`
      }
    }),
    note: at
      ? CONES_NOTE
      : highCone
        ? `Orton publishes no temperature for cone ${firingLib.coneLabel(cone)} on its current sheets (Glazecalc's limit-check chart stops at cone 15); see highCone for historical NBS and empirical large/PCE figures from ${cones.ORTON.highCones.author}, ${cones.ORTON.highCones.book}. Set witness cones.`
        : `Orton makes cone ${firingLib.coneLabel(cone)} but publishes no temperature for it, and neither Orton's sheets nor Olsen's high-cone table gives one. Set witness cones, or give the temperature you fire to.`
  };
};

/** A suggested recipe's materials, as names and amounts. */
const recipeOut = (materials: MaterialRecord[]) =>
  materials.map((material) => ({ material: material.name, amount: Number(material.amount ?? 0) }));

type Report = ReturnType<typeof recipe.explain>;

/** More than this above the best the materials could do, and the match could come nearer (as the app says it). */
const COULD_BE_NEARER = 0.5;

/** How near the fit tries to bring each oxide (lib/chemistry/fit.js), as the closeness sentences say it. */
const NEAR = '0.02, or 5% of a large amount such as silica (0.06 for soda and potash apart)';

/** A sentence for each cap the recipe could not keep (report.capped, broken). */
const notHeld = (report: Report): string[] =>
  report.capped
    .filter((c) => c.broken)
    .map(
      (c) =>
        `${listed(c.members)} could not be held to the ${rounded(c.most, 1)}% of the batch suggested: the recipe has ${rounded(c.wouldBe, 1)}%.`
    );

/** Formulas as a list: "Na2O, K2O and B2O3". */
const listed = (names: string[]): string =>
  names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : (names[0] ?? '');
const isAre = (names: string[]): string => (names.length === 1 ? 'is' : 'are');

/**
 * How near a match or suggestion comes, said plainly enough to judge it by:
 * each oxide of the new unity formula against the old (lib/chemistry/
 * closeness.js), a verdict, and a sentence (in English, as the tools' notes
 * are). Shown only the solver's score, an assistant could not tell a near
 * match from a poor one.
 */
const closenessOut = (report: Report) => {
  const found = report.closeness;
  if (!found) return undefined;
  const named = (verdict: string) => found.oxides.filter((o) => o.verdict === verdict).map((o) => o.oxide);
  const [off, far] = [named('off'), named('far')];
  const said = [
    found.verdict === 'close'
      ? `Close: every oxide of the new unity formula is within ${NEAR} of the old recipe's.`
      : found.verdict === 'fair'
        ? `Fair: near the old recipe's unity formula, but ${listed(off)} ${isAre(off)} off by more than ${NEAR}, though by less than three times that.`
        : `Poor: ${listed(far)} ${isAre(far)} off by more than three times ${NEAR}, so expect a different glaze.` +
          (off.length ? ` ${listed(off)} ${isAre(off)} off by less.` : ''),
    report.unreachable.length ? `Nothing given supplies ${listed(report.unreachable)}.` : '',
    report.miss - report.best < COULD_BE_NEARER
      ? 'These materials cannot come much nearer.'
      : 'These materials could come nearer: see couldHelp and capped.',
    ...notHeld(report),
    report.cutShort ? CUT_SHORT : ''
  ];
  return {
    verdict: found.verdict,
    summary: said.filter(Boolean).join(' '),
    oxides: found.oxides.map((o) => ({
      oxide: o.oxide,
      old: rounded(o.was),
      new: rounded(o.now),
      difference: rounded(o.difference),
      ...(o.was > 0 && { percent: Math.round((100 * o.difference) / o.was) }),
      verdict: o.verdict
    }))
  };
};

/** What each material in a match or suggestion does, and how near it comes. */
const reportOut = (report: Report, language: string) => ({
  closeness: closenessOut(report),
  uses: report.uses.map((use) => ({
    material: use.name,
    amount: rounded(use.amount.value, use.amount.places),
    supplies: use.supplies.map((s) => ({ oxide: s.oxide, share: rounded(s.share, 2) })),
    needed: use.needed
  })),
  couldHelp: report.couldHelp.map((c) => ({ material: c.name, helps: rounded(c.helps, 3) })),
  // Caps that cost match, as percents of the batch: allowMore lifts one. One the recipe could not keep
  // is broken, with what its materials come to (wouldBe).
  capped: report.capped.map((c) => ({
    materials: c.members,
    most: rounded(c.most, 1),
    wouldBe: rounded(c.wouldBe, 1),
    ...(c.why && { why: recipeText(c.why, language) }),
    ...(c.broken && { broken: true })
  })),
  unreachable: report.unreachable,
  miss: rounded(report.miss, 4),
  best: rounded(report.best, 4),
  // The work ran out before every choice was tried (closeness.summary says so too).
  ...(report.cutShort && { cutShort: true })
});

/** Library names to lift a cap from, as the library has them; a ToolProblem names any not in it. */
const allowedMore = (names: string[] | undefined): string[] => {
  const unknown = (names ?? []).filter((name) => !findMaterial(name));
  if (unknown.length)
    throw new ToolProblem(`Not in the library: ${unknown.join(', ')}. Use search_materials to find the names.`);
  return (names ?? []).map((name) => findMaterial(name)!.name);
};

/** Materials whose suggested cap to lift. */
export const allowMoreArg = z
  .array(z.string().min(1).max(200))
  .max(20)
  .optional()
  .describe(
    "Materials whose suggested cap to lift, as report.capped names them: raw clay is held to 20% of the batch (or the recipe's own share) where that costs the match little."
  );

export const registerPublicTools = (server: McpServer, caller: Caller): void => {
  server.registerTool(
    'search_materials',
    {
      title: 'Search the material library',
      description:
        "Finds ceramic raw materials (feldspars, clays, frits, fluxes) and, if asked, colorants in Glazecalc's library by name, alias or maker. Use it to find the exact name the other tools take.",
      inputSchema: z.object({
        query: z.string().min(1).max(100).describe('Words in the name, such as "custer", "ferro 3134" or "kaolin".'),
        includeColorants: z.boolean().optional().describe('Also search colorants and opacifiers.'),
        category: z.string().max(40).optional().describe('Only this category: feldspar, clay, frit, flux, silica...'),
        region: regionArg,
        limit: z.number().int().min(1).max(50).optional()
      }),
      annotations: READ_ONLY
    },
    async ({ query, includeColorants, category, region, limit }) =>
      guarded(() =>
        ok({
          materials: searchLibrary(query, { limit: limit ?? 20, additives: includeColorants, category, region }).map(
            summaryOf
          )
        })
      )
  );

  server.registerTool(
    'get_material',
    {
      title: 'Get a material',
      description:
        "One material from Glazecalc's library: its oxides, loss on ignition, whether it is discontinued and what replaces it, where it is sold, hazards and the data sheet it comes from.",
      inputSchema: z.object({ name: z.string().min(1).max(200).describe('Its name or alias.') }),
      annotations: READ_ONLY
    },
    async ({ name }) =>
      guarded(() => {
        const record = findMaterial(name) ?? findAdditive(name);
        if (!record) throw new ToolProblem(`No material named ${name} in the library. Try search_materials.`);
        return ok({ material: materialOut(record) });
      })
  );

  server.registerTool(
    'analyze_recipe',
    {
      title: 'Unity formula of a recipe',
      description:
        "Works out a glaze recipe's unity (Seger) formula, oxide groups, silica to alumina ratio, fired analysis, loss on ignition and calculated thermal expansion, as the Glazecalc app does. stull says where the recipe sits on Stull's chart (1912, as the recipe page draws it): silica and alumina in moles, the region (unfused, matte, semi-matte, bright or underfired) and whether it falls in the crazed area; a guide to the surface, not a promise. Stull fired his tests at about cone 11 with fixed fluxes, so at other cones, with boron or with other fluxes the regions move, and the crazed area is not a test of fit on your clay.",
      inputSchema: z.object({ lines: linesArg, language: languageArg }),
      annotations: READ_ONLY
    },
    async ({ lines, language }) => {
      const lang = languageOf(language);
      return guarded(() => ok(analysisOf(resolveLines(lines), lang).out), lang);
    }
  );

  server.registerTool(
    'check_limits',
    {
      title: 'Check a recipe against limits',
      description:
        "Checks a glaze recipe for what is past a recommended limit for its firing (too much boron or alkali, too little alumina, too little or too much clay, rising expansion...) and says what the fired glaze will likely do, as the Glazecalc app does. A cone is checked in the band the recipe page gives it (low cone 06-02, mid 1-7, high 8-11); from cone 12 up (band 'top') no published limits reach, so the band's limits are not checked and limitsNote says so. With a firing, coneFit says whether the chemistry looks like that firing's, by Katz's boron rule and Hesselberth & Roy's silica and alumina whatever limit set is chosen: verdict 'cooler' or 'hotter' only when boron and silica or alumina agree on another band; 'fits' (nothing points away, not a pass); 'skipped' where the published figures do not reach (lead, lithium, much soda and potash or zinc, raku, cones 01 to 3, cooler than cone 06 or hotter than cone 10...). Cone 6 against cone 10 is told apart only roughly (strength 'soft'). stull says where the recipe sits on Stull's chart, as analyze_recipe gives it; Stull fired his tests at about cone 11 with fixed fluxes, so at other cones, with boron or with other fluxes the regions move. These are cautions and guides from published figures, not a test and not a guarantee of food safety.",
      inputSchema: z.object({
        lines: linesArg,
        firing: firingArg,
        limitSet: z
          .string()
          .max(40)
          .optional()
          .describe(
            'The limits to check against: "glazecalc" or "hesselberth-roy" (Hesselberth & Roy, cone 6 and 10 only, no low-fire figures). Neither has figures from cone 12 up. Left out: the limit set saved in the account’s settings when the token may read preferences (the recipe page’s own, "hesselberth-roy" until changed), else "glazecalc".'
          ),
        language: languageArg
      }),
      annotations: READ_ONLY
    },
    async ({ lines, firing, limitSet, language }) => {
      const lang = languageOf(language);
      return guarded(async () => {
        const resolved = resolveLines(lines);
        // An account's own limit set, when it may be read and none was asked for.
        const own =
          !limitSet && caller.userId && allows(caller.scopes ?? [], 'preferences:read')
            ? (await settingsOf(caller.userId))('limitSet')
            : undefined;
        const at = firingOf(firing);
        const checks = checksOf(resolved, at, limitSet ?? own, lang);
        // The cone fit judges the unity formula as worked out, as the recipe page does, not as rounded for the answer.
        const { result, out } = analysisOf(resolved, lang);
        const fit = coneFitOut(
          recipe.coneFit(result.umf, at.block, { materials: resolved.map((line) => line.name) }),
          lang
        );
        return ok({ ...checks, stull: out.stull, ...(fit && { coneFit: fit }) });
      }, lang);
    }
  );

  server.registerTool(
    'convert_cone_temperature',
    {
      title: 'Cones and temperatures',
      description:
        "Converts between a pyrometric cone and its temperature, and between °C and °F. Orton cones run 022 to 42: Glazecalc's figure, from 022 to 15, is Orton's older chart for large cones at 150 °C an hour (cone 05.5, which that chart lacks, is Orton's 2016 figure for large cones at that rate, and the other half cones are put halfway between their neighbours), and Orton's current figures (self-supporting cones at 15, 60 and 150 °C an hour, large cones at 60 and 150, cone 022 to 14) come beside it; Orton publishes no figure above cone 14, so cones from 16 up have none. SK cones (JIS R 8101, SK 022 to SK 20) by the standard's nominal figures. Give a cone, or a temperature to find the nearest cones.",
      inputSchema: z.object({
        cone: z.string().max(10).optional(),
        chart: z.enum(['orton', 'sk']).optional(),
        celsius: z.number().min(-50).max(2000).optional(),
        fahrenheit: z.number().min(-60).max(3600).optional()
      }),
      annotations: READ_ONLY
    },
    async ({ cone, chart, celsius, fahrenheit }) =>
      guarded(() => {
        if (cone) return ok(coneAnswer(coneOf(cone, chart ?? 'orton'), chart ?? 'orton'));
        const c = celsius ?? (fahrenheit !== undefined ? recipe.celsius(fahrenheit) : undefined);
        if (c === undefined) throw new ToolProblem('Give a cone, or a temperature in celsius or fahrenheit.');
        const nearest = (list: ReadonlyArray<{ cone: string; celsius: number }>) =>
          [...list]
            .sort((a, b) => Math.abs(a.celsius - c) - Math.abs(b.celsius - c))
            .slice(0, 2)
            .map((entry) => ({ cone: entry.cone, celsius: entry.celsius }));
        return ok({
          celsius: rounded(c, 1),
          fahrenheit: rounded(recipe.fahrenheit(c), 1),
          nearestOrton: nearest(cones.ORTON.chart.cones),
          ortonBasis: cones.ORTON.chart.basis,
          nearestSk: nearest(cones.SK.cones),
          skBasis: SK_BASIS,
          note: CONES_NOTE
        });
      })
  );

  server.registerTool(
    'specific_gravity_water',
    {
      title: 'Specific gravity and water',
      description:
        "Works out a glaze slurry's specific gravity (SG) from the grams 100 mL of it weighs (or takes the SG), then, for a bucket of it and a target SG, the water to add, or to pour off after the glaze settles, as the recipe page's Specific gravity and water does. The water to add needs nothing else. The dry glaze per litre and the dry glaze and water the bucket holds (Brongniart's formula) need the dry materials' own SG: give drySg, or give the recipe's lines and it is estimated from each material (its mineral's measured density; 2.6 for commercial feldspars and clays; a frit from its oxides by Appen's glass factors), with drySgBasis saying how. Materials with no estimate (bentonite, stains, mixed borates, a potter's own) may be up to 5% of the weight and are left out; with more, there is no estimate. A drySg given wins over the estimate. Nothing is assumed otherwise. Water is 1; many dipping glazes are mixed near 1.4 to 1.5, but the right SG is the one that gives the thickness you tested.",
      inputSchema: z.object({
        gramsPer100ml: z.number().gt(100).max(250).optional().describe('What 100 mL of the slurry weighs, in grams.'),
        sg: z.number().gt(1).max(2.5).optional().describe('The SG, if already measured. Give this or gramsPer100ml.'),
        litres: z.number().gt(0).max(1000).optional().describe('How much slurry is in the bucket, in litres.'),
        target: z.number().gt(1).max(2.5).optional().describe('The SG wanted.'),
        drySg: z
          .number()
          .gt(1.5)
          .max(6)
          .optional()
          .describe("The dry materials' own SG, if known. Only the dry weights need it. Wins over an estimate."),
        lines: linesArg
          .optional()
          .describe("The recipe's materials, to estimate the dry materials' SG when drySg is not given.")
      }),
      annotations: READ_ONLY
    },
    async ({ gramsPer100ml, sg, litres, target, drySg, lines }) =>
      guarded(() => {
        if (sg !== undefined && gramsPer100ml !== undefined)
          throw new ToolProblem('Give the SG or the grams 100 mL of the slurry weighs, not both.');
        const measured = sg ?? (gramsPer100ml !== undefined ? gramsPer100ml / 100 : undefined);
        if (measured === undefined) throw new ToolProblem('Give the SG, or the grams 100 mL of the slurry weighs.');
        // Nothing is assumed about the dry materials: the water to add does not depend on them, and the dry
        // weight is worked out only when their SG is given or can be estimated from the recipe.
        const estimate = drySg === undefined && lines ? recipe.recipeDrySg(sgLinesOf(lines)) : null;
        const guess = estimate?.sg ?? undefined;
        // An estimate the slurry is not under is set aside (the dry weights left out, and said); a drySg
        // given is the caller's, so an SG over it is refused.
        const estimateTooLow =
          guess !== undefined && (!(measured < guess) || (target !== undefined && !(target < guess)));
        const dry = drySg ?? (estimateTooLow ? undefined : guess);
        const estimated = estimate && {
          drySgBasis: estimate.sg === null ? 'none' : estimate.basis,
          drySgNote:
            estimate.sg === null
              ? estimate.unknown.length
                ? `No estimate: the materials with no known SG (${estimate.unknown.join(', ')}) are more than 5% of the weight. Give drySg for the dry weights.`
                : 'No estimate: the lines have no amounts. Give drySg for the dry weights.'
              : `Estimated from the materials (${SG_BASIS_WORDS[estimate.basis]}). An estimate: a measured figure is better.` +
                (estimate.unknown.length
                  ? ` Left out, with no known SG: ${estimate.unknown.join(', ')} (${rounded(estimate.unknownShare * 100, 1)}% of the weight).`
                  : '') +
                (estimateTooLow
                  ? ` The ${target !== undefined && measured < guess! ? 'target ' : ''}SG is not under the estimated ${guess}, so the estimate cannot be right for this glaze and the dry weights are left out. Give drySg, measured, for them.`
                  : '')
        };
        if (dry !== undefined && !(measured < dry))
          throw new ToolProblem(`An SG of ${measured} is not under the dry materials' ${dry}.`);
        if (dry !== undefined && target !== undefined && !(target < dry))
          throw new ToolProblem(`A target SG of ${target} is not under the dry materials' ${dry}.`);
        const contents =
          litres !== undefined && dry !== undefined ? recipe.slurryContents(litres, measured, dry) : null;
        // The recipe page's own figure, and its own rule for when the slurry is there already (lib/recipe/slurry.js),
        // so the two always agree.
        const raw =
          litres !== undefined && target !== undefined
            ? recipe.waterToReach(litres, measured, target, dry ?? null)
            : null;
        const already = raw !== null && litres !== undefined && recipe.reachedAlready(raw, litres);
        // As the page writes it: to the gram under a kilogram (a litre of water weighs a kilogram), else to 10 g;
        // never as -0.
        const water = raw === null ? null : already ? 0 : rounded(raw, Math.abs(raw) < 1 ? 3 : 2) || 0;
        return ok({
          sg: rounded(measured, 3),
          ...estimated,
          ...(dry !== undefined && { drySg: dry, dryGlazePerLitreKg: rounded(recipe.dryPerLitre(measured, dry)!, 3) }),
          ...(contents && {
            bucket: { litres, dryGlazeKg: rounded(contents.glaze, 2), waterKg: rounded(contents.water, 2) }
          }),
          ...(water !== null && {
            target,
            waterToAddLitres: water,
            note: already
              ? 'The glaze is already at that SG.'
              : raw! < 0
                ? 'Negative: let the glaze settle, then pour off that much clear water. Stir well and weigh 100 mL again.'
                : 'Add the water a little at a time, stir well, and weigh 100 mL again.'
          }),
          ...(target !== undefined && litres === undefined && { note: 'Give litres for the water to add.' })
        });
      })
  );

  server.registerTool(
    'suggest_substitutes',
    {
      title: 'Substitutes for old materials',
      description:
        'Finds the discontinued or scarce materials in a recipe and the modern ones that replace them, then suggests amounts that keep the unity formula as near as the materials allow, as the Glazecalc app does. report.closeness says how near the new unity formula comes to the old, oxide by oxide, as match_from_materials does. Test any suggestion before using it.',
      inputSchema: z.object({
        lines: linesArg,
        region: regionArg,
        allowLead: z.boolean().optional().describe('Whether materials with lead may be suggested. Off by default.'),
        allowMore: allowMoreArg,
        language: languageArg
      }),
      annotations: READ_ONLY
    },
    async ({ lines, region, allowLead, allowMore, language }) => {
      const lang = languageOf(language);
      return guarded(() => {
        const resolved = resolveLines(lines);
        const uncapped = allowedMore(allowMore);
        const options = { allowLead: allowLead ?? false };
        // Nothing to swap is said without working anything out, and is not counted as a fit.
        if (!recipe.modernMaterials<MaterialRecord>(resolved, findMaterial, region ?? '', options).swaps.length)
          return ok({ swaps: [], note: 'Nothing in this recipe is discontinued or scarce.' });
        // The plan and the suggestion are one fit, charged together; but each has its own meter, as on the
        // page (where the amounts are worked out after the potter chooses), so both give the same answer.
        const { plan, suggestion } = fitFor(caller, (meter) => {
          const plan = recipe.planSuggestion<MaterialRecord>(
            resolved,
            findMaterial,
            standardMaterials(),
            region ?? '',
            { ...options, meter }
          );
          // The best choice for each oxide left short, as the app offers first.
          const bringIn = plan.shortfalls
            .map((shortfall) => (shortfall.choices[0] ? findMaterial(shortfall.choices[0].name) : undefined))
            .filter((material): material is LibraryRecord => Boolean(material))
            // One material can be the best choice for two oxides: it comes in once.
            .filter((material, i, all) => all.findIndex((other) => other.name === material.name) === i);
          const amounts = chemistry.newMeter();
          try {
            const suggestion = recipe.suggestAmounts<MaterialRecord>(resolved, findMaterial, bringIn, region ?? '', {
              ...options,
              uncapped,
              meter: amounts
            });
            return { plan, suggestion };
          } finally {
            meter.used += amounts.used;
          }
        });
        return ok({
          swaps: plan.swaps,
          shortfalls: plan.shortfalls.map((s) => ({
            oxide: s.oxide,
            was: rounded(s.was),
            now: rounded(s.now),
            choices: s.choices.slice(0, 3).map((c) => c.name)
          })),
          recipe: recipeOut(suggestion.materials),
          changes: suggestion.changes.map((change) => recipeText(change, lang)),
          unused: suggestion.unused,
          stillShort: suggestion.stillShort,
          report: reportOut(suggestion.report, lang),
          cautions: suggestion.cautions.map((caution) => cautionOut(caution, lang))
        });
      }, lang);
    }
  );

  server.registerTool(
    'match_from_materials',
    {
      title: 'Remake a recipe from given materials',
      description:
        'Remakes a glaze recipe from only the materials listed in "have", keeping its unity formula as near as they allow, as Match with what I have does in the Glazecalc app. ' +
        "report.closeness says how near the new unity formula comes to the old, oxide by oxide: close (within 0.02, or 5% of a large amount such as silica's), off, or far (more than three times that), with a verdict (close, fair or poor) and a summary. " +
        "report.miss and report.best are the solver's own scores, for comparing runs. Raw clay is held to 20% of the batch where that costs the match little (report.capped and allowMore say more). " +
        'Test any suggestion before using it.',
      inputSchema: z.object({
        lines: linesArg,
        have: z
          .array(z.string().min(1).max(200))
          .min(1)
          .max(MOST_MATERIALS)
          .describe(`The library names of the materials on hand, at most ${MOST_MATERIALS}.`),
        mustUse: z
          .array(z.string().min(1).max(200))
          .max(20)
          .optional()
          .describe('Materials on hand that must stay in.'),
        allowMore: allowMoreArg,
        language: languageArg
      }),
      annotations: READ_ONLY
    },
    async ({ lines, have, mustUse, allowMore, language }) => {
      const lang = languageOf(language);
      return guarded(() => {
        const resolved = resolveLines(lines);
        const unknown = have.filter((name) => !findMaterial(name));
        if (unknown.length)
          throw new ToolProblem(`Not in the library: ${unknown.join(', ')}. Use search_materials to find the names.`);
        const must = new Set((mustUse ?? []).map((name) => findMaterial(name)?.name).filter(Boolean));
        const shelf: TryMaterial[] = have.map((name) => {
          const material = findMaterial(name)!;
          return { material, must: must.has(material.name) };
        });
        const uncapped = allowedMore(allowMore);
        const match = fitFor(caller, (meter) => recipe.matchFromShelf(resolved, shelf, { uncapped, meter }));
        return ok(matchOut(match, lang));
      }, lang);
    }
  );

  server.registerTool(
    'solve_target',
    {
      title: 'Make a recipe for a target formula',
      description:
        'Makes a glaze recipe, in percent, from the materials given whose unity formula comes as near a target as they allow (Solve for a target in the Glazecalc app). ' +
        'The target is a unity formula (moles; the fluxes are scaled to add up to 1) or an oxide analysis (percent by weight of the fired glaze), with potash and soda apart. ' +
        'Give the materials by their library names, or onHand for the materials on the person’s shelf (with a token or connected app that may read it). ' +
        'closeness says how near each oxide comes: close (within 0.02, or 5% of a large amount such as silica’s), off, or far (more than three times that), with a verdict (close, fair or poor) and a summary; unreachable names the target’s oxides nothing given supplies. ' +
        'Raw clay is held to 20% of the batch where that costs the match little (capped and allowMore say more). Test any recipe before using it.',
      inputSchema: z.object({
        target: z
          .object({
            kind: z
              .enum(['unity', 'analysis'])
              .describe('"unity": moles per mole of fluxes; "analysis": percent by weight of the fired glaze.'),
            oxides: z
              .record(z.string().min(1).max(10), z.number().min(0).max(1000))
              .describe('Each oxide by its formula, such as { "K2O": 0.3, "CaO": 0.7, "Al2O3": 0.4, "SiO2": 3.2 }.')
          })
          .describe('The unity formula or oxide analysis to aim for.'),
        materials: z
          .array(z.string().min(1).max(200))
          .max(MOST_MATERIALS)
          .optional()
          .describe(
            `The library names of the materials to make it from, at most ${MOST_MATERIALS} with any on hand. Use search_materials to find the names.`
          ),
        onHand: z
          .boolean()
          .optional()
          .describe(
            'Make it from the materials on the person’s shelf, as well as any named: needs a token or connected app that may read it.'
          ),
        mustUse: z
          .array(z.string().min(1).max(200))
          .max(20)
          .optional()
          .describe('Materials given that must be in the recipe.'),
        allowMore: allowMoreArg,
        firing: firingArg,
        language: languageArg
      }),
      annotations: READ_ONLY
    },
    async ({ target, materials, onHand, mustUse, allowMore, firing, language }) => {
      const lang = languageOf(language);
      return guarded(async () => {
        const unknown = (materials ?? []).filter((name) => !findMaterial(name));
        if (unknown.length)
          throw new ToolProblem(`Not in the library: ${unknown.join(', ')}. Use search_materials to find the names.`);
        const offered: MaterialRecord[] = (materials ?? []).map((name) => findMaterial(name)!);
        if (onHand) {
          if (!caller.userId || !allows(caller.scopes ?? [], 'shelf:read'))
            throw new ToolProblem(
              'The materials on hand need a token or connected app that may read the shelf. Name the materials instead.'
            );
          offered.push(...(await shelfMaterials(caller.userId)).materials);
        }
        const unique = offered.filter((m, i) => offered.findIndex((other) => other.name === m.name) === i);
        if (!unique.length)
          throw new ToolProblem(
            onHand ? 'There are no materials on hand. Name the materials instead.' : 'Name the materials to use.'
          );
        if (unique.length > MOST_MATERIALS)
          throw new ToolProblem(
            `Too many materials to fit at once: ${unique.length}, with those on hand, and solve_target takes at most ${MOST_MATERIALS}. Narrow the list: name the materials to use, without onHand.`
          );
        const must = new Set((mustUse ?? []).map((name) => findMaterial(name)?.name ?? name));
        const missingMust = [...must].filter((name) => !unique.some((m) => m.name === name));
        if (missingMust.length) throw new ToolProblem(`mustUse names materials not given: ${missingMust.join(', ')}.`);
        const uncapped = allowedMore(allowMore);
        const at = firingOf(firing);
        const solved = fitFor(caller, (meter) =>
          recipe.solveTarget(
            { kind: target.kind, oxides: target.oxides },
            unique.map((material) => ({ material, must: must.has(material.name) })),
            { uncapped, celsius: at.celsius, band: at.band, meter }
          )
        );
        return ok(solvedOut(solved, lang, at.band === 'top'));
      }, lang);
    }
  );

  server.registerTool(
    'search_clays',
    {
      title: 'Search standard clay bodies',
      description:
        'Searches Glazecalc’s standard catalog of commercial and reference clay bodies (from manufacturer technical data sheets) by name, brand, code, body class, firing band, or region.',
      inputSchema: z.object({
        query: z.string().max(100).optional().describe('Words to match in clay name, brand, aliases, color, or grog.'),
        bodyClass: z
          .enum(body.BODY_CLASSES.map((c) => c.value) as [BodyClass, ...BodyClass[]])
          .optional()
          .describe('Filter by body class (e.g. stoneware, porcelain, terra cotta).'),
        region: z
          .string()
          .max(16)
          .optional()
          .describe(
            'Where the clay is sold: a country code (ISO 3166-1, such as US, CA, GB, DE, FR, JP, AU, KR, BR, TR), or EU. A country in the EU also finds clays sold across the EU.'
          ),
        limit: z.number().int().min(1).max(50).optional().describe('How many matches to return (default 20).')
      }),
      annotations: READ_ONLY
    },
    async ({ query, bodyClass, region, limit }) =>
      guarded(async () => {
        const words = query ? nameKey(query).split(' ').filter(Boolean) : [];
        const matches = standardClays().filter((c: StandardClayRecord) => {
          if (bodyClass && c.bodyClass !== bodyClass) return false;
          if (region?.trim() && !body.claySoldIn(c, region)) return false;
          if (!words.length) return true;
          const hay = nameKey(
            [c.name, c.slug, c.manufacturer, ...(c.aliases ?? []), c.color, c.grog, ...(c.region ?? [])]
              .filter(Boolean)
              .join(' ')
          );
          return words.every((w) => hay.includes(w));
        });
        const cap = limit ?? 20;
        return ok({
          total: matches.length,
          clays: matches.slice(0, cap).map((c) => ({
            name: c.name,
            slug: c.slug,
            lang: c.lang ?? 'en',
            ...(c.manufacturer && { manufacturer: c.manufacturer }),
            ...(c.bodyClass && { bodyClass: c.bodyClass }),
            ...(c.region?.length && { regions: c.region }),
            ...(c.firedAt && { firedAt: c.firedAt }),
            ...(c.sheet && { sheet: c.sheet })
          }))
        });
      })
  );

  server.registerTool(
    'get_clay',
    {
      title: 'Get a standard clay body',
      description:
        'Returns full published technical data for a standard commercial or reference clay body by slug, name, or alias, including multi-cone shrinkage/absorption readings, WAK, oxide analysis if published, and TDS citation.',
      inputSchema: z.object({
        clay: z.string().min(1).max(120).describe('Slug, name, or alias from search_clays.')
      }),
      annotations: READ_ONLY
    },
    async ({ clay }) =>
      guarded(async () => {
        const found = findClay(clay);
        if (!found) {
          throw new ToolProblem(`No standard clay matching "${clay}". Use search_clays to find one.`);
        }
        return ok({
          ...found,
          disclaimer:
            'Published manufacturer values are typical test figures and vary from batch to batch. Confirm shrinkage and water absorption with your own studio test bars.'
        });
      })
  );

  server.registerTool(
    'analyze_body',
    {
      title: 'Analyze a clay body or slip recipe',
      description:
        'Calculates fired oxide percentages, alumina-unity formula, SiO2:Al2O3 ratio, LOI, plastic vs. non-plastic vs. silica makeup, and body-formulation checks for a clay body or slip recipe.',
      inputSchema: z.object({
        lines: linesArg,
        bodyClass: z.enum(body.BODY_CLASSES.map((c) => c.value) as [BodyClass, ...BodyClass[]]).optional(),
        forming: z.enum(body.FORMING_METHODS.map((f) => f.value) as [FormingMethod, ...FormingMethod[]]).optional(),
        isCastingSlip: z.boolean().optional(),
        dryingShrinkage: z.number().min(0).max(30).optional(),
        language: languageArg
      }),
      annotations: READ_ONLY
    },
    async ({ lines, bodyClass, forming, isCastingSlip, dryingShrinkage, language }) => {
      const lang = languageOf(language);
      return guarded(async () => {
        const resolved = resolveLines(lines);
        const calc = body.calculateBody(resolved.map((line) => ({ material: line, amount: Number(line.amount) || 0 })));
        const makeup = body.bodyMakeup(
          resolved.map((line) => ({ material: line as unknown as Record<string, unknown>, amount: line.amount }))
        );
        const checks = body.bodyChecks({
          bodyClass,
          forming,
          isCastingSlip,
          expansion: calc.expansion,
          makeup,
          dryingShrinkage: dryingShrinkage ?? null
        });
        return ok({
          firedAnalysis: roundAll(calc.analysis, 2),
          silicaToAlumina: calc.siAlRatio === null ? null : rounded(calc.siAlRatio, 2),
          loi: rounded(calc.loi, 2),
          ironTitania: rounded(calc.ironTitania, 2),
          expansion: calc.expansion === null ? null : rounded(calc.expansion, 2),
          makeup,
          checks: checks.map((c) => ({ code: c.code, text: chemistryText(c, lang) })),
          warnings: calc.warningCodes.map((w) => ({ code: w.code, text: chemistryText(w, lang) }))
        });
      }, lang);
    }
  );

  server.registerTool(
    'compare_materials',
    {
      title: 'Compare raw ceramic materials side by side',
      description:
        'Compares 2 to 4 standard raw ceramic materials side by side across published physical data sheet fields (shrinkage, absorption, water of plasticity, particle size) and oxide analysis.',
      inputSchema: z.object({
        materials: z.array(z.string().min(1).max(120)).min(2).max(4).describe('2 to 4 material names or aliases.')
      }),
      annotations: READ_ONLY
    },
    async ({ materials }) =>
      guarded(async () => {
        const found: LibraryRecord[] = [];
        const missing: string[] = [];
        for (const name of materials) {
          const hit = findMaterial(name);
          if (hit) found.push(hit);
          else missing.push(name);
        }
        if (missing.length) {
          throw new ToolProblem(`Not in the standard material library: ${missing.join(', ')}.`);
        }
        const sheetRecords = found.map((m) => ({ sheet: m.sheet as DataSheet | undefined }));
        return ok({
          materials: found.map((m) => ({
            name: m.name,
            ...(m.traits?.materialClass && { materialClass: m.traits.materialClass })
          })),
          cones: body.sheetCones(sheetRecords),
          sheetComparison: body.compareSheets(sheetRecords),
          oxideComparison: body.compareAnalyses(found)
        });
      })
  );

  server.registerTool(
    'calculate_test_bar',
    {
      title: 'Calculate SHAB test bar, sizing, and casting slip SG',
      description:
        'Computes drying/firing/total shrinkage, water absorption, apparent porosity, bulk density, and warpage from SHAB/ASTM C373 test bar measurements, plus optional wet/fired throwing & lid sizes and casting slip water/SG.',
      inputSchema: z.object({
        mark: z.number().positive().optional().describe('Stamped wet mark length (mm).'),
        dry: z.number().positive().optional().describe('Dry mark length (mm).'),
        fired: z.number().positive().optional().describe('Fired mark length (mm).'),
        firedWeight: z.number().positive().optional().describe('Fired dry weight (g).'),
        soakedWeight: z.number().positive().optional().describe('Boiled/soaked weight (g).'),
        suspendedWeight: z.number().nonnegative().optional().describe('Weight suspended in water (g).'),
        span: z.number().positive().optional(),
        bow: z.number().optional(),
        sag: z.number().optional(),
        targetFiredSize: z.number().positive().optional().describe('Desired fired dimension to convert to wet size.'),
        lidClearance: z.number().nonnegative().optional().describe('Optional lid fired clearance gap.'),
        targetSlipSg: z.number().min(1.05).max(2.1).optional().describe('Target casting slip specific gravity.'),
        solidsSg: z.number().min(2.0).max(3.5).optional().describe('Dry clay solids SG (default 2.6).')
      }),
      annotations: READ_ONLY
    },
    async ({
      mark,
      dry,
      fired,
      firedWeight,
      soakedWeight,
      suspendedWeight,
      span,
      bow,
      sag,
      targetFiredSize,
      lidClearance,
      targetSlipSg,
      solidsSg
    }) =>
      guarded(async () => {
        const bar = body.barResults({
          mark,
          dry,
          fired,
          firedWeight,
          soakedWeight,
          suspendedWeight,
          span,
          bow,
          sag
        });
        const shrink = bar.totalShrinkage;
        const sizing =
          targetFiredSize !== undefined && shrink !== undefined
            ? {
                wetSize: body.wetFromFired(targetFiredSize, shrink),
                ...(lidClearance !== undefined && {
                  lid: body.lidWetSizes({
                    targetFired: targetFiredSize,
                    clearance: lidClearance,
                    totalShrinkagePct: shrink
                  })
                })
              }
            : undefined;
        const slip =
          targetSlipSg !== undefined
            ? {
                waterPer100gDry: body.waterPer100(targetSlipSg, solidsSg ?? 2.6)
              }
            : undefined;
        return ok({
          bar,
          ...(sizing && { sizing }),
          ...(slip && { slip })
        });
      })
  );
};

/** How near a solved recipe comes to its target, as solve_target says it. */
const solvedClosenessOut = (report: Report) => {
  const found = report.closeness!;
  const named = (verdict: string) => found.oxides.filter((o) => o.verdict === verdict).map((o) => o.oxide);
  const [off, far] = [named('off'), named('far')];
  const said = [
    found.verdict === 'close'
      ? `Close: every oxide of the recipe's unity formula is within ${NEAR} of the target's.`
      : found.verdict === 'fair'
        ? `Fair: near the target, but ${listed(off)} ${isAre(off)} off by more than ${NEAR}, though by less than three times that.`
        : `Poor: ${listed(far)} ${isAre(far)} off by more than three times ${NEAR}, so expect a different glaze.` +
          (off.length ? ` ${listed(off)} ${isAre(off)} off by less.` : ''),
    report.unreachable.length ? `Nothing given supplies ${listed(report.unreachable)}.` : '',
    report.miss - report.best < COULD_BE_NEARER
      ? 'These materials cannot come much nearer.'
      : 'These materials could come nearer: see couldHelp and capped.',
    ...notHeld(report),
    report.cutShort ? CUT_SHORT : ''
  ];
  return {
    verdict: found.verdict,
    summary: said.filter(Boolean).join(' '),
    oxides: found.oxides.map((o) => ({
      oxide: o.oxide,
      target: rounded(o.was),
      recipe: rounded(o.now),
      difference: rounded(o.difference),
      ...(o.was > 0 && { percent: Math.round((100 * o.difference) / o.was) }),
      verdict: o.verdict
    }))
  };
};

/** A solved recipe, as solve_target answers it. */
const solvedOut = (solved: ReturnType<typeof recipe.solveTarget>, language: string, top: boolean) => {
  const { uses, couldHelp, capped, unreachable, miss, best, cutShort } = reportOut(solved.report, language);
  return {
    recipe: solved.materials.map((material) => ({ material: material.name, percent: Number(material.amount) })),
    unityFormula: roundAll(solved.unity),
    target: roundAll(solved.target),
    ...(Math.abs(solved.fluxes - 1) > 0.005 && {
      scaled: `The target's fluxes added up to ${rounded(solved.fluxes)}; it was scaled to 1.`
    }),
    closeness: solvedClosenessOut(solved.report),
    uses,
    couldHelp,
    capped,
    unreachable,
    miss,
    best,
    ...(cutShort && { cutShort }),
    cautions: solved.cautions.map((caution) => cautionOut(caution, language)),
    ...(top && { limitsNote: TOP_NOTE }),
    note: 'A calculation from the fired oxides, not a test: mix a small batch and test-fire it first.'
  };
};

/** A match from the shelf, as the tools answer it. */
export const matchOut = (match: ReturnType<typeof recipe.matchFromShelf>, language: string) => ({
  recipe: recipeOut(match.materials),
  changes: match.changes.map((change) => recipeText(change, language)),
  report: reportOut(match.report, language),
  cautions: match.cautions.map((caution) => cautionOut(caution, language))
});
