import { readFileSync } from 'node:fs';
import path from 'node:path';
import { INDIC_SCRIPTS } from '../../scripts/i18n-check.mjs';
import languages from '../../lib/regions/languages.js';
import groups from '../../lib/regions/groups.js';
import { expect } from './support/app.ts';

// The tables that make a new Indian language one line each (scratch/round8/in-langs/plan.md): fonts and line
// heights in client/styles.scss, the groups of the pickers, and the Linux test image's fonts. A language added to
// the checks (INDIC_SCRIPTS) with no font stack or line height, or a pseudo-locale with no font to draw it, fails here.
const ROOT = path.resolve(import.meta.dirname, '..', '..');
const styles = readFileSync(path.join(ROOT, 'client', 'styles.scss'), 'utf8');
const dockerfile = readFileSync(path.join(ROOT, 'scripts', 'test-e2e-linux.Dockerfile'), 'utf8');

/** The text of a SCSS map: from its `$name: (` to the closing `);`. */
const map = (name: string): string => {
  const start = styles.indexOf(name + ': (');
  expect(start, name).to.be.above(-1);
  return styles.slice(start, styles.indexOf('\n);', start));
};

/** The Noto Sans font each Unicode script is drawn in on Linux (fonts-noto-core's file names). */
const NOTO: Record<string, string> = {
  Deva: 'SansDevanagari',
  Beng: 'SansBengali',
  Taml: 'SansTamil',
  Telu: 'SansTelugu',
  Knda: 'SansKannada',
  Mlym: 'SansMalayalam',
  Gujr: 'SansGujarati',
  Guru: 'SansGurmukhi',
  Orya: 'SansOriya',
  Sinh: 'SansSinhala'
};

describe('the letters of Hausa, Igbo and Yoruba that Lora lacks (waves L3 and L4)', () => {
  it("come from Noto Serif's Latin Extended face, named for just them, after Lora", () => {
    const face = styles.split('@font-face').find((rule) => rule.includes('noto-serif-latin-ext-wght-normal.woff2'));
    expect(face).to.be.a('string');
    expect(face).to.include("font-family: 'Noto Serif Fill'");
    const range = /unicode-range:([^;]+);/.exec(face!)![1];
    const covered = (char: string) =>
      range.split(',').some((part) => {
        const [from, to] = part.trim().replace('U+', '').split('-');
        const code = char.codePointAt(0)!;
        return code >= parseInt(from, 16) && code <= parseInt(to ?? from, 16);
      });
    // ɓ ɗ ƙ ƴ and their capitals (Hausa), ṅ (Igbo), ṣ and ḿ (Yoruba), plus Ɔ Ɛ Ɲ (Fula, Bambara, Akan); not ẹ ọ ị ụ, which Lora has.
    for (const char of 'ɓɗƙƴƁƊƘƳṅṄṣṢḿḾƆƐƝɔɛɲ') expect(covered(char), char).to.equal(true);
    for (const char of 'ẹọịụaé') expect(covered(char), char).to.equal(false);
    expect(styles).to.match(/--gc-font:\s*'Noto Serif Sub', 'Lora Variable', 'Noto Serif Fill'/);
  });
});

describe('the Indian languages’ font and line-height tables', () => {
  it('give every language the checks know a font stack, system fonts first and none served', () => {
    const fonts = map('$gc-script-fonts');
    for (const code of Object.keys(INDIC_SCRIPTS)) {
      const line = fonts.split('\n').find((l) => l.trim().startsWith(`'${code}':`));
      expect(line, code).to.be.a('string');
      // Windows' Nirmala UI covers all of them, then the Apple font, then Noto (Android and Linux), then the old Windows one.
      expect(line, code).to.match(/^\s*'[a-z]+': "'Nirmala UI', /);
      expect(line, code).to.include("'Noto Sans ");
    }
    // Only the app's serif subscripts, Urdu's Nastaliq and Amharic's Ethiopic (wave L2, for devices without one)
    // are served: no Indian font file is named.
    const served = [...styles.matchAll(/url\('\.\/fonts\/([^']+)'\)/g)].map((match) => match[1]);
    expect(served).to.eql([
      'noto-serif-sub-wght-normal.woff2',
      'noto-nastaliq-urdu-wght-normal.woff2',
      'noto-sans-ethiopic-wght-normal.woff2'
    ]);
    // The Ethiopic file is named only in Amharic's and Tigrinya's stacks, last, after the systems' own Ethiopic fonts.
    const amharic = fonts.split('\n').find((l) => l.trim().startsWith("'am':"));
    expect(amharic).to.match(/^\s*'am': "Ebrima, .*'Noto Sans Ethiopic Served'",?$/);
    const tigrinya = fonts.split('\n').find((l) => l.trim().startsWith("'ti':"));
    expect(tigrinya).to.match(/^\s*'ti': "Ebrima, .*'Noto Sans Ethiopic Served'",?$/);
    expect(styles.split("'Noto Sans Ethiopic Served'").length).to.equal(4);
  });

  it('give every one a line height for its text and its headings, taller the more its marks reach', () => {
    const lines = map('$gc-tall-scripts');
    const heights: Record<string, [number, number]> = {};
    for (const code of Object.keys(INDIC_SCRIPTS)) {
      const found = new RegExp(`'${code}': ([\\d.]+) ([\\d.]+)`).exec(lines);
      expect(found, code).not.to.equal(null);
      heights[code] = [Number(found![1]), Number(found![2])];
      const [text, heading] = heights[code]!;
      expect(text, code).to.be.within(1.7, 1.9);
      expect(heading, code).to.be.within(1.4, 1.5);
      expect(heading, code).to.be.below(text);
    }
    // Hindi's are what they were; the scripts that stack letters below the line are the tallest.
    expect(heights.hi).to.eql([1.75, 1.45]);
    for (const tall of ['te', 'kn', 'or', 'si']) expect(heights[tall]![0], tall).to.be.at.least(heights.ta![0]);
    expect(heights.kn![0]).to.be.above(heights.hi![0]);
  });

  it('keep the groups of the pickers for every language, Odia too', () => {
    for (const code of Object.keys(INDIC_SCRIPTS)) expect(groups.languageGroup(code), code).to.equal('south-asia');
  });

  it('keep the fonts the pseudo-locales and every language of the waves need in the Linux test image', () => {
    const kept = new RegExp(`Noto\\(([^)]*)\\)`).exec(dockerfile)![1]!.split('|');
    for (const language of languages.LANGUAGES.filter((l: { pseudo?: boolean }) => l.pseudo)) {
      const script = INDIC_SCRIPTS[language.base ?? ''];
      if (!script) continue;
      expect(kept, language.code).to.include(NOTO[script]);
    }
    // Waves I2 to I4's too (Telugu, Gujarati, Malayalam, Gurmukhi, Oriya, Sinhala), ahead of their translations.
    for (const [code, script] of Object.entries(INDIC_SCRIPTS)) expect(kept, code).to.include(NOTO[script]);
  });
});
