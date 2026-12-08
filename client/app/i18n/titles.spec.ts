import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { TranslatedTitles, withDescriptionSummary } from './titles';

// A page's title and description go into the head's tags, in the page's language.

describe('TranslatedTitles', () => {
  const FILES: Record<string, Record<string, string>> = {
    en: {
      'titles.guides': 'Guides',
      'titles.material': '{name}: analysis',
      'meta.description': 'The site',
      'meta.guides': 'About guides',
      'meta.material': 'All about {name}.',
      'titles.famousGlaze': '{name} glaze - Glazecalc',
      'meta.famousGlaze': '{name} ({native}) glaze: ceramic unity formula.',
      'meta.materialLong':
        'This is an extra-long translated description template for {name} in the pottery studio ceramic raw material library whose base text already reaches right near the search snippet character limit.'
    },
    de: { 'titles.guides': 'Anleitungen', 'meta.description': 'Die Seite', 'meta.guides': 'Über Anleitungen' },
    fr: { 'titles.guides': 'Guides', 'meta.description': 'Le site' }
  };

  function setup(language: string) {
    const doc = document.implementation.createHTMLDocument('');
    for (const [attr, name] of [
      ['name', 'description'],
      ['property', 'og:title'],
      ['property', 'og:description']
    ]) {
      const tag = doc.createElement('meta');
      tag.setAttribute(attr, name);
      tag.setAttribute('content', 'English');
      doc.head.append(tag);
    }
    TestBed.configureTestingModule({
      providers: [
        { provide: DOCUMENT, useValue: doc },
        {
          provide: TranslocoService,
          useValue: {
            getActiveLang: () => language,
            getTranslation: (lang: string) => FILES[lang] ?? {},
            // A language without the message shows the English, as the app does.
            translate: (key: string, params?: Record<string, string>) =>
              (FILES[language]?.[key] ?? FILES['en']![key])?.replace(/\{(\w+)\}/g, (_, name) => params?.[name] ?? '')
          }
        }
      ]
    });
    const strategy = TestBed.inject(TranslatedTitles);
    const read = (selector: string) => TestBed.inject(Meta).getTag(selector)?.content;
    const update = (description?: string) => {
      vi.spyOn(strategy, 'buildTitle').mockReturnValue('titles.guides');
      const child = { data: description ? { description } : {}, firstChild: null };
      strategy.updateTitle({ root: { data: {}, firstChild: child } } as unknown as RouterStateSnapshot);
    };
    return { doc, read, update, title: () => TestBed.inject(Title).getTitle() };
  }

  it('sets the title, the description, and the preview title and text', () => {
    const { read, update, title } = setup('de');
    update('meta.guides');
    expect(title()).toBe('Anleitungen');
    expect(read('name="description"')).toBe('Über Anleitungen');
    expect(read('property="og:title"')).toBe('Anleitungen');
    expect(read('property="og:description"')).toBe('Über Anleitungen');
  });

  it('uses the whole site description when the route has none', () => {
    const { read, update } = setup('en');
    update();
    expect(read('name="description"')).toBe('The site');
  });

  it("uses the language's site description, not the English, where the page's is not translated yet", () => {
    const { read, update } = setup('fr');
    update('meta.guides');
    expect(read('name="description"')).toBe('Le site');
    expect(read('property="og:description"')).toBe('Le site');
  });

  it("puts a page's own values in its title and description (a material's name)", () => {
    const { read, title } = setup('en');
    const strategy = TestBed.inject(TranslatedTitles);
    vi.spyOn(strategy, 'buildTitle').mockReturnValue('titles.material');
    // The values and the description's key come from resolvers: they are in the route's data.
    const data = { description: 'meta.material', titleParams: { name: 'Silica' } };
    strategy.updateTitle({
      root: { data: {}, firstChild: { data, firstChild: null } }
    } as unknown as RouterStateSnapshot);
    expect(title()).toBe('Silica: analysis');
    expect(read('name="description"')).toBe('All about Silica.');
    expect(read('property="og:title"')).toBe('Silica: analysis');
  });

  it('leaves the title and the tags as they are for a route with no title', () => {
    const { read, title } = setup('en');
    TestBed.inject(Title).setTitle('Glazecalc');
    const strategy = TestBed.inject(TranslatedTitles);
    vi.spyOn(strategy, 'buildTitle').mockReturnValue(undefined);
    strategy.updateTitle({ root: { data: {}, firstChild: null } } as unknown as RouterStateSnapshot);
    expect(title()).toBe('Glazecalc');
    expect(read('name="description"')).toBe('English');
  });

  it('adds no tags the page does not have', () => {
    const { doc, update } = setup('en');
    doc.head.querySelector('[name="description"]')!.remove();
    update('meta.guides');
    expect(doc.head.querySelector('[name="description"]')).toBeNull();
  });

  it('inserts a chemistry summary after the material name and trims parts to fit 155 characters', () => {
    const base = "Ferro Frit 3110 in Glazecalc's standard library: its oxide analysis, unity formula and hazards.";
    expect(withDescriptionSummary(base, 'SiO₂ 69.8%, Na₂O 15.2%, CaO 6.3%, Al₂O₃ 3.7%', 'Ferro Frit 3110')).toBe(
      "Ferro Frit 3110 (SiO₂ 69.8%, Na₂O 15.2%, CaO 6.3%, Al₂O₃ 3.7%) in Glazecalc's standard library: its oxide analysis, unity formula and hazards."
    );
    const trimmed = withDescriptionSummary(
      base,
      'SiO₂ 69.8%, Na₂O 15.2%, CaO 6.3%, Al₂O₃ 3.7%',
      'Ferro Frit 3110',
      120
    );
    expect([...trimmed].length).toBeLessThanOrEqual(120);
    expect(trimmed).toContain('Ferro Frit 3110 (SiO₂ 69.8%');
    // Appends when name is not present, and falls back to base if even one part cannot fit.
    expect(withDescriptionSummary('Oxide analysis.', 'SiO₂', 'Silica')).toBe('Oxide analysis. (SiO₂)');
    expect(withDescriptionSummary(base, 'SiO₂ 69.8%', 'Ferro Frit 3110', 80)).toBe(base);
    // Uses an em dash when the material name already ends in parentheses to avoid ') ('.
    expect(
      withDescriptionSummary(
        "Colemanite (theoretical): oxide analysis, unity formula and hazards in Glazecalc's library.",
        '2CaO•3B₂O₃•5H₂O',
        'Colemanite (theoretical)'
      )
    ).toBe(
      "Colemanite (theoretical) — 2CaO•3B₂O₃•5H₂O: oxide analysis, unity formula and hazards in Glazecalc's library."
    );
  });

  it('falls back to descriptionFallback when the primary description leaves no room for descriptionSummary', () => {
    const { read } = setup('en');
    const strategy = TestBed.inject(TranslatedTitles);
    vi.spyOn(strategy, 'buildTitle').mockReturnValue('titles.material');
    const data = {
      description: 'meta.materialLong',
      descriptionFallback: 'meta.material',
      descriptionSummary: 'SiO₂ 100%',
      titleParams: { name: 'Quartz (crystalline)' }
    };
    strategy.updateTitle({
      root: { data: {}, firstChild: { data, firstChild: null } }
    } as unknown as RouterStateSnapshot);
    expect(read('name="description"')).toBe('All about Quartz (crystalline) — SiO₂ 100%.');
  });

  it('deduplicates repeated glaze words and redundant native names in famous glaze titles and descriptions', async () => {
    const { cleanFamousDescription, cleanFamousTitle, isNativeRedundant, shortTitleName, truncateDescription } =
      await import('./titles');
    expect(shortTitleName('Bangladeshi Porcelain Clear (Traditional Feldspathic Glaze)', 30)).toBe(
      'Bangladeshi Porcelain Clear'
    );
    expect(isNativeRedundant('Oribe', 'Oribe')).toBe(true);
    expect(isNativeRedundant('Oribe (織部)', '織部')).toBe(true);
    expect(isNativeRedundant('Glasir Basalt Ababi', 'Glasir Basalt Ababi (GB 18)')).toBe(true);
    expect(isNativeRedundant('Oribe', '織部')).toBe(false);
    expect(cleanFamousTitle('\uE000 glaze - Glazecalc', 'Ababi Basalt Glaze')).toBe('Ababi Basalt Glaze - Glazecalc');
    expect(cleanFamousTitle('\uE000 glaze - Glazecalc', 'Oribe')).toBe('Oribe glaze - Glazecalc');
    expect(cleanFamousTitle('\uE000の釉薬 - Glazecalc', 'アバビ玄武岩釉')).toBe('アバビ玄武岩釉 - Glazecalc');
    // Pashto 1-char preposition "د " does not falsely strip "لعاب" on non-glaze names.
    expect(cleanFamousTitle('د \uE000 لعاب - Glazecalc', 'جېپور نیلي کلالي')).toBe(
      'د جېپور نیلي کلالي لعاب - Glazecalc'
    );
    // Synonym detection ("Émail" vs "Glaçure", "Глазур" vs "Полива") prevents stuttering.
    expect(cleanFamousTitle('Émail \uE000 - Glazecalc', "Glaçure basalte d'Ababi")).toBe(
      "Glaçure basalte d'Ababi - Glazecalc"
    );
    expect(cleanFamousDescription('\uE000（\uE001）の釉薬。陶芸の配合。', 'アバビ玄武岩釉', 'Ababi Basalt Glaze')).toBe(
      'アバビ玄武岩釉 (Ababi Basalt Glaze)。陶芸の配合。'
    );
    expect(cleanFamousTitle('\uE000 ग्लेज़ विधि - Glazecalc', 'अबाबी ग्लेज़')).toBe('अबाबी ग्लेज़ - Glazecalc');
    expect(cleanFamousTitle('\uE000 ग्लेज़ - Glazecalc', 'शिनो')).toBe('शिनो ग्लेज़ - Glazecalc');
    expect(cleanFamousTitle('เคลือบ\uE000 - Glazecalc', 'เคลือบสังคโลก')).toBe('เคลือบสังคโลก - Glazecalc');
    expect(cleanFamousTitle('Men \uE000 - Glazecalc', 'Men rạn Bát Tràng')).toBe('Men rạn Bát Tràng - Glazecalc');
    expect(cleanFamousTitle('Glasir \uE000 - Glazecalc', 'Glasir Basalt Ababi')).toBe(
      'Glasir Basalt Ababi - Glazecalc'
    );
    expect(cleanFamousTitle('\uE000 গ্লেজ - Glazecalc', 'পোরসেলিন গ্লেজ')).toBe('পোরসেলিন গ্লেজ - Glazecalc');
    expect(cleanFamousTitle('\uE000釉 - Glazecalc', '龍泉青瓷釉')).toBe('龍泉青瓷釉 - Glazecalc');
    expect(cleanFamousTitle('Émail \uE000 - Glazecalc', 'Émaux céladons de Longquan')).toBe(
      'Émaux céladons de Longquan - Glazecalc'
    );
    expect(cleanFamousTitle('\uE000 sırrı - Glazecalc', 'Ababi Bazalt Sırrı')).toBe('Ababi Bazalt Sırrı - Glazecalc');
    expect(cleanFamousTitle('\uE000 sırrı - Glazecalc', 'İznik çini sırrı')).toBe('İznik çini sırrı - Glazecalc');
    expect(cleanFamousTitle('Lasite \uE000 – Glazecalc', 'Segerin posliinilasite')).toBe(
      'Segerin posliinilasite – Glazecalc'
    );
    expect(cleanFamousTitle('Glazúra \uE000 - Glazecalc', 'Segerova porcelánová glazúra')).toBe(
      'Segerova porcelánová glazúra - Glazecalc'
    );
    expect(cleanFamousTitle('\uE000 máz - Glazecalc', 'Seger-porcelánmáz')).toBe('Seger-porcelánmáz - Glazecalc');
    expect(cleanFamousTitle('Sepuh \uE000 - Glazecalc', 'Sepuh Porselin Seger')).toBe(
      'Sepuh Porselin Seger - Glazecalc'
    );
    expect(cleanFamousTitle('الطلاء الزجاجي «\uE000» - Glazecalc', 'طلاء الفاينس المصري الفيروزي الزجاجي')).toBe(
      'طلاء الفاينس المصري الفيروزي الزجاجي - Glazecalc'
    );
    expect(cleanFamousTitle('الطلاء الزجاجي «\uE000» - Glazecalc', 'طلاء زجاجي شفاف لأواني البورسلين')).toBe(
      'طلاء زجاجي شفاف لأواني البورسلين - Glazecalc'
    );
    expect(cleanFamousTitle('\uE000 - Glazecalc', 'Shino')).toBe('Shino - Glazecalc');

    const desc = cleanFamousDescription(
      '\uE000 (\uE001) glaze: historical ceramic formula and modern lead-free match.',
      'Ababi Basalt Glaze',
      'Ababi Basalt Glaze'
    );
    expect(desc).toBe('Ababi Basalt Glaze: historical ceramic formula and modern lead-free match.');

    // Clause-boundary, word-boundary, and hard-slice truncation within limit.
    const longClause = 'A'.repeat(90) + ', ' + 'B'.repeat(40) + ', ' + 'C'.repeat(50);
    expect([...truncateDescription(longClause, 150)].length).toBeLessThanOrEqual(150);
    const longWords = 'word '.repeat(40);
    expect([...truncateDescription(longWords, 120)].length).toBeLessThanOrEqual(120);
    const noSpaces = 'x'.repeat(180);
    expect([...truncateDescription(noSpaces, 120)].length).toBe(120);

    // TranslatedTitles integration for titles.famousGlaze + meta.famousGlaze.
    const { title, read } = setup('en');
    const strategy = TestBed.inject(TranslatedTitles);
    vi.spyOn(strategy, 'buildTitle').mockReturnValue('titles.famousGlaze');
    strategy.updateTitle({
      root: {
        data: {},
        firstChild: {
          data: {
            description: 'meta.famousGlaze',
            titleParams: { name: 'Ababi Basalt Glaze', native: 'Ababi Basalt Glaze' }
          },
          firstChild: null
        }
      }
    } as unknown as RouterStateSnapshot);
    expect(title()).toBe('Ababi Basalt Glaze - Glazecalc');
    expect(read('name="description"')).toBe('Ababi Basalt Glaze: ceramic unity formula.');

    // Missing native param on meta.famousGlaze, non-sentinel title, brandless title, CJK & 3-char affix, and compact summary fallbacks.
    strategy.updateTitle({
      root: {
        data: {},
        firstChild: {
          data: { description: 'meta.famousGlaze', titleParams: { name: 'Shino' } },
          firstChild: null
        }
      }
    } as unknown as RouterStateSnapshot);
    expect(read('name="description"')).toBe('Shino glaze: ceramic unity formula.');

    const { withDescriptionSummary } = await import('./titles');
    expect(isNativeRedundant('Shino', '')).toBe(true);
    expect(shortTitleName('(Only a long parenthetical title)', 10)).toBe('(Only a long parenthetical title)');
    expect(cleanFamousTitle('Static title', 'Shino')).toBe('Static title');
    expect(cleanFamousTitle('\uE000 ceramic', 'Ababi Ceramic')).toBe('Ababi Ceramic');
    expect(cleanFamousTitle('\uE000 陶彩', '利休陶彩')).toBe('利休陶彩');
    expect(cleanFamousDescription('\uE000 (\uE001) formula', 'Shino', 'Shino')).toBe('Shino formula');
    expect(withDescriptionSummary('Plain description', '')).toBe('Plain description');
    expect(withDescriptionSummary('Plain description', 'SiO₂ 100%')).toBe('Plain description (SiO₂ 100%)');
    expect(withDescriptionSummary('Long base text here', 'CaO 56%, SiO₂ 44%', undefined, 28)).toBe(
      'Long base text here (CaO56%)'
    );
    expect(withDescriptionSummary('Very long base text exceeding limit', 'SiO₂ 100%', undefined, 20)).toBe(
      'Very long base text exceeding limit'
    );

    // TranslatedTitles when primary description leaves no room and no descriptionFallback is configured.
    vi.spyOn(strategy, 'buildTitle').mockReturnValue('titles.material');
    strategy.updateTitle({
      root: {
        data: {},
        firstChild: {
          data: {
            description: 'meta.materialLong',
            descriptionSummary: 'SiO₂ 100%',
            titleParams: { name: 'Very Long Material Name Leaving No Room At All Here' }
          },
          firstChild: null
        }
      }
    } as unknown as RouterStateSnapshot);
    expect([...read('name="description"')!].length).toBeLessThanOrEqual(160);
  });
});
