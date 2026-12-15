# Akan (Asante Twi): atwerɛ nhyehyɛeɛ ne nsɛmfua asekyerɛ (style sheet and glossary)

For translating Glazecalc into **Akan (`ak`, Asante Twi)** under the unified **1978 Akan Orthography Committee (AOC 1978)** standard (`Akan`, `dir: 'ltr'`, Unicode **NFC**), written for potters in **Ghana (`GH`)**. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `ak` message, email, and guide follows this page so that a potter meets one consistent term for one concept across the entire app.

**Notice: `plainNotice: true`.** Akan (`ak`) is a `plainNotice` language (`lib/regions/languages.js`, `docs/round-18-prep.md`). Machine and AI translation of Asante Twi ceramic chemistry, pyrometric cones, and regulatory/GHS text has very thin published verification compared with major European or East Asian languages, so the notice stays plain, links directly to the English page, and keeps a short reminder at the top of every page once dismissed. Keep every technical prose bridge clear and never shorten the notice strings.

**What the sources could and could not give.** Ghanaian pottery traditions (Pankrono, Afari, Tanoso, Kpando, Vume, Sirigu; _nwene_ clay forming and open/wood firing) have rich attested Twi craft vocabulary (**dɔteɛ** clay, **kukuo** / plural **nkuku** earthenware pot, **asanka** earthenware grinding bowl, **ɔnwemfo** potter, **hye** to fire/burn, **ogya** fire, **nso** wood ash, **sɔneeɛ** sieve, **nsania** weighing scale, **sumbui** lead, **dadeɛ** iron, **kɔbere** copper, **nsuo** water, **awuduro** poison). However, studio glaze chemistry (UMF/Seger calculations), Orton/SK pyrometric cone charts, and GHS/SDS hazard classifications are taught in **English** in Ghana (e.g., KNUST ceramics programmes) and have no settled Twi textbook or supplier catalogue terminology. Accordingly:

- Attested Asante Twi craft, material, and everyday words are used directly in AOC 1978 spelling (without tone marks in everyday UI and prose).
- Modern ceramic chemistry, oxide names, UMF/Seger stoichiometry, kiln controllers, pyrometric cones, and GHS/respirator terms are bridged cleanly via **English**, with `{{en: ...}}` in guides and `<en>...</en>` in tagged UI messages where `terms.md` marks **show English**.
- Unverified technical terms, software UI conventions, and choices are marked **`Native check`** / **`No source`** below for review by Akan-speaking potters.
- **Region (`GH`, Ghana):** `lib/regions/` verifies Ghana's emergency number **`112`** (National Ambulance Service, free, 24 hours, every day, `https://nas.gov.gh/`, `verified` `2026-10-30`), Ministry of Health (`https://www.moh.gov.gh/`, `verified` `2026-10-30`), no confirmed national public poison hotline (`poison: []`), no statutory numeric silica OEL (`workplace` omitted), no confirmed ceramic Pb/Cd migration table (`food` omitted), and `shops: []`. Ghana defaults to firing by **temperature (`°C`)**, the **`US`** standard material library, and currency **`GHS`** (`GH₵1,234.50`, **2 decimal digits**).

## 1. Style sheet

### Script, orthography, and normalization

- **Orthography (AOC 1978, Asante Twi):** Standard Akan Latin alphabet (`a b d e ɛ f g h i k l m n o ɔ p r s t u w y` and digraphs `dw gy hw hy kw ky nw ny tw`). Write **`ɛ` (`U+025B`), `Ɛ` (`U+0190`), `ɔ` (`U+0254`), `Ɔ` (`U+0186`)** cleanly; never substitute `e` or `o` for `ɛ` or `ɔ` in Twi words (`dɔteɛ`, `kɔ`, `ɛsɛ`, `wɔ`, `sɛ`, `tɛkrɛma`, `ɔnwemfo`, `bɛtumi`). Use Asante Twi forms (`dɔteɛ`, `nsuo`, `kukuo`, `sɛdeɛ`, `-ɛ`/`-o` endings where standard in Asante Twi).
- **Tone marks:** Omit tone marks in everyday UI and running prose (matching standard Ghanaian AOC 1978 school, digital, and publishing practice).
- **Normalization:** Unicode **NFC** everywhere (`text.normalize('NFC') === text`). No stray zero-width characters (`U+200B`, `U+200C`, `U+200D`).
- **Apostrophes:** Use the typographic apostrophe **`’` (`U+2019`)** for Twi elisions (`w’abusua`, `m’adwuma`) and borrowed English possessives (`John Britt’s`, `Orton’s`), avoiding straight `'` in ICU messages so it never interacts with `{`, `}`, or `#`. Prefer Twi possessive phrasing (`a ɛwɔ Orton mu`, `Orton nhyehyɛeɛ`) over `'s` wherever natural.

