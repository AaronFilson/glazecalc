# Pulaar: doosiyee binndol e saggitorde (style sheet and glossary)

For translating Glazecalc into **Fula (`ff`, Senegalese Pulaar, Latin script with `ɓ ɗ ƴ ŋ ñ`)** in standard Senegalese Pulaar orthography (`Pulaar`, `dir: 'ltr'`, Unicode **NFC**), anchored for potters in Senegal (`SN`), Mali (`ML`), and Guinea (`GN`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `ff` message, email, and guide follows this page so that a potter meets one consistent term for one concept across the entire app.

**Notice: `plainNotice: true`.** Fula (`ff`) is a `plainNotice` language (`docs/round-18-prep.md`). Machine and AI translation of Pulaar ceramic chemistry and regulatory text has very thin published verification compared with European or East Asian languages, so the notice stays plain, links directly to the English page, and keeps a short reminder visible at the top of every page once dismissed. Keep every technical prose bridge clear and never shorten the notice strings.

**What the sources could and could not give.** Pulaar has well-attested traditional pottery and everyday material terms (**loopal** potter’s clay, **mahoowo potti** / **mahooɓe potti** potter/potters, **loonde** / **looɗe** earthenware water jar, **fayande** / **payane** clay cooking pot, **yiite** fire, **wulde** to heat/fire, **mbulndi** dust, **ndoondi** ash, **njandi** iron, **ndiyam** water, **tooke** poison). However, no online Pulaar ceramics-supply catalogue, glaze-chemistry textbook, pyrometric cone chart, or GHS/SDS terminology was found during Round 18 scoping (`docs/round-18-prep.md`, `docs/round-18-regions.md`). In Senegal, Mali, and Guinea, secondary/university chemistry and ceramic instruction use **French**. Accordingly:

- Attested Pulaar craft, material, and everyday safety words are used directly in standard Senegalese Pulaar Latin orthography (`ñ` for the palatal nasal, never `ɲ`).
- Modern ceramic chemistry, oxide names, UMF/Seger stoichiometry, kiln controllers, pyrometric cones, and GHS/respirator terms are bridged cleanly via **French** (`silice`, `alumine`, `kaolin`, `feldspath`, `fritte`, `émail`, `oxyde`, `cône pyrométrique`, `masque respiratoire`) together with `{{en: ...}}` in guides and `<en>...</en>` in tagged UI messages where `terms.md` marks **show English**.
- Unverified technical terms, UI software conventions, and choices are marked **`Native check`** / **`No source`** below for review by Pulaar-speaking potters.
- **Region (`SN`, `ML`, `GN`):** `docs/round-18-regions.md` verifies:
  - **Senegal (`SN`, home region):** Emergency **`17`** (Police), **`18`** (Fire / Sapeurs-Pompiers), **`15 15`** / **`15`** (SAMU); Poison line **`+221 818 00 15 15`** (CAPS Dakar Fann, WHO-verified); Workplace agency **`DGTSS`**; silica OEL and food-contact table omitted; `shops: []`; currency **`XOF`** (`0` decimals: `1\u00a0235 F CFA`).
  - **Mali (`ML`):** Emergency **`101`** (Police), **`122`** (Protection Civile, noting toll-free `80 00 11 15` / `80 00 12 01` and legacy `15/17/18`); `poison: []`; Workplace **`DNT`**; currency **`XOF`** (`0` decimals).
  - **Guinea (`GN`):** Emergency **`117`** (Police), **`18`** (Fire), **`122`** (Gendarmerie); `poison: []`; Workplace **`IGT`**; currency **`GNF`** (`0` decimals).

## 1. Style sheet

### Script, orthography, and normalization

- **Orthography:** Standard Senegalese Pulaar Latin orthography (`a b ɓ c d ɗ e f g h i j k l m mb n nd ng nj ŋ ñ o p r s t u w y ƴ`, plus long vowels `aa ee ii oo uu`). Write **`ɓ` (`U+0253`), `Ɓ` (`U+0181`), `ɗ` (`U+0257`), `Ɗ` (`U+018A`), `ƴ` (`U+01B4`), `Ƴ` (`U+01B3`), `ŋ` (`U+014B`), `Ŋ` (`U+014A`), `ñ` (`U+00F1`), `Ñ` (`U+00D1`)** cleanly; never substitute plain `b`, `d`, `y`, `n`, or `ny`/`gn` for Pulaar implosives and nasals (`ɓesngu`, `ɓeydude`, `waɗde`, `kaɓirɗe`, `moƴƴude`, `ƴeewtaade`, `ñaamdu`, `ñaw`, `ŋakkere`). Keep precomposed accents in French loanwords (`é`, `è`, `ê`, `à`, `ô`, `ç`).
- **Normalization:** Unicode **NFC** everywhere (`text.normalize('NFC') === text`). No stray zero-width characters (`U+200B`, `U+200C`, `U+200D`).
- **Apostrophe / glottal stop:** Use the typographic apostrophe **`’` (`U+2019`)** for Pulaar glottal stops where needed (`a’a`, `mba’di`) and French elisions (`d’émail`, `l’alumine`), avoiding straight `'` in ICU messages so it never interacts with `{`, `}`, or `#`. Prefer Pulaar genitive `mo` / `e` (`Orton`, `mo Digitalfire`) over possessive `'s`.

### Register, buttons, and syntax

- **Register:** Clear, respectful, plain Senegalese Pulaar addressing one reader with **`a` / `maa` / `ma`** (`Suɓo`, `Naatnu`, `Ɓoorno`, `so a wulii...`). Use inclusive/exclusive **`men` / `min`** where English says "we" (Glazecalc: `Min kollitii`, `Min mbaawaa`). Avoid overly literary or region-locked slang. **Native check**.
- **Buttons and menu commands:** Concise imperative verb (`Mooftu` Save, `Mooftu hono kopye` Save as a copy, `Ɓeydu` Add, `Ittu` Remove, `Momtu` Delete, `Haaytu` Cancel, `Ƴeewto / Yerondir` Compare, `Muul` Print, `Naat` Sign in, `Yaltu` Sign out). **Native check**.
- **Headings, tabs, and field labels:** Noun phrases in sentence case (`Teelte`, `Resooji`, `Kuutorɗe émail`, `Innde kuutorgal:`). Keep colons on field labels where the English has one, without adding a space before `:` (`Innde:` / `Tiitoonde:`).
- **Ongoing actions:** `Ina moofta…`, `Ina itta…`, `Ina nelda…`.
- **Errors:** Clear, direct statements ending with `.` (`Waawaa mooftude.`, `Huunde hesere moƴƴaani.`).
- **Safety modal verbs (never soften or strengthen):**
  - "must" -> **ina foti** / **aɗa foti tigi**
  - "must not" / "never" -> **woto waɗ** / **fotaani** / **haa abada**
  - "should" -> **ina haani** / **ina moƴƴi** (keep "should" distinct from "must" where both appear: **ina haani / ina moƴƴi** vs **ina foti**)
  - "may" (hazard/possibility) -> **ina waawi**
  - "some" (e.g., "may contain some fine quartz") -> **seɗɗa e** / **huunde e** (never soften to "harmless" or strengthen to "much").

### Capitalization and punctuation

- **Capitalization:** Sentence case everywhere (no English Title Case). Languages (`Pulaar`, `Farayse`, `Engele`), days, and months stay lowercase in Pulaar prose except at the start of a sentence (or `Pulaar` / `Farayse` proper language names). Trade names, codes, and abbreviations (`Orton`, `Seger`, `Glazecalc`, `UMF`, `LOI`, `SG`, `GHS`, `SDS`) keep their standard casing.
- **Punctuation:** Standard Latin punctuation (`.`, `,`, `:`, `;`, `?`, `!`) with no space before punctuation marks. Quotations use `“…”` or `"..."` matching the English. Ranges use an en dash `–` without spaces, unit once at the end (`1222–1240 °C`, `cônes 06–04`). Ratios keep unspaced colons (`{ratio}:1`, `0,2:0,8`).

### Numbers, digits, units, and dates (`decimalPoint('ff') === false`)

- **Digits:** ASCII digits **`0–9`** always.
- **Decimals and grouping (CLDR `ff-SN`):**
  - **Decimal comma `,`**: `1,5`, `0,01 g`, `100,086 g`, `3,5 µg/dL`, `SG 1,45` (except inside guide marks `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}`, which MUST remain verbatim with `.`).
  - **Thousands:** 4-digit numbers may stay **ungrouped** (`1222 °C`, `2232 °F`, `1000 g`, `5000 g`); 5-digit and larger numbers use a **non-breaking space `\u00a0`** (`12\u00a0500 g`, `20\u00a0000`, matching CLDR `ff`: `1\u00a0234\u00a0567,89`).
- **Units:** Keep ALL international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `mm`, `cm`, `m³`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `µg/dL`, `µg/mL`, `mg/m³`, `µm`) untouched. Put a space before every unit (`100 g`, `1222 °C`), and **no space before `%`** (`5%`, `15%`, matching CLDR `ff`).
- **Inches and feet:** Use French measurement words **`pouce`** / **`pouces`** (inch/inches) and **`pied`** / **`pieds`** (foot/feet), keeping the metric equivalent in brackets (`18 pouces (46 cm)`, `3 pieds (0,9 m)`).
- **Dates & clock times:** Gregorian dates with CLDR Pulaar month names (`siilo`, `colte`, `mbooy`, `seeɗto`, `duujal`, `korse`, `morso`, `juko`, `siilto`, `yarkomaa`, `jolal`, `bowte`), e.g. `14 yarkomaa 2026`. Always use the **24-hour clock** (`20:00`, `08:00 haa 20:00`). Never turn a written-out number ("two coats") into a digit, and never insert a digit not present in the English (e.g., never `"1 kg"` when English says `"per kg"`).

