import { Location } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { BODY_CLASSES, compareSheets } from '../../../../lib/body';
import { hreflangTagsFor, languagePrefix } from '../../../../lib/regions/languages';
import { AuthService } from '../../core/auth.service';
import { LocaleService } from '../../core/locale.service';
import type { Clay } from '../../core/models';
import { PendingClayService } from '../../core/pending-clay.service';
import { isClayScopeTranslated } from '../../i18n/clay-i18n';
import {
  absorptionText,
  bodyClassLabel,
  clayFiringText,
  readerOf,
  sheetFieldHeading,
  shrinkageText
} from '../../i18n/clay-labels';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Breadcrumb } from '../../shared/breadcrumb';
import { GcClayPicker } from '../../shared/clay-picker';
import { PageHeader } from '../../shared/page-header';
import {
  SITE,
  StructuredData,
  type Crumb,
  conesLabel,
  referencePage,
  withoutBrand
} from '../../shared/structured-data';
import { STANDARD_CLAYS, clayPath, sheetAbsorption, sheetTotalShrinkage, slugOfClay } from './standard-clays';

const MAX_COMPARE = 3;

/**
 * Public Standard Clays Directory (/clays): searchable, filterable catalog of commercial and reference clays
 * in their native market languages, with a 2–3 clay side-by-side comparison tray and 1-click custom clay start.
 */
