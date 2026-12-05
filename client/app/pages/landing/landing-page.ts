import { FixedPipe } from '../../shared/format-pipes';
import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { TranslocoDirective, translate } from '@jsverse/transloco';
import { marker } from '@jsverse/transloco-keys-manager/marker';
import { Router, RouterLink } from '@angular/router';
import { MaterialInput, calculateUMF, expansion } from '../../../../lib/chemistry';
import type { FiringBand } from '../../../../lib/recipe/limits';
import { AuthService } from '../../core/auth.service';
import { errorMessage } from '../../core/error-message';
import { PendingRecipeService } from '../../core/pending-recipe.service';
import { RecipeAnalysis } from '../../core/models';
import { PAGE_LANGUAGE } from '../../i18n/language';
import { StructuredData, conesLabel, homeData, pageAddress, withoutBrand } from '../../shared/structured-data';
import { UnityFormula } from '../recipe/unity-formula';

/**
 * Bernard Leach's "4321" celadon base, in parts by weight, from the chemistry's theoretical materials. Each is
 * named as the calculator's library names it (Orthoclase and China Clay go by these names too), so the
 * example typed or pasted into the calculator gives the same unity formula.
 */
export const EXAMPLE_RECIPE = [
  { material: 'Potash Feldspar (theoretical)', amount: 40 },
  { material: 'Silica', amount: 30 },
  { material: 'Whiting', amount: 20 },
  { material: 'Kaolin (theoretical)', amount: 10 }
];

/** The public page of each material in EXAMPLE_RECIPE (Orthoclase and China Clay go by the theoretical names). */
export const EXAMPLE_MATERIAL_PATHS: Readonly<Record<string, string>> = {
  'Potash Feldspar (theoretical)': '/materials/orthoclase',
  Silica: '/materials/silica',
  Whiting: '/materials/whiting',
  'Kaolin (theoretical)': '/materials/china-clay',
  'Ferro Frit 3134': '/materials/ferro-frit-3134',
  'Nepheline Syenite (typical)': '/materials/nepheline-syenite-typical',
  'EPK Kaolin': '/materials/epk-kaolin'
};

const CONE6_INPUTS: Readonly<Record<string, MaterialInput>> = {
  'Ferro Frit 3134': {
    name: 'Ferro Frit 3134',
    percentmole: 'percent',
    loi: 0,
    fields: [
      { name: 'SiO2', amount: 45.56 },
      { name: 'B2O3', amount: 22.79 },
      { name: 'Na2O', amount: 10.14 },
      { name: 'CaO', amount: 19.51 },
      { name: 'Al2O3', amount: 2 }
    ]
  },
  'Nepheline Syenite (typical)': {
    name: 'Nepheline Syenite (typical)',
    percentmole: 'molecular',
    loi: 0,
    fields: [
      { name: 'K2O', amount: 0.25 },
      { name: 'Na2O', amount: 0.75 },
      { name: 'Al2O3', amount: 1.11 },
      { name: 'SiO2', amount: 4.65 }
    ]
  },
  'EPK Kaolin': {
    name: 'EPK Kaolin',
    percentmole: 'percent',
    loi: 13.9,
    fields: [
      { name: 'SiO2', amount: 45.7 },
      { name: 'Al2O3', amount: 37.4 },
      { name: 'Fe2O3', amount: 0.79 },
      { name: 'TiO2', amount: 0.37 },
      { name: 'P2O5', amount: 0.24 },
      { name: 'K2O', amount: 0.33 },
      { name: 'Na2O', amount: 0.06 },
      { name: 'CaO', amount: 0.18 },
      { name: 'MgO', amount: 0.1 }
    ]
  }
};

export type ExamplePresetId = 'leach' | 'cone6';

interface ExamplePreset {
  id: ExamplePresetId;
  labelKey: string;
  titleKey: string;
  captionKey: string;
  cone: string;
  firing: FiringBand;
  lines: ReadonlyArray<{ material: string; amount: number }>;
}

const PRESETS: readonly ExamplePreset[] = [
  {
    id: 'leach',
    labelKey: marker('site.landing.presetLeach'),
    titleKey: marker('site.landing.presetLeachTitle'),
    captionKey: marker('site.landing.exampleCaption'),
    cone: '10',
    firing: 'high',
    lines: EXAMPLE_RECIPE
  },
  {
    id: 'cone6',
    labelKey: marker('site.landing.presetCone6'),
    titleKey: marker('site.landing.presetCone6Title'),
    captionKey: marker('site.landing.presetCone6Caption'),
    cone: '6',
    firing: 'mid',
    lines: [
      { material: 'Ferro Frit 3134', amount: 20 },
      { material: 'Nepheline Syenite (typical)', amount: 25 },
      { material: 'Silica', amount: 30 },
      { material: 'EPK Kaolin', amount: 15 },
      { material: 'Whiting', amount: 10 }
    ]
  }
];