### Plural forms (CRITICAL: `0 -> one`, `1 -> one`, and `1.5 -> one`)

CLDR `Intl.PluralRules('ff')` has two categories: **`one`** and **`other`**, where **`one` selects `0`, `1`, AND `1.5`** (`0 -> one`, `1 -> one`, `1.5 -> one`, `2 -> other`).

- Every ICU `{arg, plural, ...}` MUST provide both `one {...}` and `other {...}` (even when English provides only `other`, e.g. `confirm.approveAllShown` and `confirm.declineAll`).
- Keep `=0 {...}` and `=1 {...}` wherever the English already has them.
- **CRITICAL (`plural_one_tests.ts` / `i18n-check.mjs`):** Whenever the English `one {...}` branch omits `#` (meaning strictly `1`, e.g., `"your passkey"`, `"the material"`, `"A number"`) and has no `=0`, you **MUST put explicit `=1 {...}` BEFORE `one {# ...}`** and ensure `one {...}` uses `#` (or plural-safe wording for `0` and `1.5`). Example:

```text
{count, plural, =1 {Ngam ñifde ɗum, ittu passkey maa les Passkeys, dow.} one {Ngam ñifde ɗum, ittu passkeys maa # les Passkeys, dow.} other {Ngam ñifde ɗum, ittu passkeys maa # les Passkeys, dow.}}
```

