import { HttpClient } from '@angular/common/http';
import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import {
  BODY_CLASSES,
  FORMING_METHODS,
  RECIPE_TYPES,
  SLIP_RANGES,
  WATER_BASES,
  barResults,
  bodyChecks,
  bodyMakeup,
  bodySolidsSg,
  calculateBody,
  convertWaterBasis,
  daysBetween,
  lidWetSizes,
  maturityRange,
  sgFromWaterPer100,
  slipMixTotals,
  vitrification,
  waterPer100,
  wetFromFired
} from '../../../../lib/body';
import type { WaterBasis } from '../../../../lib/body';
import { formatFormula } from '../../../../lib/chemistry';
import { languagePrefix } from '../../../../lib/regions/languages';
import { API_BASE } from '../../core/api-base';
import { ApiResourceFactory } from '../../core/api-resource.service';
import { AuthService } from '../../core/auth.service';
import { ClayService } from '../../core/clay.service';
import { errorMessage } from '../../core/error-message';
import type { AsksBeforeLeaving } from '../../core/leave.guard';
import type { Clay, ClayBar, Firing, Material, Recipe, SlipStep } from '../../core/models';
import { LocaleService } from '../../core/locale.service';
import { PendingClayService } from '../../core/pending-clay.service';
import {
  bodyClassLabel,
  clayFiringText,
  clayKindLabel,
  fitResultLabel,
  fitTestLabel,
  formingLabel,
  readerOf,
  waterBasisLabel
} from '../../i18n/clay-labels';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Busy } from '../../shared/busy';
import { GcClayPicker } from '../../shared/clay-picker';
import { localDate } from '../../shared/dates';
import { fixed } from '../../shared/format';
import { Notices, NoticesList } from '../../shared/notices';
import { PageHeader } from '../../shared/page-header';
import { STANDARD_CLAYS, sheetAbsorption, sheetTotalShrinkage } from '../clays/standard-clays';

interface ShareStatus {
  shared: boolean;
  createdAt?: string;
  includeNotes?: boolean;
  secret?: string;
}

interface TestedGlazeHit {
  recipeId: string;
  title: string;
  cone: string;
  atmosphere?: string;
  fitResult?: string;
  fitTest?: string;
  notes?: string;
}

function emptyClay(): Clay {
  return {
    name: '',
    kind: 'clay body',
    date: localDate(),
    firedAt: { scale: 'orton', low: '5', high: '6' },
    sheet: {},
    targets: {},
    bars: [],
    materials: [],
    additives: [],
    slipSteps: []
  };
}

function cloneClay(clay: Partial<Clay>): Clay {
  const base = emptyClay();
  return {
    ...base,
    ...structuredClone(clay),
    firedAt: clay.firedAt ? structuredClone(clay.firedAt) : base.firedAt,
    sheet: clay.sheet ? structuredClone(clay.sheet) : {},
    targets: clay.targets ? structuredClone(clay.targets) : {},
    bars: clay.bars ? structuredClone(clay.bars) : [],
    materials: clay.materials ? structuredClone(clay.materials) : [],
    additives: clay.additives ? structuredClone(clay.additives) : [],
    slipSteps: clay.slipSteps ? structuredClone(clay.slipSteps) : []
  };
}

/**
 * Signed-in Clay & Clay Body Workspace (/clay):
 * - Progressive disclosure: Tier 1 (profile, throwing/lid sizing, 2-weight boil check, tested glazes),
 *   Tier 2 (SHAB / ASTM C373 test bars & vitrification curve), Tier 3 (optional recipe, oxide chemistry,
 *   body makeup, plastic/slip water & SG, print ticket, and ADR 0020 share link).
 * - Saves with `name` alone (materials are completely optional).
 */
