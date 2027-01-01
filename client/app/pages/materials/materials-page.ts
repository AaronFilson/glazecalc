import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, TranslocoService, translate } from '@jsverse/transloco';
import { languagePrefix } from '../../../../lib/regions/languages';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { RichText } from '../../i18n/rich-text';
import { CATEGORY_LABELS, byNameIn, folded, statusText } from '../../shared/library-info';
import { Breadcrumb } from '../../shared/breadcrumb';
import { PageHeader } from '../../shared/page-header';
import {
  SITE,
  type Crumb,
  StructuredData,
  conesLabel,
  referencePage,
  withoutBrand
} from '../../shared/structured-data';
import { REFERENCE_LANGUAGE_LIST } from './reference-text';
import { STANDARD_MATERIALS, localizedMaterialLabel, materialPath, materialSlug } from './standard-materials';

/** The standard materials, each linking to its own page (material-info-page.ts), by kind. */
@Component({
  selector: 'gc-materials-page',
  imports: [Breadcrumb, PageHeader, RichText, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header
      [title]="t('reference.materials.heading')"
      [lead]="t('reference.materials.lead', { count: count })"
    />
    @if (!translated) {
      <p class="guide-note">{{ t('reference.notTranslated') }}</p>
    }
    <p>{{ t('reference.materials.intro') }}</p>
    <p>
      <gc-rich
        [text]="t('reference.materials.careAbout')"
        [links]="{ mixing: '/guides/safe-mixing', home: '/guides/home-safety' }"
      />
    </p>
    <div class="tool-links no-print">
      <a class="btn btn-light border btn-sm" routerLink="/materials/compare">{{
        withoutBrand(t('titles.materialsCompare'))
      }}</a>
      <a class="btn btn-light border btn-sm" routerLink="/clays">{{ t('nav.clays') }}</a>
      <a class="btn btn-light border btn-sm" routerLink="/cones">{{ conesLabel(t('titles.cones')) }}</a>
    </div>
    <div class="materials-filter mb-3 no-print">
      <label class="form-label" for="materials-search">{{ t('reference.materials.filterLabel') }}</label>
      <input
        id="materials-search"
        type="search"
        class="form-control form-control-sm materials-search-input"
        autocomplete="off"
        [placeholder]="t('reference.materials.filterPlaceholder')"
        [value]="query()"
        (input)="query.set($any($event.target).value)"
      />
    </div>
    @for (group of groups(); track group.category) {
      <section class="panel" [attr.aria-labelledby]="'kind-' + group.category">
        <h2 [id]="'kind-' + group.category">{{ group.label }}</h2>
        <ul class="material-list">
          @for (item of group.materials; track item.path) {
            <li>
              <a [routerLink]="item.path">{{ item.name }}</a>
              @if (item.status) {
                <span class="status-badge">{{ item.status }}</span>
              }
            </li>
          }
        </ul>
      </section>
    } @empty {
      <p class="muted">{{ t('standard.nothingMatches') }}</p>
    }
    <p>
      <gc-rich [text]="t('reference.materials.own')" [links]="{ own: '/material', cones: '/cones' }" />
    </p>
  </ng-container>`,
  styles: `
    .tool-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    .materials-search-input {
      max-width: 24rem;
    }
    .material-list {
      columns: 16rem;
      column-gap: 1.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .material-list li {
      break-inside: avoid;
      overflow-wrap: anywhere;
      padding: 0.15rem 0;
    }
  `
})
export class MaterialsPage {
  protected readonly conesLabel = conesLabel;
  protected readonly withoutBrand = withoutBrand;
  private readonly transloco = inject(TranslocoService);
  protected readonly language = inject(PAGE_LANGUAGE);
  /** Whether the page is in a language the reference pages are translated into (English is). */
  protected readonly translated = inject(REFERENCE_LANGUAGE_LIST).includes(this.language);
  protected readonly count = STANDARD_MATERIALS.length;
  protected readonly query = signal('');

  /** The materials by kind, in the order of CATEGORY_LABELS, each kind's by localized display name. */
  protected readonly groups = computed(() => {
    const lang = this.translated ? this.language : 'en';
    const dict = lang !== 'en' ? this.transloco.getTranslation(lang) : {};
    const words = folded(this.query().trim()).split(/\s+/).filter(Boolean);
    const byName = byNameIn(lang);
    return Object.entries(CATEGORY_LABELS)
      .map(([category, label]) => ({
        category,
        label,
        materials: STANDARD_MATERIALS.filter((material) => (material.category ?? 'other') === category)
          .map((material) => {
            const slug = materialSlug(material.name);
            const locName =
              typeof dict[`materials.name.${slug}`] === 'string'
                ? (dict[`materials.name.${slug}`] as string)
                : undefined;
            const locAliases =
              typeof dict[`materials.alias.${slug}`] === 'string' ? (dict[`materials.alias.${slug}`] as string) : '';
            const related = (material as { relatedTo?: string | string[] }).relatedTo;
            const relatedText = Array.isArray(related) ? related.join(' ') : (related ?? '');
            const display = localizedMaterialLabel(material, lang, locName);
            const haystack = folded(
              [
                display,
                material.name,
                locAliases,
                ...(material.aliases ?? []),
                material.rawformula ?? '',
                relatedText
              ].join(' ')
            );
            return {
              name: display,
              path: materialPath(material),
              status: statusText(material),
              matches: words.every((w) => haystack.includes(w))
            };
          })
          .filter((item) => item.matches)
          .sort(byName)
      }))
      .filter((group) => group.materials.length);
  });

  /** The trail to the page: what the page shows (gc-breadcrumb) and search engines read (shared/structured-data.ts). */
  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('reference.materials.crumb'), path: '/materials' }
  ]);

  /** What search engines read about the page (shared/structured-data.ts). */
  protected readonly structured = computed(() => {
    const lang = this.translated ? this.language : 'en';
    const prefix = languagePrefix(lang);
    return referencePage(
      withoutBrand(translate('titles.materials')),
      translate('meta.materials'),
      '/materials',
      this.crumbs(),
      'CollectionPage',
      lang,
      {
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: STANDARD_MATERIALS.length,
          itemListElement: STANDARD_MATERIALS.map((material, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE}${prefix}${materialPath(material)}`
          }))
        }
      }
    );
  });
}
