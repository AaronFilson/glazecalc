import { Location } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { map } from 'rxjs';
import { MATERIAL_CLASSES, SHEET_FIELDS, optionLabel } from '../../../../lib/body';
import { OXIDE_GROUPS, formatFormula, materialWeights, oxidesGivenIn } from '../../../../lib/chemistry';
import type { MaterialWeights } from '../../../../lib/chemistry';
import { AuthService } from '../../core/auth.service';
import { Material } from '../../core/models';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { ShelfService } from '../../core/shelf.service';
import { isClayScopeTranslated } from '../../i18n/clay-i18n';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { RichText } from '../../i18n/rich-text';
import { fixed, listOf, upTo } from '../../shared/format';
import { CATEGORY_LABELS, hasLead, statusText } from '../../shared/library-info';
import { Breadcrumb } from '../../shared/breadcrumb';
import { PageHeader } from '../../shared/page-header';
import { type Crumb, StructuredData, referencePage, withoutBrand } from '../../shared/structured-data';
import { withDescriptionSummary } from '../../i18n/titles';
import { libraryKey } from '../recipe/recipe-library';
import { SHORT_NAME } from './material-route';
import { REFERENCE_LANGUAGE_LIST, referenceText } from './reference-text';
import {
  FAMOUS_BY_MATERIAL,
  localizedMaterialLabel,
  localizedMaterialShortName,
  materialDescriptionSummary,
  materialNamed,
  materialPath,
  materialSlug
} from './standard-materials';

/** One oxide of a material: what its record gives, and what it adds to a recipe's unity formula. */
export interface OxideRow {
  oxide: string;
  amount: string;
  unity: number | null;
}

/** A material's analysis as Glazecalc works it out (lib/chemistry): the rows, and the weights; null if it cannot. */
export function analysisOf(material: Material): { rows: OxideRow[]; weights: MaterialWeights | null } {
  let weights: MaterialWeights | null = null;
  try {
    weights = materialWeights(material);
  } catch {
    weights = null;
  }
  return {
    rows: material.fields.map((field) => ({
      oxide: field.name,
      amount: String(field.amount),
      unity: weights?.unity[field.name] ?? null
    })),
    weights
  };
}

/**
 * Whether a material has a flux among its oxides; if not, its unity is per formula as written, or per 100 g for an
 * analysis in percent.
 */
export const hasFlux = (material: Material): boolean =>
  material.fields.some((field) => ['R2O', 'RO'].includes(OXIDE_GROUPS[field.name] ?? ''));

/**
 * Fluxes under this share of a material's oxides, counted in moles, are little, as in a kaolin, a ball clay,
 * silica or alumina, whose fluxes are impurities; a feldspar, a frit or a flux has more.
 */
export const LITTLE_FLUX = 0.05;

/**
 * What a material's equivalent weight is (lib/chemistry/materials.js materialWeights): the grams that hold 1.0
 * mole of flux ('flux'), which is large where the material has little flux ('little'); with no flux, the weight
 * of its formula as written ('formula'), or 100 g for an analysis in percent ('analysis').
 */
export function equivalentKind(
  material: Material,
  weights: MaterialWeights
): 'flux' | 'little' | 'formula' | 'analysis' {
  let flux = 0;
  let all = 0;
  for (const [oxide, moles] of Object.entries(weights.unity)) {
    all += moles;
    if (['R2O', 'RO'].includes(OXIDE_GROUPS[oxide] ?? '')) flux += moles;
  }
  if (!(flux > 0)) return oxidesGivenIn(material) === 'percent' ? 'analysis' : 'formula';
  return flux < LITTLE_FLUX * all ? 'little' : 'flux';
}

/** The sentence under the weights, for each kind of equivalent weight. */
const WEIGHTS_NOTES = {
  flux: marker('reference.material.weightsNote'),
  little: marker('reference.material.weightsNoteLittleFlux'),
  formula: marker('reference.material.weightsNoteNoFluxFormula'),
  analysis: marker('reference.material.weightsNoteNoFluxAnalysis')
};