### Register, buttons, and syntax

- **Register:** Clear, respectful, plain everyday Asante Twi, addressing one reader with **`wo` / `wo-`** (`Paw`, `Hyɛ mu`, `Bra`, `sɛ wohye a...`). Use **`yɛn` / `yɛ-`** where the English says "we" (Glazecalc: `Yɛkyerɛ`, `Yɛntumi`). Avoid slang or archaic royal court register. **Native check**.
- **Buttons and menu commands:** Bare imperative verb phrase without trailing period (`Sie` Save, `Sie sɛ foforɔ` Save as a copy, `Fa ka ho` Add, `Yi firi mu` Remove, `Pepa` Delete, `Gyae` Cancel, `Toto ho` Compare, `Printi` / `Tintim` Print, `Kɔ mu` Sign in, `Firi mu` Sign out). **Native check**.
- **Headings, tabs, and field labels:** Noun phrases in sentence case (`Nhyehyɛeɛ`, `Recipe ahodoɔ`, `Nneɛma`, `Adeɛ no din:`). Keep colons on field labels where English has one, without adding a space before `:` (`Din:`).
- **Ongoing actions:** `Ɛresisi…` / `Ɛreyi firi mu…`, `Ɛrekora…` / `Ɛresoma…`.
- **Errors:** Clear, direct statements ending with `.` (`Antumi ansie.`, `Biribi ankɔ yie.`).
- **Safety modal verbs (never soften or strengthen; NEVER use `ɔhyɛ` for firing):**
  - "must" -> **`ɛsɛ sɛ`** / **`ɛhia paa sɛ`** (avoid `ɔhyɛ` altogether so it is never confused with firing)
  - "must not" / "never" -> **`ɛnsɛ sɛ`** / **`mma kwan mma ... da`** / **`nyɛ ... da`**
  - "should" -> **`ɛyɛ papa sɛ`** / **`ɛho hia sɛ`** (keep distinct from "must" = `ɛsɛ sɛ`)
  - "may" (hazard/possibility) -> **`bɛtumi`** / **`tumi`**
  - "some" (e.g., "may contain some fine quartz") -> **`bi`** / **`kakraa bi`** (never soften or drop qualifiers where English distinguishes them).

### Capitalization and punctuation

- **Capitalization:** Sentence case everywhere (no English Title Case). Languages (`Akan`, `Borɔfo`), days, and months follow Twi sentence-case conventions (CLDR month names capitalized as proper nouns: `Ɔpɛpɔn`, `Ɔgyefoɔ`, `Ɔbɛnem`, `Oforisuo`, `Kɔtɔnimma`, `Ayɛwohomumɔ`, `Kitawonsa`, `Ɔsannaa`, `Ɛbɔ`, `Ahinime`, `Obubuo`, `Ɔpɛnimma`). Trade names, codes, and abbreviations (`Orton`, `Seger`, `Glazecalc`, `UMF`, `LOI`, `SG`, `GHS`, `SDS`) keep their standard casing.
- **Punctuation:** Standard Latin punctuation (`.`, `,`, `:`, `;`, `?`, `!`) with no space before punctuation marks. Quotations use `“…”` or `"..."` matching English. Ranges use an en dash `–` without spaces, unit once at the end (`1222–1240 °C`, `cone 06–04`). Ratios keep unspaced colons (`{ratio}:1`, `0.2:0.8`).

### Numbers, digits, units, and dates (`decimalPoint('ak') === true`)

- **Digits:** ASCII digits **`0–9`** always. Never turn a written-out number ("two coats", "per kg") into a digit, and never insert a digit absent from English.
- **Decimals and grouping (CLDR `ak-GH`):**
  - **Decimal point `.`**: `1.5`, `0.01 g`, `100.086 g`, `3.5 µg/dL`, `SG 1.45` (matching English and CLDR `ak-GH`).
  - **Thousands comma `,`**: `12,500 g`, `20,000`; 4-digit temperatures remain ungrouped (`1222 °C`, `2232 °F`, matching English).
- **Units:** Keep ALL international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `mm`, `cm`, `m³`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `µg/dL`, `µg/mL`, `mg/m³`, `µm`) untouched. Put a space before every unit (`100 g`, `1222 °C`), and **no space before `%`** (`5%`, `15%`, matching CLDR `ak-GH`).
- **Inches and feet:** Keep **`inch`** / **`inches`** and **`foot`** / **`feet`** (established English technical measurement words in Ghanaian ceramics/building), keeping the metric equivalent in brackets as in English (`18 inches (46 cm)`, `3 feet (0.9 m)`). **Native check**.
- **Dates & clock times:** Gregorian dates using standard Twi month names (`14 Ahinime 2026` / `14, Ahinime, 2026`). Always use the **24-hour clock** (`20:00`, `08:00 kɔsi 20:00`) in prose so automated figure checks match English cleanly.

