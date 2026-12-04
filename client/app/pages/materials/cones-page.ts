import { Location, NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { ORTON, SK } from '../../../../lib/cones';
import { Band, coneBand, coneChoices, coneLabel } from '../../../../lib/cones/firing';
import { FIRING, FiringBand, HESSELBERTH_ROY_LIMITS, UnityRange } from '../../../../lib/recipe/limits';
import { celsius as toCelsius, fahrenheit, inScale } from '../../../../lib/recipe/temperature';
import { AuthService } from '../../core/auth.service';
import { LocaleService } from '../../core/locale.service';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { RichText } from '../../i18n/rich-text';
import { upTo } from '../../shared/format';
import { Breadcrumb } from '../../shared/breadcrumb';
import { PageHeader } from '../../shared/page-header';
import { AUTHOR, type Crumb, StructuredData, referencePage, withoutBrand } from '../../shared/structured-data';
import { REFERENCE_LANGUAGE_LIST, referenceText } from './reference-text';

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
  low: marker('recipe.limits.bands.low'),
  mid: marker('recipe.limits.bands.mid'),
  high: marker('recipe.limits.bands.high'),
  top: marker('recipe.limits.bands.top')
};

type LookupResult =
  | {
      kind: 'cone';
      cone: string;
      label: string;
      slug: string;
      band: FiringBand;
      slow?: number;
      medium?: number;
      fast?: number;
      chart150?: number;
    }
  | {
      kind: 'temperature';
      tempC: number;
      matches: Array<{ cone: string; label: string; slug: string; mediumC: number; band: FiringBand }>;
    }
  | { kind: 'empty'; query: string };

const HALF_CONES = new Set(['05.5', '5.5']);
const RATE_60 = 60;
const RATE_60_F = Math.round((RATE_60 * 9) / 5);
const MIN_LOOKUP_C = 550;
const MAX_LOOKUP_C = 1450;

/**
 * Resolves a quick-lookup query into an Orton cone, nearest cones for a temperature, or an empty state.
 */
export function resolveConeLookup(raw: string, preferFahrenheit: boolean): LookupResult | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const cleaned = trimmed
    .replace(/^(?:orton\s+)?(?:cone|△|Δ)\s*/i, '')
    .replace(/½/g, '.5')
    .trim();

  if (/^0?\d+(?:\.5)?$/.test(cleaned)) {
    const published = ORTON.published.cones.find((entry) => entry.cone === cleaned);
    const chart = ORTON.chart.cones.find((entry) => entry.cone === cleaned);
    if (published || chart) {
      const band = coneBand('orton', cleaned) ?? 'mid';
      return {
        kind: 'cone',
        cone: cleaned,
        label: coneLabel(cleaned),
        slug: coneSlug(cleaned),
        band,
        slow: published?.selfSupporting[15],
        medium: published?.selfSupporting[60],
        fast: published?.selfSupporting[150] ?? chart?.celsius,
        chart150: chart?.celsius
      };
    }
  }

  const tempMatch = /^(-?\d+(?:[.,]\d+)?)\s*(?:°\s*)?([cf])?$/i.exec(cleaned);
  if (tempMatch) {
    const parsed = Number(tempMatch[1]!.replace(',', '.'));
    const unit = tempMatch[2]?.toUpperCase();
    const isF = unit === 'F' || (!unit && (preferFahrenheit || parsed > 1550));
    const tempC = Math.round(isF ? toCelsius(parsed) : parsed);
    if (Number.isFinite(tempC) && tempC >= MIN_LOOKUP_C && tempC <= MAX_LOOKUP_C) {
      const candidates = ORTON.chart.cones.map((entry) => {
        const pub = ORTON.published.cones.find((p) => p.cone === entry.cone);
        const mediumC = pub?.selfSupporting[60] ?? entry.celsius;
        return {
          cone: entry.cone,
          label: coneLabel(entry.cone),
          slug: coneSlug(entry.cone),
          mediumC,
          band: coneBand('orton', entry.cone) ?? 'mid',
          diff: Math.abs(mediumC - tempC)
        };
      });
      candidates.sort((a, b) => a.diff - b.diff);
      const top = candidates.slice(0, 2);
      const matches = top[1] && top[1].diff <= 15 ? top : top.slice(0, 1);
      return { kind: 'temperature', tempC, matches };
    }
  }

  return { kind: 'empty', query: trimmed };
}

