# Sesotho (South Africa): tataiso ya setaele le lenaane la mantswe (style sheet and glossary)

For translating Glazecalc into **Southern Sotho / Sesotho (`st`, South African `st-ZA`)** under standard South African PanSALB orthography (`Sesotho`, `dir: 'ltr'`, Unicode **NFC**), written for potters in **South Africa (`ZA`)** and **Lesotho (`LS`)**. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `st` message, email, and guide follows this page so that a potter meets one consistent term for one concept across the entire app.

**Target orthography and `COUNTRY_OF` pinning (`st-ZA`):** Glazecalc pins `'st' -> 'ZA'` in `COUNTRY_OF` (`client/app/core/first-render.ts`) so that pre-rendered pages target South Africa (`ZA`, Orton cones, °C, `US` material library, currency `ZAR`) even with Lesotho (`LS`, firing by temperature, `US` library, currency `LSL`) in `REGIONS`. **Every `st` file MUST strictly use South African Sesotho (`st-ZA`) orthography and NEVER Lesotho (`st-LS`) orthography**, matching Node 24 CLDR `st` and `round-18-prep.md`:

- **`di` / `du`** (NEVER `li` / `lu`): `dijo`, `dipitsa`, `dipalo`, `dintlha`, `ditaelo`, `dumella`, `dula`.
- **`tjh`** (NEVER `ch`): `tjhefo`, `ho tjhesa`, `setjhaba`, `ntjha`, `tjhate`.
- **`kg`** (NEVER `kh` for `/kxʰ/`): `mokgwa`, `kgona`, `kgolo`, `kgetha`, `kgatello`, `kgahlanong`, `kgothaletsa`.
- **`ya` / `wa`** (NEVER `ea` / `oa`, and `jwalo`/`jwang`/`yona`/`wena` instead of `joalo`/`joang`/`eona`/`oena`): `ya`, `wa`, `tsamaya`, `sebediswa`, `tshwanela`, `metswa`.
- **`tsh`** (NEVER `tš`): `tshwanela`, `tshireletso`, `tshwao`, `bontsha`, `ntsha`, `tshebediso`, `tshekatsheko`.
- **`mm` / `nn`** (NEVER `'m` / `'n`): `mme`, `mmala`, `mmele`, `mmoho`, `mmopi`, `nnete`, `nna`, `nngwe`.

**Notice (`plainNotice: true`):** Sesotho (`st`) is a `plainNotice` language (`lib/regions/languages.js`, `docs/round-18-prep.md`). Machine and AI translation of Sesotho ceramic chemistry, pyrometric cones, and regulatory/GHS text has limited published verification compared with major European or East Asian languages, so the notice stays plain, links directly to the English page, and keeps a short reminder at the top of every page once dismissed. Keep every technical prose bridge clear and never shorten the notice strings.

