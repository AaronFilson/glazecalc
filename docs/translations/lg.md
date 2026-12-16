# Luganda (`lg`): style sheet and glossary (Omusomo gw’empandiika n’ebigambo)

For translating Glazecalc into **Luganda (`lg`, `Luganda`)**, standard Central Luganda orthography (`dir: 'ltr'`, Unicode **NFC**), written for potters in **Uganda (`UG`)**. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `lg` message, email, and guide follows this page so that a potter meets one consistent term for one concept across the app.

**Notice: `plainNotice: true`.** Luganda (`lg`) is a `plainNotice` language (`lib/regions/languages.js`, `docs/round-18-prep.md`). Machine and AI translation of Luganda ceramic chemistry, pyrometric cones, and regulatory/GHS text has very thin published verification, so the notice stays plain, links directly to the English page, and keeps a short reminder at the top of each page once closed. Keep every technical prose bridge clear and never shorten the notice strings.

**What the sources could and could not give.** Ugandan pottery traditions (Buganda, Mukono, Wakiso, Mpigi, Kampala; _okubumba_ clay forming and open/wood firing) have well-attested Luganda craft vocabulary (**ebbumba** potter’s clay, **omubumbi** / plural **ababumbi** potter, **ensuwa** clay water pot, **entamu** clay cooking pot, **ekibumbe** / **ebibumbe** ceramic ware, **ekyoto** kiln/hearth, **okwokya** to fire, **evvu** ash, **enfuufu** dust, **minzaani** scale, **ekisengejja** / **akakungunta** sieve, **amazzi** water, **obutwa** poison). Studio glaze chemistry (UMF/Seger calculations), Orton/SK pyrometric cone charts, and GHS/SDS hazard classifications are taught in **English** in Uganda (for example at Makerere University’s Margaret Trowell School of Industrial and Fine Arts and Kyambogo University) and have no settled Luganda textbook or supplier catalogue terminology. Accordingly:

- Attested Luganda craft, material, and everyday words are used directly in standard Luganda NFC orthography.
- Modern ceramic chemistry, oxide names, UMF/Seger stoichiometry, kiln controllers, pyrometric cones, and GHS/respirator terms are bridged clearly via **English**, with `{{en: ...}}` in guides and `<en>...</en>` in tagged UI messages where `terms.md` marks **show English** (only when the English message already contains tags).
- Unverified technical terms, software UI conventions, and choices are marked **`Native check`** / **`No source`** below for review by Luganda-speaking potters.
- **Region (`UG`, Uganda):** `lib/regions/safety.js` verifies Uganda Police Force emergency numbers **`999`** and **`112`** (`https://upf.go.ug/faq/`, `verified` `2026-11-02`), Ministry of Health (`https://health.go.ug/`, `verified` `2026-11-02`), no confirmed public poison hotline (`poison: []`), no statutory numeric silica OEL (`workplace.js`: `UG: {}`), no confirmed ceramic Pb/Cd migration table (`food` omitted), and `suppliers.js`: `UG: { shops: [] }`. Uganda defaults to firing by **temperature (`°C`)**, the **`US`** standard material library, and currency **`UGX`** (`1,235 USh`, **0 decimal digits**).

## 1. Style sheet

### Script, orthography, and normalization

- **Standard Luganda orthography:** Latin alphabet (`a b c d e f g i j k l m n ny ŋ o p r s t u v w y z`) with standard doubled consonants (`bb dd gg jj kk mm nn pp ss tt vv zz ŋŋ nny`) and doubled vowels (`aa ee ii oo uu`) where phonemic.
- **Velar nasal `ŋ` / `Ŋ` (CRITICAL):** Always write **`ŋ` (`U+014B`)** and **`Ŋ` (`U+014A`)** (for example `okuŋŋaanya`, `ŋŋamba`, `eŋŋano`). **NEVER** write the legacy `ng` + apostrophe digraph.
- **Normalization:** Unicode **NFC** everywhere (`text.normalize('NFC') === text`). No stray zero-width characters (`U+200B`, `U+200C`, `U+200D`).
- **Apostrophes:** Always use the typographic apostrophe **`’` (`U+2019`)** for Luganda elisions (`y’okukolamu`, `ky’ekyoto`, `ly’ebbumba`, `n’obutwa`, `bw’oba`) and English possessives (`Orton’s`, `John Britt’s`). Never leave a raw straight `'` near `{`, `}`, or `#` in ICU strings.

### Register, buttons, and syntax