Pulaar nouns change suffix/class between singular and plural (e.g., `kuutorgal` / `kuutorɗe`, `resoo` / `resooji`, `ñalawma` / `balɗe`, `baylital` / `baylite`, `binndol` / `binndi`, `loonde` / `looɗe`), so use the singular in `=1` / `one` with `#` (since `1` and `0` often take singular or plural in Pulaar depending on `one` vs `other`) and the plural noun in `other`.

### Cones and the unity formula

- **Orton cones:** `cône Orton` (`cône 6`, `cône 06`, always keeping the leading zero: "cone 06" -> `cône 06`). "fire to cone 6" -> `wulde haa cône 6`. **SK cones:** `cône SK` (`SK 6a`, `SK 8`). Never convert Seger/SK numbers to Orton numbers.
- **Unity formula:** `formule de Seger (UMF)` or `formule unitaire (UMF)` at first use, then `UMF` / `formule unitaire`. Short UI labels: `Formule unitaire` / `UMF:`. Keep `UMF`, `LOI`, `SG` as Latin abbreviations.

### Guide titles (exact match across all 22 files)

| Key                        | English                                   | Pulaar (`ff`)                                     | Status       |
| -------------------------- | ----------------------------------------- | ------------------------------------------------- | ------------ |
| `glazingBasics`            | Glazing from first principles             | Ekkitaade émail gila e tuugnorde                  | Native check |
| `makingAGlaze`             | How to make a glaze                       | No émail waɗirtee                                 | Native check |
| `safeMixing`               | Safe mixing and ventilation               | Jillude e hisnaade e henndu moƴƴu                 | Native check |
| `homeSafety`               | Don't poison your family                  | Hoto tooke ɓesngu maa                             | Native check |
| `firing`                   | Firing a basic kiln                       | Wulde e four mo alaa caɗeele                      | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | Jannginde hiisa émail                             | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | Janngu e ekkol émail mo alaa njoɓdi mo John Britt | Native check |

The `homeSafety` title keeps the English's direct imperative warning, never softened.

### Pitfalls

