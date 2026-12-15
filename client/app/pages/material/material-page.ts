import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { MATERIAL_CLASSES } from '../../../../lib/body';
import type { DataSheet, MaterialClass } from '../../../../lib/body';
import { formatFormula } from '../../../../lib/chemistry';
import { ApiResourceFactory } from '../../core/api-resource.service';
import { errorMessage } from '../../core/error-message';
import { Material } from '../../core/models';
import { materialClassLabel } from '../../i18n/clay-labels';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { Busy } from '../../shared/busy';
import { CHEMISTRY_FORM_STYLES, ChemistryForm } from '../../shared/chemistry-form';
import { FieldCheck } from '../../shared/field-checks';
import { PlainPipe } from '../../shared/format-pipes';
import { byNameIn } from '../../shared/library-info';
import { NumberInput } from '../../shared/number-input';
import { Notices, NoticesList } from '../../shared/notices';
import { FIRED_OXIDES, fieldsText, firstOf } from '../../shared/options';
import { PageHeader } from '../../shared/page-header';
import { PendingBadge } from '../../shared/pending-badge';
import { Removal, RemoveButton } from '../../shared/remove-button';
import { StandardList } from '../../shared/standard-list';

@Component({
  selector: 'gc-material-page',
  imports: [
    FieldCheck,
    FormsModule,
    NoticesList,
    NumberInput,
    PageHeader,
    PendingBadge,
    PlainPipe,
    RemoveButton,
    StandardList,
    TranslocoDirective
  ],
  templateUrl: './material-page.html',
  styles: CHEMISTRY_FORM_STYLES
})
export class MaterialPage implements OnInit {
  private readonly materials = inject(ApiResourceFactory).for<Material>('materials');
  private readonly language = inject(PAGE_LANGUAGE);

  protected readonly oxides = FIRED_OXIDES;
  protected readonly materialClasses = MATERIAL_CLASSES;
  protected readonly materialClassLabel = materialClassLabel;
  protected readonly firstOf = firstOf;
  protected readonly fieldsText = fieldsText;
  protected readonly formatFormula = formatFormula;
  protected readonly notices = new Notices();
  protected readonly saving = new Busy();

  protected readonly form = new ChemistryForm(this.notices);
  protected readonly materialClass = signal<MaterialClass | ''>('');
  protected readonly sheetCone = signal('');
  protected readonly sheetDrying = signal('');
  protected readonly sheetFiring = signal('');
  protected readonly sheetTotal = signal('');
  protected readonly sheetAbsorption = signal('');
  protected readonly sheetPlasticity = signal('');
  protected readonly sheetDensity = signal('');

  protected readonly myMaterials = signal<Material[]>([]);
  protected readonly standardMaterials = signal<Material[]>([]);
  /** The standard list could not be fetched: the list says so, and offers to try again. */
  protected readonly standardFailed = signal(false);
  protected readonly sortedMyMaterials = computed(() => [...this.myMaterials()].sort(byNameIn(this.language)));
  protected readonly removal = new Removal(this.materials, this.myMaterials, this.notices, (material) => material.name);

  ngOnInit(): void {
    this.materials.getAll().then(
      (list) => this.myMaterials.set(list),
      () => this.notices.error(translate('library.material.fetchFailed'))
    );
    this.loadStandard();
  }

  protected loadStandard(): void {
    this.materials.getStandard().then(
      (list) => {
        this.standardMaterials.set(list);
        this.standardFailed.set(false);
      },
      () => {
        // Said once above; the list says it too, where it would be.
        if (!this.standardFailed()) this.notices.error(translate('library.material.standardFetchFailed'));
        this.standardFailed.set(true);
      }
    );
  }

  protected save(): Promise<void> {
    // Offline, a save is queued and sent later (core/outbox.ts).
    return this.saving.run(() => this.saveNow());
  }

  private async saveNow(): Promise<void> {
    const material = this.form.build();
    if (!material) return;
    const payload: Material = { ...material };
    const cls = this.materialClass();
    if (cls) payload.traits = { materialClass: cls };
    const sheet: Record<string, string | number> = {};
    const addField = (k: keyof DataSheet, raw: string) => {
      const s = raw.trim();
      if (!s) return;
      if (k === 'cone') {
        sheet[k] = s;
        return;
      }
      const n = Number(s.replace(',', '.'));
      sheet[k] = Number.isFinite(n) ? n : s;
    };
    addField('cone', this.sheetCone());
    addField('dryingShrinkage', this.sheetDrying());
    addField('firingShrinkage', this.sheetFiring());
    addField('totalShrinkage', this.sheetTotal());
    addField('absorption', this.sheetAbsorption());
    addField('waterOfPlasticity', this.sheetPlasticity());
    addField('density', this.sheetDensity());
    if (Object.keys(sheet).length) payload.sheet = sheet as DataSheet;
    try {
      const saved = await this.materials.create(payload);
      this.myMaterials.update((list) => [...list, saved]);
      this.notices.success(translate('library.material.saved'));
      this.form.reset();
      this.materialClass.set('');
      this.sheetCone.set('');
      this.sheetDrying.set('');
      this.sheetFiring.set('');
      this.sheetTotal.set('');
      this.sheetAbsorption.set('');
      this.sheetPlasticity.set('');
      this.sheetDensity.set('');
    } catch (err) {
      this.notices.error(errorMessage(err, translate('library.common.saveFailed')));
    }
  }
}
