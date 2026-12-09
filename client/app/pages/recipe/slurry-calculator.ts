import { Component, computed, effect, inject, input, linkedSignal, model, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import type { RecipeSg } from '../../../../lib/recipe/density';
import * as slurry from '../../../../lib/recipe/slurry';
import { LocaleService } from '../../core/locale.service';
import { Density, PreferencesService } from '../../core/preferences.service';
import { isolated, ltr } from '../../shared/bidi';
import { fixed, plainNumber, upTo } from '../../shared/format';
import { HelpTip } from '../../shared/help-tip';
import { GcIcon } from '../../shared/icon';
import { NumberInput } from '../../shared/number-input';
import { GRAMS_PER_POUND, formatWeight } from '../../shared/weights';

const guideTitle = (title: string): string =>
  title.replace(/\s*[-–—]\s*Glazecalc$/i, '').replace(/^Glazecalc\s*[:：․·-]\s*/i, '');

// Specific gravity and water for a bucket of glaze (lib/recipe/slurry.js,
// Brongniart's formula): what the bucket holds, the water to bring it to the
// SG wanted, and the water for a new batch. Densities are typed as Settings
// say (SG, degrees Baumé or imperial pint weight), volumes in litres or
// gallons, and weights come out in grams and kilograms or pounds and ounces.

type VolumeUnit = 'litres' | 'usGallon' | 'imperialGallon';
const LITRES_IN: Record<VolumeUnit, number> = {
  litres: 1,
  usGallon: slurry.LITRES.usGallon,
  imperialGallon: slurry.LITRES.imperialGallon
};
const VOLUME_UNITS: ReadonlyArray<{ value: VolumeUnit; label: string; amount: string }> = [
  { value: 'litres', label: marker('recipe.slurry.units.litres'), amount: marker('recipe.slurry.amounts.litres') },
  {
    value: 'usGallon',
    label: marker('recipe.slurry.units.usGallon'),
    amount: marker('recipe.slurry.amounts.usGallon')
  },
  {
    value: 'imperialGallon',
    label: marker('recipe.slurry.units.imperialGallon'),
    amount: marker('recipe.slurry.amounts.imperialGallon')
  }
];
const MEASURED: Record<Density, string> = {
  sg: marker('recipe.slurry.measured.sg'),
  baume: marker('recipe.slurry.measured.baume'),
  pint: marker('recipe.slurry.measured.pint')
};
const TARGET: Record<Density, string> = {
  sg: marker('recipe.slurry.target.sg'),
  baume: marker('recipe.slurry.target.baume'),
  pint: marker('recipe.slurry.target.pint')
};
/** How the dry SG was estimated, by its basis. */
const ESTIMATE: Record<Exclude<RecipeSg['basis'], 'none'>, string> = {
  sheet: marker('recipe.slurry.estimate.sheet'),
  mineral: marker('recipe.slurry.estimate.mineral'),
  kind: marker('recipe.slurry.estimate.kind'),
  glass: marker('recipe.slurry.estimate.glass'),
  mixed: marker('recipe.slurry.estimate.mixed')
};
/** A dipping glaze's usual SG (Digitalfire), as each density is read. */
const TYPICAL: Record<Density, string> = { sg: '1.45', baume: '45', pint: '29' };

/** How long typing pauses before the results are announced to a screen reader. */
const ANNOUNCE_AFTER_MS = 800;

/** An SG as the density Settings read, in the plain digits a field is typed in. */
function densityText(sg: number, density: Density): string {
  const value = density === 'baume' ? slurry.baumeFromSg(sg) : density === 'pint' ? slurry.pintFromSg(sg) : sg;
  return String(Math.round(value * (density === 'sg' ? 1000 : 10)) / (density === 'sg' ? 1000 : 10));
}

/** SG from a density as Settings read it; null for what is not a number. */
function sgOf(text: string, density: Density): number | null {
  const value = plainNumber(text);
  if (value === null) return null;
  return density === 'baume' ? slurry.sgFromBaume(value) : density === 'pint' ? slurry.sgFromPint(value) : value;
}

@Component({
  selector: 'gc-slurry-calculator',
  imports: [GcIcon, HelpTip, NumberInput, TranslocoDirective],
  template: `<ng-container *transloco="let t">
    <section class="panel slurry" aria-labelledby="slurry-heading">
      <div class="gc-section-head">
        <gc-icon name="droplet" [size]="20" />
        <h2 id="slurry-heading">{{ t('recipe.slurry.heading') }}</h2>
        <gc-help-tip
          [label]="t('recipe.slurry.heading')"
          [text]="t('recipe.help.numbers.slurry')"
          link="/guides/safe-mixing"
          [linkLabel]="guideTitle(t('titles.safeMixing'))"
        />
      </div>
      <p>{{ t('recipe.slurry.intro') }}</p>
      <div class="slurry-fields">
        <div>
          <label for="slurry-volume" class="form-label">{{ t('recipe.slurry.volume') }}</label>
          <div class="slurry-pair">
            <input
              id="slurry-volume"
              type="text"
              inputmode="decimal"
              class="form-control form-control-sm"
              [gcNumber]="volume()"
              (gcNumberChange)="volume.set($event)"
            />
            <select
              class="form-select form-select-sm"
              [attr.aria-label]="t('recipe.slurry.volumeUnit')"
              (change)="volumeUnit.set($any($event.target).value)"
            >
              @for (unit of volumeUnits; track unit.value) {
                <option [value]="unit.value" [selected]="unit.value === volumeUnit()">{{ t(unit.label) }}</option>
              }
            </select>
          </div>
        </div>
        <div>
          <label for="slurry-measured" class="form-label">{{ t(measuredLabel()) }}</label>
          <input
            id="slurry-measured"
            type="text"
            inputmode="decimal"
            class="form-control form-control-sm"
            [gcNumber]="measured()"
            (gcNumberChange)="measured.set($event)"
          />
        </div>
        <div>
          <label for="slurry-target" class="form-label">{{ t(targetLabel()) }}</label>
          <input
            id="slurry-target"
            type="text"
            inputmode="decimal"
            class="form-control form-control-sm"
            [gcNumber]="target()"
            (gcNumberChange)="target.set($event)"
          />
        </div>
        <div>
          <label for="slurry-dry" class="form-label">{{ t('recipe.slurry.drySg') }}</label>
          <input
            id="slurry-dry"
            type="text"
            inputmode="decimal"
            class="form-control form-control-sm"
            aria-describedby="slurry-dry-help"
            [gcNumber]="dry()"
            (gcNumberChange)="setDry($event)"
          />
          <div id="slurry-dry-help" class="form-text" data-testid="slurry-dry-help">
            @for (line of dryHelp(); track $index) {
              <span class="d-block">{{ line }}</span>
            }
          </div>
        </div>
        <div>
          <label for="slurry-batch" class="form-label">{{
            t('recipe.slurry.batch', { unit: pounds() ? 'lb' : 'kg' })
          }}</label>
          <input
            id="slurry-batch"
            type="text"
            inputmode="decimal"
            class="form-control form-control-sm"
            [gcNumber]="batch()"
            (gcNumberChange)="batch.set($event)"
          />
        </div>
      </div>
      <div class="slurry-results">
        @if (problem()) {
          <p class="slurry-problem">{{ problem() }}</p>
        }
        @for (line of results(); track $index) {
          <p>{{ line }}</p>
        }
      </div>
      <div class="visually-hidden" aria-live="polite" data-testid="slurry-announced">{{ announced() }}</div>
      <div class="slurry-target" aria-live="polite">
        @if (isKept()) {
          <span>{{ t('recipe.slurry.targetSaved', { sg: sgText(sgTarget()!) }) }}</span>
          <button type="button" class="btn btn-light border btn-sm" (click)="sgTarget.set(null)">
            {{ t('recipe.slurry.clearTarget') }}
          </button>
        } @else {
          @if (targetSg() !== null) {
            <button type="button" class="btn btn-light border btn-sm" (click)="sgTarget.set(targetSg())">
              {{ t('recipe.slurry.saveTarget', { sg: sgText(targetSg()!) }) }}
            </button>
          }
          @if (sgTarget() !== null) {
            <span>{{ t('recipe.slurry.targetKept', { sg: sgText(sgTarget()!) }) }}</span>
          }
        }
      </div>
      <p class="slurry-note">{{ t('recipe.slurry.note') }}</p>
    </section>
  </ng-container>`,
  styles: `
    .slurry-fields {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
      gap: 0.75rem 1.25rem;
      margin-bottom: 0.75rem;
    }
    .slurry-pair {
      display: flex;
      gap: 0.4rem;
    }
    .slurry-pair input {
      flex: 1 1 5rem;
      min-width: 0;
    }
    .slurry-pair select {
      flex: 1 1 8rem;
      min-width: 0;
    }
    .slurry-results p {
      margin-bottom: 0.35rem;
      font-weight: 600;
    }
    .slurry-problem {
      color: var(--gc-danger-text);
    }
    .slurry-target {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 0.75rem;
      margin-bottom: 0.5rem;
    }
    .slurry-note {
      font-size: 0.9rem;
      color: var(--gc-muted);
    }
  `
})
export class SlurryCalculator {
  private readonly locale = inject(LocaleService);
  private readonly preferences = inject(PreferencesService);
  /** The language the sentences are in: they are worked out again when it changes. */
  private readonly language = toSignal(inject(TranslocoService).langChanges$);
  protected readonly volumeUnits = VOLUME_UNITS;
  protected readonly pounds = computed(() => this.preferences.weightUnit() === 'lb');
  protected readonly guideTitle = guideTitle;

  /** The SG the recipe is mixed to, saved with it as sgTarget; the page owns it. */
  readonly sgTarget = model<number | null>(null);

  protected readonly volume = signal('');
  /** Litres with weights in grams; gallons with pounds, imperial ones in Britain and Ireland. */
  protected readonly volumeUnit = linkedSignal<VolumeUnit>(() =>
    !this.pounds() ? 'litres' : ['GB', 'IE'].includes(this.locale.region()) ? 'imperialGallon' : 'usGallon'
  );
  protected readonly measured = signal('');
  /** The usual SG for dipping, as Settings read densities, until another is typed. */
  protected readonly target = linkedSignal(() => {
    const kept = this.sgTarget();
    return kept !== null ? densityText(kept, this.locale.density()) : TYPICAL[this.locale.density()];
  });
  /** The dry materials' SG estimated from the recipe (lib/recipe/density.js), or none. */
  readonly estimate = input<RecipeSg | null>(null);
  /** What the potter typed for the dry SG, kept over the estimate until the field is cleared; null for none. */
  private readonly dryTyped = signal<string | null>(null);
  /** The value typed, or else the estimate; empty when there is neither, so no dry weight is guessed. */
  protected readonly dry = computed(() => {
    const typed = this.dryTyped();
    if (typed !== null) return typed;
    const sg = this.estimate()?.sg;
    return sg != null ? String(sg) : '';
  });
  protected readonly batch = signal('');

  /** A dry SG typed is kept even when the estimate changes; clearing the field hands it back to the estimate. */
  protected setDry(value: string): void {
    this.dryTyped.set(value.trim() === '' ? null : value);
  }

  /** What the dry SG field says: how its estimate was got and what it left out, or that it can be left empty. */
  protected readonly dryHelp = computed(() => {
    this.language();
    const estimate = this.estimate();
    const typed = plainNumber(this.dry());
    const names = (estimate?.unknown ?? []).map((name) => isolated(name)).join(', ');
    if (estimate?.sg != null && typed === estimate.sg) {
      const basis = estimate.basis === 'none' ? 'mixed' : estimate.basis;
      const lines = [translate(ESTIMATE[basis], { sg: upTo(estimate.sg, 2) })];
      if (names) lines.push(translate('recipe.slurry.estimate.leftOut', { names }));
      return lines;
    }
    if (estimate?.sg != null && typed !== null) {
      return [translate('recipe.slurry.estimate.was', { sg: upTo(estimate.sg, 2) })];
    }
    if (estimate && estimate.sg === null && names && typed === null) {
      return [translate('recipe.slurry.estimate.none', { names })];
    }
    return [translate('recipe.slurry.drySgEmpty')];
  });

  protected readonly measuredLabel = computed(() => MEASURED[this.locale.density()]);
  protected readonly targetLabel = computed(() => TARGET[this.locale.density()]);

  private readonly numbers = computed(() => {
    const density = this.locale.density();
    const volume = plainNumber(this.volume());
    return {
      litres: volume === null ? null : volume * LITRES_IN[this.volumeUnit()],
      sg: sgOf(this.measured(), density),
      target: sgOf(this.target(), density),
      dry: plainNumber(this.dry()),
      batchKg: ((plainNumber(this.batch()) ?? 0) * (this.pounds() ? GRAMS_PER_POUND : 1000)) / 1000
    };
  });

  /**
   * What a screen reader is told: the problem and results once typing has paused, so it does not read
   * them out again at every keystroke.
   */
  protected readonly announced = signal('');

  /** Why an SG typed cannot be worked with: not over water's, or not under the dry materials'. */
  protected readonly problem = computed(() => {
    this.language();
    const { sg, target, dry } = this.numbers();
    if (dry !== null && !(dry > 1)) return translate('recipe.slurry.badDry');
    const bad = (value: number | null) => value !== null && (value <= 1 || (dry !== null && value >= dry));
    if (!bad(sg) && !bad(target)) return '';
    return dry !== null
      ? translate('recipe.slurry.badSg', { dry: upTo(dry, 2) })
      : translate('recipe.slurry.badSgWater');
  });

  /** The target as an SG the recipe can keep: above water's, under the dry materials' and the bounds of sgTarget. */
  protected readonly targetSg = computed(() => {
    const { target, dry } = this.numbers();
    const { min, max } = slurry.SG_TARGET_RANGE;
    if (target === null || target <= min || target > max) return null;
    if (dry !== null && (!(dry > 1) || target >= dry)) return null;
    return Math.round(target * 1000) / 1000;
  });

  /**
   * Whether the target typed is the one the recipe keeps: the SG saving it would keep, or the kept one as the field
   * writes it in Settings' density (an SG to 0.001; a Baumé or pint figure to 0.1, up to 0.005 of SG).
   */
  protected isKept(): boolean {
    const kept = this.sgTarget();
    const now = this.targetSg();
    const { target } = this.numbers();
    if (kept === null || now === null || target === null) return false;
    const density = this.locale.density();
    return kept === now || densityText(kept, density) === densityText(target, density);
  }

  /** An SG as the SG column writes it: 1.45. */
  protected sgText(sg: number): string {
    return upTo(sg, 3);
  }

  protected readonly results = computed(() => {
    this.language();
    const { litres, sg, target, dry, batchKg } = this.numbers();
    const lines: string[] = [];
    let wantsDry = false;
    if (litres !== null && sg !== null) {
      const contents = dry !== null ? slurry.slurryContents(litres, sg, dry) : null;
      wantsDry ||= dry === null;
      if (contents) {
        lines.push(
          translate('recipe.slurry.contents', {
            sg: fixed(sg, 2),
            glaze: this.weight(contents.glaze),
            water: this.weight(contents.water)
          })
        );
      }
      const water = target !== null ? slurry.waterToReach(litres, sg, target, dry) : null;
      if (water !== null && target !== null) {
        const params = {
          target: fixed(target, 2),
          water: this.weight(Math.abs(water)),
          volume: this.volumeText(litres + water)
        };
        lines.push(
          slurry.reachedAlready(water, litres)
            ? translate('recipe.slurry.already', params)
            : water > 0
              ? translate('recipe.slurry.add', params)
              : translate('recipe.slurry.pourOff', params)
        );
      }
    }
    if (batchKg > 0 && target !== null && dry === null) wantsDry = true;
    if (wantsDry) lines.push(translate('recipe.slurry.drySgNeeded'));
    if (batchKg > 0 && target !== null && dry !== null) {
      const mix = slurry.waterForBatch(batchKg, target, dry);
      if (mix) {
        lines.push(
          translate('recipe.slurry.mix', {
            glaze: this.weight(batchKg),
            water: this.weight(mix.water),
            target: fixed(target, 2),
            volume: this.volumeText(mix.litres)
          })
        );
      }
    }
    return lines;
  });

  private readonly announce = effect((onCleanup) => {
    const said = [this.problem(), ...this.results()].filter(Boolean).join(' ');
    const timer = setTimeout(() => this.announced.set(said), ANNOUNCE_AFTER_MS);
    onCleanup(() => clearTimeout(timer));
  });

  /** Kilograms as the account weighs: 8.33 kg or 640 g, or 18 lb 6.1 oz. */
  private weight(kg: number): string {
    if (this.pounds()) return formatWeight(kg * 1000, 'lb', this.preferences.gramPrecision());
    return ltr(kg >= 1 ? upTo(kg, 2) + ' kg' : upTo(kg * 1000, 0) + ' g');
  }

  /** Litres in the unit chosen: 12.5 L, 3.3 US gal. */
  private volumeText(litres: number): string {
    const unit = VOLUME_UNITS.find((u) => u.value === this.volumeUnit())!;
    return isolated(translate(unit.amount, { amount: upTo(litres / LITRES_IN[unit.value], 2) }));
  }
}