- **loopal** vs **leydi**: `leydi` means land/soil/ground in general. Always say **loopal** (or **loopal potti**) for potter's clay, never bare `leydi` where garden soil could be meant.
- **bulu / plomb**: lead (Pb). Always write **plomb (Pb)** or **bulu (plomb, Pb)** on first use in safety/chemistry contexts so it is unmistakably the toxic metal.
- **silice** vs **silicium** vs **silicone**: `silice` is silicon dioxide (SiO₂); `silicium` is the chemical element silicon (Si); `silicone` is the synthetic rubber. Never mix them.
- **kaatane** vs **four**: `kaatane` is a cooking hearth/stove; use **four** (or **four kaɓirɗe loopal**) for a ceramic kiln so no reader confuses it with a kitchen stove.
- **pentir / noone** vs **émail**: `pentir` or `noone` is paint or colour, never glaze. Glaze is **émail** (with gloss `cuuɗol wer` at first use).
- **mbulndi** vs **ndoondi**: clarify **mbulndi / poussière** for airborne mineral dust and **ndoondi leɗɗe** (wood ash) / **ndoondi giƴe** (bone ash) for ash.
- **masque respiratoire** vs **respirateur**: never write `respirateur` alone (which means a hospital ventilator in French); write **masque respiratoire (respirator)**.
- **kuutorgal / kuutorɗe**: used for raw materials (`kuutorɗe émail`). Keep **kaɓirɗe golle** for tools/equipment.

## 2. Glossary

Rows marked **show English** take `<en>...</en>` in tagged UI messages and `{{en: ...}}` in guides at first use in each section. Every unverified technical term is marked **No source / Native check**.

### 2.1 Glaze and its chemistry

| English                                         | Pulaar (`ff`)                                                     | Notes                                                       |
| ----------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------- |
| glaze **show English**                          | émail (cuuɗol wer); waɗde émail                                   | French bridge; never `pentir`/`noone`. **Native check**.    |
| glass former **show English**                   | vitrifiant (baɗoowo wer)                                          | No source, **Native check**.                                |
| flux **show English**                           | fondant (ɓoosnoowo)                                               | French bridge; **Native check**.                            |
| stabilizer **show English**                     | stabilisant (tiiɗnoowo)                                           | French bridge; **Native check**.                            |
| oxide                                           | oxyde                                                             | French chemistry; formulas kept verbatim.                   |
| R₂O and RO                                      | R₂O e RO                                                          | Symbols kept verbatim.                                      |
| alkali, alkaline                                | alcali, alcalin                                                   | French chemistry.                                           |
| unity molecular formula (UMF) **show English**  | formule unitaire (UMF) / formule de Seger                         | Short UI: `Formule unitaire`, `UMF:`. **Native check**.     |
| unity                                           | e gootal (unité, fotde 1)                                         | `en unité` -> `fotndaa e 1`. **Native check**.              |
| limit formula (target formula) **show English** | formule limite / formule cible                                    | Keep distinct from legal exposure limits. **Native check**. |
| silica to alumina ratio **show English**        | rapport silice/alumine                                            | French bridge; `{ratio}:1`. **Native check**.               |
| flux balance                                    | fotondiral fondants                                               | **Native check**.                                           |
| oxide analysis (chemical analysis)              | analyse oxydes / analyse chimique                                 | French chemistry.                                           |
| formula (raw, fired)                            | formule (kecco / ko adii wulde; caggal wulde)                     | **Native check**.                                           |
| loss on ignition (LOI) **show English**         | perte au feu (LOI)                                                | Keep `LOI` abbreviation. **Native check**.                  |
| mole                                            | mole                                                              | French chemistry (`mol`).                                   |
| molecular weight                                | teddeendi mole (masse molaire)                                    | French chemistry. **Native check**.                         |
| equivalent weight, fired weight                 | teddeendi équivalent, teddeendi caggal wulde                      | **Native check**.                                           |
| melt (noun)                                     | émail ɓoosiɗo (bain en fusion)                                    | Never `bain` (the slurry). **Native check**.                |
| thermal expansion **show English**              | dilatation thermique                                              | French physics/chemistry.                                   |
| stiff, fluid, runny (viscosity)                 | tiiɗɗo (visqueux), neewɗo (fluide), ina ilna (coulant)            | **Native check**.                                           |
| raw, fired                                      | kecco (cru), wulaaɗo (cuit)                                       | Not uncooked food; **Native check**.                        |
| gloss, satin, matte                             | jalboowo (brillant), satiné, mat (jalbataa)                       | **Native check**.                                           |
| opaque, transparent, translucent, clear         | opaque (suuɗoowo), transparente (yaltinoowo), translucide, laaɓɗo | **Native check**.                                           |
| stable, durable                                 | stable (waylotaako), duumotooɗo (résistant)                       | **Native check**.                                           |
| crystals, crystalline                           | cristaux, cristalline                                             | Keep `silice cristalline` distinct for dust hazard.         |
| boron blue                                      | « bleu de bore »                                                  | Keep quotation marks. **Native check**.                     |
| celadon                                         | céladon                                                           | Loanword.                                                   |
| tenmoku (temmoku)                               | tenmoku (temmoku)                                                 | Loanword.                                                   |