**What the sources could and could not give.** Sesotho pottery traditions (traditional clay pots _dipitsa tsa letsopa_, _nkho_, _lefiso_, _ho bopa_ to mould/shape clay, _mmopi_ potter, _letsopa_ potter's clay, _molora_ ash, _lerole_ dust, _metsi_ water, _mollo_ fire, _loto_ lead, _tshepe_ iron, _koporo_ copper, _tjhefo_ poison, _sekala_ weighing scale, _sefe_ sieve) provide solid everyday and craft vocabulary. However, modern studio glaze chemistry (UMF/Seger calculations), Orton/SK pyrometric cone charts, and GHS/SDS hazard classifications are taught in **English** in South Africa and have no settled Sesotho ceramics textbook or supplier catalogue terminology. Accordingly:

- Attested South African Sesotho craft, material, and everyday words are used directly in standard `st-ZA` orthography.
- Modern ceramic chemistry, oxide names, UMF/Seger stoichiometry, kiln controllers, pyrometric cones, and GHS/respirator terms are bridged cleanly via **English**, with `{{en: ...}}` in guides and `<en>...</en>` in tagged UI messages where `terms.md` marks **show English**.
- Unverified technical terms, software UI conventions, and choices are marked **`Native check`** / **`No source`** below for review by Sesotho-speaking potters.
- **Region data (`ZA` and `LS`):**
  - **South Africa (`ZA`):** `lib/regions/safety.js` verifies emergency ambulance **`10177`**, police **`10111`**, mobile **`112`**, Poisons Information Helpline **`0861 555 777`** (08:30 to 01:30 next morning, every day; verified `2026-10-30`), National Department of Health (`https://www.health.gov.za/`). Fires by **Orton cones (`°C`)**, **`US`** material library, currency **`ZAR`** (`R 1,234.50`, 2 decimals).
  - **Lesotho (`LS`):** `lib/regions/safety.js` verifies national emergency **`112`**, ambulance **`121`** (24 hours), fire **`122`**, police **`123`** (verified `2026-11-30`), Ministry of Health (`https://health.gov.ls/`). Fires by **temperature (`°C`)**, **`US`** material library, currency **`LSL`** (`M 1,234.50`, 2 decimals).

## 1. Style sheet

### Script, orthography, and normalization

- **Orthography (`st-ZA`):** Standard South African Sesotho Latin alphabet without tone marks in UI and running prose (`a b d e f g h i j k l m n o p q r s t u w y` and standard digraphs/trigraphs `di du kg kh ng ny ph qh sh th tj tjh tl tlh ts tsh`). Never use Lesotho `li`/`lu`, `ch`, `kh` (for `/kxʰ/`), `ea`/`oa`, `tš`, `'m`/`'n`, and never use Sepedi `go` (always Sesotho `ho`).
- **Normalization:** Unicode **NFC** everywhere (`text.normalize('NFC') === text`). No stray zero-width characters (`U+200B`, `U+200C`, `U+200D`).
- **Apostrophes:** Prefer Sesotho possessive phrasing (`ya Orton`, `tsa John Britt`) over English `'s`. When writing an English possessive inside ICU messages, use typographic `’` (`U+2019`) or double `''` in plain-text scopes (`safety`, `regions`, `records`) where needed so ICU never treats `'` as a quote before `{`, `}`, or `#`.

### Register, buttons, and syntax

- **Register:** Clear, respectful, direct everyday Sesotho addressing one reader in the singular (**`wena`** / **`o`** / imperative: `Kgetha`, `Kenya`, `Boloka`, `ha o tjhesa...`). Use **`rona`** / **`re`** where English speaks as Glazecalc ("we": `Re bontsha`, `Ha re kgone`). **Native check**.
- **Buttons and menu commands:** Bare imperative verb phrase without trailing period (`Boloka` Save, `Boloka e le kopi` Save as a copy, `Kenya` Add, `Tlosa` Remove, `Hlakola` Delete, `Khansela` / `Tlohela` Cancel, `Bapisa` Compare, `Printa` Print, `Kena` Sign in, `Tswa` Sign out). **Native check**.
- **Headings, tabs, and field labels:** Noun phrases in sentence case (`Ditlhophiso`, `Di-recipe`, `Dintho tsa ho etsa glaze`, `Lebitso:`). Keep colons on field labels where English has one, without adding a space before `:`.
- **Ongoing actions:** `E ntse e boloka…`, `E ntse e tlosa…`, `E ntse e laela…`.
- **Errors:** Clear statements ending with `.` (`Ha ya kgona ho boloka.`, `Ho na le phoso.`).
- **Safety modal verbs (never soften or strengthen, never invert negatives):**
  - "must" -> **`o tshwanela ho`** / **`ho hlokahala hore`**
  - "must not" / "never" -> **`o se ke wa`** / **`le ka mohla o se ke wa`** / **`o se ke wa ... le ka mohla`**
  - "should" -> **`ho lokela ho`** / **`re eletsa hore`** (keep distinct from "must")
  - "may" (hazard/possibility) -> **`ho ka`** / **`e ka`**
  - "some" (e.g., "may contain some fine quartz") -> **`e nngwe`** / **`nyenyane`** (never drop qualifiers).

### Capitalization and punctuation

- **Capitalization:** Sentence case everywhere (no English Title Case). Languages (`Sesotho`, `Senyesemane`), months (`Pherekgong`, `Hlakola`, `Hlakubele`, `Mmesa`, `Motsheanong`, `Phupjane`, `Phupu`, `Phato`, `Lwetse`, `Mphalane`, `Pudungwana`, `Tshitwe`), and trade names/codes (`Orton`, `Seger`, `Glazecalc`, `UMF`, `LOI`, `SG`, `GHS`, `SDS`) keep their standard casing.
- **Punctuation:** Standard Latin punctuation (`.`, `,`, `:`, `;`, `?`, `!`) with no space before punctuation marks. Ranges use an en dash `–` without spaces, unit once at the end (`1222–1240 °C`, `cone 06–04`). Ratios keep unspaced colons (`{ratio}:1`, `0.2:0.8`).

### Numbers, digits, units, and dates

- **Digits:** ASCII digits **`0–9`** always (`checkDigits` rejects non-ASCII digits). Never turn a written-out number or `"per kg"` into a digit (never write `"1 kg"` for `"per kg"`), and never insert a digit absent from English.
- **Decimals and grouping (CLDR `st` / `st-ZA`):**
  - Node 24 CLDR (`Intl.NumberFormat('st')` and `'st-ZA'`) uses **decimal point `.`** (`1.5`, `0.01 g`, `100.086 g`, `SG 1.45`) and **thousands comma `,`** (`1,234,567.89`, `12,500 g`), so **`decimalPoint('st') === true`** in `scripts/i18n-check.mjs` (matching `docs/round-18-prep.md`). Four-digit temperatures remain ungrouped (`1222 °C`, `2232 °F`, matching English).
  - Note: General South African (`en-ZA` / SABS) convention sometimes writes decimal `,` and `\u00a0` thousands, and `st` users may type either when `Typing amounts` is set accordingly, but all `st` translation text follows Node 24 CLDR `st-ZA` (`.` decimal, `,` thousands) so formatted values and automated figure checks agree.
- **Units:** Keep ALL international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `mm`, `cm`, `m³`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `µg/dL`, `µg/mL`, `mg/m³`, `µm`) untouched. Put a space before every unit (`100 g`, `1222 °C`), and **no space before `%`** (`5%`, `15%`, matching CLDR `st`).
- **Inches and feet:** Keep **`in` / `inch` / `inches`** and **`ft` / `foot` / `feet`** as established technical measurement words alongside their metric values in brackets (`18 in (46 cm)`, `3 ft (0.9 m)`). **Native check**.
- **Dates & clock times:** Gregorian dates (`2026 Mph 14` / `14 Mphalane 2026` as CLDR formats). Always use the **24-hour clock** (`20:00`, `08:30 ho isa ho 01:30`) in prose so automated figure checks match English cleanly.

