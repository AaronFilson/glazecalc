import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { barResults, bodyMakeup, calculateBody } from '../../../../lib/body';
import { formatFormula } from '../../../../lib/chemistry';
import { MaterialInput } from '../../../../lib/chemistry';
import type { FiringBand } from '../../../../lib/recipe/limits';
import { API_BASE } from '../../core/api-base';
import { ApiResourceFactory } from '../../core/api-resource.service';
import { AuthService } from '../../core/auth.service';
import { ClayService } from '../../core/clay.service';
import { errorMessage } from '../../core/error-message';
import { Additive, Clay, Recipe } from '../../core/models';
import { PendingClayService } from '../../core/pending-clay.service';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { bodyClassLabel, clayFiringText, formingLabel, readerOf, sheetRows } from '../../i18n/clay-labels';
import { Breadcrumb } from '../../shared/breadcrumb';
import { Busy } from '../../shared/busy';
import { type Crumb, withoutBrand } from '../../shared/structured-data';
import { localDate } from '../../shared/dates';
import { fixed } from '../../shared/format';
import { DatePipe } from '../../shared/format-pipes';
import { folded } from '../../shared/library-info';
import { RichText } from '../../i18n/rich-text';
import { bariumOf, leadOf } from '../recipe/lead';
import { printLines } from '../recipe/recipe-print';
import { evaluate } from '../recipe/recipe-analysis';
import { HazardSource, RecipeHazards } from '../recipe/recipe-hazards';
import { RecipeLimits } from '../recipe/recipe-limits';
import { UnityFormula, unityColumns } from '../recipe/unity-formula';
import { WorkedCalculation } from '../recipe/worked-calculation';
import { LocaleService } from '../../core/locale.service';
import { firingWords } from '../recipe/firing-text';
import { ConeSummaries } from '../recipe/recipe-cone-cards';

/**
 * What GET /api/shared/recipe sends (server/lib/share_links.ts): the recipe,
 * and the chemistry its additives borrow. A line from the standard library has
 * ownedBy 'Standard' and the library's hazards; a potter's own has neither.
 */
export interface SharedRecipe extends Pick<
  Recipe,
  'title' | 'date' | 'materials' | 'additives' | 'includeAdditives' | 'firedAt' | 'foodSurface' | 'coneResults'
> {
  recordKind?: 'recipe';
  notes?: string[];
  borrowed?: Array<Additive & { aliases?: string[] }>;
}

export interface SharedClay extends Omit<Clay, 'notes'> {
  recordKind: 'clay';
  title?: string;
  notes?: string[];
  borrowed?: Array<Additive & { aliases?: string[] }>;
}

