import { Location } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import {
  BODY_CLASSES,
  FORMING_METHODS,
  SHEET_FIELDS,
  firedFromWet,
  optionLabel,
  wetFromFired
} from '../../../../lib/body';
import { formatFormula } from '../../../../lib/chemistry';
import { ORTON, SK } from '../../../../lib/cones';
import { AuthService } from '../../core/auth.service';
import type { Clay } from '../../core/models';
import { PendingClayService } from '../../core/pending-clay.service';
import { isClayScopeTranslated } from '../../i18n/clay-i18n';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Breadcrumb } from '../../shared/breadcrumb';
import { fixed, listOf } from '../../shared/format';
import { PageHeader } from '../../shared/page-header';
import { StructuredData, type Crumb, conesLabel, referencePage, withoutBrand } from '../../shared/structured-data';
import {
  bodyClassSpecOf,
  clayDescriptionSummary,
  clayFiringLabel,
  clayPath,
  isMissingCone6Absorption,
  sheetTotalShrinkage
} from './standard-clays';

/**
 * Public Standard Clay Page (/clays/:slug): displays verified primary-TDS physical & firing data
 * in the clay's native market language ([attr.lang]="clay.lang", no translate="no" on prose so
 * browser Google Translate works cleanly), Cone 6 & dark-clay cautions, live wet↔fired sizing preview,
 * and a 1-click CTA to track studio tests & glazes on this clay.
 */
