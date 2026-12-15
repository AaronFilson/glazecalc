import { TestBed } from '@angular/core/testing';
import { TranslocoService, translate } from '@jsverse/transloco';
import {
  BODY_CLASSES,
  FIT_RESULTS,
  FIT_TESTS,
  FORMING_METHODS,
  MATERIAL_CLASSES,
  RECIPE_TYPES,
  SHEET_FIELDS,
  WATER_BASES
} from '../../../lib/body';
import type { Reader } from '../pages/recipe/firing-text';
import { formatLocale, formatTemperature } from '../shared/format';
import { testProviders } from '../testing/test-providers';
import {
  BODY_CLASS_KEYS,
  CLAY_KIND_KEYS,
  FIT_RESULT_KEYS,
  FIT_TEST_KEYS,
  FORMING_KEYS,
  MATERIAL_CLASS_KEYS,
  SHEET_FIELD_KEYS,
  WATER_BASIS_KEYS,
  bodyClassLabel,
  clayFiringText,
  claySummary,
  firedRowLabel,
  fitTestLabel,
  sheetFieldHeading,
  sheetRows
} from './clay-labels';

// The catalog's clay words by key (docs/clay-labels-i18n-plan.md): every code of every list has a key, and each
// key's English is the catalog's label, but for the few the app words differently on purpose.

/** Keys whose English differs from the catalog's label on purpose, with why. */
const WORDED_DIFFERENTLY: Record<string, string> = {
  // The fired table's heading, translated before these lists were: the sheet's "Absorption" is water absorption.
  'clay.sheet.absorption': 'Water absorption'
};

const celsius: Reader = { cones: 'orton', temperature: 'C' };
const fahrenheit: Reader = { cones: 'orton', temperature: 'F' };