- **Register:** Clear, polite, direct everyday Luganda addressing one reader as **`ggwe` / `o-`** (`Londa`, `Teeka`, `Bw’oba oyokya...`, `Yambala respirator`). Use **`ffe` / `tu-`** where English says "we" (`Tukuwa amagezi`, `Tetuyinza`). **Native check**.
- **Buttons and menu commands:** Bare imperative verb phrase, sentence case, no trailing period (`Tereka` Save, `Tereka nga kkopi` Save as a copy, `Ggattako` Add, `Ggyawo` Remove, `Sazaamu` Cancel, `Geraageranya` Compare, `Kuba mu kyapa` Print, `Yingira` Sign in, `Fuluma` Sign out). **Native check**.
- **Headings, tabs, and field labels:** Noun phrases in sentence case (`Enteekateeka`, `Enkola za glaze`, `Ebikozesebwa`, `Erinnya ly’ekikozesebwa:`). Keep colons on field labels where English has one, with no space before `:`.
- **Ongoing actions:** `Kitereka…`, `Kiggyawo…`, `Kitikka…`.
- **Errors:** Clear, direct statements ending with `.` (`Tekisobodde kuterekebwa.`, `Wabuzeewo ekizibu.`).
- **Safety modal verbs (never soften or strengthen; never invert negatives):**
  - "must" -> **`oteekwa oku...`** / **`kyetaagisa ddala oku...`**
  - "must not" / "never" -> **`toteekwa oku...`** / **`tokolanga ... n’akatono`** / **`tekikkirizibwa n’akatono`**
  - "should" -> **`kirungi oku...`** / **`kyetaagisa oku...`** (keep weaker than `must`)
  - "may" (hazard/possibility) -> **`kiyinza oku...`** / **`kisobola oku...`**
  - "some" (e.g., "may contain some fine quartz") -> **`obumu`** / **`ekipimo ekimu`** (never "a little" / `katono`)
  - "at most" / "no more than" -> **`ekitasinga`** / **`obutayisa`** (never "less than" / `ekitakka wansi wa`)
  - "at least" -> **`waakiri`** / **`ekitakka wansi wa`**

### Capitalization and punctuation

- **Capitalization:** Sentence case everywhere (no English Title Case). Trade names, standards, chemical symbols, and abbreviations (`Orton`, `Seger`, `Glazecalc`, `UMF`, `LOI`, `SG`, `GHS`, `SDS`, `HEPA`, `FFP2`, `N95`) keep their standard casing.
- **Punctuation:** Standard Latin punctuation (`.`, `,`, `:`, `;`, `?`, `!`) with no space before punctuation marks. Quotations use `“…”` or `"..."` matching English. Ranges use an en dash `–` without spaces, unit once at the end (`1222–1240 °C`, `cone 06–04`). Ratios keep unspaced colons (`{ratio}:1`, `0.2:0.8`).

### Numbers, digits, units, and dates (`decimalPoint('lg') === true`)

- **Digits:** ASCII digits **`0–9`** always (`checkDigits` rejects non-ASCII digits). Never turn a written-out number ("two coats", "one mole") into a digit, and never insert an unprinted digit (never `"1 kg"` for `"per kg"` — write `"buli kg"` or `"ku buli kilogramu"`).
- **Decimals and grouping (CLDR `lg-UG`):**
  - **Decimal point `.`**: `1.5`, `0.01 g`, `100.086 g`, `3.5 µg/dL`, `SG 1.45` (matching English and CLDR `lg`).
  - **Thousands comma `,`**: `12,500 g`, `20,000`; 4-digit temperatures remain ungrouped (`1222 °C`, `2232 °F`, matching English).
  - **Currency (`UGX`):** `0` decimal digits in CLDR (`1,235 USh`).
- **Units:** Keep ALL international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `mm`, `cm`, `m³`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `µg/dL`, `µg/mL`, `mg/m³`, `µm`) untouched. Put a space before every unit (`100 g`, `1222 °C`), and **no space before `%`** (`5%`, `15%`, matching CLDR `lg`).
- **Inches and feet:** Keep **`inch`** / **`inches`** and **`foot`** / **`feet`** (established English workshop measurement words in Uganda), keeping the metric equivalent in brackets as in English (`18 inches (46 cm)`, `3 feet (0.9 m)`). **Native check**.
- **Dates & clock times:** Gregorian dates with CLDR Luganda month names (`Janwaliyo`, `Febwaliyo`, `Marisi`, `Apuli`, `Maayi`, `Juuni`, `Julaayi`, `Agusito`, `Sebuttemba`, `Okitobba`, `Novemba`, `Desemba`, e.g., `14 Okitobba 2026`). Always use the **24-hour clock** (`20:00`, `08:00 okutuuka ku 20:00`) in prose—never Swahili/Luganda 12-hour day-count time (`ssaawa bbiri`), so figures match English exactly.

### Plural forms (`one` = 1 only, `other` = 0, 1.5, 2, …)

CLDR `Intl.PluralRules('lg')` has two categories: **`one`** (only `1`) and **`other`** (`0`, `1.5`, `2`, `3`, …). Because `0` maps to `other` (not `one`), `=1` is not required by `plural_one_tests.ts`, though `=0` and `=1` are kept wherever English already has them.