/** What Glazecalc does, as keys to the messages shown. */
const FEATURES = [
  { title: marker('site.landing.features.unity.title'), text: marker('site.landing.features.unity.text') },
  { title: marker('site.landing.features.substitute.title'), text: marker('site.landing.features.substitute.text') },
  { title: marker('site.landing.features.notebook.title'), text: marker('site.landing.features.notebook.text') },
  { title: marker('site.landing.features.learn.title'), text: marker('site.landing.features.learn.text') }
];

/** The public start page: what Glazecalc does, shown with a real live calculation. */
@Component({
  selector: 'gc-landing-page',
  imports: [FixedPipe, RouterLink, StructuredData, TranslocoDirective, UnityFormula],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss'
})
export class LandingPage {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly pendingRecipe = inject(PendingRecipeService);
  /** What search engines read about the app (shared/structured-data.ts). */
  protected readonly structured = (() => {
    const language = inject(PAGE_LANGUAGE);
    return homeData(translate('meta.description'), language, pageAddress(language, inject(DOCUMENT).location.pathname));
  })();

  protected readonly starting = signal(false);
  protected readonly startError = signal('');
  protected readonly presets = PRESETS;
  protected readonly presetId = signal<ExamplePresetId>('leach');
  protected readonly activePreset = computed(() => PRESETS.find((p) => p.id === this.presetId()) ?? PRESETS[0]);
  protected readonly lines = signal<Array<{ material: string; amount: number; text?: string }>>(
    EXAMPLE_RECIPE.map((line) => ({ ...line }))
  );
  protected readonly examplePaths = EXAMPLE_MATERIAL_PATHS;
  protected readonly features = FEATURES;
  protected readonly withoutBrand = withoutBrand;
  protected readonly conesLabel = conesLabel;

  // Worked out live in the browser by the same chemistry code the calculator uses.
  protected readonly analysis = computed<RecipeAnalysis | null>(() => {
    try {
      const inputs = this.lines()
        .filter((line) => line.amount > 0)
        .map((line) => ({
          material: CONE6_INPUTS[line.material] ?? line.material,
          amount: line.amount
        }));
      if (!inputs.length) return null;
      const result = calculateUMF(inputs);
      return { ...result, uList: result.umf };
    } catch {
      return null;
    }
  });
  protected readonly expansionValue = computed(() => {
    const current = this.analysis();
    return current ? (current.expansion ?? expansion(current.analysis)) : null;
  });

  protected selectPreset(id: ExamplePresetId): void {
    const preset = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    this.presetId.set(preset.id);
    this.lines.set(preset.lines.map((line) => ({ ...line })));
  }

  protected resetExample(): void {
    this.selectPreset(this.presetId());
  }

  protected setAmount(index: number, raw: string): void {
    const trimmed = raw.trim();
    const num = trimmed === '' ? 0 : Number(trimmed);
    const amount = Number.isFinite(num) && num >= 0 ? Math.min(num, 1000) : 0;
    const text = trimmed === '' ? '' : String(amount);
    this.lines.update((list) => list.map((line, i) => (i === index ? { ...line, amount, text } : line)));
  }

  /** Starts a trial (no email or password) and opens the calculator. */
  protected async tryIt(destination = '/recipe'): Promise<void> {
    if (this.starting()) return;
    this.starting.set(true);
    this.startError.set('');
    try {
      if (!this.auth.hasSession()) await this.auth.startTrial();
      await this.router.navigateByUrl(destination);
    } catch (err) {
      this.startError.set(errorMessage(err, translate('site.landing.trialFailed')));
    } finally {
      this.starting.set(false);
    }
  }

  /** Opens the edited example recipe directly in the full calculator (starting a trial if needed). */
  protected async openExample(): Promise<void> {
    if (this.starting()) return;
    this.starting.set(true);
    this.startError.set('');
    try {
      await this.auth.whenChecked();
      if (!this.auth.hasSession()) await this.auth.startTrial();
      const [{ STANDARD_MATERIALS }, pasteMod] = await Promise.all([
        import('../materials/standard-materials'),
        import('../../../../lib/recipe/paste')
      ]);
      const matchName =
        pasteMod.matchName ??
        (pasteMod as unknown as { default: { matchName: typeof pasteMod.matchName } }).default.matchName;
      const preset = this.activePreset();
      const materials = this.lines()
        .map((line) => {
          const found = matchName(line.material, STANDARD_MATERIALS).record;
          return found ? { ...found, amount: String(line.amount) } : null;
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);
      this.pendingRecipe.put({
        title: translate(preset.titleKey),
        materials,
        firing: preset.firing,
        firedAt: { scale: 'orton', low: preset.cone }
      });
      await this.router.navigateByUrl('/recipe');
    } catch (err) {
      this.startError.set(errorMessage(err, translate('site.landing.trialFailed')));
    } finally {
      this.starting.set(false);
    }
  }
}