### Plural forms (CRITICAL: `0 -> one` and `1 -> one`)

CLDR `Intl.PluralRules('ak')` has two categories: **`one`** and **`other`**, where **`one` selects BOTH `0` AND `1`** (`0 -> one`, `1 -> one`, `1.5 -> other`, `2 -> other`).

- Every ICU `{arg, plural, ...}` MUST provide both `one {...}` and `other {...}`.
- Keep `=0 {...}` and `=1 {...}` wherever English already has them.
- **CRITICAL (`plural_one_tests.ts` / `i18n-check.mjs`):** Whenever English's `one {...}` branch omits `#` (meaning strictly `1`, e.g., `"your passkey"`, `"the material"`, `"A number"`) and has no `=0`, you **MUST add explicit `=1 {...}` BEFORE `one {...}`** and ensure `one {...}` includes `#` (so `0` displays safely and passes `exactOneProblems`). Example:

```text
{count, plural, =1 {Sɛ wobɛdum a, yi wo passkey firi Passkeys ase, wɔ atifi ha.} one {Sɛ wobɛdum a, yi wo passkeys # firi Passkeys ase, wɔ atifi ha.} other {Sɛ wobɛdum a, yi wo passkeys # firi Passkeys ase, wɔ atifi ha.}}
```

In Asante Twi, animate/count nouns can mark plural with `a-`/`n-`/`m-` prefixes (`kukuo`/`nkuku`, `adeɛ`/`nneɛma`, `nsɛmfua`) or remain invariant after a numeral (`recipe #`, `akwantu #`); in ICU `other` (and `one` with `#`), keeping the numeral explicit with `#` makes `0` and `2+` unambiguous.

### Cones and the unity formula

- **Orton cones:** `Orton cone` (`cone 6`, `cone 06`, always keeping the leading zero: "cone 06" -> `cone 06`). "fire to cone 6" -> `hye kɔsi cone 6`. **SK cones:** `SK cone` (`SK 6a`, `SK 8`). Never convert Seger/SK numbers to Orton numbers.
- **Unity formula:** `unity formula (UMF)` / `Seger nhyehyɛeɛ (UMF)` at first use, then `UMF` / `unity formula`. Short UI labels: `Unity formula` / `Unity:`. Keep `UMF`, `LOI`, `SG` as Latin abbreviations.

### Guide titles (exact match across all 22 files)

| Key                        | English                                   | Akan (`ak`)                                      | Status       |
| -------------------------- | ----------------------------------------- | ------------------------------------------------ | ------------ |
| `glazingBasics`            | Glazing from first principles             | Glaze ho nnyinasoɔ firi mfitiaseɛ                | Native check |
| `makingAGlaze`             | How to make a glaze                       | Sɛdeɛ wɔyɛ glaze                                 | Native check |
| `safeMixing`               | Safe mixing and ventilation               | Mfra a ahobammɔ wɔ mu ne mframa pa               | Native check |
| `homeSafety`               | Don't poison your family                  | Mma w’abusua awuduro                             | Native check |
| `firing`                   | Firing a basic kiln                       | Kiln mu hye a ɛnyɛ den                           | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | Glaze nkontabuo ho nkyerɛkyerɛ                   | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | Sua adeɛ wɔ John Britt glaze adesua a ɛyɛ kwa mu | Native check |

The `homeSafety` title keeps English's direct imperative warning (**Mma w’abusua awuduro**), never softened.

### Pitfalls (CRITICAL)

