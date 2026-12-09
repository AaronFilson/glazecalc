import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { ApiResourceFactory } from '../../core/api-resource.service';
import { AuthService } from '../../core/auth.service';
import { errorMessage } from '../../core/error-message';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { RichText } from '../../i18n/rich-text';
import { Advice } from '../../core/models';
import { Busy } from '../../shared/busy';
import { FieldCheck, FieldChecks, required } from '../../shared/field-checks';
import { listOf } from '../../shared/format';
import { Breadcrumb } from '../../shared/breadcrumb';
import { Notices, NoticesList } from '../../shared/notices';
import { PageHeader } from '../../shared/page-header';
import { Removal, RemoveButton } from '../../shared/remove-button';
import { standardText } from '../../shared/library-info';
import { type Crumb, StructuredData, referencePage, withoutBrand } from '../../shared/structured-data';
import { STANDARD_ADVICE } from './standard-advice';

@Component({
  selector: 'gc-advice-page',
  imports: [
    Breadcrumb,
    FieldCheck,
    FormsModule,
    NoticesList,
    PageHeader,
    RemoveButton,
    RichText,
    StructuredData,
    TranslocoDirective
  ],
  template: `<ng-container *transloco="let t">
    <gc-structured-data [data]="structured()" />
    <gc-breadcrumb [crumbs]="crumbs()" />
    <gc-page-header [title]="t('site.advice.title')" [lead]="t('site.advice.lead')" />
    <gc-notices [notices]="notices" />

    @if (!signedIn()) {
      <p class="help-text">
        <gc-rich [text]="t('site.advice.signUp')" [links]="{ signup: '/signup', signin: '/signin' }" />
      </p>
    }

    <p class="help-text">
      <gc-rich
        [text]="t('site.advice.defectsLink')"
        [links]="{
          basics: '/guides/glazing-basics#fit-and-defects',
          making: '/guides/making-a-glaze'
        }"
      />
    </p>

    <section class="tech-info">
      <div class="advice-head-row">
        <h2 class="mb-0">{{ t('site.advice.generalHeading') }}</h2>
        <div class="no-print">
          <label class="visually-hidden" for="advice-filter">{{ t('site.advice.filterLabel') }}</label>
          <input
            id="advice-filter"
            type="search"
            class="form-control form-control-sm"
            [placeholder]="t('site.advice.filterLabel')"
            [ngModel]="filterQuery()"
            (ngModelChange)="filterQuery.set($event)"
          />
        </div>
      </div>
      <ul class="general-advice">
        @for (adv of filteredStandardAdvice(); track adv._id) {
          <li [id]="'advice-' + $index">
            <h3>{{ standardText(adv, adv.title, 'advice') }}</h3>
            <p>{{ standardText(adv, adv.content, 'advice') }}</p>
            <div class="small muted">{{ t('site.advice.tags', { list: tagsText(adv) }) }}</div>
          </li>
        }
      </ul>
    </section>

    @if (signedIn()) {
      <section class="help-text">
        <h2>{{ t('site.advice.addHeading') }}</h2>
        <form (ngSubmit)="save()">
          <div class="mb-3">
            <label for="advice-title">{{ t('site.advice.titleLabel') }} </label>
            <input
              id="advice-title"
              type="text"
              name="title"
              required
              [(ngModel)]="title"
              [gcField]="checks"
              gcFieldName="title"
            />
          </div>
          <div class="mb-3">
            <label for="advice-tags">{{ t('site.advice.tagsLabel') }} </label>
            <input id="advice-tags" type="text" name="tags" [(ngModel)]="tags" />
          </div>
          <div class="mb-3">
            <label for="advice-content" class="boxlabel">{{ t('site.advice.contentLabel') }} </label>
            <textarea
              id="advice-content"
              name="content"
              rows="4"
              class="form-control"
              required
              [(ngModel)]="content"
              [gcField]="checks"
              gcFieldName="content"
            ></textarea>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="saving.active()">
            {{ t('site.advice.save') }}
          </button>
        </form>
      </section>

      <section class="tech-info">
        <h2>{{ t('site.advice.mineHeading') }}</h2>
        <ul class="my-advice">
          @for (adv of myAdvice(); track adv._id) {
            <li>
              <h3>
                <bdi>{{ adv.title }}</bdi>
              </h3>
              <p class="keep-lines" dir="auto">{{ adv.content }}</p>
              <div class="small muted">{{ t('site.advice.tags', { list: tagsText(adv) }) }}</div>
              <gc-remove-button
                needsNetwork
                [name]="removal.nameOf(adv)"
                [busy]="removal.isPending(adv)"
                [problem]="removal.problemFor(adv)"
                (confirmed)="removal.remove(adv)"
              />
            </li>
          } @empty {
            <li class="muted">{{ t('site.advice.nothingSaved') }}</li>
          }
        </ul>
      </section>
    }
  </ng-container>`,
  styles: `
    .advice-head-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .general-advice,
    .my-advice {
      list-style: none;
      padding: 0;
    }
    .general-advice li,
    .my-advice li {
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--gc-border);
    }
    .general-advice li:last-child,
    .my-advice li:last-child {
      border-bottom: 0;
    }
    h3 {
      font-size: 1.15rem;
      margin-bottom: 0.25rem;
    }
    p {
      margin-bottom: 0.25rem;
    }
  `
})
export class AdvicePage implements OnInit {
  private readonly advice = inject(ApiResourceFactory).for<Advice>('advice');
  private readonly auth = inject(AuthService);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly language = inject(PAGE_LANGUAGE);
  protected readonly crumbs = computed<Crumb[]>(() => [
    { name: 'Glazecalc', path: '/' },
    { name: translate('nav.guides'), path: '/guides' },
    { name: translate('nav.advice'), path: '/advice' }
  ]);
  protected readonly filterQuery = signal('');
  protected readonly filteredStandardAdvice = computed(() => {
    const q = this.filterQuery().trim().toLowerCase();
    if (!q) return this.standardAdvice;
    return this.standardAdvice.filter((adv) =>
      [
        adv.title,
        adv.content,
        ...(adv.tags ?? []),
        standardText(adv, adv.title, 'advice'),
        standardText(adv, adv.content, 'advice')
      ].some((s) => s.toLowerCase().includes(q))
    );
  });
  protected readonly structured = computed(() =>
    referencePage(
      withoutBrand(translate('titles.advice')),
      translate('meta.advice'),
      '/advice',
      this.crumbs(),
      'CollectionPage',
      this.language
    )
  );

