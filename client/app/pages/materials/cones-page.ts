import { Location } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { ORTON, SK } from '../../../../lib/cones';
import { Band, coneBand, coneLabel } from '../../../../lib/cones/firing';
import { FIRING, FiringBand, HESSELBERTH_ROY_LIMITS, UnityRange } from '../../../../lib/recipe/limits';
import { celsius as toCelsius, fahrenheit } from '../../../../lib/recipe/temperature';
import { AuthService } from '../../core/auth.service';
import { LocaleService } from '../../core/locale.service';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { RichText } from '../../i18n/rich-text';
import { Breadcrumb } from '../../shared/breadcrumb';
import { upTo } from '../../shared/format';
import { folded } from '../../shared/library-info';
import { PageHeader } from '../../shared/page-header';
import {
  AUTHOR,
  type Crumb,
  StructuredData,
  pageAddress,
  referencePage,
  withoutBrand
} from '../../shared/structured-data';
import { REFERENCE_LANGUAGE_LIST, referenceText } from './reference-text';
import { SectionLinks } from '../guides/guide-contents';

export type ConeUnitMode = 'both' | 'F' | 'C';
export type ConeRowScope = 'all' | 'common';
type CellTagKind = 'large' | 'pce' | 'pceEmpirical' | 'empirical' | null;

/** A cone's temperature in °C and °F, whole degrees: 1305 and 2381. */
const bothScales = (celsius: number): { c: string; f: string } => ({
  c: upTo(celsius, 0),
  f: upTo(Math.round(fahrenheit(celsius)), 0)
});

/** Formats "1222 °C / 2232 °F" or "2232 °F / 1222 °C" according to the reader's preferred temperature unit. */
const scalePair = (celsius: number, fahrenheitFirst: boolean): string => {
  const { c, f } = bothScales(celsius);
  return fahrenheitFirst ? `${f} °F / ${c} °C` : `${c} °C / ${f} °F`;
};

/** Formats a temperature cell in dual °C/°F mode or a single selected scale, optionally prefixed with ≈ for empirical approximations. */
const formatTemperature = (
  celsius: number | undefined,
  mode: ConeUnitMode,
  fahrenheitFirst: boolean,
  approximate = false
): string => {
  if (celsius === undefined) return '–';
  const prefix = approximate ? '≈ ' : '';
  if (mode === 'F') return `${prefix}${bothScales(celsius).f} °F`;
  if (mode === 'C') return `${prefix}${bothScales(celsius).c} °C`;
  return `${prefix}${scalePair(celsius, fahrenheitFirst)}`;
};

const coneSlug = (cone: string): string => cone.replace(/\./g, '-');

const OXIDE_LABELS: Record<string, string> = {
  SiO2: 'SiO₂',
  Al2O3: 'Al₂O₃',
  B2O3: 'B₂O₃',
  CaO: 'CaO',
  'K2O+Na2O': 'K₂O+Na₂O'
};

/** Formats published Hesselberth & Roy ranges (e.g. "SiO₂ 2.5–4, Al₂O₃ 0.25–0.4...") using locale decimal formatting. */
const formatLimitSummary = (unity: Readonly<Record<string, UnityRange>> | undefined, oxides: string[]): string => {
  if (!unity) return '';
  return oxides
    .filter((oxide) => unity[oxide])
    .map((oxide) => {
      const range = unity[oxide]!;
      const label = OXIDE_LABELS[oxide] ?? oxide;
      const min = range.min !== undefined ? upTo(range.min, 2) : '0';
      const max = range.max !== undefined ? upTo(range.max, 2) : '';
      return `${label} ${min}–${max}`;
    })
    .join(', ');
};

const BAND_LABELS: Record<Band, string> = {
  low: marker('reference.cones.bandLowLabel'),
  mid: marker('reference.cones.bandMidLabel'),
  high: marker('reference.cones.bandHighLabel'),
  top: marker('reference.cones.bandTopLabel')
};

const CELL_TAG_KEYS: Record<Exclude<CellTagKind, null>, string> = {
  large: marker('reference.cones.cone15LargeTag'),
  pce: marker('reference.cones.pceTag'),
  pceEmpirical: marker('reference.cones.pceEmpiricalTag'),
  empirical: marker('reference.cones.empiricalTag')
};

/** Studio cones highlighted in the 1-tap Common filter and quick-jump chips. */
export const COMMON_STUDIO_CONES = ['022', '018', '010', '06', '05', '04', '5', '6', '8', '10'] as const;
const COMMON_CONE_SET = new Set<string>(COMMON_STUDIO_CONES);

const OVERGLAZE_CONES = new Set(['022', '021', '020', '019', '018', '017']);
const LOW_RAKU_CONES = new Set(['016', '015', '014', '013', '012', '011', '010', '09', '08', '07']);
const BISQUE_CONES = new Set(['05.5', '05', '04']);
const TERRACOTTA_CONES = new Set(['03', '02', '01']);
const LOW_MID_CONES = new Set(['1', '2', '3']);
const MID_STONEWARE_CONES = new Set(['4', '5', '5.5']);
const MID_PORCELAIN_CONES = new Set(['6', '7']);
const HIGH_STONEWARE_CONES = new Set(['8', '9', '10', '11']);
const WOOD_HIGH_CONES = new Set(['12', '13', '14', '15']);
const TECHNICAL_CONES = new Set(['16', '17', '18', '19', '20']);

/** Returns the localized typical-use translation key for any cone from 022 to 42. */
const coneUseKey = (cone: string): string => {
  if (OVERGLAZE_CONES.has(cone)) return marker('reference.cones.useOverglaze');
  if (LOW_RAKU_CONES.has(cone)) return marker('reference.cones.useLowRaku');
  if (cone === '06') return marker('reference.cones.common06');
  if (BISQUE_CONES.has(cone)) return marker('reference.cones.common04');
  if (TERRACOTTA_CONES.has(cone)) return marker('reference.cones.useTerracotta');
  if (LOW_MID_CONES.has(cone)) return marker('reference.cones.useLowMid');
  if (MID_STONEWARE_CONES.has(cone)) return marker('reference.cones.common5');
  if (MID_PORCELAIN_CONES.has(cone)) return marker('reference.cones.common6');
  if (HIGH_STONEWARE_CONES.has(cone)) return marker('reference.cones.common10');
  if (WOOD_HIGH_CONES.has(cone)) return marker('reference.cones.useWoodHigh');
  if (TECHNICAL_CONES.has(cone)) return marker('reference.cones.useTechnical');
  return marker('reference.cones.useRefractory');
};

/** Ordered sequence of Orton cones 022..14 (whole) followed by Olsen's 15..42 series for witness-pack neighbors. */
const WITNESS_SEQUENCE = [
  ...ORTON.chart.cones.filter((entry) => entry.cone !== '15').map((entry) => entry.cone),
  ...ORTON.highCones.cones.map((entry) => entry.cone)
];

/** Computes the 3-cone witness pack (guide · target · guard) for any cone in the 022 to 42 chart. */
export function witnessPackFor(cone: string): { guide: string; target: string; guard: string } {
  if (cone === '05.5') return { guide: '06', target: coneLabel(cone), guard: '05' };
  if (cone === '5.5') return { guide: '5', target: coneLabel(cone), guard: '6' };
  const idx = WITNESS_SEQUENCE.indexOf(cone);
  const guide = idx > 0 ? coneLabel(WITNESS_SEQUENCE[idx - 1]!) : '–';
  const guard = idx >= 0 && idx + 1 < WITNESS_SEQUENCE.length ? coneLabel(WITNESS_SEQUENCE[idx + 1]!) : '–';
  return { guide, target: coneLabel(cone), guard };
}

export type LookupResult =
  | {
      kind: 'cone';
      cone: string;
      label: string;
      slug: string;
      band: FiringBand;
      witness: { guide: string; target: string; guard: string };
      isHighEmpirical: boolean;
      approximate?: boolean;
      slow?: number;
      medium?: number;
      fast?: number;
      large60?: number;
      large150?: number;
      pce150?: number;
      chart150?: number;
    }
  | {
      kind: 'sk';
      cone: string;
      label: string;
      slug: string;
      band: FiringBand;
      celsius: number;
    }
  | {
      kind: 'temperature';
      tempC: number;
      matches: Array<{
        cone: string;
        label: string;
        slug: string;
        refC: number;
        approximate: boolean;
        band: FiringBand;
      }>;
    }
  | { kind: 'empty'; query: string };