- **`ɔhyɛ` vs `hye` / `ogya` (CRITICAL):** NEVER use **`ɔhyɛ`** for kiln firing! In Twi, `ɔhyɛ` means compulsion, force, or obligation—NOT firing. Always use **`hye`** (verb: to fire/burn) or **`ogya-hye` / `kiln hye`** (noun: firing), and **`ogya`** for fire/heat.
- **dɔteɛ**: means earth/soil in general as well as clay. Write **`dɔteɛ (potter’s clay)`** or **`ɔnwemfo dɔteɛ`** where garden soil could be confused with potter's clay.
- **sumbui (`lead, Pb`)**: attested Twi word for lead metal. Always write **`sumbui (lead, Pb)`** on first use in safety/chemistry contexts and keep **`(Pb)`** in every warning so it is unmistakably the toxic heavy metal.
- **silica vs silicon vs silicone**: `silica` is silicon dioxide (`SiO₂`); `silicon` is the chemical element (`Si`); `silicone` is the synthetic polymer/rubber. Never mix them.
- **bukyia vs fononoo vs kiln**: `bukyia` is a three-stone cooking hearth/stove, never a ceramic kiln. Use **`kiln`** with the gloss **`(ogya-hye fononoo)`** at first use.
- **ahosuo / aduru vs glaze**: `ahosuo` is colour and `aduru` is paint/medicine/dye—never "glaze". Keep **`glaze`** (with gloss **`ahwehwɛ a wɔde dura kukuo ho`** at first use).
- **nso vs mfuturo**: `nso` is ash (**dua nso** = wood ash); **`mfuturo`** is airborne dust/powder. Never confuse them.
- **respirator**: never confuse with a hospital ventilator; write **`respirator (mfuturo-yi mask)`** at first use, then **`respirator`**.
- **nneɛma vs nnwinnadeɛ**: use **`nneɛma`** for raw materials (`glaze nneɛma`) and **`nnwinnadeɛ`** for tools/equipment.

## 2. Glossary

Rows marked **show English** take `<en>...</en>` in tagged UI messages and `{{en: ...}}` in guides at first use in each section. Every unverified technical term is marked **No source / Native check**.

### 2.1 Glaze and its chemistry

| English                                         | Akan (`ak`)                                                                     | Notes                                                       |
| ----------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| glaze **show English**                          | glaze (ahwehwɛ a wɔde dura kukuo ho); fa glaze gu so                            | English bridge; never `ahosuo`/`aduru`. **Native check**.   |
| glass former **show English**                   | glass former (ahwehwɛ-yɛ adeɛ)                                                  | No source, **Native check**.                                |
| flux **show English**                           | flux (adeɛ a ɛma nneɛma nane)                                                   | English bridge; **Native check**.                           |
| stabilizer **show English**                     | stabilizer (adeɛ a ɛma glaze akyen)                                             | English bridge; **Native check**.                           |
| oxide                                           | oxide                                                                           | English chemistry; formulas kept verbatim.                  |
| R₂O and RO                                      | R₂O ne RO                                                                       | Symbols kept verbatim.                                      |
| alkali, alkaline                                | alkali, alkaline                                                                | English chemistry.                                          |
| unity molecular formula (UMF) **show English**  | unity molecular formula (UMF) / Seger nhyehyɛeɛ                                 | Short UI: `Unity formula`, `Unity:`. **Native check**.      |
| unity                                           | unity (ma fluxes nyinaa nka bɔ mu nyɛ 1)                                        | **Native check**.                                           |
| limit formula (target formula) **show English** | limit formula / target formula                                                  | Keep distinct from legal exposure limits. **Native check**. |
| silica to alumina ratio **show English**        | silica ne alumina nkitahodie (ratio)                                            | English bridge; `{ratio}:1`. **Native check**.              |
| flux balance                                    | flux nkyekyɛmu (balance)                                                        | **Native check**.                                           |
| oxide analysis (chemical analysis)              | oxide nhwehwɛmu (oxide analysis) / chemical analysis                            | English chemistry.                                          |
| formula (raw, fired)                            | formula (mono / ansa na wɔahye; deɛ wɔahye awie)                                | **Native check**.                                           |
| loss on ignition (LOI) **show English**         | loss on ignition (LOI, mu duru a ɛyera wɔ ogya mu)                              | Keep `LOI` abbreviation. **Native check**.                  |
| mole                                            | mole                                                                            | English chemistry (`mol`).                                  |
| molecular weight                                | molecular weight (mole mu duru)                                                 | **Native check**.                                           |
| equivalent weight, fired weight                 | equivalent weight, fired weight (mu duru wɔ ogya akyi)                          | **Native check**.                                           |
| melt (noun)                                     | glaze a anane (melt)                                                            | Never `nsuo` (the slurry). **Native check**.                |
| thermal expansion **show English**              | thermal expansion (ɔhyew mu trɛw)                                               | **Native check**.                                           |
| stiff, fluid, runny (viscosity)                 | ɛyɛ den, ɛtene yie (fluid), ɛsene dodo (runny)                                  | **Native check**.                                           |
| raw, fired                                      | mono (raw, ɛnhyeeɛ), wɔahye (fired)                                             | Not uncooked food; **Native check**.                        |
| gloss, satin, matte                             | ɛhyerɛn (gloss), satin, ɛnhyerɛn (matte)                                        | **Native check**.                                           |
| opaque, transparent, translucent, clear         | opaque (ɛnsɛn hann mu), transparent (ɛda mu), translucent, clear (ɛda hɔ pefee) | **Native check**.                                           |
| stable, durable                                 | gyina pintinn (stable), ɛkyɛ (durable)                                          | **Native check**.                                           |
| crystals, crystalline                           | crystals, crystalline                                                           | Keep `crystalline silica` distinct for dust hazard.         |
| boron blue                                      | “boron blue”                                                                    | Keep quotation marks. **Native check**.                     |
| celadon                                         | celadon                                                                         | Loanword.                                                   |
| tenmoku (temmoku)                               | tenmoku (temmoku)                                                               | Loanword.                                                   |