### Plural forms (`one`, `other`)

CLDR `Intl.PluralRules('st')` has two categories: **`one`** (`1` alone) and **`other`** (`0`, `1.5`, `2+`). Every ICU `{arg, plural, ...}` MUST provide both `one {...}` and `other {...}`, and preserve `=0 {...}` / `=1 {...}` wherever English already has them.

### Cones and the unity formula

- **Orton cones:** `Orton cone` (`cone 6`, `cone 06`, always keeping the leading zero: `"cone 06"` -> `cone 06`). `"fire to cone 6"` -> `tjhesa ho fihla ho cone 6`. **SK cones:** `SK cone` (`SK 6a`, `SK 8`). Never convert Seger/SK numbers to Orton numbers.
- **Unity formula:** `unity formula (UMF)` / `unity molecular formula (UMF)` at first use, then `UMF` / `unity formula`. Short UI labels: `Unity formula`, `Unity:`. Keep `UMF`, `LOI`, `SG` as Latin abbreviations.

### Guide titles (exact match across all 22 files)

| Key                        | English                                   | Sesotho (`st-ZA`)                                | Status       |
| -------------------------- | ----------------------------------------- | ------------------------------------------------ | ------------ |
| `glazingBasics`            | Glazing from first principles             | Ho kenya glaze ho tloha metheong                 | Native check |
| `makingAGlaze`             | How to make a glaze                       | Mokgwa wa ho etsa glaze                          | Native check |
| `safeMixing`               | Safe mixing and ventilation               | Ho tswaka ka polokeho le ho ntsha moya           | Native check |
| `homeSafety`               | Don't poison your family                  | O se ke wa tshela lelapa la hao tjhefo           | Native check |
| `firing`                   | Firing a basic kiln                       | Ho tjhesa kiln ya motheo                         | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | Ho ruta dipalo tsa glaze                         | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | Ithute ka thuto ya mahala ya glaze ya John Britt | Native check |

### Pitfalls (CRITICAL)

