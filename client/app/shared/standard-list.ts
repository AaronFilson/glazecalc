import { Component, computed, inject, input, output, signal } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { PAGE_LANGUAGE } from '../i18n/language';
import { RichText } from '../i18n/rich-text';
import { formatFormula } from '../../../lib/chemistry';
import { AuthService } from '../core/auth.service';
import { Additive, Material } from '../core/models';
import { ShelfService } from '../core/shelf.service';
import { libraryKey } from '../pages/recipe/recipe-library';
import {
  CATEGORY_LABELS,
  REGIONS,
  byNameIn,
  inRegion,
  matchesWords,
  readRegion,
  saveRegion,
  standardText,
  statusText
} from './library-info';
import { listOf } from './format';
import { PlainPipe } from './format-pipes';
import { fieldsText, firstOf } from './options';

let nextId = 0;

/** Stands in for the formula in its sentence, which is split there to set the formula apart. */
const FORMULA_MARK = '';

/** How many records are listed until all are asked for: the standard materials run to well over a hundred. */
const FIRST_SHOWN = 25;

/**
 * The standard materials or additives: a table to filter by name or alias,
 * category and region, the first few until all are asked for, each with its
 * weights and analysis and, on demand, its notes, formula, status,
 * substitutes, source and hazards. Old records stay in the list, marked, for
 * comparing with old recipes.
 */