### 2.2 Materials and oxides

| English                                   | Akan (`ak`)                                         | Notes                                                 |
| ----------------------------------------- | --------------------------------------------------- | ----------------------------------------------------- |
| silica (SiO₂) **show English**            | silica (SiO₂)                                       | English; never `silicon` (Si) or `silicone`.          |
| alumina (Al₂O₃)                           | alumina (Al₂O₃)                                     | Formal: `aluminum oxide`.                             |
| boron (B₂O₃)                              | boron (B₂O₃)                                        | Formal: `boric oxide`.                                |
| potash (K₂O) **show English**             | potash (K₂O)                                        | Distinct from `potassium carbonate`.                  |
| soda (Na₂O) **show English**              | soda (Na₂O)                                         | Distinct from `soda ash` (Na₂CO₃).                    |
| lithium (Li₂O)                            | lithium (Li₂O)                                      | English chemistry.                                    |
| calcium, lime (CaO)                       | calcium, lime (CaO)                                 | Not the citrus fruit (`ankaa twa`).                   |
| magnesium, magnesia (MgO)                 | magnesium, magnesia (MgO)                           | English chemistry.                                    |
| barium (BaO), barium carbonate            | barium (BaO), barium carbonate                      | Toxic in raw carbonate form.                          |
| strontium (SrO)                           | strontium (SrO)                                     | Less toxic stand-in for barium.                       |
| zinc (ZnO), zinc oxide                    | zinc (ZnO), zinc oxide                              | English chemistry.                                    |
| lead (PbO)                                | sumbui (lead, PbO) / lead oxide                     | Attested `sumbui`; keep `(Pb)`/`(lead)` clear.        |
| iron (red, black iron oxide)              | dadeɛ (iron), red iron oxide / black iron oxide     | Attested `dadeɛ` (iron).                              |
| titanium, titania (TiO₂)                  | titanium, titania (TiO₂)                            | English chemistry.                                    |
| raw materials (materials)                 | nneɛma (glaze nneɛma)                               | UI tab/column `Nneɛma`. **Native check**.             |
| feldspar (spar) **show English**          | feldspar                                            | English geology.                                      |
| nepheline syenite **show English**        | nepheline syenite                                   | English geology.                                      |
| Cornish stone                             | Cornish stone                                       | Trade/mineral name kept.                              |
| kaolin **show English**                   | kaolin (hyirew fitaa)                               | English + Twi gloss (_hyirew_ = white kaolin clay).   |
| calcined                                  | calcined (deɛ wɔahye no ansa)                       | **Native check**.                                     |
| ball clay **show English**                | ball clay (dɔteɛ a ɛyɛ mmerɛ)                       | Loan + gloss. **Native check**.                       |
| bentonite                                 | bentonite                                           | Mineral name.                                         |
| slip clay                                 | slip clay (dɔteɛ a ɛnane bɛyɛ glaze)                | **Native check**.                                     |
| whiting **show English**                  | whiting (calcium carbonate)                         | **Native check**.                                     |
| dolomite, talc                            | dolomite, talc                                      | Mineral names.                                        |
| wollastonite                              | wollastonite                                        | Mineral name.                                         |
| flint **show English**                    | flint                                               | English bridge.                                       |
| quartz                                    | quartz                                              | Mineral name.                                         |
| frit **show English**                     | frit                                                | English ceramics.                                     |
| raw borates (borax, colemanite, ulexite)  | raw borates (borax, colemanite, ulexite)            | **Native check**.                                     |
| soda ash, bone ash, wood ash              | soda ash, nnompe nso (bone ash), dua nso (wood ash) | Attested `nso` (ash), `nnompe` (bones), `dua` (wood). |
| colorant **show English**                 | colorant (ahosuo-ma adeɛ)                           | **Native check**.                                     |
| stain **show English**                    | stain (ahosuo a wɔahye awie)                        | Never `nkae` (dirt/spot). **Native check**.           |
| cobalt, copper, chrome, manganese, nickel | cobalt, kɔbere (copper), chrome, manganese, nickel  | Attested `kɔbere` (copper).                           |
| rutile, opacifier, zircon, suspender      | rutile, opacifier, zircon, suspender                | **Native check**.                                     |
| refractory                                | refractory (ɛgyina ogya kɛseɛ ano)                  | **Native check**.                                     |