@Component({
  selector: 'gc-clay-info-page',
  imports: [Breadcrumb, FormsModule, PageHeader, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="clay().name" [lead]="leadLine()" />

    @if (!translated()) {
      <p class="guide-note">{{ t('clay.notTranslated') }}</p>
    }

    <div class="clay-badges" [attr.lang]="clayLang()">
      @if (clay().manufacturer) {
        <span class="badge-pill">{{ clay().manufacturer }}</span>
      }
      @if (bodyClassLabel()) {
        <span class="badge-pill">{{ bodyClassLabel() }}</span>
      }
      @if (firingLabel()) {
        <span class="badge-pill">{{ firingLabel() }}</span>
      }
      @if (formingLabel()) {
        <span class="badge-pill">{{ formingLabel() }}</span>
      }
      @if (regions()) {
        <span class="badge-pill">{{ regions() }}</span>
      }
    </div>

    @if (missingCone6()) {
      <p class="guide-warning" role="note">
        {{ t('clay.info.missingCone6') }}
        <a routerLink="/vitrification" fragment="boil-check">{{ t('clay.info.boilCheckLink') }}</a>
      </p>
    }

    @if (clay().highIronOrMn) {
      <p class="guide-warning" role="note">
        {{ t('clay.info.highIronWarning') }}
        <a routerLink="/guides/clay-and-glaze-fit">{{ t('clay.info.readFitGuide') }}</a>
      </p>
    }

    <section class="panel" aria-labelledby="clay-summary-heading">
      <h2 id="clay-summary-heading" class="h4">{{ t('clay.info.overviewHeading') }}</h2>
      <dl class="facts">
        @if (clay().manufacturer) {
          <dt>{{ t('clay.fields.manufacturer') }}</dt>
          <dd [attr.lang]="clayLang()">{{ clay().manufacturer }}</dd>
        }
        @if (clay().aliases?.length) {
          <dt>{{ t('clay.fields.aliases') }}</dt>
          <dd [attr.lang]="clayLang()">{{ aliasList() }}</dd>
        }
        @if (bodyClassLabel()) {
          <dt>{{ t('clay.fields.bodyClass') }}</dt>
          <dd>{{ bodyClassLabel() }}</dd>
        }
        @if (firingLabel()) {
          <dt>{{ t('clay.fields.firing') }}</dt>
          <dd>
            <a routerLink="/cones" [fragment]="firingFragment()">{{ firingLabel() }}</a>
          </dd>
        }
        @if (clay().color) {
          <dt>{{ t('clay.fields.color') }}</dt>
          <dd [attr.lang]="clayLang()">{{ clay().color }}</dd>
        }
        @if (clay().grog) {
          <dt>{{ t('clay.fields.grog') }}</dt>
          <dd [attr.lang]="clayLang()">{{ clay().grog }}</dd>
        }
        @if (classSpec(); as spec) {
          @if (spec.absorption) {
            <dt>{{ t('clay.info.classAbsorptionWindow') }}</dt>
            <dd>{{ rangeText(spec.absorption.min, spec.absorption.max, '%') }}</dd>
          }
          @if (spec.shrinkage) {
            <dt>{{ t('clay.info.classShrinkageWindow') }}</dt>
            <dd>{{ rangeText(spec.shrinkage.min, spec.shrinkage.max, '%') }}</dd>
          }
        }
      </dl>

      @for (paragraph of notesList(); track $index) {
        <p class="mb-0" [attr.lang]="clayLang()">{{ paragraph }}</p>
      }
    </section>

    @if (sheetRows().length || firedRows().length) {
      <section class="panel" aria-labelledby="clay-sheet-heading">
        <h2 id="clay-sheet-heading" class="h4">{{ t('clay.info.sheetHeading') }}</h2>
        @if (sheetRows().length) {
          <dl class="facts">
            @for (row of sheetRows(); track row.field) {
              <dt>{{ row.label }}</dt>
              <dd>{{ row.value }}</dd>
            }
          </dl>
        }
        @if (firedRows().length) {
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ t('clay.sheet.cone') }}</th>
                  <th scope="col" class="num">{{ t('clay.sheet.firingShrinkage') }}</th>
                  <th scope="col" class="num">{{ t('clay.sheet.totalShrinkage') }}</th>
                  <th scope="col" class="num">{{ t('clay.sheet.absorption') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (row of firedRows(); track $index) {
                  <tr>
                    <th scope="row">
                      @if (row.fragment) {
                        <a routerLink="/cones" [fragment]="row.fragment">{{ row.label }}</a>
                      } @else {
                        {{ row.label }}
                      }
                    </th>
                    <td class="num">{{ row.firingShrinkage }}</td>
                    <td class="num">{{ row.totalShrinkage }}</td>
                    <td class="num">{{ row.absorption }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </section>
    }

    @if (clay().wak; as wak) {
      <section class="panel" aria-labelledby="clay-wak-heading">
        <h2 id="clay-wak-heading" class="h4">{{ t('clay.info.wakHeading') }}</h2>
        <p>
          <strong>{{ wak.value }} × 10⁻⁶ / °C</strong>
          @if (wak.range) {
            <span class="muted"> ({{ wak.range }})</span>
          }
        </p>
        <p class="small muted mb-0">{{ t('clay.info.wakCaveat') }}</p>
      </section>
    }

    @if (analysisRows().length) {
      <section class="panel" aria-labelledby="clay-analysis-heading">
        <h2 id="clay-analysis-heading" class="h4">{{ t('clay.info.analysisHeading') }}</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">{{ t('clay.info.oxide') }}</th>
                <th scope="col" class="num">{{ t('clay.info.percent') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (row of analysisRows(); track row.oxide) {
                <tr>
                  <th scope="row" translate="no">{{ formatFormula(row.oxide) }}</th>
                  <td class="num">{{ fixed(row.value, 2) }}%</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    }

    @if (totalShrinkage() !== null) {
      <section class="panel" aria-labelledby="clay-sizing-heading">
        <h2 id="clay-sizing-heading" class="h4">{{ t('clay.info.sizingHeading') }}</h2>
        <p class="small muted">
          {{ t('clay.info.sizingLead', { rate: totalShrinkage() }) }}
        </p>
        <div class="sizing-preview-grid">
          <div>
            <label class="form-label" for="clay-info-fired">{{ t('clay.info.targetFiredCm') }}</label>
            <input
              id="clay-info-fired"
              type="number"
              step="0.5"
              min="0"
              class="form-control"
              [ngModel]="targetFiredCm()"
              (ngModelChange)="targetFiredCm.set(+$event)"
            />
            @if (previewWet() !== null) {
              <p class="mb-0">
                {{ t('clay.info.throwWet', { value: fixed(previewWet()!, 2) }) }}
              </p>
            }
          </div>
          <div>
            <label class="form-label" for="clay-info-wet">{{ t('clay.info.measuredWetCm') }}</label>
            <input
              id="clay-info-wet"
              type="number"
              step="0.5"
              min="0"
              class="form-control"
              [ngModel]="measuredWetCm()"
              (ngModelChange)="measuredWetCm.set(+$event)"
            />
            @if (previewFired() !== null) {
              <p class="mb-0">
                {{ t('clay.info.expectedFired', { value: fixed(previewFired()!, 2) }) }}
              </p>
            }
          </div>
        </div>
        <p class="mb-0">
          <a routerLink="/shrinkage">{{ t('clay.info.fullShrinkageCalc') }}</a>
        </p>
      </section>
    }

    <section class="panel" aria-labelledby="clay-track-heading">
      <h2 id="clay-track-heading" class="h4">{{ t('clay.info.trackHeading') }}</h2>
      <p>{{ t('clay.info.trackLead') }}</p>
      <div class="action-row">
        <a
          id="clay-track-cta"
          class="btn btn-primary"
          [href]="clayAddress"
          [attr.aria-busy]="starting() || null"
          (click)="trackClay($event)"
        >
          {{ t('clay.info.trackCta') }}
        </a>
        <a class="btn btn-light border" routerLink="/clays">{{ t('clay.info.allClaysLink') }}</a>
        <a class="btn btn-light border" routerLink="/vitrification">{{ t('clay.nav.vitrification') }}</a>
        <a class="btn btn-light border" routerLink="/cones">{{ conesLabel(t('titles.cones')) }}</a>
      </div>
    </section>

    <section class="panel" aria-labelledby="clay-source-heading">
      <h2 id="clay-source-heading" class="h5">{{ t('clay.info.sourceHeading') }}</h2>
      @if (clay().source; as src) {
        <p class="small">
          @if (src.name) {
            <span [attr.lang]="clayLang()">{{ src.name }}</span>
          }
          @if (src.url) {
            · <a [href]="src.url" rel="noopener noreferrer" target="_blank">{{ src.url }}</a>
          }
          @if (src.date) {
            · {{ t('clay.info.accessed', { date: src.date }) }}
          }
        </p>
      }
      <p class="small muted mb-0">{{ t('clay.info.disclaimer') }}</p>
    </section>
  </ng-container>`,
  styles: `
    .clay-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-bottom: 1rem;
    }
    .badge-pill {
      display: inline-block;
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
      border: 1px solid var(--gc-border);
      background: var(--gc-surface);
      font-size: 0.85rem;
    }
    .sizing-preview-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 1rem;
    }
    .action-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `
})
export class ClayInfoPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly pending = inject(PendingClayService);

  protected readonly language = inject(PAGE_LANGUAGE);
  protected readonly translated = computed(() => isClayScopeTranslated(this.language));
  protected readonly clayAddress = inject(Location).prepareExternalUrl('/clay');
  protected readonly starting = signal(false);

  protected readonly clay = toSignal(this.route.data.pipe(map((d) => d['clay'] as Clay)), {
    initialValue: this.route.snapshot.data['clay'] as Clay
  });

  protected readonly targetFiredCm = signal(10);
  protected readonly measuredWetCm = signal(11.5);

  protected readonly fixed = fixed;
  protected readonly formatFormula = formatFormula;

  protected readonly clayLang = computed(() => this.clay().lang || 'en');
  protected readonly bodyClassLabel = computed(() => {
    const cls = this.clay().bodyClass;
    return cls ? optionLabel(BODY_CLASSES, cls) : '';
  });
  protected readonly formingLabel = computed(() => {
    const f = this.clay().forming;
    return f ? optionLabel(FORMING_METHODS, f) : '';
  });
  protected readonly conesLabel = conesLabel;
  protected readonly firingLabel = computed(() => clayFiringLabel(this.clay()));
  protected readonly firingFragment = computed<string | undefined>(() => {
    const f = this.clay().firedAt;
    const cone = f?.high ?? f?.low;
    if (!f || !cone) return undefined;
    if (
      f.scale === 'orton' &&
      (ORTON.chart.cones.some((c) => c.cone === cone) || ORTON.published.cones.some((c) => c.cone === cone))
    ) {
      return 'cone-' + cone.replace(/\./g, '-');
    }
    if (f.scale === 'sk' && SK.cones.some((c) => c.cone === cone)) {
      return 'sk-' + cone.replace(/\./g, '-');
    }
    return undefined;
  });
  protected readonly regions = computed(() => listOf(this.clay().region ?? [], 'unit'));
  protected readonly aliasList = computed(() => (this.clay().aliases ?? []).join(', '));
  protected readonly notesList = computed(() => {
    const n = this.clay().notes;
    return Array.isArray(n) ? n.filter(Boolean) : n ? [n] : [];
  });
  protected readonly leadLine = computed(() => clayDescriptionSummary(this.clay()));
  protected readonly classSpec = computed(() => bodyClassSpecOf(this.clay().bodyClass));
  protected readonly missingCone6 = computed(() => isMissingCone6Absorption(this.clay()));
  protected readonly totalShrinkage = computed(() => sheetTotalShrinkage(this.clay()));

  protected readonly previewWet = computed(() => {
    const s = this.totalShrinkage();
    return s !== null ? wetFromFired(this.targetFiredCm(), s) : null;
  });
  protected readonly previewFired = computed(() => {
    const s = this.totalShrinkage();
    return s !== null ? firedFromWet(this.measuredWetCm(), s) : null;
  });

  protected readonly sheetRows = computed(() => {
    const sheet = this.clay().sheet;
    if (!sheet) return [];
    const out: Array<{ field: string; label: string; value: string }> = [];
    for (const meta of SHEET_FIELDS) {
      if (meta.field === 'fired') continue;
      const raw = sheet[meta.field];
      if (raw === undefined || raw === null || raw === '') continue;
      const value = meta.unit ? `${raw} ${meta.unit}` : String(raw);
      out.push({ field: String(meta.field), label: meta.label, value });
    }
    return out;
  });

  protected readonly firedRows = computed(() => {
    const fired = this.clay().sheet?.fired ?? [];
    return fired.map((r) => {
      const cone = r.cone ? String(r.cone).trim() : '';
      const hasOrton =
        !!cone &&
        (ORTON.chart.cones.some((c) => c.cone === cone) || ORTON.published.cones.some((c) => c.cone === cone));
      return {
        label: cone
          ? `Cone ${cone}${r.celsius ? ` (${r.celsius} °C)` : ''}`
          : r.celsius !== undefined
            ? `${r.celsius} °C`
            : '—',
        fragment: hasOrton ? 'cone-' + cone.replace(/\./g, '-') : undefined,
        firingShrinkage: r.firingShrinkage !== undefined ? `${r.firingShrinkage}%` : '—',
        totalShrinkage: r.totalShrinkage !== undefined ? `${r.totalShrinkage}%` : '—',
        absorption: r.absorption !== undefined ? `${r.absorption}%` : '—'
      };
    });
  });

  protected readonly analysisRows = computed(() => {
    const analysis = this.clay().analysis;
    if (!analysis) return [];
    return Object.entries(analysis)
      .filter(([, v]) => typeof v === 'number' && Number.isFinite(v) && v > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([oxide, value]) => ({ oxide, value }));
  });

  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('clay.directory.crumb'), path: '/clays' },
    { name: this.clay().name, path: clayPath(this.clay()) }
  ]);

  protected readonly structured = computed(() => {
    const c = this.clay();
    const title = withoutBrand(translate('titles.clayInfo', { name: c.name }));
    const summary = clayDescriptionSummary(c);
    const description = translate('meta.clayInfo', { name: c.name, summary });
    return referencePage(
      title,
      description,
      clayPath(c),
      this.crumbs(),
      'WebPage',
      c.lang || 'en',
      c.aliases?.length ? { alternateName: c.aliases } : {}
    );
  });

  protected rangeText(min: number | undefined, max: number | undefined, unit: string): string {
    if (min !== undefined && max !== undefined) return `${min}–${max}${unit}`;
    if (max !== undefined) return `≤ ${max}${unit}`;
    if (min !== undefined) return `≥ ${min}${unit}`;
    return '—';
  }

  protected async trackClay(event: MouseEvent): Promise<void> {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (this.starting()) return;
    this.starting.set(true);
    try {
      await this.auth.whenChecked();
      if (!this.auth.hasSession()) await this.auth.startTrial();
    } catch {
      // Signed-in guard redirects to sign-in while PendingClayService preserves the draft.
    }
    const c = this.clay();
    const draft: Partial<Clay> = { ...c, standardUuid: c.uuid };
    delete draft._id;
    delete draft.ownedBy;
    delete draft.slug;
    this.pending.put(draft);
    try {
      await this.router.navigateByUrl('/clay');
    } finally {
      this.starting.set(false);
    }
  }
}