describe('clay labels', () => {
  beforeEach(() => {
    formatLocale.set('en');
    TestBed.configureTestingModule({ providers: testProviders() });
    // translate() reads the last TranslocoService made. Making this test's one runs its initializer, which
    // loads every English part, the clay scope among them; without it the test reads whatever an earlier spec
    // file in the worker left.
    TestBed.inject(TranslocoService);
  });

  it("gives every code of every catalog list a key whose English is the catalog's label", () => {
    const lists: Array<[string, ReadonlyArray<{ value?: string; field?: string; label: string }>, object]> = [
      ['SHEET_FIELDS', SHEET_FIELDS.filter((f) => f.field !== 'fired'), SHEET_FIELD_KEYS],
      ['BODY_CLASSES', BODY_CLASSES, BODY_CLASS_KEYS],
      ['FORMING_METHODS', FORMING_METHODS, FORMING_KEYS],
      ['RECIPE_TYPES', RECIPE_TYPES.filter((t) => t.value !== 'glaze'), CLAY_KIND_KEYS],
      ['WATER_BASES', WATER_BASES, WATER_BASIS_KEYS],
      ['MATERIAL_CLASSES', MATERIAL_CLASSES, MATERIAL_CLASS_KEYS],
      ['FIT_TESTS', FIT_TESTS, FIT_TEST_KEYS],
      ['FIT_RESULTS', FIT_RESULTS, FIT_RESULT_KEYS]
    ];
    for (const [name, list, keys] of lists) {
      const codes = list.map((option) => String(option.value ?? option.field));
      expect(Object.keys(keys).sort(), name).toEqual([...codes].sort());
      for (const option of list) {
        const key = (keys as Record<string, string>)[String(option.value ?? option.field)]!;
        const english = translate(key);
        expect(english, `${name} ${key}: no English`).not.toBe(key);
        expect(english, `${name} ${key}`).toBe(WORDED_DIFFERENTLY[key] ?? option.label);
      }
    }
  });

  it('words a clay firing range in its own scale, in the reader’s temperatures', () => {
    expect(clayFiringText({}, celsius)).toBe('');
    expect(clayFiringText({ firedAt: { scale: 'orton', low: '' } }, celsius)).toBe('');
    expect(clayFiringText({ firedAt: { scale: 'orton', low: '5', high: '6' } }, celsius)).toBe('cone 5–6');
    expect(clayFiringText({ firedAt: { scale: 'orton', low: '6', high: '6' } }, celsius)).toBe('cone 6');
    expect(clayFiringText({ firedAt: { scale: 'sk', low: '6a', high: '10' } }, celsius)).toBe('SK 6a–10');
    expect(clayFiringText({ firedAt: { scale: 'sk', low: '8' } }, celsius)).toBe('SK 8');
    expect(clayFiringText({ firedAt: { scale: 'temperature', low: '1120', high: '1280' } }, celsius)).toBe(
      `${formatTemperature(1120, 'C')} to ${formatTemperature(1280, 'C')}`
    );
    expect(clayFiringText({ firedAt: { scale: 'temperature', low: '1230' } }, fahrenheit)).toBe(
      formatTemperature(1230, 'F')
    );
  });

  it('labels a fired reading by its cone and temperature, and a sheet’s figures with their units', () => {
    expect(firedRowLabel({ cone: '6', celsius: 1222 }, celsius)).toBe(`cone 6 (${formatTemperature(1222, 'C')})`);
    expect(firedRowLabel({ cone: '6', celsius: 1222 }, fahrenheit)).toBe(`cone 6 (${formatTemperature(1222, 'F')})`);
    expect(firedRowLabel({ cone: '04' }, celsius)).toBe('cone 04');
    expect(firedRowLabel({ celsius: 1240 }, celsius)).toBe(formatTemperature(1240, 'C'));
    expect(firedRowLabel({}, celsius)).toBe('—');

    expect(sheetRows({ totalShrinkage: 12.5, mesh: '0.5% on 325 mesh', dryStrength: '550 psi', fired: [] })).toEqual([
      { field: 'totalShrinkage', label: 'Total shrinkage', value: '12.5 %', printed: false },
      { field: 'mesh', label: 'Particle size', value: '0.5% on 325 mesh', printed: true },
      { field: 'dryStrength', label: 'Dry strength', value: '550 psi', printed: true }
    ]);
    expect(sheetRows(undefined)).toEqual([]);
    expect(sheetFieldHeading('density')).toBe('Density of the solids (g/cm³)');
    expect(sheetFieldHeading('mesh')).toBe('Particle size');
    expect(sheetFieldHeading('nonsense')).toBe('nonsense');
  });

  it('sums a clay up in a line from its maker, class, firing and published figures', () => {
    expect(
      claySummary(
        {
          name: 'Test Body',
          manufacturer: 'Maker Co',
          bodyClass: 'stoneware',
          firedAt: { scale: 'orton', low: '5', high: '6' },
          sheet: { totalShrinkage: 12, absorption: 1.5 }
        },
        celsius
      )
    ).toBe('Maker Co · Stoneware · cone 5–6 · shrinkage 12% · absorption 1.5%');
    expect(
      claySummary(
        { name: 'Fired Fallback Body', sheet: { fired: [{ cone: '6', totalShrinkage: '11-12', absorption: 2 }] } },
        celsius
      )
    ).toBe('shrinkage 11-12% · absorption 2%');
    expect(claySummary({ name: 'Bare Body' }, celsius)).toBe('');
  });

  it('names fit tests by their short names, and gives nothing for a code it does not know', () => {
    expect(fitTestLabel('iwct')).toBe('IWCT');
    expect(fitTestLabel('pressure')).toBe('Pressure cooker or autoclave');
    expect(fitTestLabel(undefined)).toBe('');
    expect(bodyClassLabel('porcelain')).toBe('Porcelain');
    expect(bodyClassLabel('retired class')).toBe('');
    expect(bodyClassLabel('toString')).toBe('');
  });
});