### 2.2 Materials and oxides

| English                                   | Pulaar (`ff`)                                                         | Notes                                          |
| ----------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------- |
| silica (SiO₂) **show English**            | silice (SiO₂)                                                         | French; never `silicium` (Si) or `silicone`.   |
| alumina (Al₂O₃)                           | alumine (Al₂O₃)                                                       | Formal: `oxyde d’aluminium`.                   |
| boron (B₂O₃)                              | bore (B₂O₃)                                                           | Formal: `oxyde borique`.                       |
| potash (K₂O) **show English**             | potasse (K₂O)                                                         | Distinct from `carbonate de potassium`.        |
| soda (Na₂O) **show English**              | soude (Na₂O)                                                          | Distinct from `carbonate de soude` (soda ash). |
| lithium (Li₂O)                            | lithium (Li₂O)                                                        | French chemistry.                              |
| calcium, lime (CaO)                       | calcium, chaux (CaO)                                                  | Not the fruit (`limoŋ`).                       |
| magnesium, magnesia (MgO)                 | magnésium, magnésie (MgO)                                             | French chemistry.                              |
| barium (BaO), barium carbonate            | baryum (BaO), carbonate de baryum                                     | Toxic in raw carbonate form.                   |
| strontium (SrO)                           | strontium (SrO)                                                       | Less toxic stand-in for barium.                |
| zinc (ZnO), zinc oxide                    | zinc (ZnO), oxyde de zinc                                             | French chemistry.                              |
| lead (PbO)                                | plomb (PbO) / oxyde de plomb                                          | Keep `(Pb)` clear in safety contexts.          |
| iron (red, black iron oxide)              | njandi (fer), oxyde njandi boɗeejo / ɓaleejo                          | Attested `njandi` (iron).                      |
| titanium, titania (TiO₂)                  | titane, dioxyde de titane (TiO₂)                                      | French chemistry.                              |
| raw materials (materials)                 | kuutorɗe keccuɗe / kuutorɗe émail                                     | UI tab/column `Kuutorɗe`. **Native check**.    |
| feldspar (spar) **show English**          | feldspath                                                             | French geology.                                |
| nepheline syenite **show English**        | néphéline syénite                                                     | French geology.                                |
| Cornish stone                             | Cornish stone                                                         | Trade/mineral name kept.                       |
| kaolin **show English**                   | kaolin                                                                | French geology/ceramics.                       |
| calcined                                  | calciné (wulaaɗo ko adii)                                             | **Native check**.                              |
| ball clay **show English**                | ball clay (loopal neewngal)                                           | Loan + gloss. **Native check**.                |
| bentonite                                 | bentonite                                                             | Mineral name.                                  |
| slip clay                                 | loopal ɓoosoowal (argile fusible)                                     | **Native check**.                              |
| whiting **show English**                  | blanc de Meudon / carbonate de calcium (whiting)                      | **Native check**.                              |
| dolomite, talc                            | dolomite, talc                                                        | Mineral names.                                 |
| wollastonite                              | wollastonite                                                          | Mineral name.                                  |
| flint **show English**                    | silex (flint)                                                         | French + English bridge.                       |
| quartz                                    | quartz                                                                | Mineral name.                                  |
| frit **show English**                     | fritte                                                                | French ceramics.                               |
| raw borates (borax, colemanite, ulexite)  | borates keccuɗi (borax, colémanite, ulexite)                          | **Native check**.                              |
| soda ash, bone ash, wood ash              | carbonate de soude (soda ash), ndoondi giƴe (bone ash), ndoondi leɗɗe | Attested `ndoondi` (ash).                      |
| colorant **show English**                 | colorant (nokku-noone)                                                | French + Pulaar gloss. **Native check**.       |
| stain **show English**                    | stain (colorant wulaaɗo ko adii)                                      | Never `tuundi` (spot/dirt). **Native check**.  |
| cobalt, copper, chrome, manganese, nickel | cobalt, cuivre, chrome, manganèse, nickel                             | French chemistry.                              |
| rutile, opacifier, zircon, suspender      | rutile, opacifiant, zircon, agent de suspension                       | French ceramics. **Native check**.             |
| refractory                                | réfractaire (daɗoowo yiite)                                           | **Native check**.                              |

### 2.3 Clay, ware and firing stages

