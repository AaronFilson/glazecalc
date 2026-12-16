# سنڌي: style sheet and glossary (sd)

For translating Glazecalc into Sindhi (`sd`), in standard written Sindhi (Perso-Arabic script, right to left) for potters
in Pakistan (region `PK`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English
term below. Every Sindhi message and guide follows this page: one Sindhi word for one thing. Pakistan has no Sindhi
terminology list that a potter's shop or a kiln seller prints, and the sources read for this page are thin. Most rows
therefore rest on no source, and say so. Rows marked **Native check** are for a Sindhi-speaking potter to check before
anything else; the Notes say why each one is in doubt.

Main sources, cited below by short name (all read 2026-11-28, by search results and page summaries, not full text
unless the entry says so):

- **Aror**: Aror University, Sukkur, [Ceramic Design](https://aror.edu.pk/faculty-of-design/ceramic-design/): a BS Ceramics
  Design programme whose course list covers glazes and glaze chemistry. Course titles are in English only.
- **Kashi**: [Clay Culture of Blue Kashi Tiles](https://www.aic-iac.org/wp-content/uploads/Clay-Culture-of-Blue-Kashi-Tiles_FINAL.pdf),
  a study of Sindh's kashi tile makers. Read only through a search summary: the PDF's text could not be extracted here,
  so its Sindhi-script forms are not confirmed. The words given below are transliterations (kiln "bhatti", bone-dry
  "khudoo", white slip "astar") and need a native check before use.
- **Dawn**: Dawn, [Combating silicosis](https://dawn.com/news/1290227): Pakistan had no specific law on silicosis when the
  article was written (summary read only).
- **SOSH**: Sindh Occupational Safety and Health Act, 2017, [text as published by DataGuidance](https://www.dataguidance.com/sites/default/files/sindh_occupational_safety_and_health_act_2017.pdf).
  Read through a search summary only. It defers occupational diseases to the Sindh Workers' Compensation Act; no silica
  or dust exposure limit was found in it, or in the 2019 Rules excerpt that was seen (definitions only).
- **MS-list**: Microsoft, [Localization Style Guides](https://learn.microsoft.com/en-us/globalization/reference/microsoft-style-guides),
  read 2026-11-28. It lists a Sindhi guide only as "Sindhi (Devanagari)", the Devanagari-script Sindhi, so no Microsoft
  guide for the Perso-Arabic Sindhi used here was found. Its contents were not read.
- The app's own data: lib/regions/safety.js (Rescue 1122; no Pakistan poison line; the health ministry), lib/regions/workplace.js
  (PK: no silica limit), lib/regions/suppliers.js (PK: no shop listed).

Not reached: the Sindhi Language Authority (Sindhi Boli Authority, Hyderabad) and its term lists; the Sindhi Adabi Board
textbooks; Sindhi Wikipedia's ceramics articles (none came up in search); the Pakistan Standards and Quality Control
Authority; the Sindh Gazette; the Microsoft Sindhi guide's text; any shop in Karachi or Hyderabad that prints Sindhi on its
glaze bags (suppliers.js lists none, and the searches found only UK, US, Indian and Egyptian sellers). The kiln words in
Kashi were not checked against a Sindhi-script copy. Rows that rest on this are marked as such.

## 1. Style sheet

### Register

Formal and impersonal, as Sindhi software and guides usually speak: the reader is not named, and the polite imperative
(verb plus ڪريو, the respectful plural) gives commands. This choice is by convention and was not confirmed against a
Sindhi interface guide (MS-list has none for this script). **Native check**: the register for the whole page.

- **Commands** (buttons, menu items): the polite imperative, no pronoun: "محفوظ ڪريو" (Save), "ڇاپو" (Print, noun-form
  for a menu), "ختم ڪريو" (Delete). Not the familiar imperative "ڪر".
- **Instructions in guides**: the polite imperative, no pronoun: "گلیز کي ٻه ڀيرا ڇاڻيو." (Sieve the glaze twice.),
  "ساھه جو ماسڪ استعمال ڪريو." (Use a respirator.), "ڌوڙ ساھ ۾ نه کڻو." (Do not breathe in dust.) The statements of the
  CLP precautionary text are rendered the same way.
- **Statements about the reader** ("if you fire to cone 6", "your clay"): no pronoun for the reader. Use the passive or
  the zero person, or name the thing: "جيڪڏھن شنڪو 6 تائين پچايو ويندو", "جيڪڏھن گلیز وهي، ته ان کي پتلو ڪري سگھجي ٿو.",
  "پنهنجي مٽي" only where the English names it. Do not start a sentence with a second-person verb.
- **Questions and confirmations**: the passive: "نسخو ختم ڪجي؟" (Remove the recipe?) with ٿو/ڇا as the sentence needs.
- **Errors**: passive or a noun phrase, never blaming the reader: "نسخو نه ملي سگھيو." (The recipe could not be found.)
  "محفوظ نه ٿي سگھيو." (Could not be saved.) Warnings to act: "ڪڏھن به نه ڪريو …" (Never do …).
- "please": leave it out. "We can't find …": the passive ("… نه ملي").

### Script, letters and direction

- **Letters**: the Sindhi letters, not the Urdu ones. Use the Sindhi letters ڄ, ڏ, ڱ, ڳ, ڪ (keheri kaf, not Urdu ک), ٻ, ڙ,
  ٽ, ٺ, ٿ, ڀ, ڇ, ڦ, ڌ, ھ and ۽ wherever the Sindhi word has them. Write "ھ" (do-chashmi he) for the aspirated h, not Urdu
  "ہ". **Native check** for the letters in the glossary's loanwords.
- **Direction**: right to left. Latin words, formulas, units and figures keep their own direction inside running text.
- **Digits**: 0 to 9 in the translation. The app writes each region's digits itself when it formats a number. Intl gives
  sd Arabic-Indic digits by default (١٢٤٠, ١٫٥ with a dot), so the app's choice is made at go-live, not here.
- **Quotation marks**: “…” (U+201C and U+201D) in running text, unconfirmed by any Sindhi source. **Native check**.

### Buttons, menus, headings, labels and tabs

- Buttons and menu commands: the polite imperative: "محفوظ ڪريو", "ڇاپو ڪريو", "مقابلو ڪريو", "هٽايو".
- Headings, tab names and page titles: a noun or noun phrase: "نسخا", "مواد", "ترتيبون" (Settings), "پچاءُ جو رڪارڊ" (Firing logs).
- Field labels: a noun with the colon where the English has one: "مواد جو نالو:".
- Confirmations: the past form, as the English: "Saved: …" → "محفوظ ٿيو: …" .

### Capitalisation

Sindhi has no capital letters. Latin-script names and abbreviations keep their English capitals (UMF, SG, LOI, Orton,
Seger, Glazecalc). Headings take sentence case in Sindhi; no English Title Case is carried over.

### Punctuation

- Full stop: the Sindhi full stop "۔" is the expected sentence end; no source here confirmed which one the app prints. **Native check** before the page is used.
- The Sindhi comma "،" and question mark "؟" in running text; the Latin colon ":" and the Latin semicolon ";" after Latin
  labels.
- Ranges: the en dash with no spaces, the unit once at the end: "1222–1240 °C", "1–3 %", "cones 06–04".
- As a dash in a sentence: the en dash with a space on both sides. Never the em dash.
- Do not put a button or page name in quotation marks; it is named in plain text.

### Numbers and units

- **Decimal point**: "1.5", "0.01 g", "1.45". Pakistani Sindhi writing uses the point, as the Urdu page does. The check reads
  the same figures.
- **Thousands**: four-digit numbers ungrouped ("1240 °C", "1000 g"); five digits and more grouped with a comma ("12,500 g"),
  as "ur.md" and the English give them. Never a space or a dot for grouping. **Native check** for the local grouping.
- **A space before °C, °F, %** and every unit: "1240 °C", "15 %", "100 °C/h". Degrees of angle take no space.
- **Units and symbols** stay as the English writes them: g, kg, mg, µg, mL, L, mm, cm, °C, °F, °Bé, %, mg/m³. Never spell
  a unit out in running text where the English has the symbol. A number is never turned into a word ("15%" stays "15 %").
- **Inches and feet**: "انچ" and "فٽ", with the metric figure in brackets as the English gives it.
- **Dates**: "14 آڪٽوبر 2026" (day, month name, year; CLDR's sd month names). Clock: the 24-hour clock, "20:00"; "8pm"
  is "20:00"; "8 to 5" is "8 کان 5 تائين". Never a 12-hour figure with a period word, which the check reads as the wrong hour.
- **Limits**: "at most", "no more than" → "گهڻ ۾ گهڻو"; "less than", "under" → "کان گهٽ"; "at least" → "گهٽ ۾ گهٽ"; "more
  than", "over" → "کان وڌيڪ". Never the same word for "at most" and "less than".
- **Must and should**: "must" is "لازمي" (ڪرڻ لازمي آهي); "should" is "بهتر آهي" (ڪرڻ بهتر آهي). The two never swap. "must be
  tested" is "ٽيسٽ ڪرڻ لازمي آهي" (the test must be done), not "ٽيسٽ ٿيل" (has been tested). "some" (some fine quartz) is
  "ڪجھ" (some); not "ٿورو" (a little).
- **Specific gravity**: "مخصوص ڪشش (SG)" is relative density (water is 1.00), never kg/m³. The guide's key writes the
  figure as "{{SG 1.45}}"; the app renders it.

### Plural forms

CLDR gives Sindhi two categories: `node -e "console.log(new Intl.PluralRules('sd').resolvedOptions().pluralCategories)"`
prints `[ 'one', 'other' ]`.

| Category | Numbers                          | Example                           |
| -------- | -------------------------------- | --------------------------------- |
| `one`    | 1                                | 1 مواد, 1 نسخو                    |
| `other`  | 0, 2–20, 21, 1.5, 1000, 12,500 … | 2 مواد, 5 مواد, 21 نسخا, 1.5 گرام |

After a number other than 1 the noun is kept in its plain plural form as the style sheet gives it, so "2 مواد" and "5 نسخا".
**Native check**: the case a noun takes after a number in Sindhi. Write "{count}" only where the sentence can stand
without a case ending after it: "{count} نسخا محفوظ ٿيا" rather than a noun built on "{count}". `=0` takes the other form.

### Cones

The app's cones are **Orton cones** (American). Sindh's shops print no Sindhi word for them; they are named as "Orton شنڪو"
or left in English. The cone number stays as written ("06", "6"), and a cooler cone is never called "lower" or "higher":

- "one number hotter" → "هڪ نمبر وڌيڪ گرم" ; "one number cooler" → "هڪ نمبر گهٽ ٿڌو" (cone 05 is cooler than 04).
- Never "سطح" (level), "اونچو" (higher) or "هيٺ" (lower) for a cone's number. **Native check**.
- The Seger, Staffordshire and Bullers scales are named in English and not converted.

### The unity formula

"unity molecular formula (UMF)" is "يونٽي مالیڪيولر فارمولا (UMF)" at first use on a page, then "يونٽي فارمولا". The
Seger name is kept. Oxide formulas are unchanged. **Native check**.

### Gender-neutral wording

Sindhi nouns and past verbs carry gender (masculine and feminine). Avoid gendered past forms where a person is the subject.
Use the polite imperative plural for commands and the passive or the zero person for statements. Titles and roles
(potter, studio owner) take the generic noun "ڪمھار" or "اسٽوڊيو وارو" and never a gendered form.

### The reader in the guides

The guides' reader is the potter, never named. Address by the zero person or the passive; the polite imperative for
instructions. Do not write "توهان" (you) to the reader. **Native check**.

### The app's feature names

The app's names are the Sindhi terms in section 2.8, in the form the button shows. Example: "Save" → "محفوظ ڪريو",
"Print" → "ڇاپو", "Materials" → "مواد". A feature name that is a noun in English stays a noun in Sindhi.

### EU law

The EU directives named in the app (Directive 84/500/EEC, the CLP Regulation) have no Sindhi text found. Describe the
rule plainly in Sindhi and keep the number as written: "یورپي يونين جو قانون (84/500/EEC)". Do not translate the name of the
regulation.

### Pitfalls

- **Glaze, enamel, varnish**: "glaze" is "گلیز" (the English is shown); enamel on metal is not a glaze; varnish is "وارنش".
- **Frit vs flux**: "frit" is "فرٽ" (the factory glass); "flux" is "فلڪس" (the melting oxide). They are not the same.
- **Kiln vs oven**: "kiln" is "ڀٽي", the kiln for ware. Not "تنور" (bread oven) or any household oven.
- **Bisque vs raw**: "bisque" is the first firing (بسڪٽ); "raw" is "ڪچو" (unfired).
- **Earthenware, stoneware, porcelain**: "مٽيءَ جا برتن" is earthenware (porous, low fire); stoneware stays "اسٽون ويئر";
  porcelain is "چيني". **Native check**.
- **Whiting vs lime**: "whiting" is the carbonate (وائيٽنگ); "lime" is "چونو" (the oxide). Not the same material.
- **The material vs the oxide**: "مواد" is the powder weighed; "آڪسائيڊ" is the oxide it supplies.
- **Respirator vs ventilator**: "تنفس جو ماسڪ" is the mask; "وينٽيليٽر" is a hospital machine. Do not use it for a vent.
- **The app's guides vs a kiln's manual**: the app's five guides are "رهنمائي" in every link, page title and list. A kiln's
  own manual is "هدايتي ڪتابچو". Never swap the two.
- **Placeholders** ({name}, {region}, {count}): no case endings are added to them. Build the sentence around them with a
  generic noun in the needed case beside them. {region} is a country's or region's name from the browser; write "علائقي"
  (region) beside it, never "ملڪ" (country). Hong Kong is a region, not a country. **Native check**.
- **Trade names** (Ferro, Custer, Orton, Seger) keep their form and take no case ending; a Sindhi noun beside them does the work.

## 2. Glossary

Sindhi has grammatical gender and case. Nouns are given as the nominative singular; "(pl.)" gives the plural where it
differs. "show English" marks the terms whose English a reader can ask to see after them (`<en>…</en>`, `{{en: …}}`).
Every row carries either a source short name or "No source", and every row a native potter should check has "Native check".

### 2.1 Glaze and its chemistry

| English                                      | Sindhi                              | Notes                                                                                                          |
| -------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| glaze                                        | گلیز                                | **show English**. No Sindhi source found; "show English" kept. Verb: گلیز ڪرڻ. Not روغن (paint). Native check. |
| glass former                                 | شيشو ٺاهيندڙ آڪسائيڊ                | **show English**. No source. Native check.                                                                     |
| flux                                         | فلڪس (flux)                         | **show English**. No source. Native check.                                                                     |
| stabilizer                                   | استحڪام ڏيندڙ                       | **show English**. No source. Native check.                                                                     |
| oxide                                        | آڪسائيڊ                             | No source.                                                                                                     |
| R₂O and RO                                   | R₂O ۽ RO                            | Formula kept as written. No source.                                                                            |
| alkali, alkaline                             | الڪلي؛ الڪلائن                      | No source. Native check.                                                                                       |
| alkaline earths                              | الڪلائن ارٿ                         | No source. Native check.                                                                                       |
| unity molecular formula (UMF)                | يونٽي مالیڪيولر فارمولا (UMF)       | **show English**. No source. Native check.                                                                     |
| unity                                        | يونٽي                               | No source. Native check.                                                                                       |
| limit formula (target formula)               | حد وارو فارمولا                     | **show English**. No source. A guide, not a rule. Native check.                                                |
| silica to alumina ratio                      | سليڪا ۽ ايلومينا جو تناسب           | **show English**. No source. Native check.                                                                     |
| flux balance                                 | فلڪس جو توازن                       | No source. Native check.                                                                                       |
| oxide analysis (analysis, chemical analysis) | آڪسائيڊ جو تجزيو؛ ڪيميائي تجزيو     | No source. Native check.                                                                                       |
| formula (raw formula, fired)                 | فارمولا؛ ڪچو فارمولا؛ پچايل فارمولا | No source. Native check.                                                                                       |
| loss on ignition (LOI)                       | پچاءُ ۾ وزن جو نقصان                 | **show English**. No source. Show English. Native check.                                                       |
| mole                                         | مول                                 | No source. Native check.                                                                                       |
| molecular weight                             | مالیڪيولر وزن                       | No source. Native check.                                                                                       |
| equivalent weight, fired weight              | برابر وزن؛ پچايل وزن                | No source. Native check.                                                                                       |
| melt (noun)                                  | پگھل (melt)                         | No source. Native check.                                                                                       |
| thermal expansion (expansion)                | حرارتي پھيلاءُ                       | **show English**. No source. Show English. Native check.                                                       |
| stiff, fluid, runny (viscosity)              | سخت؛ وهندڙ؛ پتلو                    | No source. Native check.                                                                                       |
| raw, fired                                   | ڪچو؛ پچايل                          | No source. Native check.                                                                                       |
| gloss, satin, matte                          | چمڪندڙ؛ ساٽن؛ ماٽ                   | No source. Native check.                                                                                       |
| opaque, transparent, translucent, clear      | اپيڪ؛ شفاف؛ اڌ شفاف؛ صاف            | No source. Native check.                                                                                       |
| stable, durable                              | مستحڪم؛ پائيدار                     | No source. Native check.                                                                                       |
| crystals, crystalline                        | ڪرسٽل؛ ڪرسٽلائن                     | No source. Native check.                                                                                       |
| boron blue                                   | بورون نيرو                          | No source. Native check.                                                                                       |
| celadon                                      | سيلڊن (celadon)                     | No source. Native check.                                                                                       |
| tenmoku (temmoku)                            | tenmoku                             | Kept as the English name. Native check.                                                                        |
| Stull chart                                  | Stull چارٹ                          | No source. Native check.                                                                                       |
| plum                                         | ڄامني                               | No source. Native check.                                                                                       |

### 2.2 Materials and oxides

| English                                           | Sindhi                                      | Notes                                                                                                                                                                      |
| ------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| silica (SiO₂)                                     | سليڪا                                       | **show English**. No source. Native check.                                                                                                                                 |
| alumina (Al₂O₃)                                   | ايلومينا                                    | No source. Native check.                                                                                                                                                   |
| boron (B₂O₃)                                      | بورون                                       | No source. Native check.                                                                                                                                                   |
| potash (K₂O)                                      | پوٽاش                                       | **show English**. No source. Show English. Native check.                                                                                                                   |
| potassium                                         | پوٽاشيم                                     | No source. Native check.                                                                                                                                                   |
| soda (Na₂O)                                       | سوڊا                                        | **show English**. No source. Show English. Native check.                                                                                                                   |
| sodium                                            | سوڊيم                                       | No source. Native check.                                                                                                                                                   |
| lithium (Li₂O)                                    | ليٿيم                                       | No source. Native check.                                                                                                                                                   |
| lithium carbonate                                 | ليٿيم ڪاربونيٽ                              | No source. Native check.                                                                                                                                                   |
| calcium, lime (CaO)                               | ڪيلشيم؛ چونو                                | No source. Native check.                                                                                                                                                   |
| magnesium, magnesia (MgO)                         | ميگنيشيم؛ ميگنيشيا                          | No source. Native check.                                                                                                                                                   |
| barium (BaO), barium carbonate                    | بيريم؛ بيريم ڪاربونيٽ                       | No source. Native check.                                                                                                                                                   |
| strontium (SrO)                                   | اسٽرانشيم                                   | No source. Native check.                                                                                                                                                   |
| strontium carbonate                               | اسٽرانشيم ڪاربونيٽ                          | No source. Native check.                                                                                                                                                   |
| zinc (ZnO), zinc oxide                            | زنڪ؛ زنڪ آڪسائيڊ                            | No source. Native check.                                                                                                                                                   |
| lead (PbO)                                        | سيسو                                        | No source. Show English. Native check.                                                                                                                                     |
| iron (red iron oxide, black iron oxide)           | لوهه؛ ڳاڙهو لوهه آڪسائيڊ؛ ڪارو لوهه آڪسائيڊ | No source. Native check.                                                                                                                                                   |
| titanium, titania (TiO₂)                          | ٽائيٽينيم؛ ٽائيتانيا                        | No source. Native check.                                                                                                                                                   |
| tin oxide                                         | ٽن آڪسائيڊ                                  | No source. Native check.                                                                                                                                                   |
| titanium dioxide                                  | ٽائيٽينيم ڊائي آڪسائيڊ                      | No source. Native check.                                                                                                                                                   |
| raw materials (materials)                         | خام مواد                                    | No source. Native check.                                                                                                                                                   |
| feldspar (spar)                                   | فيلڊ اسپار                                  | **show English**. No source. Show English. Native check.                                                                                                                   |
| potash feldspar, soda feldspar                    | پوٽاش فيلڊ اسپار؛ سوڊا فيلڊ اسپار           | No source. Native check.                                                                                                                                                   |
| nepheline syenite                                 | نيفيلين سائنائيٽ                            | **show English**. No source. Native check.                                                                                                                                 |
| Cornish stone (Cornwall stone, china stone)       | ڪارنش پٿر                                   | No source. Native check.                                                                                                                                                   |
| kaolin (UK: china clay)                           | ڪائولن؛ چيني مٽي                            | **show English**. No source. Show English. Native check.                                                                                                                   |
| calcined                                          | ساڙيل                                       | No source. Native check.                                                                                                                                                   |
| ball clay                                         | بال ڪلي                                     | **show English**. No source. Native check.                                                                                                                                 |
| bentonite                                         | بينٽونائٽ                                   | No source. Native check.                                                                                                                                                   |
| slip clay                                         | سلپ ڪلي                                     | No source. Native check.                                                                                                                                                   |
| whiting                                           | وائيٽنگ (چاڪ)                               | **show English**. No source. Show English. Native check.                                                                                                                   |
| dolomite, talc                                    | ڊولوميٽ؛ ٽالڪ                               | No source. Native check.                                                                                                                                                   |
| wollastonite                                      | والسٽونائٽ                                  | No source. Native check.                                                                                                                                                   |
| flint                                             | فلنٽ                                        | **show English**. No source. Native check.                                                                                                                                 |
| quartz (free quartz, free silica)                 | ڪوارٽز (آزاد ڪوارٽز؛ آزاد سليڪا)            | Free silica (`آزاد سليڪا`) is uncombined SiO₂ (vs silica bound in silicates); kept in translations. No source. Native check.                                               |
| frit                                              | فرٽ (frit)                                  | **show English**. Kashi study describes a frit made by baking powdered ingredients, in transliteration only. No Sindhi-script frit word found. Show English. Native check. |
| raw borates (borax, colemanite, ulexite)          | خام بورٽس                                   | No source. Native check.                                                                                                                                                   |
| soda ash, bone ash, wood ash                      | سوڊا ايش؛ هڏن جي ايش؛ ڪاٺ جي ايش            | No source. Native check.                                                                                                                                                   |
| colorant                                          | رنگ ڏيندڙ                                   | **show English**. No source. Show English. Native check.                                                                                                                   |
| stain                                             | اسٽين                                       | **show English**. No source. Show English. Native check.                                                                                                                   |
| cobalt, copper, chrome, manganese, nickel         | ڪوبالٽ؛ تانبو؛ ڪروم؛ منگنيز؛ نڪل            | No source. Native check.                                                                                                                                                   |
| rutile                                            | روٽائل                                      | No source. Native check.                                                                                                                                                   |
| opacifier                                         | اپيڪ ڪندڙ مادو                              | No source. Native check.                                                                                                                                                   |
| zircon                                            | زرڪون                                       | No source. Native check.                                                                                                                                                   |
| suspender                                         | معلق ڪندڙ                                   | No source. Native check.                                                                                                                                                   |
| refractory                                        | حرارت برداشت ڪندڙ                           | No source. Native check.                                                                                                                                                   |
| softening point, half-sphere point (fusion, flow) | نرم ٿيڻ جو نقطو؛ اڌ گول نقطو؛ وهڻ جو نقطو   | No source. Native check.                                                                                                                                                   |
| substitute (stand-in, replacement)                | متبادل                                      | No source. Native check.                                                                                                                                                   |
| sulfur                                            | سلفر                                        | No source. Native check.                                                                                                                                                   |
| silicon carbide                                   | سليڪن ڪاربائيڊ                              | No source. Native check.                                                                                                                                                   |

### 2.3 Clay, ware and firing stages

| English                         | Sindhi                                     | Notes                                                                                  |
| ------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| clay body (body)                | مٽيءَ جو مرڪب                               | **show English**. No source. Native check.                                             |
| ware (pot, piece)               | برتن؛ شيءِ                                  | No source. Native check.                                                               |
| functional ware                 | ڪم ايندڙ برتن                              | No source. Native check.                                                               |
| hollowware, flatware            | کنڊا برتن؛ چپٽا برتن                       | No source. Native check.                                                               |
| earthenware                     | مٽيءَ جا برتن                               | **show English**. No source. Native check.                                             |
| stoneware                       | اسٽون ويئر                                 | **show English**. No source. Native check.                                             |
| porcelain                       | پورسلين                                    | No source. Native check.                                                               |
| vitreous, vitrification         | شيشي جهڙو؛ شيشي جهڙو ٿيڻ                   | No source. Native check.                                                               |
| porous, porosity                | ڇيدار؛ ڇيدائي                              | No source. Native check.                                                               |
| mature, maturity                | پختو ٿيڻ؛ پختگي                            | No source. Native check.                                                               |
| plastic, plasticity             | لچڪدار؛ لچڪ                                | No source. Native check.                                                               |
| greenware                       | ڪچا برتن                                   | **show English**. No source. Native check.                                             |
| leather-hard                    | اڌ سُڪو                                     | No source. Native check.                                                               |
| bone dry                        | مڪمل سُڪو                                   | Kashi study gives "khudoo" for the bone-dry stage, transliteration only. Native check. |
| bisque (UK: biscuit)            | بِسڪ (پھرين پچاءُ)                           | **show English**. No source. Native check.                                             |
| glaze firing (UK: glost firing) | گلیز پچاءُ                                  | **show English**. No source. Native check.                                             |
| once-firing (single firing)     | هڪ ڀيرو پچاءُ                               | **show English**. No source. Native check.                                             |
| slip                            | سلپ                                        | Kashi study gives "astar" for a white slip coat, transliteration only. Native check.   |
| engobe                          | انگوب                                      | No source. Native check.                                                               |
| underglaze                      | انڊر گلیز                                  | No source. Native check.                                                               |
| foot                            | پيندو                                      | No source. Native check.                                                               |
| low fire, mid fire, high fire   | گهٽ پچاءُ؛ وچولو پچاءُ؛ وڌيڪ گرميءَ وارو پچاءُ | No source. Native check.                                                               |
| raku                            | راڪو                                       | No source. Native check.                                                               |

### 2.4 Kilns, cones and firing

| English                                                                     | Sindhi                                                           | Notes                                                                                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | برقي ڀٽي؛ گيس ڀٽي؛ هٿ سان هلندڙ ڀٽي                              | Kiln is ڀٽي ("bhatti"), per the Kashi study (transliteration only). Native check.                          |
| firing, fire (verb), load                                                   | پچاءُ؛ پچائڻ؛ لوڊ                                                 | No source. Native check.                                                                                   |
| kiln shelf (shelf)                                                          | ڀٽي جو تختو                                                      | No source. Native check.                                                                                   |
| element                                                                     | ھيٽنگ ايليمينٽ                                                   | No source. Native check.                                                                                   |
| cone (pyrometric cone)                                                      | شنڪو                                                             | **show English**. No source. Native check.                                                                 |
| cone number, cone chart                                                     | شنڪي جو نمبر؛ شنڪي جو چارٽ                                       | No source. Native check.                                                                                   |
| self-supporting, large and small (junior) cones, bars                       | پاڻ سنڀاليندڙ شنڪا؛ وڏا ۽ ننڍا شنڪا؛ پٽيون                       | No source. Native check.                                                                                   |
| witness cone                                                                | شاهد شنڪو                                                        | **show English**. No source. Native check.                                                                 |
| cone pack                                                                   | شنڪن جو پيڪ                                                      | **show English**. No source. Native check.                                                                 |
| guide cone, firing cone, guard cone                                         | رهنما شنڪو؛ پچاءُ وارو شنڪو؛ حفاظتي شنڪو                          | No source. Native check.                                                                                   |
| heatwork                                                                    | حرارتي ڪم                                                        | **show English**. No source. Native check.                                                                 |
| heating rate (rate, climb), peak                                            | گرمائش جي رفتار؛ چوٽي                                            | No source. Native check.                                                                                   |
| ramp                                                                        | درجو وڌائڻ جي رفتار                                              | **show English**. No source. Native check.                                                                 |
| hold (soak)                                                                 | ساڳئي درجي تي رکڻ                                                | **show English**. No source. Native check.                                                                 |
| schedule (firing schedule, program, preset, segment)                        | شيڊول؛ پچاءُ جو شيڊول                                             | No source. Native check.                                                                                   |
| controller                                                                  | ڪنٽرولر                                                          | No source. Native check.                                                                                   |
| cone offset (offset)                                                        | شنڪي جو آفسيٽ                                                    | No source. Native check.                                                                                   |
| kiln sitter (Kiln-Sitter, sitter)                                           | ڀٽي سٽر                                                          | **show English**. No source. Native check.                                                                 |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | حساس ڇڙ؛ پنجو؛ وزن؛ ٽريگر پليٽ؛ شنڪي جا سهارا؛ ٽيوب؛ پچاءُ جو گيج | No source. Native check.                                                                                   |
| limit timer                                                                 | حد ٽائمر                                                         | No source. Native check.                                                                                   |
| infinite switch (Off, Low, Medium, High)                                    | لامحدود سوئچ                                                     | No source. Native check.                                                                                   |
| pyrometer, thermocouple                                                     | پائروميٽر؛ ٿرموڪپل                                               | No source. Native check.                                                                                   |
| peephole (spy hole)                                                         | جھاتي سوراخ                                                      | No source. Native check.                                                                                   |
| vent, downdraft vent, hood vent                                             | هوا جو نڪاس؛ هيٺ ڪڍندڙ نڪاس؛ ڇت وارو نڪاس                        | No source. Native check.                                                                                   |
| candling (preheat)                                                          | پري هيٽ                                                          | **show English**. No source. Native check.                                                                 |
| burnout                                                                     | ڪاربن ساڙڻ                                                       | No source. Native check.                                                                                   |
| red heat, dull red                                                          | ڳاڙهي گرمي؛ مدھم ڳاڙهو                                           | No source. Native check.                                                                                   |
| quartz inversion                                                            | ڪوارٽز انورشن                                                    | **show English**. No source. Native check.                                                                 |
| oxidation                                                                   | آڪسائيڊيشن                                                       | **show English**. No source. Native check.                                                                 |
| reduction                                                                   | ريڊڪشن                                                           | **show English**. No source. Native check.                                                                 |
| atmosphere                                                                  | ماحول                                                            | No source. Native check.                                                                                   |
| drop-and-hold                                                               | ڪري روڪڻ                                                         | **show English**. No source. Native check.                                                                 |
| slow cooling (slow cool)                                                    | آهستي ٿڌو ڪرڻ                                                    | No source. Native check.                                                                                   |
| underfired, overfired                                                       | گهٽ پچيل؛ گهڻو پچيل                                              | No source. Native check.                                                                                   |
| kiln wash                                                                   | ڀٽي جو ڪوٽ                                                       | No source. Native check.                                                                                   |
| stilt                                                                       | اسٽلٽ                                                            | No source. Native check.                                                                                   |
| cookie                                                                      | ڪوڪي                                                             | No source. Native check.                                                                                   |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger cones؛ Staffordshire cones؛ Bullers rings؛ Holdcroft bars  | Kept in English: names of indicators. Native check.                                                        |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | ڊيمپر؛ پرائمري ايئر؛ سيڪنڊري ايئر؛ برنر؛ پائلٽس؛ بلور            | No source. Native check.                                                                                   |
| Ox Probe                                                                    | آڪسيجن پروب                                                      | No source. Native check.                                                                                   |
| Draw Tile                                                                   | ڊرا ٽائل                                                         | No source. Native check.                                                                                   |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | ڊيلٽا؛ درجي جو فرق؛ مٿيان شنڪا؛ هيٺيان شنڪا                      | No source. Native check.                                                                                   |
| Salt, Soda, Sawdust                                                         | لوڻ؛ سوڊا؛ ڪاٺ جو برادو                                          | No source. Native check.                                                                                   |
| Ring {n}                                                                    | رنگ {n}                                                          | Firing-log reading of a Bullers or Holdcroft ring, not a jewellery ring (انگوٺي). No source. Native check. |

### 2.5 Defects and glaze fit

| English                     | Sindhi              | Notes                                      |
| --------------------------- | ------------------- | ------------------------------------------ |
| glaze fit (fit)             | گلیز فٽ             | **show English**. No source. Native check. |
| defect                      | نقص                 | No source. Native check.                   |
| crazing (craze)             | باريڪ درار          | **show English**. No source. Native check. |
| crackle                     | ڪريڪل               | No source. Native check.                   |
| shivering                   | پرت لهڻ             | **show English**. No source. Native check. |
| crawling (crawl)            | پاڻ ڇڏڻ (crawling)  | **show English**. No source. Native check. |
| pinholing (pinholes)        | ننڍا سوراخ          | **show English**. No source. Native check. |
| blistering (blisters)       | ڦڦڙا                | No source. Native check.                   |
| running (run, runny)        | وهڻ                 | No source. Native check.                   |
| devitrification             | ڊي ويٽرفڪيشن        | **show English**. No source. Native check. |
| dunting                     | ڊنٽنگ               | **show English**. No source. Native check. |
| leaching (leach, leachable) | نڪرڻ؛ لیچنگ         | **show English**. No source. Native check. |
| specks                      | داغ                 | No source. Native check.                   |
| milky, clouding             | کير جهڙو؛ ڪڪر وانگر | No source. Native check.                   |
| dry, chalky                 | خشڪ؛ چاڪ جهڙو       | No source. Native check.                   |
| breaks (over edges)         | ڪنارن تي رنگ بدلجڻ  | No source. Native check.                   |
| flashing (flash)            | فليشنگ              | No source. Native check.                   |
| thermal shock               | حرارتي جھٽڪو        | No source. Native check.                   |
| ice-water test              | برف-پاڻي وارو ٽيسٽ  | No source. Native check.                   |

### 2.6 Making and applying glaze

| English                                | Sindhi                  | Notes                                                                   |
| -------------------------------------- | ----------------------- | ----------------------------------------------------------------------- |
| batch                                  | بيچ                     | No source. Native check.                                                |
| batch recipe                           | بيچ نسخو                | No source. Native check.                                                |
| base (base glaze), on top              | بيس؛ مٿان               | No source. Native check.                                                |
| percent, parts (parts by weight)       | سيڪڙو؛ حصا              | No source. Native check.                                                |
| scale (weighing)                       | ترازو                   | No source. Native check.                                                |
| tare                                   | صفر ڪرڻ (tare)          | No source. Native check.                                                |
| graduated cylinder                     | ماپيندڙ سلنڈر           | No source. Native check.                                                |
| turntable                              | گھمندڙ ٽيبل             | No source. Native check.                                                |
| lid                                    | ڍڪڻ                     | No source. Native check.                                                |
| slurry                                 | سلري                    | **show English**. No source. Show English. Native check.                |
| slake                                  | ڀيجڻ                    | No source. Native check.                                                |
| sieve (UK also: lawn)                  | ڇاڻڻي                   | No source. Native check.                                                |
| mesh                                   | ميش                     | No source. Native check.                                                |
| specific gravity (SG)                  | مخصوص ڪشش (SG)          | **show English**. Relative density, not kg/m³. No source. Native check. |
| pint weight                            | پائنٽ وزن               | No source. Native check.                                                |
| degrees Baumé (°Bé), hydrometer        | بوميء درجا؛ هائيڊروميٽر | No source. Native check.                                                |
| density (glaze density)                | گھنائي                  | No source. Native check.                                                |
| thixotropy (thixotropic, gelled)       | ٿڪسوٽروپي               | **show English**. No source. Native check.                              |
| flocculant (flocculate)                | فلاڪيولنٽ               | **show English**. No source. Native check.                              |
| deflocculant                           | ڊي فلاڪيولنٽ            | **show English**. No source. Native check.                              |
| Epsom salts                            | ايپسم لوڻ               | No source. Native check.                                                |
| CMC gum (gum, binder, brushing medium) | سي ايم سي گوند          | No source. Native check.                                                |
| suspension, settle, hard-panning       | معلق؛ ٽھڻ؛ سخت تھ       | No source. Native check.                                                |
| dipping, pouring, brushing, spraying   | ڊبڻ؛ ڊالڻ؛ برش؛ اسپري   | No source. Native check.                                                |
| coat (coating)                         | تھ                      | No source. Native check.                                                |
| wax resist                             | موم جي مزاحمت           | **show English**. No source. Native check.                              |
| test tile                              | ٽيسٽ ٽائل               | **show English**. No source. Native check.                              |
| felt pen                               | فيلٽ پين                | No source. Native check.                                                |
| line blend                             | لائن بليند              | **show English**. No source. Native check.                              |
| triaxial blend                         | ٽرائيڪسيل بليند         | No source. Native check.                                                |
| lot number                             | لاٽ نمبر                | No source. Native check.                                                |
| technical data sheet (TDS)             | ٽيڪنيڪل ڊيٽا شيٽ        | No source. Native check.                                                |

### 2.7 Health and safety

| English                                                | Sindhi                                        | Notes                                                                           |
| ------------------------------------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------- |
| dust                                                   | ڌوڙ                                           | No Sindh source. Native check.                                                  |
| respirable crystalline silica (RCS)                    | ساهه ۾ وڃڻ وارو ڪرسٽلائن سليڪا                | **show English**. No source. Native check.                                      |
| crystalline silica, amorphous silica, cristobalite     | ڪرسٽلائن سليڪا؛ اڻ ڪرسٽلائن سليڪا؛ ڪرسٽوبلائٽ | No source. Native check.                                                        |
| tridymite                                              | ٽرائڊائمائٽ                                   | No source. Native check.                                                        |
| silicosis, COPD                                        | سليڪوسس؛ COPD                                 | No source. Native check.                                                        |
| exposure limit, action level                           | اثر هيٺ اچڻ جي حد؛ عملي قدم جي سطح            | Sindh OSH Act 2017: no silica limit found. No source. Native check.             |
| respirator                                             | تنفس جو ماسڪ                                  | Not وينٽيليٽر (ventilator). No source. Native check.                            |
| N95, P100, FFP2, FFP3, P2, P3                          | N95، P100، FFP2، FFP3، P2، P3                 | Kept in English. Never translated.                                              |
| half mask, powered respirator (PAPR)                   | اڌ ماسڪ؛ پاورڊ (پکي سان هلندڙ) تنفس ماسڪ      | No source. Native check.                                                        |
| fit test                                               | فٽ ٽيسٽ                                       | No source. Native check.                                                        |
| HEPA vacuum (dust Class M)                             | HEPA ويڪيوم                                   | No source. Native check.                                                        |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | گيلي صفائي؛ سُڪي جهاڙو                         | No source. Native check.                                                        |
| local exhaust ventilation (LEV)                        | مقامي هوا نڪاس (LEV)                          | **show English**. No source. Native check.                                      |
| make-up air                                            | تازي هوا                                      | No source. Native check.                                                        |
| spray booth (water-backed booth), overspray            | اسپري بوٿ؛ اوور اسپري                         | No source. Native check.                                                        |
| fumes (kiln fumes)                                     | دونھون؛ بخارات                                | No source. Native check.                                                        |
| carbon monoxide (CO), CO alarm                         | ڪاربن مونو آڪسائيڊ؛ CO الارم                  | No source. Native check.                                                        |
| metal fume fever, manganism                            | ڌاتو جي بخارات جو بخار؛ منگنيزم               | No source. Native check.                                                        |
| safety data sheet (SDS; older: MSDS)                   | حفاظتي ڊيٽا شيٽ (SDS)                         | No source. Native check.                                                        |
| GHS, pictogram, signal word, hazard statement          | GHS؛ تصويري نشان؛ اشاري لفظ؛ خطري جو بيان     | No source. Native check.                                                        |
| danger                                                 | خطرو                                          | No source. Native check.                                                        |
| warning, as a signal word                              | خبرداري                                       | No source. Native check.                                                        |
| Not classified                                         | درجه بندي نه ٿيل                              | No source. Native check.                                                        |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC گروپ 1، 2A، 2B، 3                        | Group numbers kept. No source. Native check.                                    |
| toxic, harmful                                         | زهريلو؛ نقصانڪار                              | No source. Native check.                                                        |
| caustic                                                | ڪاسٽڪ                                         | No source. Native check.                                                        |
| soluble, insoluble, slightly soluble                   | حل ٿيندڙ؛ اڻ حل؛ ٿورو حل ٿيندڙ                | No source. Native check.                                                        |
| swallow (ingestion), breathe in (inhalation)           | نگلڻ؛ ساهه ۾ کڻڻ                              | No source. Native check.                                                        |
| acute, chronic                                         | تيز؛ دائمي                                    | No source. Native check.                                                        |
| poison centre (poison line, poison control)            | زهر جو مرڪز                                   | No Pakistan poison line found (lib/regions/safety.js). No source. Native check. |
| blood lead test, blood lead reference value            | رت ۾ سيسي جو ٽيسٽ؛ حوالي جي قيمت              | No source. Native check.                                                        |
| lead-free (leadless)                                   | سيسي کان پاڪ                                  | No source. Native check.                                                        |
| food safe (food-safe)                                  | کاڌي لاءِ محفوظ                                | **show English**. No food-contact rule confirmed for PK. Native check.          |
| leach test (laboratory leach test, metal release test) | ليچ ٽيسٽ                                      | Metals released, not only lead and cadmium. No source. Native check.            |
| liner glaze                                            | لائنر گلیز                                    | **show English**. No source. Native check.                                      |
| contact dermatitis, barrier cream                      | جلد جي سوزش؛ حفاظتي ڪريم                      | No source. Native check.                                                        |
| infrared (IR), IR-rated welding glasses, shade 3       | انفراريڊ؛ IR عينڪ؛ شيڊ 3                      | No source. Native check.                                                        |
| cataract                                               | موتيا                                         | No source. Native check.                                                        |
| combustible, clearance, dedicated circuit              | ٻرندڙ؛ فاصلو؛ الڳ سرڪٽ                        | No source. Native check.                                                        |

### 2.8 The app's own words

| English                                                                                | Sindhi                                                                        | Notes                                        |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------- |
| recipe (Recipes)                                                                       | نسخو                                                                          | App's main record. Native check.             |
| studio notebook (notebook)                                                             | اسٽوڊيو نوٽ بڪ                                                                | Native check.                                |
| material (Materials)                                                                   | مواد                                                                          | Native check.                                |
| My materials                                                                           | منهنجو مواد                                                                   | Native check.                                |
| Standard (standard materials)                                                          | معياري مواد                                                                   | Native check.                                |
| library                                                                                | مواد جي فهرست                                                                 | Not a book library (ڪتب خانو). Native check. |
| additive (Additives)                                                                   | اضافي مواد                                                                    | Native check.                                |
| amount (Amount)                                                                        | مقدار                                                                         | Native check.                                |
| Share                                                                                  | حصو                                                                           | Native check.                                |
| To percent, To parts, Scale to a batch, Scale                                          | سيڪڙو ڪريو؛ حصا ڪريو؛ بيچ جي مطابق ترازو ڪريو؛ ترازو                          | Native check.                                |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | بيچ جو سائيز؛ بيچ جي فهرست؛ تولڻ؛ تولجي ويو؛ ڪل جمع؛ سڀ گڏ                    | Native check.                                |
| Unity formula (Unity)                                                                  | يونٽي فارمولا                                                                 | Native check.                                |
| Wildcards                                                                              | وائلڊ ڪارڊ                                                                    | Native check.                                |
| Compare                                                                                | مقابلو ڪريو                                                                   | Native check.                                |
| Save, Save and add next recipe, Save as a copy, Print                                  | محفوظ ڪريو؛ محفوظ ڪري ايندڙ نسخو شامل ڪريو؛ نقل طور محفوظ ڪريو؛ ڇاپو          | Native check.                                |
| swap (Try modern materials and compare, Undo the swap)                                 | بدلائڻ                                                                        | Native check.                                |
| like for like, gram for gram, one for one, pound for pound                             | ساڳئي مقدار سان بدلائڻ                                                        | Native check.                                |
| Suggest amounts and compare                                                            | مقدار تجويز ڪريو ۽ مقابلو ڪريو                                                | Native check.                                |
| Replace lead (Replace lead and compare)                                                | سيسو بدلايو                                                                   | Native check.                                |
| Match with what I have (Match and compare)                                             | منهنجي مواد سان ميچ ڪريو                                                      | Native check.                                |
| materials on hand (the shelf)                                                          | هٿ ۾ موجود مواد                                                               | Native check.                                |
| Materials to try, Must use                                                             | آزمائش لاءِ مواد؛ لازمي استعمال                                                | Native check.                                |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | ڇڏي ڏيو؛ وڌيڪ جي اجازت؛ شامل ڪريو؛ بدران استعمال ڪريو؛ وري حساب ڪريو؛ ڇا ڏسڻو | Native check.                                |
| Discontinued, Hard to get, Historical                                                  | بند ٿيل؛ مشڪل سان ملي؛ تاريخي                                                 | Native check.                                |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | بدران استعمال؛ ملندڙ؛ بدلائي ٿو؛ ٻيو نالو؛ ٺاهيندڙ؛ خطرا                      | Native check.                                |
| Kind (All kinds)                                                                       | قسم (سڀ قسم)                                                                  | Native check.                                |
| Firing logs (firing record)                                                            | پچاءُ جو رڪارڊ                                                                 | Native check.                                |
| field, row                                                                             | خانو؛ قطار                                                                    | Native check.                                |
| trial (Your trial, Try it now, Discard trial)                                          | آزمائش                                                                        | Native check.                                |

### 2.9 Settings, regions and the account

| English                                                                             | Sindhi                              | Notes                    |
| ----------------------------------------------------------------------------------- | ----------------------------------- | ------------------------ |
| Sold in, Where you work                                                             | وڪرو ٿئي ٿو؛ توهان ڪٿي ڪم ڪندا آهيو | Native check.            |
| Typing amounts                                                                      | مقدار لکڻ                           | Native check.            |
| Firing (To Orton cones, By temperature, as a kiln controller's program)             | پچاءُ                                | Native check.            |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                        | گلیز گھنائي                         | Native check.            |
| Light or dark, Colors                                                               | روشن يا اونڌو؛ رنگ                  | Native check.            |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                  | بيچ جا وزن؛ ڇاپيل بيچ ۾ گرام        | Native check.            |
| Lead (Off, On, Turn lead on, Keep it off)                                           | سيسو                                | Native check.            |
| English terms (Show the English after key terms)                                    | انگريزي اصطلاح                      | Native check.            |
| Translation notice (About this translation, Suggest a correction, Read the English) | ترجمي جو نوٽيس                      | Native check.            |
| Trash                                                                               | ڪچرو                                | Native check.            |
| Remove (Yes, remove), Delete my account                                             | هٽايو؛ منهنجو اڪائونٽ ختم ڪريو      | Native check.            |
| access token                                                                        | رسائي ٽوڪن                          | No source. Native check. |
| passkey                                                                             | پاس ڪي                              | No source. Native check. |
| two-step sign-in                                                                    | ٻه-قدمي سائن ان                     | No source. Native check. |
| recovery code                                                                       | بحالي ڪوڊ                           | No source. Native check. |
| account                                                                             | اڪائونٽ                             | No source. Native check. |

## 3. Never translated

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂,
  ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO;
  "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend
  positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³,
  µg/dL, µg/mL, µm. Inches and feet take the Sindhi words (see the style sheet).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738,
  ASTM D-4236, EN 1388, ISO 6486, AS 4371, the numbers of Directives 84/500 and (EU) 2017/2398, CPG Sec. 545.450,
  29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" as an abbreviation, beside the Sindhi name; Seger, Orton (Orton Ceramic Foundation),
  Staffordshire, Bullers, Holdcroft, tenmoku.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson
  (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6");
  Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others),
  Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona
  F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas,
  TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip,
  Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH,
  IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays,
  Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics and the other suppliers named; the poison services
  in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}` and the rest, and `<b>`, `<settings>` and other tags.

## Words that look alike across languages but are traps

- **stoneware**: not a Sindhi "پتھر" (stone) word; stoneware stays "اسٽون ويئر" (Native check).
- **glaze**: a glaze is "گلیز", not a wall tile or a varnish.
- **biscuit**: the first firing is "بسڪٽ" (bisque) in the pottery sense, not a sweet biscuit.
- **soda**: potters' "soda" is the oxide Na₂O ("سوڊا"), which is sodium carbonate in a shop's bag.
- **potash**: potters' "potash" is the oxide K₂O ("پوٽاش").
- **silica**: the oxide SiO₂ ("سليڪا"), not the element silicon and not silicone rubber.
- **respirator**: "تنفس جو ماسڪ" is a mask, not a ventilator ("وينٽيليٽر").
- **china clay**: "china" is porcelain ("چيني"), not the country.

## Clay labels (2026-12)

| English                                    | Sindhi                                                        | Note                                                                                                                            |
| ------------------------------------------ | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage, absorption                      | سڪڙجڻ؛ جذب (پاڻي جذب ڪرڻ)                                     | As the clay file's `sheet.*` and the clay guide; a clay's summary line "سڪڙجڻ {value}%", "جذب {value}%".                        |
| fired at cone (data sheet)                 | شنڪي تي پچايل                                                 | Data-sheet heading over the cone number the figures were fired at; as `recipeFit.coneLabel` (شنڪي تي). No source. Native check. |
| water of plasticity                        | لچڪ جو پاڻي                                                   | As `materialSheet.waterOfPlasticity`.                                                                                           |
| finer than (1 µm, 2 µm)                    | … کان باريڪ                                                   | Data-sheet heading: "1 µm کان باريڪ". No source. Native check.                                                                  |
| particle size                              | ذرڙن جو سائيز                                                 | As the root file's `meta.materialsCompare`.                                                                                     |
| dry strength                               | خشڪ مضبوطي                                                    | As the records.                                                                                                                 |
| solids (density of the solids)             | ٺوس ذرڙا (ٺوس ذرڙن جي گھنائي)                                 | ٺوس ذرڙا as `vitrification.solidsSg`; گھنائي as the glossary (2.6), the records and the guides too.                             |
| terra cotta, red and white earthenware     | ٽيراڪوٽا؛ ڳاڙها / اڇا مٽيءَ جا برتن                            | Body classes, as the clay guide's table.                                                                                        |
| flameware                                  | باھ سهندڙ برتن                                                | Body class, as the records. No source. Native check.                                                                            |
| sculpture                                  | مجسمه سازي                                                    | Body class ("مجسمه سازي يا راڪو") and forming method, as the records. Native check.                                             |
| paper clay                                 | پيپر ڪلي                                                      | Body class, like بال ڪلي (2.2). No source. Native check.                                                                        |
| throwing                                   | چڪ تي ٺاهڻ                                                    | Forming method, as the clay file (`workspace.sizingHeading`) and the clay guide.                                                |
| handbuilding                               | هٿ سان ٺاهڻ                                                   | Forming method. No source. Native check.                                                                                        |
| slip casting, casting slip                 | سلپ ڪاسٽنگ؛ ڪاسٽنگ سلپ                                        | As the clay file (`vitrification.slipHeading`), the chemistry file and the records.                                             |
| pressing (press moulding)                  | دٻائي ٺاهڻ                                                    | Forming method. No source. Native check.                                                                                        |
| jiggering, jollying                        | جگرنگ؛ جولينگ                                                 | Forming method. No source. Native check.                                                                                        |
| extruding                                  | ايڪسٽروڊ ڪرڻ                                                  | Forming method, as the records ("ايڪسٽروڊ ڪري") and the clay guide ("ايڪسٽروڊ ٿيل"). Native check.                              |
| terra sigillata                            | ٽيرا سگلاٽا                                                   | Kind of clay record. No source. Native check.                                                                                   |
| fire clay                                  | فائر ڪلي                                                      | Like بال ڪلي (2.2), in the records too. No source. Native check.                                                                |
| stoneware clay, earthenware clay, red clay | اسٽون ويئر مٽي؛ مٽيءَ جي برتنن واري مٽي؛ ڳاڙهي مٽي             | اسٽون ويئر مٽي as the records, ڳاڙهي مٽي as the recipe file; earthenware as the glossary (2.3). Native check.                   |
| plasticizer                                | پلاسٽيسائزر                                                   | As the chemistry file and the records. No source. Native check.                                                                 |
| molochite                                  | Molochite                                                     | Imerys' trade name, in Latin letters: "گروگ يا Molochite".                                                                      |
| kyanite, pyrophyllite                      | ڪايانائٽ؛ پائروفائلائيٽ                                       | As the records.                                                                                                                 |
| boiling water, ice water (fit tests)       | اُبلندڙ پاڻي؛ برف وارو پاڻي                                    | As the clay guide: "اُبلندڙ پاڻيءَ کان برف واري پاڻيءَ ۾ (BWIW)". IWCT, BWIW and GBBT kept.                                        |
| pressure cooker, autoclave                 | پريشر ڪڪر؛ آٽوڪليو                                            | Fit test; آٽوڪليو as the clay guide. ڪڪر here is the cooker, not a cloud.                                                       |
| glaze-body bend test (GBBT)                | گلیز ۽ مٽيءَ جي مرڪب جو موڙ ٽيسٽ (GBBT)                        | Fit test; موڙ as `vitrification.bowMm`. No source. Native check.                                                                |
| fit result: passed, crazed, shivered       | پاس ٿيل؛ باريڪ درار پيل؛ پرت لٿل                              | One participle form for the three results, as the clay file's `recipeFit.benchmark.*`.                                          |
| Other (a class, a group of clays)          | ٻيو (a material class)؛ ٻيون (the directory's group of مٽيون) | Agrees with the noun it stands for.                                                                                             |