In Luganda, count nouns change class prefix between singular and plural (e.g., `ekikozesebwa 1` / `ebikozesebwa #`; `omulundi 1` / `emirundi #`; `enkola ya glaze #` / `enkola za glaze #`). Write both `one {...}` and `other {...}` forms in full:

```text
{count, plural, one {ekikozesebwa #} other {ebikozesebwa #}}
{count, plural, one {enkyukakyuka # etannaterekebwa} other {enkyukakyuka # ezitannaterekebwa}}
```

### Cones and the unity formula

- **Orton cones:** `Orton cone` (`cone 6`, `cone 06`, always keeping the leading zero: `"cone 06"` -> `cone 06`). "fire to cone 6" -> `yokya okutuuka ku cone 6`. **SK cones:** `SK cone` (`SK 6a`, `SK 8`). Never convert Seger/SK numbers to Orton numbers.
- **Unity formula:** `fomula y’obumu eya molekyu (UMF)` / `fomula ya Seger (UMF)` at first use, then `UMF` / `fomula y’obumu`. Short UI labels: `Fomula y’obumu` / `Obw’obumu:`. Keep `UMF`, `LOI`, `SG` as Latin abbreviations.

### Guide titles (exact match across front matter, `guides/lg.json`, and `lg.json`)

| Key                        | English                                   | Luganda (`lg`)                                        | Status       |
| -------------------------- | ----------------------------------------- | ----------------------------------------------------- | ------------ |
| `glazingBasics`            | Glazing from first principles             | Okukola glaze okuva ku ntandikwa                      | Native check |
| `makingAGlaze`             | How to make a glaze                       | Engeri y’okukolamu glaze                              | Native check |
| `safeMixing`               | Safe mixing and ventilation               | Okutabula mu bukuumi n’okuyingiza empewo              | Native check |
| `homeSafety`               | Don't poison your family                  | Towa maka go butwa                                    | Native check |
| `firing`                   | Firing a basic kiln                       | Okwokya ekyoto eky’omu musingi                        | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | Okusomesa okubala glaze                               | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | Yiga n’essomo lya glaze ery’obwereere erya John Britt | Native check |

The `homeSafety` title (**Towa maka go butwa**) keeps English’s direct imperative warning, never softened.

### Pitfalls (CRITICAL)

- **`glaze` vs `langi`:** Never use `langi` (paint/colour) for glaze. Keep **`glaze`** with the gloss **`ekikuta ky’endabirwamu ku kibumbe`** at first use.
- **`ebbumba` vs `ettaka`:** `ettaka` means earth/soil in general; use **`ebbumba`** for potter’s clay and **`ebbumba ly’ekibumbe`** for clay body.
- **`ekyoto` vs `essiga` / `ofuni`:** `essiga` is a cooking hearth/stove. Use **`ekyoto`** (glossed `ekyoto ky’okwokya ebibumbe` at first use; `ekyoto ky’amasannyalaze` for electric kiln, `ekyoto kya ggaasi` for gas kiln).
- **`lead (Pb)` vs `essasi`:** In Luganda, `essasi` means a bullet or lead shot. Never write bare `essasi` alone for the toxic heavy metal; write **`lead (Pb)`** or **`ekyuma kya lead (Pb)`**.
- **`silica` vs `silicon` vs `silicone`:** Keep `silica` (`SiO₂`), `silicon` (`Si`), and `silicone` (polymer/rubber) strictly distinct.
- **`evvu` vs `enfuufu`:** **`evvu`** is ash (`evvu ly’enku` = wood ash); **`enfuufu`** is dust/powder. Never confuse them.
- **`respirator`:** Never confuse with a hospital ventilator; write **`respirator (akakookolo akasengejja enfuufu)`** at first use, then **`respirator`**.

## 2. Glossary

Rows marked **show English** take `<en>...</en>` in tagged UI messages (only where the English message already has tags) and `{{en: ...}}` in guides at first use in each section. Every unverified technical term is marked **`No source`** / **`Native check`**.

### 2.1 Glaze and its chemistry

