import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { BODY_CLASSES, claySoldIn } from '../../../lib/body';
import type { BodyClass } from '../../../lib/body';
import { LocaleService } from '../core/locale.service';
import type { Clay } from '../core/models';
import { absorptionText, bodyClassLabel, clayFiringText, readerOf, shrinkageText } from '../i18n/clay-labels';
import { clayConeBand, sheetAbsorption, sheetTotalShrinkage } from '../pages/clays/standard-clays';

const DEFAULT_CAP = 30;
const CONE_BANDS = ['low', 'mid', 'high'] as const;
type ConeBand = (typeof CONE_BANDS)[number];
type ConeBandFilter = ConeBand | '';

const BAND_LABELS: Record<ConeBand, string> = {
  low: marker('clay.bands.low'),
  mid: marker('clay.bands.mid'),
  high: marker('clay.bands.high')
};

const GROUP_LABELS: Record<ClayGroup['key'], string> = {
  mine: marker('clay.picker.groups.mine'),
  region: marker('clay.picker.groups.region'),
  other: marker('clay.picker.groups.other')
};

export interface ClayGroup {
  key: 'mine' | 'region' | 'other';
  items: Clay[];
}

/** Normalized text blob used for instant search across name, maker, codes, aliases, color, and grog. */
function searchHaystack(clay: Clay): string {
  return [
    clay.name,
    clay.slug,
    clay.manufacturer,
    ...(clay.aliases ?? []),
    clay.color,
    clay.grog,
    ...(clay.region ?? [])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

/**
 * Reusable searchable, filterable, region-prioritized picker built for long clay lists (160+ commercial clays
 * plus the user's own saved clays). Renders a capped slice by default with an instant "Show all" expansion.
 */
@Component({
  selector: 'gc-clay-picker',
  imports: [FormsModule, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <div class="clay-picker">
      <div class="clay-picker-controls">
        <div class="clay-picker-search">
          <label class="visually-hidden" [for]="inputId()">{{ t('clay.picker.searchLabel') }}</label>
          <input
            [id]="inputId()"
            type="search"
            class="form-control"
            [placeholder]="t('clay.picker.searchPlaceholder')"
            [ngModel]="query()"
            (ngModelChange)="onQuery($event)"
            autocomplete="off"
          />
        </div>
        @if (regions().length > 1) {
          <label class="visually-hidden" [for]="inputId() + '-region'">{{ t('clay.picker.regionLabel') }}</label>
          <select
            [id]="inputId() + '-region'"
            class="form-select clay-picker-region"
            [ngModel]="regionFilter()"
            (ngModelChange)="regionFilter.set($event); showAll.set(false)"
          >
            <option value="">{{ t('clay.picker.allRegions') }}</option>
            @for (r of regions(); track r) {
              <option [value]="r">{{ r }}</option>
            }
          </select>
        }
      </div>

      <div class="clay-picker-chips" role="group" [attr.aria-label]="t('clay.picker.filtersLabel')">
        <button
          type="button"
          class="chip"
          [class.active]="bodyClassFilter() === ''"
          [attr.aria-pressed]="bodyClassFilter() === ''"
          (click)="bodyClassFilter.set(''); showAll.set(false)"
        >
          {{ t('clay.picker.allClasses') }}
        </button>
        @for (cls of bodyClasses; track cls.value) {
          <button
            type="button"
            class="chip"
            [class.active]="bodyClassFilter() === cls.value"
            [attr.aria-pressed]="bodyClassFilter() === cls.value"
            (click)="bodyClassFilter.set(bodyClassFilter() === cls.value ? '' : cls.value); showAll.set(false)"
          >
            {{ classLabel(cls.value) }}
          </button>
        }
      </div>

      <div class="clay-picker-chips" role="group" [attr.aria-label]="t('clay.picker.coneBandLabel')">
        <button
          type="button"
          class="chip chip-subtle"
          [class.active]="bandFilter() === ''"
          [attr.aria-pressed]="bandFilter() === ''"
          (click)="bandFilter.set(''); showAll.set(false)"
        >
          {{ t('clay.picker.allCones') }}
        </button>
        @for (band of coneBands; track band) {
          <button
            type="button"
            class="chip chip-subtle"
            [class.active]="bandFilter() === band"
            [attr.aria-pressed]="bandFilter() === band"
            (click)="bandFilter.set(bandFilter() === band ? '' : band); showAll.set(false)"
          >
            {{ t(bandLabels[band]) }}
          </button>
        }
      </div>

      <p class="small muted clay-picker-count" aria-live="polite">
        {{ t('clay.picker.showing', { shown: visibleCount(), total: totalCount() }) }}
      </p>

      @if (totalCount() === 0) {
        <p class="muted">{{ t('clay.picker.noMatches') }}</p>
      } @else {
        @for (group of visibleGroups(); track group.key) {
          <div class="clay-picker-group">
            <h3 class="h6 clay-picker-group-head">{{ t(groupLabels[group.key]) }}</h3>
            <ul class="clay-picker-list">
              @for (clay of group.items; track clay._id || clay.uuid || clay.name) {
                <li>
                  <button
                    type="button"
                    class="clay-picker-item"
                    [class.selected]="isSelected(clay)"
                    [attr.aria-pressed]="isSelected(clay)"
                    (click)="picked.emit(clay)"
                  >
                    <span class="clay-picker-name" [attr.lang]="clay.lang || null">{{ clay.name }}</span>
                    <span class="clay-picker-meta">
                      @if (clay.manufacturer) {
                        <span [attr.lang]="clay.lang || null">{{ clay.manufacturer }}</span>
                      }
                      @if (firingLabel(clay); as f) {
                        <span> · {{ f }}</span>
                      }
                      @if (shrinkOf(clay) !== null) {
                        <span> · {{ shrinkageText(shrinkOf(clay)!) }}</span>
                      }
                      @if (absOf(clay) !== null) {
                        <span> · {{ absorptionText(absOf(clay)!) }}</span>
                      }
                    </span>
                  </button>
                </li>
              }
            </ul>
          </div>
        }

        @if (totalCount() > visibleCount()) {
          <button type="button" class="btn btn-light btn-sm" (click)="showAll.set(true)">
            {{ t('clay.picker.showAll', { count: totalCount() }) }}
          </button>
        }
      }

      @if (allowCustom()) {
        <div class="clay-picker-custom">
          <button type="button" class="btn btn-outline-primary btn-sm" (click)="createCustom.emit(query().trim())">
            @if (query().trim()) {
              {{ t('clay.picker.addNamed', { name: query().trim() }) }}
            } @else {
              {{ t('clay.picker.addCustom') }}
            }
          </button>
        </div>
      }
    </div>
  </ng-container>`,
  styles: `
    .clay-picker {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .clay-picker-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .clay-picker-search {
      flex: 1 1 14rem;
    }
    .clay-picker-region {
      flex: 0 1 9rem;
      width: auto;
    }
    .clay-picker-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }
    .chip {
      border: 1px solid var(--gc-border);
      background: var(--gc-surface);
      color: var(--gc-text);
      border-radius: 999px;
      padding: 0.2rem 0.65rem;
      font-size: 0.85rem;
      cursor: pointer;
    }
    .chip.active {
      background: var(--gc-primary);
      color: var(--gc-on-primary, #fff);
      border-color: var(--gc-primary);
    }
    .clay-picker-count {
      margin: 0;
    }
    .clay-picker-group-head {
      margin: 0.25rem 0;
      color: var(--gc-muted);
      text-transform: uppercase;
      font-size: 0.75rem;
      letter-spacing: 0.04em;
    }
    .clay-picker-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
      gap: 0.35rem;
    }
    .clay-picker-item {
      width: 100%;
      text-align: start;
      border: 1px solid var(--gc-border);
      background: var(--gc-surface);
      color: var(--gc-text);
      border-radius: 0.375rem;
      padding: 0.45rem 0.65rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }
    .clay-picker-item:hover,
    .clay-picker-item.selected {
      border-color: var(--gc-primary);
      background: var(--gc-surface-2);
    }
    .clay-picker-name {
      font-weight: 600;
      font-size: 0.92rem;
    }
    .clay-picker-meta {
      font-size: 0.8rem;
      color: var(--gc-muted);
    }
    .clay-picker-custom {
      margin-top: 0.25rem;
    }
  `
})
export class GcClayPicker {
  private readonly locale = inject(LocaleService);

  readonly myClays = input<readonly Clay[]>([]);
  readonly standardClays = input<readonly Clay[]>([]);
  readonly selectedId = input<string | null | undefined>(null);
  readonly selectedUuid = input<string | null | undefined>(null);
  readonly preferredRegion = input<string | null | undefined>(null);
  readonly allowCustom = input(false);
  readonly inputId = input('clay-picker-search');
  readonly cap = input(DEFAULT_CAP);

  readonly picked = output<Clay>();
  readonly createCustom = output<string>();

  protected readonly bodyClasses = BODY_CLASSES;
  protected readonly coneBands = CONE_BANDS;
  protected readonly bandLabels = BAND_LABELS;
  protected readonly groupLabels = GROUP_LABELS;
  protected readonly query = signal('');
  protected readonly bodyClassFilter = signal<BodyClass | ''>('');
  protected readonly bandFilter = signal<ConeBandFilter>('');
  protected readonly regionFilter = signal('');
  protected readonly showAll = signal(false);

  protected readonly firingLabel = (clay: Clay): string => clayFiringText(clay, readerOf(this.locale));
  protected readonly shrinkOf = sheetTotalShrinkage;
  protected readonly absOf = sheetAbsorption;
  protected readonly classLabel = bodyClassLabel;
  protected readonly shrinkageText = shrinkageText;
  protected readonly absorptionText = absorptionText;

  protected readonly activeRegion = computed(() =>
    (this.preferredRegion() || this.locale.region() || '').toUpperCase()
  );

  protected readonly regions = computed(() => {
    const set = new Set<string>();
    for (const c of this.standardClays()) {
      for (const r of c.region ?? []) set.add(r);
    }
    return [...set].sort();
  });

  private matches(clay: Clay): boolean {
    const cls = this.bodyClassFilter();
    if (cls && clay.bodyClass !== cls) return false;
    const band = this.bandFilter();
    if (band && clayConeBand(clay) !== band) return false;
    const reg = this.regionFilter();
    if (reg && !claySoldIn(clay, reg)) return false;
    const q = this.query().trim().toLowerCase();
    if (q) {
      const hay = searchHaystack(clay);
      for (const token of q.split(/\s+/)) {
        if (!hay.includes(token)) return false;
      }
    }
    return true;
  }

  protected readonly allGroups = computed<ClayGroup[]>(() => {
    const mine = this.myClays().filter((c) => this.matches(c));
    const standard = this.standardClays().filter((c) => this.matches(c));
    const pref = this.activeRegion();
    const inRegion: Clay[] = [];
    const other: Clay[] = [];
    for (const c of standard) {
      if (pref && claySoldIn(c, pref)) inRegion.push(c);
      else other.push(c);
    }
    const groups: ClayGroup[] = [];
    if (mine.length) groups.push({ key: 'mine', items: mine });
    if (inRegion.length) groups.push({ key: 'region', items: inRegion });
    if (other.length) groups.push({ key: 'other', items: other });
    return groups;
  });

  protected readonly totalCount = computed(() => this.allGroups().reduce((sum, g) => sum + g.items.length, 0));

  protected readonly visibleGroups = computed<ClayGroup[]>(() => {
    const groups = this.allGroups();
    if (this.showAll()) return groups;
    let left = this.cap();
    const out: ClayGroup[] = [];
    for (const g of groups) {
      if (left <= 0) break;
      const slice = g.items.slice(0, left);
      if (slice.length) {
        out.push({ key: g.key, items: slice });
        left -= slice.length;
      }
    }
    return out;
  });

  protected readonly visibleCount = computed(() => this.visibleGroups().reduce((sum, g) => sum + g.items.length, 0));

  protected onQuery(value: string): void {
    this.query.set(value);
    this.showAll.set(false);
  }

  protected isSelected(clay: Clay): boolean {
    const id = this.selectedId();
    if (id && clay._id === id) return true;
    const uuid = this.selectedUuid();
    if (uuid && (clay.uuid === uuid || clay.standardUuid === uuid)) return true;
    return false;
  }
}