### 2.3 Clay, ware and firing stages

| English                               | Akan (`ak`)                                                 | Notes                                           |
| ------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------- |
| clay body (body) **show English**     | dɔteɛ (clay body)                                           | Attested `dɔteɛ`. Never human body (`nipadua`). |
| ware (pot, piece)                     | nkukuo / kukuo, adeɛ                                        | Attested `kukuo` / `nkuku`.                     |
| functional ware                       | nkukuo a wɔde di aduane ne nsuo                             | **Native check**.                               |
| earthenware **show English**          | earthenware (kukuo a wɔnhyee no kɛseɛ)                      | **Native check**.                               |
| stoneware **show English**            | stoneware (kukuo a wɔahye no yie ama ayɛ den)               | **Native check**.                               |
| porcelain                             | porcelain                                                   | Loanword.                                       |
| vitreous, porous                      | vitreous (ayɛ sɛ ahwehwɛ), porous (ɛwɔ ntokuru a ɛtwe nsuo) | **Native check**.                               |
| greenware **show English**            | greenware (kukuo mono a wɔnhyeeɛ)                           | Not green in colour (`ahabanmono`).             |
| leather-hard, bone dry                | ɛyɛ den kakra (leather-hard), awo koraa (bone dry)          | **Native check**.                               |
| bisque (UK: biscuit) **show English** | bisque (ogya-hye a ɛdi kan)                                 | Never cookie/biscuit. **Native check**.         |
| glaze firing **show English**         | glaze hye                                                   | **NEVER** `ɔhyɛ`. **Native check**.             |
| once-firing **show English**          | hye prɛko pɛ                                                | **Native check**.                               |
| slip, engobe, underglaze              | slip (dɔteɛ nsuo), engobe, underglaze                       | **Native check**.                               |
| foot, low/mid/high fire, raku         | aseɛ (foot), ogya ketewa / mfimfini / kɛseɛ, raku           | Never human foot (`nan`). **Native check**.     |

### 2.4 Kilns, cones and firing

| English                                                                                | Akan (`ak`)                                                       | Notes                                                                 |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| electric / gas / manual kiln                                                           | anyinam ahoɔden kiln / gas kiln / nsa-no-ano kiln                 | Distinguish `kiln (ogya-hye fononoo)` from `bukyia` (cooking hearth). |
| firing, to fire, load                                                                  | hye (ogya-hye); hye; de nkukuo hyɛ kiln mu (load)                 | Attested `hye` (to fire/burn). **NEVER `ɔhyɛ`!**                      |
| kiln shelf, element                                                                    | kiln shelf, kiln element (ogya-ma dadeɛ)                          | Never chemical `element`. **Native check**.                           |
| cone (pyrometric cone) **show English**                                                | cone (pyrometric cone)                                            | Keep leading zero (`cone 06`).                                        |
| witness cone **show English**                                                          | witness cone                                                      | **Native check**.                                                     |
| cone pack **show English**                                                             | cone pack (cones mmiɛnsa a wɔahyehyɛ abɔ mu)                      | **Native check**.                                                     |
| heatwork **show English**                                                              | heatwork (ɔhyew ne berɛ adwuma)                                   | **Native check**.                                                     |
| heating rate, peak, ramp **show English**, hold **show English**                       | ɔhyew kɔ-soro ntɛmntɛm (rate), atifi (peak), ramp, hold (kura mu) | **Native check**.                                                     |
| controller, cone offset                                                                | controller, cone offset                                           | **Native check**.                                                     |
| kiln sitter **show English**, limit timer                                              | kiln sitter, limit timer                                          | Keep `kiln sitter` as loan. **Native check**.                         |
| pyrometer, thermocouple, peephole                                                      | pyrometer, thermocouple, nhwɛ-mu tokuru (peephole)                | **Native check**.                                                     |
| vent, downdraft vent, hood vent                                                        | vent (mframa-yi afidie), downdraft vent, hood vent                | **Native check**.                                                     |
| candling **show English**, quartz inversion **show English**                           | candling (ɔhyew brɛoo a ɛyi nsuo), quartz inversion               | **Native check**.                                                     |
| oxidation **show English**, reduction **show English**, drop-and-hold **show English** | oxidation, reduction, drop-and-hold                               | **Native check**.                                                     |
| kiln wash, stilt, cookie                                                               | kiln wash, stilt, cookie (bisque dɔteɛ a wɔde si aseɛ)            | **Native check**.                                                     |

### 2.5 Defects and glaze fit

