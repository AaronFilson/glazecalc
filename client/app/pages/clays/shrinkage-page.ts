import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { BODY_CLASSES, firedFromWet, lidWetSizes, shrinkageFromSizes, wetFromFired } from '../../../../lib/body';
import { isClayScopeTranslated } from '../../i18n/clay-i18n';
import { bodyClassLabel } from '../../i18n/clay-labels';
import { AuthService } from '../../core/auth.service';
import type { Clay } from '../../core/models';
import { PendingClayService } from '../../core/pending-clay.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Breadcrumb } from '../../shared/breadcrumb';
import { GcClayPicker } from '../../shared/clay-picker';
import { fixed, upTo } from '../../shared/format';
import { PageHeader } from '../../shared/page-header';
import { StructuredData, type Crumb, referencePage, withoutBrand } from '../../shared/structured-data';
import { STANDARD_CLAYS, sheetTotalShrinkage } from './standard-clays';

type SizeUnit = 'cm' | 'mm' | 'in';

/**
 * Standalone, zero-account Clay Shrinkage & Lid/Gallery Sizing Calculator (/shrinkage).
 */
@Component({
  selector: 'gc-shrinkage-page',
  imports: [Breadcrumb, FormsModule, GcClayPicker, PageHeader, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('clay.shrinkage.title')" [lead]="t('clay.shrinkage.lead')" />
    @if (!translated()) {
      <p class="guide-note">{{ t('clay.notTranslated') }}</p>
    }

    <section class="panel" aria-labelledby="shrink-preset-heading">
      <h2 id="shrink-preset-heading" class="h4">{{ t('clay.shrinkage.rateHeading') }}</h2>
      <div class="shrink-top-grid">
        <div>
          <label class="form-label" for="shrink-pct">{{ t('clay.shrinkage.rateLabel') }}</label>
          <input
            id="shrink-pct"
            type="number"
            step="0.1"
            min="0"
            max="35"
            class="form-control"
            [ngModel]="shrinkage()"
            (ngModelChange)="setShrinkage($event)"
          />
        </div>
        <div>
          <label class="form-label" for="shrink-unit">{{ t('clay.shrinkage.unitLabel') }}</label>
          <select id="shrink-unit" class="form-select" [ngModel]="unit()" (ngModelChange)="unit.set($event)">
            <option value="cm">cm</option>
            <option value="mm">mm</option>
            <option value="in">in</option>
          </select>
        </div>
      </div>

      <div class="preset-row" role="group" [attr.aria-label]="t('clay.shrinkage.presetsLabel')">
        @for (preset of presets; track preset.value) {
          <button type="button" class="btn btn-light btn-sm" (click)="applyPreset(preset.value, preset.shrink)">
            {{ classLabel(preset.value) }} ({{ upTo(preset.shrink, 1) }}%)
          </button>
        }
      </div>

      <details>
        <summary>{{ t('clay.shrinkage.pickStandard') }}</summary>
        <div>
          <gc-clay-picker [standardClays]="standardClays" (picked)="pickClay($event)" inputId="shrink-clay-search" />
        </div>
      </details>
      @if (pickedClay(); as c) {
        <p class="small muted">
          {{ t('clay.shrinkage.usingClay', { name: c.name, rate: shrinkage() }) }}
        </p>
      }
    </section>

    <div class="calc-grid">
      <section class="panel" aria-labelledby="wet-from-fired-heading">
        <h2 id="wet-from-fired-heading" class="h4">{{ t('clay.shrinkage.wetHeading') }}</h2>
        <p class="small muted">{{ t('clay.shrinkage.wetHelp') }}</p>
        <label class="form-label" for="target-fired">{{ t('clay.shrinkage.targetFired', { unit: unit() }) }}</label>
        <input
          id="target-fired"
          type="number"
          step="0.1"
          min="0"
          class="form-control"
          [ngModel]="targetFired()"
          (ngModelChange)="targetFired.set(+$event)"
        />
        @if (wetResult() !== null) {
          <p class="calc-result">
            <strong>{{ fixed(wetResult()!, 2) }} {{ unit() }}</strong>
            <span class="muted"> — {{ t('clay.shrinkage.throwTo') }}</span>
          </p>
        }
      </section>

      <section class="panel" aria-labelledby="fired-from-wet-heading">
        <h2 id="fired-from-wet-heading" class="h4">{{ t('clay.shrinkage.firedHeading') }}</h2>
        <p class="small muted">{{ t('clay.shrinkage.firedHelp') }}</p>
        <label class="form-label" for="actual-wet">{{ t('clay.shrinkage.actualWet', { unit: unit() }) }}</label>
        <input
          id="actual-wet"
          type="number"
          step="0.1"
          min="0"
          class="form-control"
          [ngModel]="actualWet()"
          (ngModelChange)="actualWet.set(+$event)"
        />
        @if (firedResult() !== null) {
          <p class="calc-result">
            <strong>{{ fixed(firedResult()!, 2) }} {{ unit() }}</strong>
            <span class="muted"> — {{ t('clay.shrinkage.willFireTo') }}</span>
          </p>
        }
      </section>
    </div>

    <section class="panel" aria-labelledby="lid-heading">
      <h2 id="lid-heading" class="h4">{{ t('clay.shrinkage.lidHeading') }}</h2>
      <p class="small muted">{{ t('clay.shrinkage.lidHelp') }}</p>
      <div class="shrink-top-grid">
        <div>
          <label class="form-label" for="lid-opening">{{ t('clay.shrinkage.lidOpening', { unit: unit() }) }}</label>
          <input
            id="lid-opening"
            type="number"
            step="0.1"
            min="0"
            class="form-control"
            [ngModel]="lidOpening()"
            (ngModelChange)="lidOpening.set(+$event)"
          />
        </div>
        <div>
          <label class="form-label" for="lid-gap">{{ t('clay.shrinkage.lidGap', { unit: unit() }) }}</label>
          <input
            id="lid-gap"
            type="number"
            step="0.05"
            min="0"
            class="form-control"
            [ngModel]="lidGap()"
            (ngModelChange)="lidGap.set(+$event)"
          />
        </div>
      </div>
      @if (lidResult(); as lid) {
        <dl class="facts">
          <dt>{{ t('clay.shrinkage.wetGallery') }}</dt>
          <dd>
            <strong>{{ fixed(lid.galleryWet, 2) }} {{ unit() }}</strong>
          </dd>
          <dt>{{ t('clay.shrinkage.wetFlange') }}</dt>
          <dd>
            <strong>{{ fixed(lid.lidWet, 2) }} {{ unit() }}</strong>
          </dd>
        </dl>
      }
    </section>

    <section class="panel" aria-labelledby="measure-heading">
      <h2 id="measure-heading" class="h4">{{ t('clay.shrinkage.measureHeading') }}</h2>
      <p class="small muted">{{ t('clay.shrinkage.measureHelp') }}</p>
      <div class="shrink-top-grid">
        <div>
          <label class="form-label" for="bar-wet">{{ t('clay.shrinkage.barWet', { unit: unit() }) }}</label>
          <input
            id="bar-wet"
            type="number"
            step="0.1"
            min="0"
            class="form-control"
            [ngModel]="barWet()"
            (ngModelChange)="barWet.set(+$event)"
          />
        </div>
        <div>
          <label class="form-label" for="bar-fired">{{ t('clay.shrinkage.barFired', { unit: unit() }) }}</label>
          <input
            id="bar-fired"
            type="number"
            step="0.1"
            min="0"
            class="form-control"
            [ngModel]="barFired()"
            (ngModelChange)="barFired.set(+$event)"
          />
        </div>
      </div>
      @if (measuredPct() !== null) {
        <p class="calc-result">
          <strong>{{ fixed(measuredPct()!, 2) }}%</strong>
          <button type="button" class="btn btn-link btn-sm" (click)="shrinkage.set(+fixed(measuredPct()!, 2))">
            {{ t('clay.shrinkage.useMeasured') }}
          </button>
        </p>
      }
    </section>

    <section class="panel cta-panel">
      <p>{{ t('clay.shrinkage.ctaText') }}</p>
      <div class="cta-actions">
        <button type="button" class="btn btn-primary" (click)="saveToNotebook()" [disabled]="starting()">
          {{ t('clay.shrinkage.ctaButton') }}
        </button>
        <a routerLink="/vitrification" class="btn btn-light">{{ t('clay.links.vitrification') }}</a>
        <a routerLink="/clays" class="btn btn-light">{{ t('clay.links.directory') }}</a>
        <a routerLink="/guides/clay-and-glaze-fit" class="btn btn-light">{{ t('clay.links.guide') }}</a>
      </div>
    </section>
  </ng-container>`,
  styles: `
    .shrink-top-grid,
    .calc-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 0.75rem;
    }
    .preset-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: 0.75rem;
    }
    .calc-result {
      margin-top: 0.75rem;
      font-size: 1.15rem;
    }
    .cta-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `
})
export class ShrinkagePage {
  private readonly auth = inject(AuthService);
  private readonly pendingClay = inject(PendingClayService);
  private readonly router = inject(Router);
  protected readonly language = inject(PAGE_LANGUAGE);

  protected readonly standardClays = STANDARD_CLAYS;
  protected readonly fixed = fixed;
  protected readonly translated = computed(() => isClayScopeTranslated(this.language));

  protected readonly classLabel = bodyClassLabel;
  protected readonly upTo = upTo;
  protected readonly presets = BODY_CLASSES.map((c) => ({
    value: c.value,
    shrink:
      c.shrinkage?.min !== undefined && c.shrinkage?.max !== undefined
        ? Math.round(((c.shrinkage.min + c.shrinkage.max) / 2) * 10) / 10
        : (c.shrinkage?.max ?? 12)
  }));

  protected readonly shrinkage = signal(12);
  protected readonly unit = signal<SizeUnit>('cm');
  protected readonly targetFired = signal(10);
  protected readonly actualWet = signal(11.5);
  protected readonly lidOpening = signal(10);
  protected readonly lidGap = signal(0.3);
  protected readonly barWet = signal(10);
  protected readonly barFired = signal(8.8);
  protected readonly pickedClay = signal<Clay | null>(null);
  protected readonly starting = signal(false);

  protected readonly wetResult = computed(() => wetFromFired(this.targetFired(), this.shrinkage()));
  protected readonly firedResult = computed(() => firedFromWet(this.actualWet(), this.shrinkage()));
  protected readonly lidResult = computed(() =>
    lidWetSizes({
      targetFired: this.lidOpening(),
      totalShrinkagePct: this.shrinkage(),
      clearance: this.lidGap()
    })
  );
  protected readonly measuredPct = computed(() => shrinkageFromSizes(this.barWet(), this.barFired()));

  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('clay.directory.crumb'), path: '/clays' },
    { name: translate('clay.shrinkage.title'), path: '/shrinkage' }
  ]);

  protected readonly structured = computed(() =>
    referencePage(
      withoutBrand(translate('titles.shrinkage')),
      translate('meta.shrinkage'),
      '/shrinkage',
      this.crumbs(),
      'WebPage',
      this.translated() ? this.language : 'en'
    )
  );

  protected setShrinkage(val: number): void {
    if (Number.isFinite(Number(val))) this.shrinkage.set(Number(val));
  }

  protected applyPreset(_value: string, shrink: number): void {
    this.pickedClay.set(null);
    this.shrinkage.set(shrink);
  }

  protected pickClay(clay: Clay): void {
    this.pickedClay.set(clay);
    const s = sheetTotalShrinkage(clay);
    if (s !== null) this.shrinkage.set(s);
  }

  protected async saveToNotebook(): Promise<void> {
    const picked = this.pickedClay();
    this.pendingClay.put(
      picked
        ? {
            name: picked.name,
            standardUuid: picked.uuid,
            bodyClass: picked.bodyClass,
            forming: picked.forming,
            manufacturer: picked.manufacturer,
            firedAt: picked.firedAt,
            color: picked.color,
            grog: picked.grog,
            highIronOrMn: picked.highIronOrMn,
            sheet: { ...picked.sheet, totalShrinkage: this.shrinkage() }
          }
        : {
            name: translate('clay.shrinkage.defaultClayName', { rate: this.shrinkage() }),
            bodyClass: 'stoneware',
            sheet: { totalShrinkage: this.shrinkage() }
          }
    );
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
