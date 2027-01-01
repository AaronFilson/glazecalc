import { Location } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { map } from 'rxjs';
import { formatFormula } from '../../../../lib/chemistry';
import { materialSlug } from '../../../../lib/material-slug';
import { regionFor } from '../../../../lib/regions';
import { AuthService } from '../../core/auth.service';
import { FIRST_RENDER, prerenderRegion } from '../../core/first-render';
import { Recipe } from '../../core/models';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { PreferencesService } from '../../core/preferences.service';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { cleanFamousDescription, cleanFamousTitle, isNativeRedundant } from '../../i18n/titles';
import { fixed, formatPlain } from '../../shared/format';
import { REGIONS, chosenRegion } from '../../shared/library-info';
import { Breadcrumb } from '../../shared/breadcrumb';
import { localizedMaterialLabel } from '../../shared/material-label';
import { PageHeader } from '../../shared/page-header';
import {
  PAGE_MODIFIED,
  PAGE_PUBLISHED,
  type Crumb,
  StructuredData,
  article,
  pageAddress,
  spatialCoverage,
  withoutBrand
} from '../../shared/structured-data';
import { RecipeLimits } from '../recipe/recipe-limits';
import {
  FamousGlaze,
  LocalVersion,
  celsiusText,
  glazeFiringBlock,
  localVersion,
  nameIn,
  nativeRecipe,
  nativeUnity,
  proseIn,
  versionMaterials
} from './famous-glaze';

/** The atmospheres' names, as the keys of their messages. */
export const ATMOSPHERE_KEYS: Readonly<Record<string, string>> = {
  oxidation: marker('famous.atmospheres.oxidation'),
  reduction: marker('famous.atmospheres.reduction'),
  neutral: marker('famous.atmospheres.neutral'),
  wood: marker('famous.atmospheres.wood'),
  salt: marker('famous.atmospheres.salt'),
  soda: marker('famous.atmospheres.soda')
};

const VERDICT_KEYS: Readonly<Record<LocalVersion['verdict'], string>> = {
  close: marker('famous.local.close'),
  fair: marker('famous.local.fair'),
  poor: marker('famous.local.poor')
};

const GUIDE_TITLE_KEYS: Readonly<Record<string, string>> = {
  '/guides/glazing-basics': marker('titles.glazingBasics'),
  '/guides/making-a-glaze': marker('titles.makingAGlaze'),
  '/guides/safe-mixing': marker('titles.safeMixing'),
  '/guides/home-safety': marker('titles.homeSafety'),
  '/guides/firing': marker('titles.firing'),
  '/guides/teaching-glaze-calculation': marker('titles.teachingGlazeCalculation')
};

/** The order of a unity formula's rows: fluxes, then the middle, then the glass formers. */
const unityRows = (unity: Record<string, number>): Array<{ oxide: string; amount: number }> =>
  Object.entries(unity)
    .filter(([, amount]) => amount > 0.0005)
    .map(([oxide, amount]) => ({ oxide, amount }));

/**
 * A famous glaze's page (docs/famous-glazes.md): what it is and where it comes from, its native recipe
 * with its unity formula and limits as the recipe page shows them (or, for a lead glaze, its historic
 * analysis alone), the version from the materials sold where the reader is, its safety notes, and every
 * source. The main button opens the recipe as the material pages' does: a trial first for a visitor.
 */