| English                                         | Luganda (`lg`)                                                                           | Notes                                                       |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| glaze **show English**                          | glaze (ekikuta ky’endabirwamu ku kibumbe); okuteekako glaze                              | English bridge; never `langi`. **Native check**.            |
| glass former **show English**                   | ekikola endabirwamu (glass former)                                                       | No source, **Native check**.                                |
| flux **show English**                           | flux (ekireeta okusaanuuka)                                                              | No source, **Native check**.                                |
| stabilizer **show English**                     | ekigumya (stabilizer)                                                                    | No source, **Native check**.                                |
| oxide                                           | okisayidi (oxide)                                                                        | Formulas kept verbatim (`SiO₂`, `CaO`, etc.).               |
| R₂O and RO                                      | R₂O ne RO                                                                                | Symbols kept verbatim.                                      |
| alkali, alkaline                                | alkali, -a alkali                                                                        | No source, **Native check**.                                |
| unity molecular formula (UMF) **show English**  | fomula y’obumu eya molekyu (UMF) / fomula ya Seger (UMF)                                 | Short UI: `Fomula y’obumu`, `Obw’obumu:`. **Native check**. |
| unity                                           | obumu (flux nga zigatta 1)                                                               | No source, **Native check**.                                |
| limit formula (target formula) **show English** | fomula y’ekkomo / fomula eyoolekeddwa                                                    | Keep distinct from legal exposure limits. **Native check**. |
| silica to alumina ratio **show English**        | omugerageranyo gwa silica ku alumina                                                     | `{ratio}:1`. **Native check**.                              |
| flux balance                                    | obwenkanya bw’ebya flux                                                                  | No source, **Native check**.                                |
| oxide analysis (chemical analysis)              | okwekenneenya kwa okisayidi / okwekenneenya kw’obukemiko                                 | No source, **Native check**.                                |
| formula (raw, fired)                            | fomula (mbisi; eyokeddwa)                                                                | Not uncooked food. **Native check**.                        |
| loss on ignition (LOI) **show English**         | okukendeera mu kwokya (LOI)                                                              | Keep `LOI` abbreviation. **Native check**.                  |
| mole                                            | mole                                                                                     | SI chemistry unit (`mol`).                                  |
| molecular weight                                | obuzito bwa molekyu                                                                      | No source, **Native check**.                                |
| equivalent weight, fired weight                 | obuzito obwenkanankana, obuzito oluvannyuma lw’okwokya                                   | No source, **Native check**.                                |
| melt (noun)                                     | glaze esaanuuse (melt)                                                                   | Never `amazzi` or slurry. **Native check**.                 |
| thermal expansion **show English**              | okugaziwa olw’ebbugumu                                                                   | No source, **Native check**.                                |
| stiff, fluid, runny (viscosity)                 | ekwafu, ekulukuta bulungi (fluid), ekulukuta nnyo (runny)                                | No source, **Native check**.                                |
| raw, fired                                      | mbisi (tannayokebwa), eyokeddwa                                                          | No source, **Native check**.                                |
| gloss, satin, matte                             | emasaamasa (gloss), satin, etamasaamasa (matte)                                          | No source, **Native check**.                                |
| opaque, transparent, translucent, clear         | eziba okulabika (opaque), erabikamu (transparent), erabikamu katono, etangalijja (clear) | No source, **Native check**.                                |
| stable, durable                                 | nnywevu (stable), ewangaala (durable)                                                    | No source, **Native check**.                                |
| crystals, crystalline                           | obuweke bwa kirisitali (crystals), -a kirisitali                                         | Keep `crystalline silica` distinct for dust hazard.         |
| boron blue                                      | “boron blue”                                                                             | Keep quotation marks. **Native check**.                     |
| celadon                                         | celadon                                                                                  | Loanword.                                                   |
| tenmoku (temmoku)                               | tenmoku (temmoku)                                                                        | Loanword.                                                   |

### 2.2 Materials and oxides