const RATE_60 = 60;
const LAST_WINDOW_C = 100;
const LAST_WINDOW_F = Math.round((LAST_WINDOW_C * 9) / 5);
const MIN_LOOKUP_C = 550;
const MAX_LOOKUP_C = 2050;

const TEMPERATURE_CANDIDATES: ReadonlyArray<{
  cone: string;
  refC: number;
  approximate: boolean;
}> = [
  ...ORTON.published.cones
    .filter((entry) => !entry.cone.includes('.'))
    .map((entry) => ({
      cone: entry.cone,
      refC: entry.selfSupporting[60]!,
      approximate: false
    })),
  ...ORTON.highCones.cones.map((entry) => ({
    cone: entry.cone,
    refC: entry.large?.[60] ?? entry.pce150,
    approximate: Boolean(entry.approximate)
  }))
];

/**
 * Resolves a lookup/filter query into an Orton cone (022 to 42), SK cone, nearest cones for a temperature, or an empty state.
 * Accepts common studio shorthands and mobile typos (^6, Δ04, C6, o5 -> 05, 5½, 31½, SK 8, 6a, 2,232 F, 1850 C).
 */
export function resolveConeLookup(raw: string, preferFahrenheit: boolean): LookupResult | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const normalized = trimmed.replace(/½/g, '.5').normalize('NFKC').trim();

  // Explicit SK / Seger cone query ("SK 8", "sk 06a", "seger 10") or an 'a'-suffixed SK number ("6a", "04a").
  const skPrefixMatch = /^(?:sk|seger)(?:\s+cone)?\s*[-#]?\s*(0?\d{1,2}a?)$/i.exec(normalized);
  const skSuffixOnly = /^(0?\d{1,2}a)$/i.exec(normalized);
  const skCandidate = (skPrefixMatch?.[1] ?? skSuffixOnly?.[1])?.toLowerCase();
  if (skCandidate) {
    const skEntry = SK.cones.find((entry) => entry.cone.toLowerCase() === skCandidate);
    if (skEntry) {
      return {
        kind: 'sk',
        cone: skEntry.cone,
        label: coneLabel(skEntry.cone),
        slug: coneSlug(skEntry.cone),
        band: coneBand('sk', skEntry.cone) ?? 'mid',
        celsius: skEntry.celsius
      };
    }
  }

  let cleaned = normalized
    .replace(/^(?:orton\s+|pce\s+)?(?:cone\s+|c(?=\d|[oO]\d)|[\^△Δ#]\s*)?/i, '')
    .trim()
    .replace(/^[oO](\d{1,2}(?:\.5)?)$/, '0$1');

  if (/^0?\d+(?:\.5)?$/.test(cleaned)) {
    const published = ORTON.published.cones.find((entry) => entry.cone === cleaned);
    const high = ORTON.highCones.cones.find((entry) => entry.cone === cleaned);
    const chart = ORTON.chart.cones.find((entry) => entry.cone === cleaned);
    if (published) {
      const band = coneBand('orton', cleaned) ?? 'mid';
      return {
        kind: 'cone',
        cone: cleaned,
        label: coneLabel(cleaned),
        slug: coneSlug(cleaned),
        band,
        witness: witnessPackFor(cleaned),
        isHighEmpirical: false,
        slow: published.selfSupporting[15],
        medium: published.selfSupporting[60],
        fast: published.selfSupporting[150],
        chart150: chart?.celsius
      };
    }
    if (high) {
      const band = coneBand('orton', cleaned) ?? 'top';
      return {
        kind: 'cone',
        cone: cleaned,
        label: coneLabel(cleaned),
        slug: coneSlug(cleaned),
        band,
        witness: witnessPackFor(cleaned),
        isHighEmpirical: true,
        approximate: Boolean(high.approximate),
        large60: high.large?.[60],
        large150: high.large?.[150],
        pce150: high.pce150,
        chart150: chart?.celsius
      };
    }
  }

  // Allow thousands grouping ("2,232 F" / "3,200 F" / "1,222 C") as well as decimal comma/point ("1222,5 C").
  cleaned = cleaned.replace(/^(\d),(\d{3})(?!\d)/, '$1$2');
  const tempMatch = /^(-?\d+(?:[.,]\d+)?)\s*(?:°\s*)?([cf])?$/i.exec(cleaned);
  if (tempMatch) {
    const parsed = Number(tempMatch[1]!.replace(',', '.'));
    const unit = tempMatch[2]?.toUpperCase();
    const isF = unit === 'F' || (!unit && (preferFahrenheit || parsed > MAX_LOOKUP_C));
    const tempC = Math.round(isF ? toCelsius(parsed) : parsed);
    if (Number.isFinite(tempC) && tempC >= MIN_LOOKUP_C && tempC <= MAX_LOOKUP_C) {
      const candidates = TEMPERATURE_CANDIDATES.map((entry) => ({
        cone: entry.cone,
        label: coneLabel(entry.cone),
        slug: coneSlug(entry.cone),
        refC: entry.refC,
        approximate: entry.approximate,
        band: coneBand('orton', entry.cone) ?? 'top',
        diff: Math.abs(entry.refC - tempC)
      }));
      candidates.sort((a, b) => a.diff - b.diff);
      const top = candidates.slice(0, 2);
      const matches = top[1] && top[1].diff <= 15 ? top : top.slice(0, 1);
      return { kind: 'temperature', tempC, matches };
    }
  }

  return { kind: 'empty', query: trimmed };
}

interface MasterConeSourceRow {
  cone: string;
  label: string;
  slug: string;
  group: 'published' | 'high';
  isCommon: boolean;
  isZeroFlip: boolean;
  approximate: boolean;
  slowC?: number;
  mediumC?: number;
  fastC?: number;
  large60C?: number;
  large150C?: number;
  pce150C?: number;
  useKey: string;
}

/** Orton's current 2016 figures (cones 022 to 14, 38 rows) + Olsen/Beerman/empirical high cones (15 to 42, 26 rows). */
const MASTER_ORTON_SOURCE: readonly MasterConeSourceRow[] = [
  ...ORTON.published.cones.map((entry) => ({
    cone: entry.cone,
    label: coneLabel(entry.cone),
    slug: coneSlug(entry.cone),
    group: 'published' as const,
    isCommon: COMMON_CONE_SET.has(entry.cone),
    isZeroFlip: entry.cone === '1',
    approximate: false,
    slowC: entry.selfSupporting[15],
    mediumC: entry.selfSupporting[60],
    fastC: entry.selfSupporting[150],
    large60C: entry.large?.[60],
    large150C: entry.large?.[150],
    pce150C: undefined,
    useKey: coneUseKey(entry.cone)
  })),
  ...ORTON.highCones.cones.map((entry) => ({
    cone: entry.cone,
    label: coneLabel(entry.cone),
    slug: coneSlug(entry.cone),
    group: 'high' as const,
    isCommon: false,
    isZeroFlip: false,
    approximate: Boolean(entry.approximate),
    slowC: undefined,
    mediumC: undefined,
    fastC: undefined,
    large60C: entry.large?.[60],
    large150C: entry.large?.[150],
    pce150C: entry.pce150,
    useKey: coneUseKey(entry.cone)
  }))
];

/**
 * The cone chart: unified Master Orton Cone Table (022 to 42: Orton's current 2016 figures through cone 14, then a visual
 * break followed by NBS and empirical large/PCE figures from Fred Olsen's The Kiln Book for cones 15 to 42) right at the
 * top with an integrated live filter/search toolbar, SK (JIS R 8101) table, visual 3-cone witness pack diagram, and
 * firing-band bridges into the recipe calculator.
 */
@Component({
  selector: 'gc-cones-page',
  imports: [Breadcrumb, PageHeader, RichText, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb class="no-print" [crumbs]="crumbs()" />
    <gc-page-header [title]="t('reference.cones.heading')" [lead]="t('reference.cones.lead')" />
    @if (!translated) {
      <p class="guide-note">{{ t('reference.notTranslated') }}</p>
    }
    <p><gc-rich [text]="t('reference.cones.intro')" [links]="{ firing: '/guides/firing#cones' }" /></p>

    <div class="panel cone-toolbar no-print">
      <div class="cone-toolbar-top">
        <div class="cone-search-field">
          <label for="cone-lookup-input" class="form-label">{{ t('reference.cones.lookupLabel') }}</label>
          <div class="cone-search-box">
            <input
              id="cone-lookup-input"
              type="search"
              class="form-control cone-lookup-input"
              autocomplete="off"
              [value]="lookupQuery()"
              [placeholder]="t('reference.cones.lookupPlaceholder')"
              (input)="setQuery($any($event.target).value)"
            />
            @if (lookupQuery()) {
              <button type="button" class="btn btn-light btn-sm cone-clear-btn" (click)="clearQuery()">
                {{ t('reference.cones.clearFilter') }}
              </button>
            }
          </div>
        </div>

        <div class="cone-toolbar-controls">
          <div class="cone-control-group" role="group" [attr.aria-label]="t('reference.cones.rowsLabel')">
            <span class="cone-control-label">{{ t('reference.cones.rowsLabel') }}:</span>
            <button
              type="button"
              class="cone-pill"
              [attr.aria-pressed]="rowScope() === 'all'"
              (click)="setRowScope('all')"
            >
              {{ t('reference.cones.filterAll') }}
            </button>
            <button
              type="button"
              class="cone-pill"
              [attr.aria-pressed]="rowScope() === 'common'"
              (click)="setRowScope('common')"
            >
              {{ t('reference.cones.filterCommon') }}
            </button>
          </div>

          <div class="cone-control-group" role="group" [attr.aria-label]="t('reference.cones.unitsLabel')">
            <span class="cone-control-label">{{ t('reference.cones.unitsLabel') }}:</span>
            <button
              type="button"
              class="cone-pill"
              [attr.aria-pressed]="unitMode() === 'both'"
              (click)="unitMode.set('both')"
            >
              {{ dualUnitLabel() }}
            </button>
            <button
              type="button"
              class="cone-pill"
              [attr.aria-pressed]="unitMode() === 'F'"
              (click)="unitMode.set('F')"
            >
              {{ t('reference.cones.fahrenheit') }}
            </button>
            <button
              type="button"
              class="cone-pill"
              [attr.aria-pressed]="unitMode() === 'C'"
              (click)="unitMode.set('C')"
            >
              {{ t('reference.cones.celsius') }}
            </button>
          </div>

          <div class="cone-control-group" role="group" [attr.aria-label]="t('reference.cones.columnsLabel')">
            <span class="cone-control-label">{{ t('reference.cones.columnsLabel') }}:</span>
            <button type="button" class="cone-pill" [attr.aria-pressed]="!showLarge()" (click)="showLarge.set(false)">
              {{ t('reference.cones.selfSupportingOnly') }}
            </button>
            <button type="button" class="cone-pill" [attr.aria-pressed]="showLarge()" (click)="showLarge.set(true)">
              {{ t('reference.cones.showLargeCones') }}
            </button>
          </div>

          <button type="button" class="btn btn-light btn-sm cone-print-btn" (click)="printChart()">
            {{ t('reference.cones.print') }}
          </button>
        </div>
      </div>

      <div class="cone-quick-bar" role="group" [attr.aria-label]="t('reference.cones.commonHeading')">
        @for (chip of quickCones; track chip) {
          <button
            type="button"
            class="cone-chip"
            [attr.aria-pressed]="activeConeChip() === chip"
            (click)="toggleConeChip(chip)"
          >
            {{ chip }}
          </button>
        }
        <span class="cone-jump-links">
          <a [href]="links.href('orton')" (click)="links.go($event, 'orton')">{{
            t('reference.cones.ortonHeading')
          }}</a>
          <span aria-hidden="true">·</span>
          <a [href]="links.href('sk')" (click)="links.go($event, 'sk')">{{ t('reference.cones.skHeading') }}</a>
        </span>
      </div>

      @if (lookupView(); as result) {
        <div class="cone-lookup-result" aria-live="polite">
          @if (result.kind === 'cone') {
            <p class="cone-lookup-summary">
              <strong>{{
                t('reference.cones.lookupResultCone', { cone: result.label, band: result.bandName })
              }}</strong>
              {{ result.ratesText }}
            </p>
            <p class="cone-witness-line">{{ result.witnessText }}</p>
            @if (result.largeText) {
              <p class="muted cone-lookup-meta">{{ result.largeText }}</p>
            }
            <p class="cone-lookup-actions">
              <a
                class="btn btn-primary btn-sm"
                [href]="recipeHref(result.band, result.cone)"
                (click)="openInCalculator($event, result.band, result.cone)"
              >
                {{ t('reference.cones.bandAction', { cone: result.label }) }}
              </a>
              <a
                class="btn btn-light btn-sm"
                [href]="links.href(result.jumpId)"
                (click)="links.go($event, result.jumpId)"
              >
                {{ t('reference.cones.lookupJump', { cone: result.label }) }}
              </a>
            </p>
          } @else if (result.kind === 'sk') {
            <p class="cone-lookup-summary">
              <strong>{{
                t('reference.cones.lookupSkResult', {
                  cone: result.label,
                  standard: sk.standard,
                  temp: result.tempText
                })
              }}</strong>
            </p>
            <p class="muted cone-lookup-meta">
              {{ t('reference.cones.skCrossNote', { skExample: 'SK 12', ortonExample: 'Orton 10', rate: 100 }) }}
            </p>
            <p class="cone-lookup-actions">
              <a
                class="btn btn-primary btn-sm"
                [href]="recipeHref(result.band, result.cone)"
                (click)="openInCalculator($event, result.band, result.cone, 'sk')"
              >
                {{ t('reference.cones.bandAction', { cone: 'SK ' + result.label }) }}
              </a>
              <a
                class="btn btn-light btn-sm"
                [href]="links.href(result.jumpId)"
                (click)="links.go($event, result.jumpId)"
              >
                {{ t('reference.cones.lookupJump', { cone: 'SK ' + result.label }) }}
              </a>
            </p>
          } @else if (result.kind === 'temperature') {
            <p class="cone-lookup-summary">
              <strong>{{ t('reference.cones.lookupNearest', { temp: result.queryText }) }}</strong>
            </p>
            <ul class="cone-lookup-list">
              @for (match of result.matches; track match.cone) {
                <li>
                  <a [href]="links.href('cone-' + match.slug)" (click)="links.go($event, 'cone-' + match.slug)">{{
                    t('reference.cones.lookupResultCone', { cone: match.label, band: match.bandName })
                  }}</a>
                  {{ match.tempText }} —
                  <a
                    [href]="recipeHref(match.band, match.cone)"
                    (click)="openInCalculator($event, match.band, match.cone)"
                  >
                    {{ t('reference.cones.bandAction', { cone: match.label }) }}
                  </a>
                </li>
              }
            </ul>
          } @else if (result.kind === 'filtered') {
            <p class="cone-lookup-summary">
              <strong>{{ t('picker.results', { count: result.count }) }}</strong>
            </p>
          } @else {
            <p class="muted cone-lookup-meta">{{ t('reference.cones.lookupEmpty', result.params) }}</p>
          }
        </div>
      }
    </div>

    @for (system of order(); track system) {
      @if (system === 'orton') {
        <section class="panel" aria-labelledby="orton">
          <h2 id="orton" tabindex="-1">{{ t('reference.cones.ortonHeading') }}</h2>
          <p>
            {{
              t('reference.cones.masterIntro', {
                year: published.year,
                windowC: lastWindowC,
                windowF: lastWindowF,
                mediumRate: mediumRateText()
              })
            }}
          </p>
          <div class="guide-table-scroll" tabindex="0" role="region" [attr.aria-label]="masterCaptionText()">
            <table class="guide-table cone-rate-table cone-sticky-table">
              <caption>
                {{
                  masterCaptionText()
                }}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{{ t('reference.cones.cone') }}</th>
                  @for (col of masterColumns(); track col.key) {
                    <th scope="col" class="num" [class.cone-col-benchmark]="col.benchmark">{{ col.heading }}</th>
                  }
                  <th scope="col">{{ t('reference.cones.commonUse') }}</th>
                </tr>
              </thead>
              @if (filteredPublishedRows().length) {
                <tbody>
                  @for (row of filteredPublishedRows(); track row.cone) {
                    <tr
                      [id]="'cone-' + row.slug"
                      tabindex="-1"
                      [class.cone-zero-flip]="row.isZeroFlip"
                      [class.cone-row-match]="row.isExactMatch"
                    >
                      <th scope="row">{{ row.label }}</th>
                      @for (cell of row.cells; track $index) {
                        <td class="num" [class.cone-col-benchmark]="cell.benchmark">
                          {{ cell.text }}
                          @if (cell.tagText) {
                            <span class="cone-cell-tag">{{ cell.tagText }}</span>
                          }
                        </td>
                      }
                      <td class="cone-use-cell">{{ row.useText }}</td>
                    </tr>
                  }
                </tbody>
              }
              @if (filteredHighRows().length) {
                <tbody class="cone-high-tbody">
                  <tr class="cone-high-break">
                    <th scope="rowgroup" [attr.colspan]="masterColSpan()">
                      <div class="cone-high-break-inner">
                        <span class="cone-high-break-title">{{
                          t('reference.cones.highBreakHeading', { fromCone: '15', toCone: '42' })
                        }}</span>
                        <span class="cone-high-break-note">{{
                          t('reference.cones.highBreakNote', { ortonMax: '14', book: highCones.book })
                        }}</span>
                      </div>
                    </th>
                  </tr>
                  @for (row of filteredHighRows(); track row.cone) {
                    <tr
                      [id]="'cone-' + row.slug"
                      tabindex="-1"
                      class="cone-high-row"
                      [class.cone-row-match]="row.isExactMatch"
                    >
                      <th scope="row">{{ row.label }}</th>
                      @for (cell of row.cells; track $index) {
                        <td class="num" [class.cone-col-benchmark]="cell.benchmark">
                          {{ cell.text }}
                          @if (cell.tagText) {
                            <span class="cone-cell-tag">{{ cell.tagText }}</span>
                          }
                        </td>
                      }
                      <td class="cone-use-cell">{{ row.useText }}</td>
                    </tr>
                  }
                </tbody>
              }
            </table>
          </div>
          <p class="muted">
            {{ t('reference.cones.largeDiffers') }}
            <span [attr.lang]="publishedNote.english ? 'en' : null">{{ publishedNote.text }}</span>
          </p>
          <p>
            {{
              t('reference.cones.publishedSource', {
                title: published.title,
                publisher: published.publisher,
                year: published.year
              })
            }}
            <a [href]="published.source" rel="noopener">{{ t('reference.cones.publishedSourceLink') }}</a>
          </p>
          <p>
            {{
              t('reference.cones.highSource', {
                fromCone: '15',
                toCone: '42',
                book: highCones.book,
                author: highCones.author,
                nbs: highCones.primarySource,
                approxFrom: '38',
                approxTo: '42',
                unlistedCone: '21'
              })
            }}
          </p>

          <details class="cone-legacy-details no-print">
            <summary>{{ t('reference.cones.legacyToggle', { rate: fastRateText() }) }}</summary>
            <div
              class="guide-table-scroll"
              tabindex="0"
              role="region"
              [attr.aria-label]="t('reference.cones.ortonCaption', { rate: orton.rate, rateF: ortonRateF })"
            >
              <table class="guide-table cone-sticky-table">
                <caption>
                  {{
                    t('reference.cones.ortonCaption', { rate: orton.rate, rateF: ortonRateF })
                  }}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{{ t('reference.cones.cone') }}</th>
                    @for (scaleHead of singleTableScaleHeadings(); track scaleHead) {
                      <th scope="col" class="num">{{ scaleHead }}</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (row of legacyOrtonRows(); track row.cone) {
                    <tr>
                      <th scope="row">{{ row.cone }}</th>
                      @for (val of row.values; track $index) {
                        <td class="num">{{ val }}</td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <p class="muted" [attr.lang]="ortonNote.english ? 'en' : null">{{ ortonNote.text }}</p>
            <p>
              {{ t('reference.cones.ortonSource', { title: orton.title, reprinted: orton.reprintedBy }) }}
              <a [href]="orton.source" rel="noopener">{{ t('reference.cones.ortonSourceLink') }}</a>
            </p>
          </details>
        </section>
      } @else {
        <section class="panel" aria-labelledby="sk">
          <h2 id="sk" tabindex="-1">{{ t('reference.cones.skHeading') }}</h2>
          <p>{{ t('reference.cones.skIntro', { standard: sk.standard }) }}</p>
          <p>{{ t('reference.cones.skCrossNote', { skExample: 'SK 12', ortonExample: 'Orton 10', rate: 100 }) }}</p>
          <div class="guide-table-scroll" tabindex="0" role="region" [attr.aria-label]="t('reference.cones.skCaption')">
            <table class="guide-table cone-sticky-table">
              <caption>
                {{
                  t('reference.cones.skCaption')
                }}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{{ t('reference.cones.cone') }}</th>
                  @for (scaleHead of singleTableScaleHeadings(); track scaleHead) {
                    <th scope="col" class="num">{{ scaleHead }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (row of filteredSkRows(); track row.cone) {
                  <tr [id]="'sk-' + row.slug" tabindex="-1" [class.cone-row-match]="row.isExactMatch">
                    <th scope="row">{{ row.cone }}</th>
                    @for (val of row.values; track $index) {
                      <td class="num">{{ val }}</td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <p class="muted" [attr.lang]="skNote.english ? 'en' : null">{{ skNote.text }}</p>
          <p>
            {{ t('reference.cones.skSource', { seller: sk.seller }) }}
            <a [href]="sk.source" rel="noopener">{{ t('reference.cones.skSourceLink') }}</a>
          </p>
        </section>
      }
    }

    <section class="panel" aria-labelledby="reading-cones">
      <h2 id="reading-cones">{{ t('reference.cones.readingHeading') }}</h2>
      <div class="cone-reading-grid">
        <figure class="cone-pack-figure">
          <svg
            class="cone-pack-svg"
            viewBox="0 0 420 166"
            role="img"
            aria-labelledby="cone-pack-svg-title"
            focusable="false"
          >
            <title id="cone-pack-svg-title">
              {{ t('reference.cones.diagramTitle', { guide: '5', target: '6', angle: '80–90°', guard: '7' }) }}
            </title>
            <rect x="16" y="150" width="388" height="8" rx="2" class="svg-shelf" />
            <rect x="28" y="132" width="364" height="18" rx="3" class="svg-plaque" />
            <path d="M 56 132 C 63 86, 108 83, 126 131 C 96 89, 73 102, 72 132 Z" class="svg-cone-muted" />
            <path d="M 64 132 C 68 94, 102 86, 126 131" class="svg-cone-ridge" />
            <line x1="170" y1="132" x2="256" y2="132" class="svg-target-line" />
            <path d="M 180 132 C 191 65, 231 70, 242 129 C 217 74, 201 79, 196 132 Z" class="svg-cone-target" />
            <path d="M 188 132 C 196 72, 224 72, 242 129" class="svg-cone-ridge-target" />
            <circle cx="242" cy="129" r="2.5" class="svg-target-dot" />
            <line x1="320" y1="132" x2="320" y2="28" class="svg-plumb-line" />
            <polygon points="312,132 328,132 335,26" class="svg-cone-muted" />
            <line x1="322" y1="132" x2="335" y2="26" class="svg-cone-ridge" />
          </svg>
          <figcaption class="cone-pack-legend" dir="ltr">
            <span class="cone-pack-label">
              <bdi>{{ t('reference.cones.diagramGuide', { cone: '5' }) }}</bdi>
            </span>
            <span class="cone-pack-label cone-pack-label-target">
              <bdi>{{ t('reference.cones.diagramTarget', { cone: '6' }) }}</bdi>
            </span>
            <span class="cone-pack-label">
              <bdi>{{ t('reference.cones.diagramGuard', { cone: '7' }) }}</bdi>
            </span>
          </figcaption>
        </figure>
        <div class="cone-reading-notes">
          <p>{{ t('reference.cones.zeroNote', zeroNoteParams) }}</p>
          <p>
            <gc-rich
              [text]="t('reference.cones.holdNote', holdNoteParams)"
              [links]="{ firing: '/guides/firing#cones' }"
            />
          </p>
          <p>{{ t('reference.cones.coneSizesNote', { angle: '8°' }) }}</p>
        </div>
      </div>
    </section>

    <section class="panel no-print" aria-labelledby="firing-bands">
      <h2 id="firing-bands">{{ t('reference.cones.bandsHeading') }}</h2>
      <p>{{ t('reference.cones.bandsIntro') }}</p>
      <div class="cone-bands">
        @for (card of bandCardsView(); track card.band) {
          <article class="cone-band-card">
            <h3>{{ t(card.titleKey, card.titleParams) }}</h3>
            <p><gc-rich [text]="t(card.summaryKey, card.summaryParams)" [links]="card.links" /></p>
            <p class="small muted">
              @for (example of card.examples; track example.path; let last = $last) {
                <bdi
                  ><a [routerLink]="example.path">{{ example.label }}</a></bdi
                >
                @if (!last) {
                  <span> · </span>
                }
              }
            </p>
            <p class="cone-band-cta">
              <a
                class="btn btn-primary"
                [href]="recipeHref(card.band, card.cone)"
                [attr.aria-busy]="starting() || null"
                (click)="openInCalculator($event, card.band, card.cone)"
              >
                {{ t('reference.cones.bandAction', { cone: card.cone }) }}
              </a>
            </p>
          </article>
        }
      </div>
      <p class="cone-explore">
        <gc-rich
          [text]="t('reference.cones.exploreMore')"
          [links]="{ materials: '/materials', famous: '/famous-glazes', basics: '/guides/glazing-basics' }"
        />
      </p>
    </section>
  </ng-container>`,
  styles: `
    .cone-toolbar {
      padding: 1rem 1.25rem;
    }
    .cone-toolbar-top {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 0.75rem 1.25rem;
    }
    .cone-search-field {
      flex: 1 1 17rem;
      min-width: 0;
    }
    .cone-search-field .form-label {
      margin-bottom: 0.25rem;
      font-size: 0.95rem;
    }
    .cone-search-box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem;
    }
    .cone-lookup-input {
      flex: 1 1 13rem;
      max-width: 24rem;
      min-width: 0;
    }
    .cone-toolbar-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 0.85rem;
      min-width: 0;
    }
    .cone-control-group {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
      min-width: 0;
    }
    .cone-control-label {
      color: var(--gc-muted);
      font-size: 0.875rem;
      font-weight: 600;
      margin-inline-end: 0.15rem;
    }
    .cone-pill,
    .cone-chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 2rem;
      min-width: 2rem;
      padding: 0.2rem 0.6rem;
      border: 1px solid var(--gc-border);
      border-radius: 999px;
      background: var(--gc-surface);
      color: var(--gc-text);
      font-size: 0.875rem;
      line-height: 1.2;
      cursor: pointer;
    }
    .cone-pill:hover,
    .cone-chip:hover {
      background: var(--gc-surface-2);
      border-color: var(--gc-primary);
    }
    .cone-pill[aria-pressed='true'],
    .cone-chip[aria-pressed='true'] {
      background: var(--gc-primary);
      border-color: var(--gc-primary);
      color: var(--gc-on-primary);
      font-weight: 600;
    }
    .cone-quick-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem;
      margin-top: 0.75rem;
      padding-top: 0.65rem;
      border-top: 1px solid var(--gc-border);
    }
    .cone-jump-links {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem;
      margin-inline-start: auto;
      font-size: 0.9rem;
    }
    .cone-lookup-result {
      margin-top: 0.75rem;
      padding: 0.75rem 1rem;
      border-inline-start: 3px solid var(--gc-primary);
      background: var(--gc-surface-2);
      border-radius: 0 8px 8px 0;
    }
    .cone-lookup-summary,
    .cone-lookup-list,
    .cone-witness-line,
    .cone-lookup-meta {
      margin: 0 0 0.45rem;
    }
    .cone-witness-line {
      font-size: 0.95rem;
      font-weight: 600;
    }
    .cone-lookup-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 0;
    }
    .cone-rate-table td.num,
    .cone-rate-table thead th.num {
      white-space: nowrap;
    }
    .cone-use-cell {
      min-width: 11rem;
    }
    .cone-sticky-table th[scope='row'],
    .cone-sticky-table thead th:first-child {
      position: sticky;
      inset-inline-start: 0;
      z-index: 1;
      background: var(--gc-surface);
      padding-inline-start: 0.35rem;
    }
    .cone-sticky-table thead th:first-child {
      background: var(--gc-surface-2);
      z-index: 2;
    }
    .cone-col-benchmark {
      background: var(--gc-surface-2);
      font-weight: 600;
    }
    .cone-zero-flip th,
    .cone-zero-flip td {
      border-top: 2px solid var(--gc-primary);
    }
    .cone-high-break th {
      background: var(--gc-surface-2);
      color: var(--gc-text);
      border-top: 3px solid var(--gc-primary);
      border-bottom: 2px solid var(--gc-border);
      padding: 0.65rem 0.75rem;
      text-align: start;
      font-weight: 400;
    }
    .cone-high-break-inner {
      position: sticky;
      inset-inline-start: 0.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      max-width: min(48rem, calc(100vw - 4.5rem));
    }
    .cone-high-break-title {
      font-weight: 700;
      font-size: 0.95rem;
    }
    .cone-high-break-note {
      font-size: 0.875rem;
      line-height: 1.4;
    }
    .cone-high-row th[scope='row'] {
      border-inline-start: 3px solid var(--gc-accent);
      padding-inline-start: 0.45rem;
    }
    .cone-sticky-table tbody tr:target th,
    .cone-sticky-table tbody tr:target td,
    .cone-sticky-table tbody tr.cone-row-match th,
    .cone-sticky-table tbody tr.cone-row-match td {
      background: var(--gc-success-bg);
      color: var(--gc-text);
    }
    .cone-cell-tag {
      display: inline-block;
      margin-inline-start: 0.25rem;
      font-size: 0.8rem;
      font-weight: 400;
      color: var(--gc-muted);
    }
    .cone-legacy-details {
      margin-top: 1rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--gc-border);
    }
    .cone-legacy-details summary {
      cursor: pointer;
      font-weight: 600;
      padding: 0.25rem 0;
    }
    .cone-reading-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
      gap: 1rem 1.5rem;
      align-items: center;
    }
    .cone-pack-figure {
      margin: 0;
      padding: 0.6rem;
      background: var(--gc-surface-2);
      border: 1px solid var(--gc-border);
      border-radius: 8px;
    }
    .cone-pack-svg {
      display: block;
      width: 100%;
      max-width: 26rem;
      height: auto;
      margin: 0 auto;
    }
    .svg-shelf {
      fill: var(--gc-border);
      stroke: var(--gc-muted);
      stroke-width: 1;
    }
    .svg-plaque {
      fill: var(--gc-surface);
      stroke: var(--gc-muted);
      stroke-width: 1.5;
    }
    .svg-cone-muted {
      fill: var(--gc-muted);
      stroke: var(--gc-text);
      stroke-width: 1.2;
      stroke-linejoin: round;
    }
    .svg-cone-target {
      fill: var(--gc-primary);
      stroke: var(--gc-primary-hover);
      stroke-width: 1.2;
      stroke-linejoin: round;
    }
    .svg-cone-ridge {
      fill: none;
      stroke: var(--gc-surface);
      stroke-width: 1;
      stroke-linecap: round;
      opacity: 0.65;
    }
    .svg-cone-ridge-target {
      fill: none;
      stroke: var(--gc-on-primary);
      stroke-width: 1;
      stroke-linecap: round;
      opacity: 0.7;
    }
    .svg-target-line {
      stroke: var(--gc-primary);
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
    }
    .svg-target-dot {
      fill: var(--gc-primary);
      stroke: var(--gc-surface);
      stroke-width: 1.2;
    }
    .svg-plumb-line {
      stroke: var(--gc-muted);
      stroke-width: 1.2;
      stroke-dasharray: 3 3;
      opacity: 0.8;
    }
    .cone-pack-legend {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.35rem;
      margin-top: 0.55rem;
      text-align: center;
    }
    .cone-pack-label {
      color: var(--gc-text);
      font-size: 0.875rem;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }
    .cone-pack-label-target {
      color: var(--gc-primary);
      font-weight: 700;
    }
    .cone-reading-notes p:last-child {
      margin-bottom: 0;
    }
    .cone-bands {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: 1rem;
      margin: 1rem 0;
    }
    .cone-band-card {
      padding: 1rem;
      border: 1px solid var(--gc-border);
      border-radius: 0.5rem;
    }
    .cone-band-card h3 {
      margin-top: 0;
    }
    .cone-band-cta,
    .cone-explore {
      margin-bottom: 0;
    }
    @media (max-width: 399.98px) {
      .cone-toolbar {
        padding: 0.85rem 0.75rem;
      }
      .cone-jump-links {
        margin-inline-start: 0;
      }
    }
    @media print {
      .guide-table-scroll {
        overflow: visible;
      }
      .cone-sticky-table th[scope='row'],
      .cone-sticky-table thead th:first-child,
      .cone-high-break-inner {
        position: static;
        max-width: none;
      }
      .panel {
        box-shadow: none;
        border: 0;
        padding: 0.4rem 0;
      }
    }
  `
})
export class ConesPage {
  private readonly locale = inject(LocaleService);
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly transloco = inject(TranslocoService, { optional: true });
  private readonly auth = inject(AuthService);
  private readonly pending = inject(PendingRecipeService);
  protected readonly links = new SectionLinks();

  protected readonly language = inject(PAGE_LANGUAGE);
  private readonly referenceLanguages = inject(REFERENCE_LANGUAGE_LIST);
  /** Whether the page is in a language the reference pages are translated into (English is). */
  protected readonly translated = this.referenceLanguages.includes(this.language);
  protected readonly orton = ORTON.chart;
  protected readonly published = ORTON.published;
  protected readonly highCones = ORTON.highCones;
  protected readonly sk = SK;
  protected readonly lastWindowC = LAST_WINDOW_C;
  protected readonly lastWindowF = LAST_WINDOW_F;
  protected readonly quickCones = COMMON_STUDIO_CONES;

  /** The charts' notes, which carry the advice to set a witness cone, in the page's language (cones/). */
  private readonly noteOf = (text: string) => referenceText(text, 'cones', this.language, this.referenceLanguages);
  protected readonly ortonNote = this.noteOf(ORTON.chart.note);
  protected readonly publishedNote = this.noteOf(ORTON.published.note);
  protected readonly skNote = this.noteOf(SK.note);
  /** The heating rate in °F an hour: a difference, not a temperature. */
  protected readonly ortonRateF = Math.round((ORTON.chart.rate * 9) / 5);

  protected readonly lookupQuery = signal('');
  protected readonly rowScope = signal<ConeRowScope>('all');
  protected readonly unitMode = signal<ConeUnitMode>('both');
  protected readonly showLarge = signal(false);
  protected readonly starting = signal(false);

  protected readonly zeroNoteParams = (() => {
    const c06 = ORTON.chart.cones.find((c) => c.cone === '06')!.celsius;
    const c6 = ORTON.chart.cones.find((c) => c.cone === '6')!.celsius;
    const diffC = c6 - c06;
    return { cool: '06', hot: '6', diffC, diffF: Math.round((diffC * 9) / 5) };
  })();

  protected readonly holdNoteParams = {
    shortMin: 20,
    shortC: 10,
    shortF: Math.round((10 * 9) / 5),
    longHours: '1–2'
  };

  protected readonly bandCards: Array<{
    band: FiringBand;
    cone: string;
    titleKey: string;
    titleParams: Record<string, string | number>;
    summaryKey: string;
    summaryParams: Record<string, string | number>;
    links: Record<string, string>;
    examples: Array<{ label: string; path: string }>;
  }> = [
    {
      band: 'low',
      cone: '06',
      titleKey: marker('reference.cones.bandLowTitle'),
      titleParams: {
        cones: '06–02',
        belowC: FIRING.lowFireBelow,
        belowF: Math.round(fahrenheit(FIRING.lowFireBelow))
      },
      summaryKey: marker('reference.cones.bandLowSummary'),
      summaryParams: {},
      links: { iznik: '/famous-glazes/iznik', ferro3134: '/materials/ferro-frit-3134' },
      examples: [
        { label: 'Jaipur Blue Pottery', path: '/famous-glazes/jaipur-blue-pottery' },
        { label: 'Talavera Poblana', path: '/famous-glazes/talavera-poblana' },
        { label: 'Kashan Turquoise', path: '/famous-glazes/kashan-turquoise' },
        { label: 'Multan Kashi', path: '/famous-glazes/multan-kashi' }
      ]
    },
    {
      band: 'mid',
      cone: '6',
      titleKey: marker('reference.cones.bandMidTitle'),
      titleParams: {
        cones: '4–7',
        minC: FIRING.lowFireBelow,
        maxC: 1250,
        minF: Math.round(fahrenheit(FIRING.lowFireBelow)),
        maxF: Math.round(fahrenheit(1250))
      },
      summaryKey: marker('reference.cones.bandMidSummary'),
      summaryParams: {
        cone: HESSELBERTH_ROY_LIMITS.cones?.['mid'] ?? '6',
        limits: formatLimitSummary(HESSELBERTH_ROY_LIMITS.unity.mid, ['SiO2', 'Al2O3', 'B2O3', 'K2O+Na2O'])
      },
      links: { epk: '/materials/epk-kaolin', making: '/guides/making-a-glaze' },
      examples: [
        { label: 'Porcelanato Matte', path: '/famous-glazes/porcelanato-matte' },
        { label: 'Bangladeshi Porcelain Clear', path: '/famous-glazes/bangladesh-porcelain-clear' },
        { label: 'Ferro Frit 3124', path: '/materials/ferro-frit-3124' }
      ]
    },
    {
      band: 'high',
      cone: '10',
      titleKey: marker('reference.cones.bandHighTitle'),
      titleParams: {
        cones: '8–11',
        minC: 1250,
        maxC: FIRING.topFrom,
        minF: Math.round(fahrenheit(1250)),
        maxF: Math.round(fahrenheit(FIRING.topFrom))
      },
      summaryKey: marker('reference.cones.bandHighSummary'),
      summaryParams: {
        cone: HESSELBERTH_ROY_LIMITS.cones?.['high'] ?? '10',
        limits: formatLimitSummary(HESSELBERTH_ROY_LIMITS.unity.high, ['SiO2', 'Al2O3', 'K2O+Na2O', 'CaO'])
      },
      links: { oribe: '/famous-glazes/oribe', shino: '/famous-glazes/shino', silica: '/materials/silica' },
      examples: [
        { label: 'Longquan Celadon', path: '/famous-glazes/longquan-celadon' },
        { label: 'Seger Porcelain', path: '/famous-glazes/seger-porcelain' },
        { label: 'Albany Slip', path: '/famous-glazes/albany-slip' },
        { label: 'Sawankhalok Celadon', path: '/famous-glazes/sawankhalok-celadon' }
      ]
    }
  ];

  protected readonly bandCardsView = computed(() => {
    const dict = this.language !== 'en' ? (this.transloco?.getTranslation(this.language) ?? {}) : {};
    return this.bandCards.map((card) => ({
      ...card,
      examples: card.examples.map((example) => {
        if (!example.path.startsWith('/famous-glazes/')) return example;
        const slug = example.path.slice('/famous-glazes/'.length);
        const loc = dict['cones.famous.' + slug] as string | undefined;
        return loc ? { ...example, label: loc } : example;
      })
    }));
  });

  /** Fahrenheit first for a reader who uses it. */
  protected readonly fahrenheitFirst = computed(() => this.locale.temperature() === 'F');
  /** The reader's cones first: SK for a reader who fires to them. */
  protected readonly order = computed<Array<'orton' | 'sk'>>(() =>
    this.locale.cones() === 'sk' ? ['sk', 'orton'] : ['orton', 'sk']
  );

  protected readonly dualUnitLabel = computed(() => (this.fahrenheitFirst() ? '°F / °C' : '°C / °F'));

  protected readonly activeUnitCaption = computed(() => {
    const mode = this.unitMode();
    if (mode === 'F') return translate('reference.cones.fahrenheit');
    if (mode === 'C') return translate('reference.cones.celsius');
    return this.dualUnitLabel();
  });

  private formatRateAnHour(perHourC: number): string {
    const mode = this.unitMode();
    const fFirst = this.fahrenheitFirst();
    const fRate = `${upTo(Math.round((perHourC * 9) / 5), 0)} °F`;
    const cRate = `${perHourC} °C`;
    const rate = mode === 'F' ? fRate : mode === 'C' ? cRate : fFirst ? `${fRate} / ${cRate}` : `${cRate} / ${fRate}`;
    return translate('reference.cones.rate', { rate });
  }

  protected readonly mediumRateText = computed(() => this.formatRateAnHour(RATE_60));
  protected readonly fastRateText = computed(() => this.formatRateAnHour(ORTON.chart.rate));

  protected readonly masterCaptionText = computed(() =>
    translate('reference.cones.masterCaption', {
      minCone: '022',
      maxCone: '42',
      unit: this.activeUnitCaption()
    })
  );

  protected readonly masterColumns = computed(() => {
    if (this.showLarge()) {
      return [
        {
          key: 'ss15',
          heading: translate('reference.cones.selfSupporting', { rate: this.formatRateAnHour(15) }),
          benchmark: false
        },
        {
          key: 'ss60',
          heading: translate('reference.cones.selfSupporting', { rate: this.formatRateAnHour(60) }),
          benchmark: true
        },
        {
          key: 'ss150',
          heading: translate('reference.cones.selfSupporting', { rate: this.formatRateAnHour(150) }),
          benchmark: false
        },
        {
          key: 'lg60',
          heading: translate('reference.cones.large', { rate: this.formatRateAnHour(60) }),
          benchmark: false
        },
        {
          key: 'lg150',
          heading: translate('reference.cones.large', { rate: this.formatRateAnHour(150) }),
          benchmark: false
        },
        {
          key: 'pce150',
          heading: translate('reference.cones.pceColumn', { rate: this.formatRateAnHour(150) }),
          benchmark: false
        }
      ];
    }
    return [
      {
        key: 'ss15',
        heading: translate('reference.cones.slowRate', { rate: this.formatRateAnHour(15) }),
        benchmark: false
      },
      {
        key: 'ss60',
        heading: translate('reference.cones.mediumRate', { rate: this.formatRateAnHour(60) }),
        benchmark: true
      },
      {
        key: 'ss150',
        heading: translate('reference.cones.fastRate', { rate: this.formatRateAnHour(150) }),
        benchmark: false
      }
    ];
  });

  protected readonly masterColSpan = computed(() => this.masterColumns().length + 2);

  protected readonly parsedLookup = computed(() => resolveConeLookup(this.lookupQuery(), this.fahrenheitFirst()));

  protected readonly activeConeChip = computed(() => {
    const res = this.parsedLookup();
    return res?.kind === 'cone' && COMMON_CONE_SET.has(res.cone) ? res.cone : null;
  });

  /** All 64 Orton rows (022..14 Orton 2016 + 15..42 Olsen/Beerman/empirical) formatted in the active unit & column mode. */
  protected readonly allMasterRows = computed(() => {
    const mode = this.unitMode();
    const fFirst = this.fahrenheitFirst();
    const includeLarge = this.showLarge();
    const lookup = this.parsedLookup();
    const matchedCones = new Set<string>(
      lookup?.kind === 'cone' ? [lookup.cone] : lookup?.kind === 'temperature' ? lookup.matches.map((m) => m.cone) : []
    );

    const tagOf = (kind: CellTagKind): string => (kind ? translate(CELL_TAG_KEYS[kind]) : '');

    return MASTER_ORTON_SOURCE.map((row) => {
      const useText = translate(row.useKey);
      let cells: Array<{ text: string; benchmark: boolean; tagText: string }>;
      if (includeLarge) {
        cells = [
          { text: formatTemperature(row.slowC, mode, fFirst), benchmark: false, tagText: '' },
          { text: formatTemperature(row.mediumC, mode, fFirst), benchmark: true, tagText: '' },
          { text: formatTemperature(row.fastC, mode, fFirst), benchmark: false, tagText: '' },
          { text: formatTemperature(row.large60C, mode, fFirst), benchmark: false, tagText: '' },
          { text: formatTemperature(row.large150C, mode, fFirst), benchmark: false, tagText: '' },
          {
            text: formatTemperature(row.pce150C, mode, fFirst, row.approximate),
            benchmark: false,
            tagText: row.pce150C !== undefined && row.approximate ? tagOf('empirical') : ''
          }
        ];
      } else if (row.group === 'published') {
        cells = [
          { text: formatTemperature(row.slowC, mode, fFirst), benchmark: false, tagText: '' },
          { text: formatTemperature(row.mediumC, mode, fFirst), benchmark: true, tagText: '' },
          { text: formatTemperature(row.fastC, mode, fFirst), benchmark: false, tagText: '' }
        ];
      } else {
        const hasLarge60 = row.large60C !== undefined;
        const hasLarge150 = row.large150C !== undefined;
        const fastValue = hasLarge150 ? row.large150C : row.pce150C;
        const fastTag: CellTagKind = hasLarge150 ? 'large' : row.approximate ? 'pceEmpirical' : 'pce';
        cells = [
          { text: '–', benchmark: false, tagText: '' },
          {
            text: formatTemperature(row.large60C, mode, fFirst),
            benchmark: true,
            tagText: hasLarge60 ? tagOf('large') : ''
          },
          {
            text: formatTemperature(fastValue, mode, fFirst, !hasLarge150 && row.approximate),
            benchmark: false,
            tagText: fastValue !== undefined ? tagOf(fastTag) : ''
          }
        ];
      }
      const haystack = folded(
        [
          row.cone,
          row.label,
          useText,
          row.group === 'high' ? 'pce empirical nbs olsen' : '',
          ...cells.map((c) => `${c.text} ${c.tagText}`)
        ].join(' ')
      );
      return {
        ...row,
        useText,
        cells,
        haystack,
        isExactMatch: matchedCones.has(row.cone)
      };
    });
  });

  /** Filtered Master Orton rows reacting live to rowScope ('all' | 'common') and lookupQuery(). */
  protected readonly filteredMasterRows = computed(() => {
    const rows = this.allMasterRows();
    const raw = this.lookupQuery().trim();
    if (!raw) {
      return this.rowScope() === 'common' ? rows.filter((row) => row.isCommon) : rows;
    }
    const lookup = this.parsedLookup();
    if (lookup?.kind === 'cone') {
      // Keep the target cone and its leading-zero counterpart (e.g. 06 vs 6) visible when typed.
      const counterpart = lookup.cone.startsWith('0') ? lookup.cone.slice(1) : '0' + lookup.cone;
      const witnessSet = new Set([lookup.cone, counterpart]);
      return rows.filter((row) => witnessSet.has(row.cone));
    }
    if (lookup?.kind === 'temperature') {
      const matched = new Set(lookup.matches.map((m) => m.cone));
      return rows.filter((row) => {
        if (matched.has(row.cone)) return true;
        const refC = row.mediumC ?? row.large60C ?? row.pce150C;
        return refC !== undefined && Math.abs(refC - lookup.tempC) <= 30;
      });
    }
    if (lookup?.kind === 'sk') {
      return rows;
    }
    const words = folded(raw).split(/\s+/).filter(Boolean);
    return rows.filter((row) => words.every((w) => row.haystack.includes(w)));
  });

  protected readonly filteredPublishedRows = computed(() =>
    this.filteredMasterRows().filter((row) => row.group === 'published')
  );

  protected readonly filteredHighRows = computed(() => this.filteredMasterRows().filter((row) => row.group === 'high'));

  protected readonly singleTableScaleHeadings = computed(() => {
    const mode = this.unitMode();
    if (mode === 'F') return [translate('reference.cones.fahrenheit')];
    if (mode === 'C') return [translate('reference.cones.celsius')];
    return this.fahrenheitFirst()
      ? [translate('reference.cones.fahrenheit'), translate('reference.cones.celsius')]
      : [translate('reference.cones.celsius'), translate('reference.cones.fahrenheit')];
  });

  private formatSingleTableValues(celsius: number): string[] {
    const { c, f } = bothScales(celsius);
    const mode = this.unitMode();
    if (mode === 'F') return [f];
    if (mode === 'C') return [c];
    return this.fahrenheitFirst() ? [f, c] : [c, f];
  }

  protected readonly legacyOrtonRows = computed(() =>
    ORTON.chart.cones.map((cone) => ({
      cone: coneLabel(cone.cone),
      values: this.formatSingleTableValues(cone.celsius)
    }))
  );

  protected readonly filteredSkRows = computed(() => {
    const lookup = this.parsedLookup();
    const raw = this.lookupQuery().trim();
    const all = SK.cones.map((entry) => {
      const values = this.formatSingleTableValues(entry.celsius);
      return {
        rawCone: entry.cone,
        cone: coneLabel(entry.cone),
        slug: coneSlug(entry.cone),
        celsius: entry.celsius,
        values,
        isExactMatch: lookup?.kind === 'sk' && lookup.cone === entry.cone,
        haystack: folded([entry.cone, coneLabel(entry.cone), ...values].join(' '))
      };
    });
    if (!raw) return all;
    if (lookup?.kind === 'sk') return all.filter((row) => row.rawCone === lookup.cone);
    if (lookup?.kind === 'temperature') return all.filter((row) => Math.abs(row.celsius - lookup.tempC) <= 35);
    const words = folded(raw).split(/\s+/).filter(Boolean);
    const matches = all.filter((row) => words.every((w) => row.haystack.includes(w)));
    return matches.length > 0 ? matches : all;
  });

  protected readonly lookupView = computed(() => {
    const mode = this.unitMode();
    const fFirst = this.fahrenheitFirst();
    const res = this.parsedLookup();
    if (!res) return null;
    if (res.kind === 'cone') {
      const ratesText = res.isHighEmpirical
        ? translate('reference.cones.lookupHighRates', {
            medium: formatTemperature(res.large60, mode, fFirst),
            fast: formatTemperature(res.large150, mode, fFirst),
            pce: formatTemperature(res.pce150, mode, fFirst, Boolean(res.approximate))
          })
        : translate('reference.cones.lookupRates', {
            slow: formatTemperature(res.slow, mode, fFirst),
            medium: formatTemperature(res.medium, mode, fFirst),
            fast: formatTemperature(res.fast, mode, fFirst)
          });
      return {
        kind: 'cone' as const,
        cone: res.cone,
        label: res.label,
        slug: res.slug,
        band: res.band,
        bandName: translate(BAND_LABELS[res.band]),
        ratesText,
        witnessText: translate('reference.cones.witnessPack', res.witness),
        largeText:
          !res.isHighEmpirical && res.chart150 !== undefined
            ? translate('reference.cones.lookupLarge', {
                rate: this.fastRateText(),
                temp: formatTemperature(res.chart150, mode, fFirst)
              })
            : '',
        jumpId: `cone-${res.slug}`
      };
    }
    if (res.kind === 'sk') {
      return {
        kind: 'sk' as const,
        cone: res.cone,
        label: res.label,
        slug: res.slug,
        band: res.band,
        tempText: formatTemperature(res.celsius, mode, fFirst),
        jumpId: `sk-${res.slug}`
      };
    }
    if (res.kind === 'temperature') {
      return {
        kind: 'temperature' as const,
        queryText: formatTemperature(res.tempC, mode, fFirst),
        matches: res.matches.map((match) => ({
          ...match,
          bandName: translate(BAND_LABELS[match.band]),
          tempText: formatTemperature(match.refC, mode, fFirst, match.approximate)
        }))
      };
    }
    const matchingRows = this.filteredMasterRows().length;
    if (matchingRows > 0) {
      return { kind: 'filtered' as const, count: matchingRows };
    }
    return {
      kind: 'empty' as const,
      params: {
        query: res.query,
        minCone: '022',
        maxCone: '42',
        minC: MIN_LOOKUP_C,
        maxC: MAX_LOOKUP_C,
        minF: Math.round(fahrenheit(MIN_LOOKUP_C)),
        maxF: Math.round(fahrenheit(MAX_LOOKUP_C))
      }
    };
  });

  protected setQuery(value: string): void {
    this.lookupQuery.set(value);
  }

  protected clearQuery(): void {
    this.lookupQuery.set('');
  }

  protected setRowScope(scope: ConeRowScope): void {
    this.rowScope.set(scope);
    if (this.lookupQuery()) this.lookupQuery.set('');
  }

  protected toggleConeChip(cone: string): void {
    if (this.activeConeChip() === cone) {
      this.lookupQuery.set('');
    } else {
      this.lookupQuery.set(cone);
    }
  }

  protected printChart(): void {
    globalThis.print?.();
  }

  protected recipeHref(band: FiringBand, cone: string): string {
    return this.location.prepareExternalUrl(
      `/recipe?firing=${encodeURIComponent(band)}&cone=${encodeURIComponent(cone)}`
    );
  }

  /**
   * Starts a zero-popup guest trial if needed and opens a new recipe pre-configured for the chosen firing band and cone.
   */
  protected async openInCalculator(
    event: MouseEvent,
    band: FiringBand,
    cone: string,
    scale: 'orton' | 'sk' = 'orton'
  ): Promise<void> {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (this.starting()) return;
    this.starting.set(true);
    try {
      await this.auth.whenChecked();
      if (!this.auth.hasSession()) await this.auth.startTrial();
    } catch {
      // The recipe page's guard sends the visitor to sign in, with the recipe waiting.
    }
    const displayCone = scale === 'sk' ? `SK ${coneLabel(cone)}` : coneLabel(cone);
    this.pending.put({
      title: translate('reference.cones.bandRecipeTitle', { cone: displayCone }),
      materials: [],
      firing: band,
      firedAt: { scale, low: cone }
    });
    try {
      await this.router.navigateByUrl('/recipe');
    } finally {
      this.starting.set(false);
    }
  }

  /** The trail to the page: what the page shows (gc-breadcrumb) and search engines read (shared/structured-data.ts). */
  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('reference.cones.crumb'), path: '/cones' }
  ]);

  /** What search engines read about the page (shared/structured-data.ts). */
  protected readonly structured = computed(() => {
    const name = withoutBrand(translate('titles.cones'));
    const description = translate('meta.cones');
    return referencePage(
      name,
      description,
      '/cones',
      this.crumbs(),
      'WebPage',
      this.translated ? this.language : 'en',
      {
        mainEntity: {
          '@type': 'Dataset',
          name,
          description,
          url: pageAddress(this.translated ? this.language : 'en', '/cones'),
          inLanguage: this.translated ? this.language : 'en',
          isAccessibleForFree: true,
          license: 'https://opensource.org/license/mit',
          creator: AUTHOR,
          variableMeasured: [
            translate('reference.cones.cone'),
            translate('reference.cones.celsius'),
            translate('reference.cones.fahrenheit'),
            '°C/h',
            '°F/h'
          ],
          citation: [
            ORTON.published.source,
            `${ORTON.highCones.author}, ${ORTON.highCones.book} (${ORTON.highCones.primarySource})`,
            ORTON.chart.source,
            SK.standardUrl
          ]
        }
      }
    );
  });
}