| English                               | Pulaar (`ff`)                                                   | Notes                                  |
| ------------------------------------- | --------------------------------------------------------------- | -------------------------------------- |
| clay body (body) **show English**     | loopal (pâte céramique)                                         | Attested `loopal`. **Native check**.   |
| ware (pot, piece)                     | loonde / kaɓirɗe loopal, huunde                                 | Attested `loonde` (pl. `looɗe`).       |
| functional ware                       | looɗe ñaamdu e njaram                                           | **Native check**.                      |
| earthenware **show English**          | faïence (kaɓirɗe loopal nguleeki famɗundi)                      | French ceramics. **Native check**.     |
| stoneware **show English**            | grès (kaɓirɗe loopal nguleeki mawndi)                           | French ceramics. **Native check**.     |
| porcelain                             | porcelaine                                                      | French ceramics.                       |
| vitreous, porous                      | vitrifié (hono wer), ina waɗi guli (poreux)                     | **Native check**.                      |
| greenware **show English**            | kaɓirɗe loopal keccuɗe (wulaaka taw)                            | Not green in colour. **Native check**. |
| leather-hard, bone dry                | tiiɗɗo kono ina ɓuuɓi seeɗa, yoorɗo haa timmi                   | **Native check**.                      |
| bisque (UK: biscuit) **show English** | biscuit (wulde adannde)                                         | French ceramics. **Native check**.     |
| glaze firing **show English**         | wulde émail                                                     | **Native check**.                      |
| once-firing **show English**          | wulde laawol gootol                                             | **Native check**.                      |
| slip, engobe, underglaze              | barbotine (slip), engobe, les émail                             | French ceramics. **Native check**.     |
| foot, low/mid/high fire, raku         | koyngal les (pied), nguleeki famɗundi / hakkunde / mawndi, raku | **Native check**.                      |

### 2.4 Kilns, cones and firing

| English                                                                                | Pulaar (`ff`)                                                        | Notes                                                                    |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| electric / gas / manual kiln                                                           | four kuuraa / gaas / junngo                                          | `four` is standard in SN/ML/GN; distinguish from `kaatane` (cook stove). |
| firing, to fire, load                                                                  | wulde; naatnude e four (charge)                                      | Attested `wulde` (to heat/fire).                                         |
| kiln shelf, element                                                                    | plateau four, résistance four                                        | Never `étagère` or `élément` (chemical). **Native check**.               |
| cone (pyrometric cone) **show English**                                                | cône pyrométrique (cône)                                             | Keep leading zero (`cône 06`).                                           |
| witness cone **show English**                                                          | cône témoin                                                          | French bridge. **Native check**.                                         |
| cone pack **show English**                                                             | trio de cônes (cone pack)                                            | **Native check**.                                                        |
| heatwork **show English**                                                              | golle nguleeki (heatwork)                                            | **Native check**.                                                        |
| heating rate, peak, ramp **show English**, hold **show English**                       | yaawre nguleeki, hoore (pic), rampe, palier (hold)                   | **Native check**.                                                        |
| controller, cone offset                                                                | programmateur, décalage cône (offset)                                | **Native check**.                                                        |
| kiln sitter **show English**, limit timer                                              | kiln sitter, minuterie limite                                        | Keep `kiln sitter` as loan. **Native check**.                            |
| pyrometer, thermocouple, peephole                                                      | pyromètre, thermocouple, wuddere ƴeewirde                            | **Native check**.                                                        |
| vent, downdraft vent, hood vent                                                        | ventilateur four, aspiration les, hotte                              | **Native check**.                                                        |
| candling **show English**, quartz inversion **show English**                           | préchauffage (candling), inversion du quartz                         | **Native check**.                                                        |
| oxidation **show English**, reduction **show English**, drop-and-hold **show English** | oxydation, réduction, jippinde e nanngude (drop-and-hold)            | **Native check**.                                                        |
| kiln wash, stilt, cookie                                                               | enduit plateau (kiln wash), trépied (stilt), disque biscuit (cookie) | **Native check**.                                                        |

### 2.5 Defects and glaze fit

| English                                                             | Pulaar (`ff`)                                                    | Notes                                                           |
| ------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| glaze fit **show English**                                          | fotondiral émail e loopal                                        | **Native check**.                                               |
| crazing **show English**, crackle                                   | tressaillage (diidi pamari), craquelure                          | Not "crazy". **Native check**.                                  |
| shivering **show English**                                          | écaillage (taƴre ɓaleeje belɗe)                                  | Not shivering with cold. **Native check**.                      |
| crawling **show English**                                           | retrait (émail ina mooɓoo nokku gooto)                           | Keep baby crawling distinct in `home-safety`. **Native check**. |
| pinholing **show English**, blistering                              | guli pamari (pinholing), cloques / cratères                      | **Native check**.                                               |
| running, devitrification **show English**, dunting **show English** | ilde (running), dévitrification, fêlure choc thermique (dunting) | **Native check**.                                               |
| leaching **show English**                                           | lixiviation (yaltugol njandi e ñaamdu)                           | **Native check**.                                               |