| English                                   | Luganda (`lg`)                                                 | Notes                                           |
| ----------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------- |
| silica (SiO₂) **show English**            | silica (SiO₂)                                                  | English; never `silicon` (Si) or `silicone`.    |
| alumina (Al₂O₃)                           | alumina (Al₂O₃)                                                | Formal: `aluminum oxide`.                       |
| boron (B₂O₃)                              | boron (B₂O₃)                                                   | Formal: `boric oxide`.                          |
| potash (K₂O) **show English**             | potash (K₂O)                                                   | Distinct from `potassium carbonate`.            |
| soda (Na₂O) **show English**              | soda (Na₂O)                                                    | Distinct from `soda ash` (Na₂CO₃).              |
| lithium (Li₂O)                            | lithium (Li₂O)                                                 | English chemistry.                              |
| calcium, lime (CaO)                       | calcium, lime (CaO)                                            | Not the citrus fruit (`enniimu`).               |
| magnesium, magnesia (MgO)                 | magnesium, magnesia (MgO)                                      | English chemistry.                              |
| barium (BaO), barium carbonate            | barium (BaO), barium carbonate                                 | Toxic in raw carbonate form.                    |
| strontium (SrO)                           | strontium (SrO)                                                | Less toxic stand-in for barium.                 |
| zinc (ZnO), zinc oxide                    | zinc (ZnO), zinc oxide                                         | English chemistry.                              |
| lead (PbO)                                | lead (PbO) / ekyuma kya lead (Pb)                              | Never bare `essasi`. Keep `(Pb)`/`(PbO)`.       |
| iron (red, black iron oxide)              | ekyuma (iron), red iron oxide / black iron oxide               | Attested `ekyuma` (iron).                       |
| titanium, titania (TiO₂)                  | titanium, titania (TiO₂)                                       | English chemistry.                              |
| raw materials (materials)                 | ebikozesebwa (ebikozesebwa ebibisi)                            | UI tab/column `Ebikozesebwa`. **Native check**. |
| feldspar (spar) **show English**          | feldspar                                                       | English geology.                                |
| nepheline syenite **show English**        | nepheline syenite                                              | English geology.                                |
| Cornish stone                             | Cornish stone                                                  | Trade/mineral name kept.                        |
| kaolin **show English**                   | kaolin (ebbumba eryeru)                                        | English + Luganda gloss. **Native check**.      |
| calcined                                  | calcined (ekyokeddwa nga tekinateekebwa mu glaze)              | No source, **Native check**.                    |
| ball clay **show English**                | ball clay (ebbumba eggonvu ery’obuweke obutono)                | Loan + gloss. **Native check**.                 |
| bentonite                                 | bentonite                                                      | Mineral name.                                   |
| slip clay                                 | slip clay                                                      | Distinct from `slip` (ebbumba ery’amazzi).      |
| whiting **show English**                  | whiting (calcium carbonate)                                    | English + chemical name. **Native check**.      |
| dolomite, talc                            | dolomite, talc                                                 | Mineral names.                                  |
| wollastonite                              | wollastonite                                                   | Mineral name.                                   |
| flint **show English**                    | flint                                                          | Distinct US quartz vs UK calcined flint.        |
| quartz                                    | quartz                                                         | Mineral name.                                   |
| frit **show English**                     | frit (endabirwamu ensiike ey’amakolero)                        | Loan + gloss. **Native check**.                 |
| raw borates (borax, colemanite, ulexite)  | raw borates (borax, colemanite, ulexite)                       | Mineral/chemical names.                         |
| soda ash, bone ash, wood ash              | soda ash, evvu ly’amagumba (bone ash), evvu ly’enku (wood ash) | Attested `evvu` (ash). **Native check**.        |
| colorant **show English**                 | ekiteeka langi (colorant)                                      | No source, **Native check**.                    |
| stain **show English**                    | stain (langi enfumbe ey’amakolero)                             | No source, **Native check**.                    |
| cobalt, copper, chrome, manganese, nickel | cobalt, copper (ekkoppa), chrome, manganese, nickel            | Keep English metal names clear.                 |
| rutile                                    | rutile                                                         | Mineral name.                                   |
| opacifier                                 | ekizibikira okulabika (opacifier)                              | No source, **Native check**.                    |
| zircon                                    | zircon                                                         | Mineral name.                                   |
| suspender                                 | ekikuuma mu mazzi (suspender)                                  | No source, **Native check**.                    |
| refractory                                | ekigumira omuliro omungi (refractory)                          | No source, **Native check**.                    |
| softening point, half-sphere point        | awatandikira okugonda, awatuukira ekitundu ky’omupira          | Frit data sheets. **Native check**.             |

### 2.3 Clay, ware and firing stages

| English                                      | Luganda (`lg`)                                           | Notes                                          |
| -------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------- |
| clay body (body) **show English**            | ebbumba ly’ekibumbe (clay body)                          | Attested `ebbumba`. **Native check**.          |
| ware (pot, piece)                            | ebibumbe (ensuwa, ekibumbe)                              | Attested `ensuwa`, `ekibumbe`.                 |
| functional ware                              | ebibumbe eby’okukozesa ku mmere n’eby’okunywa            | No source, **Native check**.                   |
| hollowware, flatware                         | ebikopo n’amabaakuli (hollowware), amasowaani (flatware) | FDA categories. **Native check**.              |
| earthenware **show English**                 | earthenware (ebbumba ly’omuliro omutono)                 | Loan + gloss. **Native check**.                |
| stoneware **show English**                   | stoneware (ebbumba eggumu ly’omuliro omungi)             | Loan + gloss. **Native check**.                |
| porcelain                                    | porcelain                                                | Loanword.                                      |
| vitreous, vitrification                      | ekifuuse endabirwamu, okufuuka endabirwamu               | No source, **Native check**.                   |
| porous, porosity                             | erimu obulimba obuyingiza amazzi                         | No source, **Native check**.                   |
| mature, maturity                             | okutuuka ku mutendera gw’okuggya obulungi                | Not human age. **Native check**.               |
| plastic, plasticity                          | egonvu n’okubumbika bulungi                              | Not plastic polymer. **Native check**.         |
| greenware **show English**                   | ekibumbe ekibisi (greenware)                             | Not green colour. **Native check**.            |
| leather-hard                                 | egumye nga ekyalimu akabugumu k’amazzi (leather-hard)    | No source, **Native check**.                   |
| bone dry                                     | ekaze ddala                                              | No source, **Native check**.                   |
| bisque (UK: biscuit) **show English**        | bisque (okwokya okusooka; UK: biscuit)                   | Loan + gloss. **Native check**.                |
| glaze firing **show English**                | okwokya glaze                                            | No source, **Native check**.                   |
| once-firing (single firing) **show English** | okwokya omulundi ogumu (once-firing)                     | No source, **Native check**.                   |
| slip, engobe                                 | slip (ebbumba ery’amazzi), engobe                        | No source, **Native check**.                   |
| underglaze                                   | langi ey’wansi wa glaze (underglaze)                     | No source, **Native check**.                   |
| foot                                         | entobo y’ekibumbe                                        | Base of pot, not human foot. **Native check**. |
| low fire, mid fire, high fire                | omuliro omutono, omuliro ogwa wakati, omuliro omungi     | No source, **Native check**.                   |
| raku                                         | raku                                                     | Japanese loanword.                             |