@Component({
  selector: 'gc-standard-list',
  imports: [PlainPipe, RichText, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <div class="standard-tools">
      <div>
        <label class="form-label" [for]="id + '-filter'">{{ t('standard.filter') }}</label>
        <input
          [id]="id + '-filter'"
          type="search"
          class="form-control form-control-sm"
          [placeholder]="t('standard.filterPlaceholder')"
          autocomplete="off"
          [value]="filter()"
          (input)="filter.set($any($event.target).value)"
        />
      </div>
      <div>
        <label class="form-label" [for]="id + '-category'">{{ t('standard.kind') }}</label>
        <select
          [id]="id + '-category'"
          class="form-select form-select-sm"
          [value]="category()"
          (change)="category.set($any($event.target).value)"
        >
          <option value="">{{ t('standard.allKinds') }}</option>
          @for (option of categories(); track option.value) {
            <option [value]="option.value">{{ option.label }}</option>
          }
        </select>
      </div>
      <div>
        <label class="form-label" [for]="id + '-region'">{{ t('standard.soldIn') }}</label>
        <select
          [id]="id + '-region'"
          class="form-select form-select-sm"
          (change)="setRegion($any($event.target).value)"
        >
          <!-- Each option says whether it is the one: a value on the select comes before its options. -->
          @for (option of regions; track option.value) {
            <option [value]="option.value" [selected]="option.value === region()">{{ option.label }}</option>
          }
        </select>
      </div>
      <p class="standard-count" role="status" [id]="id + '-count'">
        {{ t('standard.showing', { shown: listed().length, total: records().length, noun: noun() }) }}
      </p>
      @if (noun() === 'materials' && auth.shownSession()) {
        <div>
          <button
            type="button"
            class="btn btn-light border btn-sm"
            [attr.aria-pressed]="managingShelf()"
            (click)="toggleManageShelf()"
          >
            {{ t('shelf.manageOnHand') }}
          </button>
        </div>
      }
    </div>
    @if (managingShelf() && shelf.problem()) {
      <p class="text-danger small" role="alert">{{ shelf.problem() }}</p>
    }
    <!-- The table scrolls on its own on a narrow screen, so the page does not. -->
    <div class="standard-table-scroll" tabindex="0" role="region" [attr.aria-labelledby]="id + '-count'">
      <table class="table table-bordered standard-table">
        <thead>
          <tr>
            <th>{{ t('standard.name') }}</th>
            <th>{{ t('standard.equivalentWeight') }}</th>
            <th>{{ t('standard.firedWeight') }}</th>
            <th>{{ t('standard.analysis') }}</th>
          </tr>
        </thead>
        <tbody>
          @for (record of listed(); track record._id ?? record.name) {
            <tr [class.not-current]="record.status && record.status !== 'current'">
              <td class="standard-name">
                <bdi>{{ record.name }}</bdi>&ngsp;
                @if (statusText(record); as status) {
                  <span class="status-badge">{{ status }}</span>
                }
                @if (managingShelf() && shelf.keys() !== null) {
                  <button
                    type="button"
                    class="btn btn-sm standard-shelf-btn"
                    [class.btn-success]="onShelf(record)"
                    [class.btn-light]="!onShelf(record)"
                    [class.border]="!onShelf(record)"
                    [attr.aria-pressed]="onShelf(record)"
                    (click)="toggleOnShelf(record)"
                  >
                    {{ t('shelf.onHand')
                    }}<span class="visually-hidden"
                      >: <bdi>{{ record.name }}</bdi></span
                    >
                  </button>
                }
                <!-- What it is, its formula, what is like it and where the figures come from: on demand. -->
                <details class="standard-detail">
                  <summary>
                    {{ t('standard.details')
                    }}<span class="visually-hidden"
                      >: <bdi>{{ record.name }}</bdi></span
                    >
                  </summary>
                  <p class="standard-notes">{{ standardText(record, firstOf(record.notes)) }}</p>
                  @if (record.rawformula) {
                    <!-- The formula is never translated, though the sentence around it is. -->
                    @let formulaParts = t(formulaLine, { formula: FORMULA_MARK }).split(FORMULA_MARK);
                    <p class="standard-formula">
                      {{ formulaParts[0] }}<span translate="no">{{ formatFormula(record.rawformula) }}</span
                      >{{ formulaParts.slice(1).join('') }}
                    </p>
                  }
                  @if (record.substitutes?.length) {
                    @if (record.status && record.status !== 'current') {
                      <p>
                        <gc-rich [text]="t('standard.useInstead', { list: listOf(record.substitutes!, 'unit') })" />
                      </p>
                    } @else {
                      <p>{{ t('standard.similar', { list: listOf(record.substitutes!, 'unit') }) }}</p>
                    }
                  }
                  @if (record.replaces?.length) {
                    <p>{{ t('standard.replaces', { list: listOf(record.replaces!, 'unit') }) }}</p>
                  }
                  @if (record.aliases?.length) {
                    <p>{{ t('standard.aliases', { list: listOf(record.aliases!, 'unit') }) }}</p>
                  }
                  @if (record.manufacturer) {
                    <p>{{ t('standard.madeBy', { name: record.manufacturer }) }}</p>
                  }
                  @if (record.source; as source) {
                    <p>
                      {{ t('standard.source') }}
                      @if (source.url) {
                        <a [href]="source.url" target="_blank" rel="noopener"
                          ><bdi>{{ source.name }}</bdi></a
                        >
                      } @else {
                        <bdi>{{ source.name }}</bdi>
                      }
                      @if (source.date) {
                        ({{ source.date }})
                      }
                    </p>
                  }
                  @if (record.hazards) {
                    <p>{{ t('standard.hazardsLine', { hazards: standardText(record, record.hazards) }) }}</p>
                  }
                </details>
              </td>
              <td>{{ record.equivalent | gcPlain }}</td>
              <td>{{ record.formulaweight | gcPlain }}</td>
              <td class="standard-analysis">
                @if (record.noChemistry) {
                  <span class="muted">{{ t('standard.noChemistry') }}</span>
                } @else if (record.chemistryOf) {
                  <span class="muted">{{ t('standard.countedAs', { name: record.chemistryOf }) }}</span>
                } @else {
                  {{ fieldsText(record) }}
                }
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="4" class="muted">
                @if (records().length) {
                  {{ t('standard.nothingMatches') }}
                } @else if (failed()) {
                  <gc-rich [text]="t('standard.notFetched')" [links]="{ retry: tryAgain }" />
                } @else {
                  {{ t('standard.loading') }}
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
    @if (shown().length > listed().length) {
      <button type="button" class="btn btn-light border standard-all" (click)="showAll.set(true)">
        {{ t('standard.showAll', { count: shown().length, noun: noun() }) }}
      </button>
    }
  </ng-container>`,
  styles: `
    .standard-name {
      min-width: 12rem;
    }
    /* The analysis wraps onto a few lines rather than one word a line, so a row stays short on a phone (the table scrolls). */
    .standard-analysis {
      min-width: 16rem;
    }
    .standard-detail p {
      margin: 0.25rem 0 0;
    }
    .standard-notes {
      color: var(--gc-text);
    }
    .standard-detail summary {
      display: inline-block;
      padding: 0.15rem 0;
    }
    /* On a phone, a finger's height to open. */
    @media (max-width: 767.98px) {
      .standard-detail summary {
        padding: 0.6rem 0;
      }
    }
    .standard-all {
      margin-top: 0.5rem;
    }
    .standard-shelf-btn {
      margin-inline-start: 0.25rem;
    }
  `
})
export class StandardList {
  private readonly byName = byNameIn(inject(PAGE_LANGUAGE));
  protected readonly auth = inject(AuthService);
  protected readonly shelf = inject(ShelfService);
  protected readonly managingShelf = signal(false);
  readonly records = input.required<Array<Material | Additive>>();
  /** What the list holds: 'materials' or 'additives'. */
  readonly noun = input.required<string>();
  /** The list could not be fetched: it says so, with a button to ask for it again (retry). */
  readonly failed = input(false);
  readonly retry = output<void>();

  protected readonly id = 'standard-' + nextId++;
  protected readonly FORMULA_MARK = FORMULA_MARK;
  /** Named here, since the keys manager does not read a key in a template's @let. */
  protected readonly formulaLine = marker('standard.formulaLine');
  protected readonly regions = REGIONS;
  protected readonly filter = signal('');
  protected readonly category = signal('');
  protected readonly region = signal(readRegion());
  protected readonly statusText = statusText;
  protected readonly standardText = standardText;
  protected readonly listOf = listOf;
  protected readonly fieldsText = fieldsText;
  protected readonly firstOf = firstOf;
  protected readonly formatFormula = formatFormula;

  /** The kinds the list holds, in the order of CATEGORY_LABELS. */
  protected readonly categories = computed(() => {
    const present = new Set(this.records().map((record) => record.category));
    return Object.entries(CATEGORY_LABELS)
      .filter(([value]) => present.has(value))
      .map(([value, label]) => ({ value, label }));
  });

  /** Every record is listed once asked for, or once a filter or kind narrows the list. */
  protected readonly showAll = signal(false);
  protected readonly listed = computed(() =>
    this.showAll() || this.filter().trim() || this.category() ? this.shown() : this.shown().slice(0, FIRST_SHOWN)
  );

  protected readonly shown = computed(() =>
    this.records()
      .filter(
        (record) =>
          matchesWords(record, this.filter()) &&
          (!this.category() || record.category === this.category()) &&
          inRegion(record, this.region())
      )
      .sort(this.byName)
  );

  protected setRegion(region: string): void {
    this.region.set(region);
    saveRegion(region);
  }

  protected readonly tryAgain = (): void => this.retry.emit();

  protected async toggleManageShelf(): Promise<void> {
    const next = !this.managingShelf();
    this.managingShelf.set(next);
    if (next && this.shelf.keys() === null) {
      await this.shelf.load();
    }
  }

  protected onShelf(record: Material | Additive): boolean {
    const keys = this.shelf.keys() ?? [];
    return keys.includes(libraryKey(record)) || keys.includes('name:' + record.name);
  }

  protected async toggleOnShelf(record: Material | Additive): Promise<void> {
    const current = this.shelf.keys();
    if (current === null) return;
    const key = libraryKey(record);
    const altKey = 'name:' + record.name;
    const present = current.includes(key) || current.includes(altKey);
    const next = present ? current.filter((k) => k !== key && k !== altKey) : [...current, key];
    await this.shelf.save(next);
  }
}