/**
 * The cone chart: Orton's cones and the SK cones with the temperatures Glazecalc's data gives them
 * (lib/cones/index.js), each chart with its heating rate and where it was read. Features a quick lookup
 * by cone or temperature, common-cone rate comparison, firing-band bridges into the calculator, and both charts.
 */
@Component({
  selector: 'gc-cones-page',
  imports: [Breadcrumb, NgTemplateOutlet, PageHeader, RichText, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('reference.cones.heading')" [lead]="t('reference.cones.lead')" />
    @if (!translated) {
      <p class="guide-note">{{ t('reference.notTranslated') }}</p>
    }
    <p><gc-rich [text]="t('reference.cones.intro')" [links]="{ firing: '/guides/firing#cones' }" /></p>

    <section class="panel" aria-labelledby="common-cones">
      <h2 id="common-cones">{{ t('reference.cones.commonHeading') }}</h2>
      <div class="cone-lookup">
        <label for="cone-lookup-input" class="form-label">{{ t('reference.cones.lookupLabel') }}</label>
        <input
          id="cone-lookup-input"
          type="search"
          class="form-control cone-lookup-input"
          [value]="lookupQuery()"
          [placeholder]="t('reference.cones.lookupPlaceholder')"
          (input)="lookupQuery.set($any($event.target).value)"
        />
        @if (lookupView(); as result) {
          <div class="cone-lookup-result" aria-live="polite">
            @if (result.kind === 'cone') {
              <p class="cone-lookup-summary">
                <strong>{{
                  t('reference.cones.lookupResultCone', { cone: result.label, band: result.bandName })
                }}</strong>
                {{ result.ratesText }}
              </p>
              @if (result.largeText) {
                <p class="muted">{{ result.largeText }}</p>
              }
              <p class="cone-lookup-actions">
                <a
                  class="btn btn-primary btn-sm"
                  [href]="recipeHref(result.band, result.cone)"
                  (click)="openInCalculator($event, result.band, result.cone)"
                >
                  {{ t('reference.cones.bandAction', { cone: result.label }) }}
                </a>
                <a class="btn btn-light btn-sm border" [href]="'#cone-' + result.slug">
                  {{ t('reference.cones.lookupJump', { cone: result.label }) }}
                </a>
              </p>
            } @else if (result.kind === 'temperature') {
              <p class="cone-lookup-summary">
                <strong>{{ t('reference.cones.lookupNearest', { temp: result.queryText }) }}</strong>
              </p>
              <ul class="cone-lookup-list">
                @for (match of result.matches; track match.cone) {
                  <li>
                    <a [href]="'#cone-' + match.slug">{{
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
            } @else {
              <p class="muted">{{ t('reference.cones.lookupEmpty', result.params) }}</p>
            }
          </div>
        }
      </div>

      <p>
        {{
          t('reference.cones.commonIntro', {
            mediumRate: mediumRate,
            mediumRateF: mediumRateF,
            rate: orton.rate,
            rateF: ortonRateF
          })
        }}
      </p>
      <div class="guide-table-scroll" tabindex="0" role="region" [attr.aria-label]="t('reference.cones.commonHeading')">
        <table class="guide-table">
          <thead>
            <tr>
              <th scope="col">{{ t('reference.cones.cone') }}</th>
              <th scope="col" class="num">{{ commonMediumHeading() }}</th>
              <th scope="col" class="num">{{ commonFastHeading() }}</th>
              <th scope="col">{{ t('reference.cones.commonUse') }}</th>
            </tr>
          </thead>
          <tbody>
            @for (row of commonRows(); track row.cone) {
              <tr>
                <th scope="row">
                  <a [href]="'#cone-' + row.slug">{{ row.label }}</a>
                </th>
                <td class="num">{{ row.mediumText }}</td>
                <td class="num">{{ row.fastText }}</td>
                <td>{{ t(row.useKey) }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="cone-notes">
        <p>{{ t('reference.cones.zeroNote', zeroNoteParams) }}</p>
        <p>
          <gc-rich
            [text]="t('reference.cones.holdNote', holdNoteParams)"
            [links]="{ firing: '/guides/firing#cones' }"
          />
        </p>
      </div>
    </section>

    <section class="panel" aria-labelledby="firing-bands">
      <h2 id="firing-bands">{{ t('reference.cones.bandsHeading') }}</h2>
      <p>{{ t('reference.cones.bandsIntro') }}</p>
      <div class="cone-bands">
        @for (card of bandCards; track card.band) {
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

    <ng-template #chart let-caption="caption" let-idPrefix="idPrefix" let-rows="rows">
      <div class="guide-table-scroll" tabindex="0" role="region" [attr.aria-label]="caption">
        <table class="guide-table">
          <caption>
            {{
              caption
            }}
          </caption>
          <thead>
            <tr>
              <th scope="col">{{ t('reference.cones.cone') }}</th>
              <th scope="col" class="num">
                {{ fahrenheitFirst() ? t('reference.cones.fahrenheit') : t('reference.cones.celsius') }}
              </th>
              <th scope="col" class="num">
                {{ fahrenheitFirst() ? t('reference.cones.celsius') : t('reference.cones.fahrenheit') }}
              </th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.cone) {
              <tr [attr.id]="idPrefix ? idPrefix + '-' + row.slug : null">
                <th scope="row">{{ row.cone }}</th>
                <td class="num">{{ fahrenheitFirst() ? row.f : row.c }}</td>
                <td class="num">{{ fahrenheitFirst() ? row.c : row.f }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </ng-template>

    @for (system of order(); track system) {
      @if (system === 'orton') {
        <section class="panel" aria-labelledby="orton">
          <h2 id="orton">{{ t('reference.cones.ortonHeading') }}</h2>
          <ng-container
            *ngTemplateOutlet="
              chart;
              context: {
                caption: t('reference.cones.ortonCaption', { rate: orton.rate, rateF: ortonRateF }),
                idPrefix: 'cone',
                rows: ortonRows
              }
            "
          />
          <p class="muted" [attr.lang]="ortonNote.english ? 'en' : null">{{ ortonNote.text }}</p>
          <p>
            {{ t('reference.cones.ortonSource', { title: orton.title, reprinted: orton.reprintedBy }) }}
            <a [href]="orton.source" rel="noopener">{{ t('reference.cones.ortonSourceLink') }}</a>
          </p>
          <p>{{ t('reference.cones.above', { list: ortonAbove }) }}</p>

          <h3>{{ t('reference.cones.publishedHeading') }}</h3>
          <p>{{ t('reference.cones.publishedIntro', { year: published.year }) }}</p>
          <div
            class="guide-table-scroll"
            tabindex="0"
            role="region"
            [attr.aria-label]="t('reference.cones.publishedCaption', { unit: scale() })"
          >
            <table class="guide-table">
              <caption>
                {{
                  t('reference.cones.publishedCaption', { unit: scale() })
                }}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{{ t('reference.cones.cone') }}</th>
                  @for (heading of publishedHeadings(); track $index) {
                    <th scope="col" class="num">{{ heading }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (row of publishedRows(); track row.cone) {
                  <tr [attr.id]="row.halfAnchor">
                    <th scope="row">{{ row.cone }}</th>
                    @for (value of row.values; track $index) {
                      <td class="num">{{ value }}</td>
                    }
                  </tr>
                }
              </tbody>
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
        </section>
      } @else {
        <section class="panel" aria-labelledby="sk">
          <h2 id="sk">{{ t('reference.cones.skHeading') }}</h2>
          <p>{{ t('reference.cones.skIntro', { standard: sk.standard }) }}</p>
          <p>{{ t('reference.cones.skCrossNote', { skExample: 'SK 12', ortonExample: 'Orton 10', rate: 100 }) }}</p>
          <ng-container
            *ngTemplateOutlet="
              chart;
              context: { caption: t('reference.cones.skCaption'), idPrefix: 'sk', rows: skRows }
            "
          />
          <p class="muted" [attr.lang]="skNote.english ? 'en' : null">{{ skNote.text }}</p>
          <p>
            {{ t('reference.cones.skSource', { seller: sk.seller }) }}
            <a [href]="sk.source" rel="noopener">{{ t('reference.cones.skSourceLink') }}</a>
          </p>
        </section>
      }
    }
  </ng-container>`,
  styles: `
    .cone-lookup {
      margin-bottom: 1rem;
    }
    .cone-lookup-input {
      max-width: 24rem;
    }
    .cone-lookup-result {
      margin-top: 0.75rem;
      padding: 0.75rem 1rem;
      border-inline-start: 3px solid var(--accent);
      background: var(--surface-alt, rgba(0, 0, 0, 0.03));
    }
    .cone-lookup-summary,
    .cone-lookup-list {
      margin: 0 0 0.5rem;
    }
    .cone-lookup-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 0;
    }
    .cone-notes {
      margin-top: 1rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border);
    }
    .cone-bands {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
      gap: 1rem;
      margin: 1rem 0;
    }
    .cone-band-card {
      padding: 1rem;
      border: 1px solid var(--border);
      border-radius: 0.5rem;
    }
    .cone-band-card h3 {
      margin-top: 0;
    }
    .cone-band-cta,
    .cone-explore {
      margin-bottom: 0;
    }
  `
})
export class ConesPage {
  private readonly locale = inject(LocaleService);
  private readonly location = inject(Location);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly pending = inject(PendingRecipeService);

  protected readonly language = inject(PAGE_LANGUAGE);
  private readonly referenceLanguages = inject(REFERENCE_LANGUAGE_LIST);
  /** Whether the page is in a language the reference pages are translated into (English is). */
  protected readonly translated = this.referenceLanguages.includes(this.language);
  protected readonly orton = ORTON.chart;
  protected readonly published = ORTON.published;
  protected readonly sk = SK;
  protected readonly mediumRate = RATE_60;
  protected readonly mediumRateF = RATE_60_F;

  /** The charts' notes, which carry the advice to set a witness cone, in the page's language (cones/). */
  private readonly noteOf = (text: string) => referenceText(text, 'cones', this.language, this.referenceLanguages);
  protected readonly ortonNote = this.noteOf(ORTON.chart.note);
  protected readonly publishedNote = this.noteOf(ORTON.published.note);
  protected readonly skNote = this.noteOf(SK.note);
  /** The heating rate in °F an hour: a difference, not a temperature. */
  protected readonly ortonRateF = Math.round((ORTON.chart.rate * 9) / 5);

  protected readonly lookupQuery = signal('');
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

  protected readonly ortonRows = ORTON.chart.cones.map((cone) => ({
    cone: coneLabel(cone.cone),
    slug: coneSlug(cone.cone),
    ...bothScales(cone.celsius)
  }));

  protected readonly skRows = SK.cones.map((cone) => ({
    cone: coneLabel(cone.cone),
    slug: coneSlug(cone.cone),
    ...bothScales(cone.celsius)
  }));

  /** The Orton cones with no temperature: the ones the chart does not reach. */
  protected readonly ortonAbove = coneChoices('orton')
    .find((group) => group.group === 'above')!
    .cones.filter((cone) => !ORTON.chart.cones.some((known) => known.cone === cone))
    .join(', ');

  /** Fahrenheit first for a reader who uses it. */
  protected readonly fahrenheitFirst = computed(() => this.locale.temperature() === 'F');
  /** The reader's cones first: SK for a reader who fires to them. */
  protected readonly order = computed<Array<'orton' | 'sk'>>(() =>
    this.locale.cones() === 'sk' ? ['sk', 'orton'] : ['orton', 'sk']
  );

  protected readonly commonMediumHeading = computed(() => {
    const fFirst = this.fahrenheitFirst();
    return translate('reference.cones.commonMedium', {
      rate: fFirst ? `${RATE_60_F} °F` : `${RATE_60} °C`,
      rateF: fFirst ? `${RATE_60} °C` : `${RATE_60_F} °F`
    });
  });

  protected readonly commonFastHeading = computed(() => {
    const fFirst = this.fahrenheitFirst();
    return translate('reference.cones.commonFast', {
      rate: fFirst ? `${this.ortonRateF} °F` : `${ORTON.chart.rate} °C`,
      rateF: fFirst ? `${ORTON.chart.rate} °C` : `${this.ortonRateF} °F`
    });
  });

  protected readonly commonRows = computed(() => {
    const fFirst = this.fahrenheitFirst();
    return (
      [
        ['06', marker('reference.cones.common06')],
        ['04', marker('reference.cones.common04')],
        ['5', marker('reference.cones.common5')],
        ['6', marker('reference.cones.common6')],
        ['10', marker('reference.cones.common10')]
      ] as const
    ).map(([cone, useKey]) => {
      const mediumC = ORTON.published.cones.find((entry) => entry.cone === cone)!.selfSupporting[60]!;
      const fastC = ORTON.chart.cones.find((entry) => entry.cone === cone)!.celsius;
      return {
        cone,
        label: coneLabel(cone),
        slug: coneSlug(cone),
        mediumText: scalePair(mediumC, fFirst),
        fastText: scalePair(fastC, fFirst),
        useKey
      };
    });
  });

  protected readonly lookupView = computed(() => {
    const fFirst = this.fahrenheitFirst();
    const res = resolveConeLookup(this.lookupQuery(), fFirst);
    if (!res) return null;
    if (res.kind === 'cone') {
      return {
        kind: 'cone' as const,
        cone: res.cone,
        label: res.label,
        slug: res.slug,
        band: res.band,
        bandName: translate(BAND_LABELS[res.band]),
        ratesText: translate('reference.cones.lookupRates', {
          slow: res.slow !== undefined ? scalePair(res.slow, fFirst) : '–',
          medium: res.medium !== undefined ? scalePair(res.medium, fFirst) : '–',
          fast: res.fast !== undefined ? scalePair(res.fast, fFirst) : '–'
        }),
        largeText:
          res.chart150 !== undefined
            ? translate('reference.cones.lookupLarge', {
                rate: fFirst ? `${this.ortonRateF} °F` : `${ORTON.chart.rate} °C`,
                temp: scalePair(res.chart150, fFirst)
              })
            : '',
        jumpHref: `#cone-${res.slug}`
      };
    }
    if (res.kind === 'temperature') {
      return {
        kind: 'temperature' as const,
        queryText: scalePair(res.tempC, fFirst),
        matches: res.matches.map((match) => ({
          ...match,
          bandName: translate(BAND_LABELS[match.band]),
          tempText: scalePair(match.mediumC, fFirst)
        }))
      };
    }
    return {
      kind: 'empty' as const,
      params: {
        query: res.query,
        minCone: '022',
        maxCone: '15',
        minC: MIN_LOOKUP_C,
        maxC: MAX_LOOKUP_C,
        minF: Math.round(fahrenheit(MIN_LOOKUP_C)),
        maxF: Math.round(fahrenheit(MAX_LOOKUP_C))
      }
    };
  });

  /** Orton's published figures in the reader's scale only, with the rates in it as well. */
  protected readonly scale = computed(() => (this.locale.temperature() === 'F' ? 'F' : 'C'));
  /** The columns: self-supporting cones at 15, 60 and 150 °C an hour, large cones at 60 and 150. */
  protected readonly publishedHeadings = computed(() => {
    const rate = (perHour: number) =>
      translate('reference.cones.rate', {
        rate: this.scale() === 'F' ? `${upTo(Math.round((perHour * 9) / 5), 0)} °F` : `${perHour} °C`
      });
    return [
      translate('reference.cones.selfSupporting', { rate: rate(15) }),
      translate('reference.cones.selfSupporting', { rate: rate(60) }),
      translate('reference.cones.selfSupporting', { rate: rate(150) }),
      translate('reference.cones.large', { rate: rate(60) }),
      translate('reference.cones.large', { rate: rate(150) })
    ];
  });
  protected readonly publishedRows = computed(() =>
    ORTON.published.cones.map((cone) => ({
      cone: coneLabel(cone.cone),
      halfAnchor: HALF_CONES.has(cone.cone) ? `cone-${coneSlug(cone.cone)}` : null,
      values: [
        cone.selfSupporting[15],
        cone.selfSupporting[60],
        cone.selfSupporting[150],
        cone.large?.[60],
        cone.large?.[150]
      ].map((celsius) => (celsius === undefined ? '–' : upTo(inScale(celsius, this.scale()), 0)))
    }))
  );

  protected recipeHref(band: FiringBand, cone: string): string {
    return this.location.prepareExternalUrl(
      `/recipe?firing=${encodeURIComponent(band)}&cone=${encodeURIComponent(cone)}`
    );
  }

  /**
   * Starts a zero-popup guest trial if needed and opens a new recipe pre-configured for the chosen firing band and cone.
   */
  protected async openInCalculator(event: MouseEvent, band: FiringBand, cone: string): Promise<void> {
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
    this.pending.put({
      title: translate('reference.cones.bandRecipeTitle', { cone: coneLabel(cone) }),
      materials: [],
      firing: band,
      firedAt: { scale: 'orton', low: cone }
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
          inLanguage: this.translated ? this.language : 'en',
          isAccessibleForFree: true,
          license: 'https://opensource.org/license/mit',
          creator: AUTHOR,
          variableMeasured: [
            translate('reference.cones.cone'),
            translate('reference.cones.celsius'),
            translate('reference.cones.fahrenheit'),
            '°C/h'
          ],
          citation: [ORTON.published.source, ORTON.chart.source, SK.standardUrl]
        }
      }
    );
  });
}