- **`letsopa` vs `mobu`:** `mobu` is earth/soil; potter's clay is **`letsopa`**. Keep **`letsopa`** distinct from `mobu` everywhere.
- **`pitsa` (`dipitsa`):** traditional earthen pot / ware.
- **`kiln` vs `setofo` / `onto`:** `setofo` is a kitchen stove and `onto` / `obene` is a kitchen oven — NEVER use them for a ceramic kiln. Keep **`kiln`** with gloss **`(sebopedi sa dipitsa)`** at first use. **Native check**.
- **`glaze` vs `pente`:** `pente` is paint — NEVER "glaze". Keep **`glaze`** with gloss **`(kwahelo ya galase)`** at first use. **Native check**.
- **`loto (lead, Pb)`:** attested Sesotho word for lead metal (also used in everyday contexts for pencil lead or bullets). Always write **`loto (lead, Pb)`** on first use and keep **`(Pb)`** in every warning so it is unmistakably the toxic heavy metal. **Native check**.
- **`lerole` vs `molora`:** **`lerole`** is airborne dust/powder; **`molora`** is ash (`molora wa patsi` = wood ash). Never confuse them.
- **`silica` vs `silicon` vs `silicone`:** `silica` is `SiO₂`; `silicon` is the element (`Si`); `silicone` is the synthetic polymer. Never mix them.
- **`respirator`:** never confuse with a hospital ventilator; write **`respirator (mask ya ho thibela lerole)`** at first use, then **`respirator`**. **Native check**.

## 2. Glossary

Rows marked **show English** take `<en>...</en>` in tagged UI messages and `{{en: ...}}` in guides at first use in each section. Every unverified technical term is marked **`No source` / `Native check`**.

### 2.1 Glaze and its chemistry

| English                                         | Sesotho (`st-ZA`)                                                | Notes                                                              |
| ----------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------ |
| glaze **show English**                          | glaze (kwahelo ya galase); ho kenya glaze                        | English bridge; never `pente`. **No source / Native check**.       |
| glass former **show English**                   | glass former (seetsa-galase)                                     | **No source / Native check**.                                      |
| flux **show English**                           | flux (seqhibidisi)                                               | **No source / Native check**.                                      |
| stabilizer **show English**                     | stabilizer (setshepamisi)                                        | **No source / Native check**.                                      |
| oxide                                           | oxide (di-oxide)                                                 | English chemistry; formulas kept verbatim.                         |
| R₂O and RO                                      | R₂O le RO                                                        | Symbols kept verbatim.                                             |
| alkali, alkaline                                | alkali, alkaline                                                 | English chemistry.                                                 |
| unity molecular formula (UMF) **show English**  | unity molecular formula (UMF) / Seger formula                    | Short UI: `Unity formula`, `Unity:`. **No source / Native check**. |
| unity                                           | unity (moo di-flux di kopanang ho ba 1)                          | **No source / Native check**.                                      |
| limit formula (target formula) **show English** | limit formula / target formula                                   | Distinct from legal exposure limits. **No source / Native check**. |
| silica to alumina ratio **show English**        | karo ya silica le alumina (silica to alumina ratio)              | Keep `{ratio}:1`. **No source / Native check**.                    |
| flux balance                                    | tekatekano ya di-flux (flux balance)                             | **No source / Native check**.                                      |
| oxide analysis (chemical analysis)              | tshekatsheko ya di-oxide (oxide analysis) / chemical analysis    | **No source / Native check**.                                      |
| formula (raw, fired)                            | formula (e tala / pele ho tjheswa; ka morao ho tjheswa)          | **No source / Native check**.                                      |
| loss on ignition (LOI) **show English**         | loss on ignition (LOI, boima bo lahlehang ha e tjheswa)          | Keep `LOI`. **No source / Native check**.                          |
| mole                                            | mole                                                             | English chemistry (`mol`).                                         |
| molecular weight                                | molecular weight (boima ba mole)                                 | **No source / Native check**.                                      |
| equivalent weight, fired weight                 | equivalent weight, fired weight (boima ka morao ho tjheswa)      | **No source / Native check**.                                      |
| melt (noun)                                     | glaze e qhibidihileng (melt)                                     | **No source / Native check**.                                      |
| thermal expansion **show English**              | thermal expansion (ho hola ha motjhesong)                        | **No source / Native check**.                                      |
| stiff, fluid, runny (viscosity)                 | e tiile, e phalla hantle (fluid), e phalla haholo (runny)        | **No source / Native check**.                                      |
| raw, fired                                      | e tala (e sa tjheswang), e tjhesitsweng                          | Not uncooked food. **No source / Native check**.                   |
| gloss, satin, matte                             | e benyang (gloss), satin, e sa benyeng (matte)                   | **No source / Native check**.                                      |
| opaque, transparent, translucent, clear         | opaque (e sa bontsheng ka hare), transparent, translucent, clear | **No source / Native check**.                                      |
| stable, durable                                 | e tsitsitseng (stable), e tshwarellang (durable)                 | **No source / Native check**.                                      |
| crystals, crystalline                           | dikristale, crystalline                                          | Keep `crystalline silica` distinct for dust hazard.                |
| boron blue                                      | “boron blue”                                                     | Keep quotes. **Native check**.                                     |
| celadon, tenmoku (temmoku)                      | celadon, tenmoku (temmoku)                                       | Loanwords.                                                         |

