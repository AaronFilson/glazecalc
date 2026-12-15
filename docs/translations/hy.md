# Հայերեն: ոճական ուղեցույց և բառարան (hy)

For translating Glazecalc into Eastern Armenian (`hy`), in standard written Eastern Armenian (արևելահայերեն, Armenian script `U+0530–058F`, left to right) for potters in Armenia (region `AM`, to be added). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Armenian message and guide follows this page: one Armenian word for one thing. Terms come from Armenian Wikipedia ceramics and chemistry articles, Armenian ceramics craft summaries, and Microsoft Armenian security terminology. Armenia has no online glaze-material supplier catalogue in Armenian that was read here, so most glaze-chemistry, cone, defect, and UI terms rest on general Armenian technical usage and are marked **No source** and **Native check** for an Armenian potter to verify before release.

Main sources, cited below by short name (all read 2026-11-28 via search summaries unless noted):

- **hy.wikipedia**: Armenian Wikipedia articles [Կերամիկա](https://hy.wikipedia.org/wiki/%D4%BF%D5%A5%D6%80%D5%A1%D5%B4%D5%AB%D5%AF%D5%A1), [Ջնարակ](https://hy.wikipedia.org/wiki/%D5%8B%D5%B6%D5%A1%D6%80%D5%A1%D5%AF), [Հախճապակի](https://hy.wikipedia.org/wiki/%D5%80%D5%A1%D5%AD%D5%B3%D5%A1%D5%BA%D5%A1%D5%AF%D5%AB), [Ճենապակի](https://hy.wikipedia.org/wiki/%D5%83%D5%A5%D5%B6%D5%A1%D5%BA%D5%A1%D5%AF%D5%AB), [Սիլիցիում](https://hy.wikipedia.org/wiki/%D5%8D%D5%AB%D5%AC%D5%AB%D6%81%D5%AB%D5%B8%D6%82%D5%B4): ջնարակ, խեցեգործություն, կավ, կաոլին, քվարց, դաշտային սպաթ, սիլիցիումի երկօքսիդ (սիլիկահող), հախճապակի, ճենապակի, տերակոտա, հրակավ, թրծում։
- **Armenian pottery summary**: Armenian ceramics and safety overview ([szvi.biz](https://szvi.biz/), [alnasrmining.com](https://alnasrmining.com/), [lacounty.gov](https://www.lacounty.gov/) summaries): պլաստիկություն, հալանյութ (flux), բիսկվիթային թրծում, ջնարակային թրծում, սիլիկոզ, կապար, կադմիում, շնչառական դիմակ, վառարան։
- **Microsoft**: Microsoft Armenian security pages ([microsoft.com](https://www.microsoft.com/)): երկփուլային / երկգործոն նույնականացում (2FA).
- **CLDR**: Node 24 (`ICU` / `CLDR 48`) verified on 2026-11-28: `Intl.PluralRules('hy')` gives `['one', 'other']` (note `one` covers `0`, `1`, and decimals `< 2` such as `1.5`), decimal comma (`12\u00a0345,6`), `latn` digits (`0–9`).
- **Client font inspection**: `client/styles.scss` and `client/fonts/` read on 2026-11-28 (see Script and fonts below).

Not reached: Armenian ceramic supply shops' bag labels, Armenian National Institute of Standards (SARM / ՀՍՏ) full texts for food-contact ceramics and workplace silica limits, official Armenian GHS/SDS regulations, and a dedicated Armenian software style guide PDF. `AM` region data (emergency numbers 911/103/112, poison line, silica limit) is not yet built in `lib/regions/`. Unattested rows are marked **No source** and **Native check**.

## 1. Style sheet

### Script and fonts

- **Eastern Armenian** in Armenian script (`U+0530–058F`), Unicode NFC. Never mix Western Armenian spelling forms or Russian loanwords where an Eastern Armenian term exists.
- **Font stack note (from `client/styles.scss` and `client/fonts/`, checked 2026-11-28)**: `client/styles.scss` sets `--gc-font: 'Noto Serif Sub', 'Lora Variable', 'Noto Serif Fill', 'Lora Fallback', 'Lora Fallback Noto', Georgia, serif;` and `$gc-script-fonts` currently covers `ja`, `zh-Hans`, `zh-Hant`, `ko`, `th`, `ar`, `ur`, `hi`, `bn`, `mr`, `ne`, `ta`, `te`, `kn`, `ml`, `gu`, `pa`, `or`, `si`, and `am`. There is **no `'hy'` entry in `$gc-script-fonts`**, and `client/fonts/` contains only `noto-nastaliq-urdu`, `noto-sans-ethiopic`, and `noto-serif-sub` (subscripts/superscripts). Neither Lora nor Georgia provides full Armenian coverage across platforms, so `:lang(hy)` currently falls back to the operating system's default Armenian font (for example, `Mshtakan` or `Noto Serif Armenian` / `Noto Sans Armenian` on macOS/Linux, `Sylfaen` or `Segoe UI` on Windows). Before `hy` goes live, add an `'hy'` font stack to `$gc-script-fonts` in `client/styles.scss` (e.g. `'Mshtakan', 'Noto Serif Armenian', 'Noto Sans Armenian', 'Sylfaen'`) and verify rendering in browser screenshot tests.

### Register

Formal, polite plural **դուք** (lower case _դուք_, _ձեր_, _ձեզ_; never informal _դու_, and avoid capital _Դուք_ in general app copy unless addressing a specific user letter-style). Instructions in guides and prompts use the second-person plural imperative («Մաղեք ջնարակը երկու անգամ», «Կրեք շնչառական դիմակ») or impersonal «պետք է» / infinitive.

- **Buttons and menu commands**: **infinitive** (or concise noun/imperative plural; in Armenian software UI, the infinitive is standard and unambiguous: «Պահպանել», «Տպել», «Համեմատել», «Ջնջել», «Չեղարկել», «Մուտք գործել»). **Native check**.
- **Errors**: impersonal statements («Բաղադրատոմսը չի գտնվել։», «Հնարավոր չեղավ պահպանել փոփոխությունները։ Փորձեք կրկին։»).
- **Notices**: «Պահպանված է․ …», «Այս գործողությունը հնարավոր չէ հետարկել։».
- **Should, must, may**: keep them distinct. "must" → **պետք է** / **պարտադիր է** («Պարտադիր է փորձարկել»); "must not" → **չի կարելի** / **արգելվում է**; "should" → **խորհուրդ է տրվում** / **անհրաժեշտ է** / **արժե** («Խորհուրդ է տրվում կրել շնչառական դիմակ»); "may" (possibility/hazard) → **կարող է** («Կարող է պարունակել մանր քվարց»); "may" (permission) → **կարելի է**. "must be tested" means the test must be performed («պետք է փորձարկվի»), not passed. "some" (some fine quartz) → **որոշ քանակությամբ** / **փոքր քանակությամբ** (keeping the hazard sense without calling it negligible).

### Buttons, menus, headings, labels and tabs

- **Buttons**: infinitive («Պահպանել», «Պահպանել որպես պատճեն», «Տպել», «Համեմատել», «Չեղարկել»).
- **Headings, tabs, menus, page titles**: noun or noun phrase («Բաղադրատոմսեր», «Նյութեր», «Կարգավորումներ», «Թրծման մատյաններ», «Ուղեցույցներ»).
- **Field labels**: noun phrase with Latin colon `:` (never Armenian վերջակետ `։`, which is a period) or Armenian միջակետ (`․`, U+058A) — use `:` consistently in UI form labels where English has `:` so it is never misread as a sentence-ending `։` («Նյութի անվանումը:»). **Native check**.
- **Confirmations**: «Պահպանված է: …».

### Capitalisation

Sentence case everywhere (first word and proper names capitalised; no English Title Case): "Fired Weight" → «Քաշը թրծումից հետո». Languages, months, and days are lower case («հայերեն», «հոկտեմբեր»). Trade names keep their English form (`Orton`, `Seger`, `Ferro 3134`, `Kiln-Sitter`, `Glazecalc`).

### Punctuation

- **Sentence end**: Armenian full stop **վերջակետ `։`** (U+0589), never a Latin `.` at the end of a sentence (important: do not confuse ASCII `:` with `։` U+0589!).
- **Clause separator / semicolon**: **բութ `՝`** (U+055D) or **միջակետ `․`** (U+058A) and comma `,` as standard in Eastern Armenian orthography.
- **Question and exclamation**: Armenian question mark **`՞`** (U+055E) placed over the last vowel of the questioned word (e.g. «Ջնջե՞լ բաղադրատոմսը։»), exclamation **`՜`** (U+055C).
- **Quotation marks**: `«…»` (guillemets); keep quotes around `"բորային երկնագույն"` for `"boron blue"`. Never wrap button names in quotes unnecessarily.
- **Dashes and ranges**: en dash `–` without spaces between figures («1222–1240 °C», «կոնուսներ 06–04», «1–3 %»); em dash `—` or `՝` inside sentences.
- **Apostrophes**: Armenian uses `՛` (շեշտ) or no apostrophe; write straight `''` only where README requires (before `{`, `}` or `#`, and in `safety`, `regions`, `records`).
- **Placeholders and trade names**: Armenian case suffixes (`-ը`, `-ի`, `-ից`, `-ում`, `-ով`) cannot attach directly to `{name}`, `{region}`, `{count}`, or trade names without breaking or looking unnatural (`{name}-ը` is forbidden when the ending letter varies). Place an inflected generic Armenian noun before the placeholder or trade name: «{name} բաղադրատոմսը», «{region} տարածաշրջանի համար», «Ferro 3134 ֆրիտան» (or «ֆրիտա Ferro 3134»). Never call `{region}` a country («երկիր»): always say **տարածաշրջան** (Hong Kong is a region, not a country).

### Numbers and units

- **Digits**: ASCII `0–9` only.
- **Decimal separator**: comma `,` («1,5», «0,01 g», «1,45»). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: four-digit numbers ungrouped («1222 °C», «1000 g»); five digits and more grouped with non-breaking space U+00A0 («12\u00a0500 g»). Never a plain space.
- **Units and %**: keep international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`), with a space before them («100 g», «1222 °C», «5 %»).
- **Inches and feet**: **դյույմ** and **ֆուտ**, with metric figure in brackets as in English («2 դյույմ (51 mm)»).
- **Dates**: «14 հոկտեմբերի 2026» (day, genitive month name, year; Gregorian calendar).
- **Time**: 24-hour clock («20:00»). "8pm" → «20:00»; "8 to 5" → «8-ից 17» or «08:00–17:00».

### Plural forms

CLDR in Node 24 (`Intl.PluralRules('hy')`) gives Armenian two cardinal categories: `one` and `other`. **Critical rule**: in CLDR `hy`, `one` covers **`0`, `1`, and decimal numbers less than `2`** (`0`, `0.1`, `0.5`, `1`, `1.5` all select `one`; `2`, `2.5`, `5` select `other`).

| Category | Numbers                       | Example                     |
| -------- | ----------------------------- | --------------------------- |
| `one`    | 0, 1, 0.5, 1.5 … (`i = 0, 1`) | 0 նյութ, 1 նյութ, 1,5 նյութ |
| `other`  | 2, 5, 21, 2,5, 100 …          | 2 նյութ, 5 նյութ, 21 նյութ  |

In Armenian, a noun directly after a numeral stays in the **singular** (`1 նյութ`, `2 նյութ`, `5 նյութ`), and `one` covers `0` and `1.5`! Therefore:

- Always keep `#` in `one` (`{count, plural, one {# նյութ} other {# նյութ}}`).
- Wherever English `one` has **no `#`** (e.g. `"1 material left"` or `"One change"`), add **`=1 {…}`** in Armenian alongside `one {# …}` and `other {# …}` so `0` and `1.5` never display singular-only text! Keep `=0 {…}` where English has it.

### Cones

No Armenian supplier catalogue with cone labels was read; standard geometry word **կոնուս** (or **պիրոմետրիկ կոնուս**) is used here (**Native check**).

- Keep leading zeros intact: «կոնուս 06», «կոնուս 6», «կոնուս 04»; Orton: «Orton կոնուս 6».
- **One number hotter / cooler**: «մեկ համարով ավելի տաք» / «մեկ համարով ավելի սառը» (կոնուս 05-ը ավելի սառն է, քան 04-ը). Never «ավելի բարձր» (higher) or «ավելի ցածր» (lower) for cone numbers.
- **SK cones**: «SK 6a կոնուս», «SK կոնուսներ» (JIS R 8101); never convert SK to Orton or call Orton cones «Զեգերի կոնուս». **Զեգերի կոնուսներ (Seger)** only where English names European Seger cones.

### The unity formula

**Զեգերի բանաձև (UMF)** at first mention on a page, then **Զեգերի բանաձև** / **միասնական մոլեկուլային բանաձև (UMF)** (**No source; Native check** on whether Armenian ceramicists say «Զեգերի բանաձև» or «Սեգերի բանաձև» / «UMF»). Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Armenian has no grammatical gender on nouns, pronouns, or verbs (third-person singular _նա_ covers everyone). Use plural **դուք** or impersonal «պետք է» / «կարելի է» and plural nouns («խեցեգործներ», «կերամիստներ»).

### The reader in the guides

Address the potter in short, clear sentences using second-person plural imperative («Մաղեք ջնարակը երկու անգամ 80 mesh մաղով։») or impersonal instructions. Keep all `{#id}`, `{{…}}`, callout markers, and table rows intact.

### The app's feature names

Keep exact UI names from section 2.8 without quotes. The app's five guides are **ուղեցույց** (pl. **ուղեցույցներ**; e.g., «[Հիմնական վառարանում թրծում] ուղեցույց»). A kiln's or controller's own manual is **շահագործման ձեռնարկ** (or **հրահանգների ձեռնարկ**). Never use **ուղեցույց** for a kiln's manual.

### EU law

Armenia is not an EU member state; `AM` region data is not yet built. Where English names EU directives (`Directive 84/500/EEC`, `Directive (EU) 2017/2398`, `CLP Regulation (EC) No 1272/2008`), describe them plainly in Armenian and keep the numbers exact: «ԵՄ 84/500/EEC դիրեկտիվ», «CLP (EC) No 1272/2008 կանոնակարգ».

### Pitfalls

- **Glaze vs enamel vs varnish**: **ջնարակ** (hy.wikipedia: glaze on ceramics; verb: **ջնարակել**, **ջնարակապատել**; **show English**). Never **էմալ** (enamel on metal) or **լաք** (varnish).
- **Frit vs flux**: **ֆրիտա** (factory glass; **Native check**) vs **հալանյութ** (flux, attested in Armenian pottery summary).
- **Kiln vs oven**: **վառարան** / **թրծման վառարան** (kiln) vs **ջեռոց** / **խոհանոցային ջեռոց** (kitchen oven).
- **Bisque vs raw**: **բիսկվիթային թրծում** / **առաջնային թրծում** (bisque) vs **հում** / **չթրծված** (raw, unfired).
- **Earthenware, stoneware, porcelain, china clay**: **հախճապակի** / **տերակոտա** (earthenware/faience, hy.wikipedia), **քարախեցի (stoneware)** (**Native check**), **ճենապակի** (porcelain, hy.wikipedia). "China clay" is **կաոլին** (սպիտակ կավ), never Չինաստան.
- **Whiting vs lime**: **կավիճ (կալցիումի կարբոնատ)** (whiting, CaCO₃) vs **կիր** (lime, CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **սիլիցիումի երկօքսիդ** / **սիլիկահող** (silica, SiO₂; raw mineral: **քվարց**) vs **սիլիցիում** (element Si, hy.wikipedia) vs **սիլիկոն** (silicone rubber).
- **Respirator vs ventilator**: **շնչառական դիմակ** / **ռեսպիրատոր** (filtering mask) vs **արհեստական շնչառության սարք** (hospital ventilator) / **օդափոխիչ** (fan).
- **Leach test**: **մետաղների լուծազատման (լվացման) փորձարկում** — covers all metals released into food/acid, not only lead and cadmium.
- **Specific gravity (SG)**: **տեսակարար կշիռ (SG)** (relative density, dimensionless ratio such as 1,45, never kg/m³ or g/L). `guides.density.sg` writes «տեսակարար կշիռ {value}».

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Armenian                                                  | Notes                                                            |
| -------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------- |
| glaze                                        | ջնարակ                                                    | **show English**. hy.wikipedia («Ջնարակ»). Verb: ջնարակել.       |
| glass former                                 | ապակեձևիչ                                                 | **show English**. Armenian pottery summary («ապակեձևիչներից»).   |
| flux                                         | հալանյութ                                                 | **show English**. Armenian pottery summary («հալանյութ (flux)»). |
| stabilizer                                   | կայունացուցիչ                                             | **show English**. No source. Native check.                       |
| oxide                                        | օքսիդ                                                     | hy.wikipedia / summary («օքսիդներ»).                             |
| R₂O and RO                                   | R₂O և RO                                                  | Symbols never translated.                                        |
| alkali, alkaline                             | ալկալի; ալկալային                                         | Standard chemistry (R₂O oxides).                                 |
| unity molecular formula (UMF)                | Զեգերի բանաձև (UMF)                                       | **show English**. No source. Native check.                       |
| unity                                        | միավորային բանաձև (միավոր)                                | No source. Native check.                                         |
| limit formula (target formula)               | սահմանային բանաձև (նպատակային բանաձև)                     | **show English**. No source; not a legal limit. Native check.    |
| silica to alumina ratio                      | սիլիցիումի երկօքսիդի և ալյումինի օքսիդի հարաբերակցություն | **show English**. No source. Native check.                       |
| flux balance                                 | հալանյութերի հավասարակշռություն                           | No source. Native check.                                         |
| oxide analysis (analysis, chemical analysis) | օքսիդային վերլուծություն (քիմիական վերլուծություն)        | No source. Native check.                                         |
| formula (raw formula, fired)                 | բանաձև (հում բանաձև, թրծված բանաձև)                       | No source. Native check.                                         |
| loss on ignition (LOI)                       | կորուստ շիկացման ժամանակ (LOI)                            | **show English**. No source. Native check.                       |
| mole                                         | մոլ                                                       | Standard chemistry unit.                                         |
| molecular weight                             | մոլեկուլային զանգված                                      | Standard chemistry term.                                         |
| equivalent weight, fired weight              | համարժեք զանգված; զանգված թրծումից հետո                   | No source. Native check.                                         |
| melt (noun)                                  | հալույթ                                                   | No source. Native check.                                         |
| thermal expansion (expansion)                | ջերմային ընդարձակում                                      | **show English**. Standard physics term.                         |
| stiff, fluid, runny (viscosity)              | թանձր; հոսուն; ջրիկ (մածուցիկություն)                     | No source. Native check.                                         |
| raw, fired                                   | հում (չթրծված); թրծված                                    | hy.wikipedia («թրծելիս»).                                        |
| gloss, satin, matte                          | փայլուն; սատինային; անփայլ (մատ)                          | No source. Native check.                                         |
| opaque, transparent, translucent, clear      | անթափանց; թափանցիկ; կիսաթափանցիկ; անգույն թափանցիկ        | hy.wikipedia («թափանցիկ կամ անթափանց», «լուսաթափանց»).           |
| stable, durable                              | կայուն; դիմացկուն                                         | hy.wikipedia («կայունություն»).                                  |
| crystals, crystalline                        | բյուրեղներ; բյուրեղային                                   | Armenian pottery summary («բյուրեղային»).                        |
| boron blue                                   | «բորային երկնագույն»                                      | Keep quotes. No source. Native check.                            |
| celadon                                      | սելադոն                                                   | Established pottery term. Native check.                          |
| tenmoku (temmoku)                            | տենմոկու                                                  | Japanese loanword. Native check.                                 |

### 2.2 Materials and oxides

| English                                           | Armenian                                              | Notes                                                                |
| ------------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------- |
| silica (SiO₂)                                     | սիլիցիումի երկօքսիդ (սիլիկահող, SiO₂)                 | **show English**. hy.wikipedia («սիլիցիումի երկօքսիդ», «սիլիկահող»). |
| alumina (Al₂O₃)                                   | ալյումինի օքսիդ (կավահող, Al₂O₃)                      | No source. Native check.                                             |
| boron (B₂O₃)                                      | բորի օքսիդ (բոր, B₂O₃)                                | Standard chemistry.                                                  |
| potash (K₂O)                                      | կալիումի օքսիդ (պոտաշ, K₂O)                           | **show English**. Distinguish K₂O from K₂CO₃. Native check.          |
| soda (Na₂O)                                       | նատրիումի օքսիդ (սոդա, Na₂O)                          | **show English**. Distinguish Na₂O from Na₂CO₃. Native check.        |
| lithium (Li₂O)                                    | լիթիումի օքսիդ (լիթիում, Li₂O)                        | Standard chemistry.                                                  |
| calcium, lime (CaO)                               | կալցիում; կալցիումի օքսիդ (CaO)                       | Avoid «կիր» alone for CaO in UMF.                                    |
| magnesium, magnesia (MgO)                         | մագնեզիում; մագնեզիումի օքսիդ (MgO)                   | Standard chemistry.                                                  |
| barium (BaO), barium carbonate                    | բարիում (BaO); բարիումի կարբոնատ                      | Armenian pottery summary («բարիում»).                                |
| strontium (SrO)                                   | ստրոնցիում (SrO)                                      | Standard chemistry.                                                  |
| zinc (ZnO), zinc oxide                            | ցինկ (ZnO); ցինկի օքսիդ                               | Standard chemistry.                                                  |
| lead (PbO)                                        | կապար (PbO)                                           | Armenian pottery summary («կապար»).                                  |
| iron (red iron oxide, black iron oxide)           | երկաթ (երկաթի կարմիր օքսիդ, երկաթի սև օքսիդ)          | Armenian pottery summary («երկաթ»).                                  |
| titanium, titania (TiO₂)                          | տիտան; տիտանի երկօքսիդ (TiO₂)                         | Standard chemistry.                                                  |
| raw materials (materials)                         | հումք (նյութեր)                                       | hy.wikipedia («հումք»).                                              |
| feldspar (spar)                                   | դաշտային սպաթ (ֆելդսպար)                              | **show English**. hy.wikipedia («դաշտային սպաթ»); summary.           |
| potash feldspar, soda feldspar                    | կալիումական դաշտային սպաթ; նատրիումական դաշտային սպաթ | No source. Native check.                                             |
| nepheline syenite                                 | նեֆելինային սիենիտ                                    | **show English**. No source. Native check.                           |
| Cornish stone (Cornwall stone, china stone)       | կոռնուոլյան քար                                       | No source. Native check.                                             |
| kaolin (UK: china clay)                           | կաոլին (ճենապակյա կավ)                                | **show English**. hy.wikipedia («կաոլին»), summary.                  |
| calcined                                          | կալցինացված (շիկացված)                                | No source. Native check.                                             |
| ball clay                                         | գնդակավոր կավ (ball clay)                             | **show English**. No source. Native check.                           |
| bentonite                                         | բենտոնիտ                                              | Standard mineral name.                                               |
| slip clay                                         | ինքնահալվող կավ (շլիքերային կավ)                      | No source. Native check.                                             |
| whiting                                           | կավիճ (կալցիումի կարբոնատ)                            | **show English**. Armenian pottery summary («կավիճ»). Not կիր.       |
| dolomite, talc                                    | դոլոմիտ; տալկ                                         | Standard mineral names.                                              |
| wollastonite                                      | վոլաստոնիտ                                            | Standard mineral name.                                               |
| flint                                             | կայծքար (flint)                                       | **show English**. No source. Native check.                           |
| quartz (free quartz, free silica)                 | քվարց (ազատ քվարց, ազատ սիլիկահող)                    | hy.wikipedia («քվարց»); summary («ազատ սիլիկոնի երկօքսիդ»).          |
| frit                                              | ֆրիտա                                                 | **show English**. No source. Native check.                           |
| raw borates (borax, colemanite, ulexite)          | հում բորատներ (բորաքս, կոլեմանիտ, ուլեքսիտ)           | No source. Native check.                                             |
| soda ash, bone ash, wood ash                      | կալցինացված սոդա; ոսկրամոխիր; փայտամոխիր              | No source. Native check.                                             |
| colorant                                          | գունանյութ                                            | **show English**. Armenian pottery summary («գունանյութեր»).         |
| stain                                             | կերամիկական պիգմենտ (stain)                           | **show English**. No source. Native check.                           |
| cobalt, copper, chrome, manganese, nickel         | կոբալտ; պղինձ; քրոմ; մանգան; նիկել                    | Armenian pottery summary («պղինձ, կոբալտ»).                          |
| rutile                                            | ռուտիլ                                                | Standard mineral name.                                               |
| opacifier                                         | պղտորիչ (անթափանցեցնող հավելանյութ)                   | No source. Native check.                                             |
| zircon                                            | ցիրկոն (ցիրկոնիումի սիլիկատ)                          | Standard mineral name.                                               |
| suspender                                         | կախույթ պահող հավելանյութ                             | No source. Native check.                                             |
| refractory                                        | հրակայուն                                             | Armenian pottery summary («հրակայունություն»).                       |
| softening point, half-sphere point (fusion, flow) | փափկեցման կետ; կիսագնդի կետ (հալում, հոսում)          | No source. Native check.                                             |
| substitute (stand-in, replacement)                | փոխարինող նյութ                                       | No source.                                                           |

### 2.3 Clay, ware and firing stages

| English                         | Armenian                                   | Notes                                           |
| ------------------------------- | ------------------------------------------ | ----------------------------------------------- |
| clay body (body)                | կավային զանգված (թրծազանգված)              | **show English**. hy.wikipedia («թրծազանգված»). |
| ware (pot, piece)               | խեցեղեն (կավե իր, անոթ)                    | hy.wikipedia («խեցեղեն», «կերամիկական իրեր»).   |
| functional ware                 | կիրառական սպասք (ամանեղեն)                 | hy.wikipedia («ամանեղեն»).                      |
| hollowware, flatware            | խոր սպասք; հարթ սպասք                      | No source. Native check.                        |
| earthenware                     | հախճապակի (ցածր թրծման կավ)                | **show English**. hy.wikipedia («Հախճապակի»).   |
| stoneware                       | քարախեցի (stoneware)                       | **show English**. No source. Native check.      |
| porcelain                       | ճենապակի                                   | hy.wikipedia («Ճենապակի»).                      |
| vitreous, vitrification         | ապակենման; թրծաապակեցում                   | hy.wikipedia («ապակենման»).                     |
| porous, porosity                | ծակոտկեն; ծակոտկենություն                  | Armenian pottery summary («ծակոտկենությունը»).  |
| mature, maturity                | հասունացում (թրծման պատրաստի վիճակ)        | No source. Native check.                        |
| plastic, plasticity             | պլաստիկ; պլաստիկություն                    | Armenian pottery summary («պլաստիկությամբ»).    |
| greenware                       | չթրծված իր (հում իր)                       | **show English**. No source. Native check.      |
| leather-hard                    | կաշվեպինդ (կիսաչոր)                        | No source. Native check.                        |
| bone dry                        | լիովին չոր                                 | No source. Native check.                        |
| bisque (UK: biscuit)            | բիսկվիթային թրծում (առաջնային թրծում)      | **show English**. Armenian pottery summary.     |
| glaze firing (UK: glost firing) | ջնարակային թրծում                          | **show English**. Armenian pottery summary.     |
| once-firing (single firing)     | միանվագ թրծում                             | **show English**. No source. Native check.      |
| slip                            | շլիքեր (կավաջուր)                          | No source. Native check.                        |
| engobe                          | անգոբ                                      | Standard pottery term. Native check.            |
| underglaze                      | ենթաջնարակային ներկ                        | No source. Native check.                        |
| foot                            | հատակի եզր (ոտիկ)                          | No source. Native check.                        |
| low fire, mid fire, high fire   | ցածր ջերմաստիճանային, միջին և բարձր թրծում | No source. Native check.                        |
| raku                            | ռակու                                      | Japanese loanword.                              |

### 2.4 Kilns, cones and firing

| English                                                                     | Armenian                                                                        | Notes                                                 |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | էլեկտրական վառարան; գազային վառարան; ձեռքի կառավարմամբ վառարան                  | Armenian pottery summary («վառարան»). Not ջեռոց.      |
| firing, fire (verb), load                                                   | թրծում; թրծել; բեռնում                                                          | hy.wikipedia («թրծում»).                              |
| kiln shelf (shelf)                                                          | վառարանի դարակ                                                                  | No source. Native check.                              |
| element                                                                     | տաքացման տարր (պարույր)                                                         | No source. Native check.                              |
| cone (pyrometric cone)                                                      | պիրոմետրիկ կոնուս (կոնուս)                                                      | **show English**. No source. Native check.            |
| cone number, cone chart                                                     | կոնուսի համար; կոնուսների աղյուսակ                                              | No source. Native check.                              |
| self-supporting, large and small (junior) cones, bars                       | ինքնահեն կոնուսներ; մեծ և փոքր կոնուսներ; ձողեր                                 | No source. Native check.                              |
| witness cone                                                                | հսկիչ կոնուս                                                                    | **show English**. No source. Native check.            |
| cone pack                                                                   | երեք կոնուսների հավաքածու                                                       | **show English**. No source. Native check.            |
| guide cone, firing cone, guard cone                                         | նախազգուշացնող կոնուս; թիրախային կոնուս; պաշտպանիչ կոնուս                       | No source. Native check.                              |
| heatwork                                                                    | ջերմային աշխատանք                                                               | **show English**. No source. Native check.            |
| heating rate (rate, climb), peak                                            | տաքացման արագություն; առավելագույն ջերմաստիճան                                  | No source.                                            |
| ramp                                                                        | տաքացման/սառեցման հատված (ramp)                                                 | **show English**. No source. Native check.            |
| hold (soak)                                                                 | պահում (հնեցում ջերմաստիճանում)                                                 | **show English**. No source. Native check.            |
| schedule (firing schedule, program, preset, segment)                        | թրծման գրաֆիկ (ծրագիր, նախադրված ծրագիր, հատված)                                | No source. Native check.                              |
| controller                                                                  | կարգավորիչ (կոնտրոլեր)                                                          | No source. Native check.                              |
| cone offset (offset)                                                        | կոնուսի շեղում (ճշգրտում)                                                       | No source. Native check.                              |
| kiln sitter (Kiln-Sitter, sitter)                                           | մեխանիկական անջատիչ Kiln-Sitter                                                 | **show English**. No source. Native check.            |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | զգայուն ձող; սեղմիչ; ծանրոց; արձակման թիթեղ; կոնուսի հենարաններ; խողովակ; չափիչ | No source. Native check.                              |
| limit timer                                                                 | սահմանափակող ժամաչափ                                                            | No source.                                            |
| infinite switch (Off, Low, Medium, High)                                    | անաստիճան անջատիչ (Off, Low, Medium, High)                                      | No source. Native check.                              |
| pyrometer, thermocouple                                                     | պիրոմետր; ջերմազույգ                                                            | Standard physics terms.                               |
| peephole (spy hole)                                                         | դիտանցք                                                                         | No source. Native check.                              |
| vent, downdraft vent, hood vent                                             | վառարանի օդափոխություն; ստորին արտածծում; վերին արտածծիչ                        | No source. Native check.                              |
| candling (preheat)                                                          | նախնական չորացում (նախատաքացում)                                                | **show English**. No source. Native check.            |
| burnout                                                                     | օրգանական նյութերի այրում                                                       | No source. Native check.                              |
| red heat, dull red                                                          | կարմիր շիկացում; մուգ կարմիր                                                    | No source. Native check.                              |
| quartz inversion                                                            | քվարցային ինվերսիա                                                              | **show English**. No source. Native check.            |
| oxidation                                                                   | օքսիդացում (օքսիդացնող միջավայր)                                                | **show English**. Standard chemistry.                 |
| reduction                                                                   | վերականգնում (վերականգնող միջավայր)                                             | **show English**. Standard chemistry.                 |
| atmosphere                                                                  | վառարանի մթնոլորտ                                                               | No source. Native check.                              |
| drop-and-hold                                                               | իջեցում և պահում (drop-and-hold)                                                | **show English**. No source. Native check.            |
| slow cooling (slow cool)                                                    | դանդաղ սառեցում                                                                 | hy.wikipedia («սառեցման»).                            |
| underfired, overfired                                                       | թերթրծված; գերթրծված                                                            | No source. Native check.                              |
| kiln wash                                                                   | դարակների պաշտպանիչ ծածկույթ                                                    | No source. Native check.                              |
| stilt                                                                       | եռոտանի հենակ                                                                   | No source. Native check.                              |
| cookie                                                                      | թրծված կավե տակդիր                                                              | No source. Not թխվածքաբլիթ. Native check.             |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Զեգերի կոնուսներ; Ստաֆորդշիրի կոնուսներ; Բուլերսի օղակներ; Հոլդկրոֆտի ձողեր     | Keep proper names. Native check.                      |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | կափույր; առաջնային օդ; երկրորդային օդ; այրիչ; բոցավառիչներ; օդամղիչ             | Firing-log labels. No source. Native check.           |
| Ox Probe                                                                    | թթվածնի տվիչ (Ox Probe)                                                         | Firing-log label. No source. Native check.            |
| Draw Tile                                                                   | հանվող փորձնական սալիկ                                                          | Firing-log label. No source. Native check.            |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | դելտա; ջերմաստիճանների տարբերություն; վերին կոնուսներ; ստորին կոնուսներ         | Firing-log labels. No source. Native check.           |
| Salt, Soda, Sawdust                                                         | աղ; սոդա; թեփ                                                                   | Salt/soda/sawdust labels.                             |
| Ring {n}                                                                    | Օղակ {n}                                                                        | Pyrometric ring reading, not jewellery ring (մատանի). |

### 2.5 Defects and glaze fit

| English                     | Armenian                            | Notes                                      |
| --------------------------- | ----------------------------------- | ------------------------------------------ |
| glaze fit (fit)             | ջնարակի և կավի համապատասխանություն  | **show English**. No source. Native check. |
| defect                      | թերություն (արատ)                   | Standard term.                             |
| crazing (craze)             | մազանոթային ճաքերի ցանց (ցեկ)       | **show English**. No source. Native check. |
| crackle                     | կրակլե                              | Standard decorative term. Native check.    |
| shivering                   | շերտազատում և ճաքճքում (shivering)  | **show English**. No source. Native check. |
| crawling (crawl)            | հավաքում և մերկացում (crawling)     | **show English**. No source. Native check. |
| pinholing (pinholes)        | մանր ծակոտիներ (ասեղնածակեր)        | **show English**. No source. Native check. |
| blistering (blisters)       | փուչիկներ (բշտիկներ)                | No source. Native check.                   |
| running (run, runny)        | հոսում                              | No source. Native check.                   |
| devitrification             | ապաապակեցում (բյուրեղացում)         | **show English**. No source. Native check. |
| dunting                     | ջերմային ճաքում (dunting)           | **show English**. No source. Native check. |
| leaching (leach, leachable) | մետաղների լուծազատում (լվացում)     | **show English**. No source. Native check. |
| specks                      | մանր բծեր (կետեր)                   | No source.                                 |
| milky, clouding             | կաթնագույն; պղտորում                | Standard terms.                            |
| dry, chalky                 | չոր; կավճանման                      | Standard terms.                            |
| breaks (over edges)         | գույնի փոփոխություն եզրերին         | No source. Native check.                   |
| flashing (flash)            | գոլորշիներով գունափոխում (flashing) | No source. Native check.                   |
| thermal shock               | ջերմային հարված                     | Standard physics term.                     |

### 2.6 Making and applying glaze

| English                                | Armenian                                  | Notes                                               |
| -------------------------------------- | ----------------------------------------- | --------------------------------------------------- |
| batch                                  | խմբաքանակ (պատրաստվող չափաբաժին)          | No source. Native check.                            |
| batch recipe                           | կշռային բաղադրատոմս                       | No source. Native check.                            |
| base (base glaze), on top              | հիմնական ջնարակ (հիմք); հիմքի վրայից      | No source. Native check.                            |
| percent, parts (parts by weight)       | տոկոս; մասեր (ըստ քաշի)                   | Standard terms.                                     |
| scale (weighing)                       | կշեռք                                     | Not մասշտաբ (rescaling).                            |
| tare                                   | տարայի զրոյացում                          | Standard lab term.                                  |
| slurry                                 | ջրային կախույթ (ջնարակի լուծույթ)         | **show English**. No source. Native check.          |
| slake                                  | թրջել (առանց խառնելու թողնել ջրում)       | No source. Native check.                            |
| sieve (UK also: lawn)                  | մաղ                                       | Standard term.                                      |
| mesh                                   | մեշ (mesh)                                | Mesh numbers never translated.                      |
| specific gravity (SG)                  | տեսակարար կշիռ (SG)                       | **show English**. Dimensionless ratio, never kg/m³. |
| pint weight                            | պինտայի քաշ (բրիտանական պինտա)            | Historical UK unit; 568 ml.                         |
| degrees Baumé (°Bé), hydrometer        | Բոմեի աստիճաններ (°Bé); արեոմետր          | Standard physics terms.                             |
| density (glaze density)                | ջնարակի խտություն                         | Standard term.                                      |
| thixotropy (thixotropic, gelled)       | թիքսոտրոպիա (թիքսոտրոպ, դոնդողանման)      | **show English**. Standard rheology. Native check.  |
| flocculant (flocculate)                | ֆլոկուլյանտ (մակարդիչ)                    | **show English**. Standard chemistry. Native check. |
| deflocculant                           | դեֆլոկուլյանտ (հեղուկացնող հավելանյութ)   | **show English**. Standard chemistry. Native check. |
| Epsom salts                            | մագնեզիումի սուլֆատ (անգլիական աղ)        | Standard chemical name.                             |
| CMC gum (gum, binder, brushing medium) | ԿՄՑ սոսինձ (CMC, կապակցող նյութ)          | Keep CMC. Native check.                             |
| suspension, settle, hard-panning       | կախույթ; նստվածք; հատակում կարծր նստել    | No source. Native check.                            |
| dipping, pouring, brushing, spraying   | ընկղմում; լցնում; վրձնով քսում; փոշեցրում | No source. Native check.                            |
| coat (coating)                         | շերտ (ծածկույթ)                           | hy.wikipedia («շերտ»).                              |
| wax resist                             | մոմային պաշտպանիչ շերտ (մոմապատում)       | **show English**. No source. Native check.          |
| test tile                              | փորձնական սալիկ                           | **show English**. No source. Native check.          |
| line blend                             | գծային փորձաշար                           | **show English**. No source. Native check.          |
| triaxial blend                         | եռակողմ փորձաշար                          | No source. Native check.                            |
| lot number                             | խմբաքանակի համար                          | Standard term.                                      |
| technical data sheet (TDS)             | տեխնիկական տվյալների թերթիկ (TDS)         | Distinct from անվտանգության անձնագիր (SDS).         |

### 2.7 Health and safety

| English                                                | Armenian                                                           | Notes                                                             |
| ------------------------------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| dust                                                   | փոշի                                                               | Armenian pottery summary («փոշին»).                               |
| respirable crystalline silica (RCS)                    | ներշնչվող բյուրեղային սիլիցիումի երկօքսիդ (RCS)                    | **show English**. Summary («բյուրեղային սիլիցիումի փոշի»).        |
| crystalline silica, amorphous silica, cristobalite     | բյուրեղային սիլիկահող; ամորֆ սիլիկահող; կրիստոբալիտ                | Standard mineralogy. Native check.                                |
| silicosis, COPD                                        | սիլիկոզ; թոքերի քրոնիկ օբստրուկտիվ հիվանդություն (ԹՔՕՀ / COPD)     | Armenian pottery summary («Սիլիկոզ»).                             |
| exposure limit, action level                           | սահմանային թույլատրելի կոնցենտրացիա (ՍԹԿ); գործողության շեմ        | Standard occupational health. Native check.                       |
| respirator                                             | շնչառական դիմակ (ռեսպիրատոր)                                       | Armenian pottery summary («շնչառական դիմակներ»).                  |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                      | Never translated.                                                 |
| half mask, powered respirator (PAPR)                   | կիսադիմակ; օդամղիչով շնչառական դիմակ (PAPR)                        | No source. Native check.                                          |
| fit test                                               | դիմակի հարմարեցման (հերմետիկության) ստուգում                       | No source. Native check.                                          |
| HEPA vacuum (dust Class M)                             | HEPA զտիչով փոշեկուլ (փոշու դաս Class M)                           | Keep HEPA and Class M.                                            |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | խոնավ մաքրում; չոր ավլում                                          | Armenian pottery summary («խոնավ եղանակով մաքրել»).               |
| local exhaust ventilation (LEV)                        | տեղային արտածծող օդափոխություն                                     | **show English**. No source. Native check.                        |
| make-up air                                            | ներհոսող թարմ օդ                                                   | Standard HVAC term.                                               |
| spray booth (water-backed booth), overspray            | փոշեցրման խցիկ (ջրային վարագույրով); ավելորդ փոշեցրում             | No source. Native check.                                          |
| fumes (kiln fumes)                                     | գոլորշիներ և գազեր (վառարանի գազեր)                                | Armenian pottery summary («գոլորշիներից»).                        |
| carbon monoxide (CO), CO alarm                         | շմոլ գազ (CO); շմոլ գազի տվիչ                                      | Standard Armenian term.                                           |
| metal fume fever, manganism                            | մետաղական գոլորշիների տենդ; մանգանիզմ                              | Standard medical terms. Native check.                             |
| safety data sheet (SDS; older: MSDS)                   | անվտանգության տվյալների թերթիկ (անվտանգության անձնագիր, SDS)       | Standard term. Native check.                                      |
| GHS, pictogram, signal word, hazard statement          | GHS; վտանգի նշան; ազդանշանային բառ; վտանգի հայտարարություն         | No source. Native check.                                          |
| Not classified                                         | Չի դասակարգվում                                                    | Standard GHS wording.                                             |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC խումբ 1, 2A, 2B, 3 (քաղցկեղածին)                              | Keep IARC and group numbers.                                      |
| toxic, harmful                                         | թունավոր; վնասակար                                                 | Keep hazard levels distinct.                                      |
| soluble, insoluble, slightly soluble                   | լուծելի; անլուծելի; թույլ լուծելի                                  | Standard chemistry.                                               |
| swallow (ingestion), breathe in (inhalation)           | կուլ տալ; ներշնչել                                                 | Armenian pottery summary («շնչելիս»).                             |
| acute, chronic                                         | սուր; քրոնիկ                                                       | Armenian pottery summary («քրոնիկական»).                          |
| poison centre (poison line, poison control)            | թունավորումների կենտրոն (թունավորումների օգնության գիծ)            | No AM poison centre verified yet; keep generic wording.           |
| blood lead test, blood lead reference value            | արյան մեջ կապարի ստուգում; արյան մեջ կապարի հղումային արժեք        | No source. Native check.                                          |
| lead-free (leadless)                                   | առանց կապարի (անկապար)                                             | Standard term.                                                    |
| food safe (food-safe)                                  | անվտանգ սննդի հետ շփման համար                                      | **show English**. Armenian pottery summary («սննդի հետ շփվելիս»). |
| leach test (laboratory leach test, metal release test) | մետաղների լուծազատման լաբորատոր փորձարկում                         | Covers all metals released, not only Pb/Cd.                       |
| liner glaze                                            | ներքին պաշտպանիչ ջնարակ                                            | **show English**. No source. Native check.                        |
| contact dermatitis, barrier cream                      | կոնտակտային դերմատիտ; պաշտպանիչ քսուք                              | Standard medical terms.                                           |
| infrared (IR), IR-rated welding glasses, shade 3       | ինֆրակարմիր ճառագայթում (IR); IR զտիչով եռակցման ակնոց, աստիճան 3  | Standard safety terms. Native check.                              |
| combustible, clearance, dedicated circuit              | դյուրավառ (այրվող); անվտանգ հեռավորություն; առանձին էլեկտրական գիծ | Standard safety terms.                                            |

### 2.8 The app's own words

| English                                                                                | Armenian                                                                                            | Notes                                       |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| recipe (Recipes)                                                                       | բաղադրատոմս (Բաղադրատոմսեր)                                                                         | Standard term.                              |
| studio notebook (notebook)                                                             | արհեստանոցի տետր (տետր)                                                                             | No source. Native check.                    |
| material (Materials)                                                                   | նյութ (Նյութեր)                                                                                     |                                             |
| My materials                                                                           | Իմ նյութերը                                                                                         |                                             |
| Standard (standard materials)                                                          | Ստանդարտ (ստանդարտ նյութեր)                                                                         |                                             |
| library                                                                                | նյութերի շտեմարան                                                                                   | Built-in list, not գրադարան (book library). |
| additive (Additives)                                                                   | հավելանյութ (Հավելանյութեր)                                                                         |                                             |
| amount (Amount)                                                                        | քանակ (Քանակ)                                                                                       |                                             |
| Share                                                                                  | Բաժին                                                                                               | % of batch, not sharing with others.        |
| To percent, To parts, Scale to a batch, Scale                                          | Տոկոսների վերածել; Մասերի վերածել; Հաշվել ըստ խմբաքանակի; Մասշտաբավորել                             |                                             |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Խմբաքանակի չափ; կշռման ցանկ; Կշռել՝; Կշռել; Կշռված; Աճող հանրագումար; Ընդամենը                      | Native check.                               |
| Unity formula (Unity)                                                                  | Զեգերի բանաձև (Միավոր)                                                                              |                                             |
| Wildcards                                                                              | Այլ օքսիդներ                                                                                        | Colorants/opacifiers column.                |
| Compare                                                                                | Համեմատել                                                                                           |                                             |
| Save, Save and add next recipe, Save as a copy, Print                                  | Պահպանել; Պահպանել և ավելացնել հաջորդը; Պահպանել որպես պատճեն; Տպել                                 |                                             |
| swap (Try modern materials and compare, Undo the swap)                                 | փոխարինում (Փորձել ժամանակակից նյութեր և համեմատել; Հետարկել փոխարինումը)                           |                                             |
| like for like, gram for gram, one for one, pound for pound                             | մեկը մեկի դիմաց; գրամ առ գրամ; ֆունտ առ ֆունտ                                                       |                                             |
| Suggest amounts and compare                                                            | Առաջարկել քանակներ և համեմատել                                                                      |                                             |
| Replace lead (Replace lead and compare)                                                | Փոխարինել կապարը (Փոխարինել կապարը և համեմատել)                                                     |                                             |
| Match with what I have (Match and compare)                                             | Հարմարեցնել եղածին (Համապատասխանեցնել և համեմատել)                                                  |                                             |
| materials on hand (the shelf)                                                          | առկա նյութեր (դարակ)                                                                                | Figurative shelf, not kiln shelf.           |
| Materials to try, Must use                                                             | Նյութեր՝ փորձարկման համար; Պարտադիր օգտագործել                                                      |                                             |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Հանել; Թույլատրել ավելի; Ավելացնել; Օգտագործել փոխարենը; Վերահաշվարկել; Ինչին ուշադրություն դարձնել |                                             |
| Discontinued, Hard to get, Historical                                                  | Արտադրությունից հանված; Դժվար գտնելի; Պատմական                                                      |                                             |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Օգտագործել փոխարենը; Նման; Փոխարինում է; Նաև կոչվում է; Արտադրող; Վտանգներ                          |                                             |
| Kind (All kinds)                                                                       | Տեսակ (Բոլոր տեսակները)                                                                             |                                             |
| Sold in, Where you work                                                                | Վաճառվում է; Որտեղ եք աշխատում                                                                      |                                             |
| Firing logs (firing record)                                                            | Թրծման մատյաններ (թրծման գրանցում)                                                                  |                                             |
| field, row                                                                             | դաշտ; տող                                                                                           |                                             |
| trial (Your trial, Try it now, Discard trial)                                          | փորձնական օգտագործում (Ձեր փորձնական շրջանը; Փորձել հիմա; Հեռացնել փորձնական տվյալները)             |                                             |
| Typing amounts                                                                         | Թվերի մուտքագրում                                                                                   |                                             |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Թրծում (Orton կոնուսներով; Ըստ ջերմաստիճանի՝ որպես կարգավորիչի ծրագիր)                              |                                             |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Ջնարակի խտություն (Տեսակարար կշիռ; Բոմեի աստիճաններ; Պինտայի քաշ)                                   |                                             |
| Light or dark, Colors                                                                  | Լուսավոր կամ մուգ; Գույներ                                                                          |                                             |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Խմբաքանակի կշռի միավորներ (Գրամներ; Ֆունտ և ունցիա); Գրամներ տպվող ցանկում                          |                                             |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Կապար (Անջատված; Միացված; Միացնել կապարը; Պահել անջատված)                                           |                                             |
| English terms (Show the English after key terms)                                       | Անգլերեն եզրույթներ (Ցույց տալ անգլերենը հիմնական եզրույթներից հետո)                                |                                             |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Թարգմանության ծանուցում (Այս թարգմանության մասին; Առաջարկել ուղղում; Կարդալ անգլերեն)               |                                             |
| Trash                                                                                  | Աղբաման                                                                                             |                                             |
| Remove (Yes, remove), Delete my account                                                | Հեռացնել (Այո, հեռացնել); Ջնջել իմ հաշիվը                                                           |                                             |

### 2.9 Signing in

| English           | Armenian                   | Notes                                     |
| ----------------- | -------------------------- | ----------------------------------------- |
| two-step sign-in  | երկփուլային նույնականացում | Microsoft («Երկփուլային նույնականացում»). |
| authenticator app | նույնականացման հավելված    | Standard Armenian UI. Native check.       |
| setup key         | կարգավորման բանալի         | No source. Native check.                  |
| QR code           | QR կոդ                     | Standard UI.                              |
| passkey           | մուտքի բանալի (passkey)    | No source. Native check.                  |
| recovery code     | վերականգնման կոդ           | Standard UI.                              |
| security key      | անվտանգության բանալի       | Standard UI.                              |
| sign in           | մուտք գործել               | Standard Armenian UI.                     |
| sign out          | դուրս գալ                  | Standard Armenian UI.                     |
| account           | հաշիվ                      | Standard Armenian UI.                     |
| password          | գաղտնաբառ                  | Standard Armenian UI.                     |
| trusted device    | վստահելի սարք              | Standard Armenian UI.                     |

### 2.10 Newly chosen technical and UI terms

Added during Round 15b first-pass translation (all marked **Native check**):

| English                                                                                                                          | Armenian                                                                                                                                                                             | Notes                                  |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| Stull chart (unfused, semi-matte, bright)                                                                                        | Ստալի դիագրամ (չհալված, կիսաանփայլ, փայլուն)                                                                                                                                         | Aligns with Զեգերի բանաձև.             |
| Solve for a target                                                                                                               | Հաշվել ըստ թիրախի                                                                                                                                                                    | Tool name.                             |
| Blends for test tiles (Line, Biaxial, Triaxial)                                                                                  | Խառնուրդներ փորձնական սալիկների համար (Գծային, Երկկողմ, Եռակողմ)                                                                                                                     | Tool and blend modes.                  |
| Paste in recipes                                                                                                                 | Տեղադրել բաղադրատոմսեր                                                                                                                                                               | Import page.                           |
| Famous glazes                                                                                                                    | Հայտնի ջնարակներ                                                                                                                                                                     | Feature name.                          |
| Guide titles (`glazing-basics`, `making-a-glaze`, `safe-mixing`, `home-safety`, `firing`, `teaching-glaze-calculation`)          | Ջնարակապատում հիմնական սկզբունքներից; Ինչպես պատրաստել ջնարակ; Անվտանգ խառնում և օդափոխություն; Մի՛ թունավորեք ձեր ընտանիքին; Հիմնական վառարանում թրծում; Ջնարակի հաշվարկի ուսուցում | Consistent across app and cross-links. |
| access token, connected app, revoke                                                                                              | մուտքի թոքեն; միացված հավելված; չեղարկել                                                                                                                                             | Account & MCP pages.                   |
| tridymite, diatomite                                                                                                             | տրիդիմիտ; դիատոմիտ                                                                                                                                                                   | Silica polymorphs / minerals.          |
| antimony, phosphorus, zirconium, vanadium                                                                                        | ծարիր; ֆոսֆոր; ցիրկոնիում; վանադիում                                                                                                                                                 | Standard Armenian chemistry.           |
| fluorspar, cryolite, lepidolite, mullite, aplite, halloysite, smectite, montmorillonite, hectorite, sericite, limonite, ilmenite | պլավիկյան սպաթ; կրիոլիտ; լեպիդոլիտ; մուլիտ; ապլիտ; հալոյզիտ; սմեկտիտ; մոնտմորիլոնիտ; հեկտորիտ; սերիցիտ; լիմոնիտ; իլմենիտ                                                             | Standard mineral names.                |
| sensitiser, oxidiser, caustic, stannosis, skeletal fluorosis                                                                     | զգայունացնող նյութ; օքսիդիչ; կծու; ստանոզ; կմախքային ֆլյուորոզ                                                                                                                       | Hazard and safety terms.               |
| home swab kits, lead-test pens                                                                                                   | տնային թեստ-տամպոններ; կապարի ստուգման մարկերներ                                                                                                                                     | Home safety / glazing basics.          |
| squirrel-cage fan, propeller fan, turntable, nitrile gloves, didymium glasses                                                    | կենտրոնախույս (խխունջաձև) օդափոխիչ; թիակավոր օդափոխիչ; պտտվող սեղան; նիտրիլային ձեռնոցներ; դիդիմիումային ակնոցներ                                                                    | Studio safety equipment.               |
| dry-footing, pat, plaque, bending face, plunger, mirror test                                                                     | չոր հատակի եզր; հիմնագունդ; տակդիր; ծալման կողմ; կոճակ; հայելու փորձ                                                                                                                 | Kiln and cone terms.                   |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **դյույմ** and **ֆուտ**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside Զեգերի բանաձև; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                              | Հայերեն                                                  | Note                                                                                                    |
| ------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| fired at cone (data sheet)           | թրծման կոնուս                                            | Data-sheet heading; the cone number follows.                                                            |
| water of plasticity                  | պլաստիկության ջուր                                       | Data-sheet heading, as `materialSheet.waterOfPlasticity`.                                               |
| finer than 1 µm, finer than 2 µm     | 1 µm-ից մանր; 2 µm-ից մանր                               | Data-sheet headings.                                                                                    |
| particle size                        | մասնիկների չափ                                           | Data-sheet heading, as records/hy.json; the sheet's own words beside it stay as printed.                |
| dry strength                         | չոր ամրություն                                           | Data-sheet heading, as records/hy.json.                                                                 |
| density of the solids                | պինդ մասնիկների խտություն                                | Data-sheet heading, in g/cm³; as `vitrification.solidsSg` (_չոր կավի պինդ մասնիկների SG_).              |
| terra cotta (red earthenware)        | տերակոտա; կարմիր հախճապակի                               | Body class "Terra cotta or red earthenware"; _տերակոտա_ as the clay guide's table.                      |
| white earthenware                    | սպիտակ հախճապակի                                         | Body class, as the clay guide's table.                                                                  |
| flameware                            | կրակադիմացկուն խեցեղեն                                   | A body for cooking over a flame; kept apart from refractory (_հրակայուն_). No source. Native check.     |
| paper clay                           | թղթային կավ                                              | No source. Native check.                                                                                |
| sculpture                            | քանդակ (body class); քանդակագործություն (forming method) | "Sculpture or raku" → _Քանդակ կամ ռակու_.                                                               |
| throwing, handbuilding               | անիվի վրա ձևավորում; ձեռքով ձևավորում                    | Forming methods, as `fields.forming` (_ձևավորման եղանակ_) and the clay guide. Native check.             |
| slip casting; casting slip           | շլիքերով ձուլում; ձուլման շլիքեր                         | _ձուլման շլիքեր_ as the clay file, records and chemistry.                                               |
| pressing                             | մամլում                                                  | Forming method; extruding is _էքստրուզիա_, never _մամլված_.                                             |
| jiggering, jollying                  | շաբլոնով ձևավորում                                       | One forming method: a profile tool on a spinning plaster mould. No source. Native check.                |
| extruding                            | էքստրուզիա                                               | As records/hy.json (_էքստրուզիոն_).                                                                     |
| terra sigillata                      | տերա սիգիլատա                                            | The Latin name in Armenian script.                                                                      |
| fire clay                            | հրակավ                                                   | As records/hy.json and hy.wikipedia.                                                                    |
| stoneware clay, earthenware clay     | քարախեցի կավ; հախճապակյա կավ                             | As records/hy.json. "Earthenware or red clay" → _Հախճապակյա կամ կարմիր կավ_.                            |
| plasticizer                          | պլաստիկացնող միջոց                                       | As records/hy.json and chemistry/hy.json, never _պլաստիֆիկատոր_.                                        |
| grog; molochite                      | շամոտ; Molochite                                         | _շամոտ_ as `fields.grog`. Molochite is a trade name, kept in Latin.                                     |
| kyanite, pyrophyllite                | կիանիտ; պիրոֆիլիտ                                        | As records/hy.json.                                                                                     |
| pressure cooker, autoclave           | ճնշման կաթսա; ավտոկլավ                                   | Glaze-fit test. _ավտոկլավ_ as the clay guide. No source. Native check.                                  |
| glaze-body bend test (GBBT)          | ջնարակի և զանգվածի ծալման փորձարկում (GBBT)              | IWCT, BWIW and GBBT keep their names; _ծալման_ as "bending face" (2.10).                                |
| fit result: passed, crazed, shivered | անցած; մազանոթային ճաքերով; շերտազատված                  | As the clay file's _անցած_ and _շերտազատված_; crazed follows the glossary (2.5), in the clay guide too. |
