import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { map } from 'rxjs';
import { languagePrefix } from '../../../../lib/regions/languages';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { isNativeRedundant } from '../../i18n/titles';
import { Breadcrumb } from '../../shared/breadcrumb';
import { PageHeader } from '../../shared/page-header';
import { SITE, type Crumb, StructuredData, referencePage, withoutBrand } from '../../shared/structured-data';
import { FamousGlaze, celsiusText, nameIn, proseIn } from './famous-data';

/**
 * The famous glazes (docs/famous-glazes.md): each published one, with its native name and where it comes
 * from. It opens only once one is published (famous-route.ts), and says more are coming.
 */
@Component({
  selector: 'gc-famous-glazes-page',
  imports: [Breadcrumb, PageHeader, RouterLink, StructuredData, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('famous.index.title')" [lead]="t('famous.index.lead')" />
    <section class="panel" aria-labelledby="famous-list">
      <h2 id="famous-list">{{ t('famous.index.listHeading') }}</h2>
      <ul class="famous-list">
        @for (item of items(); track item.slug) {
          <li>
            <a [routerLink]="'/famous-glazes/' + item.slug">{{ item.name }}</a>
            @if (!item.nativeRedundant) {
              <span [attr.lang]="item.nativeLang"> ({{ item.native }})</span>
            }
            @if (item.firing) {
              <span class="muted"> · {{ item.firing }}</span>
            }
            <br />
            <span class="muted" [attr.lang]="item.originEnglish ? 'en' : null">{{ item.origin }}</span>
          </li>
        }
      </ul>
      <p>{{ t('famous.index.more') }}</p>
    </section>
  </ng-container>`,
  styles: `
    .famous-list li {
      margin-bottom: 0.75rem;
    }
  `
})
export class FamousGlazesPage {
  private readonly route = inject(ActivatedRoute);
  private readonly language = inject(PAGE_LANGUAGE);
  protected readonly glazes = toSignal(this.route.data.pipe(map((data) => data['glazes'] as FamousGlaze[])), {
    requireSync: true
  });
  protected readonly items = computed(() =>
    this.glazes().map((glaze) => {
      const origin = proseIn(glaze.origin, this.language);
      const name = nameIn(glaze, this.language);
      const native = glaze.native.name;
      const cone = glaze.firing?.cone ? translate('famous.glaze.cone', { cone: glaze.firing.cone }) : '';
      const temp = celsiusText(glaze.firing?.celsius);
      return {
        slug: glaze.slug,
        name,
        native,
        nativeLang: glaze.native.lang,
        nativeRedundant: isNativeRedundant(name, native),
        firing: [cone, temp].filter(Boolean).join(', '),
        origin: origin.text,
        originEnglish: origin.english
      };
    })
  );
  /** The trail to the page: what the page shows (gc-breadcrumb) and search engines read (shared/structured-data.ts). */
  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('famous.index.crumb'), path: '/famous-glazes' }
  ]);
  protected readonly structured = computed(() => {
    const prefix = languagePrefix(this.language);
    return referencePage(
      withoutBrand(translate('titles.famousGlazes')),
      translate('meta.famousGlazes'),
      '/famous-glazes',
      this.crumbs(),
      'CollectionPage',
      this.language,
      {
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: this.items().map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: `${SITE}${prefix}/famous-glazes/${item.slug}`
          }))
        }
      }
    );
  });
}