### 2.2 Materials and oxides

| English                                                                 | Sesotho (`st-ZA`)                                                 | Notes                                                      |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- |
| silica (SiO₂) **show English**                                          | silica (SiO₂)                                                     | Never `silicon` (`Si`) or `silicone`.                      |
| alumina (Al₂O₃)                                                         | alumina (Al₂O₃)                                                   | Formal: `aluminum oxide`.                                  |
| boron (B₂O₃)                                                            | boron (B₂O₃)                                                      | Formal: `boric oxide`.                                     |
| potash (K₂O) **show English**                                           | potash (K₂O)                                                      | Distinct from `potassium carbonate`.                       |
| soda (Na₂O) **show English**                                            | soda (Na₂O)                                                       | Distinct from `soda ash` (`Na₂CO₃`).                       |
| lithium (Li₂O), calcium (CaO), magnesium                                | lithium (Li₂O), calcium / lime (CaO), magnesium / magnesia (MgO)  | Not citrus fruit lime.                                     |
| barium (BaO), strontium (SrO), zinc (ZnO)                               | barium (BaO), strontium (SrO), zinc (ZnO)                         | Barium carbonate is toxic if swallowed.                    |
| lead (PbO)                                                              | loto (lead, PbO) / lead oxide                                     | Attested `loto`; always keep `(Pb)`/`(lead)` in warnings.  |
| iron (red, black iron oxide)                                            | tshepe (iron), red iron oxide / black iron oxide                  | Attested `tshepe` (iron).                                  |
| titanium, titania (TiO₂)                                                | titanium, titania (TiO₂)                                          | English chemistry.                                         |
| raw materials (materials)                                               | metswako (raw materials)                                          | UI tab/column `Metswako`. **Native check**.                |
| feldspar **show English**, nepheline syenite **show English**           | feldspar, nepheline syenite                                       | English geology.                                           |
| kaolin **show English**, ball clay **show English**                     | kaolin (letsopa le lesweu), ball clay (letsopa le bonolo)         | **No source / Native check**.                              |
| whiting **show English**, flint **show English**, frit **show English** | whiting (calcium carbonate), flint, frit                          | **No source / Native check**.                              |
| bentonite, dolomite, talc, wollastonite, quartz                         | bentonite, dolomite, talc, wollastonite, quartz                   | Mineral names kept.                                        |
| soda ash, bone ash, wood ash                                            | soda ash, molora wa masapo (bone ash), molora wa patsi (wood ash) | Attested `molora` (ash), `masapo` (bones), `patsi` (wood). |
| colorant **show English**, stain **show English**                       | colorant (sefani sa mmala), stain (mmala o tjhesitsweng)          | Attested `mmala`. **No source / Native check**.            |
| cobalt, copper, chrome, manganese, nickel                               | cobalt, koporo (copper), chrome, manganese, nickel                | Attested `koporo` (copper).                                |
| rutile, opacifier, zircon, suspender                                    | rutile, opacifier, zircon, suspender                              | **No source / Native check**.                              |

### 2.3 Clay, ware and firing stages