| English                                                             | Akan (`ak`)                                                         | Notes                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------- |
| glaze fit **show English**                                          | glaze fit (sɛdeɛ glaze ne dɔteɛ hyia)                               | **Native check**.                                     |
| crazing **show English**, crackle                                   | crazing (mpaapaeɛ nketewa), crackle                                 | Not "crazy". **Native check**.                        |
| shivering **show English**                                          | shivering (glaze a ɛpepa firi ano)                                  | Not shivering with cold. **Native check**.            |
| crawling **show English**                                           | crawling (glaze a ɛtwetwe kɔ bɛɛbiako)                              | Keep baby crawling (`wea`) distinct in `home-safety`. |
| pinholing **show English**, blistering                              | pinholing (ntokuru nketewa), blistering (ahuru)                     | **Native check**.                                     |
| running, devitrification **show English**, dunting **show English** | ɛsene (running), devitrification, dunting (kukuo a ɛpae wɔ ogya mu) | **Native check**.                                     |
| leaching **show English**                                           | leaching (dɔteɛ/awuduro a ɛtwe kɔ aduane mu)                        | **Native check**.                                     |

### 2.6 Making and applying glaze

| English                                                                                              | Akan (`ak`)                                                              | Notes                                |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------ |
| batch, batch recipe                                                                                  | batch (dodow a wɔrefra prɛko), batch recipe                              | **Native check**.                    |
| scale (weighing), tare                                                                               | nsania (scale), tare (yi adeɛ a ɛda so mu duru firi ho)                  | Attested `nsania`.                   |
| slurry **show English**, slake                                                                       | glaze nsuo (slurry), gya ma ɛnsɔ nsuo (slake)                            | **Native check**.                    |
| sieve, mesh                                                                                          | sɔneeɛ (sieve), mesh                                                     | Attested `sɔneeɛ`. **Native check**. |
| specific gravity (SG) **show English**, °Bé                                                          | specific gravity (SG), degrees Baumé (°Bé)                               | Keep `SG`. **Native check**.         |
| thixotropy **show English**, flocculant **show English**, deflocculant **show English**              | thixotropy, flocculant, deflocculant                                     | **Native check**.                    |
| dipping, pouring, brushing, spraying                                                                 | de bɔ nsuo mu (dipping), hwie gu so (pouring), de brɔɔhyi ka, pete gu so | **Native check**.                    |
| wax resist **show English**, test tile **show English**, line blend **show English**, triaxial blend | wax resist, test tile, line blend, triaxial blend                        | **Native check**.                    |

### 2.7 Health and safety

Never soften warnings or change modal verbs (`must` / `should` / `may` / `never`). Keep chemical formulas and GHS codes (`H302`, `H350`, `H360FD`, `GHS08`) verbatim.

| English                                              | Akan (`ak`)                                                     | Notes                                     |
| ---------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------- |
| dust                                                 | mfuturo                                                         | Distinct from `nso` (ash).                |
| respirable crystalline silica (RCS) **show English** | respirable crystalline silica (RCS)                             | English OSH term. **Native check**.       |
| silicosis, COPD                                      | silicosis (ahrawa mu yareɛ), COPD                               | **Native check**.                         |
| respirator                                           | respirator (mfuturo-yi mask)                                    | Never hospital ventilator.                |
| poison, toxic, harmful                               | awuduro (poison); ɛyɛ awuduro (toxic); ɛtumi pira (harmful)     | Attested `awuduro`. Keep toxic > harmful. |
| food safe **show English**, lead-free                | ɛyɛ ma aduane (food safe), sumbui (Pb) nni mu (lead-free)       | Distinct concepts! **Native check**.      |
| liner glaze **show English**                         | liner glaze (glaze a ɛwɔ kukuo mu)                              | **Native check**.                         |
| local exhaust ventilation (LEV) **show English**     | local exhaust ventilation (LEV, afidie a ɛtwe mfuturo wɔ baabi) | **Native check**.                         |
| safety data sheet (SDS)                              | safety data sheet (SDS)                                         | Keep `SDS` clear. **Native check**.       |
| at most / no more than                               | ɛmmoro ... so                                                   | Distinct from "less than" (`ɛsua kyɛn`).  |
| at least                                             | anyɛ yie koraa no                                               |                                           |

### 2.8 The app's own words

