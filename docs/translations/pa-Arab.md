# پنجابی (شاہ مکھی): style sheet and glossary

For translating Glazecalc into Punjabi in Shahmukhi (`pa-Arab`), written right to left, for potters in Pakistan (region
`PK`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every
Shahmukhi message and guide follows this page: one Punjabi word for one thing. The Gurmukhi page, [pa.md](pa.md), is for
Punjabi in India and does not apply here; the Urdu page, [ur.md](ur.md), is the model for Pakistan, and where Punjabi
(Shahmukhi) and Urdu give different words, this page gives the Punjabi one.

The research was thin, and this page says so row by row. Pakistan's shops print English names, and
`lib/regions/suppliers.js` lists no shop for `PK` (`PK: { shops: [] }`), so almost no glaze, kiln or cone word has a
Punjabi source. Most rows therefore show the English, or a best term marked **No source**. Rows marked **Native check**
need a Punjabi-speaking potter in Pakistan before release.

Main sources, cited below by short name (read 2026-11-28 unless said):

- **TDAP brochure**: Trade Development Authority of Pakistan, Pottery Brochure,
  [tdap.gov.pk](https://tdap.gov.pk/wp-content/uploads/2025/01/Pottery-Brochure.pdf), read through a search summary, in
  English. Pottery centres Multan, Gujranwala and Lahore; clay is local; glazing comes after firing for finish and
  durability. It names no glaze, frit or kiln supplier.
- **Tribune 2021**: "Clay pottery art's slow demise", Express Tribune,
  [tribune.com.pk](https://tribune.com.pk/story/2321152/entertainment), read through a search summary, in English. Rural
  potters in Punjab still hand-make clay pots; clay is kneaded, shaped and fired in a kiln.
- **Tribune, Kumhar Road**: "Dying art: Potters' wheels come to a halt",
  [tribune.com.pk](https://tribune.com.pk/story/799892/dying-art-potters-wheels-come-to-a-halt?amp=1), read through a
  search summary. Shops on Kumhar Road, Rawalpindi, have fallen to four. Used for the craft's vocabulary only.
- **Punjab OSH Act 2019**: The Punjab Occupational Safety and Health Act 2019,
  [PDF on lgpunjab.org.pk](https://mckamalia.lgpunjab.org.pk/wp-content/uploads/The-Punjab-Occupational-Safety-Health-Act-2019.pdf).
  Located through search; **not read**. The search summary found no silica limit in it.
- **Urdu page**: [ur.md](ur.md), the 21 October 2026 Urdu research (Platts, Urdu Wikipedia, Dunya 2019, Express 2018,
  Microsoft and Mozilla Urdu style guides, CLDR). Quoted from the page, not re-read here.
- **Repo data**: `lib/regions/safety.js` (PK: emergency 1122; police 15 in Punjab; no poison line), `lib/regions/workplace.js`
  (PK: empty, no silica limit), `lib/regions/suppliers.js` (PK: no shop), read 2026-11-28.
- **CLDR and Intl** (checked here with the Node on this machine, v22.23.3, not the Node 24 the project uses): plural
  categories for `pa-Arab` and `pa-Arab-PK` are `one` and `other`. `one` covers 0 and 1; 1.5 and 0.5 are `other`.

Not reached: a Shahmukhi Wikipedia ceramics article (none found); any Punjab Textbook Board or Punjabi Adabi Board
chemistry or term list in Shahmukhi (search found only Gurmukhi and Urdu glossaries); any Pakistani glaze, frit or kiln
shop (none listed or found); the Pakistan Standards (PSQCA) texts; the Gazette; the Microsoft and Google Punjabi
(Shahmukhi) interface guides (no Shahmukhi page found). The Punjab OSH Act was located but not read. The extended search
mode was not used.

## 1. Style sheet

### Register

Formal, met by leaving the reader unnamed, as the Urdu page does for Pakistani software. No source found for Punjabi
(Shahmukhi) software's own register, so this follows the Urdu page and the Google Urdu practice it cites. Native check.

- **Commands** (buttons, menu items, links that do something): the formal imperative with **کریں**: "محفوظ کریں" (save),
  "پرنٹ کریں" (print), "موازنہ کریں" (compare). Not the familiar "کرو", not the bare verb stem.
- **Instructions** in guides: the formal imperative or the plain statement, no pronoun: "گلیز نوں چھان لوو۔" Avoid the familiar
  "تسی" and "تواڈا"; say "اپنا" only where the sense needs it.
- **Statements about the reader** ("if you fire to cone 6"): no second person. Use the passive or the zero person, or
  name the thing: "جدوں مخروط 6 تک پکایا جاندا اے…", "اپنی مٹی" (your clay) only where the sense needs it.
- **Questions and confirmations**: "ریسیپی ہٹائیے؟" is a question to the reader; prefer "ریسیپی ہٹائی جائے؟" (passive).
- **Errors and warnings**: passive or a noun phrase: "ریسیپی نہیں ملی۔", "محفوظ کرنا ناکام ہو گیا۔" Warnings to act take
  the imperative: "کدی نہ کرو…" is familiar; use "کدی نہ کریں…" for the reader.
- "please": leave it out. "we": "ساڈا مشورہ اے…" is fine for the app's own advice. Native check.

### Buttons, menus, headings, labels and tabs

Buttons and menu items take the formal imperative (above). Headings and labels are nouns: "ریسیپی" (recipe), "مٹیریل"
(material), "بھٹی" (kiln). Tab labels take the noun with its count in brackets, as English gives it: "معیاری ({count})".

### Capitalisation

Shahmukhi has no capitals. Latin words keep their capitals as the English has them ("Orton", "UMF", "SG", "RCS", "HEPA",
"SDS", "GHS", "CO"). Headings take no capital beyond the first word, and the same for titles; the guides' titles are
set as sentences.

### Punctuation

- **Sentence end**: the Urdu full stop **۔** (U+06D4), never the Latin "." at the end of a sentence (as the Urdu page and
  Microsoft's Urdu guide).
- **Comma**: the Arabic comma **،** (U+060C). Semicolon **؛** (U+061B). Question mark **؟** (U+061F).
- **Colon**: the Latin colon ":" before a list, as the Urdu page does for labels. Native check.
- **Quotation marks**: the English double quotes “ ” in running text, as the Urdu page gives. Keep them where the English
  has them, including the quotes around "boron blue". Native check.
- **Dashes**: no em dash (MS: "Em dash is not applicable for Urdu"). Ranges use "سے" ("1 سے 5"), or a Latin en dash
  between figures when a figure stands alone, as "06–04". Native check.
- **Space rules**: one normal space between a word and a figure, and a non-breaking space (U+00A0) between a figure and
  its unit ("1.5 g"). No space before "%": "5%".
- **Apostrophes**: the typographic ’ in Latin words ("Shop’s"); in Shahmukhi text there is no apostrophe.
- **Brackets**: round, as the English has them. Keep "{name}" and tags exactly as they are.

### Numbers and units

- **Digits**: write 0 to 9, not Arabic-Indic digits, in the translation. The app writes each region's digits itself when it
  formats a number. Intl gives `pa-Arab` Arabic-Indic digits by default (٠ to ٩) and gives `pa-Arab-PK` the same (checked
  above): the choice of digits is made at go-live, not in this page. Note it there.
- **Decimal separator**: the point "." (as the English and the Urdu page's Pakistani figures). "1.5" stays "1.5". Native check.
- **Thousands separator**: the comma ",", as CLDR's `pa-Arab-PK` gives it: "1,000", "1,234,567.5". Native check.
- **Percent**: "5%", no space. **Units**: the symbol stays as the English has it, with a non-breaking space before it:
  "100 g", "1.5 °C".
- **Dates**: day, month name, year: "14 اکتوبر، 2026" (the Urdu page's form). Native check.
- **24-hour clock**: "20:30", as the English. "8pm" becomes "20:00" and "8 to 5" becomes "8 سے 5". Native check.
- **Inches and feet**: "انچ" (inch) and "فٹ" (foot), the same in every file, with the metric figure in brackets as the English
  gives it. Native check.

### Plural forms

CLDR gives `pa-Arab` two cardinal categories, and Intl reports them as:

- **one**: 0 and 1. Example: "0 مٹیریل", "1 مٹیریل".
- **other**: every other number, including 1.5 and 0.5. Example: "2 مٹیریل", "5 مٹیریل", "1.5 مٹیریل".

Write both forms in every message. The noun after a number stays in its base form in both forms: no case ending is
needed after a figure in Punjabi (Shahmukhi), so "2 مٹیریل" and "5 مٹیریل" read the same. Native check. A count
message with `=0 {…}` keeps the English's `=0` branch and its `#` as the English has them.

### Cones

- **Cone numbers** are never translated and keep their leading zeros: 06, 04, 6, 10. Never change the digits or the
  zero.
- **Cooler and hotter**: a cone is "**اک نمبر گرم**" (one number hotter) or "**اک نمبر ٹھنڈا**" (one number cooler), never
  "اوپر" or "ہیٹھاں" for the number itself. Cone 05 is cooler than cone 04: "مخروط 05، مخروط 04 توں اک نمبر ٹھنڈا اے"
  (no source; Native check).
- **Cone** is "مخروط" (the Urdu page's decision for Urdu; the same word in Punjabi, no source found). At its first use in a
  text: "مخروط (Orton cone)", the English in Latin letters, as the Urdu page does. The name "Orton" is kept.
- **Firing to cones and temperatures**: "بھٹی نوں مخروط 6 تک پکانا" and "بھٹی نوں درجہ حرارت تک پکانا". Temperatures
  and cones are the two modes; no SK equivalent is given, because the English gives none.

### The unity formula

"یونٹی فارمولا" for the unity molecular formula, with "UMF" beside it at its first use. The app shortens it to "unity
formula" and "Unity:"; keep the same short forms. Oxide formulas (SiO₂, Al₂O₃, K₂O, Na₂O) are never translated.
Native check for "یونٹی".

### Gender-neutral wording

Punjabi (Shahmukhi) nouns have gender (گلیز masculine, بھٹی feminine), and adjectives agree with them. Where the English
is neutral ("you" in a sentence about the reader), use the passive or name the thing so the adjective agreement has a clear
noun. Where a pronoun would be gendered, avoid it. Native check.

### The reader in the guides

The guides say "you" as the impersonal zero person or the passive, as in the Register section. Safety sentences keep
their force exactly: "should" is not "must"; "must be tested" means the test must be done ("ضروری اے کہ ٹیسٹ کیتا جائے");
"some" is "کجھ" and is not "تھوڑا". Every "never" ("کدی نہ"), "unless" ("جدوں تک نہ") and "at least" ("گھٹ توں گھٹ")
stays. "At most" is "زیادہ توں زیادہ" and "less than" is "توں گھٹ"; no figure is added or converted.

### The app's feature names

Feature names, page titles and button names are in the glossary's section 2.8; they are the same word in every message and
every guide. Page titles use the same word as the link that opens them.

**The guides**: the app's five guides are the **رہنما** (guide) in every link, page title and list. A kiln's own manual is
**ہدایت نامہ** (manual): "بھٹی دا ہدایت نامہ". The two words are never swapped: a potter who reads "رہنما" knows it is
Glazecalc's guide, and "ہدایت نامہ" means the kiln maker's book. Native check.

### EU law

No Punjabi (Shahmukhi) text of EU law was found. Describe Directive 84/500/EEC and CLP plainly in Punjabi, keep the
number "84/500/EEC" and the name "CLP", and do not quote a translation. Food-contact rules for Pakistan are not confirmed
(lib/regions/food.js), so the English says so and the Punjabi says so too.

### Pitfalls

- **Glaze, enamel, varnish**: "گلیز" is a ceramic glaze. "روغن" (paint, varnish, lacquer, Platts and the Urdu page)
  and "لاک" (lacquer) are not glazes. "لعاب" in Urdu is saliva and is never used here. Show English for "glaze" at its first
  use in a section.
- **Frit and flux**: "فرٹ" is glass made in a factory; "فلکس" is the melting oxide. Never give one for the other.
- **Kiln and oven**: "بھٹی" is the kiln; "تنور" (a bread oven) and "اون" (oven) are never used for a kiln.
- **Bisque and raw**: "بسکٹ" is the first firing; "کچا" is unfired ware. "بسکٹ" is never a sweet biscuit.
- **Earthenware and stoneware**: "سفال" (earthenware, Platts "esp. such as is glazed") and "سٹون ویئر" (stoneware).
  Porcelain is "چینی مٹی", as Urdu Wikipedia gives it.
- **Whiting and lime**: "وائٹنگ" is calcium carbonate; "چونا" is lime (the frit notes say "lime"). Not the fruit.
- **The material and the oxide**: "مٹیریل" is the powder on the bag; "آکسائیڈ" is the oxide it supplies. "Calcium" is the
  oxide; "whiting" is the material.
- **Respirator and ventilator**: "ریسپیریٹر" is a mask that seals to the face; "وینٹیلیٹر" is the hospital machine and is never
  used for the mask. Native check.
- **Recipe**: "ریسیپی" for a glaze recipe; "نسخہ" (a prescription, or a manuscript) and "ترکیب" (a method, or a chemical
  composition) are kept out.
- **Specific gravity**: "کثافت اضافی" (relative density; water is 1, as Urdu Wikipedia gives it), never "کثافت" alone,
  which means density. No ceramics source. Native check.
- **Glaze firing and bisque firing**: both are "پکائی"; the first is "بسکٹ دی پکائی", the second "گلیز دی پکائی".
- **Guide and manual**: see above; two different words.

## 2. Glossary

Punjabi (Shahmukhi) nouns are given with their gender (m., f.) where it matters. "show English" marks the terms whose
English a reader can ask to see after them (`<en>…</en>`, `{{en: …}}`). Rows with no Punjabi source say **No source**;
rows for a native potter say **Native check**.

### 2.1 Glaze and its chemistry

| English                                      | Punjabi (Shahmukhi)                     | Notes                                                                                                                                                                            |
| -------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| glaze                                        | گلیز (m.)                               | **show English**. Loanword, as the Urdu page and Hindi take it. TDAP describes glaze as a coloured coat after firing, in English. **Native check** (gender). Not روغن, not لعاب. |
| glass former                                 | شیشہ بنانے والا                         | **show English**. No source. Native check.                                                                                                                                       |
| flux                                         | فلکس                                    | **show English**. No source. Not soldering flux. Native check.                                                                                                                   |
| stabilizer                                   | استحکام دینے والا                       | **show English**. No source. Native check.                                                                                                                                       |
| oxide                                        | آکسائیڈ                                 | Urdu chemistry glossary (Urdu Wikipedia, via ur.md). Formulas are never translated.                                                                                              |
| R₂O and RO                                   | R₂O اور RO                              | Symbols kept. "R" stands for any metal of the family.                                                                                                                            |
| alkali, alkaline                             | الکلی، الکلائن                          | No source for ceramics. Not the pH sense. Native check.                                                                                                                          |
| alkaline earths                              | الکلائن ارتھس                           | No source. Native check.                                                                                                                                                         |
| unity molecular formula (UMF)                | یونٹی مالیکیولر فارمولا (UMF)           | **show English**. No source. Native check.                                                                                                                                       |
| Seger formula                                | Seger فارمولا                           | No source. Native check.                                                                                                                                                         |
| unity                                        | یونٹی                                   | No source. Not agreement or togetherness. Native check.                                                                                                                          |
| limit formula (target formula)               | حد دا فارمولا (ہدف دا فارمولا)          | **show English**. No source. "Limit" is not a legal limit. Native check.                                                                                                         |
| silica to alumina ratio                      | سلیکا تے ایلومینا دا تناسب              | **show English**. No source. Native check.                                                                                                                                       |
| flux balance                                 | فلکس دا توازن                           | No source. Native check.                                                                                                                                                         |
| oxide analysis (analysis, chemical analysis) | آکسائیڈ دا تجزیہ                        | No source.                                                                                                                                                                       |
| formula (raw formula, fired)                 | فارمولا (خام فارمولا، پکا ہویا فارمولا) | Urdu chemistry glossary: کیمیائی صیغہ for chemical formula. No source for the raw and fired forms. Native check.                                                                 |
| loss on ignition (LOI)                       | جلن توں نقصان (LOI)                     | **show English**. No source. "LOI" kept. Native check.                                                                                                                           |
| mole                                         | مول                                     | Urdu chemistry glossary (ur.md). Not the animal.                                                                                                                                 |
| molecular weight                             | مالیکیولر وزن                           | No source.                                                                                                                                                                       |
| equivalent weight, fired weight              | مساوی وزن، پکا ہویا وزن                 | No source. Native check.                                                                                                                                                         |
| melt (noun)                                  | پگھلا ہویا گلیز                         | No source. Native check.                                                                                                                                                         |
| thermal expansion (expansion)                | تھرمل پھیلاؤ                            | **show English**. Urdu Wikipedia: حرارتی پھیلاؤ. Punjabi form "تھرمل پھیلاؤ" is a best term. Native check.                                                                       |
| stiff, fluid, runny (viscosity)              | گاڑھا، پتلا، بہنے والا (لیزوسٹی)        | No source. Native check.                                                                                                                                                         |
| raw, fired                                   | کچا، پکایا ہویا                         | No source. Not "uncooked" in the sense of a cooking word; "کچا" is unfired ware.                                                                                                 |
| gloss, satin, matte                          | چمکدار، ہلکی چمک، مٹ                    | No source. Native check.                                                                                                                                                         |
| opaque, transparent, translucent, clear      | اپاک، شفاف، نیم شفاف، صاف (کلیئر)       | No source. "clear" is a glaze type, not "obvious". Native check.                                                                                                                 |
| stable, durable                              | مستحکم، پائیدار                         | No source. Not "steady" or "fixed".                                                                                                                                              |
| crystals, crystalline                        | کرسٹل، کرسٹلائن                         | No source. "Crystalline silica" (section 7) is the same word for another topic.                                                                                                  |
| boron blue                                   | بورون نیلا                              | In quotes in the UI: keep the quotes (“بورون نیلا”). No source. Native check.                                                                                                    |
| celadon                                      | سیلاڈون                                 | Also a palette name. No source. Native check.                                                                                                                                    |
| tenmoku (temmoku)                            | ٹینموکو                                 | A Japanese loanword; both spellings occur. Palette "Tenmoku rust". No source.                                                                                                    |

### 2.2 Materials and oxides

| English                                           | Punjabi (Shahmukhi)                              | Notes                                                                                                                                           |
| ------------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| silica (SiO₂)                                     | سلیکا                                            | **show English**. Urdu Wikipedia: سلیکان ڈائی آکسائڈ (the oxide's article); "سلیکا" is the short form. Not silicon, not silicone. Native check. |
| alumina (Al₂O₃)                                   | ایلومینا                                         | No source. Formal oxide list: "Aluminum oxide". Native check.                                                                                   |
| boron (B₂O₃)                                      | بورون                                            | No source. Category "Boron sources". Native check.                                                                                              |
| potash (K₂O)                                      | پوٹاش                                            | **show English**. No source. In the safety guide "potash" is the material potassium carbonate; check which.                                     |
| soda (Na₂O)                                       | سوڈا                                             | **show English**. Not soda ash. No source. Native check.                                                                                        |
| lithium (Li₂O)                                    | لیتھیم                                           | No source. Records also write "lithia".                                                                                                         |
| calcium, lime (CaO)                               | کیلشیم، چونا                                     | "چونا" (lime) for the frit notes; "کیلشیم" for the UI. No source. Native check.                                                                 |
| magnesium, magnesia (MgO)                         | میگنیشیم، میگنیشیا                               | The app writes all three forms. No source.                                                                                                      |
| barium (BaO), barium carbonate                    | بیریئم، بیریئم کاربونیٹ                          | No source. Its raw source is toxic.                                                                                                             |
| strontium (SrO)                                   | سٹرانشیم                                         | No source.                                                                                                                                      |
| zinc (ZnO), zinc oxide                            | زنک، زنک آکسائیڈ                                 | Urdu Wikipedia: زنک آکسائیڈ. No source for the potters' word.                                                                                   |
| lead (PbO)                                        | سیسہ                                             | Urdu Wikipedia: سیسہ. The metal, never the verb or a lead (cable). Also the setting "Lead". Native check.                                       |
| iron (red iron oxide, black iron oxide)           | لوہا (سرخ لوہے دا آکسائیڈ، کالا لوہے دا آکسائیڈ) | "لوہا" (Punjabi for iron). No source for the oxide names. Native check.                                                                         |
| titanium, titania (TiO₂)                          | ٹائٹینیم، ٹائٹانیا                               | No source.                                                                                                                                      |
| tin                                               | ٹن                                               | No source. Native check.                                                                                                                        |
| sulfur                                            | گندھک                                            | No source. Native check.                                                                                                                        |
| cadmium                                           | کیڈمیم                                           | No source. Native check.                                                                                                                        |
| raw materials (materials)                         | خام مواد                                         | No source. "Materials" is also an app page and a recipe column. Native check.                                                                   |
| feldspar (spar)                                   | فیلڈ اسپار                                       | **show English**. The name on the bag, as the Urdu page gives it. "spar" is the short form. Native check.                                       |
| potash feldspar, soda feldspar                    | پوٹاش فیلڈ اسپار، سوڈا فیلڈ اسپار                | No source.                                                                                                                                      |
| nepheline syenite                                 | نیفیلین سائنائیٹ                                 | **show English**. No source.                                                                                                                    |
| Cornish stone (Cornwall stone, china stone)       | کارنش سٹون                                       | Three names for one material. No source. Native check.                                                                                          |
| kaolin (UK: china clay)                           | کاؤلن                                            | **show English**. "چینی مٹی" means porcelain, not kaolin. No source. Native check.                                                              |
| calcined                                          | کیلسائنڈ (پہلاں توں پکایا ہویا)                  | No source. Native check.                                                                                                                        |
| ball clay                                         | بال کلے                                          | **show English**. "ball" is part of the name. No source. Native check.                                                                          |
| bentonite                                         | بینٹونائٹ                                        | No source.                                                                                                                                      |
| slip clay                                         | سلپ کلے                                          | Not slip (clay in water). No source. Native check.                                                                                              |
| whiting                                           | وائٹنگ                                           | **show English**. Calcium carbonate, not the fish. No source. Native check.                                                                     |
| dolomite, talc                                    | ڈولومائٹ، ٹالک                                   | No source.                                                                                                                                      |
| wollastonite                                      | وولسٹونائٹ                                       | No source.                                                                                                                                      |
| flint                                             | فلنٹ                                             | **show English**. Which one a recipe means depends on where it was written. No source.                                                          |
| quartz (free quartz, free silica)                 | کوارٹز (آزاد کوارٹز، آزاد سلیکا)                 | No source. Free silica matters for dust (section 7).                                                                                            |
| frit                                              | فرٹ                                              | **show English**. Also "fritted". The Urdu page's loanword; no Punjabi source. Native check.                                                    |
| raw borates (borax, colemanite, ulexite)          | خام بوریٹس (بورکس، کولیمینائٹ، یولیکسائٹ)        | Gerstley Borate and Gillespie Borate are trade names. Borax is a reproductive toxin (section 7). No source.                                     |
| soda ash, bone ash, wood ash                      | سوڈا ایش، بون ایش، لکڑی دی راکھ                  | Only wood ash is ash. No source. Native check.                                                                                                  |
| sodium carbonate                                  | سوڈیم کاربونیٹ                                   | No source. Native check.                                                                                                                        |
| colorant                                          | رنگ دینے والا                                    | **show English**. No source. Native check.                                                                                                      |
| stain                                             | اسٹین                                            | **show English**. A factory-made pre-fired colour; not a mark. No source.                                                                       |
| cobalt, copper, chrome, manganese, nickel         | کوبالٹ، کاپر، کروم، مینگنیز، نکل                 | Named by the metal for the oxides and carbonates. "chrome" is chromium oxide. No source.                                                        |
| rutile                                            | روٹائل                                           | Natural titanium ore. No source.                                                                                                                |
| opacifier                                         | اپاک کرن والا                                    | No source. Category "Opacifiers". Native check.                                                                                                 |
| zircon                                            | زرقون                                            | Urdu Wikipedia: زرقون. Zirconium silicate, not zirconia. No source.                                                                             |
| suspender                                         | معلق رکھن والا                                   | No source. Not braces or garters. Native check.                                                                                                 |
| refractory                                        | آگ دا مقابلہ کرن والا                            | No source. Native check.                                                                                                                        |
| softening point, half-sphere point (fusion, flow) | نرم ہون دا نقطہ، آدھے گولے دا نقطہ               | "fusion" here is a melting point, not nuclear fusion. No source. Native check.                                                                  |
| substitute (stand-in, replacement)                | متبادل                                           | No source.                                                                                                                                      |

### 2.3 Clay, ware and firing stages

| English                         | Punjabi (Shahmukhi)                  | Notes                                                                                                                            |
| ------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| clay body (body)                | مٹی (کلے باڈی)                       | **show English**. Not a human body. No source. Native check.                                                                     |
| ware (pot, piece)               | برتن (ٹکڑا)                          | TDAP and Tribune: برتن for pottery in general. "piece" is one object. No source for the stages. Native check.                    |
| functional ware                 | کم آؤن والے برتن                     | Pots for food and drink. Native check.                                                                                           |
| hollowware, flatware            | کھوکھلے برتن، چپٹے برتن              | "flatware" here is plates, not cutlery. No source.                                                                               |
| earthenware                     | سفال                                 | **show English**. Platts: سفال "earthenware (esp. such as is glazed)". Low-fire, porous. See Pitfalls.                           |
| stoneware                       | سٹون ویئر                            | **show English**. Not سفال. No source. Native check.                                                                             |
| porcelain                       | چینی مٹی                             | Urdu Wikipedia: چینی مٹی (porcelain). No source for pottery use. Native check.                                                   |
| vitreous, vitrification         | شیشہ نما، شیشہ بننا                  | No source.                                                                                                                       |
| porous, porosity                | کھلا (پوروس)، پوروسٹی                | Bisque should stay porous. No source. Native check.                                                                              |
| mature, maturity                | پک جانا، پختگی                       | Not age. No source. Native check.                                                                                                |
| plastic, plasticity             | لچکدار، لچک                          | Not the polymer. No source.                                                                                                      |
| greenware                       | کچا برتن                             | **show English**. Not green in colour. No source. Native check.                                                                  |
| leather-hard                    | چمڑے ورگا سخت                        | No source. Native check.                                                                                                         |
| bone dry                        | پوری طرح خشک                         | No source.                                                                                                                       |
| bisque (UK: biscuit)            | بسکٹ                                 | **show English**. First, lower firing (cone 08–04), and the ware it makes. Not a sweet biscuit. Urdu page: "بسکٹ". Native check. |
| glaze firing (UK: glost firing) | گلیز دی پکائی                        | **show English**. Latin `glost` / `glost firing` kept when citing UK usage (as in `glazing-basics/pa-Arab.md`). No source.       |
| once-firing (single firing)     | اک بار دی پکائی                      | **show English**. No source. Native check.                                                                                       |
| slip                            | سلپ                                  | **show English**. Clay in water. Not underwear. No source.                                                                       |
| engobe                          | انگوب                                | No source. Native check.                                                                                                         |
| underglaze                      | انڈرگلیز                             | No source.                                                                                                                       |
| foot                            | پیر (تلا)                            | The base of a pot, kept free of glaze. Not the body part. No source. Native check.                                               |
| low fire, mid fire, high fire   | ہلکی پکائی، درمیانی پکائی، تیز پکائی | Ranges: about cone 06–04, 5–6 and 9–10. No source. Native check.                                                                 |
| raku                            | راکو                                 | A Japanese loanword. No source.                                                                                                  |

### 2.4 Kilns, cones and firing

| English                                                                     | Punjabi (Shahmukhi)                                                   | Notes                                                                                                                          |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| electric kiln, gas kiln, manual kiln                                        | بجلی دی بھٹی، گیس دی بھٹی، ہتھ دی بھٹی                                | "بھٹی" (kiln; Platts, Dunya 2019, via ur.md). Not oven. Native check for "ہتھ دی بھٹی".                                        |
| firing, fire (verb), load                                                   | پکائی، پکانا، لوڈ                                                     | "پکائی" (firing) per the Urdu page's decision; never "فائرنگ" (gunfire). "لوڈ" is what is in the kiln. Native check.           |
| kiln shelf (shelf)                                                          | بھٹی دا تختہ                                                          | "shelf" also means materials on hand (section 2.8). Native check.                                                              |
| element                                                                     | ہیٹنگ ایلیمنٹ                                                         | A heating coil. No source. Native check.                                                                                       |
| cone (pyrometric cone)                                                      | مخروط                                                                 | **show English**. Urdu page decision; no Punjabi source. Not a traffic or ice-cream cone.                                      |
| cone number, cone chart                                                     | مخروط دا نمبر، مخروط چارٹ                                             | Digits and leading zero never change. Orton's chart is the one used.                                                           |
| bending face                                                                | جھکن والا پاسا                                                        | Oblique `جھکن والے پاسے` before postpositions such as `ولوں`. No source. Native check.                                         |
| self-supporting, large and small (junior) cones, bars                       | خود سہارا مخروط، بڑے تے چھوٹے مخروط، پٹیاں                            | No source. Native check.                                                                                                       |
| witness cone                                                                | گواہ مخروط                                                            | **show English**. No source. Native check.                                                                                     |
| cone pack                                                                   | مخروط پیک                                                             | **show English**. No source. Native check.                                                                                     |
| guide cone, firing cone, guard cone                                         | رہنما مخروط، پکائی دا مخروط، حفاظتی مخروط                             | "رہنما" is the guide word (section 1, Pitfalls). Here it is the cone in a pack: no clash in context. Native check.             |
| heatwork                                                                    | حرارتی کام                                                            | **show English**. No source.                                                                                                   |
| heating rate (rate, climb), peak                                            | گرمی دی رفتار، چوٹی                                                   | Cone chart columns "Slow", "Medium", "Fast". No source. Native check.                                                          |
| ramp                                                                        | ریمپ                                                                  | **show English**. No source. Native check.                                                                                     |
| hold (soak)                                                                 | روک کے رکھنا                                                          | **show English**. "soak" is not soaking in water. No source. Native check.                                                     |
| schedule (firing schedule, program, preset, segment)                        | شیڈیول (پکائی دا نقشہ)                                                | Preset names ("Slow Bisque", "Fast Glaze") stay as on the controller. No source. Native check.                                 |
| segment                                                                     | پڑاؤ                                                                  | No source. Native check.                                                                                                       |
| preset                                                                      | پری سیٹ                                                               | No source. Native check.                                                                                                       |
| controller                                                                  | کنٹرولر                                                               | An electronic unit that fires the kiln through a schedule. Native check.                                                       |
| cone offset (offset)                                                        | مخروط دا آفسیٹ                                                        | No source. Native check.                                                                                                       |
| kiln sitter (Kiln-Sitter, sitter)                                           | بھٹی سِٹر                                                              | **show English**. Dawson's trademark spelling kept in Latin where it is printed. Not a babysitter. Native check.               |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | سینسنگ راڈ، پنجہ، وزن، ٹریگر پلیٹ، مخروط دے سہارے، ٹیوب، پکائی دا گیج | The parts of a kiln sitter. Follow a local kiln-sitter manual where one exists (ہدایت نامہ). No source. Native check.          |
| plunger                                                                     | پلنجر                                                                 | No source. Native check.                                                                                                       |
| limit timer                                                                 | حد دا ٹائمر                                                           | A clock that turns the kiln off after a set time, as a backup. Native check.                                                   |
| infinite switch (Off, Low, Medium, High)                                    | لامحدود سوئچ                                                          | Switch positions are labels, not literally infinite. Native check.                                                             |
| pyrometer, thermocouple                                                     | پائرومیٹر، تھرموکپل                                                   | Firing-log fields "Probe {n}". No source.                                                                                      |
| peephole (spy hole)                                                         | جھانکن دا سوراخ                                                       | Firing-log field "Spy". No source. Native check.                                                                               |
| vent, downdraft vent, hood vent                                             | وینٹ، نیچے کھچن والا وینٹ، ہوڈ وینٹ                                   | A fan unit that draws fumes out of the kiln. "vent" is also the verb. No source. Native check.                                 |
| candling (preheat)                                                          | پہلاں توں گرم کرنا                                                    | **show English**. Holding a low heat until the last moisture leaves. The "mirror test" checks it. No source. Native check.     |
| burnout                                                                     | جلا کے صاف کرنا                                                       | Burning off carbon early in the firing. "insufficient burnout". No source. Native check.                                       |
| red heat, dull red                                                          | سرخ گرمی، ہلکی سرخی                                                   | No source.                                                                                                                     |
| quartz inversion                                                            | کوارٹز انورشن                                                         | **show English**. At 573 °C (1063 °F). No source.                                                                              |
| oxidation                                                                   | آکسیڈیشن                                                              | **show English**. Firing with plenty of oxygen. Urdu Wikipedia: تکسید. No source. Native check.                                |
| reduction                                                                   | ریڈکشن                                                                | **show English**. Urdu Wikipedia: تخفیف. Not a discount. No source. Native check.                                              |
| atmosphere                                                                  | فضا                                                                   | Firing-log field "Atmosphere". No source.                                                                                      |
| drop-and-hold                                                               | گرا کے روکنا                                                          | **show English**. One source title says "drop-and-soak". No source. Native check.                                              |
| slow cooling (slow cool)                                                    | آہستہ ٹھنڈا کرنا                                                      | No source.                                                                                                                     |
| underfired, overfired                                                       | کم پکا ہویا، زیادہ پکا ہویا                                           | No source.                                                                                                                     |
| kiln wash                                                                   | بھٹی دا لیپ                                                           | Not washing. No source. Native check.                                                                                          |
| stilt                                                                       | سٹلٹ                                                                  | No source. Native check.                                                                                                       |
| cookie                                                                      | کُکی                                                                   | A disc of bisque under a pot to catch drips. Not a biscuit. No source. Native check.                                           |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger cones، Staffordshire cones، Bullers rings، Holdcroft bars       | Names are not translated; "rings" and "bars" are kept as the English has them. No source.                                      |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | ڈیمپر، پرائمری ہوا، سیکنڈری ہوا، برنر، پائلٹ، بلوئر                   | Firing-log column labels. "Pilots" are pilot flames. No source. Native check.                                                  |
| Ox Probe                                                                    | آکسیجن پروب                                                           | Firing-log field. No source. Native check.                                                                                     |
| Draw Tile                                                                   | ڈرا ٹائل                                                              | Firing-log field: a test piece pulled from the kiln. No source. Native check.                                                  |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | ڈیلٹا، درجہ حرارت دا فرق، اوپر دے مخروط، ہیٹھاں دے مخروط              | Firing-log fields. No source. Native check.                                                                                    |
| Salt, Soda, Sawdust                                                         | نمک، سوڈا، لکڑی دا برادہ                                              | "Soda" here is not Na₂O. No source. Native check.                                                                              |
| Ring {n}                                                                    | رِنگ {n}                                                               | Firing-log field. The sources do not say what it is. **Native check** before this is translated; the English stays until then. |

### 2.5 Defects and glaze fit

| English                     | Punjabi (Shahmukhi) | Notes                                                                                                       |
| --------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------- |
| glaze fit (fit)             | گلیز دی فٹ          | **show English**. Not fitness or a seizure. No source. Native check.                                        |
| defect                      | نقص                 | No source.                                                                                                  |
| crazing (craze)             | کریزنگ              | **show English**. Not "crazy". No source. Native check.                                                     |
| crackle                     | کریکل               | Crazing made on purpose, as in raku. No source. Native check.                                               |
| shivering                   | شیورنگ              | **show English**. Glaze flaking off rims because it is over-compressed. Not shivering with cold. No source. |
| crawling (crawl)            | کرالنگ              | **show English**. Glaze pulling into beads. No source. Native check.                                        |
| pinholing (pinholes)        | پن ہولنگ            | **show English**. No source. Native check.                                                                  |
| blistering (blisters)       | چھالے پڑنا          | Sharp-edged craters from bursting bubbles. No source. Native check.                                         |
| running (run, runny)        | بہنا (گلیز دا بہنا) | Glaze flowing down the pot. Not "the vent runs". No source. Native check.                                   |
| devitrification             | ڈی ویٹری فکیشن      | **show English**. No source.                                                                                |
| dunting                     | ڈنٹنگ               | **show English**. Cracks from cooling or heating stress. No source.                                         |
| leaching (leach, leachable) | دھاتاں دا اخراج     | **show English**. Metals dissolving out into food or drink. Urdu page: "دھاتوں کا اخراج". **Native check.** |
| specks                      | داغ (specks)        | Dark spots from coarse particles. No source. Native check.                                                  |
| milky, clouding             | دودھیا، دھندلا      | No source.                                                                                                  |
| dry, chalky                 | خشک، چاکی           | A rough, dull surface. No source.                                                                           |
| breaks (over edges)         | کنارے تے رنگ بدلنا  | Not breaking apart. No source. Native check.                                                                |
| flashing (flash)            | فلیشنگ              | Volatile copper or chrome depositing colour on nearby ware. Not a camera flash. No source.                  |
| thermal shock               | تھرمل شاک           | Cracking from a sudden change of temperature. No source.                                                    |

### 2.6 Making and applying glaze

| English                                | Punjabi (Shahmukhi)               | Notes                                                                                                                                    |
| -------------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| batch                                  | بیچ                               | An amount of glaze mixed at one time. Not baking. App labels "Scale to a batch", "Batch weight". No source. Native check.                |
| batch recipe                           | بیچ ریسیپی                        | A glaze's raw materials by weight, usually adding up to 100. Native check.                                                               |
| base (base glaze), on top              | بیس (بیس گلیز)، اوپر              | Additives go "on top of the base". Not a chemical base. No source. Native check.                                                         |
| percent, parts (parts by weight)       | فیصد، حصے                         | UI units "% of base", "parts", "grams". No source.                                                                                       |
| scale (weighing)                       | ترازو                             | A weighing instrument. A different word from scaling a recipe (section 2.8).                                                             |
| tare                                   | صفر کرنا (ٹیئر)                   | Setting the scale to zero with the container on it. No source. Native check.                                                             |
| graduated cylinder                     | درجہ بند سلنڈر                    | No source. Native check.                                                                                                                 |
| syringe                                | سرنج                              | No source. Native check.                                                                                                                 |
| slurry                                 | سلری                              | **show English**. Glaze powder mixed with water. No source. Native check.                                                                |
| slake                                  | بھگونا                            | Letting powder soak without stirring. Not quenching thirst. No source. Native check.                                                     |
| sieve (UK also: lawn)                  | چھلنی                             | A mesh screen in a frame. "lawn" is not grass. No source.                                                                                |
| mesh                                   | میش                               | The fineness of a sieve or powder. Mesh numbers are never translated. No source. Native check.                                           |
| specific gravity (SG)                  | کثافت اضافی (SG)                  | **show English**. Relative density, water is 1 (the Urdu page's word). Setting "Specific gravity"; shown as "SG 1.45". **Native check.** |
| pint weight                            | پائنٹ وزن                         | An imperial pint (568 ml), not a US one. Setting "Pint weight, the ounces in an imperial pint". No source.                               |
| degrees Baumé (°Bé), hydrometer        | بوم دی ڈگری (°Bé)، ہائیڈرومیٹر    | A density scale; the float that reads it. Setting "Degrees Baumé, from a hydrometer". No source. Native check.                           |
| density (glaze density)                | کثافت                             | How much powder is in the slurry, given as SG, Baumé or pint weight. Setting "Glaze density". Native check.                              |
| thixotropy (thixotropic, gelled)       | تھکسوٹروپی                        | **show English**. Flowing when stirred, gelling when still. No source.                                                                   |
| flocculant (flocculate)                | فلاکولنٹ                          | **show English**. Gels a slurry slightly. No source.                                                                                     |
| deflocculant                           | ڈی فلاکولنٹ                       | **show English**. Thins a slurry. No source.                                                                                             |
| Epsom salts                            | ایپسم نمک                         | Magnesium sulfate, the usual flocculant. No source. Native check.                                                                        |
| CMC gum (gum, binder, brushing medium) | سی ایم سی گم                      | Carboxymethyl cellulose. "CMC" is kept. No source.                                                                                       |
| suspension, settle, hard-panning       | معلق ہونا، بیٹھنا، سخت تہہ        | No source. Native check.                                                                                                                 |
| dipping, pouring, brushing, spraying   | ڈبونا، ڈالنا، برش کرنا، سپرے کرنا | A "dipping glaze" is made for that way. No source. Native check.                                                                         |
| coat (coating)                         | تہہ                               | A layer of glaze on the pot. Not a garment. No source.                                                                                   |
| wax resist                             | موم دی روک                        | **show English**. Wax where glaze must not go. No source. Native check.                                                                  |
| test tile                              | ٹیسٹ ٹائل                         | **show English**. No source. Native check.                                                                                               |
| pat of clay                            | پیڑا                              | No source. Native check.                                                                                                                 |
| plaque                                 | پلیک                              | No source. Native check.                                                                                                                 |
| line blend                             | لائن بلینڈ                        | **show English**. A row of tests stepping one ingredient. "line" is not a queue. No source.                                              |
| triaxial blend                         | ٹرائی ایکسیل بلینڈ                | No source.                                                                                                                               |
| blend                                  | بلینڈ                             | No source. Native check.                                                                                                                 |
| lot number                             | لاٹ نمبر                          | A sack's batch code from the supplier. No source.                                                                                        |
| technical data sheet (TDS)             | ٹیکنیکل ڈیٹا شیٹ (TDS)            | The supplier's chemical analysis sheet. Not the safety data sheet. No source. Native check.                                              |

### 2.7 Health and safety

| English                                                | Punjabi (Shahmukhi)                          | Notes                                                                                                                                                            |
| ------------------------------------------------------ | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| dust                                                   | گرد                                          | The main long-term hazard. No Punjabi source. Native check.                                                                                                      |
| respirable crystalline silica (RCS)                    | سانس وچ جانے والی کرسٹل سلیکا (RCS)          | **show English**. Use the term of the local regulator; none was found. Native check.                                                                             |
| crystalline silica, amorphous silica, cristobalite     | کرسٹل سلیکا، بے شکل سلیکا، کرسٹوبلائٹ        | No source.                                                                                                                                                       |
| silicosis, COPD                                        | سلیکوسس، COPD                                | A serious lung disease from silica dust. The Punjab OSH Act was linked after the silicosis deaths (search summary). No Punjabi medical term found. Native check. |
| exposure limit, action level                           | نمائش دی حد، کارروائی دی سطح                 | Legal terms. Pakistan's figure is not in `lib/regions/workplace.js` (PK empty). Use the regulator's wording once found. Native check.                            |
| respirator                                             | ریسپیریٹر (سانس دا ماسک)                     | A mask that seals to the face. Not a ventilator (وینٹیلیٹر). No source. Native check.                                                                            |
| N95, P100, FFP2, FFP3, P2, P3                          | N95، P100، FFP2، FFP3، P2، P3                | Never translated.                                                                                                                                                |
| half mask, powered respirator (PAPR)                   | آدھا ماسک، پاور والا ریسپیریٹر               | No source. Native check.                                                                                                                                         |
| fit test                                               | فٹ ٹیسٹ                                      | A check that a mask seals on a particular face. No source. Native check.                                                                                         |
| HEPA vacuum (dust Class M)                             | HEPA ویکیوم                                  | "HEPA" and "Class M" are kept. No source.                                                                                                                        |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | گیلی صفائی، خشک جھاڑو                        | Sweeping dry raises dust. No source. Native check.                                                                                                               |
| local exhaust ventilation (LEV)                        | مقامی نکاسی ہوا (LEV)                        | **show English**. A hood or enclosure with a fan at the source. No source.                                                                                       |
| make-up air                                            | تازہ ہوا                                     | Fresh air that replaces what a fan removes. No source. Native check.                                                                                             |
| spray booth (water-backed booth), overspray            | سپرے بوتھ، زیادہ سپرے                        | No source.                                                                                                                                                       |
| fumes (kiln fumes)                                     | دھواں، بخارات                                | Gases and vapours a firing gives off. No source.                                                                                                                 |
| carbon monoxide (CO), CO alarm                         | کاربن مونو آکسائیڈ (CO)، CO الارم            | Urdu Wikipedia: کاربن مونو آکسائیڈ. No source for the alarm. Native check.                                                                                       |
| metal fume fever, manganism                            | دھاتی بخارات دا بخار، مینگنیزم               | No source. Native check.                                                                                                                                         |
| safety data sheet (SDS; older: MSDS)                   | حفاظتی ڈیٹا شیٹ (SDS)                        | Use the legal local name; none was found. Native check.                                                                                                          |
| GHS, pictogram, signal word, hazard statement          | GHS، تصویری نشان، اشارہ لفظ، خطرے دا بیان    | Codes are kept. The official GHS wording in Punjabi was not found. Native check.                                                                                 |
| Not classified                                         | درجہ بندی نہیں                               | Not "harmless". Native check.                                                                                                                                    |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC گروپ 1، 2A، 2B، 3 (کینسر پیدا کرن والا) | The cancer agency's classes. No source.                                                                                                                          |
| toxic, harmful                                         | زہریلا، نقصان دہ                             | Two hazard levels, kept distinct. No source. Native check.                                                                                                       |
| soluble, insoluble, slightly soluble                   | گھلنے والا، نہ گھلنے والا، تھوڑا گھلنے والا  | Soluble materials are the acute swallowing risk. No source.                                                                                                      |
| swallow (ingestion), breathe in (inhalation)           | نگلنا، سانس دے ذریعے اندر جانا               | The guides prefer the plain words. No source. Native check.                                                                                                      |
| acute, chronic                                         | شدید، دائمی                                  | No source.                                                                                                                                                       |
| poison centre (poison line, poison control)            | زہر دا مرکز                                  | **Native check**. No poison line is given for PK in `lib/regions/safety.js`; the guides must not name one. Keep the service name as published.                   |
| blood lead test, blood lead reference value            | خون وچ سیسے دا ٹیسٹ، حوالہ قدر               | No source. Native check.                                                                                                                                         |
| lead-free (leadless)                                   | سیسے توں پاک                                 | Not the same as food safe. No source. Native check.                                                                                                              |
| food safe (food-safe)                                  | کھانے لئی محفوظ (food safe)                  | **show English**. In law: releasing less lead and cadmium than the limits in an acid test. No Pakistani food-contact rule is confirmed. Native check.            |
| leach test (laboratory leach test, metal release test) | دھاتاں دے اخراج دا ٹیسٹ                      | A laboratory acid soak of the fired piece; the test is of the metals released, not only lead and cadmium. Standard codes are kept. No source.                    |
| liner glaze                                            | لائنر گلیز                                   | **show English**. A stable, usually clear or white glaze for food surfaces. No source. Native check.                                                             |
| contact dermatitis, barrier cream                      | جلد دی سوزش، حفاظتی کریم                     | Not a glove. No source. Native check.                                                                                                                            |
| infrared (IR), IR-rated welding glasses, shade 3       | انفراریڈ (IR)، IR عینکاں، شیڈ 3              | Sunglasses and didymium glasses do not block it. No source. Native check.                                                                                        |
| combustible, clearance, dedicated circuit              | آگ پکڑن والا، فاصلہ، الگ سرکٹ                | No source. Native check.                                                                                                                                         |

### 2.8 The app's own words

| English                                                                                | Punjabi (Shahmukhi)                                                                     | Notes                                                                                                                        |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| recipe (Recipes)                                                                       | ریسیپی                                                                                  | "New recipe", "Saved recipe". The Urdu page's word. Not نسخہ. Native check.                                                  |
| studio notebook (notebook)                                                             | سٹوڈیو نوٹ بک                                                                           | "Your studio notebook", "glaze notebook". No source.                                                                         |
| material (Materials)                                                                   | مٹیریل                                                                                  | A raw material in a recipe; the page for entering your own. Native check.                                                    |
| My materials                                                                           | میرے مٹیریل                                                                             | Also "My server materials:". Native check.                                                                                   |
| Standard (standard materials)                                                          | معیاری (معیاری مٹیریل)                                                                  | Tab "Standard ({count})". Not "ordinary". Native check.                                                                      |
| library                                                                                | لائبریری (معیاری مٹیریل دی فہرست)                                                       | The built-in list of standard materials, not a book library. Native check.                                                   |
| additive (Additives)                                                                   | ایڈیٹو                                                                                  | A colorant, opacifier or suspender added on top of a base. Native check.                                                     |
| amount (Amount)                                                                        | مقدار                                                                                   | "Enter an amount (0 is fine)." Native check.                                                                                 |
| Share                                                                                  | حصہ                                                                                     | Each material's percent of the batch. Not sharing with others. Native check.                                                 |
| share as a link                                                                        | شیئر کریں                                                                               | No source. Native check.                                                                                                     |
| settings                                                                               | ترتیبات                                                                                 | No source. Native check.                                                                                                     |
| account                                                                                | اکاؤنٹ                                                                                  | No source. Native check.                                                                                                     |
| read-only                                                                              | صرف پڑھن                                                                                | No source. Native check.                                                                                                     |
| cost                                                                                   | لاگت                                                                                    | No source. Native check.                                                                                                     |
| limits                                                                                 | حدیں                                                                                    | No source. Native check.                                                                                                     |
| target                                                                                 | ہدف                                                                                     | No source. Native check.                                                                                                     |
| To percent, To parts, Scale to a batch, Scale                                          | فیصد وچ، حصیاں وچ، بیچ دے پیمانے تے، پیمانہ                                             | Buttons that rescale every amount. "Scale" is resizing, not the weighing scale. Native check.                                |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | بیچ دا سائز، بیچ دی فہرست، وزن کرو، وزن، وزن ہو گیا، چلدا جوڑ، سب اکٹھے                 | The print page's batch labels. Native check.                                                                                 |
| Unity formula (Unity)                                                                  | یونٹی فارمولا                                                                           | The recipe's unity molecular formula panel. Native check.                                                                    |
| Wildcards                                                                              | وائلڈ کارڈ                                                                              | The unity-formula column for colorants and opacifiers. Not jokers. Native check.                                             |
| Compare                                                                                | موازنہ                                                                                  | "Compare two recipes", "First recipe", "Second recipe", "Change", "same". Native check.                                      |
| Save, Save and add next recipe, Save as a copy, Print                                  | محفوظ کریں، اگلی ریسیپی محفوظ کریں، کاپی دے طور تے محفوظ کریں، پرنٹ کریں                | Buttons. Formal imperative (Register). Native check.                                                                         |
| swap (Try modern materials and compare, Undo the swap)                                 | بدلنا (نويں مٹیریل آزما کے موازنہ کریں، بدلاؤ واپس کریں)                                | Replacing materials no longer made, one for one, as a new recipe. Native check.                                              |
| like for like, gram for gram, one for one, pound for pound                             | ویسے دا ویسا                                                                            | A swap that needs no change of amount. Idioms: translate the sense. Native check.                                            |
| Suggest amounts and compare                                                            | مقداراں دوبارہ حساب کریں                                                                | Works the amounts out again to bring the unity formula back. Native check.                                                   |
| Replace lead (Replace lead and compare)                                                | سیسہ بدلیں                                                                              | Rebuilds a lead recipe without lead. Native check.                                                                           |
| Match with what I have (Match and compare)                                             | جو میرے پاس اے، اوس نال ملائیں                                                          | Makes the recipe again from your materials on hand. Native check.                                                            |
| materials on hand (the shelf)                                                          | تیار مٹیریل (شیلف)                                                                      | "shelf" is a figure of speech here, not a kiln shelf. Server: "The shelf is a list of up to {most} materials." Native check. |
| Materials to try, Must use                                                             | آزمانے والے مٹیریل، ضروری                                                               | Extra materials offered to a match; the tick that keeps one in. Native check.                                                |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | چھوڑ دیں، ہور اجازت دیں، شامل کریں، اوس دی بجائے ورتیں، دوبارہ حساب کریں، کیہ دیکھنا اے | Buttons and heading in the report on a new recipe. Native check.                                                             |
| Discontinued, Hard to get, Historical                                                  | بند ہو گیا، مشکل توں ملدا، تاریخی                                                       | Material status labels. "Discontinued {year}", "Hard to get since {year}". Native check.                                     |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | اوس دی بجائے ورتیں، ملدا جلدا، بدلدا، ہور ناں، بنایا ہویا، خطرے                         | Labels in a material's details. Native check.                                                                                |
| Kind (All kinds)                                                                       | قسم (ساریاں قسماں)                                                                      | The material category filter. Native check.                                                                                  |
| Sold in, Where you work                                                                | کتھے ویچیا جاندا اے، کتھے کم کردے او                                                    | Where a material is sold; the region setting. Native check.                                                                  |
| Firing logs (firing record)                                                            | پکائی دا ریکارڈ                                                                         | Records of each firing. "Title of Firing:", "Record the Firing". Native check.                                               |
| field, row                                                                             | خانہ، قطار                                                                              | A data field, not a meadow. Native check.                                                                                    |
| trial (Your trial, Try it now, Discard trial)                                          | آزمائش                                                                                  | Using the app without an account for 14 days. The app says "trial", never "guest". Native check.                             |
| Typing amounts                                                                         | مقدار لکھنا                                                                             | The setting for the decimal mark. Server messages say "decimal mark". Native check.                                          |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | پکائی (Orton مخروطوں تک، درجہ حرارت دے مطابق، بھٹی دے کنٹرولر دے پروگرام دے مطابق)      | Guides: "Show it for firing to cones", "Show it for firing by temperature". Native check.                                    |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | گلیز دی کثافت                                                                           | How the guides give glaze thickness. Native check.                                                                           |
| Light or dark, Colors                                                                  | روشن یا گہرا، رنگ                                                                       | Theme setting. Palette names follow this glossary. Native check.                                                             |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | بیچ دے وزن (گرام، پاؤنڈ تے اونس)                                                        | Settings for printed batches. Native check.                                                                                  |
| Lead (Off, On, Turn lead on, Keep it off)                                              | سیسہ (بند، کھلا)                                                                        | Setting: whether materials with lead can be added or suggested. Native check.                                                |
| English terms (Show the English after key terms)                                       | انگریزی لفظ (اہم لفظاں دے بعد انگریزی دکھاؤ)                                            | The setting that shows the English in brackets after the terms marked "show English". Native check.                          |
| Translation notice (About this translation, Suggest a correction, Read the English)    | ترجمے دا نوٹس                                                                           | The note at the top of translated pages. Native check.                                                                       |
| Trash                                                                                  | ردی                                                                                     | A page for removed records, not built yet. Native check.                                                                     |
| Remove (Yes, remove), Delete my account                                                | ہٹائیں (ہاں، ہٹاؤ)، اکاؤنٹ مٹائیں                                                       | "This can't be undone." Native check.                                                                                        |

### 2.9 Where the potter works

Terms of the region parts of the guides (shops, the silica limit, food-contact rules, materials sold nearby). Pakistan has
no shop, no silica limit, no food-contact rule and no poison line in the region data (see the Sources list above), so these rows keep
the English meaning and wait for a source.

| English                                         | Punjabi (Shahmukhi)                                              | Where                                                                                                                    |
| ----------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Shops in (the label before a list of countries) | دکانیں: (country names stay in their base form before the colon) | guides: shops.shopsIn. No source. Native check. Never "{region} وچ" with a case ending: the placeholder cannot take one. |
| Silica limit                                    | سلیکا دی حد                                                      | guides: silica. No source for PK. Native check.                                                                          |
| Food-contact rules                              | کھانے نال رابطے دے قاعدے                                         | guides: food. No rule confirmed for PK; say so in the English. Native check.                                             |
| Emergency number (1122)                         | ایمرجنسی نمبر (1122)                                             | lib/regions/safety.js PK. Keep the number and the service name as published. Native check.                               |

## 3. Never translated

From terms.md, unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂,
  ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO;
  "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend
  positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³,
  µg/dL, µg/mL, µm. Inches and feet take the Punjabi (Shahmukhi) word: see the Numbers section above.
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738,
  ASTM D-4236, EN 1388, ISO 6486, AS 4371, the numbers of Directives 84/500 and (EU) 2017/2398 (their names are
  "84/500/EEC" in the text, see EU law), CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers,
  IARC group numbers.
- **Names:** Glazecalc; "UMF" as an abbreviation, beside the local name; Seger, Orton (Orton Ceramic Foundation),
  Staffordshire, Bullers, Holdcroft.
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

## Clay labels (2026-12)

| English                                 | Punjabi (Shahmukhi)               | Note                                                                                                                                |
| --------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage; absorption, water absorption | سکڑاؤ؛ جذب، پانی دا جذب           | As the clay file's `sheet.*`; a clay's summary line "سکڑاؤ {value}%"، "جذب {value}%". No source.                                    |
| fired at cone (a data sheet's heading)  | پکائی دا مخروط                    | The cone the sheet's figures were fired at, as "پکائی دا رنگ" (Fired color). No source.                                             |
| water of plasticity                     | لچک دا پانی                       | As `materialSheet.waterOfPlasticity`. No source.                                                                                    |
| finer than 1 µm                         | 1 µm توں باریک                    | "باریک" as the records. Never "ودھ" beside the figure, which would read "more than 1 µm". No source.                                |
| particle size                           | ذریاں دا سائز                     | As the root file's `meta.materialsCompare` and the records. No source.                                                              |
| dry strength                            | خشک مضبوطی                        | As the records. No source.                                                                                                          |
| density of the solids                   | ٹھوس مادے دی کثافت                | In g/cm³, so "کثافت" (2.6), never "کثافت اضافی"; "ٹھوس مادہ" as `vitrification.solidsSg`. No source.                                |
| terra cotta; red (earthenware, clay)    | ٹیراکوٹا؛ لال (لال سفال، لال مٹی) | Body class "ٹیراکوٹا یا لال سفال", as the clay guide's table; "لال مٹی" as the recipe file. No source.                              |
| white earthenware                       | سفید سفال                         | Body class, as the clay guide's table. No source.                                                                                   |
| flameware                               | فلیم ویئر                         | Body class, as the records. A clay for direct flame, not "آگ دا مقابلہ کرن والا" (refractory). No source; Native check.             |
| sculpture                               | مجسمہ سازی                        | Body class ("مجسمہ سازی یا راکو") and forming method, as the records. No source.                                                    |
| paper clay                              | پیپر کلے                          | Body class, like "بال کلے". No source.                                                                                              |
| throwing; handbuilding                  | چاک اتے بنانا؛ ہتھ نال بنانا      | Forming methods; "چاک اتے بنانا" as `workspace.sizingHeading` and the clay guide. No source.                                        |
| slip casting; casting slip              | سلپ کاسٹنگ؛ کاسٹنگ سلپ            | The forming method and the kind, as the clay file. No source.                                                                       |
| pressing (press moulding)               | سانچے وچ دبانا                    | Forming method; "سانچہ" as the records' plaster moulds. No source; Native check.                                                    |
| jiggering, jollying                     | جگرنگ، جولیئنگ                    | Forming method. No source; Native check.                                                                                            |
| extruding                               | ایکسٹروڈ کرنا                     | Forming method, as the clay guide ("ایکسٹروڈ … کیتے برتن"); the records write "ایکسٹروڈ" and the noun "ایکسٹروژن". No source.       |
| terra sigillata                         | ٹیرا سگیلاٹا                      | Kind. No source.                                                                                                                    |
| fire clay                               | فائر کلے                          | Material class, like "بال کلے", as the records. No source.                                                                          |
| stoneware clay, earthenware clay        | سٹون ویئر مٹی، سفال مٹی           | Material classes, as the records. No source.                                                                                        |
| plasticizer                             | لچک دین والا مٹیریل               | As "لچکدار" for plastic (2.3, not the polymer), as the chemistry file and the records; never "پلاسٹکائزر". No source; Native check. |
| grog; molochite                         | گروگ؛ Molochite                   | "گروگ" as `fields.grog`; Molochite is Imerys' trade name, in Latin letters.                                                         |
| kyanite, pyrophyllite                   | کایانائٹ، پائروفیلائٹ             | As the records. No source.                                                                                                          |
| pressure cooker, autoclave              | پریشر ککر، آٹوکلیو                | Fit test; "آٹوکلیو" as the clay guide. No source.                                                                                   |
| ice water (IWCT, BWIW)                  | برف دا پانی                       | As the clay guide. IWCT, BWIW and GBBT kept.                                                                                        |
| glaze-body bend test (GBBT)             | گلیز-باڈی جھکاؤ ٹیسٹ (GBBT)       | "جھکاؤ" as the clay file's sag (`vitrification.shabHelp`); "ٹیسٹ" as its "Test method". No source; Native check.                    |
| fit result: passed, crazed, shivered    | کامیاب؛ کریزنگ والا؛ شیورنگ والا  | Agreeing with "نتیجہ" (m.), as `recipeFit` and the clay guide ("کامیاب، کریزنگ والے تے شیورنگ والے"). No source.                    |