| English                                                             | Sesotho (`st-ZA`)                                                         | Notes                                               |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| clay body (body) **show English**                                   | letsopa (clay body)                                                       | Attested `letsopa`; never human body (`mmele`).     |
| ware (pot, piece)                                                   | dipitsa / pitsa, sesebediswa                                              | Attested `pitsa` / `dipitsa`.                       |
| functional ware                                                     | dipitsa tsa dijo le dino                                                  | **Native check**.                                   |
| earthenware **show English**, stoneware **show English**, porcelain | earthenware, stoneware, porcelain                                         | **No source / Native check**.                       |
| vitreous, porous                                                    | vitreous (e jwaloka galase), porous (e nang le masoba a monyang metsi)    | **No source / Native check**.                       |
| greenware **show English**                                          | greenware (dipitsa tse tala tse sa tjheswang)                             | Not green in colour. **No source / Native check**.  |
| leather-hard, bone dry                                              | e tiileng hanyenyane (leather-hard), e omileng ka ho feletseng (bone dry) | **No source / Native check**.                       |
| bisque (UK: biscuit) **show English**                               | bisque (ho tjhesa ha pele)                                                | Never cookie/biscuit. **No source / Native check**. |
| glaze firing **show English**, once-firing **show English**         | ho tjhesa ha glaze, ho tjhesa hang feela                                  | **No source / Native check**.                       |
| slip, engobe, underglaze                                            | slip (letsopa metsing), engobe, underglaze                                | **No source / Native check**.                       |
| foot, low/mid/high fire, raku                                       | botlaaseng (foot), motjheso o tlase / o mahareng / o phahameng, raku      | Never human foot (`leoto`). **Native check**.       |

### 2.4 Kilns, cones and firing

| English                                                                                | Sesotho (`st-ZA`)                                                          | Notes                                                     |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------- |
| electric / gas / manual kiln                                                           | kiln ya motlakase / kiln ya kgase / kiln ya matsoho                        | Keep `kiln (sebopedi sa dipitsa)`; never `setofo`/`onto`. |
| firing, to fire, load                                                                  | ho tjhesa; tjhesa; ho kenya dipitsa ka hara kiln                           | **Native check**.                                         |
| kiln shelf, element                                                                    | shelofo ya kiln, element ya kiln (mohala wa motjheso)                      | Distinct from chemical `elements`. **Native check**.      |
| cone **show English**, witness cone **show English**, cone pack **show English**       | cone (pyrometric cone), witness cone, cone pack                            | Keep leading zero (`cone 06`). **Native check**.          |
| heatwork **show English**, ramp **show English**, hold **show English**                | heatwork (mosebetsi wa motjheso le nako), ramp, hold (ho tshwara motjheso) | **No source / Native check**.                             |
| controller, cone offset, kiln sitter **show English**, limit timer                     | controller, cone offset, kiln sitter, limit timer                          | **No source / Native check**.                             |
| pyrometer, thermocouple, peephole                                                      | pyrometer, thermocouple, lesoba la ho sheba (peephole)                     | **No source / Native check**.                             |
| vent, downdraft vent, hood vent                                                        | vent (fene e ntshang mosi), downdraft vent, hood vent                      | **No source / Native check**.                             |
| candling **show English**, quartz inversion **show English**                           | candling (ho omisa butle), quartz inversion                                | **No source / Native check**.                             |
| oxidation **show English**, reduction **show English**, drop-and-hold **show English** | oxidation, reduction, drop-and-hold                                        | **No source / Native check**.                             |
| kiln wash, stilt, cookie                                                               | kiln wash, stilt, cookie (setsha sa bisque se tshwarang marothodi)         | **No source / Native check**.                             |

### 2.5 Defects and glaze fit

| English                                                             | Sesotho (`st-ZA`)                                                   | Notes                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------- |
| glaze fit **show English**                                          | glaze fit (ho tshwanelana ha glaze le letsopa)                      | **No source / Native check**.                               |
| crazing **show English**, crackle                                   | crazing (mapetso a manyenyane), crackle                             | Not "crazy". **No source / Native check**.                  |
| shivering **show English**                                          | shivering (ho qephoha ha glaze melomong)                            | Not shivering with cold. **No source / Native check**.      |
| crawling **show English**                                           | crawling (ho honyela ha glaze dibakeng tse ding)                    | Keep baby crawling (`ho hahaba`) distinct in `home-safety`. |
| pinholing **show English**, blistering                              | pinholing (masoba a manyenyane), blistering (dipudula)              | **No source / Native check**.                               |
| running, devitrification **show English**, dunting **show English** | ho phalla (running), devitrification, dunting (ho petsoha ha pitsa) | **No source / Native check**.                               |
| leaching **show English**                                           | leaching (ho qhibidiha ha tshepe dijong)                            | **No source / Native check**.                               |