  protected readonly signedIn = computed(() => this.auth.shownSession());

  protected readonly notices = new Notices();
  protected readonly saving = new Busy();
  protected readonly title = signal('');
  protected readonly tags = signal('');
  protected readonly content = signal('');
  protected readonly checks = new FieldChecks(() => ({
    title: required(this.title, translate('site.advice.titleMissing')),
    content: required(this.content, translate('site.advice.contentMissing'))
  }));
  protected readonly myAdvice = signal<Advice[]>([]);
  /** The same on every page and in every render (standard-advice.ts). */
  protected readonly standardAdvice = STANDARD_ADVICE;
  protected readonly removal = new Removal(this.advice, this.myAdvice, this.notices, (adv) => adv.title);

  ngOnInit(): void {
    // A reader's own advice comes from the API, which a render has no way to reach; the browser fetches it
    // after hydration. The general advice is in the page already; a visitor who is not signed in has none.
    if (!this.browser || !this.auth.hasSession()) return;
    this.advice.getAll().then(
      (list) => this.myAdvice.set(list),
      () => this.notices.error(translate('site.advice.fetchFailed'))
    );
  }

  protected save(): Promise<void> {
    return this.saving.run(() => this.saveNow());
  }

  private async saveNow(): Promise<void> {
    if (!this.checks.validate()) return;
    try {
      const saved = await this.advice.create({
        title: this.title(),
        content: this.content(),
        tags: this.tags() || 'none'
      });
      this.myAdvice.update((list) => [...list, saved]);
      this.notices.success(translate('site.advice.saved'));
      this.title.set('');
      this.tags.set('');
      this.content.set('');
    } catch (err) {
      this.notices.error(errorMessage(err, translate('site.advice.saveFailed')));
    }
  }

  protected readonly standardText = standardText;

  protected tagsText(adv: Advice): string {
    const tags = Array.isArray(adv.tags) ? adv.tags : [adv.tags];
    return listOf(
      tags.map((tag) => standardText(adv, tag, 'advice')),
      'unit'
    );
  }
}