### 2.4 Kilns, cones and firing

| English                                                | Luganda (`lg`)                                                      | Notes                                              |
| ------------------------------------------------------ | ------------------------------------------------------------------- | -------------------------------------------------- |
| kiln (electric, gas, manual)                           | ekyoto (ky’amasannyalaze, kya ggaasi, eky’emikono)                  | Never `essiga`. **Native check**.                  |
| firing, to fire, load                                  | okwokya, omulundi gw’okwokya, okuteeka mu kyoto                     | Never dismissing from a job.                       |
| kiln shelf (shelf)                                     | olubaawo lw’ekyoto (kiln shelf)                                     | Distinct from `ebikozesebwa ebiriwo` (shelf).      |
| element                                                | waya ezookya (elements)                                             | Distinct from chemical elements. **Native check**. |
| cone (pyrometric cone) **show English**                | cone (pyrometric cone)                                              | Kept in English; never ice-cream/traffic cone.     |
| witness cone **show English**                          | witness cone (cone ejulizi)                                         | No source, **Native check**.                       |
| cone pack **show English**                             | cone pack (ekibinja kya cone essatu)                                | Guide, firing, guard cones. **Native check**.      |
| heatwork **show English**                              | omulimu gw’ebbugumu (heatwork)                                      | Temperature + time. **Native check**.              |
| ramp **show English**, hold (soak) **show English**    | okulinnya/okukka kw’ebbugumu (ramp), okukuumira ku bbugumu (hold)   | Never water-soaking. **Native check**.             |
| controller, cone offset                                | controller y’ekyoto, okutereeza cone (cone offset)                  | No source, **Native check**.                       |
| kiln sitter **show English**, limit timer              | kiln sitter, essaawa ezikomya okwokya (limit timer)                 | No source, **Native check**.                       |
| pyrometer, thermocouple                                | pyrometer, thermocouple                                             | Equipment names kept.                              |
| peephole (spy hole)                                    | akatuli k’okutunuliramu (peephole)                                  | No source, **Native check**.                       |
| vent, downdraft vent, hood vent                        | omuwulenge gw’empewo (vent), downdraft vent, hood vent              | No source, **Native check**.                       |
| candling **show English**, burnout                     | okukaza mpolampola mu kyoto (candling), okuggyawo omukka gw’ebibisi | No source, **Native check**.                       |
| quartz inversion **show English**                      | okukyuka kwa quartz (quartz inversion)                              | 573 °C (1063 °F). **Native check**.                |
| oxidation **show English**, reduction **show English** | oxidation (empewo emala), reduction (empewo entono)                 | No source, **Native check**.                       |
| drop-and-hold **show English**, slow cooling           | okukka n’okukuumira (drop-and-hold), okuwoza mpolampola             | No source, **Native check**.                       |
| kiln wash, stilt, cookie                               | kiln wash, stilt, cookie                                            | Workshop loanwords. **Native check**.              |

### 2.5 Defects and glaze fit

| English                                | Luganda (`lg`)                                                              | Notes                        |
| -------------------------------------- | --------------------------------------------------------------------------- | ---------------------------- |
| glaze fit **show English**             | okukwatagana kwa glaze n’ebbumba (glaze fit)                                | No source, **Native check**. |
| crazing **show English**, crackle      | crazing (obwatika obutono mu glaze), crackle                                | No source, **Native check**. |
| shivering **show English**             | shivering (glaze okugwaako ebiwayi)                                         | No source, **Native check**. |
| crawling **show English**              | crawling (glaze okwefumpa n’esuula ebbumba bweru)                           | No source, **Native check**. |
| pinholing **show English**, blistering | pinholing (obutuli obutono), okufuuyirira (blistering)                      | No source, **Native check**. |
| running, dunting                       | okukulukuta (running), okwatika kw’ekibumbe mu kwokya oba okuwola (dunting) | No source, **Native check**. |
| devitrification                        | okukula kwa kirisitali mu glaze (devitrification)                           | No source, **Native check**. |
| leaching **show English**              | okufulumya ebyuma mu mmere (leaching)                                       | No source, **Native check**. |