### 2.6 Making and applying glaze

| English                                                                                              | Sesotho (`st-ZA`)                                                                            | Notes                                    |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------- |
| batch, batch recipe                                                                                  | batch (bongata bo tswakwang hang), batch recipe                                              | **No source / Native check**.            |
| scale (weighing), tare                                                                               | sekala (scale), tare (ho seta sekala ho zero)                                                | Attested `sekala`.                       |
| slurry **show English**, slake                                                                       | slurry (glaze metsing), ho ina metsing (slake)                                               | **No source / Native check**.            |
| sieve, mesh                                                                                          | sefe (sieve), mesh                                                                           | Attested `sefe`. **Native check**.       |
| specific gravity (SG) **show English**, °Bé                                                          | specific gravity (SG), degrees Baumé (°Bé)                                                   | Keep `SG`. **No source / Native check**. |
| thixotropy **show English**, flocculant **show English**, deflocculant **show English**              | thixotropy, flocculant, deflocculant                                                         | **No source / Native check**.            |
| dipping, pouring, brushing, spraying                                                                 | ho ina (dipping), ho tshela (pouring), ho penta ka borashe (brushing), ho fafatsa (spraying) | **Native check**.                        |
| wax resist **show English**, test tile **show English**, line blend **show English**, triaxial blend | wax resist, test tile, line blend, triaxial blend                                            | **No source / Native check**.            |

### 2.7 Health and safety

Never soften warnings or change modal verbs (`must` / `should` / `may` / `never`). Keep chemical formulas and GHS codes (`H302`, `H350`, `H360FD`, `GHS08`) verbatim.

| English                                              | Sesotho (`st-ZA`)                                                          | Notes                                           |
| ---------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------- |
| dust                                                 | lerole                                                                     | Distinct from `molora` (ash).                   |
| respirable crystalline silica (RCS) **show English** | respirable crystalline silica (RCS)                                        | English OSH term. **No source / Native check**. |
| silicosis, COPD                                      | silicosis (lefu la matshwafo), COPD                                        | **No source / Native check**.                   |
| respirator                                           | respirator (mask ya ho thibela lerole)                                     | Never hospital ventilator. **Native check**.    |
| poison, toxic, harmful                               | tjhefo (poison); e nang le tjhefo (toxic); e kotsi (harmful)               | Attested `tjhefo`. Keep toxic > harmful.        |
| food safe **show English**, lead-free                | e bolokehileng bakeng sa dijo (food safe), e se nang loto (Pb) (lead-free) | Distinct concepts! **Native check**.            |
| liner glaze **show English**                         | liner glaze (glaze ya ka hare ho pitsa)                                    | **No source / Native check**.                   |
| local exhaust ventilation (LEV) **show English**     | local exhaust ventilation (LEV, fene e hulang lerole sebakeng)             | **No source / Native check**.                   |
| safety data sheet (SDS)                              | safety data sheet (SDS)                                                    | Keep `SDS`. **No source / Native check**.       |
| at most / no more than                               | e sa feteng                                                                | Distinct from "less than" (`ka tlase ho`).      |
| at least                                             | bonyane                                                                    |                                                 |

### 2.8 The app's own words

