import { Location } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { compareAnalyses, compareSheets, sheetCones } from '../../../../lib/body';
import { formatFormula } from '../../../../lib/chemistry';
import { isClayScopeTranslated } from '../../i18n/clay-i18n';
import { sheetFieldHeading } from '../../i18n/clay-labels';
import { AuthService } from '../../core/auth.service';
import { ApiResourceFactory } from '../../core/api-resource.service';
import type { Material } from '../../core/models';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Breadcrumb } from '../../shared/breadcrumb';
import { fixed } from '../../shared/format';
import { PageHeader } from '../../shared/page-header';
import { StructuredData, type Crumb, referencePage, withoutBrand } from '../../shared/structured-data';
import { STANDARD_MATERIALS, materialBySlug, materialNamed, materialPath, materialSlug } from './standard-materials';

const DEFAULT_SLUGS = ['epk-kaolin', 'grolleg-china-clay'];
const MAX_ITEMS = 4;

/** Best default comparison partner when `/materials/compare?m=<single-slug>` is opened from a material page. */
function companionSlug(slug: string): string {
  if (!DEFAULT_SLUGS.includes(slug)) {
    const mat = materialBySlug(slug);
    for (const ref of [...(mat?.replaces ?? []), ...(mat?.substitutes ?? [])]) {
      const found = materialNamed(ref);
      const candidate = found ? materialSlug(found.name) : '';
      if (candidate && candidate !== slug) return candidate;
    }
  }
  return DEFAULT_SLUGS.find((s) => s !== slug) ?? 'grolleg-china-clay';
}

/**
 * Side-by-side raw-material / clay comparison (/materials/compare): compares primary-TDS physical
 * data-sheet properties (shrinkage, absorption, plasticity, particle size, density) and raw-basis
 * oxide analyses + LOI across 2 to 4 materials.
 */