### 2.6 Making and applying glaze

| English                                                    | Luganda (`lg`)                                                                      | Notes                                     |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------- |
| batch, batch recipe                                        | ekitabule ekinene (batch), enkola y’ekitabule                                       | No source, **Native check**.              |
| scale, tare                                                | minzaani, okuzza ku 0 (tare)                                                        | Attested `minzaani`. **Native check**.    |
| slurry **show English**, slake                             | ekitabule ky’amazzi ne glaze (slurry), okunnyika mu mazzi (slake)                   | No source, **Native check**.              |
| sieve, mesh                                                | ekisengejja / akakungunta (sieve), mesh                                             | Attested `okusengejja`. **Native check**. |
| specific gravity (SG) **show English**                     | obuzito ku bw’amazzi (specific gravity, SG)                                         | Keep `SG`. **Native check**.              |
| degrees Baumé (°Bé), pint weight                           | degrees Baumé (°Bé), obuzito bwa pint (pint weight)                                 | Keep `°Bé`. **Native check**.             |
| thixotropy **show English**                                | thixotropy                                                                          | No source, **Native check**.              |
| flocculant **show English**, deflocculant **show English** | ekikwasa ekitabule (flocculant), ekisaasaanya ekitabule (deflocculant)              | No source, **Native check**.              |
| Epsom salts, CMC gum                                       | Epsom salts, CMC gum                                                                | Material names kept.                      |
| hard-panning                                               | okukwata wansi mu ndobo (hard-panning)                                              | No source, **Native check**.              |
| dipping, pouring, brushing, spraying                       | okunnyika, okufuka, okusiiga ne bbulasi, okufuuyira                                 | No source, **Native check**.              |
| wax resist **show English**, test tile **show English**    | wax resist, tayiro y’okugezesa (test tile)                                          | No source, **Native check**.              |
| line blend **show English**, triaxial blend                | okutabula okw’olunyiriri (line blend), okutabula okw’ensonda ssatu (triaxial blend) | No source, **Native check**.              |

### 2.7 Health and safety

Never softened or inverted: every `must`, `never`, `do not`, and `should` matches English’s exact modal force. Chemical names and numbers stay exact (`Pb`, `BaCO₃`, `0.025 mg/m³`, `3.5 µg/dL`).

| English                       | Luganda (`lg`)                                                         | Notes                                                                   |
| ----------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| dust                          | enfuufu                                                                | Attested; distinct from `evvu` (ash).                                   |
| respirable crystalline silica | respirable crystalline silica (enfuufu ya silica eyingira mu mawuggwe) | No source, **Native check**.                                            |
| silicosis                     | silicosis (obulwadde bw’amawuggwe)                                     | No source, **Native check**.                                            |
| respirator                    | respirator (akakookolo akasengejja enfuufu)                            | Never hospital ventilator. **Native check**.                            |
| poison, toxic                 | obutwa, -a butwa                                                       | Attested `obutwa`.                                                      |
| food safe                     | ntuufu ku mmere n’eby’okunywa (food safe)                              | Distinct from `lead-free`. **Native check**.                            |
| lead-free / leadless          | etaliimu lead (lead-free / leadless)                                   | Keep `"lead-free"` / `"leadless"` jar labels verbatim in `safe-mixing`. |
| safety data sheet (SDS)       | olupapula lw’obukuumi (SDS)                                            | Keep `SDS`. **Native check**.                                           |
| at most / no more than        | ekitasinga / obutayisa                                                 | Never "less than".                                                      |
| at least                      | waakiri / ekitakka wansi wa                                            |                                                                         |

**Who to call (`UG`, Uganda):** `999` and `112` (Uganda Police Force emergency numbers, verified `2026-11-02` in `lib/regions/safety.js`). No confirmed public poison centre line in Uganda (`poison: []`).

### 2.8 The app’s own words

| English              | Luganda (`lg`)                                                            | Notes            |
| -------------------- | ------------------------------------------------------------------------- | ---------------- |
| recipe               | enkola ya glaze (recipe)                                                  | **Native check** |
| Save, Save as a copy | Tereka, Tereka nga kkopi                                                  | **Native check** |
| Delete, Remove       | Ggyawo ddala, Ggyawo                                                      | **Native check** |
| Cancel               | Sazaamu                                                                   | **Native check** |
| Sign in, Sign out    | Yingira, Fuluma                                                           | **Native check** |
| Settings             | Enteekateeka                                                              | **Native check** |
| Compare              | Geraageranya                                                              | **Native check** |
| Library              | Etterekero                                                                | **Native check** |
| My materials         | Ebikozesebwa byange                                                       | **Native check** |
| account, password    | akawunti, ekigambo eky’ekyama                                             | **Native check** |
| Trash                | Ebisuuliddwa                                                              | **Native check** |
| Translation notice   | “Olupapula luno lwavvuunulwa okuva mu Lungereza nga lukozesa AI…” (plain) | **Native check** |