### 2.6 Making and applying glaze

| English                                                                                              | Pulaar (`ff`)                                                                             | Notes                                                  |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| batch, batch recipe                                                                                  | lot / keewal jillugol (batch), formule batch                                              | **Native check**.                                      |
| scale (weighing), tare                                                                               | balance / peese, tare (ruttinde e zero)                                                   | Distinct from rescaling a recipe (`waylude mawnugol`). |
| slurry **show English**, slake                                                                       | bain d’émail (slurry), woppude ɓuuɓa e ndiyam (slake)                                     | **Native check**.                                      |
| sieve, mesh                                                                                          | tamis / taamoowo, mesh                                                                    | French `tamis` + Pulaar. **Native check**.             |
| specific gravity (SG) **show English**, °Bé                                                          | densité spécifique (SG), degrés Baumé (°Bé)                                               | Keep `SG`. **Native check**.                           |
| thixotropy **show English**, flocculant **show English**, deflocculant **show English**              | thixotropie, floculant, défloculant                                                       | French chemistry. **Native check**.                    |
| dipping, pouring, brushing, spraying                                                                 | muttinde, rufde, wujde e pinceau, fiƴƴude (spraying)                                      | **Native check**.                                      |
| wax resist **show English**, test tile **show English**, line blend **show English**, triaxial blend | cire daɗndude (wax resist), tuile ƴeewndo (test tile), mélange en ligne, mélange triaxial | **Native check**.                                      |

### 2.7 Health and safety

Never soften warnings or change modal verbs (`must` / `should` / `may` / `never`). Keep chemical formulas and GHS codes (`H302`, `H350`, `H360FD`, `GHS08`) verbatim.

| English                                              | Pulaar (`ff`)                                                      | Notes                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------- |
| dust                                                 | mbulndi / poussière                                                | Clarify airborne powder vs ash.             |
| respirable crystalline silica (RCS) **show English** | silice cristalline respirable (RCS)                                | French OSH term. **Native check**.          |
| silicosis, COPD                                      | silicose (ñaw buuli), BPCO (COPD)                                  | French medical. **Native check**.           |
| respirator                                           | masque respiratoire (respirator)                                   | Never bare `respirateur`. **Native check**. |
| poison, toxic, harmful                               | tooke (poison); ina waɗi tooke (toxic); ina waawi gaañde (harmful) | Attested `tooke`. Keep toxic > harmful.     |
| food safe **show English**, lead-free                | ina moƴƴi e ñaamdu (food safe), alaa plomb (lead-free)             | Distinct concepts! **Native check**.        |
| liner glaze **show English**                         | émail nder (liner glaze)                                           | **Native check**.                           |
| local exhaust ventilation (LEV) **show English**     | aspiration nokku golle (LEV)                                       | **Native check**.                           |
| safety data sheet (SDS)                              | ɗereeji kisal (FDS / SDS)                                          | Keep `SDS` clear. **Native check**.         |
| at most / no more than                               | ɓuraani ... / woto ɓuru                                            | Distinct from "less than" (`les ...`).      |
| at least                                             | ko famɗi fof                                                       |                                             |

### 2.8 The app's own words