| English                   | Akan (`ak`)                                                           | Notes                                               |
| ------------------------- | --------------------------------------------------------------------- | --------------------------------------------------- |
| recipe, Recipes           | recipe; Recipe ahodoɔ                                                 | **Native check**                                    |
| studio notebook           | adwuma nwoma (studio notebook)                                        | **Native check**                                    |
| Materials, Additives      | Nneɛma; Nneɛma nka-ho ne ahosuo                                       | **Native check**                                    |
| Compare, Settings         | Toto ho; Nhyehyɛeɛ                                                    | **Native check**                                    |
| Library, Standard         | Nneɛma Kora-bea (Library); Standard                                   | **Native check**                                    |
| My materials              | Me nneɛma                                                             | **Native check**                                    |
| Save, Save as a copy      | Sie; Sie sɛ foforɔ                                                    | **Native check**                                    |
| Remove, Delete            | Yi firi mu; Pepa                                                      | **Native check**                                    |
| Cancel, Sign in, Sign out | Gyae; Kɔ mu; Firi mu                                                  | **Native check**                                    |
| Trial, Trash              | Nsɔhwɛ (Trial); Bola so (Trash)                                       | Never "guest".                                      |
| Translation notice        | "AI na ɛkyerɛɛ kratafa yi ase firii Borɔfo mu..." (plainNotice: true) | Keep full English-bridge notice verbatim in intent. |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `R₂O`, `RO`), cone numbers (`022` to `42`), mesh numbers (`80`, `325 mesh`), unit symbols (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `lb`, `oz`, `%`, `ppm`, `mg/m³`, `kWh`), codes and standards (`N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`, `EN 149`, `HEPA`, `Class M`, `ASTM C738`, `ISO 6486`, `84/500/EEC`, `(EU) 2017/2398`, `H360FD`, `GHS08`), trade names (`Ferro 3134`, `Custer Spar`, `Gerstley Borate`, `Orton`, `Seger`, `Skutt`, `Dawson`, `Glazecalc`), placeholders (`{name}`, `{count}`), tags (`<settings>`, `<en>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `:::orton`, `::poison-lines`).

## Clay labels (2026-12)

| English                                                        | Akan (`ak`)                                                          | Note                                                                                                                                        |
| -------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone (data sheet)                                     | cone a wɔhyee no                                                     | Data-sheet heading. **Native check**.                                                                                                       |
| water of plasticity                                            | nsuo ma mmerɛyɛ                                                      | As `materialSheet.waterOfPlasticity` and `workspace.waterHeading`. **Native check**.                                                        |
| particle size, finer than 1 µm                                 | particle kɛseɛ; particles a ɛsua kyɛn 1 µm                           | As the records. **Native check**.                                                                                                           |
| dry strength                                                   | wesee ahoɔden                                                        | _wesee_ (dry) as the clay file. No source, **Native check**.                                                                                |
| density of the solids                                          | solids no density                                                    | _solids_ as `vitrification.solidsSg`. **Native check**.                                                                                     |
| red earthenware, white earthenware                             | earthenware kɔkɔɔ, earthenware fitaa                                 | White as the clay guide's table. **Native check**.                                                                                          |
| red clay                                                       | dɔteɛ kɔkɔɔ                                                          | Material class. **Native check**.                                                                                                           |
| flameware                                                      | flameware                                                            | The records keep "flameware"; no gloss in a badge. No source, **Native check**.                                                             |
| sculpture                                                      | ohoni; ohoni-yɛ (forming)                                            | As the records. **Native check**.                                                                                                           |
| paper clay                                                     | paper clay                                                           | Kept, as stoneware; no gloss in a badge. No source, **Native check**.                                                                       |
| throwing, handbuilding                                         | wheel so nwene, nsa nwene                                            | Throwing as the clay guide. **Native check**.                                                                                               |
| slip casting, pressing, extruding                              | slip-hwie wɔ mold mu, dɔteɛ-mia wɔ mold mu, dɔteɛ-pia fa extruder mu | _mold_ and _mia_ (press) as the records; the clay guide and the records name the extruder too. No source, **Native check**.                 |
| jiggering, jollying                                            | jiggering, jollying                                                  | Kept. No source.                                                                                                                            |
| fire clay, plasticizer, grog, molochite, kyanite, pyrophyllite | fire clay, plasticizer, grog, molochite, kyanite, pyrophyllite       | Kept, as the records and the chemistry.                                                                                                     |
| ice water, boiling water                                       | nsukyenee nsuo, nsuo a ɛrehuruhuru                                   | As the clay guide's text and BWIW heading; its IWCT heading still says "Nsuo-nwunu", "Nsuo-hyew" (waits for the English). **Native check**. |
| pressure cooker                                                | pressure cooker                                                      | Kept. No source.                                                                                                                            |
| bend test                                                      | nkyea sɔhwɛ                                                          | No source, **Native check**.                                                                                                                |
| passed, crazed, shivered (fit result)                          | ɛtwaa mu, ɛnyaa crazing, ɛnyaa shivering                             | As the clay guide and `recipeFit.benchmark`. **Native check**.                                                                              |