@Component({
  selector: 'gc-clays-page',
  imports: [Breadcrumb, GcClayPicker, PageHeader, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('clay.directory.title')" [lead]="t('clay.directory.lead')" />
    @if (!translated()) {
      <p class="guide-note">{{ t('clay.notTranslated') }}</p>
    }

    <div class="tool-links">
      <a class="btn btn-light border btn-sm" routerLink="/shrinkage">{{ t('clay.nav.shrinkage') }}</a>
      <a class="btn btn-light border btn-sm" routerLink="/vitrification">{{ t('clay.nav.vitrification') }}</a>
      <a class="btn btn-light border btn-sm" routerLink="/materials/compare">{{ t('clay.nav.compareMaterials') }}</a>
      <a class="btn btn-light border btn-sm" routerLink="/guides/clay-and-glaze-fit">{{ t('clay.nav.fitGuide') }}</a>
      <a class="btn btn-light border btn-sm" routerLink="/cones">{{ conesLabel(t('titles.cones')) }}</a>
    </div>

    <section class="panel" aria-labelledby="clays-find-heading">
      <h2 id="clays-find-heading" class="h4">{{ t('clay.directory.findHeading') }}</h2>
      <p class="small muted">{{ t('clay.directory.nativeNote') }}</p>
      <gc-clay-picker
        [standardClays]="standardClays"
        [allowCustom]="true"
        inputId="clays-dir-search"
        (picked)="openClay($event)"
        (createCustom)="addCustomClay($event)"
      />
    </section>

    <section class="panel" aria-labelledby="clays-custom-cta">
      <h2 id="clays-custom-cta" class="h5">{{ t('clay.directory.notListedHeading') }}</h2>
      <p class="small muted">{{ t('clay.directory.notListedText') }}</p>
      <a
        class="btn btn-primary"
        [href]="clayAddress"
        [attr.aria-busy]="starting() || null"
        (click)="startCustom($event)"
      >
        {{ t('clay.directory.addCustomCta') }}
      </a>
    </section>

    @if (compared().length) {
      <section class="panel" aria-labelledby="clays-compare-heading">
        <div class="compare-head">
          <h2 id="clays-compare-heading" class="h4 mb-0">
            {{ t('clay.directory.compareHeading', { count: compared().length }) }}
          </h2>
          <button type="button" class="btn btn-light btn-sm" (click)="clearCompare()">
            {{ t('clay.directory.clearCompare') }}
          </button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">{{ t('clay.compare.property') }}</th>
                @for (c of compared(); track slugOf(c)) {
                  <th scope="col">
                    <a
                      [href]="nativeHref(c)"
                      [attr.lang]="!isSameLanguage(c) ? c.lang || 'en' : null"
                      [attr.hreflang]="!isSameLanguage(c) ? hreflangOf(c) : null"
                      (click)="openClayLink($event, c)"
                      >{{ c.name }}</a
                    >
                    <button
                      type="button"
                      class="btn btn-link btn-sm p-0"
                      [attr.aria-label]="t('clay.directory.removeCompare', { name: c.name })"
                      (click)="toggleCompare(c)"
                    >
                      ×
                    </button>
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{{ t('clay.fields.manufacturer') }}</th>
                @for (c of compared(); track slugOf(c)) {
                  <td [attr.lang]="c.lang || null">{{ c.manufacturer || '—' }}</td>
                }
              </tr>
              <tr>
                <th scope="row">{{ t('clay.fields.bodyClass') }}</th>
                @for (c of compared(); track slugOf(c)) {
                  <td>{{ classLabel(c) || '—' }}</td>
                }
              </tr>
              <tr>
                <th scope="row">{{ t('clay.fields.firing') }}</th>
                @for (c of compared(); track slugOf(c)) {
                  <td>{{ firingOf(c) || '—' }}</td>
                }
              </tr>
              @for (row of comparedRows(); track row.field) {
                <tr>
                  <th scope="row">{{ fieldLabel(row.field) }}</th>
                  @for (val of row.values; track $index) {
                    <td class="num">{{ val || '—' }}</td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    }

    <section class="panel" aria-labelledby="clays-catalog-heading">
      <h2 id="clays-catalog-heading" class="h4">
        {{ t('clay.directory.catalogHeading', { count: standardClays.length }) }}
      </h2>
      @for (group of byClass(); track group.key) {
        <details open class="class-group">
          <summary>
            <strong>{{ group.label }}</strong>
            <span class="muted"> ({{ group.items.length }})</span>
          </summary>
          <ul class="clay-dir-grid">
            @for (clay of group.items; track slugOf(clay)) {
              <li class="clay-dir-card">
                <a
                  class="clay-dir-link"
                  [href]="nativeHref(clay)"
                  [attr.lang]="!isSameLanguage(clay) ? clay.lang || 'en' : null"
                  [attr.hreflang]="!isSameLanguage(clay) ? hreflangOf(clay) : null"
                  (click)="openClayLink($event, clay)"
                >
                  {{ clay.name }}
                </a>
                <div class="small muted">
                  @if (clay.manufacturer) {
                    <span [attr.lang]="clay.lang || null">{{ clay.manufacturer }}</span>
                  }
                  @if (firingOf(clay); as f) {
                    <span> · {{ f }}</span>
                  }
                  @if (shrinkOf(clay) !== null) {
                    <span> · {{ shrinkageText(shrinkOf(clay)!) }}</span>
                  }
                  @if (absOf(clay) !== null) {
                    <span> · {{ absorptionText(absOf(clay)!) }}</span>
                  }
                </div>
                <button
                  type="button"
                  class="btn btn-light btn-sm"
                  [class.btn-primary]="isCompared(clay)"
                  [disabled]="!isCompared(clay) && compared().length >= maxCompare"
                  (click)="toggleCompare(clay)"
                >
                  {{ t(isCompared(clay) ? 'clay.directory.comparing' : 'clay.directory.compareBtn') }}
                </button>
              </li>
            }
          </ul>
        </details>
      }
    </section>
  </ng-container>`,
  styles: `
    .tool-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    .compare-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .class-group {
      margin-top: 0.75rem;
    }
    .class-group summary {
      cursor: pointer;
      padding: 0.25rem 0;
    }
    .clay-dir-grid {
      list-style: none;
      margin: 0.5rem 0 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
      gap: 0.5rem;
    }
    .clay-dir-card {
      border: 1px solid var(--gc-border);
      border-radius: 0.375rem;
      padding: 0.5rem 0.7rem;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.15rem;
    }
    .clay-dir-link {
      font-weight: 600;
      text-decoration: none;
    }
    .clay-dir-link:hover {
      text-decoration: underline;
    }
  `
})
export class ClaysPage {
  protected readonly conesLabel = conesLabel;
  protected readonly standardClays = STANDARD_CLAYS;
  protected readonly maxCompare = MAX_COMPARE;
  protected readonly language = inject(PAGE_LANGUAGE);
  protected readonly translated = computed(() => isClayScopeTranslated(this.language));
  protected readonly starting = signal(false);
  protected readonly compareSlugs = signal<string[]>([]);

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pending = inject(PendingClayService);
  protected readonly clayAddress = inject(Location).prepareExternalUrl('/clay');

  protected readonly slugOf = slugOfClay;
  protected readonly pathOf = clayPath;
  protected readonly isSameLanguage = (clay: Clay): boolean => (clay.lang || 'en') === this.language;
  protected readonly nativeHref = (clay: Clay): string => languagePrefix(clay.lang || 'en') + clayPath(clay);
  protected readonly hreflangOf = (clay: Clay): string | null => hreflangTagsFor(clay.lang || 'en')[0] ?? null;
  private readonly locale = inject(LocaleService);
  protected readonly firingOf = (clay: Clay): string => clayFiringText(clay, readerOf(this.locale));
  protected readonly shrinkOf = sheetTotalShrinkage;
  protected readonly absOf = sheetAbsorption;
  protected readonly shrinkageText = shrinkageText;
  protected readonly absorptionText = absorptionText;

  protected readonly byClass = computed(() => {
    const groups: Array<{ key: string; label: string; items: Clay[] }> = [];
    for (const cls of BODY_CLASSES) {
      const items = STANDARD_CLAYS.filter((c) => c.bodyClass === cls.value);
      if (items.length) groups.push({ key: cls.value, label: bodyClassLabel(cls.value), items });
    }
    const ungrouped = STANDARD_CLAYS.filter((c) => !c.bodyClass);
    if (ungrouped.length)
      groups.push({ key: 'other', label: translate('clay.directory.otherClass'), items: ungrouped });
    return groups;
  });

  protected readonly compared = computed(() => {
    const slugs = this.compareSlugs();
    return slugs.map((s) => STANDARD_CLAYS.find((c) => slugOfClay(c) === s)).filter((c): c is Clay => Boolean(c));
  });

  protected readonly comparedRows = computed(() => {
    const list = this.compared();
    return list.length ? compareSheets(list) : [];
  });

  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('clay.directory.crumb'), path: '/clays' }
  ]);

  protected readonly structured = computed(() => {
    const lang = this.translated() ? this.language : 'en';
    return referencePage(
      withoutBrand(translate('titles.clays')),
      translate('meta.clays'),
      '/clays',
      this.crumbs(),
      'CollectionPage',
      lang,
      {
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: STANDARD_CLAYS.length,
          itemListElement: STANDARD_CLAYS.map((clay, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: clay.name,
            url: `${SITE}${languagePrefix(clay.lang || 'en')}${clayPath(clay)}`
          }))
        }
      }
    );
  });

  protected classLabel(clay: Clay): string {
    return bodyClassLabel(clay.bodyClass);
  }

  protected fieldLabel(field: string): string {
    return sheetFieldHeading(field);
  }

  protected isCompared(clay: Clay): boolean {
    return this.compareSlugs().includes(slugOfClay(clay));
  }

  protected toggleCompare(clay: Clay): void {
    const slug = slugOfClay(clay);
    const current = this.compareSlugs();
    if (current.includes(slug)) {
      this.compareSlugs.set(current.filter((s) => s !== slug));
    } else if (current.length < MAX_COMPARE) {
      this.compareSlugs.set([...current, slug]);
    }
  }

  protected clearCompare(): void {
    this.compareSlugs.set([]);
  }

  protected openClay(clay: Clay): void {
    void this.router.navigateByUrl(clayPath(clay));
  }

  protected openClayLink(event: MouseEvent, clay: Clay): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.openClay(clay);
  }

  protected async addCustomClay(name: string): Promise<void> {
    await this.launchCustom(name);
  }

  protected async startCustom(event: MouseEvent): Promise<void> {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    await this.launchCustom('');
  }

  private async launchCustom(name: string): Promise<void> {
    if (this.starting()) return;
    this.starting.set(true);
    try {
      await this.auth.whenChecked();
      if (!this.auth.hasSession()) await this.auth.startTrial();
    } catch {
      // Signed-in guard handles sign-in redirect if trial unavailable.
    }
    this.pending.put({ name: name.trim(), kind: 'clay body' });
    try {
      await this.router.navigateByUrl('/clay');
    } finally {
      this.starting.set(false);
    }
  }
}
