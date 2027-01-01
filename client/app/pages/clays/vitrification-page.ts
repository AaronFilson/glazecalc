import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { BODY_CLASSES, SLIP_RANGES, barResults, sgFromWaterPer100, waterPer100 } from '../../../../lib/body';
import type { BodyClass } from '../../../../lib/body';
import { isClayScopeTranslated } from '../../i18n/clay-i18n';
import { bodyClassLabel } from '../../i18n/clay-labels';
import { AuthService } from '../../core/auth.service';
import { PendingClayService } from '../../core/pending-clay.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Breadcrumb } from '../../shared/breadcrumb';
import { fixed } from '../../shared/format';
import { PageHeader } from '../../shared/page-header';
import { StructuredData, type Crumb, referencePage, withoutBrand } from '../../shared/structured-data';

/**
 * Standalone, zero-account Boil Absorption & Weeping Check + SHAB / ASTM C373 & Casting-Slip SG calculator (/vitrification).
 */
@Component({
  selector: 'gc-vitrification-page',
  imports: [Breadcrumb, FormsModule, PageHeader, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('clay.vitrification.title')" [lead]="t('clay.vitrification.lead')" />
    @if (!translated()) {
      <p class="guide-note">{{ t('clay.notTranslated') }}</p>
    }

    <section class="panel" aria-labelledby="boil-heading">
      <h2 id="boil-heading" class="h4">{{ t('clay.vitrification.boilHeading') }}</h2>
      <p class="small muted">{{ t('clay.vitrification.boilHelp') }}</p>
      <div class="vitr-grid">
        <div>
          <label class="form-label" for="boil-class">{{ t('clay.fields.bodyClass') }}</label>
          <select id="boil-class" class="form-select" [ngModel]="bodyClass()" (ngModelChange)="bodyClass.set($event)">
            @for (cls of bodyClasses; track cls.value) {
              <option [value]="cls.value">{{ classLabel(cls.value) }}</option>
            }
          </select>
        </div>
        <div>
          <label class="form-label" for="boil-dry">{{ t('clay.vitrification.dryWeight') }}</label>
          <input
            id="boil-dry"
            type="number"
            step="0.01"
            min="0"
            class="form-control"
            [ngModel]="firedWeight()"
            (ngModelChange)="firedWeight.set(+$event)"
          />
        </div>
        <div>
          <label class="form-label" for="boil-wet">{{ t('clay.vitrification.soakedWeight') }}</label>
          <input
            id="boil-wet"
            type="number"
            step="0.01"
            min="0"
            class="form-control"
            [ngModel]="soakedWeight()"
            (ngModelChange)="soakedWeight.set(+$event)"
          />
        </div>
      </div>

      @if (boilResult().absorption !== undefined) {
        <div class="vitr-verdict" [class]="'vitr-verdict verdict-' + verdictKind()">
          <p class="vitr-big">
            {{ t('clay.vitrification.absorptionValue', { pct: fixed(boilResult().absorption!, 2) }) }}
          </p>
          <p class="mb-0">{{ t(verdictKeys[verdictKind()]) }}</p>
        </div>
      }
    </section>

    <section class="panel" aria-labelledby="shab-heading">
      <details open>
        <summary>
          <h2 id="shab-heading" class="h4">{{ t('clay.vitrification.shabHeading') }}</h2>
        </summary>
        <p class="small muted">{{ t('clay.vitrification.shabHelp') }}</p>
        <div class="vitr-grid">
          <div>
            <label class="form-label" for="shab-mark">{{ t('clay.vitrification.markMm') }}</label>
            <input
              id="shab-mark"
              type="number"
              step="0.1"
              class="form-control"
              [ngModel]="mark()"
              (ngModelChange)="mark.set(+$event)"
            />
          </div>
          <div>
            <label class="form-label" for="shab-dry">{{ t('clay.vitrification.dryMm') }}</label>
            <input
              id="shab-dry"
              type="number"
              step="0.1"
              class="form-control"
              [ngModel]="dryLen()"
              (ngModelChange)="dryLen.set(+$event)"
            />
          </div>
          <div>
            <label class="form-label" for="shab-fired">{{ t('clay.vitrification.firedMm') }}</label>
            <input
              id="shab-fired"
              type="number"
              step="0.1"
              class="form-control"
              [ngModel]="firedLen()"
              (ngModelChange)="firedLen.set(+$event)"
            />
          </div>
          <div>
            <label class="form-label" for="shab-susp">{{ t('clay.vitrification.suspendedG') }}</label>
            <input
              id="shab-susp"
              type="number"
              step="0.01"
              class="form-control"
              [ngModel]="suspendedWeight()"
              (ngModelChange)="suspendedWeight.set($event === '' ? null : +$event)"
            />
          </div>
          <div>
            <label class="form-label" for="shab-bow">{{ t('clay.vitrification.bowMm') }}</label>
            <input
              id="shab-bow"
              type="number"
              step="0.1"
              class="form-control"
              [ngModel]="bow()"
              (ngModelChange)="bow.set($event === '' ? null : +$event)"
            />
          </div>
          <div>
            <label class="form-label" for="shab-sag">{{ t('clay.vitrification.sagMm') }}</label>
            <input
              id="shab-sag"
              type="number"
              step="0.1"
              class="form-control"
              [ngModel]="sag()"
              (ngModelChange)="sag.set($event === '' ? null : +$event)"
            />
          </div>
        </div>
        <dl class="facts">
          @if (fullBar().dryingShrinkage !== undefined) {
            <dt>{{ t('clay.sheet.dryingShrinkage') }}</dt>
            <dd>{{ fixed(fullBar().dryingShrinkage!, 2) }}%</dd>
          }
          @if (fullBar().firingShrinkage !== undefined) {
            <dt>{{ t('clay.sheet.firingShrinkage') }}</dt>
            <dd>{{ fixed(fullBar().firingShrinkage!, 2) }}%</dd>
          }
          @if (fullBar().totalShrinkage !== undefined) {
            <dt>{{ t('clay.sheet.totalShrinkage') }}</dt>
            <dd>{{ fixed(fullBar().totalShrinkage!, 2) }}%</dd>
          }
          @if (fullBar().porosity !== undefined) {
            <dt>{{ t('clay.vitrification.porosity') }}</dt>
            <dd>{{ fixed(fullBar().porosity!, 2) }}%</dd>
          }
          @if (fullBar().density !== undefined) {
            <dt>{{ t('clay.vitrification.bulkDensity') }}</dt>
            <dd>{{ fixed(fullBar().density!, 2) }} g/cm³</dd>
          }
          @if (fullBar().deformation !== undefined) {
            <dt>{{ t('clay.vitrification.deformation') }}</dt>
            <dd>{{ fixed(fullBar().deformation!, 2) }} mm</dd>
          }
        </dl>
      </details>
    </section>

    <section class="panel" aria-labelledby="slip-sg-heading">
      <details>
        <summary>
          <h2 id="slip-sg-heading" class="h4">{{ t('clay.vitrification.slipHeading') }}</h2>
        </summary>
        <p class="small muted">{{ t('clay.vitrification.slipHelp') }}</p>
        <div class="vitr-grid">
          <div>
            <label class="form-label" for="slip-sg">{{ t('clay.vitrification.targetSg') }}</label>
            <input
              id="slip-sg"
              type="number"
              step="0.01"
              min="1.05"
              max="2.1"
              class="form-control"
              [ngModel]="slipSg()"
              (ngModelChange)="slipSg.set(+$event)"
            />
          </div>
          <div>
            <label class="form-label" for="slip-solids">{{ t('clay.vitrification.solidsSg') }}</label>
            <input
              id="slip-solids"
              type="number"
              step="0.01"
              min="1.5"
              max="4"
              class="form-control"
              [ngModel]="solidsSg()"
              (ngModelChange)="solidsSg.set(+$event)"
            />
          </div>
          <div>
            <label class="form-label" for="slip-water">{{ t('clay.vitrification.waterPer100') }}</label>
            <input
              id="slip-water"
              type="number"
              step="0.5"
              min="5"
              max="300"
              class="form-control"
              [ngModel]="slipWater()"
              (ngModelChange)="slipWater.set(+$event)"
            />
          </div>
        </div>
        <dl class="facts">
          @if (waterForTargetSg() !== null) {
            <dt>{{ t('clay.vitrification.waterNeeded') }}</dt>
            <dd>{{ fixed(waterForTargetSg()!, 1) }} g / 100 g dry</dd>
          }
          @if (sgForWater() !== null) {
            <dt>{{ t('clay.vitrification.sgFromWater') }}</dt>
            <dd>SG {{ fixed(sgForWater()!, 3) }}</dd>
          }
          <dt>{{ t('clay.vitrification.castingRange', { min: castingRange.sg.min, max: castingRange.sg.max }) }}</dt>
          <dd>SG {{ castingRange.sg.min }}–{{ castingRange.sg.max }}</dd>
        </dl>
      </details>
    </section>

    <section class="panel cta-panel">
      <p>{{ t('clay.vitrification.ctaText') }}</p>
      <div class="cta-actions">
        <button type="button" class="btn btn-primary" (click)="saveBarToNotebook()" [disabled]="starting()">
          {{ t('clay.vitrification.ctaButton') }}
        </button>
        <a routerLink="/shrinkage" class="btn btn-light">{{ t('clay.links.shrinkage') }}</a>
        <a routerLink="/clays" class="btn btn-light">{{ t('clay.links.directory') }}</a>
        <a routerLink="/guides/clay-and-glaze-fit" class="btn btn-light">{{ t('clay.links.guide') }}</a>
      </div>
    </section>
  </ng-container>`,
  styles: `
    .vitr-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      gap: 0.75rem;
    }
    .vitr-verdict {
      margin-top: 1rem;
      padding: 0.75rem 1rem;
      border-radius: 0.375rem;
      border-inline-start: 4px solid var(--gc-primary);
      background: var(--gc-surface-2);
    }
    .verdict-tight {
      border-inline-start-color: #198754;
    }
    .verdict-moderate {
      border-inline-start-color: #c87b00;
    }
    .verdict-porous {
      border-inline-start-color: #b42318;
    }
    .vitr-big {
      font-size: 1.2rem;
      font-weight: 700;
      margin: 0 0 0.25rem;
    }
    .cta-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `
})
export class VitrificationPage {
  private readonly auth = inject(AuthService);
  private readonly pendingClay = inject(PendingClayService);
  private readonly router = inject(Router);
  protected readonly language = inject(PAGE_LANGUAGE);

  protected readonly bodyClasses = BODY_CLASSES;
  protected readonly classLabel = bodyClassLabel;
  protected readonly castingRange = SLIP_RANGES['casting slip']!;
  protected readonly fixed = fixed;
  protected readonly verdictKeys: Record<'tight' | 'moderate' | 'porous', string> = {
    tight: marker('clay.vitrification.verdicts.tight'),
    moderate: marker('clay.vitrification.verdicts.moderate'),
    porous: marker('clay.vitrification.verdicts.porous')
  };
  protected readonly translated = computed(() => isClayScopeTranslated(this.language));

  protected readonly bodyClass = signal<BodyClass>('stoneware');
  protected readonly firedWeight = signal(50.0);
  protected readonly soakedWeight = signal(50.7);
  protected readonly mark = signal(100);
  protected readonly dryLen = signal(94.5);
  protected readonly firedLen = signal(88.0);
  protected readonly suspendedWeight = signal<number | null>(null);
  protected readonly bow = signal<number | null>(null);
  protected readonly sag = signal<number | null>(null);
  protected readonly slipSg = signal(1.78);
  protected readonly solidsSg = signal(2.6);
  protected readonly slipWater = signal(34);
  protected readonly starting = signal(false);

  protected readonly boilResult = computed(() =>
    barResults({ firedWeight: this.firedWeight(), soakedWeight: this.soakedWeight() })
  );

  protected readonly fullBar = computed(() =>
    barResults({
      mark: this.mark(),
      dry: this.dryLen(),
      fired: this.firedLen(),
      firedWeight: this.firedWeight(),
      soakedWeight: this.soakedWeight(),
      suspendedWeight: this.suspendedWeight() ?? undefined,
      bow: this.bow() ?? undefined,
      sag: this.sag() ?? undefined
    })
  );

  protected readonly verdictKind = computed<'tight' | 'moderate' | 'porous'>(() => {
    const abs = this.boilResult().absorption;
    if (abs === undefined) return 'moderate';
    const cls = this.bodyClass();
    if (cls === 'terra cotta' || cls === 'white earthenware') {
      return abs <= 12 ? 'moderate' : 'porous';
    }
    if (abs <= 1.5) return 'tight';
    if (abs <= 3.0) return 'moderate';
    return 'porous';
  });

  protected readonly waterForTargetSg = computed(() => waterPer100(this.slipSg(), this.solidsSg()));
  protected readonly sgForWater = computed(() => sgFromWaterPer100(this.slipWater(), this.solidsSg()));

  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('clay.directory.crumb'), path: '/clays' },
    { name: translate('clay.vitrification.title'), path: '/vitrification' }
  ]);

  protected readonly structured = computed(() =>
    referencePage(
      withoutBrand(translate('titles.vitrification')),
      translate('meta.vitrification'),
      '/vitrification',
      this.crumbs(),
      'WebPage',
      this.translated() ? this.language : 'en'
    )
  );

  protected async saveBarToNotebook(): Promise<void> {
    this.pendingClay.put({
      name: translate('clay.vitrification.defaultClayName'),
      bodyClass: this.bodyClass(),
      bars: [
        {
          date: new Date().toISOString().slice(0, 10),
          mark: this.mark(),
          dry: this.dryLen(),
          fired: this.firedLen(),
          firedWeight: this.firedWeight(),
          soakedWeight: this.soakedWeight(),
          ...(this.suspendedWeight() !== null ? { suspendedWeight: this.suspendedWeight()! } : {}),
          ...(this.bow() !== null ? { bow: this.bow()! } : {}),
          ...(this.sag() !== null ? { sag: this.sag()! } : {})
        }
      ]
    });
    if (this.auth.shownSession()) {
      await this.router.navigate(['/clay']);
      return;
    }
    this.starting.set(true);
    try {
      await this.auth.startTrial();
      await this.router.navigate(['/clay']);
    } catch {
      await this.router.navigate(['/signup'], { queryParams: { next: '/clay' } });
    } finally {
      this.starting.set(false);
    }
  }
}