## 3. Never translated

Oxide and compound formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `BaCO₃`), cone numbers (`06`, `04`, `6`, `022`), mesh numbers (`80 mesh`, `325 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `mm`, `cm`, `µm`, `m³`, `ppm`, `kWh`), product and trade names (`Ferro 3134`, `Gerstley Borate`, `Gillespie Borate`, `Custer`, `Orton`, `Seger`, `Skutt`, `L&L`), the name `Glazecalc`, web addresses, `UMF`, `LOI`, `SG`, `HEPA`, `FFP2/FFP3`, `N95`, `P2/P3`, `P100`, GHS codes (`H350`, `H360FD`), and EU/US regulations (`Directive 84/500/EEC`, `29 CFR 1910.1053`).

## Clay labels (2026-12)

| English                                 | Luganda (`lg`)                                                        | Note                                                                                         |
| --------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| shrinkage; water absorption             | okufunyira; okuyingiza amazzi                                         | As the clay file and the clay guide. Summary line: "okufunyira 12%", "okuyingiza amazzi 1%". |
| standard (clay)                         | ery’omutindo                                                          | As the clay file's "Amabumba ag’omutindo": "{name} (ery’omutindo)".                          |
| fired at cone                           | kyokeddwa ku cone                                                     | Data-sheet heading, as the clay file's "Ekyokeddwa (mm)" and "Ku cone". **Native check**.    |
| water of plasticity                     | amazzi g’obugonvu                                                     | As the clay file's materialSheet.                                                            |
| particle size                           | obunene bw’obuweke                                                    | As the root file's meta text and the clay guide's _obuweke_.                                 |
| finer than 1 µm                         | wansi wa 1 µm                                                         | Data-sheet heading. **Native check**.                                                        |
| dry strength                            | amaanyi g’ebbumba ekkalu                                              | Data-sheet heading. **No source**, **Native check**.                                         |
| density of the solids                   | obukwafu bw’ebikalu                                                   | _obukwafu_ (density) as the clay file's "Obukwafu bwonna (Bulk density)". **Native check**.  |
| terra cotta, red earthenware            | terra cotta; earthenware emmyufu                                      | Class names in English, as the clay guide's table.                                           |
| white earthenware                       | earthenware enjeru                                                    | As the clay guide's table.                                                                   |
| flameware                               | flameware                                                             | English kept, in the records too.                                                            |
| sculpture                               | okubumba ebifaananyi                                                  | Body class and forming method; the records too. **Native check**.                            |
| paper clay                              | ebbumba ery’empapula                                                  | **Native check**.                                                                            |
| throwing                                | okubumba ku nnamuziga                                                 | As the clay guide.                                                                           |
| handbuilding                            | okubumba n’emikono                                                    | **Native check**.                                                                            |
| slip casting                            | okufuka slip mu moolodi                                               | As the clay guide's _ebifukiddwa mu moolodi_. **Native check**.                              |
| pressing                                | okunyiga mu moolodi                                                   | Forming method. **Native check**.                                                            |
| jiggering, jollying                     | jiggering, jollying                                                   | English kept.                                                                                |
| extruding                               | okufulumya n’ekyuma                                                   | Extruded ware is _ebifulumiziddwa n’ekyuma_ (the clay guide). **Native check**.              |
| casting slip                            | casting slip                                                          | As the clay file, in the chemistry file and the records too.                                 |
| terra sigillata                         | terra sigillata                                                       | English kept.                                                                                |
| fire clay                               | fire clay                                                             | English kept, two words, in every file.                                                      |
| stoneware clay; earthenware or red clay | ebbumba lya stoneware; ebbumba lya earthenware oba erya langi emmyufu | Material classes, as the records' _Ebbumba lya earthenware_. **Native check**.               |
| plasticizer                             | ekigonza                                                              | As the chemistry file's _Ekigonza_: "Bentonite oba ekigonza ekirala".                        |
| grog, molochite                         | grog; molochite                                                       | Grog as the clay file; Molochite a trade name.                                               |
| kyanite, pyrophyllite                   | kyanite; pyrophyllite                                                 | English kept, as the records.                                                                |
| ice water; boiling water                | amazzi g’omuzira; amazzi ageesera                                     | As the clay guide.                                                                           |
| pressure cooker; autoclave              | pressure cooker; autoclave                                            | English kept.                                                                                |
| bend test                               | okugezesa okw’okuweta                                                 | _okuweta_ as the clay file's "Okuweta (mm)". **Native check**.                               |
| fit result: passed, crazed, shivered    | yayita; yafuna crazing; yafuna shivering                              | The glaze is the subject, as recipeFit.                                                      |