/**
 * The sentence on a material with no flux, for each kind (as equivalentKind tells them apart): its unity is per its
 * formula as written ('formula'), or per the 100 g an analysis in percent is given for ('analysis').
 */
const NO_FLUX_NOTES = {
  formula: marker('reference.material.noFlux'),
  analysis: marker('reference.material.noFluxAnalysis')
};

/** The page of a standard material: what its record says, its analysis, and its hazards. */
@Component({
  selector: 'gc-material-info-page',
  imports: [Breadcrumb, PageHeader, RichText, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="displayName()" [lead]="t('reference.material.lead')" />
    @if (!translated()) {
      <p class="guide-note">{{ t('reference.notTranslated') }}</p>
    }

    <section class="panel" aria-labelledby="about">
      <h2 id="about">{{ t('reference.material.aboutHeading') }}</h2>
      <dl class="facts">
        <dt>{{ t('reference.material.kind') }}</dt>
        <dd>{{ kind() }}</dd>
        @if (showClaySheet() && materialClassLabel(); as clsLabel) {
          <dt>{{ t('clay.materialSheet.classLabel') }}</dt>
          <dd>{{ clsLabel }}</dd>
        }
        @if (status()) {
          <dt>{{ t('reference.material.status') }}</dt>
          <dd>{{ status() }}</dd>
        }
        @if (material().rawformula) {
          <dt>{{ t('reference.material.formula') }}</dt>
          <dd translate="no">{{ formula() }}</dd>
        }
        @if (alsoCalledItems().length) {
          <dt>{{ t('reference.material.alsoCalled') }}</dt>
          <dd>
            @for (item of alsoCalledItems(); track item.name; let last = $last) {
              @if (item.path) {
                <a [routerLink]="item.path">{{ item.name }}</a>
              } @else {
                <span>{{ item.name }}</span>
              }
              @if (!last) {
                <span>, </span>
              }
            }
          </dd>
        }
        @if (material().manufacturer) {
          <dt>{{ t('reference.material.madeBy') }}</dt>
          <dd>{{ material().manufacturer }}</dd>
        }
        @if (material().region?.length) {
          <dt>{{ t('reference.material.soldIn') }}</dt>
          <dd>{{ regions() }}</dd>
        }
        @if (similar().length) {
          <dt>{{ t('reference.material.similar') }}</dt>
          <dd>
            @for (item of similar(); track item.name; let last = $last) {
              @if (item.path) {
                <bdi
                  ><a [routerLink]="item.path">{{ item.name }}</a></bdi
                >
              } @else {
                <bdi>{{ item.name }}</bdi>
              }
              @if (!last) {
                <span>, </span>
              }
            }
          </dd>
        }
        @if (replaces().length) {
          <dt>{{ t('reference.material.replaces') }}</dt>
          <dd>
            @for (item of replaces(); track item.name; let last = $last) {
              @if (item.path) {
                <bdi
                  ><a [routerLink]="item.path">{{ item.name }}</a></bdi
                >
              } @else {
                <bdi>{{ item.name }}</bdi>
              }
              @if (!last) {
                <span>, </span>
              }
            }
          </dd>
        }
        @if (usedInFamous().length) {
          <dt>{{ t('reference.material.usedInFamous') }}</dt>
          <dd>
            @for (glaze of usedInFamous(); track glaze.slug; let last = $last) {
              <bdi
                ><a [routerLink]="'/famous-glazes/' + glaze.slug">{{ glaze.name }}</a></bdi
              >
              @if (!last) {
                <span>, </span>
              }
            }
          </dd>
        }
        @if (material().source; as source) {
          <dt>{{ t('reference.material.source') }}</dt>
          <dd>
            @if (source.url) {
              <a [href]="source.url" rel="noopener">{{ sourceName() }}</a>
            } @else {
              {{ sourceName() }}
            }
            @if (source.date) {
              ({{ source.date }})
            }
          </dd>
        }
      </dl>
      @for (note of notes(); track $index) {
        <p [attr.lang]="note.english ? 'en' : null">{{ note.text }}</p>
      }
    </section>

    <section class="panel" aria-labelledby="analysis">
      <h2 id="analysis">{{ t('reference.material.analysisHeading') }}</h2>
      @if (analysis().weights) {
        <p>
          {{
            t(inPercent() ? 'reference.material.analysisPercent' : 'reference.material.analysisMolecular', {
              name: proseName()
            })
          }}
        </p>
        @if (!flux()) {
          <p>{{ t(noFluxNote(), { name: proseName() }) }}</p>
        }
        <div
          class="guide-table-scroll"
          tabindex="0"
          role="region"
          [attr.aria-label]="t('reference.material.tableCaption', { name: displayName() })"
        >
          <table class="guide-table">
            <caption>
              {{
                t('reference.material.tableCaption', { name: displayName() })
              }}
            </caption>
            <thead>
              <tr>
                <th scope="col">{{ t('reference.material.oxide') }}</th>
                <th scope="col" class="num">
                  {{ t(inPercent() ? 'reference.material.amountPercent' : 'reference.material.amountMolecular') }}
                </th>
                <th scope="col" class="num">{{ t('reference.material.unity') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (row of analysis().rows; track row.oxide) {
                <tr>
                  <th scope="row" translate="no">{{ formatFormula(row.oxide) }}</th>
                  <td class="num">{{ row.amount }}</td>
                  <td class="num">{{ row.unity === null ? '' : fixed(row.unity, 3) }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <dl class="facts">
          <dt>{{ t('reference.material.equivalent') }}</dt>
          <dd>{{ upTo(analysis().weights!.equivalent, 2) }}</dd>
          <dt>{{ t('reference.material.fired') }}</dt>
          <dd>{{ upTo(analysis().weights!.firedWeight, 2) }}</dd>
          <dt>{{ t('reference.material.loi') }}</dt>
          <dd>{{ t('reference.material.loiValue', { value: upTo(analysis().weights!.loi, 2) }) }}</dd>
        </dl>
        <p class="muted">{{ t(weightsNote(), { name: proseName() }) }}</p>
      } @else {
        <p>{{ t('reference.material.noAnalysis') }}</p>
      }
    </section>

    @if (showClaySheet() && (sheetRows().length || firedRows().length)) {
      <section class="panel" aria-labelledby="physical-sheet">
        <h2 id="physical-sheet">{{ t('clay.materialSheet.heading') }}</h2>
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
                @for (row of firedRows(); track row.label) {
                  <tr>
                    <th scope="row">{{ row.label }}</th>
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

    <section class="panel" aria-labelledby="hazards">
      <h2 id="hazards">{{ t('reference.material.hazardsHeading') }}</h2>
      @if (lead()) {
        <p class="guide-warning" role="note">{{ t('reference.material.hasLead') }}</p>
      }
      @if (hazards(); as hazards) {
        <p>{{ t('reference.material.hazards', { hazards: hazards }) }}</p>
      } @else {
        <p>{{ t('reference.material.noHazards') }}</p>
      }
      <p>
        <gc-rich
          [text]="t('reference.material.care')"
          [links]="{ mixing: '/guides/safe-mixing', home: '/guides/home-safety' }"
        />
      </p>
    </section>

    <section class="panel" aria-labelledby="use">
      <h2 id="use">{{ t('reference.material.useHeading') }}</h2>
      <p>{{ t('reference.material.use', { name: proseName() }) }}</p>
      <p>
        <a
          id="material-try"
          class="btn btn-primary"
          [href]="recipeAddress"
          [attr.aria-busy]="starting() || null"
          (click)="useInRecipe($event)"
          >{{ t('reference.material.useLink') }}</a
        >
        <a class="btn btn-light border all-link" routerLink="/materials">{{ t('reference.material.allLink') }}</a>
        @if (showClaySheet()) {
          <a class="btn btn-light border all-link" routerLink="/materials/compare" [queryParams]="{ m: slug() }">{{
            t('clay.materialSheet.compareLink')
          }}</a>
        }
        @if (auth.shownSession()) {
          <button
            id="material-on-shelf"
            type="button"
            class="btn all-link"
            [class.btn-success]="onShelf()"
            [class.btn-light]="!onShelf()"
            [class.border]="!onShelf()"
            [attr.aria-pressed]="shelf.keys() !== null ? onShelf() : null"
            (click)="toggleShelf()"
          >
            {{ t('shelf.onHand') }}
          </button>
        }
      </p>
      @if (shelf.problem()) {
        <p class="text-danger small" role="alert">{{ shelf.problem() }}</p>
      }
      @if (!auth.shownSession() || auth.shownTrial()) {
        <p>
          <a id="material-signup" class="btn btn-success" routerLink="/signup" [queryParams]="{ next: path() }">{{
            t('nav.createAccount')
          }}</a>
        </p>
      }
      <ul class="guide-links">
        <li>
          <a routerLink="/guides/glazing-basics">{{ guideTitle(t('titles.glazingBasics')) }}</a>
        </li>
        <li>
          <a routerLink="/guides/making-a-glaze">{{ guideTitle(t('titles.makingAGlaze')) }}</a>
        </li>
      </ul>
    </section>
  </ng-container>`,
  styles: `
    .facts dt {
      font-weight: 600;
    }
    .facts dd {
      margin: 0 0 0.5rem;
    }
    .all-link {
      margin-inline-start: 0.5rem;
    }
    .guide-links {
      margin: 0;
    }
  `
})
export class MaterialInfoPage {
  private readonly route = inject(ActivatedRoute);
  private readonly transloco = inject(TranslocoService);
  protected readonly language = inject(PAGE_LANGUAGE);
  private readonly referenceLanguages = inject(REFERENCE_LANGUAGE_LIST);
  protected readonly shelf = inject(ShelfService);
  protected readonly formatFormula = formatFormula;
  protected readonly fixed = fixed;
  protected readonly upTo = upTo;

  protected readonly material = toSignal(this.route.data.pipe(map((data) => data['material'] as Material)), {
    requireSync: true
  });
  protected readonly slug = computed(() => materialSlug(this.material().name));
  /** Whether the page is in a language the reference pages are translated into (English is). */
  protected readonly translated = computed(() => this.referenceLanguages.includes(this.language));
  private readonly messageOf = (prefix: string): string | undefined => {
    if (!this.translated() || this.language === 'en') return undefined;
    const dict = this.transloco.getTranslation(this.language);
    const val = dict[`materials.${prefix}.${this.slug()}`];
    return typeof val === 'string' && val.trim() ? val : undefined;
  };
  protected readonly localizedName = computed(() => this.messageOf('name'));
  protected readonly localizedAliases = computed(() => {
    const raw = this.messageOf('alias');
    return raw
      ? raw
          .split('\t')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
  });
  protected readonly displayName = computed(() =>
    localizedMaterialLabel(this.material(), this.translated() ? this.language : 'en', this.localizedName())
  );
  protected readonly proseName = computed(() =>
    localizedMaterialShortName(this.material(), this.translated() ? this.language : 'en', this.localizedName())
  );
  protected readonly analysis = computed(() => analysisOf(this.material()));
  protected readonly flux = computed(() => hasFlux(this.material()));
  /** Whether its oxides are weight percent, as the chemistry reads them (a record may keep 'Percent'), or moles. */
  protected readonly inPercent = computed(() => oxidesGivenIn(this.material()) === 'percent');
  /** What the unity of a material with no flux is per, as the sentence on it says: its formula, or 100 g. */
  protected readonly noFluxNote = computed(() => NO_FLUX_NOTES[this.inPercent() ? 'analysis' : 'formula']);
  /** What the equivalent weight is for this material, as the sentence under it says. */
  protected readonly weightsNote = computed(() => {
    const weights = this.analysis().weights;
    return WEIGHTS_NOTES[weights ? equivalentKind(this.material(), weights) : 'flux'];
  });
  protected readonly lead = computed(() => hasLead(this.material()));
  protected readonly formula = computed(() => formatFormula(this.material().rawformula));
  protected readonly kind = computed(() => CATEGORY_LABELS[this.material().category ?? 'other'] ?? '');
  protected readonly status = computed(() => statusText(this.material()));
  protected readonly alsoCalledItems = computed(() => {
    const mat = this.material();
    const selfSlug = this.slug();
    const relatedRaw = (mat as Material & { relatedTo?: string | string[] }).relatedTo;
    const related = Array.isArray(relatedRaw)
      ? relatedRaw
      : typeof relatedRaw === 'string'
        ? relatedRaw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
    const seen = new Set<string>([mat.name.toLowerCase(), this.displayName().toLowerCase()]);
    const out: Array<{ name: string; path: string | null }> = [];
    for (const rawName of [...this.localizedAliases(), ...(mat.aliases ?? []), ...related]) {
      const clean = rawName.trim();
      if (!clean || seen.has(clean.toLowerCase())) continue;
      seen.add(clean.toLowerCase());
      const found = materialNamed(clean);
      const path = found && materialSlug(found.name) !== selfSlug ? materialPath(found) : null;
      out.push({ name: clean, path });
    }
    return out;
  });
  protected readonly usedInFamous = computed<ReadonlyArray<{ slug: string; name: string }>>(() => {
    const raw = this.messageOf('famous');
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Array<{ slug: string; name: string }>;
        if (Array.isArray(parsed)) return parsed;
      } catch {
        // Fall back to English famous-glaze map.
      }
    }
    return FAMOUS_BY_MATERIAL[this.slug()] ?? [];
  });
  protected readonly regions = computed(() => listOf(this.material().region ?? [], 'unit'));
  protected readonly showClaySheet = computed(() => isClayScopeTranslated(this.language));
  protected readonly materialClassLabel = computed(() => {
    const cls = this.material().traits?.materialClass;
    return cls ? optionLabel(MATERIAL_CLASSES, cls) : '';
  });
  protected readonly sheetRows = computed(() => {
    const sheet = this.material().sheet;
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
    const fired = this.material().sheet?.fired ?? [];
    return fired.map((r) => ({
      label: r.cone
        ? `Cone ${r.cone}${r.celsius ? ` (${r.celsius} °C)` : ''}`
        : r.celsius !== undefined
          ? `${r.celsius} °C`
          : '—',
      firingShrinkage: r.firingShrinkage !== undefined ? `${r.firingShrinkage}%` : '—',
      totalShrinkage: r.totalShrinkage !== undefined ? `${r.totalShrinkage}%` : '—',
      absorption: r.absorption !== undefined ? `${r.absorption}%` : '—'
    }));
  });
  private readonly textOf = (text: string) => referenceText(text, 'materials', this.language, this.referenceLanguages);
  protected readonly notes = computed(() => {
    const notes = this.material().notes;
    return (Array.isArray(notes) ? notes : notes ? [notes] : []).map(this.textOf);
  });
  /** The hazards in the page's language; '' for none. */
  protected readonly hazards = computed(() => {
    const { hazards } = this.material();
    return hazards ? this.textOf(hazards).text : '';
  });
  /** "Theoretical formula" is translated; the other sources are citations, as printed. */
  protected readonly sourceName = computed(() => {
    const name = this.material().source?.name;
    return name ? this.textOf(name).text : '';
  });
  /** Other names that have a page of their own are links. */
  private readonly named = (names: readonly string[] | undefined) =>
    (names ?? []).map((name) => {
      const found = materialNamed(name);
      return { name, path: found ? materialPath(found) : null };
    });
  protected readonly similar = computed(() => this.named(this.material().substitutes));
  protected readonly replaces = computed(() => this.named(this.material().replaces));

  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pending = inject(PendingRecipeService);
  /** This page's address as the router writes it, for sign-up to come back to (?next=, auth-page.ts). */
  protected readonly path = computed(() => materialPath(this.material()));
  /** Whether the main button is starting a trial. */
  protected readonly starting = signal(false);
  /**
   * The main button's address in the page's language (/de/recipe), for a new tab. Not a routerLink, whose own
   * navigation would take a visitor to the sign-in page while their trial starts.
   */
  protected readonly recipeAddress = inject(Location).prepareExternalUrl('/recipe');
  /** A guide's name from its page title: "How to make a glaze - Glazecalc" is "How to make a glaze". */
  protected readonly guideTitle = withoutBrand;

  constructor() {
    effect(() => {
      if (this.auth.shownSession()) void this.shelf.load();
    });
  }

  protected onShelf(): boolean {
    const keys = this.shelf.keys() ?? [];
    const mat = this.material();
    return keys.includes(libraryKey(mat)) || keys.includes('name:' + mat.name);
  }

  protected async toggleShelf(): Promise<void> {
    if (this.shelf.keys() === null) {
      await this.shelf.load();
    }
    const current = this.shelf.keys();
    if (current === null) return;
    const mat = this.material();
    const key = libraryKey(mat);
    const altKey = 'name:' + mat.name;
    const present = current.includes(key) || current.includes(altKey);
    const next = present ? current.filter((k) => k !== key && k !== altKey) : [...current, key];
    await this.shelf.save(next);
  }

  /**
   * The main button: a new recipe with this material in it, on the recipe page. A visitor
   * not signed in gets a trial first, without being asked (POST /api/guest), so the first
   * visit from a search ends in the calculator. A trial that cannot start leaves the recipe
   * page to ask for a sign-in, with the recipe still waiting. A click that opens a new tab
   * or window is the link's own.
   */
  protected async useInRecipe(event: MouseEvent): Promise<void> {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (this.starting()) return;
    this.starting.set(true);
    try {
      await this.auth.whenChecked();
      if (!this.auth.hasSession()) await this.auth.startTrial();
    } catch {
      // The recipe page's guard sends the visitor to sign in.
    }
    const material = this.material();
    this.pending.put({ title: material.name, materials: [{ ...material, amount: '' }] });
    try {
      await this.router.navigateByUrl('/recipe');
    } finally {
      this.starting.set(false);
    }
  }

  /** What search engines read about the page (shared/structured-data.ts). */
  protected readonly structured = computed(() => {
    const material = this.material();
    const displayName = this.displayName();
    const params = { name: displayName };
    const summary = materialDescriptionSummary(material);
    const preferLong = displayName.length <= SHORT_NAME && summary.length <= 12;
    const primary = translate(preferLong ? marker('meta.materialInfoLong') : marker('meta.materialInfo'), params);
    let description = withDescriptionSummary(primary, summary, displayName);
    if (preferLong && summary && description === primary) {
      description = withDescriptionSummary(translate(marker('meta.materialInfo'), params), summary, displayName);
    }
    const title = withoutBrand(translate('titles.materialInfo', params));
    const alternates = [
      ...new Set(
        [material.name, ...this.localizedAliases(), ...(material.aliases ?? [])].map((s) => s.trim()).filter(Boolean)
      )
    ].filter((alt) => alt.toLowerCase() !== displayName.toLowerCase());
    // At the page's own address in a language it is translated into (lib/pages.js); the English in any other.
    return referencePage(
      title,
      description,
      materialPath(material),
      this.crumbs(),
      'WebPage',
      this.translated() ? this.language : 'en',
      alternates.length ? { alternateName: alternates } : {}
    );
  });

  /** The trail to the page: what the page shows (gc-breadcrumb) and search engines read (shared/structured-data.ts). */
  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('reference.materials.crumb'), path: '/materials' },
    { name: this.displayName(), path: materialPath(this.material()) }
  ]);
}
