import { Component, computed, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import {
  FIT_RESULTS,
  FIT_TESTS,
  clayFitBenchmark,
  type FitBenchmarkResult,
  type FitBenchmarkStatus,
  type FitCaveat,
  type FitPeer,
  type FitResult,
  type FitTestKind
} from '../../../../lib/body';
import type { FiringBlock } from '../../../../lib/cones/firing';
import { resultKey, type ClayFitEntry, type ConeResult } from '../../../../lib/cones/results';
import type { Clay, Recipe, RecipeAnalysis } from '../../core/models';
import { GcClayPicker } from '../../shared/clay-picker';
import { fitResultLabel, fitTestLabel } from '../../i18n/clay-labels';
import { fixed } from '../../shared/format';
import { STANDARD_CLAYS, isMissingCone6Absorption, sheetAbsorption } from '../clays/standard-clays';
import { silicaAluminaRatio } from './unity-formula';

const BENCHMARK_KEYS: Partial<Record<FitBenchmarkStatus, string>> = {
  'above-crazed': marker('clay.recipeFit.benchmark.above-crazed'),
  'within-passed': marker('clay.recipeFit.benchmark.within-passed'),
  'below-shivered': marker('clay.recipeFit.benchmark.below-shivered'),
  between: marker('clay.recipeFit.benchmark.between'),
  mixed: marker('clay.recipeFit.benchmark.mixed')
};

const CAVEAT_KEYS: Record<FitCaveat, string> = {
  'matte-crystalline': marker('clay.recipeFit.caveats.matte-crystalline'),
  'high-boron': marker('clay.recipeFit.caveats.high-boron'),
  lithium: marker('clay.recipeFit.caveats.lithium')
};

interface FlatClayFit {
  cone: string;
  atmosphere?: ConeResult['atmosphere'];
  index: number;
  fit: ClayFitEntry;
  clay?: Clay;
  absorption: number | null;
  missingCone6: boolean;
  highIron: boolean;
  benchmark: FitBenchmarkResult | null;
}

/**
 * Visible "Tested on clay" quick-picker & glaze-on-clay fit checks outside the collapsed firing fold
 * on /recipe: reads and updates coneResults[].clayFits[], surfaces Day-1 functional-ware & dark-clay
 * cautions, and computes empirical clayFitBenchmark with explicit matte/boron/lithium caveats.
 */
@Component({
  selector: 'gc-recipe-clay-fit',
  imports: [FormsModule, GcClayPicker, RouterLink, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <section class="clay-fit-box no-print" aria-labelledby="recipe-clay-fit-heading">
      <div class="clay-fit-head">
        <h3 id="recipe-clay-fit-heading" class="h6 mb-0">{{ t('clay.recipeFit.heading') }}</h3>
        <button type="button" class="btn btn-light border btn-sm" (click)="togglePicker()">
          {{ t(pickerOpen() ? 'clay.actions.close' : 'clay.recipeFit.pickBtn') }}
        </button>
      </div>

      @if (pickerOpen()) {
        <div>
          <div class="clay-fit-cone-row">
            <label class="small muted" for="clay-fit-cone">{{ t('clay.recipeFit.coneLabel') }}</label>
            <input
              id="clay-fit-cone"
              type="text"
              class="form-control form-control-sm clay-fit-cone-input"
              [ngModel]="coneInput()"
              (ngModelChange)="coneInput.set($event)"
              [placeholder]="defaultCone()"
            />
          </div>
          <gc-clay-picker
            [myClays]="myClays()"
            [standardClays]="standardClays"
            inputId="recipe-clay-search"
            (picked)="addClayFit($event)"
          />
        </div>
      }

      @if (flatFits().length) {
        <ul class="clay-fit-list">
          @for (item of flatFits(); track item.cone + '|' + item.index) {
            <li class="clay-fit-row">
              <div class="clay-fit-row-top">
                <strong>{{ item.fit.clayName || item.clay?.name || t('clay.recipeFit.unnamedClay') }}</strong>
                <span class="small muted">Cone {{ item.cone }}</span>
                <select
                  class="form-select form-select-sm clay-fit-select"
                  [attr.aria-label]="t('clay.workspace.fitResultCol')"
                  [ngModel]="item.fit.fitResult || ''"
                  (ngModelChange)="updateFit(item, { fitResult: $event || undefined })"
                >
                  <option value="">{{ t('clay.recipeFit.resultUnset') }}</option>
                  @for (opt of fitResults; track opt.value) {
                    <option [value]="opt.value">{{ fitResultLabel(opt.value) }}</option>
                  }
                </select>
                <select
                  class="form-select form-select-sm clay-fit-select"
                  [attr.aria-label]="t('clay.workspace.fitTestCol')"
                  [ngModel]="item.fit.fitTest || ''"
                  (ngModelChange)="updateFit(item, { fitTest: $event || undefined })"
                >
                  <option value="">{{ t('clay.recipeFit.testUnset') }}</option>
                  @for (opt of fitTests; track opt.value) {
                    <option [value]="opt.value">{{ fitTestLabel(opt.value) }}</option>
                  }
                </select>
                <button
                  type="button"
                  class="btn btn-link btn-sm text-danger p-0"
                  [attr.aria-label]="t('clay.recipeFit.removeFit')"
                  (click)="removeFit(item)"
                >
                  ×
                </button>
              </div>

              <!-- Day-1 functional-ware & dark-clay cautions -->
              @if (foodSurface() && item.absorption !== null && item.absorption > 3) {
                <p class="clay-fit-warn small" role="note">
                  {{ t('clay.recipeFit.warnHighAbsorption', { abs: fixed(item.absorption, 1) }) }}
                  <a routerLink="/vitrification">{{ t('clay.nav.vitrification') }}</a>
                </p>
              }
              @if (foodSurface() && item.missingCone6) {
                <p class="clay-fit-warn small" role="note">
                  {{ t('clay.recipeFit.warnMissingCone6') }}
                  <a routerLink="/vitrification" fragment="boil-check">{{ t('clay.info.boilCheckLink') }}</a>
                </p>
              }
              @if (foodSurface() && item.fit.fitResult === 'crazed') {
                <p class="clay-fit-warn small" role="note">
                  {{ t('clay.recipeFit.warnFoodCrazed') }}
                  <a routerLink="/guides/clay-and-glaze-fit">{{ t('clay.info.readFitGuide') }}</a>
                </p>
              }
              @if (item.highIron) {
                <p class="clay-fit-note small" role="note">
                  {{ t('clay.recipeFit.warnHighIron') }}
                  <a routerLink="/guides/clay-and-glaze-fit">{{ t('clay.info.readFitGuide') }}</a>
                </p>
              }

              <!-- Empirical fit benchmark from user's own tested glazes on this clay -->
              @if (item.benchmark; as bm) {
                @if (benchmarkKey(bm.status); as bKey) {
                  <p class="clay-fit-bench small">
                    {{ t(bKey, { peers: bm.peers.length }) }}
                  </p>
                }
                @for (caveat of bm.caveats; track caveat) {
                  <p class="clay-fit-caveat small muted">{{ t(caveatKey(caveat)) }}</p>
                }
              }
            </li>
          }
        </ul>
      } @else {
        <p class="small muted mb-0">{{ t('clay.recipeFit.emptyHint') }}</p>
      }
    </section>
  </ng-container>`,
  styles: `
    .clay-fit-box {
      border: 1px solid var(--gc-border);
      border-radius: 0.375rem;
      padding: 0.6rem 0.75rem;
      margin: 0.75rem 0;
    }
    .clay-fit-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .clay-fit-cone-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .clay-fit-cone-input {
      width: 5.5rem;
    }
    .clay-fit-list {
      list-style: none;
      margin: 0.5rem 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .clay-fit-row {
      border-top: 1px solid var(--gc-border);
      padding-top: 0.45rem;
    }
    .clay-fit-row-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem;
    }
    .clay-fit-select {
      width: auto;
    }
    .clay-fit-warn {
      margin: 0.35rem 0 0;
      padding: 0.3rem 0.5rem;
      border-left: 3px solid var(--gc-warning, #c77d00);
      background: color-mix(in srgb, var(--gc-warning, #c77d00) 8%, transparent);
    }
    .clay-fit-note,
    .clay-fit-bench,
    .clay-fit-caveat {
      margin: 0.25rem 0 0;
    }
  `
})
export class RecipeClayFit {
  readonly firedAt = input<FiringBlock | null>(null);
  readonly foodSurface = input<boolean>(false);
  readonly results = model<ConeResult[]>([]);
  readonly myClays = input<readonly Clay[]>([]);
  readonly allRecipes = input<readonly Recipe[]>([]);
  readonly currentRecipeId = input<string | null>(null);
  readonly analysis = input<RecipeAnalysis | null>(null);
  readonly pickerOpened = output<void>();

  protected readonly standardClays = STANDARD_CLAYS;
  protected readonly fitResults = FIT_RESULTS;
  protected readonly fitTests = FIT_TESTS;
  protected readonly fitResultLabel = fitResultLabel;
  protected readonly fitTestLabel = fitTestLabel;
  protected readonly fixed = fixed;
  protected readonly benchmarkKey = (status: FitBenchmarkStatus): string | undefined => BENCHMARK_KEYS[status];
  protected readonly caveatKey = (caveat: FitCaveat): string => CAVEAT_KEYS[caveat];

  protected readonly pickerOpen = signal(false);
  protected readonly coneInput = signal('');

  protected togglePicker(): void {
    const next = !this.pickerOpen();
    this.pickerOpen.set(next);
    if (next) this.pickerOpened.emit();
  }

  protected readonly defaultCone = computed(() => this.firedAt()?.high || this.firedAt()?.low || '6');

  private resolveClay(fit: ClayFitEntry): Clay | undefined {
    const mine = this.myClays();
    if (fit.clayId) {
      const byId = mine.find((c) => c._id === fit.clayId);
      if (byId) return byId;
    }
    if (fit.clayUuid) {
      const byMineUuid = mine.find((c) => c.uuid === fit.clayUuid || c.standardUuid === fit.clayUuid);
      if (byMineUuid) return byMineUuid;
      const byStd = STANDARD_CLAYS.find((c) => c.uuid === fit.clayUuid);
      if (byStd) return byStd;
    }
    if (fit.clayName) {
      const lower = fit.clayName.trim().toLowerCase();
      return (
        mine.find((c) => c.name.trim().toLowerCase() === lower) ??
        STANDARD_CLAYS.find((c) => c.name.trim().toLowerCase() === lower)
      );
    }
    return undefined;
  }

  private peersFor(cone: string, fit: ClayFitEntry): FitPeer[] {
    const selfId = this.currentRecipeId();
    const peers: FitPeer[] = [];
    for (const r of this.allRecipes()) {
      if (selfId && r._id === selfId) continue;
      const comp = Array.isArray(r.computed) ? r.computed[0] : r.computed;
      const exp = comp?.expansion ?? null;
      for (const cr of r.coneResults ?? []) {
        if (cr.cone !== cone) continue;
        for (const other of cr.clayFits ?? []) {
          if (!other.fitResult) continue;
          const sameClay =
            (fit.clayId && other.clayId === fit.clayId) ||
            (fit.clayUuid && other.clayUuid === fit.clayUuid) ||
            (fit.clayName && other.clayName?.trim().toLowerCase() === fit.clayName.trim().toLowerCase());
          if (sameClay) {
            peers.push({
              title: r.title,
              recipeId: r._id,
              expansion: typeof exp === 'number' ? exp : null,
              fitResult: other.fitResult,
              fitTest: other.fitTest
            });
          }
        }
      }
    }
    return peers;
  }

  protected readonly flatFits = computed<FlatClayFit[]>(() => {
    const out: FlatClayFit[] = [];
    const analysis = this.analysis();
    const candidateChem = analysis ? { umf: analysis.uList, siAlRatio: silicaAluminaRatio(analysis) } : null;
    for (const cr of this.results()) {
      const list = cr.clayFits ?? [];
      list.forEach((fit, index) => {
        const clay = this.resolveClay(fit);
        const peers = this.peersFor(cr.cone, fit);
        const benchmark = analysis !== null ? clayFitBenchmark(analysis.expansion ?? null, peers, candidateChem) : null;
        out.push({
          cone: cr.cone,
          atmosphere: cr.atmosphere,
          index,
          fit,
          clay,
          absorption: clay ? sheetAbsorption(clay) : null,
          missingCone6: clay ? isMissingCone6Absorption(clay) : false,
          highIron: Boolean(clay?.highIronOrMn),
          benchmark
        });
      });
    }
    return out;
  });

  protected addClayFit(clay: Clay): void {
    const cone = this.coneInput().trim() || this.defaultCone();
    const atmosphere = this.firedAt()?.atmospheres?.length === 1 ? this.firedAt()!.atmospheres![0] : undefined;
    const entry: ClayFitEntry = {
      ...(clay._id && clay.ownedBy !== 'Standard' ? { clayId: clay._id } : {}),
      ...(clay.uuid ? { clayUuid: clay.uuid } : {}),
      clayName: clay.name
    };
    const targetKey = resultKey(cone, atmosphere);
    this.results.update((list) => {
      const idx = list.findIndex((r) => resultKey(r.cone, r.atmosphere) === targetKey);
      if (idx < 0) {
        return [...list, { cone, ...(atmosphere && { atmosphere }), summary: '', clayFits: [entry] }];
      }
      return list.map((r, i) => (i === idx ? { ...r, clayFits: [...(r.clayFits ?? []), entry] } : r));
    });
    this.pickerOpen.set(false);
  }

  protected updateFit(item: FlatClayFit, change: { fitResult?: FitResult; fitTest?: FitTestKind }): void {
    const targetKey = resultKey(item.cone, item.atmosphere);
    this.results.update((list) =>
      list.map((r) => {
        if (resultKey(r.cone, r.atmosphere) !== targetKey) return r;
        const nextFits = (r.clayFits ?? []).map((f, i) => (i === item.index ? { ...f, ...change } : f));
        return { ...r, clayFits: nextFits };
      })
    );
  }

  protected removeFit(item: FlatClayFit): void {
    const targetKey = resultKey(item.cone, item.atmosphere);
    this.results.update((list) =>
      list
        .map((r) => {
          if (resultKey(r.cone, r.atmosphere) !== targetKey) return r;
          const nextFits = (r.clayFits ?? []).filter((_, i) => i !== item.index);
          return { ...r, clayFits: nextFits.length ? nextFits : undefined };
        })
        .filter((r) => r.summary.trim() || (r.clayFits?.length ?? 0) > 0)
    );
  }
}