@Component({
  selector: 'gc-clay-page',
  imports: [FormsModule, GcClayPicker, NoticesList, PageHeader, RouterLink, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-page-header [title]="t('clay.workspace.title')" [lead]="t('clay.workspace.lead')" />
    <gc-notices [notices]="notices" />

    <div class="clay-toolbar no-print">
      <button type="button" class="btn btn-primary btn-sm" (click)="newClay()">
        {{ t('clay.workspace.newClay') }}
      </button>
      <button type="button" class="btn btn-light border btn-sm" (click)="showStandardPicker.set(!showStandardPicker())">
        {{ t('clay.workspace.addFromStandard') }}
      </button>
      <button type="button" class="btn btn-light border btn-sm" (click)="showReclaimMix.set(!showReclaimMix())">
        {{ t('clay.workspace.reclaimMixBtn') }}
      </button>
      <a class="btn btn-light border btn-sm" routerLink="/blends" [queryParams]="{ kind: 'clay' }">
        {{ t('clay.workspace.openBlends') }}
      </a>
      <a class="btn btn-light border btn-sm" routerLink="/import" [queryParams]="{ kind: 'clay' }">
        {{ t('clay.workspace.openImport') }}
      </a>
      <a class="btn btn-light border btn-sm" routerLink="/clays">
        {{ t('clay.directory.crumb') }}
      </a>
    </div>

    @if (showStandardPicker()) {
      <section class="panel no-print" aria-labelledby="clay-std-pick-heading">
        <div class="section-head">
          <h2 id="clay-std-pick-heading" class="h5 mb-0">{{ t('clay.workspace.standardPickerHeading') }}</h2>
          <button type="button" class="btn btn-light btn-sm" (click)="showStandardPicker.set(false)">
            {{ t('clay.actions.close') }}
          </button>
        </div>
        <div>
          <gc-clay-picker
            [standardClays]="standardClays"
            [allowCustom]="true"
            inputId="clay-ws-std-search"
            (picked)="copyFromStandard($event)"
            (createCustom)="startCustomNamed($event)"
          />
        </div>
      </section>
    }

    @if (showReclaimMix()) {
      <section class="panel no-print" aria-labelledby="reclaim-mix-heading">
        <div class="section-head">
          <h2 id="reclaim-mix-heading" class="h5 mb-0">{{ t('clay.workspace.reclaimMixHeading') }}</h2>
          <button type="button" class="btn btn-light btn-sm" (click)="showReclaimMix.set(false)">
            {{ t('clay.actions.close') }}
          </button>
        </div>
        <p class="small muted">{{ t('clay.workspace.reclaimMixLead') }}</p>
        <div class="grid-3">
          <div>
            <label class="form-label" for="mix-a">{{ t('clay.workspace.mixClayA') }}</label>
            <select id="mix-a" class="form-select" [ngModel]="mixAId()" (ngModelChange)="mixAId.set($event)">
              <option value="">—</option>
              @for (c of allMixChoices(); track c.key) {
                <option [value]="c.key">{{ c.label }}</option>
              }
            </select>
          </div>
          <div>
            <label class="form-label" for="mix-b">{{ t('clay.workspace.mixClayB') }}</label>
            <select id="mix-b" class="form-select" [ngModel]="mixBId()" (ngModelChange)="mixBId.set($event)">
              <option value="">—</option>
              @for (c of allMixChoices(); track c.key) {
                <option [value]="c.key">{{ c.label }}</option>
              }
            </select>
          </div>
          <div>
            <label class="form-label" for="mix-pct">{{
              t('clay.workspace.mixPercentA', { pct: mixPercentA() })
            }}</label>
            <input
              id="mix-pct"
              type="range"
              min="5"
              max="95"
              step="5"
              class="form-range"
              [ngModel]="mixPercentA()"
              (ngModelChange)="mixPercentA.set(+$event)"
            />
          </div>
        </div>
        @if (reclaimEstimate(); as est) {
          <div>
            <p>
              <strong>{{ est.name }}</strong>
              @if (est.shrinkage !== null) {
                · {{ t('clay.sheet.totalShrinkage') }}: {{ fixed(est.shrinkage, 1) }}%
              }
              @if (est.absorption !== null) {
                · {{ t('clay.sheet.absorption') }}: {{ fixed(est.absorption, 1) }}%
              }
            </p>
            <p class="small muted">{{ t('clay.workspace.reclaimEstimateNote') }}</p>
            <button type="button" class="btn btn-primary btn-sm" (click)="useReclaimEstimate()">
              {{ t('clay.workspace.useReclaimMix') }}
            </button>
          </div>
        }
      </section>
    }

    <div class="clay-layout">
      <aside class="panel clay-sidebar no-print" aria-labelledby="my-clays-heading">
        <h2 id="my-clays-heading" class="h5">{{ t('clay.workspace.myClays', { count: myClays().length }) }}</h2>
        <label class="visually-hidden" for="my-clays-filter">{{ t('clay.workspace.filterMyClays') }}</label>
        <input
          id="my-clays-filter"
          type="search"
          class="form-control form-control-sm"
          [placeholder]="t('clay.workspace.filterMyClays')"
          [ngModel]="listFilter()"
          (ngModelChange)="listFilter.set($event)"
        />
        @if (filteredMyClays().length === 0) {
          <p class="small muted">{{ t('clay.workspace.noClaysYet') }}</p>
        } @else {
          <ul class="my-clays-list">
            @for (item of filteredMyClays(); track item._id || item.name) {
              <li>
                <button
                  type="button"
                  class="my-clay-btn"
                  [class.active]="item._id && item._id === draft()._id"
                  (click)="selectClay(item)"
                >
                  <span class="my-clay-name">{{ item.name }}</span>
                  <span class="small muted">
                    {{ item.bodyClass ? classLabel(item.bodyClass) : kindLabel(item.kind) }}
                    @if (firingLabelOf(item); as fl) {
                      · {{ fl }}
                    }
                  </span>
                </button>
              </li>
            }
          </ul>
        }
      </aside>

      <div class="clay-main">
        <!-- TIER 1: Profile + Sizing + Quick Boil Check + Tested Glazes -->
        <section class="panel" aria-labelledby="clay-profile-heading">
          <div class="section-head">
            <h2 id="clay-profile-heading" class="h4 mb-0">
              {{ draft()._id ? draft().name : t('clay.workspace.newClayHeading') }}
            </h2>
            <div class="btn-row no-print">
              <button
                id="clay-save-btn"
                type="button"
                class="btn btn-primary btn-sm"
                [disabled]="saving.active()"
                (click)="save()"
              >
                {{ t('clay.actions.save') }}
              </button>
              <button type="button" class="btn btn-light border btn-sm" (click)="printTicket()">
                {{ t('recipe.print.print') }}
              </button>
              @if (draft()._id) {
                <button
                  type="button"
                  class="btn btn-outline-danger btn-sm"
                  [disabled]="removing.active()"
                  (click)="removeCurrent()"
                >
                  {{ t('clay.actions.delete') }}
                </button>
              }
            </div>
          </div>

          <div class="grid-3">
            <div>
              <label class="form-label" for="clay-name">{{ t('clay.fields.name') }} *</label>
              <input
                id="clay-name"
                type="text"
                class="form-control"
                [ngModel]="draft().name"
                (ngModelChange)="patch({ name: $event })"
                [placeholder]="t('clay.workspace.namePlaceholder')"
              />
            </div>
            <div>
              <label class="form-label" for="clay-kind">{{ t('clay.fields.kind') }}</label>
              <select
                id="clay-kind"
                class="form-select"
                [ngModel]="draft().kind || 'clay body'"
                (ngModelChange)="patch({ kind: $event })"
              >
                @for (opt of clayKinds; track opt.value) {
                  <option [value]="opt.value">{{ kindLabel(opt.value) }}</option>
                }
              </select>
            </div>
            <div>
              <label class="form-label" for="clay-class">{{ t('clay.fields.bodyClass') }}</label>
              <select
                id="clay-class"
                class="form-select"
                [ngModel]="draft().bodyClass || ''"
                (ngModelChange)="patch({ bodyClass: $event || undefined })"
              >
                <option value="">—</option>
                @for (opt of bodyClasses; track opt.value) {
                  <option [value]="opt.value">{{ classLabel(opt.value) }}</option>
                }
              </select>
            </div>
            <div>
              <label class="form-label" for="clay-forming">{{ t('clay.fields.forming') }}</label>
              <select
                id="clay-forming"
                class="form-select"
                [ngModel]="draft().forming || ''"
                (ngModelChange)="patch({ forming: $event || undefined })"
              >
                <option value="">—</option>
                @for (opt of formingMethods; track opt.value) {
                  <option [value]="opt.value">{{ formingLabel(opt.value) }}</option>
                }
              </select>
            </div>
            <div>
              <label class="form-label" for="clay-maker">{{ t('clay.fields.manufacturer') }}</label>
              <input
                id="clay-maker"
                type="text"
                class="form-control"
                [ngModel]="draft().manufacturer || ''"
                (ngModelChange)="patch({ manufacturer: $event || undefined })"
              />
            </div>
            <div>
              <label class="form-label" for="clay-color">{{ t('clay.fields.color') }}</label>
              <input
                id="clay-color"
                type="text"
                class="form-control"
                [ngModel]="draft().color || ''"
                (ngModelChange)="patch({ color: $event || undefined })"
              />
            </div>
            <div>
              <label class="form-label" for="clay-grog">{{ t('clay.fields.grog') }}</label>
              <input
                id="clay-grog"
                type="text"
                class="form-control"
                [ngModel]="draft().grog || ''"
                (ngModelChange)="patch({ grog: $event || undefined })"
              />
            </div>
            <div>
              <label class="form-label" for="clay-cone-low">{{ t('clay.workspace.coneLow') }}</label>
              <input
                id="clay-cone-low"
                type="text"
                class="form-control"
                [ngModel]="draft().firedAt?.low || ''"
                (ngModelChange)="patchFiredAt('low', $event)"
                placeholder="5"
              />
            </div>
            <div>
              <label class="form-label" for="clay-cone-high">{{ t('clay.workspace.coneHigh') }}</label>
              <input
                id="clay-cone-high"
                type="text"
                class="form-control"
                [ngModel]="draft().firedAt?.high || ''"
                (ngModelChange)="patchFiredAt('high', $event)"
                placeholder="6"
              />
            </div>
          </div>

          <div class="grid-4">
            <div>
              <label class="form-label" for="clay-sheet-shrink">{{ t('clay.sheet.totalShrinkage') }} (%)</label>
              <input
                id="clay-sheet-shrink"
                type="number"
                step="0.1"
                class="form-control"
                [ngModel]="draft().sheet?.totalShrinkage ?? ''"
                (ngModelChange)="patchSheet('totalShrinkage', $event)"
              />
            </div>
            <div>
              <label class="form-label" for="clay-sheet-dry">{{ t('clay.sheet.dryingShrinkage') }} (%)</label>
              <input
                id="clay-sheet-dry"
                type="number"
                step="0.1"
                class="form-control"
                [ngModel]="draft().sheet?.dryingShrinkage ?? ''"
                (ngModelChange)="patchSheet('dryingShrinkage', $event)"
              />
            </div>
            <div>
              <label class="form-label" for="clay-sheet-abs">{{ t('clay.sheet.absorption') }} (%)</label>
              <input
                id="clay-sheet-abs"
                type="number"
                step="0.1"
                class="form-control"
                [ngModel]="draft().sheet?.absorption ?? ''"
                (ngModelChange)="patchSheet('absorption', $event)"
              />
            </div>
            <div>
              <label class="form-label" for="clay-target-abs">{{ t('clay.workspace.targetAbsMax') }} (%)</label>
              <input
                id="clay-target-abs"
                type="number"
                step="0.1"
                class="form-control"
                [ngModel]="draft().targets?.absorption?.max ?? ''"
                (ngModelChange)="patchTargetAbsMax($event)"
                placeholder="2.0"
              />
            </div>
          </div>

          <div class="form-check">
            <input
              id="clay-high-iron"
              type="checkbox"
              class="form-check-input"
              [ngModel]="!!draft().highIronOrMn"
              (ngModelChange)="patch({ highIronOrMn: $event || undefined })"
            />
            <label class="form-check-label" for="clay-high-iron">{{ t('clay.workspace.highIronLabel') }}</label>
          </div>

          <div>
            <label class="form-label" for="clay-notes">{{ t('clay.fields.notes') }}</label>
            <textarea
              id="clay-notes"
              rows="2"
              class="form-control"
              [ngModel]="draft().notes || ''"
              (ngModelChange)="patch({ notes: $event || undefined })"
            ></textarea>
          </div>
        </section>

        <!-- Throwing & Lid Sizing + Quick 2-Weight Boil Check -->
        <div class="grid-2 no-print">
          <section class="panel" aria-labelledby="ws-sizing-heading">
            <h3 id="ws-sizing-heading" class="h5">{{ t('clay.workspace.sizingHeading') }}</h3>
            @if (effectiveShrinkage(); as eff) {
              <p class="small muted">
                {{
                  t(eff.source === 'measured' ? 'clay.workspace.shrinkFromBars' : 'clay.workspace.shrinkFromSheet', {
                    rate: fixed(eff.rate, 2)
                  })
                }}
              </p>
              <div class="grid-2">
                <div>
                  <label class="form-label" for="ws-target-fired">{{ t('clay.info.targetFiredCm') }}</label>
                  <input
                    id="ws-target-fired"
                    type="number"
                    step="0.5"
                    min="0"
                    class="form-control form-control-sm"
                    [ngModel]="sizeFired()"
                    (ngModelChange)="sizeFired.set(+$event)"
                  />
                  @if (wsWet() !== null) {
                    <p class="small mb-0">
                      <strong>{{ fixed(wsWet()!, 2) }} cm</strong>
                    </p>
                  }
                </div>
                <div>
                  <label class="form-label" for="ws-lid-gallery">{{ t('clay.workspace.lidFiredCm') }}</label>
                  <input
                    id="ws-lid-gallery"
                    type="number"
                    step="0.5"
                    min="0"
                    class="form-control form-control-sm"
                    [ngModel]="lidFired()"
                    (ngModelChange)="lidFired.set(+$event)"
                  />
                  @if (wsLid(); as lid) {
                    <p class="small mb-0">
                      {{
                        t('clay.workspace.lidResult', { gallery: fixed(lid.galleryWet, 2), lid: fixed(lid.lidWet, 2) })
                      }}
                    </p>
                  }
                </div>
              </div>
            } @else {
              <p class="small muted mb-0">{{ t('clay.workspace.noShrinkageYet') }}</p>
            }
          </section>

          <section class="panel" aria-labelledby="ws-boil-heading">
            <h3 id="ws-boil-heading" class="h5">{{ t('clay.workspace.quickBoilHeading') }}</h3>
            <div class="grid-3">
              <div>
                <label class="form-label" for="boil-cone">{{ t('clay.sheet.cone') }}</label>
                <input
                  id="boil-cone"
                  type="text"
                  class="form-control form-control-sm"
                  [ngModel]="boilCone()"
                  (ngModelChange)="boilCone.set($event)"
                  placeholder="6"
                />
              </div>
              <div>
                <label class="form-label" for="boil-dry">{{ t('clay.vitrification.dryWeight') }}</label>
                <input
                  id="boil-dry"
                  type="number"
                  step="0.1"
                  min="0"
                  class="form-control form-control-sm"
                  [ngModel]="boilDry()"
                  (ngModelChange)="boilDry.set(+$event)"
                />
              </div>
              <div>
                <label class="form-label" for="boil-wet">{{ t('clay.vitrification.boiledWeight') }}</label>
                <input
                  id="boil-wet"
                  type="number"
                  step="0.1"
                  min="0"
                  class="form-control form-control-sm"
                  [ngModel]="boilSoaked()"
                  (ngModelChange)="boilSoaked.set(+$event)"
                />
              </div>
            </div>
            @if (boilAbsorption() !== null) {
              <p>
                <strong>{{ fixed(boilAbsorption()!, 2) }}%</strong> {{ t('clay.sheet.absorption') }}
              </p>
              <button type="button" class="btn btn-light border btn-sm" (click)="logBoilAsBar()">
                {{ t('clay.workspace.logBoilAsBar') }}
              </button>
            }
          </section>
        </div>

        <!-- Glazes Tested on This Clay -->
        <section class="panel" aria-labelledby="ws-glazes-heading">
          <h3 id="ws-glazes-heading" class="h5">{{ t('clay.workspace.testedGlazesHeading') }}</h3>
          @if (testedGlazes().length === 0) {
            <p class="small muted mb-0">{{ t('clay.workspace.noTestedGlazes') }}</p>
          } @else {
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{{ t('clay.workspace.glazeCol') }}</th>
                    <th scope="col">{{ t('clay.sheet.cone') }}</th>
                    <th scope="col">{{ t('clay.workspace.fitResultCol') }}</th>
                    <th scope="col">{{ t('clay.workspace.fitTestCol') }}</th>
                    <th scope="col">{{ t('clay.fields.notes') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (hit of testedGlazes(); track $index) {
                    <tr>
                      <td>
                        <a routerLink="/recipe" [queryParams]="{ id: hit.recipeId }">{{ hit.title }}</a>
                      </td>
                      <td>{{ hit.cone }} {{ hit.atmosphere || '' }}</td>
                      <td>{{ fitResultLabel(hit.fitResult) || '—' }}</td>
                      <td>{{ fitTestLabel(hit.fitTest) || '—' }}</td>
                      <td>{{ hit.notes || '—' }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        </section>

        <!-- TIER 2: SHAB / ASTM C373 Test Bars & Vitrification Curve -->
        <details class="panel" [open]="barsOpen()">
          <summary class="tier-summary">
            {{ t('clay.workspace.tier2Heading', { count: (draft().bars || []).length }) }}
          </summary>
          <div>
            <button type="button" class="btn btn-light border btn-sm no-print" (click)="addBar()">
              {{ t('clay.workspace.addBar') }}
            </button>
            @if ((draft().bars || []).length) {
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ t('clay.sheet.cone') }}</th>
                      <th scope="col">{{ t('clay.vitrification.wetMark') }}</th>
                      <th scope="col">{{ t('clay.vitrification.dryMark') }}</th>
                      <th scope="col">{{ t('clay.vitrification.firedMark') }}</th>
                      <th scope="col">{{ t('clay.vitrification.dryWeight') }}</th>
                      <th scope="col">{{ t('clay.vitrification.boiledWeight') }}</th>
                      <th scope="col">{{ t('clay.vitrification.suspendedWeight') }}</th>
                      <th scope="col">{{ t('clay.workspace.firingLogCol') }}</th>
                      <th scope="col" class="num">{{ t('clay.sheet.totalShrinkage') }}</th>
                      <th scope="col" class="num">{{ t('clay.sheet.absorption') }}</th>
                      <th scope="col" class="no-print"></th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (bar of draft().bars || []; track $index) {
                      @let res = computeBar(bar);
                      <tr>
                        <td>
                          <input
                            type="text"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.cone || ''"
                            (ngModelChange)="updateBar($index, { cone: $event })"
                            placeholder="6"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.5"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.mark ?? ''"
                            (ngModelChange)="updateBarNum($index, 'mark', $event)"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.1"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.dry ?? ''"
                            (ngModelChange)="updateBarNum($index, 'dry', $event)"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.1"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.fired ?? ''"
                            (ngModelChange)="updateBarNum($index, 'fired', $event)"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.1"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.firedWeight ?? ''"
                            (ngModelChange)="updateBarNum($index, 'firedWeight', $event)"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.1"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.soakedWeight ?? ''"
                            (ngModelChange)="updateBarNum($index, 'soakedWeight', $event)"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.1"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="bar.suspendedWeight ?? ''"
                            (ngModelChange)="updateBarNum($index, 'suspendedWeight', $event)"
                          />
                        </td>
                        <td>
                          <select
                            class="form-select form-select-sm cell-md"
                            [ngModel]="bar.firingId || ''"
                            (ngModelChange)="updateBar($index, { firingId: $event || undefined })"
                          >
                            <option value="">—</option>
                            @for (f of firings(); track f._id) {
                              <option [value]="f._id">{{ f.title || f.date || f._id }}</option>
                            }
                          </select>
                        </td>
                        <td class="num">
                          {{ res.totalShrinkage !== undefined ? fixed(res.totalShrinkage, 2) + '%' : '—' }}
                        </td>
                        <td class="num">
                          {{ res.absorption !== undefined ? fixed(res.absorption, 2) + '%' : '—' }}
                        </td>
                        <td class="no-print">
                          <button type="button" class="btn btn-link btn-sm text-danger p-0" (click)="removeBar($index)">
                            ×
                          </button>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            }

            @if (vitrificationPoints().length) {
              <div>
                <h4 class="h6">{{ t('clay.workspace.vitrificationSummary') }}</h4>
                @if (maturity(); as mat) {
                  <p class="small">
                    <strong>{{ t('clay.workspace.maturityWindow', { low: mat.low, high: mat.high }) }}</strong>
                  </p>
                }
                <div class="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">{{ t('clay.sheet.cone') }}</th>
                        <th scope="col" class="num">{{ t('clay.workspace.barsCount') }}</th>
                        <th scope="col" class="num">{{ t('clay.sheet.totalShrinkage') }}</th>
                        <th scope="col" class="num">{{ t('clay.sheet.absorption') }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (pt of vitrificationPoints(); track pt.cone) {
                        <tr>
                          <th scope="row">Cone {{ pt.cone }}</th>
                          <td class="num">{{ pt.firings }}</td>
                          <td class="num">{{ pt.shrinkage !== undefined ? fixed(pt.shrinkage, 2) + '%' : '—' }}</td>
                          <td class="num">{{ pt.absorption !== undefined ? fixed(pt.absorption, 2) + '%' : '—' }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            }
          </div>
        </details>

        <!-- TIER 3: Optional Body / Slip Recipe, Chemistry, Water/SG & Share Link -->
        <details class="panel" [open]="recipeOpen()">
          <summary class="tier-summary">
            {{ t('clay.workspace.tier3Heading') }}
          </summary>
          <div>
            @if (isSlipOrEngobe()) {
              <div class="mb-3">
                <label class="form-label" for="clay-base-clay">{{ t('clay.workspace.baseClayLabel') }}</label>
                <select
                  id="clay-base-clay"
                  class="form-select"
                  [ngModel]="draft().baseClay?.clayId || draft().baseClay?.clayUuid || ''"
                  (ngModelChange)="setBaseClay($event)"
                >
                  <option value="">—</option>
                  @for (c of myClays(); track c._id) {
                    @if (c._id && c._id !== draft()._id) {
                      <option [value]="c._id">{{ c.name }}</option>
                    }
                  }
                </select>
              </div>
            }

            <div class="section-head">
              <h4 class="h6 mb-0">{{ t('clay.workspace.materialsHeading') }}</h4>
              <div class="batch-row no-print">
                <label class="small muted" for="clay-batch-g">{{ t('clay.workspace.batchGrams') }}</label>
                <input
                  id="clay-batch-g"
                  type="number"
                  min="0"
                  step="100"
                  class="form-control form-control-sm cell-sm"
                  [ngModel]="batchGrams()"
                  (ngModelChange)="batchGrams.set(+$event)"
                />
              </div>
            </div>

            <div class="add-mat-row no-print">
              <select
                class="form-select form-select-sm"
                [ngModel]="pickedMaterialName()"
                (ngModelChange)="pickedMaterialName.set($event)"
              >
                <option value="">{{ t('clay.workspace.chooseMaterial') }}</option>
                @for (m of availableMaterials(); track m._id || m.name) {
                  <option [value]="m.name">{{ m.name }}</option>
                }
              </select>
              <button
                type="button"
                class="btn btn-light border btn-sm"
                [disabled]="!pickedMaterialName()"
                (click)="addMaterialLine()"
              >
                {{ t('clay.workspace.addMaterial') }}
              </button>
            </div>

            @if ((draft().materials || []).length) {
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ t('clay.workspace.materialCol') }}</th>
                      <th scope="col" class="num">{{ t('clay.workspace.partsCol') }}</th>
                      @if (batchGrams() > 0) {
                        <th scope="col" class="num">{{ t('clay.workspace.gramsCol') }}</th>
                      }
                      <th scope="col" class="no-print"></th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (line of draft().materials || []; track $index) {
                      <tr>
                        <td>{{ line.name }}</td>
                        <td class="num">
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            class="form-control form-control-sm cell-xs"
                            [ngModel]="line.amount"
                            (ngModelChange)="updateMaterialAmount($index, $event)"
                          />
                        </td>
                        @if (batchGrams() > 0) {
                          <td class="num">{{ scaledGrams(line.amount) }} g</td>
                        }
                        <td class="no-print">
                          <button
                            type="button"
                            class="btn btn-link btn-sm text-danger p-0"
                            (click)="removeMaterial($index)"
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    }
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row">{{ t('recipe.print.total') }}</th>
                      <td class="num">{{ fixed(materialTotal(), 1) }}</td>
                      @if (batchGrams() > 0) {
                        <td class="num">{{ batchGrams() }} g</td>
                      }
                      <td class="no-print"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            }

            @if (bodyChemistry(); as chem) {
              <div>
                <h4 class="h6">{{ t('clay.workspace.chemistryHeading') }}</h4>
                <p class="small">
                  @if (chem.siAlRatio !== null) {
                    <span>SiO₂:Al₂O₃ {{ fixed(chem.siAlRatio, 2) }} · </span>
                  }
                  <span>LOI {{ fixed(chem.loi, 1) }}% · </span>
                  <span>Fe₂O₃ + TiO₂ {{ fixed(chem.ironTitania, 2) }}%</span>
                </p>
                <div class="oxide-chips">
                  @for (row of chem.percent; track row[0]) {
                    <span class="oxide-chip" translate="no"> {{ formatFormula(row[0]) }} {{ fixed(row[1], 1) }}% </span>
                  }
                </div>
                @if (makeup(); as mk) {
                  <p class="small muted">
                    {{
                      t('clay.workspace.makeupLine', {
                        plastic: fixed(mk.plastic, 0),
                        nonPlastic: fixed(mk.nonPlastic, 0),
                        silica: fixed(mk.silica, 0)
                      })
                    }}
                  </p>
                }
                @if (checks().length) {
                  <ul class="small mb-0">
                    @for (w of checks(); track w.code) {
                      <li>{{ w.message }}</li>
                    }
                  </ul>
                }
              </div>
            }

            <!-- Water & Slip SG -->
            <div>
              <h4 class="h6">{{ t('clay.workspace.waterHeading') }}</h4>
              <div class="grid-3">
                <div>
                  <label class="form-label" for="clay-water-amt">{{ t('clay.workspace.waterAmount') }}</label>
                  <input
                    id="clay-water-amt"
                    type="number"
                    step="0.5"
                    min="0"
                    class="form-control form-control-sm"
                    [ngModel]="draft().water?.amount ?? ''"
                    (ngModelChange)="patchWater('amount', $event)"
                  />
                </div>
                <div>
                  <label class="form-label" for="clay-water-basis">{{ t('clay.workspace.waterBasis') }}</label>
                  <select
                    id="clay-water-basis"
                    class="form-select form-select-sm"
                    [ngModel]="draft().water?.basis || 'dry'"
                    (ngModelChange)="patchWaterBasis($event)"
                  >
                    @for (b of waterBases; track b.value) {
                      <option [value]="b.value">{{ waterBasisLabel(b.value) }}</option>
                    }
                  </select>
                </div>
                <div>
                  <label class="form-label" for="clay-sg-target">{{ t('clay.workspace.sgTarget') }}</label>
                  <input
                    id="clay-sg-target"
                    type="number"
                    step="0.01"
                    min="1.05"
                    max="2.1"
                    class="form-control form-control-sm"
                    [ngModel]="draft().sgTarget ?? ''"
                    (ngModelChange)="patchSgTarget($event)"
                    placeholder="1.75"
                  />
                </div>
              </div>
              @if (waterSummary(); as ws) {
                <p class="small muted mb-0">{{ ws }}</p>
              }

              <div class="no-print">
                <button type="button" class="btn btn-light border btn-sm" (click)="addSlipStep()">
                  {{ t('clay.workspace.addSlipStep') }}
                </button>
                @if ((draft().slipSteps || []).length) {
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{{ t('clay.workspace.stepDate') }}</th>
                          <th scope="col">{{ t('clay.workspace.stepDefloc') }}</th>
                          <th scope="col">{{ t('clay.workspace.stepWater') }}</th>
                          <th scope="col">{{ t('clay.workspace.stepSg') }}</th>
                          <th scope="col">{{ t('clay.fields.notes') }}</th>
                          <th scope="col"></th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (step of draft().slipSteps || []; track $index) {
                          <tr>
                            <td>
                              <input
                                type="date"
                                class="form-control form-control-sm"
                                [ngModel]="step.date || ''"
                                (ngModelChange)="updateSlipStep($index, { date: $event })"
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                step="0.1"
                                class="form-control form-control-sm cell-xs"
                                [ngModel]="step.deflocculant ?? ''"
                                (ngModelChange)="updateSlipStepNum($index, 'deflocculant', $event)"
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                step="1"
                                class="form-control form-control-sm cell-xs"
                                [ngModel]="step.water ?? ''"
                                (ngModelChange)="updateSlipStepNum($index, 'water', $event)"
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                step="0.01"
                                class="form-control form-control-sm cell-xs"
                                [ngModel]="step.sg ?? ''"
                                (ngModelChange)="updateSlipStepNum($index, 'sg', $event)"
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                class="form-control form-control-sm"
                                [ngModel]="step.notes || ''"
                                (ngModelChange)="updateSlipStep($index, { notes: $event })"
                              />
                            </td>
                            <td>
                              <button
                                type="button"
                                class="btn btn-link btn-sm text-danger p-0"
                                (click)="removeSlipStep($index)"
                              >
                                ×
                              </button>
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                  @if (slipTotalsSummary(); as st) {
                    <p class="small muted mb-0">{{ st }}</p>
                  }
                }
              </div>
            </div>

            <!-- Read-only Share Link (ADR 0020: secret stays in # fragment) -->
            @if (draft()._id && !auth.shownTrial()) {
              <div class="mt-4 no-print">
                <h4 class="h6">{{ t('clay.workspace.shareHeading') }}</h4>
                @if (shareUrl()) {
                  <p class="small">
                    <a [href]="shareUrl()" target="_blank" rel="noopener noreferrer">{{ shareUrl() }}</a>
                  </p>
                }
                <div class="btn-row">
                  <button
                    type="button"
                    class="btn btn-light border btn-sm"
                    [disabled]="sharing.active()"
                    (click)="createShareLink()"
                  >
                    {{ t(shareStatus()?.shared ? 'clay.workspace.replaceShare' : 'clay.workspace.createShare') }}
                  </button>
                  @if (shareStatus()?.shared) {
                    <button
                      type="button"
                      class="btn btn-outline-danger btn-sm"
                      [disabled]="sharing.active()"
                      (click)="stopShareLink()"
                    >
                      {{ t('clay.workspace.stopShare') }}
                    </button>
                  }
                </div>
              </div>
            }
          </div>
        </details>
      </div>
    </div>
  </ng-container>`,
  styles: `
    .clay-toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 1rem;
    }
    .clay-layout {
      display: grid;
      grid-template-columns: 16rem minmax(0, 1fr);
      gap: 1rem;
      align-items: start;
    }
    @media (max-width: 820px) {
      .clay-layout {
        grid-template-columns: 1fr;
      }
    }
    .my-clays-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      max-height: 36rem;
      overflow-y: auto;
    }
    .my-clay-btn {
      width: 100%;
      text-align: start;
      border: 1px solid var(--gc-border);
      background: var(--gc-surface);
      color: var(--gc-text);
      border-radius: 0.375rem;
      padding: 0.4rem 0.6rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
    }
    .my-clay-btn.active {
      border-color: var(--gc-primary);
      background: color-mix(in srgb, var(--gc-primary) 10%, var(--gc-surface));
    }
    .my-clay-name {
      font-weight: 600;
    }
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 0.75rem;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
      gap: 0.75rem;
    }
    .grid-4 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
      gap: 0.75rem;
    }
    .tier-summary {
      cursor: pointer;
      font-weight: 600;
    }
    .cell-xs {
      width: 5.2rem;
    }
    .cell-sm {
      width: 6.5rem;
    }
    .cell-md {
      min-width: 8rem;
    }
    .batch-row {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
    .add-mat-row {
      display: flex;
      gap: 0.5rem;
      max-width: 26rem;
    }
    .oxide-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }
    .oxide-chip {
      border: 1px solid var(--gc-border);
      border-radius: 999px;
      padding: 0.1rem 0.5rem;
      font-size: 0.8rem;
    }
  `
})
export class ClayPage implements OnInit, AsksBeforeLeaving {
  private readonly claysApi = inject(ClayService);
  private readonly api = inject(ApiResourceFactory);
  private readonly http = inject(HttpClient);
  private readonly apiBase = inject(API_BASE);
  private readonly route = inject(ActivatedRoute);
  private readonly pending = inject(PendingClayService);
  protected readonly auth = inject(AuthService);
  private readonly language = inject(PAGE_LANGUAGE);
  private readonly locale = inject(LocaleService);

  protected readonly standardClays = STANDARD_CLAYS;
  protected readonly clayKinds = RECIPE_TYPES.filter((r) => r.value !== 'glaze');
  protected readonly bodyClasses = BODY_CLASSES;
  protected readonly formingMethods = FORMING_METHODS;
  protected readonly waterBases = WATER_BASES;
  protected readonly fixed = fixed;
  protected readonly formatFormula = formatFormula;

  protected readonly notices = new Notices();
  protected readonly saving = new Busy();
  protected readonly removing = new Busy();
  protected readonly sharing = new Busy();

  protected readonly myClays = signal<Clay[]>([]);
  protected readonly recipes = signal<Recipe[]>([]);
  protected readonly firings = signal<Firing[]>([]);
  protected readonly availableMaterials = signal<Material[]>([]);
  protected readonly draft = signal<Clay>(emptyClay());
  protected readonly dirty = signal(false);

  protected readonly listFilter = signal('');
  protected readonly showStandardPicker = signal(false);
  protected readonly showReclaimMix = signal(false);

  protected readonly mixAId = signal('');
  protected readonly mixBId = signal('');
  protected readonly mixPercentA = signal(50);

  protected readonly sizeFired = signal(10);
  protected readonly lidFired = signal(10);
  protected readonly boilCone = signal('6');
  protected readonly boilDry = signal(100);
  protected readonly boilSoaked = signal(101.8);

  protected readonly batchGrams = signal(0);
  protected readonly pickedMaterialName = signal('');
  protected readonly shareStatus = signal<ShareStatus | null>(null);
  protected readonly shareUrl = signal('');

  protected readonly filteredMyClays = computed(() => {
    const q = this.listFilter().trim().toLowerCase();
    const list = this.myClays();
    if (!q) return list;
    return list.filter((c) =>
      [c.name, c.manufacturer, c.bodyClass, c.color, c.grog].some((s) => s?.toLowerCase().includes(q))
    );
  });

  protected readonly barsOpen = computed(() => (this.draft().bars?.length ?? 0) > 0);
  protected readonly recipeOpen = computed(
    () => (this.draft().materials?.length ?? 0) > 0 || (this.draft().kind && this.draft().kind !== 'clay body')
  );
  protected readonly isSlipOrEngobe = computed(() => {
    const k = this.draft().kind;
    return k === 'slip' || k === 'engobe' || k === 'casting slip' || k === 'terra sigillata';
  });

  protected readonly effectiveShrinkage = computed<{ rate: number; source: 'measured' | 'sheet' } | null>(() => {
    const measured = (this.draft().bars ?? [])
      .map((b) => barResults(b).totalShrinkage)
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
    if (measured.length) {
      const avg = measured.reduce((a, b) => a + b, 0) / measured.length;
      return { rate: avg, source: 'measured' };
    }
    const s = sheetTotalShrinkage(this.draft());
    return s !== null ? { rate: s, source: 'sheet' } : null;
  });

  protected readonly wsWet = computed(() => {
    const eff = this.effectiveShrinkage();
    return eff ? wetFromFired(this.sizeFired(), eff.rate) : null;
  });

  protected readonly wsLid = computed(() => {
    const eff = this.effectiveShrinkage();
    return eff ? lidWetSizes({ targetFired: this.lidFired(), clearance: 0.25, totalShrinkagePct: eff.rate }) : null;
  });

  protected readonly boilAbsorption = computed(() => {
    const dry = this.boilDry();
    const soaked = this.boilSoaked();
    if (!(dry > 0) || !(soaked >= dry)) return null;
    return ((soaked - dry) / dry) * 100;
  });

  protected readonly vitrificationPoints = computed(() => {
    const bars = (this.draft().bars ?? []).filter((b) => b.cone);
    const scale = this.draft().firedAt?.scale === 'sk' ? 'sk' : 'orton';
    return vitrification(
      bars.map((b) => ({ cone: b.cone, bar: b })),
      scale
    );
  });

  protected readonly maturity = computed(() => {
    const targets = this.draft().targets;
    const pts = this.vitrificationPoints();
    if (!pts.length || (!targets?.absorption && !targets?.shrinkage)) return null;
    return maturityRange(pts, targets);
  });

  protected readonly testedGlazes = computed<TestedGlazeHit[]>(() => {
    const d = this.draft();
    const id = d._id;
    const uuid = d.uuid;
    const stdUuid = d.standardUuid;
    const lowerName = d.name.trim().toLowerCase();
    if (!id && !uuid && !stdUuid && !lowerName) return [];
    const hits: TestedGlazeHit[] = [];
    for (const r of this.recipes()) {
      for (const cr of r.coneResults ?? []) {
        for (const fit of cr.clayFits ?? []) {
          const matches =
            (id && fit.clayId === id) ||
            (uuid && fit.clayUuid === uuid) ||
            (stdUuid && fit.clayUuid === stdUuid) ||
            (lowerName && fit.clayName?.trim().toLowerCase() === lowerName);
          if (matches && r._id) {
            hits.push({
              recipeId: r._id,
              title: r.title || translate('recipe.page.untitled'),
              cone: cr.cone,
              atmosphere: cr.atmosphere,
              fitResult: fit.fitResult,
              fitTest: fit.fitTest,
              notes: fit.notes
            });
          }
        }
      }
    }
    return hits;
  });

  protected readonly materialTotal = computed(() =>
    (this.draft().materials ?? []).reduce((sum, m) => sum + (Number(m.amount) || 0), 0)
  );

  protected readonly bodyChemistry = computed(() => {
    const mats = this.draft().materials ?? [];
    if (!mats.length || this.materialTotal() <= 0) return null;
    try {
      return calculateBody(
        mats.map((m) => ({ material: m, amount: Number(m.amount) || 0 })),
        { materials: this.availableMaterials() }
      );
    } catch {
      return null;
    }
  });

  protected readonly makeup = computed(() => {
    const mats = this.draft().materials ?? [];
    if (!mats.length) return null;
    return bodyMakeup(mats.map((m) => ({ material: m, amount: m.amount })));
  });

  protected readonly checks = computed(() => {
    const chem = this.bodyChemistry();
    const mk = this.makeup();
    if (!chem && !mk) return [];
    const dryShrink = Number(this.draft().sheet?.dryingShrinkage);
    return bodyChecks({
      bodyClass: this.draft().bodyClass || undefined,
      forming: this.draft().forming || undefined,
      isCastingSlip: this.draft().kind === 'casting slip',
      expansion: chem?.expansion ?? null,
      makeup: mk,
      dryingShrinkage: Number.isFinite(dryShrink) ? dryShrink : null
    });
  });

  protected readonly waterSummary = computed(() => {
    const d = this.draft();
    const parts: string[] = [];
    const solids = (d.materials ?? []).length ? bodySolidsSg(d.materials ?? []).sg : 2.6;
    const waterAmt = Number(d.water?.amount);
    if (d.water?.amount !== undefined && Number.isFinite(waterAmt) && waterAmt > 0) {
      const basis = d.water.basis ?? 'dry';
      const other = convertWaterBasis(waterAmt, basis);
      if (other !== null) {
        parts.push(
          basis === 'dry'
            ? `${fixed(waterAmt, 1)}% dry ≈ ${fixed(other, 1)}% wet`
            : `${fixed(waterAmt, 1)}% wet ≈ ${fixed(other, 1)}% dry`
        );
      }
      const dryWater = basis === 'dry' ? waterAmt : (other ?? waterAmt);
      const sg = sgFromWaterPer100(dryWater, solids);
      if (sg !== null) parts.push(`Est. SG ${fixed(sg, 2)}`);
    }
    if (d.sgTarget && d.sgTarget > 1) {
      const w = waterPer100(d.sgTarget, solids);
      if (w !== null) parts.push(`SG ${fixed(d.sgTarget, 2)} → ${fixed(w, 1)} g water / 100 g dry`);
    }
    const slipRange = d.kind ? SLIP_RANGES[d.kind] : undefined;
    if (slipRange?.sg?.min && slipRange.sg.max) {
      parts.push(`Typical ${d.kind} SG: ${slipRange.sg.min}–${slipRange.sg.max}`);
    }
    return parts.join(' · ');
  });

  protected readonly slipTotalsSummary = computed(() => {
    const steps = this.draft().slipSteps ?? [];
    if (!steps.length) return '';
    const totals = slipMixTotals(this.draft().water?.amount ?? 0, steps, this.batchGrams() || 100);
    const parts: string[] = [];
    if (totals.deflocculant) parts.push(`Deflocculant: ${fixed(totals.deflocculant.amount, 2)}`);
    if (totals.water) parts.push(`Total water: ${fixed(totals.water.amount, 1)}`);
    const first = steps[0]?.date;
    const last = steps.at(-1)?.date;
    if (first && last && first !== last) {
      const days = daysBetween(first, last);
      if (days !== null) parts.push(`${days} d`);
    }
    return parts.join(' · ');
  });

  protected readonly allMixChoices = computed(() => [
    ...this.myClays().map((c) => ({ key: 'my:' + (c._id || c.name), label: c.name, clay: c })),
    ...STANDARD_CLAYS.map((c) => ({
      key: 'std:' + (c.slug || c.name),
      label: translate('clay.workspace.standardClay', { name: c.name }),
      clay: c
    }))
  ]);

  protected readonly reclaimEstimate = computed(() => {
    const a = this.allMixChoices().find((x) => x.key === this.mixAId())?.clay;
    const b = this.allMixChoices().find((x) => x.key === this.mixBId())?.clay;
    if (!a || !b) return null;
    const pA = this.mixPercentA() / 100;
    const pB = 1 - pA;
    const sA = sheetTotalShrinkage(a);
    const sB = sheetTotalShrinkage(b);
    const aA = sheetAbsorption(a);
    const aB = sheetAbsorption(b);
    return {
      name: `${this.mixPercentA()}% ${a.name} + ${100 - this.mixPercentA()}% ${b.name}`,
      bodyClass: a.bodyClass ?? b.bodyClass,
      firedAt: a.firedAt ?? b.firedAt,
      shrinkage: sA !== null && sB !== null ? sA * pA + sB * pB : null,
      absorption: aA !== null && aB !== null ? aA * pA + aB * pB : null
    };
  });

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.dirty()) event.preventDefault();
  }

  canLeave(): boolean {
    if (!this.dirty()) return true;
    return globalThis.confirm ? globalThis.confirm(translate('clay.workspace.unsavedConfirm')) : true;
  }

  async ngOnInit(): Promise<void> {
    const pendingDraft = this.pending.take();
    const idParam = this.route.snapshot.queryParamMap.get('id');

    const [myClays, myRecipes, myFirings, stdMats, myMats] = await Promise.all([
      this.claysApi.getAll().catch(() => [] as Clay[]),
      this.api
        .for<Recipe>('recipe')
        .getAll()
        .catch(() => [] as Recipe[]),
      this.api
        .for<Firing>('firing')
        .getAll()
        .catch(() => [] as Firing[]),
      this.api
        .for<Material>('materials')
        .getStandard()
        .catch(() => [] as Material[]),
      this.api
        .for<Material>('materials')
        .getAll()
        .catch(() => [] as Material[])
    ]);

    this.myClays.set(myClays);
    this.recipes.set(myRecipes);
    this.firings.set(myFirings);
    this.availableMaterials.set([...myMats, ...stdMats]);

    if (pendingDraft) {
      this.draft.set(cloneClay(pendingDraft));
      this.dirty.set(true);
    } else if (idParam) {
      const found = myClays.find((c) => c._id === idParam);
      if (found) {
        this.draft.set(cloneClay(found));
        void this.loadShareStatus(found._id!);
      }
    } else if (myClays.length) {
      this.draft.set(cloneClay(myClays[0]!));
      if (myClays[0]!._id) void this.loadShareStatus(myClays[0]!._id);
    }
  }

  protected readonly classLabel = bodyClassLabel;
  protected readonly kindLabel = clayKindLabel;
  protected readonly formingLabel = formingLabel;
  protected readonly waterBasisLabel = waterBasisLabel;
  protected readonly fitResultLabel = fitResultLabel;
  protected readonly fitTestLabel = fitTestLabel;

  protected firingLabelOf(clay: Clay): string {
    return clayFiringText(clay, readerOf(this.locale));
  }

  protected computeBar(bar: ClayBar) {
    return barResults(bar);
  }

  protected scaledGrams(amount: string | number | undefined): string {
    const total = this.materialTotal();
    const n = Number(amount) || 0;
    if (!(total > 0)) return '0';
    return fixed((n / total) * this.batchGrams(), 1);
  }

  protected selectClay(clay: Clay): void {
    if (!this.canLeave()) return;
    this.draft.set(cloneClay(clay));
    this.dirty.set(false);
    this.shareUrl.set('');
    this.shareStatus.set(null);
    if (clay._id) void this.loadShareStatus(clay._id);
  }

  protected newClay(): void {
    if (!this.canLeave()) return;
    this.draft.set(emptyClay());
    this.dirty.set(false);
    this.shareUrl.set('');
    this.shareStatus.set(null);
  }

  protected copyFromStandard(clay: Clay): void {
    const rest: Partial<Clay> = { ...clay, standardUuid: clay.uuid };
    delete rest._id;
    delete rest.ownedBy;
    delete rest.slug;
    this.draft.set(cloneClay(rest));
    this.dirty.set(true);
    this.showStandardPicker.set(false);
    this.shareUrl.set('');
    this.shareStatus.set(null);
  }

  protected startCustomNamed(name: string): void {
    this.draft.set(cloneClay({ name, kind: 'clay body' }));
    this.dirty.set(true);
    this.showStandardPicker.set(false);
  }

  protected useReclaimEstimate(): void {
    const est = this.reclaimEstimate();
    if (!est) return;
    this.draft.set(
      cloneClay({
        name: est.name,
        kind: 'clay body',
        bodyClass: est.bodyClass,
        firedAt: est.firedAt,
        sheet: {
          ...(est.shrinkage !== null ? { totalShrinkage: Number(est.shrinkage.toFixed(1)) } : {}),
          ...(est.absorption !== null ? { absorption: Number(est.absorption.toFixed(1)) } : {})
        }
      })
    );
    this.dirty.set(true);
    this.showReclaimMix.set(false);
  }

  protected patch(changes: Partial<Clay>): void {
    this.draft.update((d) => ({ ...d, ...changes }));
    this.dirty.set(true);
  }

  protected patchFiredAt(field: 'low' | 'high', value: string): void {
    this.draft.update((d) => ({
      ...d,
      firedAt: { scale: d.firedAt?.scale ?? 'orton', ...d.firedAt, [field]: value || undefined }
    }));
    this.dirty.set(true);
  }

  protected patchSheet(field: 'totalShrinkage' | 'dryingShrinkage' | 'absorption', value: string | number): void {
    const num = value === '' || value === null ? undefined : Number(value);
    this.draft.update((d) => ({
      ...d,
      sheet: { ...(d.sheet ?? {}), [field]: Number.isFinite(num) ? num : undefined }
    }));
    this.dirty.set(true);
  }

  protected patchTargetAbsMax(value: string | number): void {
    const num = value === '' || value === null ? undefined : Number(value);
    this.draft.update((d) => ({
      ...d,
      targets: {
        ...(d.targets ?? {}),
        absorption: Number.isFinite(num) ? { ...(d.targets?.absorption ?? {}), max: num } : undefined
      }
    }));
    this.dirty.set(true);
  }

  protected logBoilAsBar(): void {
    const dry = this.boilDry();
    const soaked = this.boilSoaked();
    if (!(dry > 0) || !(soaked >= dry)) return;
    const bar: ClayBar = {
      cone: this.boilCone().trim() || '6',
      firedWeight: dry,
      soakedWeight: soaked,
      date: localDate()
    };
    this.draft.update((d) => ({ ...d, bars: [...(d.bars ?? []), bar] }));
    this.dirty.set(true);
    this.notices.success(translate('clay.workspace.boilLogged'));
  }

  protected addBar(): void {
    const bar: ClayBar = { cone: this.draft().firedAt?.high || '6', mark: 100, date: localDate() };
    this.draft.update((d) => ({ ...d, bars: [...(d.bars ?? []), bar] }));
    this.dirty.set(true);
  }

  protected updateBar(index: number, changes: Partial<ClayBar>): void {
    this.draft.update((d) => ({
      ...d,
      bars: (d.bars ?? []).map((b, i) => (i === index ? { ...b, ...changes } : b))
    }));
    this.dirty.set(true);
  }

  protected updateBarNum(
    index: number,
    field: 'mark' | 'dry' | 'fired' | 'firedWeight' | 'soakedWeight' | 'suspendedWeight',
    raw: string | number
  ): void {
    const n = raw === '' || raw === null ? undefined : Number(raw);
    this.updateBar(index, { [field]: Number.isFinite(n) ? n : undefined });
  }

  protected removeBar(index: number): void {
    this.draft.update((d) => ({ ...d, bars: (d.bars ?? []).filter((_, i) => i !== index) }));
    this.dirty.set(true);
  }

  protected setBaseClay(id: string): void {
    const found = this.myClays().find((c) => c._id === id);
    this.patch({
      baseClay: found ? { clayId: found._id, clayUuid: found.uuid, name: found.name } : undefined
    });
  }

  protected addMaterialLine(): void {
    const name = this.pickedMaterialName();
    const mat = this.availableMaterials().find((m) => m.name === name);
    if (!mat) return;
    this.draft.update((d) => ({
      ...d,
      materials: [...(d.materials ?? []), { ...mat, amount: '0' }]
    }));
    this.pickedMaterialName.set('');
    this.dirty.set(true);
  }

  protected updateMaterialAmount(index: number, raw: string | number): void {
    const amount = raw === null || raw === undefined ? '' : String(raw);
    this.draft.update((d) => ({
      ...d,
      materials: (d.materials ?? []).map((m, i) => (i === index ? { ...m, amount } : m))
    }));
    this.dirty.set(true);
  }

  protected removeMaterial(index: number): void {
    this.draft.update((d) => ({ ...d, materials: (d.materials ?? []).filter((_, i) => i !== index) }));
    this.dirty.set(true);
  }

  protected patchWater(field: 'amount', raw: string | number): void {
    const n = raw === '' || raw === null ? undefined : Number(raw);
    this.draft.update((d) => ({
      ...d,
      water: Number.isFinite(n) ? { basis: d.water?.basis ?? 'dry', [field]: n } : undefined
    }));
    this.dirty.set(true);
  }

  protected patchWaterBasis(basis: WaterBasis): void {
    this.draft.update((d) => ({
      ...d,
      water: { ...(d.water ?? {}), basis }
    }));
    this.dirty.set(true);
  }

  protected patchSgTarget(raw: string | number): void {
    const n = raw === '' || raw === null ? undefined : Number(raw);
    this.patch({ sgTarget: Number.isFinite(n) ? n : undefined });
  }

  protected addSlipStep(): void {
    const step: SlipStep = { date: localDate() };
    this.draft.update((d) => ({ ...d, slipSteps: [...(d.slipSteps ?? []), step] }));
    this.dirty.set(true);
  }

  protected updateSlipStep(index: number, changes: Partial<SlipStep>): void {
    this.draft.update((d) => ({
      ...d,
      slipSteps: (d.slipSteps ?? []).map((s, i) => (i === index ? { ...s, ...changes } : s))
    }));
    this.dirty.set(true);
  }

  protected updateSlipStepNum(index: number, field: 'deflocculant' | 'water' | 'sg', raw: string | number): void {
    const n = raw === '' || raw === null ? undefined : Number(raw);
    this.updateSlipStep(index, { [field]: Number.isFinite(n) ? n : undefined });
  }

  protected removeSlipStep(index: number): void {
    this.draft.update((d) => ({ ...d, slipSteps: (d.slipSteps ?? []).filter((_, i) => i !== index) }));
    this.dirty.set(true);
  }

  protected save(): Promise<void> {
    return this.saving.run(async () => {
      const current = this.draft();
      if (!current.name.trim()) {
        this.notices.error(translate('clay.workspace.nameRequired'));
        return;
      }
      try {
        const saved = current._id
          ? await this.claysApi.update(current._id, current)
          : await this.claysApi.create(current);
        this.draft.set(cloneClay(saved));
        this.dirty.set(false);
        this.myClays.update((list) => {
          const exists = list.some((c) => c._id === saved._id);
          return exists ? list.map((c) => (c._id === saved._id ? saved : c)) : [saved, ...list];
        });
        this.notices.success(translate('clay.workspace.saved'));
      } catch (err) {
        this.notices.error(errorMessage(err, translate('clay.workspace.saveFailed')));
      }
    });
  }

  protected removeCurrent(): Promise<void> {
    return this.removing.run(async () => {
      const current = this.draft();
      if (!current._id) return;
      try {
        await this.claysApi.remove(current);
        this.myClays.update((list) => list.filter((c) => c._id !== current._id));
        const next = this.myClays()[0];
        this.draft.set(next ? cloneClay(next) : emptyClay());
        this.dirty.set(false);
        this.shareUrl.set('');
        this.shareStatus.set(null);
        this.notices.success(translate('clay.workspace.trashed'));
      } catch (err) {
        this.notices.error(errorMessage(err, translate('clay.workspace.deleteFailed')));
      }
    });
  }

  private async loadShareStatus(id: string): Promise<void> {
    if (this.auth.shownTrial()) return;
    try {
      const status = await firstValueFrom(this.http.get<ShareStatus>(`${this.apiBase}/share/clay/${id}`));
      this.shareStatus.set(status);
    } catch {
      this.shareStatus.set(null);
    }
  }

  protected createShareLink(): Promise<void> {
    return this.sharing.run(async () => {
      const id = this.draft()._id;
      if (!id) return;
      try {
        const res = await firstValueFrom(
          this.http.post<ShareStatus>(`${this.apiBase}/share/clay/${id}`, { includeNotes: true })
        );
        this.shareStatus.set({ shared: true, createdAt: res.createdAt, includeNotes: res.includeNotes });
        if (res.secret) {
          const prefix = languagePrefix(this.language);
          const origin = globalThis.location?.origin ?? '';
          this.shareUrl.set(`${origin}${prefix}/shared?kind=clay#${res.secret}`);
        }
      } catch (err) {
        this.notices.error(errorMessage(err, translate('clay.workspace.shareFailed')));
      }
    });
  }

  protected stopShareLink(): Promise<void> {
    return this.sharing.run(async () => {
      const id = this.draft()._id;
      if (!id) return;
      try {
        await firstValueFrom(this.http.delete(`${this.apiBase}/share/clay/${id}`));
        this.shareStatus.set({ shared: false });
        this.shareUrl.set('');
      } catch (err) {
        this.notices.error(errorMessage(err, translate('clay.workspace.shareFailed')));
      }
    });
  }

  protected printTicket(): void {
    globalThis.print?.();
  }
}
