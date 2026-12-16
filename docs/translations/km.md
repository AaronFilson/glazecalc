# ភាសាខ្មែរ: style sheet and glossary

Rules and terms for translating Glazecalc into standard literary Khmer (`km`, `ភាសាខ្មែរ`), for potters in Cambodia (`KH`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `km` message and guide follows this page: one Khmer term for one concept.

**Notice: `plainNotice: true` (Partial / craft + basic oxides tier).** Machine translation and online technical sources for Khmer glaze chemistry, stoichiometry, UMF, pyrometric cones, and GHS respirator standards are limited. The notice explains plainly that the page was translated by AI and points to the English. Safety warnings are never softened, and technical terms marked **show English** carry `<en>…</en>` (where the English message has tags) or `{{en: …}}` (in guides) so readers can view the English term in brackets.

**What the sources could and could not give.** Khmer has well-established craft and pottery terminology from Angkorian and Kampong Chhnang pottery traditions as well as modern school chemistry terms (**កុលាលភាជន៍** / **គ្រឿងស្មូន** ceramics/pottery, **ក្អម** pot, **ឡដុត** / **ឡ** kiln, **ស្រទាប់រលោង** / **ទឹកថ្នាំ** glaze, **ដីឥដ្ឋ** clay, **កៅឡាំង** kaolin, **ស៊ីលីកា** silica, **ហ្វែលស្ប៉ា** feldspar, **អុកស៊ីត** oxide). Stoichiometry, unity molecular formulas (UMF), pyrometric cone systems, and GHS / respirator nomenclature lack verified online Khmer pottery glossaries and are bridged via English with `{{en: …}}` where helpful. Rows without an authoritative online ceramic-chemistry source are marked **Native check** / **No source** for native potter review.

## 1. Style sheet

### Script, normalization, and joiners

- **Script:** Khmer (`U+1780–U+17FF`), `dir: 'ltr'`, Unicode **NFC** normalization.
- **No stray joiners:** Never insert `U+200B` (zero-width space, ZWSP), `U+200C` (ZWNJ), or `U+200D` (ZWJ). Write clean NFC coeng consonant clusters using `U+17D2` (`្`).
- **Spacing:** Like Thai, Khmer writes words inside a phrase without spaces and uses spaces to separate clauses, phrases, and sentences. Always place a space around ASCII digits, Latin units/formulas, and `{placeholders}` so they do not touch Khmer glyphs (`100 g`, `1222 °C`, `រូបមន្ត {name}`). Never insert a space inside a Khmer word.

### Punctuation

- **Sentence stop:** Khmer **។** (`U+17D4`, _khan_) ends complete sentences in running prose, with no space before it and a single space after it before a following sentence on the same line. Headings, button labels, short table cells, and list fragments without a terminal period in English carry no `។`.
- **Question & exclamation:** `?` and `!` (no space before).
- **Quotation marks:** `“…”` in running prose.
- **Colons:** Latin `:` (no space before, space after) in field labels (`អ៊ីមែល:`) and list introductions. Keep `Table:` and `Label:` verbatim in guide Markdown.
- **Ranges:** en dash `–` with no spaces (`10–60%`, `06–04`).

### Register and safety strength

- **Register:** Plain, clear, polite, gender-neutral literary Khmer. Use **អ្នក** for "you" where needed and drop it where Khmer reads more naturally without a subject. Avoid royal/religious vocabulary and colloquial particles.
- **Buttons and headings:** Concise verb or noun phrases (`រក្សាទុក`, `លុប`, `បោះបង់`, `ការកំណត់`).
- **Safety wording (never soften or exaggerate):**
  - `must` -> **ត្រូវតែ**
  - `must not` / `do not` (rule) -> **ហាម** / **មិនត្រូវ**
  - `never` -> **មិនត្រូវ ... ជាដាច់ខាត** / **ហាមជាដាច់ខាត**
  - `should` -> **គួរ** / **គួរតែ**
  - `should not` -> **មិនគួរ**
  - `may` (hazard / possibility) -> **អាច**
  - `may` (permission) -> **អាច ... បាន**
  - `at most` / `no more than` -> **យ៉ាងច្រើនបំផុត** / **មិនលើសពី** (never confuse with `less than` = **តិចជាង**)
  - `at least` -> **យ៉ាងតិច** / **យ៉ាងហោចណាស់**

### Numbers, units, dates, and times

- **Digits (`decimalPoint('km') === true`):** Always write **ASCII digits `0–9`** and **decimal point `.`** (`1.5`, `12,500 g`, `1222 °C`, `5%`) across all `.json` and `.md` translation files. **Never** write Khmer script digits (`០–៩`, `U+17E0–U+17E9`) in `.json` or `.md` sources (`checkDigits` rejects them). (Khmer digits `០–៩` are noted only in this documentation.)
- **Units:** Keep all international unit symbols verbatim: `g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `mm`, `cm`, `µm`, `m³`, `mg/m³`, `µg/m³`, `µg/dL`, `µg/mL`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `lb`, `oz`, `fl oz`.
- **Inches and feet:** **អ៊ីញ** (inch/inches) and **ហ្វីត** (foot/feet), keeping the metric value in parentheses (`18 អ៊ីញ (46 cm)`, `3 ហ្វីត (0.9 m)`).
- **Word numbers:** Numbers written as words in English stay words in Khmer (`ពីរស្រទាប់` two coats, `បីដុំ` three tiles, `ម្តង` once, `មួយលេខក្តៅជាង` one number hotter).
- **Dates & clock times:** Gregorian calendar (`14 តុលា 2026`, matching CLDR `km-KH`), 24-hour clock (`20:00`, `08:00 ដល់ 17:00`). Never use Buddhist Era years (`ព.ស.`).

### Plural forms

CLDR `Intl.PluralRules('km')` has only **`other`**. Every plural message uses `other {…}` only (keeping `=0 {…}` where English explicitly has `=0`). Never add `one {…}`.

```text
{count, plural, other {វត្ថុធាតុដើម # មុខ}}
{count, plural, =0 {មិនមានការផ្លាស់ប្តូរទេ។} other {បានរក្សាទុកការផ្លាស់ប្តូរ # មុខ។}}
```

### Region notes (`KH`, Cambodia)

Verified in `docs/round-17-regions.md` (Section 5):

- Emergency: `119` Ambulance, `117` Police, `118` Fire (`trc.gov.kh`), MoH/CDC health hotline `115`.
- Poison line: `[]` (omitted until confirmed on `calmette.gov.kh`).
- Ministry: `ក្រសួងសុខាភិបាល` (`Ministry of Health`, `https://moh.gov.kh/`).
- Workplace silica OEL / Food-contact Pb/Cd tables: omitted (not published numerically).

### Guide titles (unified across all files)

| Key                        | English                                   | Khmer (`km`)                                 |
| -------------------------- | ----------------------------------------- | -------------------------------------------- |
| `glazingBasics`            | Glazing from first principles             | គោលការណ៍គ្រឹះនៃស្រទាប់រលោង                        |
| `makingAGlaze`             | How to make a glaze                       | របៀបធ្វើស្រទាប់រលោង                             |
| `safeMixing`               | Safe mixing and ventilation               | ការលាយដោយសុវត្ថិភាព និងខ្យល់ចេញចូល                  |
| `homeSafety`               | Don't poison your family                  | កុំបំពុលគ្រួសាររបស់អ្នក                              |
| `firing`                   | Firing a basic kiln                       | ការដុតឡមូលដ្ឋាន                                 |
| `teachingGlazeCalculation` | Teaching glaze calculation                | ការបង្រៀនការគណនាស្រទាប់រលោង                     |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | រៀនជាមួយវគ្គសិក្សាស្រទាប់រលោងឥតគិតថ្លៃរបស់ John Britt |

## 2. Glossary

### 2.1 Glaze and chemistry

| English                                        | Khmer (`km`)                                              | Status / Notes                                                                                                        |
| ---------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| glaze **show English**                         | ស្រទាប់រលោង (`{{en: glaze}}`)                               | Craft / Native check (`ទឹកថ្នាំ` is also used in traditional contexts; `ស្រទាប់រលោង` avoids confusion with paint/medicine) |
| glass former **show English**                  | សារធាតុបង្កើតកែវ (`{{en: glass former}}`)                   | No source / Native check                                                                                              |
| flux **show English**                          | សារធាតុជួយរលាយ (`{{en: flux}}`)                             | No source / Native check                                                                                              |
| stabilizer **show English**                    | សារធាតុរក្សាលំនឹង (`{{en: stabilizer}}`)                      | No source / Native check                                                                                              |
| oxide                                          | អុកស៊ីត                                                      | School chemistry                                                                                                      |
| R₂O and RO                                     | R₂O និង RO                                                 | Formulas never translated                                                                                             |
| alkali, alkaline                               | អាល់កាឡាំង                                                  | School chemistry                                                                                                      |
| unity molecular formula (UMF) **show English** | រូបមន្តម៉ូលេគុលឯកភាព (UMF) (`{{en: unity molecular formula}}`) | No source / Native check; short UI: រូបមន្តឯកភាព                                                                        |
| unity                                          | ឯកភាព                                                     | No source / Native check                                                                                              |
| limit formula **show English**                 | រូបមន្តកម្រិតកំណត់ (`{{en: limit formula}}`)                    | No source / Native check                                                                                              |
| silica to alumina ratio **show English**       | សមាមាត្រស៊ីលីកាទៅអាលុយមីណា (`{{en: silica to alumina ratio}}`)  | No source / Native check                                                                                              |
| flux balance                                   | តុល្យភាពសារធាតុជួយរលាយ                                        | No source / Native check                                                                                              |
| oxide analysis                                 | ការវិភាគអុកស៊ីត                                               | Native check                                                                                                          |
| loss on ignition (LOI) **show English**        | ការបាត់បង់ទម្ងន់ពេលដុត (LOI) (`{{en: loss on ignition}}`)      | No source / Native check                                                                                              |
| mole, molecular weight                         | ម៉ូល, ម៉ាសម៉ូលេគុល                                              | School chemistry                                                                                                      |
| equivalent weight, fired weight                | ទម្ងន់សមមូល, ទម្ងន់ក្រោយដុត                                      | No source / Native check                                                                                              |
| thermal expansion **show English**             | ការរីកមាឌដោយកម្ដៅ (`{{en: thermal expansion}}`)             | School physics / Native check                                                                                         |
| gloss, satin, matte                            | រលោងភ្លឺ, រលោងស្រាល (satin), ស្រអាប់ (matte)                   | Native check                                                                                                          |
| opaque, transparent, translucent               | ស្រអាប់បិទពណ៌, ថ្លា, ឆ្លុះពន្លឺ                                    | Native check                                                                                                          |
| Stull chart **show English**                   | តារាង Stull (`{{en: Stull chart}}`)                       | No source / Native check                                                                                              |

### 2.2 Materials and oxides

| English                                        | Khmer (`km`)                               | Status / Notes                                    |
| ---------------------------------------------- | ------------------------------------------ | ------------------------------------------------- |
| silica (SiO₂) **show English**                 | ស៊ីលីកា (SiO₂) (`{{en: silica}}`)             | School chemistry; distinct from silicon ស៊ីលីកូន      |
| alumina (Al₂O₃)                                | អាលុយមីណា (Al₂O₃)                            | School chemistry                                  |
| boron (B₂O₃)                                   | បូរ៉ុន (B₂O₃)                                 | School chemistry                                  |
| potash (K₂O) **show English**                  | ប៉ូតាស (K₂O) (`{{en: potash}}`)              | Native check; potassium carbonate is ប៉ូតាស្យូមកាបូណាត |
| soda (Na₂O) **show English**                   | សូដា (Na₂O) (`{{en: soda}}`)                | Native check; soda ash is សូដាអាស់ (សូដ្យូមកាបូណាត)     |
| lithium (Li₂O), calcium (CaO), magnesium (MgO) | លីចូម (Li₂O), កាល់ស្យូម (CaO), ម៉ាញេស្យូម (MgO)    | School chemistry                                  |
| barium (BaO), strontium (SrO), zinc (ZnO)      | បារ្យូម (BaO), ស្ត្រុងស្យូម (SrO), ស័ង្កសី (ZnO)     | School chemistry                                  |
| lead (PbO)                                     | សំណ (PbO)                                   | Distinct from pencil ខ្មៅដៃ                        |
| iron (Fe₂O₃, Fe₃O₄)                            | ដែក                                        | អុកស៊ីតដែកក្រហម / អុកស៊ីតដែកខ្មៅ                          |
| raw materials                                  | វត្ថុធាតុដើម                                  | Standard                                          |
| feldspar **show English**                      | ហ្វែលស្ប៉ា (`{{en: feldspar}}`)               | Geology / Craft                                   |
| nepheline syenite **show English**             | ណេហ្វេលីនស៊ីយ៉េនីត (`{{en: nepheline syenite}}`) | No source / Native check                          |
| kaolin **show English**                        | កៅឡាំង (`{{en: kaolin}}`)                   | Standard                                          |
| ball clay **show English**                     | ដីឥដ្ឋបាល់ក្លេ (`{{en: ball clay}}`)           | No source / Native check                          |
| bentonite                                      | បេនតូនីត                                     | No source / Native check                          |
| whiting **show English**                       | ម្សៅកាល់ស្យូមកាបូណាត (`{{en: whiting}}`)        | Native check                                      |
| flint **show English**                         | ថ្មហ្វ្លីន (`{{en: flint}}`)                   | No source / Native check                          |
| quartz                                         | ក្វាត (quartz)                              | Geology                                           |
| frit **show English**                          | ហ្វ្រីត (`{{en: frit}}`)                      | No source / Native check                          |
| colorant **show English**                      | សារធាតុពណ៌ (`{{en: colorant}}`)              | Native check                                      |
| stain **show English**                         | ពណ៌ផ្សំរួច (stain) (`{{en: stain}}`)           | No source / Native check                          |
| opacifier, suspender                           | សារធាតុបន្ថែមភាពស្រអាប់, សារធាតុជួយកុំឱ្យរងកករ      | No source / Native check                          |

### 2.3 Clay, ware, kilns, and firing

| English                                                 | Khmer (`km`)                                                 | Status / Notes                       |
| ------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------ |
| clay, clay body **show English**                        | ដីឥដ្ឋ, សាច់ដីឥដ្ឋ (`{{en: clay body}}`)                          | Craft                                |
| pottery, ceramics                                       | កុលាលភាជន៍, គ្រឿងស្មូន                                            | Craft                                |
| pot, ware                                               | ក្អម, ផលិតផលស្មូន, ភាជន៍                                          | Craft                                |
| earthenware **show English**                            | កុលាលភាជន៍ដុតកម្ដៅទាប (`{{en: earthenware}}`)                    | Native check                         |
| stoneware **show English**                              | កុលាលភាជន៍សាច់រឹង (`{{en: stoneware}}`)                          | Native check                         |
| porcelain                                               | ប៉សឺឡែន                                                        | Standard                             |
| greenware **show English**                              | ផលិតផលមិនទាន់ដុត (`{{en: greenware}}`)                           | Native check                         |
| bisque **show English**                                 | ការដុតលើកទីមួយ (bisque) (`{{en: bisque}}`)                      | No source / Native check             |
| glaze firing **show English**                           | ការដុតស្រទាប់រលោង (`{{en: glaze firing}}`)                      | Native check                         |
| once-firing **show English**                            | ការដុតតែម្តង (`{{en: once-firing}}`)                           | Native check                         |
| kiln                                                    | ឡដុត, ឡ                                                       | Craft (never ចង្ក្រានដុតនំ kitchen oven) |
| cone (pyrometric cone) **show English**                 | កោណវាស់កម្ដៅ (`{{en: cone}}`)                                  | No source / Native check             |
| witness cone **show English**                           | កោណសាក្សី (`{{en: witness cone}}`)                             | No source / Native check             |
| cone pack **show English**                              | កញ្ចប់កោណវាស់កម្ដៅ (`{{en: cone pack}}`)                         | No source / Native check             |
| heatwork **show English**                               | បរិមាណកម្ដៅសរុប (`{{en: heatwork}}`)                            | No source / Native check             |
| ramp **show English**                                   | ល្បឿនឡើងចុះកម្ដៅ (`{{en: ramp}}`)                               | No source / Native check             |
| hold (soak) **show English**                            | ការរក្សាកម្ដៅថេរ (`{{en: hold}}`)                              | No source / Native check             |
| kiln sitter **show English**                            | ឧបករណ៍បិទឡដុតដោយកោណ (`{{en: kiln sitter}}`)                     | No source / Native check             |
| candling **show English**                               | ការសម្ងួតយឺតៗក្នុងឡដុត (`{{en: candling}}`)                        | No source / Native check             |
| quartz inversion **show English**                       | ការប្រែទំហំភ្លាមៗនៃក្វាត (`{{en: quartz inversion}}`)             | No source / Native check             |
| oxidation **show English** / reduction **show English** | អុកស៊ីតកម្ម (`{{en: oxidation}}`) / រេដុកម្ម (`{{en: reduction}}`) | School chemistry                     |
| drop-and-hold **show English**                          | ការបន្ថយកម្ដៅហើយរក្សាថេរ (`{{en: drop-and-hold}}`)              | No source / Native check             |

### 2.4 Defects, application, and safety

| English                                                     | Khmer (`km`)                                                                    | Status / Notes                  |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------- |
| glaze fit **show English**                                  | ភាពស៊ីគ្នានៃស្រទាប់រលោងនិងដី (`{{en: glaze fit}}`)                                     | No source / Native check        |
| crazing **show English**                                    | ការប្រេះសរសៃល្អិត (`{{en: crazing}}`)                                              | No source / Native check        |
| shivering **show English**                                  | ការរបកដាច់ជាបន្ទះមុត (`{{en: shivering}}`)                                         | No source / Native check        |
| crawling **show English**                                   | ការរួញផ្ដុំជាដុំៗ (`{{en: crawling}}`)                                                | No source / Native check        |
| pinholing **show English**                                  | រន្ធម្ជុលល្អិតៗ (`{{en: pinholing}}`)                                                | No source / Native check        |
| devitrification **show English**                            | ការកកើតគ្រីស្តាល់ខុសប្រក្រតី (`{{en: devitrification}}`)                                | No source / Native check        |
| dunting **show English**                                    | ការប្រេះបែកដោយសារកម្ដៅ (`{{en: dunting}}`)                                        | No source / Native check        |
| leaching **show English**                                   | ការជ្រាបចេញលោហៈ (`{{en: leaching}}`)                                             | No source / Native check        |
| slurry **show English**                                     | ទឹកល្បាយស្រទាប់រលោង (`{{en: slurry}}`)                                              | No source / Native check        |
| specific gravity (SG) **show English**                      | ទម្ងន់ជាក់លាក់ (SG) (`{{en: specific gravity}}`)                                    | School physics / Native check   |
| thixotropy **show English**                                 | លក្ខណៈរាវពេលកូរ-ខាប់ពេលនៅស្ងៀម (`{{en: thixotropy}}`)                               | No source / Native check        |
| flocculant **show English** / deflocculant **show English** | សារធាតុធ្វើឱ្យខាប់ (`{{en: flocculant}}`) / សារធាតុធ្វើឱ្យរាវ (`{{en: deflocculant}}`) | No source / Native check        |
| wax resist **show English**                                 | ក្រមួនការពារ (`{{en: wax resist}}`)                                               | Native check                    |
| test tile **show English**                                  | បន្ទះសាកល្បង (`{{en: test tile}}`)                                                | Native check                    |
| line blend **show English**                                 | ការលាយជាជួរ (`{{en: line blend}}`)                                               | No source / Native check        |
| respirable crystalline silica **show English**              | ធូលីស៊ីលីកាគ្រីស្តាល់ដែលអាចស្រូបចូលសួត (`{{en: respirable crystalline silica}}`)             | No source / Native check        |
| respirator                                                  | ម៉ាសការពារធូលីពិសេស (respirator)                                                    | Never ម៉ាស៊ីនជំនួយដង្ហើម (ventilator) |
| local exhaust ventilation (LEV) **show English**            | ប្រព័ន្ធបឺតខ្យល់នៅកន្លែងការងារ (`{{en: local exhaust ventilation}}`)                   | No source / Native check        |
| safety data sheet (SDS)                                     | តារាងទិន្នន័យសុវត្ថិភាព (SDS)                                                         | Standard                        |
| food safe **show English**                                  | មានសុវត្ថិភាពសម្រាប់អាហារ (`{{en: food safe}}`)                                      | Native check                    |
| liner glaze **show English**                                | ស្រទាប់រលោងផ្នែកខាងក្នុង (`{{en: liner glaze}}`)                                     | No source / Native check        |

## 3. Never translated

Oxide formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, etc.), cone numbers (`022` to `42`, `06`, `04`, `6`, `SK 6a`), mesh numbers (`80`, `100`, `120`, `325`), international units (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `%`, `ppm`, `kWh`), product/trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`, `Custer Spar`, `Gerstley Borate`, `N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`), `Glazecalc`, `UMF`, `LOI`, `SG`, `HEPA`, `GHS` codes (`H302`, `H360FD`, etc.), `{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `{placeholders}`, and `{#id}` anchors.

## Clay labels (2026-12)

| English                                    | ភាសាខ្មែរ                                                     | Note                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| terra cotta, red earthenware               | ដីដុតក្រហម; កុលាលភាជន៍ដុតកម្ដៅទាបពណ៌ក្រហម                             | Body class; terra cotta as the clay guide's table. Native check.                                   |
| white earthenware                          | កុលាលភាជន៍ដុតកម្ដៅទាបពណ៌ស                                         | Body class, as the clay guide's table.                                                             |
| flameware                                  | ឆ្នាំងដុតភ្លើងផ្ទាល់                                               | Body class, as records/km.json. Native check.                                                      |
| sculpture, raku                            | ចម្លាក់; រ៉ាគុ                                                   | As records/km.json ("Sculpture or raku" → ចម្លាក់ ឬរ៉ាគុ). Native check.                               |
| paper clay                                 | ដីឥដ្ឋលាយក្រដាស                                                 | Body class. No source.                                                                             |
| throwing, handbuilding                     | ការស្មូនលើកង់បង្វិល; ការស្មូនដោយដៃ                                  | Forming methods; throwing as the clay guide. Native check.                                         |
| slip casting, casting slip                 | ការចាក់ពុម្ពដោយទឹកដីឥដ្ឋ; ទឹកដីឥដ្ឋចាក់ពុម្ព                             | "ចាក់ពុម្ព" and slip "ទឹកដីឥដ្ឋ" as the clay file and guide.                                             |
| pressing                                   | ការសង្កត់ពុម្ព                                                   | Forming method (press-moulding). No source.                                                        |
| jiggering, jollying                        | ការស្មូនលើពុម្ពបង្វិល                                              | Forming on a turning mould; one term for both, no English gloss (it shows as a badge). No source.  |
| extruding                                  | ការច្របាច់ចេញ                                                  | As the clay guide and records. Native check.                                                       |
| engobe, terra sigillata                    | Engobe; Terra sigillata                                      | Kept in Latin, as the clay file writes engobe. No source.                                          |
| fire clay                                  | ដីឥដ្ឋធន់ភ្លើង                                                   | As records/km.json.                                                                                |
| stoneware clay, earthenware clay, red clay | ដីឥដ្ឋសម្រាប់កុលាលភាជន៍សាច់រឹង; ដីឥដ្ឋសម្រាប់កុលាលភាជន៍ដុតកម្ដៅទាប; ដីឥដ្ឋក្រហម | Material classes. Native check.                                                                    |
| plasticizer                                | សារធាតុបង្កើនភាពទន់ស្មូន                                          | ភាពទន់ស្មូន (plasticity) as the clay file; chemistry and records too. Native check.                   |
| grog, molochite                            | គ្រាប់ដីគ្រើម; molochite                                         | Grog as `fields.grog`; molochite is a trade name.                                                  |
| kyanite, pyrophyllite, refractory          | គីយ៉ានីត; ពីរ៉ូហ្វីលីត; សារធាតុធន់កម្ដៅ                                  | As records/km.json.                                                                                |
| talc, wollastonite                         | Talc; Wollastonite                                           | Kept in Latin, as records/km.json.                                                                 |
| particle size, finer than 1 µm             | ទំហំភាគល្អិត; ល្អិតជាង 1 µm                                        | Data-sheet headings. Native check.                                                                 |
| dry strength                               | ភាពរឹងពេលស្ងួត                                                  | As records/km.json.                                                                                |
| density of the solids                      | ដង់ស៊ីតេនៃសារធាតុរឹង                                              | Data-sheet heading (g/cm³); ដង់ស៊ីតេ as the root file, សារធាតុរឹង as `vitrification.solidsSg`.          |
| boiling water, ice water                   | ទឹកពុះ; ទឹកលាយទឹកកក                                              | Fit tests: "ពី 300 °F ទៅទឹកលាយទឹកកក (IWCT)". ទឹកកក alone is ice, not ice water. IWCT, BWIW, GBBT kept. |
| pressure cooker, autoclave                 | ឆ្នាំងសម្ពាធ; autoclave                                         | Native check.                                                                                      |
| glaze-body bend test (GBBT)                | តេស្តការកោងនៃស្រទាប់រលោង និងសាច់ដី (GBBT)                          | ការកោង as the clay file's Bow.                                                                     |
| fit result: passed, crazed, shivered       | ជាប់; ប្រេះសរសៃល្អិត; របកដាច់ជាបន្ទះមុត                             | As the clay guide and the clay file's notes.                                                       |