@Component({
  selector: 'gc-material-compare-page',
  imports: [Breadcrumb, FormsModule, PageHeader, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('clay.compare.title')" [lead]="t('clay.compare.lead')" />
    @if (!translated()) {
      <p class="guide-note">{{ t('clay.notTranslated') }}</p>
    }

    <section class="panel" aria-labelledby="compare-pick-heading">
      <h2 id="compare-pick-heading" class="h4">{{ t('clay.compare.pickHeading') }}</h2>
      <div class="compare-picks">
        @for (slot of slots(); track $index) {
          <div class="compare-slot">
            <label class="form-label" [for]="'cmp-mat-' + $index">
              {{ t('clay.compare.slotLabel', { n: $index + 1 }) }}
            </label>
            <div class="slot-row">
              <select
                [id]="'cmp-mat-' + $index"
                class="form-select"
                [ngModel]="slot"
                (ngModelChange)="setSlot($index, $event)"
              >
                <option value="">{{ t('clay.compare.choosePlaceholder') }}</option>
                @if (myMaterials().length) {
                  <optgroup [label]="t('clay.compare.myMaterials')">
                    @for (m of myMaterials(); track m._id) {
                      <option [value]="'own:' + m._id">{{ m.name }}</option>
                    }
                  </optgroup>
                }
                <optgroup [label]="t('clay.compare.standardMaterials')">
                  @for (m of standardMaterials; track m._id) {
                    <option [value]="slugOf(m)">{{ m.name }}</option>
                  }
                </optgroup>
              </select>
              @if (slots().length > 2) {
                <button
                  type="button"
                  class="btn btn-light btn-sm"
                  (click)="removeSlot($index)"
                  [attr.aria-label]="t('clay.compare.removeSlot', { n: $index + 1 })"
                >
                  ×
                </button>
              }
            </div>
          </div>
        }
      </div>
      @if (slots().length < maxItems) {
        <button type="button" class="btn btn-outline-primary btn-sm" (click)="addSlot()">
          {{ t('clay.compare.addSlot') }}
        </button>
      }
    </section>

    @if (selected().length >= 2) {
      <section class="panel" aria-labelledby="compare-sheet-heading">
        <h2 id="compare-sheet-heading" class="h4">{{ t('clay.compare.sheetHeading') }}</h2>
        @if (conesInfo().differ) {
          <p class="small muted">
            {{ t('clay.compare.conesDiffer', { cones: conesList() }) }}
          </p>
        }
        @if (sheetRows().length) {
          <div class="guide-table-scroll" tabindex="0" role="region" aria-labelledby="compare-sheet-heading">
            <table class="guide-table">
              <thead>
                <tr>
                  <th scope="col">{{ t('clay.compare.property') }}</th>
                  @for (m of selected(); track $index) {
                    <th scope="col">
                      @if (isStandard(m)) {
                        <a [routerLink]="pathOf(m)">{{ m.name }}</a>
                      } @else {
                        {{ m.name }}
                      }
                    </th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (row of sheetRows(); track row.field) {
                  <tr>
                    <th scope="row">{{ fieldLabel(row.field) }}</th>
                    @for (val of row.values; track $index) {
                      <td class="num">
                        {{ val || '—' }}
                        @if (row.deltas[$index] !== null && row.deltas[$index] !== 0) {
                          <span class="small muted">
                            ({{ row.deltas[$index]! > 0 ? '+' : '' }}{{ fixed(row.deltas[$index]!, 2) }})
                          </span>
                        }
                      </td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else {
          <p class="muted">{{ t('clay.compare.noSheetData') }}</p>
        }
      </section>

      <section class="panel" aria-labelledby="compare-oxides-heading">
        <h2 id="compare-oxides-heading" class="h4">{{ t('clay.compare.oxidesHeading') }}</h2>
        @if (oxideRows().length) {
          <div class="guide-table-scroll" tabindex="0" role="region" aria-labelledby="compare-oxides-heading">
            <table class="guide-table">
              <thead>
                <tr>
                  <th scope="col">{{ t('clay.compare.oxide') }}</th>
                  @for (m of selected(); track $index) {
                    <th scope="col" class="num">{{ m.name }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (row of oxideRows(); track row.oxide) {
                  <tr>
                    <th scope="row" translate="no">{{ row.oxide === 'LOI' ? 'LOI' : formatFormula(row.oxide) }}</th>
                    @for (val of row.values; track $index) {
                      <td class="num">
                        {{ val === null ? '—' : fixed(val, 2) + '%' }}
                        @if (row.deltas[$index] !== null && Math.abs(row.deltas[$index]!) >= 0.05) {
                          <span class="small muted">
                            ({{ row.deltas[$index]! > 0 ? '+' : '' }}{{ fixed(row.deltas[$index]!, 2) }})
                          </span>
                        }
                      </td>
                    }
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else {
          <p class="muted">{{ t('clay.compare.noOxides') }}</p>
        }
      </section>
    }
  </ng-container>`,
  styles: `
    .compare-picks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
      gap: 0.75rem;
    }
    .slot-row {
      display: flex;
      gap: 0.35rem;
      align-items: center;
    }
  `
})
export class MaterialComparePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly auth = inject(AuthService);
  private readonly materialsApi = inject(ApiResourceFactory).for<Material>('materials');
  protected readonly language = inject(PAGE_LANGUAGE);

  protected readonly Math = Math;
  protected readonly maxItems = MAX_ITEMS;
  protected readonly standardMaterials = STANDARD_MATERIALS;
  protected readonly myMaterials = signal<Material[]>([]);
  protected readonly slots = signal<string[]>([...DEFAULT_SLUGS]);
  protected readonly fixed = fixed;
  protected readonly formatFormula = formatFormula;
  protected readonly slugOf = (m: Material) => materialSlug(m.name);
  protected readonly pathOf = materialPath;
  protected readonly isStandard = (m: Material) => m.ownedBy === 'Standard';
  protected readonly translated = computed(() => isClayScopeTranslated(this.language));

  protected readonly selected = computed<Material[]>(() => {
    const own = new Map(this.myMaterials().map((m) => ['own:' + m._id, m]));
    const out: Material[] = [];
    for (const key of this.slots()) {
      if (!key) continue;
      const mat = key.startsWith('own:') ? own.get(key) : materialBySlug(key);
      if (mat) out.push(mat);
    }
    return out;
  });

  protected readonly conesInfo = computed(() => sheetCones(this.selected()));
  protected readonly conesList = computed(() => this.conesInfo().cones.filter(Boolean).join(', '));
  protected readonly sheetRows = computed(() => compareSheets(this.selected()));
  protected readonly oxideRows = computed(() => compareAnalyses(this.selected()));

  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('reference.materials.crumb'), path: '/materials' },
    { name: translate('clay.compare.title'), path: '/materials/compare' }
  ]);

  protected readonly structured = computed(() =>
    referencePage(
      withoutBrand(translate('titles.materialsCompare')),
      translate('meta.materialsCompare'),
      '/materials/compare',
      this.crumbs(),
      'WebPage',
      this.translated() ? this.language : 'en'
    )
  );

  ngOnInit(): void {
    const param = this.route.snapshot.queryParamMap.get('m');
    if (param) {
      const slugs = param
        .split(',')
        .map((s) => s.trim())
        .filter((s) => !!materialBySlug(s))
        .slice(0, MAX_ITEMS);
      if (slugs.length === 1) {
        this.slots.set([slugs[0]!, companionSlug(slugs[0]!)]);
      } else if (slugs.length >= 2) {
        this.slots.set(slugs);
      }
    }
    if (this.auth.shownSession()) {
      this.materialsApi.getAll().then(
        (list) => this.myMaterials.set(list),
        () => {}
      );
    }
  }

  protected fieldLabel(field: string): string {
    return sheetFieldHeading(field);
  }

  protected setSlot(index: number, value: string): void {
    this.slots.update((list) => list.map((item, i) => (i === index ? value : item)));
    this.syncUrl();
  }

  protected addSlot(): void {
    if (this.slots().length >= MAX_ITEMS) return;
    this.slots.update((list) => [...list, '']);
  }

  protected removeSlot(index: number): void {
    if (this.slots().length <= 2) return;
    this.slots.update((list) => list.filter((_, i) => i !== index));
    this.syncUrl();
  }

  private syncUrl(): void {
    const stdSlugs = this.slots().filter((s) => s && !s.startsWith('own:'));
    const query = stdSlugs.length ? '?m=' + encodeURIComponent(stdSlugs.join(',')) : '';
    this.location.replaceState('/materials/compare' + query);
  }
}