| English                   | Sesotho (`st-ZA`)                                                                 | Notes                                               |
| ------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------- |
| recipe, Recipes           | recipe; Di-recipe                                                                 | **Native check**                                    |
| studio notebook           | buka ya studio (studio notebook)                                                  | **Native check**                                    |
| Materials, Additives      | Metswako; Dintho tse eketswang le mebala                                          | **Native check**                                    |
| Compare, Settings         | Bapisa; Ditlhophiso                                                               | **Native check**                                    |
| Library, Standard         | Laeborari ya metswako; E tlwaelehileng (Standard)                                 | **Native check**                                    |
| My materials              | Metswako ya ka                                                                    | **Native check**                                    |
| Save, Save as a copy      | Boloka; Boloka e le kopi                                                          | **Native check**                                    |
| Remove, Delete            | Tlosa; Hlakola                                                                    | **Native check**                                    |
| Cancel, Sign in, Sign out | Khansela; Kena; Tswa                                                              | **Native check**                                    |
| Trial, Trash              | Teko (Trial); Tse lahlilweng (Trash)                                              | Never "guest".                                      |
| Translation notice        | "Leqephe lena le fetoletswe ho tswa Senyesemaneng ke AI..." (`plainNotice: true`) | Keep full English-bridge notice verbatim in intent. |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `R₂O`, `RO`), cone numbers (`022` to `42`), mesh numbers (`80`, `325 mesh`), unit symbols (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `lb`, `oz`, `%`, `ppm`, `mg/m³`, `kWh`), codes and standards (`N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`, `EN 149`, `HEPA`, `Class M`, `ASTM C738`, `ISO 6486`, `84/500/EEC`, `(EU) 2017/2398`, `H360FD`, `GHS08`), trade names (`Ferro 3134`, `Custer Spar`, `Gerstley Borate`, `Orton`, `Seger`, `Skutt`, `Dawson`, `Glazecalc`), placeholders (`{name}`, `{count}`), tags (`<settings>`, `<en>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `:::orton`, `::poison-lines`).

## Clay labels (2026-12)

| English                                 | Sesotho (`st-ZA`)                                                  | Note                                                                                       |
| --------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| shrinkage; water absorption             | ho honyela; ho monya metsi                                         | As the clay file and the clay guide. Summary line: "ho honyela 12%", "ho monya metsi 1%".  |
| fired at cone                           | e tjhesitswe ho cone                                               | Data-sheet heading, as recipeFit's "Ho cone".                                              |
| water of plasticity                     | metsi a ho bopeha (plasticity)                                     | As the clay file's materialSheet.                                                          |
| particle size                           | boholo ba dikarolwana                                              | _dikarolwana_ (particles) as the clay guide. **Native check**.                             |
| finer than 1 µm                         | e nyenyane ho feta 1 µm                                            | Data-sheet heading.                                                                        |
| dry strength                            | matla a ommeng                                                     | As the records. **Native check**.                                                          |
| density of the solids                   | density ya dintho tse tiileng                                      | _dintho tse tiileng_ (solids) as the records.                                              |
| terra cotta, red earthenware            | terra cotta; earthenware e kgubedu                                 | Class names in English, as the clay guide's table.                                         |
| white earthenware                       | earthenware e tshweu                                               | As the clay guide's table.                                                                 |
| flameware                               | flameware                                                          | English kept, as the records.                                                              |
| sculpture                               | ditshwantsho tse bopilweng (class); ho bopa ditshwantsho (forming) | **No source / Native check**.                                                              |
| paper clay                              | paper clay                                                         | English kept.                                                                              |
| throwing                                | ho bopa ka lebili                                                  | As the clay guide.                                                                         |
| handbuilding                            | ho bopa ka matsoho                                                 | **Native check**.                                                                          |
| slip casting                            | ho tshela slip foromong                                            | As the clay guide's _tshetsweng foromong_. **Native check**.                               |
| pressing                                | ho hatella ka foromo                                               | Forming method. **Native check**.                                                          |
| jiggering, jollying                     | jiggering, jollying                                                | English kept.                                                                              |
| extruding                               | ho bopa ka extruder (extruding)                                    | As the clay guide's _bopilweng ka extruder_ and the records. **Native check**.             |
| casting slip                            | casting slip                                                       | As the clay file, the chemistry file and the records.                                      |
| terra sigillata                         | terra sigillata                                                    | English kept.                                                                              |
| fire clay                               | fire clay                                                          | English kept, as the records.                                                              |
| stoneware clay; earthenware or red clay | letsopa la stoneware; letsopa la earthenware kapa le lefubedu      | Material classes.                                                                          |
| plasticizer                             | plasticizer                                                        | As the chemistry file and the records.                                                     |
| grog, molochite                         | grog; molochite                                                    | Grog as the clay file; Molochite a trade name.                                             |
| kyanite, pyrophyllite                   | kyanite; pyrophyllite                                              | English kept. "or refractory" → _kapa motswako o mamellang motjheso_, as the firing guide. |
| ice water; boiling water                | metsi a leqhwa; metsi a belang                                     | As the clay guide.                                                                         |
| pressure cooker; autoclave              | pressure cooker; autoclave                                         | English kept.                                                                              |
| bend test                               | teko ya ho kobeha                                                  | _ho kobeha_ as the clay file's "Ho kobeha (mm)".                                           |
| fit result: passed, crazed, shivered    | e atlehile; e bile le crazing; e bile le shivering                 | The glaze is the subject, as recipeFit.                                                    |