/** The secret in a share link's address, after the #: the browser never sends it anywhere by itself. */
export const secretIn = (hash: string): string => hash.replace(/^#/, '').trim();

type View = 'recipe' | 'worked';

/**
 * A recipe someone shared by link (docs/adr/0020-share-links.md), for anyone,
 * signed in or not: the recipe as its owner keeps it now, its unity formula,
 * and the working of it, step by step, to print as a worksheet. The page is
 * never indexed and names no Referer (server/lib/pages.ts). Its words are the
 * reader's language; the recipe is as its owner wrote it.
 */
@Component({
  selector: 'gc-shared-page',
  imports: [
    Breadcrumb,
    ConeSummaries,
    DatePipe,
    RecipeHazards,
    RecipeLimits,
    RichText,
    RouterLink,
    TranslocoDirective,
    UnityFormula,
    WorkedCalculation
  ],
  template: `<ng-container *transloco="let t">
    <gc-breadcrumb class="no-print" [crumbs]="crumbs()" />
    @if (recipe(); as recipe) {
      <header class="page-header">
        <p class="shared-kicker">{{ t('recipe.shared.kicker') }}</p>
        <h1 id="shared-title" tabindex="-1">
          <bdi>{{ title() }}</bdi>
        </h1>
        @if (recipe.date) {
          <p class="shared-meta">{{ recipe.date | gcDate }}</p>
        }
        <!-- The firing in the author's own scale first, the approximate conversion into the reader's beside it. -->
        @if (firing(); as fired) {
          <p class="shared-firing">
            <span class="shared-firing-label">{{ t('recipe.firing.asGiven') }}</span>
            @if (fired.tested) {
              <strong class="shared-firing-tested">{{ fired.tested }}</strong>
            }
            @for (part of [fired.range, fired.atmospheres, fired.schedule]; track $index) {
              @if (part) {
                <span>{{ part }}</span>
              }
            }
            @if (fired.conversion) {
              <span class="shared-firing-approx">{{ fired.conversion }}</span>
            }
          </p>
        }
        @if (recipe.foodSurface) {
          <p class="shared-liner" role="note">
            {{ t('recipe.firing.liner.note') }} {{ t('recipe.firing.liner.test') }}
          </p>
        }
        <p class="lead-text">{{ t('recipe.shared.lead') }}</p>
      </header>

      <div class="shared-controls no-print">
        <div class="btn-group" role="group" [attr.aria-label]="t('recipe.shared.viewLabel')">
          <button
            id="shared-view-recipe"
            type="button"
            class="btn btn-light border"
            [class.active]="view() === 'recipe'"
            [attr.aria-pressed]="view() === 'recipe'"
            (click)="view.set('recipe')"
          >
            {{ t('recipe.shared.recipeView') }}
          </button>
          <button
            id="shared-view-worked"
            type="button"
            class="btn btn-light border"
            [class.active]="view() === 'worked'"
            [attr.aria-pressed]="view() === 'worked'"
            (click)="view.set('worked')"
          >
            {{ t('recipe.shared.workedView') }}
          </button>
        </div>
        <button type="button" class="btn btn-light border" (click)="print()">{{ t('recipe.print.print') }}</button>
        <button
          id="shared-open-adjust"
          type="button"
          class="btn btn-primary"
          [disabled]="opening.active()"
          (click)="openInCalculator()"
        >
          {{ t('actions.openAndAdjust') }}
        </button>
        <button
          id="shared-match-shelf"
          type="button"
          class="btn btn-light border"
          [disabled]="opening.active()"
          (click)="openInCalculator('shelf')"
        >
          {{ t('recipe.page.matchShelf') }}
        </button>
        @if (auth.shownSession()) {
          <button
            id="shared-save-copy"
            type="button"
            class="btn btn-success"
            [disabled]="savingCopy.active() || !!savedCopyId()"
            (click)="saveCopy()"
          >
            {{ t('recipe.shared.saveCopy') }}
          </button>
        }
      </div>
      @if (savedCopyId(); as copyId) {
        <p class="server-msg no-print" role="status">
          {{ t('recipe.shared.savedCopy') }}
          <a routerLink="/recipe" [queryParams]="{ open: copyId }">{{ t('recipe.import.openRecipes') }}</a>
        </p>
      }
      @if (actionProblem()) {
        <p class="shared-problem no-print" role="alert">{{ actionProblem() }}</p>
      }

      <article class="shared-sheet" aria-labelledby="shared-title">
        <!-- As on the recipe page, in both views and on paper: the lead and barium cautions, and the hazards below. -->
        @if (lead(); as lead) {
          <p class="shared-lead" role="note">
            <gc-rich
              [text]="t('recipe.page.containsLead', { unity: fixed(lead.unity, 3), percent: fixed(lead.percent, 0) })"
            />
          </p>
        }
        @if (barium(); as barium) {
          <p class="shared-barium" role="note">
            @if (barium.likely) {
              <gc-rich [text]="t('recipe.page.containsBariumLikely', { unity: fixed(barium.unity, 2) })" />
            } @else {
              <gc-rich [text]="t('recipe.page.containsBarium', { unity: fixed(barium.unity, 2) })" />
            }
          </p>
        }
        @if (view() === 'worked') {
          <gc-worked-calculation
            [materials]="recipe.materials"
            [additives]="recipe.additives ?? []"
            [includeAdditives]="!!recipe.includeAdditives"
            [chemistryOf]="chemistryOf"
            [level]="2"
          />
        } @else {
          @let printed = lines();
          <div class="shared-batch no-print">
            <label class="form-label mb-0" for="shared-batch-grams">{{ t('recipe.print.batchSize') }}</label>
            <input
              id="shared-batch-grams"
              type="number"
              min="0"
              max="100000"
              step="50"
              class="form-control form-control-sm shared-batch-input"
              [value]="batchGrams() || ''"
              [placeholder]="t('recipe.shared.batchPlaceholder')"
              (input)="setBatchGrams($any($event.target).value)"
            />
          </div>
          <div class="shared-scroll" tabindex="0" role="region" [attr.aria-label]="t('recipe.print.materials')">
            <table class="shared-table">
              <caption>
                {{
                  t('recipe.print.materials')
                }}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{{ t('recipe.print.material') }}</th>
                  <th scope="col" class="num">{{ t('recipe.print.amount') }}</th>
                  <th scope="col" class="num">{{ t('recipe.print.share') }}</th>
                  @if (batchGrams() > 0) {
                    <th scope="col" class="num">{{ t('recipe.print.weigh') }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (line of printed.materials; track $index) {
                  <tr>
                    <th scope="row">
                      <bdi>{{ line.name }}</bdi>&ngsp;
                      @if (line.formula) {
                        <span class="shared-formula" translate="no">{{ line.formula }}</span>
                      }
                    </th>
                    <td class="num">{{ line.amount }}</td>
                    <td class="num">{{ line.share }}</td>
                    @if (batchGrams() > 0) {
                      <td class="num">{{ line.weigh }}</td>
                    }
                  </tr>
                }
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">{{ t('recipe.print.total') }}</th>
                  <td class="num">{{ printed.total }}</td>
                  <td class="num">100%</td>
                  @if (batchGrams() > 0) {
                    <td class="num">{{ batchGrams() }} g</td>
                  }
                </tr>
              </tfoot>
            </table>
          </div>

          @if (printed.additives.length) {
            <div class="shared-scroll" tabindex="0" role="region" [attr.aria-label]="t('recipe.print.additives')">
              <table class="shared-table">
                <caption>
                  {{
                    t('recipe.print.additives')
                  }}
                  <span class="shared-caption-note">{{
                    recipe.includeAdditives ? t('recipe.print.counted') : t('recipe.print.onTop')
                  }}</span>
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{{ t('recipe.print.additive') }}</th>
                    <th scope="col" class="num">{{ t('recipe.print.amount') }}</th>
                    @if (batchGrams() > 0) {
                      <th scope="col" class="num">{{ t('recipe.print.weigh') }}</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (line of printed.additives; track $index) {
                    <tr>
                      <th scope="row">
                        <bdi>{{ line.name }}</bdi>
                      </th>
                      <td class="num">{{ line.amount }}</td>
                      @if (batchGrams() > 0) {
                        <td class="num">{{ line.weigh }}</td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }

          <section class="shared-chemistry" aria-labelledby="shared-unity">
            <h2 id="shared-unity">
              {{ recipe.includeAdditives ? t('recipe.print.unityCounted') : t('recipe.print.unity') }}
            </h2>
            @if (evaluation().analysis; as analysis) {
              <gc-unity-formula [analysis]="analysis" />
              <dl class="shared-facts">
                @if (fluxBalance(); as balance) {
                  <dt>{{ t('recipe.print.fluxBalance') }}</dt>
                  <dd translate="no">{{ balance }}</dd>
                }
                @if (oxideAnalysis(); as oxides) {
                  <dt>{{ t('recipe.print.oxideAnalysis') }}</dt>
                  <dd translate="no">{{ oxides }}</dd>
                }
                @if (loi(); as loi) {
                  <dt>{{ t('recipe.print.loi') }}</dt>
                  <dd>{{ loi }}</dd>
                }
              </dl>
              @if (evaluation().warnings.length) {
                <ul class="shared-warnings">
                  @for (warning of evaluation().warnings; track warning) {
                    <li>{{ warning }}</li>
                  }
                </ul>
              }
              <p class="no-print">
                <button type="button" class="btn btn-light border btn-sm" (click)="view.set('worked')">
                  {{ t('recipe.page.showWorking') }}
                </button>
              </p>
              <div class="shared-limits no-print">
                <gc-recipe-limits
                  [unity]="analysis.uList"
                  [(firing)]="firingBand"
                  [firedAt]="recipe.firedAt ?? null"
                  [materials]="materialNames()"
                />
              </div>
            } @else {
              <p>{{ evaluation().problem ?? t('recipe.print.noAmounts') }}</p>
            }
          </section>

          @if (recipe.notes?.length) {
            <section class="shared-notes" aria-labelledby="shared-notes-heading">
              <h2 id="shared-notes-heading">{{ t('recipe.print.notes') }}</h2>
              @for (note of recipe.notes; track $index) {
                <p>{{ note }}</p>
              }
            </section>
          }
          <!-- How it came out at each cone and atmosphere: sent only with the notes, never the logs behind it. -->
          <gc-cone-summaries
            class="shared-cone-summaries"
            headingId="shared-cone-summaries-heading"
            [level]="2"
            [block]="recipe.firedAt"
            [results]="recipe.coneResults"
            [reader]="reader()"
          />
        }
        @if (hazardSources().length) {
          <gc-recipe-hazards
            class="shared-hazards"
            headingId="shared-hazards-heading"
            [level]="2"
            [sources]="hazardSources()"
          />
        }
      </article>
      <p class="shared-about no-print">
        {{ t('recipe.shared.about') }} <a routerLink="/">{{ t('recipe.shared.aboutLink') }}</a>
      </p>
    } @else if (clay(); as sharedClay) {
      <header class="page-header">
        <p class="shared-kicker">{{ t('clay.shared.kicker') }}</p>
        <h1 id="shared-title" tabindex="-1">
          <bdi>{{ sharedClay.name }}</bdi>
        </h1>
        @if (sharedClay.date) {
          <p class="shared-meta">{{ sharedClay.date | gcDate }}</p>
        }
        <p class="lead-text">{{ t('clay.shared.lead') }}</p>
      </header>

      <div class="shared-controls no-print">
        <button type="button" class="btn btn-light border" (click)="print()">{{ t('recipe.print.print') }}</button>
        <button
          id="shared-open-clay"
          type="button"
          class="btn btn-primary"
          [disabled]="opening.active()"
          (click)="openClayInWorkspace()"
        >
          {{ t('clay.shared.openInMyClays') }}
        </button>
        @if (auth.shownSession()) {
          <button
            id="shared-save-clay-copy"
            type="button"
            class="btn btn-success"
            [disabled]="savingCopy.active() || !!savedClayCopyId()"
            (click)="saveClayCopy()"
          >
            {{ t('clay.shared.saveCopy') }}
          </button>
        }
      </div>
      @if (savedClayCopyId(); as copyId) {
        <p class="small" role="status">
          {{ t('clay.shared.savedCopy') }}
          <a routerLink="/clay" [queryParams]="{ id: copyId }">{{ t('clay.shared.openSavedCopy') }}</a>
        </p>
      }
      @if (actionProblem()) {
        <p class="shared-problem" role="alert">{{ actionProblem() }}</p>
      }

      <article class="shared-sheet">
        <dl class="shared-facts">
          @if (sharedClay.bodyClass) {
            <dt>{{ t('clay.fields.bodyClass') }}</dt>
            <dd>{{ clayClassLabel(sharedClay) }}</dd>
          }
          @if (sharedClay.forming) {
            <dt>{{ t('clay.fields.forming') }}</dt>
            <dd>{{ clayFormingLabel(sharedClay) }}</dd>
          }
          @if (clayFiring(sharedClay); as cf) {
            <dt>{{ t('clay.fields.firing') }}</dt>
            <dd>{{ cf }}</dd>
          }
          @if (sharedClay.color) {
            <dt>{{ t('clay.fields.color') }}</dt>
            <dd>{{ sharedClay.color }}</dd>
          }
          @if (sharedClay.grog) {
            <dt>{{ t('clay.fields.grog') }}</dt>
            <dd>{{ sharedClay.grog }}</dd>
          }
          @for (row of sharedClaySheetRows(); track row.field) {
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          }
        </dl>

        @if ((sharedClay.bars || []).length) {
          <section>
            <h2 class="h5">{{ t('clay.shared.barsHeading') }}</h2>
            <div class="shared-scroll">
              <table class="shared-table">
                <thead>
                  <tr>
                    <th scope="col">{{ t('clay.sheet.cone') }}</th>
                    <th scope="col" class="num">{{ t('clay.sheet.totalShrinkage') }}</th>
                    <th scope="col" class="num">{{ t('clay.sheet.absorption') }}</th>
                    <th scope="col">{{ t('clay.fields.notes') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (bar of sharedClay.bars || []; track $index) {
                    @let res = clayBarResults(bar);
                    <tr>
                      <td>{{ bar.cone || '—' }}</td>
                      <td class="num">
                        {{ res.totalShrinkage !== undefined ? fixed(res.totalShrinkage, 2) + '%' : '—' }}
                      </td>
                      <td class="num">
                        {{ res.absorption !== undefined ? fixed(res.absorption, 2) + '%' : '—' }}
                      </td>
                      <td>{{ bar.notes || '—' }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </section>
        }

        @if ((sharedClay.materials || []).length) {
          <section>
            <h2 class="h5">{{ t('clay.workspace.materialsHeading') }}</h2>
            <div class="shared-scroll">
              <table class="shared-table">
                <thead>
                  <tr>
                    <th scope="col">{{ t('clay.workspace.materialCol') }}</th>
                    <th scope="col" class="num">{{ t('clay.workspace.partsCol') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (line of sharedClay.materials || []; track $index) {
                    <tr>
                      <th scope="row">
                        <bdi>{{ line.name }}</bdi>
                      </th>
                      <td class="num">{{ line.amount }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            @if (sharedClayChem(); as chem) {
              <p class="small">
                @for (row of chem.percent; track row[0]; let last = $last) {
                  <span translate="no">{{ formatFormula(row[0]) }} {{ fixed(row[1], 1) }}%</span>
                  @if (!last) {
                    <span> · </span>
                  }
                }
              </p>
            }
            @if (sharedClayMakeup(); as mk) {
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
          </section>
        }

        @if ((sharedClay.notes || []).length) {
          <section class="shared-notes">
            <h2 class="h5">{{ t('clay.fields.notes') }}</h2>
            @for (note of sharedClay.notes || []; track $index) {
              <p>{{ note }}</p>
            }
          </section>
        }
      </article>
      <p class="shared-about no-print">
        {{ t('recipe.shared.about') }} <a routerLink="/">{{ t('recipe.shared.aboutLink') }}</a>
      </p>
    } @else if (state() === 'gone') {
      <header class="page-header">
        <h1 id="shared-title" tabindex="-1">{{ t('recipe.shared.goneTitle') }}</h1>
        <p class="lead-text">{{ t('recipe.shared.gone') }}</p>
      </header>
      <p>
        <a routerLink="/">{{ t('recipe.shared.aboutLink') }}</a>
      </p>
    } @else if (state() === 'failed') {
      <header class="page-header">
        <h1 id="shared-title" tabindex="-1">{{ t('recipe.shared.title') }}</h1>
      </header>
      <p class="shared-problem" role="alert">{{ problem() }}</p>
      <p>
        <button type="button" class="btn btn-light border" (click)="load()">{{ t('recipe.shared.retry') }}</button>
      </p>
    } @else {
      <header class="page-header">
        <h1>{{ t('recipe.shared.title') }}</h1>
      </header>
      <p class="muted" role="status">{{ t('recipe.shared.loading') }}</p>
    }
  </ng-container>`,
  styles: `
    :host {
      display: block;
    }
    .shared-kicker {
      color: var(--gc-muted);
      font-weight: 600;
      margin: 0 0 0.25rem;
    }
    .shared-meta {
      margin: 0.25rem 0 0;
    }
    .shared-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 1rem;
      align-items: center;
      margin: 0 0 1rem;
    }
    .shared-batch {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .shared-batch-input {
      width: 8rem;
    }
    .shared-limits {
      margin-top: 1rem;
    }
    .shared-sheet {
      background: var(--gc-surface);
      color: var(--gc-text);
      border: 1px solid var(--gc-border);
      border-radius: var(--gc-radius);
      box-shadow: var(--gc-shadow);
      padding: 1.25rem 1.5rem;
      max-width: 52rem;
    }
    .shared-sheet h2 {
      font-size: 1.25rem;
      margin: 1rem 0 0.5rem;
    }
    .shared-scroll {
      overflow-x: auto;
    }
    .shared-scroll:focus-visible {
      outline: 3px solid var(--gc-primary);
      outline-offset: 2px;
    }
    .shared-table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.5rem 0 0;
    }
    .shared-table caption {
      caption-side: top;
      color: var(--gc-text);
      font-weight: 600;
      padding: 0 0 0.25rem;
    }
    .shared-caption-note {
      font-weight: normal;
      color: var(--gc-muted);
    }
    .shared-caption-note::before {
      content: '- ';
    }
    .shared-table th,
    .shared-table td {
      background: none;
      border-bottom: 1px solid var(--gc-border);
      padding: 0.3rem 0.5rem;
      text-align: start;
      vertical-align: top;
    }
    .shared-table tbody th {
      font-weight: normal;
    }
    .shared-table .num {
      text-align: end;
    }
    .shared-table td.num {
      font-variant-numeric: tabular-nums;
    }
    .shared-table tfoot th,
    .shared-table tfoot td {
      border-top: 2px solid var(--gc-text);
      border-bottom: 0;
      font-weight: 600;
    }
    .shared-formula {
      display: block;
      overflow-wrap: anywhere;
      font-size: 0.85em;
      color: var(--gc-muted);
    }
    .shared-facts {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: 0.25rem 1rem;
      margin: 0.75rem 0 0;
    }
    .shared-facts dt {
      font-weight: 600;
    }
    .shared-facts dd {
      margin: 0;
    }
    .shared-warnings {
      color: var(--gc-muted);
      margin: 0.5rem 0 0;
    }
    .shared-lead,
    .shared-barium {
      border-inline-start: 3px solid var(--gc-danger-text);
      padding-inline-start: 0.75rem;
      margin: 0 0 1rem;
    }
    .shared-firing {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.25rem 0.75rem;
      margin: 0.25rem 0;
    }
    .shared-firing-label,
    .shared-firing-approx {
      color: var(--gc-muted);
      font-size: 0.9rem;
    }
    .shared-liner {
      border-inline-start: 4px solid currentColor;
      padding-inline-start: 0.5rem;
      font-size: 0.95rem;
    }
    .shared-hazards {
      display: block;
      margin: 1rem 0 0;
    }
    .shared-notes p {
      white-space: pre-line;
      margin: 0 0 0.5rem;
    }
    .shared-about {
      margin: 1.5rem 0 0;
      color: var(--gc-muted);
    }
    .shared-problem {
      color: var(--gc-danger-text);
    }
    @media (max-width: 575.98px) {
      .shared-sheet {
        padding: 1rem 0.75rem;
      }
      .shared-table {
        font-size: 0.8125rem;
      }
      .shared-table th,
      .shared-table td {
        padding: 0.25rem 0.3rem;
      }
      .shared-facts {
        grid-template-columns: 1fr;
      }
    }
    @media print {
      .shared-sheet {
        border: 0;
        border-radius: 0;
        box-shadow: none;
        padding: 0;
        max-width: none;
        font-size: 10.5pt;
      }
      .shared-scroll {
        overflow: visible;
      }
      .shared-table tr,
      .shared-chemistry,
      .shared-notes {
        break-inside: avoid;
      }
    }
  `
})
export class SharedPage implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly apiBase = inject(API_BASE);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly titleService = inject(Title);
  private readonly pendingRecipe = inject(PendingRecipeService);
  private readonly pendingClay = inject(PendingClayService);
  private readonly recipesApi = inject(ApiResourceFactory).for<Recipe>('recipe');
  protected readonly crumbs = computed<Crumb[]>(() => {
    const sharedClay = this.clay();
    const sharedRecipe = this.recipe();
    const current = sharedClay
      ? sharedClay.name.trim() || sharedClay.title?.trim() || withoutBrand(translate('titles.shared'))
      : sharedRecipe
        ? this.title()
        : withoutBrand(translate('titles.shared'));
    return [
      { name: 'Glazecalc', path: '/' },
      { name: current, path: '/shared' }
    ];
  });
  private readonly claysApi = inject(ClayService);

  protected readonly recipe = signal<SharedRecipe | null>(null);
  protected readonly clay = signal<SharedClay | null>(null);
  protected readonly savedClayCopyId = signal<string | null>(null);
  protected readonly formatFormula = formatFormula;
  protected readonly clayBarResults = barResults;
  protected readonly clayFiring = (clay: SharedClay): string => clayFiringText(clay, readerOf(this.locale));
  protected readonly state = signal<'loading' | 'gone' | 'failed'>('loading');
  protected readonly problem = signal('');
  protected readonly view = signal<View>('recipe');
  protected readonly batchGrams = signal(0);
  protected readonly firingBand = signal<FiringBand | ''>('');
  protected readonly opening = new Busy();
  protected readonly savingCopy = new Busy();
  protected readonly savedCopyId = signal<string | null>(null);
  protected readonly actionProblem = signal('');

  protected readonly title = computed(() => this.recipe()?.title.trim() || translate('recipe.page.untitled'));
  protected readonly materialNames = computed(() => (this.recipe()?.materials ?? []).map((m) => m.name));
  private readonly locale = inject(LocaleService);
  /** How the reader fires: their cone system and temperature scale. */
  protected readonly reader = computed(() => ({ cones: this.locale.cones(), temperature: this.locale.temperature() }));
  /** The firing as the author stated it, with a conversion into the reader's scale marked approximate. */
  protected readonly firing = computed(() => firingWords(this.recipe()?.firedAt, this.reader()));
  /** The chemistry an additive borrows by name, from the records the server sent with the recipe. */
  protected readonly chemistryOf = (name: string): MaterialInput | undefined => {
    const wanted = folded(name.trim());
    return this.recipe()?.borrowed?.find(
      (record) => folded(record.name) === wanted || (record.aliases ?? []).some((alias) => folded(alias) === wanted)
    );
  };
  protected readonly lines = computed(() => printLines(this.recipe() ?? { materials: [] }, this.batchGrams(), 'g'));
  protected readonly fixed = fixed;
  /** Lead in the materials and additives, as the recipe page finds it: how much, for its caution. */
  protected readonly lead = computed(() =>
    leadOf(this.recipe()?.materials ?? [], this.recipe()?.additives ?? [], this.chemistryOf)
  );
  /** Barium, for its caution beside lead's. */
  protected readonly barium = computed(() =>
    bariumOf(this.recipe()?.materials ?? [], this.recipe()?.additives ?? [], this.chemistryOf)
  );
  /**
   * What the hazards are read from: the lines as the server sent them, with the
   * library's current hazards for its own materials and additives, and none
   * for the owner's, which are then named as giving none.
   */
  protected readonly hazardSources = computed<HazardSource[]>(() => {
    const recipe = this.recipe();
    return recipe ? [...recipe.materials, ...(recipe.additives ?? [])] : [];
  });
  protected readonly evaluation = computed(() => {
    const recipe = this.recipe();
    return evaluate(recipe?.materials ?? [], recipe?.additives ?? [], {
      includeAdditives: !!recipe?.includeAdditives,
      chemistryOf: this.chemistryOf
    });
  });
  /** R₂O 0.28 : RO 0.72. */
  protected readonly fluxBalance = computed(() => {
    const groups = this.evaluation().analysis?.groups;
    return groups ? `R₂O ${fixed(groups.R2O, 2)} : RO ${fixed(groups.RO, 2)}` : '';
  });
  /** SiO₂ 61.2% · Al₂O₃ 14.1% ..., in the unity formula's order. */
  protected readonly oxideAnalysis = computed(() => {
    const analysis = this.evaluation().analysis?.analysis;
    if (!analysis) return '';
    return unityColumns(analysis)
      .flatMap((column) => column.oxides)
      .map((oxide) => oxide.label + ' ' + fixed(oxide.value, 1) + '%')
      .join(' · ');
  });
  protected readonly loi = computed(() => {
    const loi = this.evaluation().analysis?.loi;
    return typeof loi === 'number' ? translate('recipe.print.loiValue', { loi: fixed(loi, 1) }) : '';
  });

  ngOnInit(): void {
    if (this.browser) void this.load();
  }

  protected async load(): Promise<void> {
    const secret = secretIn(globalThis.location?.hash ?? '');
    if (!secret) {
      this.state.set('gone');
      return;
    }
    this.state.set('loading');
    const isClayKind = this.route.snapshot.queryParamMap.get('kind') === 'clay';
    const endpoint = isClayKind ? '/shared/clay' : '/shared/recipe';
    try {
      const payload = await firstValueFrom(
        this.http.get<SharedRecipe | SharedClay>(this.apiBase + endpoint, { headers: { 'X-Share-Secret': secret } })
      );
      if (payload.recordKind === 'clay') {
        this.clay.set({ ...payload, materials: payload.materials ?? [], additives: payload.additives ?? [] });
        this.titleService.setTitle(`${payload.name || translate('clay.shared.kicker')} - Glazecalc`);
      } else {
        this.recipe.set({ ...payload, materials: payload.materials ?? [], additives: payload.additives ?? [] });
        this.titleService.setTitle(`${this.title()} - Glazecalc`);
      }
    } catch (err) {
      if (err instanceof HttpErrorResponse && err.status === 404) {
        this.state.set('gone');
      } else {
        this.problem.set(errorMessage(err, translate('recipe.shared.failed')));
        this.state.set('failed');
      }
    }
  }

  protected setBatchGrams(raw: string): void {
    const parsed = Number(raw);
    this.batchGrams.set(Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, 100000) : 0);
  }

  private toDraftRecipe(forSave = false): Recipe | null {
    const recipe = this.recipe();
    if (!recipe) return null;
    const rawNotes = recipe.notes?.length ? recipe.notes.join('\n') : '';
    const cleanNotes = rawNotes === 'None.' ? '' : rawNotes;
    return {
      title: this.title(),
      date: localDate(),
      notes: forSave ? cleanNotes || 'None.' : cleanNotes,
      materials: recipe.materials.map((m) => ({ ...m })),
      additives: (recipe.additives ?? []).map((a) => ({ ...a })),
      includeAdditives: !!recipe.includeAdditives,
      ...(recipe.firedAt ? { firedAt: recipe.firedAt } : {}),
      ...(recipe.foodSurface ? { foodSurface: true } : {}),
      ...(this.evaluation().analysis ? { computed: this.evaluation().analysis! } : {})
    };
  }

  protected openInCalculator(action?: 'shelf'): Promise<void> {
    return this.opening.run(async () => {
      const draft = this.toDraftRecipe(false);
      if (!draft) return;
      this.actionProblem.set('');
      try {
        await this.auth.whenChecked();
        if (!this.auth.hasSession()) await this.auth.startTrial();
      } catch {
        // The recipe page's guard sends the visitor to sign in if trial creation fails.
      }
      this.pendingRecipe.put(draft, { action: action ?? null });
      await this.router.navigateByUrl('/recipe');
    });
  }

  protected saveCopy(): Promise<void> {
    return this.savingCopy.run(async () => {
      const draft = this.toDraftRecipe(true);
      if (!draft) return;
      this.actionProblem.set('');
      try {
        const created = await this.recipesApi.create(draft);
        this.savedCopyId.set(created._id ?? null);
      } catch (err) {
        this.actionProblem.set(errorMessage(err, translate('recipe.page.saveFailed')));
      }
    });
  }

  protected readonly sharedClaySheetRows = computed(() => sheetRows(this.clay()?.sheet));

  protected readonly sharedClayChem = computed(() => {
    const mats = this.clay()?.materials ?? [];
    if (!mats.length) return null;
    try {
      return calculateBody(mats.map((m) => ({ material: m, amount: Number(m.amount) || 0 })));
    } catch {
      return null;
    }
  });

  protected readonly sharedClayMakeup = computed(() => {
    const mats = this.clay()?.materials ?? [];
    return mats.length ? bodyMakeup(mats.map((m) => ({ material: m, amount: m.amount }))) : null;
  });

  protected clayClassLabel(c: SharedClay): string {
    return bodyClassLabel(c.bodyClass);
  }

  protected clayFormingLabel(c: SharedClay): string {
    return formingLabel(c.forming);
  }

  private toDraftClay(): Clay | null {
    const c = this.clay();
    if (!c) return null;
    const copy: Partial<SharedClay> = { ...c };
    delete copy.recordKind;
    delete copy.title;
    delete copy.borrowed;
    const { notes, ...rest } = copy;
    return {
      ...(rest as Clay),
      date: localDate(),
      ...(notes?.length ? { notes: notes.join('\n') } : {})
    };
  }

  protected openClayInWorkspace(): Promise<void> {
    return this.opening.run(async () => {
      const draft = this.toDraftClay();
      if (!draft) return;
      this.actionProblem.set('');
      try {
        await this.auth.whenChecked();
        if (!this.auth.hasSession()) await this.auth.startTrial();
      } catch {
        // Signed-in guard redirects to sign in if trial creation fails.
      }
      this.pendingClay.put(draft);
      await this.router.navigateByUrl('/clay');
    });
  }

  protected saveClayCopy(): Promise<void> {
    return this.savingCopy.run(async () => {
      const draft = this.toDraftClay();
      if (!draft) return;
      this.actionProblem.set('');
      try {
        const created = await this.claysApi.create(draft);
        this.savedClayCopyId.set(created._id ?? null);
      } catch (err) {
        this.actionProblem.set(errorMessage(err, translate('clay.workspace.saveFailed')));
      }
    });
  }

  protected print(): void {
    window.print();
  }
}