@Component({
  selector: 'gc-famous-glaze-page',
  imports: [Breadcrumb, PageHeader, RecipeLimits, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header
      [title]="name()"
      [lead]="nativeRedundant() ? origin().text : t('famous.glaze.lead', { native: glaze().native.name })"
    />
    @if (english()) {
      <p class="guide-note">{{ t('famous.notTranslated') }}</p>
    }

    <section class="panel" aria-labelledby="famous-about">
      <h2 id="famous-about">{{ t('famous.glaze.aboutHeading', { name: name() }) }}</h2>
      <p [attr.lang]="summary().english ? 'en' : null">{{ summary().text }}</p>
      <dl class="facts">
        <dt>{{ t('famous.glaze.nativeName') }}</dt>
        <dd>
          <span [attr.lang]="glaze().native.lang">{{ glaze().native.name }}</span>
        </dd>
        <dt>{{ t('famous.glaze.origin') }}</dt>
        <dd [attr.lang]="origin().english ? 'en' : null">{{ origin().text }}</dd>
        <dt>{{ t('famous.glaze.period') }}</dt>
        <dd [attr.lang]="period().english ? 'en' : null">{{ period().text }}</dd>
        <dt>{{ t('famous.glaze.firing') }}</dt>
        <dd>
          @if (glaze().firing.cone) {
            <a routerLink="/cones">{{ firingText() }}</a>
          } @else {
            {{ firingText() }}
          }
          @if (firingNote().text) {
            <br /><span [attr.lang]="firingNote().english ? 'en' : null">{{ firingNote().text }}</span>
          }
        </dd>
      </dl>
    </section>

    @if (glaze().lead) {
      <p class="guide-warning" role="note" id="famous-history">{{ t('famous.glaze.historyOnly') }}</p>
    }

    @if (glaze().recipe; as recipe) {
      <section class="panel" aria-labelledby="famous-recipe">
        <div class="famous-head-row">
          <h2 id="famous-recipe" class="mb-0">{{ t('famous.glaze.recipeHeading') }}</h2>
          <a
            class="btn btn-outline-primary btn-sm"
            [href]="adjustAddress()"
            [attr.aria-busy]="starting() || null"
            (click)="open($event)"
            >{{ t('actions.openAndAdjust') }}</a
          >
        </div>
        @if (recipeNote().text) {
          <p [attr.lang]="recipeNote().english ? 'en' : null">{{ recipeNote().text }}</p>
        }
        <table class="table table-sm famous-table">
          <thead>
            <tr>
              <th scope="col">{{ t('famous.glaze.material') }}</th>
              <th scope="col" class="num">{{ t('famous.glaze.amount') }}</th>
            </tr>
          </thead>
          <tbody>
            @for (line of recipe.lines; track line.record.name) {
              <tr>
                <th scope="row">
                  <bdi
                    ><a [routerLink]="materialHref(line.record.name)">{{ materialLabel(line.record.name) }}</a></bdi
                  >
                </th>
                <td class="num">{{ formatPlain(line.amount) }}</td>
              </tr>
            }
            @for (line of recipe.additives; track line.record.name) {
              <tr>
                <th scope="row">
                  <bdi>+ {{ line.record.name }}</bdi>
                </th>
                <td class="num">{{ formatPlain(line.amount) }}</td>
              </tr>
            }
          </tbody>
        </table>
        @if (unity(); as unity) {
          <h3 class="h5">{{ t('famous.glaze.unityHeading') }}</h3>
          <table class="table table-sm famous-table" id="famous-unity">
            <tbody>
              @for (row of unityRows(unity); track row.oxide) {
                <tr>
                  <th scope="row" translate="no">{{ formatFormula(row.oxide) }}</th>
                  <td class="num">{{ fixed(row.amount, 3) }}</td>
                </tr>
              }
            </tbody>
          </table>
          <gc-recipe-limits
            [unity]="unity"
            [firedAt]="glazeFiring().firedAt"
            [firing]="glazeFiring().firing ?? ''"
            [materials]="lineNames()"
          />
        }
      </section>
    }

    @if (glaze().analysis; as analysis) {
      <section class="panel" aria-labelledby="famous-analysis">
        <h2 id="famous-analysis">{{ t('famous.glaze.analysisHeading') }}</h2>
        @if (analysisNote().text) {
          <p [attr.lang]="analysisNote().english ? 'en' : null">{{ analysisNote().text }}</p>
        }
        <table class="table table-sm famous-table">
          <thead>
            <tr>
              <th scope="col">{{ t('famous.glaze.oxide') }}</th>
              <th scope="col" class="num">{{ t('famous.glaze.percent') }}</th>
            </tr>
          </thead>
          <tbody>
            @for (row of analysisRows(); track row.oxide) {
              <tr>
                <th scope="row" translate="no">{{ formatFormula(row.oxide) }}</th>
                <td class="num">{{ formatPlain(row.amount) }}</td>
              </tr>
            }
          </tbody>
        </table>
      </section>
    }

    <section class="panel" aria-labelledby="famous-local">
      <h2 id="famous-local">
        {{ glaze().lead ? t('famous.local.leadFreeHeading') : t('famous.local.heading') }}
      </h2>
      @if (glaze().leadFree; as version) {
        <p [attr.lang]="leadFreeNote().english ? 'en' : null">{{ leadFreeNote().text }}</p>
        @if (!version.tested) {
          <p class="guide-warning" role="note" id="famous-untested">
            <strong>{{ t('famous.local.untested') }}</strong> {{ t('famous.local.testFirst') }}
          </p>
        }
      } @else {
        <p>{{ t('famous.local.intro') }}</p>
        @if (glaze().recipe?.tested === false || (!glaze().lead && !glaze().recipe && !!glaze().analysis)) {
          <p class="guide-warning" role="note" id="famous-untested">
            <strong>{{ t('famous.local.untested') }}</strong> {{ t('famous.local.testFirst') }}
          </p>
        }
      }
      <label class="form-label" for="famous-region">{{ t('famous.local.region') }}</label>
      <select
        id="famous-region"
        class="form-select famous-region"
        [value]="shownLibrary()"
        (change)="pickLibrary($any($event.target).value)"
      >
        @for (option of regions; track option.value) {
          <option [value]="option.value" [selected]="option.value === shownLibrary()">
            {{ option.value ? option.label : glaze().leadFree ? t('famous.local.proposal') : t('famous.local.pick') }}
          </option>
        }
      </select>
      @if (local(); as version) {
        <table class="table table-sm famous-table" id="famous-local-recipe">
          <tbody>
            @for (line of version.materials; track line.name) {
              <tr>
                <th scope="row">
                  <bdi
                    ><a [routerLink]="materialHref(line.name)">{{ materialLabel(line.name) }}</a></bdi
                  >
                </th>
                <td class="num">{{ formatPlain(line.amount) }}</td>
              </tr>
            }
            @for (line of version.additives; track line.name) {
              <tr>
                <th scope="row">
                  <bdi>+ {{ line.name }}</bdi>
                </th>
                <td class="num">{{ formatPlain(line.amount) }}</td>
              </tr>
            }
          </tbody>
        </table>
        <p class="small">{{ t(verdictKeys[version.verdict]) }}</p>
        @if (glaze().recipe) {
          <p>
            <a
              id="famous-open-local"
              class="btn btn-outline-primary btn-sm"
              [href]="localAdjustAddress()"
              [attr.aria-busy]="starting() || null"
              (click)="openLocal($event)"
              >{{ t('famous.glaze.open') }}</a
            >
          </p>
        }
      } @else if (localShown()) {
        <p>{{ library() ? t('famous.local.none') : t('famous.local.choose') }}</p>
      }
    </section>

    <section class="panel" aria-labelledby="famous-use">
      <h2 id="famous-use">{{ t('famous.glaze.useHeading') }}</h2>
      <p>
        <a
          id="famous-open"
          class="btn btn-primary"
          [href]="recipeAddress"
          [attr.aria-busy]="starting() || null"
          (click)="open($event)"
          >{{ glaze().lead ? t('famous.glaze.openLeadFree') : t('famous.glaze.open') }}</a
        >
        <a class="btn btn-light border all-link" routerLink="/famous-glazes">{{ t('famous.glaze.allLink') }}</a>
      </p>
      @if (!auth.shownSession() || auth.shownTrial()) {
        <p>
          <a id="famous-signup" class="btn btn-success" routerLink="/signup" [queryParams]="{ next: path() }">{{
            t('nav.createAccount')
          }}</a>
        </p>
      }
    </section>

    <section class="panel" aria-labelledby="famous-safety">
      <h2 id="famous-safety">{{ t('famous.glaze.safetyHeading') }}</h2>
      <p [attr.lang]="safety().english ? 'en' : null">{{ safety().text }}</p>
      <ul class="guide-links">
        <li>
          <a routerLink="/guides/safe-mixing">{{ t('famous.glaze.safeMixing') }}</a>
        </li>
        @if (glaze().lead) {
          <li>
            <a routerLink="/guides/home-safety">{{ t('famous.glaze.homeSafety') }}</a>
          </li>
        }
        <li>
          <a routerLink="/guides/firing">{{ t('famous.glaze.firingGuide') }}</a>
        </li>
        <li>
          <a routerLink="/guides/making-a-glaze">{{ t('famous.glaze.makingGuide') }}</a>
        </li>
        @for (guide of extraGuides(); track guide.path) {
          <li>
            <a [routerLink]="guide.path">{{ guide.title }}</a>
          </li>
        }
      </ul>
    </section>

    @if (relatedGlazes().length) {
      <section class="panel" aria-labelledby="famous-related">
        <h2 id="famous-related">{{ t('famous.glaze.relatedHeading') }}</h2>
        <ul class="guide-links">
          @for (item of relatedGlazes(); track item.slug) {
            <li>
              <a [routerLink]="'/famous-glazes/' + item.slug">{{ item.name }}</a>
            </li>
          }
        </ul>
      </section>
    }

    <section class="panel" aria-labelledby="famous-sources">
      <h2 id="famous-sources">{{ t('famous.glaze.sourcesHeading') }}</h2>
      <ol class="famous-sources">
        @for (source of glaze().sources; track source.id) {
          <li [id]="'source-' + source.id">
            <span lang="und">{{ source.citation }}</span>
            @if (source.url) {
              <a [href]="source.url" rel="noopener">{{ t('famous.glaze.link') }}</a>
            } @else if (source.isbn) {
              ISBN {{ source.isbn }}
            }
            @if (source.opened) {
              <span class="muted">({{ t('famous.glaze.opened', { date: source.opened }) }})</span>
            }
          </li>
        }
      </ol>
    </section>
  </ng-container>`,
  styles: `
    .facts dt {
      font-weight: 600;
    }
    .facts dd {
      margin: 0 0 0.5rem;
    }
    .famous-table {
      max-width: 28rem;
    }
    .famous-table th[scope='row'] {
      font-weight: normal;
    }
    .num {
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
    .famous-region {
      max-width: 20rem;
      margin-bottom: 0.75rem;
    }
    .all-link {
      margin-inline-start: 0.5rem;
    }
    .famous-head-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
  `
})
export class FamousGlazePage {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  protected readonly language = inject(PAGE_LANGUAGE);
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pending = inject(PendingRecipeService);
  private readonly preferences = inject(PreferencesService);
  private readonly firstRender = inject(FIRST_RENDER);
  private readonly pageModified = inject(PAGE_MODIFIED);
  private readonly pagePublished = inject(PAGE_PUBLISHED);
  protected readonly formatFormula = formatFormula;
  protected readonly formatPlain = formatPlain;
  protected readonly fixed = fixed;
  protected readonly materialHref = (name: string): string => '/materials/' + materialSlug(name);
  protected readonly materialLabel = (name: string): string =>
    localizedMaterialLabel({ name }, this.language, this.glaze().materialNames?.[name]);
  protected readonly unityRows = unityRows;
  protected readonly regions = REGIONS;
  protected readonly verdictKeys = VERDICT_KEYS;

  protected readonly glaze = toSignal(this.route.data.pipe(map((data) => data['glaze'] as FamousGlaze)), {
    requireSync: true
  });
  protected readonly name = computed(() => nameIn(this.glaze(), this.language));
  protected readonly nativeRedundant = computed(() => isNativeRedundant(this.name(), this.glaze().native.name));
  private readonly prose = (text: FamousGlaze['summary'] | undefined) => proseIn(text, this.language);
  protected readonly summary = computed(() => this.prose(this.glaze().summary));
  protected readonly origin = computed(() => this.prose(this.glaze().origin));
  protected readonly period = computed(() => this.prose(this.glaze().period));
  protected readonly safety = computed(() => this.prose(this.glaze().safety));
  protected readonly firingNote = computed(() => this.prose(this.glaze().firing.note));
  protected readonly recipeNote = computed(() => this.prose(this.glaze().recipe?.note));
  protected readonly analysisNote = computed(() => this.prose(this.glaze().analysis?.note));
  protected readonly leadFreeNote = computed(() => this.prose(this.glaze().leadFree?.note));
  /** Whether any of the glaze's own words show in English on a page in another language. */
  protected readonly english = computed(() =>
    [this.summary(), this.origin(), this.period(), this.safety()].some((text) => text.english)
  );
  protected readonly firingText = computed(() => {
    const { cone, celsius, atmosphere } = this.glaze().firing;
    const parts = [cone ? translate('famous.glaze.cone', { cone }) : '', celsiusText(celsius)].filter(Boolean);
    const air = ATMOSPHERE_KEYS[atmosphere];
    return [parts.join(', '), air ? translate(air) : atmosphere].filter(Boolean).join('; ');
  });
  protected readonly glazeFiring = computed(() => glazeFiringBlock(this.glaze()));
  protected readonly unity = computed(() => nativeUnity(this.glaze()));
  protected readonly lineNames = computed(() => (this.glaze().recipe?.lines ?? []).map((line) => line.record.name));
  protected readonly analysisRows = computed(() =>
    Object.entries(this.glaze().analysis?.oxides ?? {}).map(([oxide, amount]) => ({ oxide, amount }))
  );

  /** Extra guides configured in `glaze.guides` beyond the three standard safety/firing/making links. */
  protected readonly extraGuides = computed(() => {
    const always = new Set(['/guides/safe-mixing', '/guides/firing', '/guides/making-a-glaze', '/guides/home-safety']);
    return (this.glaze().guides ?? [])
      .filter((path) => !always.has(path) && path in GUIDE_TITLE_KEYS)
      .map((path) => ({ path, title: withoutBrand(translate(GUIDE_TITLE_KEYS[path]!)) }));
  });

  protected readonly relatedGlazes = computed(() =>
    (this.glaze().related ?? []).map((item) => ({
      slug: item.slug,
      name: item.names[this.language]?.trim() || item.names.en
    }))
  );

  /** The library's region the version is made for: the reader's from Settings, or as chosen here. */
  protected readonly library = signal<string>(
    regionFor(this.preferences.region())?.library ??
      (REGIONS.some((r) => r.value === chosenRegion()) ? chosenRegion() : '')
  );
  /**
   * During SSR and hydration's first render, always use `''` so prerendered HTML carries the deterministic
   * lead-free proposal (`versions['']`) and its material links for search engines without hydration mismatch.
   */
  protected readonly shownLibrary = computed(() => (this.firstRender() ? '' : this.library()));
  protected readonly localShown = computed(() => !this.firstRender());
  /** The version for the region (or the deterministic `''` proposal during first render); null where none was made. */
  protected readonly local = computed(() => localVersion(this.glaze(), this.shownLibrary()));

  protected pickLibrary(value: string): void {
    this.library.set(value);
  }

  protected readonly path = computed(() => '/famous-glazes/' + this.glaze().slug);
  protected readonly starting = signal(false);
  /**
   * The main button's address in the page's language (/de/recipe), for a new tab.
   */
  protected readonly recipeAddress = this.location.prepareExternalUrl('/recipe');
  protected readonly adjustAddress = computed(() =>
    this.location.prepareExternalUrl('/recipe?famous=' + encodeURIComponent(this.glaze().slug))
  );
  protected readonly localAdjustAddress = computed(() => {
    const region = this.shownLibrary() || (this.glaze().lead ? '' : 'US');
    const suffix = region ? '&region=' + encodeURIComponent(region) : '';
    return this.location.prepareExternalUrl('/recipe?famous=' + encodeURIComponent(this.glaze().slug) + suffix);
  });

  /** The regional or lead-free version as a recipe for the recipe page; null if none was made. */
  private async localRecipeToOpen(): Promise<Recipe | null> {
    const glaze = this.glaze();
    const chosen = this.library() || (glaze.lead ? '' : 'US');
    const version = localVersion(glaze, chosen);
    if (!version) return null;
    const records = chosen
      ? (await import('../materials/standard-materials')).STANDARD_MATERIALS
      : (glaze.leadFree?.prefer ?? []);
    const materials = versionMaterials(version, records);
    if (!materials) return null;
    const { firedAt, firing } = glazeFiringBlock(glaze, glaze.lead);
    return {
      title: glaze.lead ? translate('famous.glaze.leadFreeTitle', { name: this.name() }) : this.name(),
      notes: translate('famous.local.untestedNote'),
      materials,
      additives: version.additives,
      ...(firedAt && { firedAt }),
      ...(firing && { firing })
    };
  }

  /** The recipe the main button opens: the native one, or the regional/lead-free version. */
  private async recipeToOpen(): Promise<Recipe | null> {
    const glaze = this.glaze();
    const native = nativeRecipe(glaze, this.name());
    if (native) return native;
    return this.localRecipeToOpen();
  }

  /** As the material pages' main button: a trial first for a visitor, then the recipe page with the recipe. */
  private async openWith(event: MouseEvent, getRecipe: () => Promise<Recipe | null>): Promise<void> {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (this.starting()) return;
    this.starting.set(true);
    try {
      const recipe = await getRecipe();
      try {
        await this.auth.whenChecked();
        if (!this.auth.hasSession()) await this.auth.startTrial();
      } catch {
        // The recipe page's guard sends the visitor to sign in.
      }
      if (recipe) this.pending.put(recipe);
      await this.router.navigateByUrl('/recipe');
    } finally {
      this.starting.set(false);
    }
  }

  protected open(event: MouseEvent): Promise<void> {
    return this.openWith(event, () => this.recipeToOpen());
  }

  protected openLocal(event: MouseEvent): Promise<void> {
    return this.openWith(event, () => this.localRecipeToOpen());
  }

  /** The trail to the page: what the page shows (gc-breadcrumb) and search engines read (shared/structured-data.ts). */
  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('famous.index.crumb'), path: '/famous-glazes' },
    { name: this.name(), path: this.path() }
  ]);

  protected readonly structured = computed(() => {
    const glaze = this.glaze();
    const name = this.name();
    const native = glaze.native.name;
    const headline = withoutBrand(cleanFamousTitle(translate('titles.famousGlaze', { name: '\uE000', native }), name));
    const description = cleanFamousDescription(
      translate('meta.famousGlaze', { name: '\uE000', native: '\uE001' }),
      name,
      native
    );
    const contentLang = this.english() ? 'en' : this.language;
    const address = pageAddress(contentLang, this.path());
    const citations = glaze.sources.map((s) => s.url ?? (s.isbn ? `ISBN ${s.isbn}` : s.citation));
    const nativeRegion = prerenderRegion(glaze.native.lang);
    const coverage = spatialCoverage([...(nativeRegion ? [nativeRegion] : []), 'US', 'GB', 'EU', 'AU', 'JP']);
    return article(
      headline,
      description,
      contentLang,
      address,
      this.pageModified(address),
      this.crumbs(),
      contentLang,
      {
        published: this.pagePublished(address),
        extra: {
          ...(!isNativeRedundant(name, native) && { alternateName: native }),
          ...(citations.length && { citation: citations }),
          ...(coverage && { spatialCoverage: coverage })
        }
      }
    );
  });
}