| English                   | Pulaar (`ff`)                                                         | Notes                                               |
| ------------------------- | --------------------------------------------------------------------- | --------------------------------------------------- |
| recipe, Recipes           | resoo; Resooji                                                        | **Native check**                                    |
| studio notebook           | kaye atelie (carnet d’atelier)                                        | **Native check**                                    |
| Materials, Additives      | Kuutorɗe émail (Kuutorɗe); Ɓeyditte e colorants                       | **Native check**                                    |
| Compare, Settings         | Yerondir; Teelte                                                      | **Native check**                                    |
| Library, Standard         | Bibliyoteek; Standard                                                 | **Native check**                                    |
| My materials              | Kuutorɗe am                                                           | **Native check**                                    |
| Save, Save as a copy      | Mooftu; Mooftu hono kopye                                             | **Native check**                                    |
| Remove, Delete            | Ittu; Momtu                                                           | **Native check**                                    |
| Cancel, Sign in, Sign out | Haaytu; Naat; Yaltu                                                   | **Native check**                                    |
| Trial, Trash              | Ƴeewndo (Trial); Corbeille                                            | Never "guest".                                      |
| Translation notice        | "Ndee hello firaama gila e Engele e ballal AI..." (plainNotice: true) | Keep full English-bridge notice verbatim in intent. |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `R₂O`, `RO`), cone numbers (`022` to `42`), mesh numbers (`80`, `325 mesh`), unit symbols (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `lb`, `oz`, `%`, `ppm`, `mg/m³`, `kWh`), codes and standards (`N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`, `EN 149`, `HEPA`, `Class M`, `ASTM C738`, `ISO 6486`, `84/500/EEC` / `84/500/CEE`, `(EU) 2017/2398`, `H360FD`, `GHS08`), trade names (`Ferro 3134`, `Custer Spar`, `Gerstley Borate`, `Orton`, `Seger`, `Skutt`, `Dawson`, `Glazecalc`), placeholders (`{name}`, `{count}`), tags (`<settings>`, `<en>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `:::orton`, `::poison-lines`).

## Clay labels (2026-12)

| English                                         | Pulaar (`ff`)                                 | Note                                                                                                                                                                                                                                                          |
| ----------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| water of plasticity                             | ndiyam plasticité                             | As `materialSheet` and `workspace.waterHeading`. **Native check**.                                                                                                                                                                                            |
| particle size, finer than 1 µm                  | mawnugol gabbe; gabbe ɓurɗe famɗude 1 µm      | As `meta.materialsCompare` and the records. **Native check**.                                                                                                                                                                                                 |
| dry strength                                    | semmbe caggal yoorgol                         | _yoorgol_ (drying) as `sheet.dryingShrinkage`. No source, **Native check**.                                                                                                                                                                                   |
| density of the solids                           | densité geɗe tiiɗɗe                           | _geɗe tiiɗɗe_ (solids) as the records. **Native check**.                                                                                                                                                                                                      |
| terra cotta, red earthenware, white earthenware | terre cuite, faïence boɗeejo, faïence daneejo | French bridge; terre cuite and faïence daneejo as the clay guide. **Native check**.                                                                                                                                                                           |
| red clay                                        | loopal boɗeewal                               | Material class. **Native check**.                                                                                                                                                                                                                             |
| flameware                                       | kaɓirɗe yiite                                 | As the records. No source, **Native check**.                                                                                                                                                                                                                  |
| sculpture                                       | sculpture                                     | French, as the records.                                                                                                                                                                                                                                       |
| paper clay                                      | loopal kaayit                                 | No source, **Native check**.                                                                                                                                                                                                                                  |
| throwing, handbuilding                          | tournage, mahde e juuɗe                       | Tournage as the clay guide. **Native check**.                                                                                                                                                                                                                 |
| slip casting, pressing, extruding               | coulage barbotine, estampage, extrusion       | French bridge; the clay guide writes "extrudées", "coulées". **Native check**.                                                                                                                                                                                |
| jiggering, jollying                             | calibrage                                     | French bridge; covers both. **Native check**.                                                                                                                                                                                                                 |
| casting slip                                    | barbotine de coulage                          | As the chemistry, the records and `vitrification.*`.                                                                                                                                                                                                          |
| terra sigillata                                 | terre sigillée                                | French bridge. **Native check**.                                                                                                                                                                                                                              |
| fire clay                                       | argile réfractaire                            | French bridge, as 2.2 refractory and the records. **Native check**.                                                                                                                                                                                           |
| plasticizer                                     | plastifiant                                   | As the chemistry and the records.                                                                                                                                                                                                                             |
| grog                                            | chamotte                                      | As `fields.grog`.                                                                                                                                                                                                                                             |
| ice water                                       | ndiyam glaas                                  | As the clay guide. **Native check**.                                                                                                                                                                                                                          |
| boiling water                                   | ndiyam wulɗam (eau bouillante)                | _ɓuuɓ-_ means wet or cool (`shrinkage.*` "ɓuuɓɗo" = wet), so the boil check is "ƴeewndo ndiyam wulɗam" (boiling-water test). `info.missingCone6`, `recipeFit.warnMissingCone6` (safety pass) and the guide's IWCT line still write _ɓuuɓ-_. **Native check**. |
| pressure cooker                                 | cocotte-minute                                | French. **Native check**.                                                                                                                                                                                                                                     |
| bend test                                       | ƴeewndo flexion                               | French bridge: _kuuɓ-_ is "total" in this file (`retrait kuuɓal`); `vitrification.bowMm` is "Flexion" too.                                                                                                                                                    |
| passed, crazed, shivered (fit result)           | moƴƴii, waɗii tressaillage, waɗii écaillage   | As `recipeFit.warnFoodCrazed` and the clay guide. **Native check**.                                                                                                                                                                                           |
