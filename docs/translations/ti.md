# ትግርኛ: መምርሒ ኣጸሓሕፋን መዝገበ-ቓላትን (style sheet and glossary)

The rules and terms for translating Glazecalc into **Tigrinya (`ti`, `ትግርኛ`)** in standard Ethiopic (Ge'ez) script (`dir: 'ltr'`, Unicode **NFC**), written for potters in **Eritrea (`ER`)** and **Ethiopia (`ET`)** and the Tigrinya-speaking diaspora. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `ti` message, email, and guide follows this page so that a potter meets one consistent Tigrinya term for one concept across the app.

**Notice: `plainNotice: true`.** Tigrinya (`ti`) is a `plainNotice` language (`lib/regions/languages.js`, `docs/round-18-prep.md`). Machine and AI translation of Tigrinya ceramic chemistry, pyrometric cones, and regulatory/GHS text has very thin published verification compared with major European or East Asian languages, so the notice stays plain, points directly to the English page, and keeps a short reminder at the top of every page once dismissed. Never hide or shorten the notice strings.

**What the sources could and could not give.** Eritrea and northern Ethiopia (Tigray) have a deep-rooted traditional pottery craft (`ካይላ` clay/pottery, `ሰራሕ ካይላ` potter, `እቶን` kiln/furnace, `ሓሙዅሽቲ` ash, `መንፊት` sieve, `ሚዛን` scale, `ዓረር` lead metal, `ስሚ` poison). However, modern studio glaze chemistry (UMF/Seger calculations), Orton/SK pyrometric cone charts, and GHS/SDS hazard classifications are taught in **English** in technical schools and universities across the region, with no settled Tigrinya glaze-chemistry textbook or supplier catalogue terminology available online. Accordingly:

- Pure, idiomatic **Tigrinya (`ትግርኛ`)** is used everywhere—never Amharic vocabulary, copulas, or prepositional prefixes.
- Attested Tigrinya everyday and craft words (`ካይላ`, `እቶን`, `ዶሮና`, `መንፊት`, `ሚዛን`, `ዓረር`, `ስሚ`, `ሓሙዅሽቲ`) are used consistently.
- Modern ceramic chemistry, oxide names, UMF/Seger terms, pyrometric cones, and GHS/respirator concepts use standard **English loans in Ge'ez script or Latin** alongside English terms (`<en>...</en>` in tagged UI messages and `{{en: ...}}` in guides where `terms.md` marks **show English**).
- Unverified technical terms, software UI conventions, and choices are marked **`Native check`** / **`No source`** below for review by Tigrinya-speaking potters.

**Region & CLDR baselines (`Node v24.22.0` / ICU 48):**

- **Home region (`ER`, Eritrea):** `cones: 'temperature'`, `library: 'EU'`, currency **`ERN`** (`Nfk 1,234.50`, **2 decimal digits**). Emergency numbers (`docs/round-18-regions.md`, UK FCDO verified): **`113`** (Police), **`116`** (Fire), **`122244`** (Ambulance); no confirmed public poison hotline (`poison: []`); `moh.gov.er` / `molsw.gov.er` unreachable (workplace silica OEL and food-contact migration tables omitted).
- **Additional region (`ET`, Ethiopia):** `cones: 'temperature'`, `library: 'US'`, currency **`ETB`** (`Br 1,234.50`, **2 decimal digits**). Emergency numbers: **`991`** (Federal Police), **`939`** (Fire), **`907`** (Ethiopian Red Cross Ambulance); no confirmed public poison hotline (`poison: []`).
- **CLDR `ti` / `ti-ER` / `ti-ET`:** numbers `1,234,567.89` (decimal point `.`, thousands comma `,`), percent `5%` (no space before `%`), Gregorian dates (`ጥቅ 14, 2026`), **`textDigits: false`** (ASCII digits `0–9` only), plural categories **`one`** (`0` and `1`) and **`other`** (`1.5`, `2+`).

## 1. Style sheet

### Script, normalization, and punctuation

- **Script:** Ethiopic (Ge'ez fidel), `U+1200–U+137F`, strictly **Unicode NFC** (`text.normalize('NFC') === text`). Use standard Tigrinya syllables (`ቐ`, `ቈ`, `ኰ`, `ጐ`, etc.) accurately; never substitute Amharic spellings or words.
- **Word spacing:** Separate words with **normal ASCII spaces** (` `). **NEVER** use the archaic Ethiopic word divider (`U+1361`) anywhere in any file.
- **Ge'ez punctuation (strict):**
  - Full stop: **`።`** (`U+1362`, ኣርባዕተ ነጥቢ) ends every sentence, with no space before it, even after a digit, unit, or Latin abbreviation (`ክሳብ 1240 °C ኣቃጽሉ።`). Never use a Latin `.` to end a Tigrinya sentence.
  - Comma: **`፣`** (`U+1363`, ንጽል ሰረዝ) between items and clauses. Keep Latin `,` only inside formatted numbers (`12,500`) and verbatim English quotes/codes.
  - Semicolon: **`፤`** (`U+1364`, ድርብ ሰረዝ).
  - Colon: **`፥`** (`U+1365`) in running prose, headings, and inline prefixes (`ማስጠንቀቕታ፥ {text}`, `ፎርሙላ፥ {formula}`); keep Latin `:` on standalone form field labels where the UI layout expects `:` without a space before it (`ኢሜይል:`). Keep unspaced `:` in ratios (`{ratio}:1`, `0.2:0.8`).
  - Question mark and exclamation mark: Latin **`?`** and **`!`**.
  - Quotations: **`«…»`** (guillemets) or `"…"` for verbatim English literals (such as `"lead-free"` / `"leadless"` jar labels).
  - Ranges: en dash `–`, unit once at the end (`1222–1240 °C`, `cone 06–04`).

### Pure idiomatic Tigrinya (avoid Amharic interference)

Every sentence must read as natural Tigrinya (`ትግርኛ`), never Amharic:

- Copula: **`እዩ` / `እያ` / `እዮም` / `እየን`** (negative: **`ኣይኮነን`**), never `ነው` / `አይደለም`.
- Prepositions & conjunctions: **`ኣብ`** (in/at/on), **`ናይ`** (of), **`ን-`** (for/to), **`ብ-`** (by/with), **`ካብ`** (from), **`ምስ`** (with), **`ድሕሪ`** (after), **`ቅድሚ`** (before), **`ከም`** (as/like), **`ስለዚ`** (therefore), **`ወይ`** (or), **`ጥራይ`** (only), **`ኩሉ`** (all), **`ዋላ ሓንቲ`** (nothing/none), **`-ን … -ን`** / **`ከምኡውን`** (and) — never `ውስጥ`, `ላይ`, `የ-`, `ለ-`, `በ-`, `ከ-`, `ጋር`, `በኋላ`, `በፊት`, `እንደ`, `ስለዚህ`, `ወይም`, `ብቻ`, `ሁሉ`, `እና`.
- Core nouns: **`ካይላ`** (potter's clay / pottery, never Amharic `ሸክላ`), **`ዶሮና`** (dust, never `አቧራ`), **`መንፊት`** (sieve, never `ወንፊት`), **`ስሚ`** (poison, never `መርዝ`), **`ዓረር`** (lead Pb, never `እርሳስ`), **`ብርጭቆ`** (glass), **`መስትያት`** (mirror), **`ሳንቡእ`** (lung), **`ስድራቤት`** (family), **`ቆልዓ` / `ቆልዑ`** (child / children), **`ሕሳብ`** (account / calculation), **`ቅጥዕታት`** (settings).

### Register, buttons, and safety modals

- **Register:** Polite, respectful, gender-neutral second-person plural/formal **`ንስኹም`** forms (`-ኩም`, `-ኡ`, e.g., `ምረጹ`, `ኣእትዉ`, `ዓቅቡ`, `ሕሳብኩም`), which never assume the reader's gender (unlike 2sg `ንስኻ`/`ንስኺ`). Use **`ንሕና`** (`ን-`) for "we" (`Glazecalc`). **Native check**.
- **Buttons and commands:** Polite imperative (`-ኡ`) without trailing `።`: `ዓቅቡ` (Save), `ከም ቅዳሕ ዓቅቡ` (Save as a copy), `ወስኹ` (Add), `ኣልግሱ` (Remove), `ደምስሱ` (Delete), `ይትረፍ` (Cancel), `ኣወዳድሩ` (Compare), `ኣሕትሙ` (Print), `ኣትዉ` (Sign in), `ውጽኡ` (Sign out), `ዕጸዉ` (Close), `ቅድሑ` (Copy), `ደግሙ` (Try again). **Native check**.
- **Headings, tabs, and field labels:** Noun or verbal-noun phrases in clear Tigrinya (`ቅጥዕታት`, `ናይ ግለይዝ ኣዘገጃጀታት`, `ጥረ ነገራት`, `ናይ ምቅጻል መዛግብቲ`).
- **Errors:** Direct statements ending with `።` (`ምዕቃብ ኣይተኻእለን።`, `ልክዕ ኣይኮነን።`).
- **Safety modal verbs (never soften or strengthen):**
  - `must` / `has to` -> **`ኣለዎ` / `ግድን … ክኸውን ኣለዎ`**
  - `must not` / `never` -> **`ፈጺምኩም ኣይት-…` / `ኣይፍቀድን እዩ` / `በፍጹም`**
  - `should` -> **`ክ-… ይግባእ` / `ይምከር`** (keep distinct from `must`)
  - `may` / `might` -> **`ክ-… ይኽእል እዩ` / `ተኽእሎ ኣለዎ`**
  - `at most` / `no more than` -> **`እንተበዝሐ` / `ካብ … ዘይበልጽ`** (distinct from `less than` = `ካብ … ዝውሕድ`)
  - `at least` -> **`እንተወሓደ` / `ብውሑዱ`**

### Numbers, digits, units, dates, and times (`decimalPoint('ti') === true`, `textDigits: false`)

- **Digits:** ASCII **`0–9`** ALWAYS. **Never** use Ge'ez numerals (`፩ ፪ ፫ …`, `U+1369–137C`), which have no zero and fail `checkDigits`. Never convert written-out words ("two coats", "per kg") into unprinted digits (never write `"1 kg"` for `"per kg"` — write **`ኣብ ነፍሲ ወከፍ kg`** or **`ንነፍሲ ወከፍ kg`**).
- **Decimals and grouping (CLDR `ti`):** Decimal point **`.`** (`1.5`, `0.025 mg/m³`, `SG 1.45`); thousands comma **`,`** (`12,500 g`, `20,000`); 4-digit temperatures ungrouped (`1222 °C`, `2232 °F`).
- **Units:** Keep all international unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `mg/m³`, `µg/m³`, `µg/dL`, `µg/mL`, `%`, `ppm`, `kWh`, `lb`, `oz`, `mm`, `cm`, `µm`) verbatim in Latin with a space before the unit (`100 g`, `1222 °C`), and **no space before `%`** (`5%`). Keep **`inch`** / **`inches`** and **`foot`** / **`feet`** in English with the metric value in brackets as in English (`18 inches (46 cm)`, `3 feet (0.9 m)`). **Native check**.
- **Dates and times:** Gregorian dates (`14 ጥቅምቲ 2026`), never the Ge'ez/Ethiopian calendar (7–8 years behind). **Always use the 24-hour clock (`20:00`, `08:00 ክሳብ 20:00`)** in running prose — never 12-hour AM/PM markers (`ድ.ቀ.`) or local 6-hour-offset timekeeping, so figures match English unambiguously.

### Plural forms (CRITICAL: `0 -> one` and `1 -> one`)

CLDR `Intl.PluralRules('ti')` has **`one`** and **`other`**, where **`one` matches BOTH `0` and `1`** (`0 -> one`, `1 -> one`, `1.5 -> other`, `2 -> other`).

- Every ICU `{arg, plural, ...}` block MUST include both `one {...}` and `other {...}`.
- Keep `=0 {...}` wherever English already has it.
- **MANDATORY:** Include explicit **`=1 {...}` BEFORE `one {...}`** on every ICU plural block where singular `1` differs from `0` / plural (in Tigrinya, `1` takes a singular noun while `0` and `2+` take `#` with a plural noun, and `exactOneProblems` enforces `=1` whenever English's `one` omits `#`). Example:

```text
{count, plural, =1 {1 መሕለፊ ቁልፊ (passkey)} one {# መሕለፊ ቁልፍታት (passkeys)} other {# መሕለፊ ቁልፍታት (passkeys)}}
```

### Placeholders

Tigrinya attaches prepositions (`ብ-`, `ን-`, `ናይ`, `ኣብ`) to the following word. **Never attach a prefix directly to a placeholder** (`ኣብ{region}` or `ናይ{name}`): place a generic noun or space before/around the placeholder (`ኣብ ዞባ {region}`, `ን {name}`, `ናይ {name}`).

### Cones and the unity formula

- **Cones:** Keep **`cone`** with its exact number and leading zeros (`cone 6`, `cone 06`, `Orton cone 6`, `SK cone 8`). Never convert between Orton and SK/Seger numbers.
- **Unity molecular formula (UMF):** **`ፎርሙላ ሴገር (UMF)`** / **`unity molecular formula (UMF)`** at first use, then **`UMF`** or **`ፎርሙላ ዩኒቲ`** (`Unity:`). Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/ti.json`, `ti.json`, and links)

| Key                        | English                                   | Tigrinya (`ti`)              | Status       |
| -------------------------- | ----------------------------------------- | ---------------------------- | ------------ |
| `glazingBasics`            | Glazing from first principles             | መሰረታዊ ኣምራት ግለይዝ              | Native check |
| `makingAGlaze`             | How to make a glaze                       | ግለይዝ ከመይ ከም ዝዳሎ              | Native check |
| `safeMixing`               | Safe mixing and ventilation               | ውሑስ ምሕዋስን ምንፋስ ኣየርን          | Native check |
| `homeSafety`               | Don't poison your family                  | **ንስድራቤትኩም ኣይትስምሙ**          | Native check |
| `firing`                   | Firing a basic kiln                       | መሰረታዊ እቶን ምቅጻል               | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | ምምሃር ሕሳብ ግለይዝ                | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | ብናጻ ኮርስ ግለይዝ John Britt ተምሃሩ | Native check |

### Pitfalls

- **`ዓረር (lead, Pb)` vs `ርሳስ` (pencil):** `ዓረር` is lead metal (Pb). Always write **`ዓረር (lead, Pb)`** on first use and keep `(Pb)` in every safety warning. Never use `ዓረር` for an underglaze pencil (write **`ናይ underglaze መጻሕፊ`**).
- **`ካይላ` vs `ሓመድ`:** `ሓመድ` is earth/soil; potter's clay and ceramic pottery is **`ካይላ`** (`ናይ ካይላ ኣካል` for clay body).
- **`እቶን` vs `ምድጃ` / `ሞጎጎ`:** A ceramic kiln is **`እቶን`**; never use kitchen stove/griddle words (`ምድጃ`, `ሞጎጎ`).
- **`ግለይዝ` vs `ሕብሪ`:** `ሕብሪ` is colour/paint; glaze is **`ግለይዝ`**.
- **Silica vs silicon vs silicone:** Keep **`ሲሊካ` (`SiO₂`)**, **`ሲሊከን` (`Si`)**, and **`ሲሊኮን` (`silicone`)** strictly separate.
- **`መንፊት` (sieve)** vs **`ሚዛን` (scale)** vs **`መስትያት` (mirror)** vs **`ብርጭቆ` (glass)**.
- **Jar-label literals in `safe-mixing/ti.md`:** Keep `"lead-free"` and `"leadless"` verbatim in English quotes alongside Tigrinya explanations.

## 2. Glossary

Every row is **`Native check`** / **`No source`** for studio ceramics unless noted as attested everyday/craft Tigrinya (`Dict.`). Terms marked **show English** carry `<en>...</en>` in tagged UI messages and `{{en: ...}}` at first use per guide section.

### 2.1 Glaze and its chemistry

| English                                         | Tigrinya (`ti`)                                      | Notes                                   |
| ----------------------------------------------- | ---------------------------------------------------- | --------------------------------------- |
| glaze **show English**                          | ግለይዝ (ብርጭቆኣዊ ሽፋን)                                    | Loan + gloss; never `ሕብሪ`. No source.   |
| glass former **show English**                   | ሰራሕ ብርጭቆ (glass former)                              | No source, Native check.                |
| flux **show English**                           | መምከኺ (flux)                                          | No source, Native check.                |
| stabilizer **show English**                     | መርግኢ (stabilizer)                                    | No source, Native check.                |
| oxide                                           | ኦክሳይድ (oxide)                                        | School chemistry loan. Native check.    |
| R₂O and RO                                      | R₂O ን RO ን                                           | Symbols kept verbatim.                  |
| alkali, alkaline                                | ኣልካሊ፣ ኣልካላይን                                         | School chemistry loan. Native check.    |
| unity molecular formula (UMF) **show English**  | ፎርሙላ ሴገር (UMF) / ፎርሙላ ዩኒቲ                            | Keep `UMF`. No source, Native check.    |
| unity                                           | ዩኒቲ (fluxes ናብ 1 ምዕቃን)                               | No source, Native check.                |
| limit formula (target formula) **show English** | ናይ ደረት ፎርሙላ (limit formula) / ዕላማ ፎርሙላ               | Keep distinct from legal safety limits. |
| silica to alumina ratio **show English**        | መጠን ሲሊካ ናብ ኣሉሚና                                      | `{ratio}:1`. No source, Native check.   |
| flux balance                                    | ሚዛን መምከኺ (flux balance)                              | No source, Native check.                |
| oxide analysis                                  | ትንተና ኦክሳይድ                                           | No source, Native check.                |
| loss on ignition (LOI) **show English**         | ብሓዊ ዝጠፍእ ክብደት (LOI)                                  | Keep `LOI`. No source, Native check.    |
| mole                                            | ሞል (mole)                                            | School chemistry loan. Native check.    |
| melt (noun)                                     | ዝመኸኸ ግለይዝ (melt)                                     | No source, Native check.                |
| thermal expansion **show English**              | ብሙቐት ምስፋሕ (thermal expansion)                        | No source, Native check.                |
| gloss, satin, matte                             | ኣንጸባራቒ (gloss)፣ ሳቲን (satin)፣ ደብዛዝ (matte)            | Native check.                           |
| opaque, transparent, translucent, clear         | ዘየሕልፍ (opaque)፣ ብርሃን ዘሕልፍ (transparent)፣ ጽሩይ (clear) | Native check.                           |
| boron blue, celadon, tenmoku                    | «boron blue»፣ ሴላዶን (celadon)፣ ቴንሞኩ (tenmoku)         | Keep quotes on boron blue.              |

### 2.2 Materials and oxides

| English                                           | Tigrinya (`ti`)                                         | Notes                                   |
| ------------------------------------------------- | ------------------------------------------------------- | --------------------------------------- |
| raw materials (materials)                         | ጥረ ነገራት                                                 | Dict. everyday words. Native check.     |
| silica (SiO₂) **show English**                    | ሲሊካ (SiO₂)                                              | Never `ሲሊከን` or `ሲሊኮን`.                 |
| alumina (Al₂O₃)                                   | ኣሉሚና (Al₂O₃)                                            | Formal: `ኣሉሚንየም ኦክሳይድ`.                 |
| boron (B₂O₃)                                      | ቦሮን (B₂O₃)                                              | Formal: `ቦሪክ ኦክሳይድ`.                    |
| potash (K₂O) **show English**                     | ፖታሽ (K₂O)                                               | Distinct from potassium carbonate.      |
| soda (Na₂O) **show English**                      | ሶዳ (Na₂O)                                               | Distinct from soda ash (`Na₂CO₃`).      |
| lithium, calcium, magnesium, zinc                 | ሊትየም (Li₂O)፣ ካልሲየም (CaO)፣ ማግኒዝየም (MgO)፣ ዚንክ (ZnO)       | Not lime fruit.                         |
| barium, strontium                                 | ባርየም (BaO)፣ ስትሮንትየም (SrO)                               | Raw barium carbonate is toxic.          |
| lead (PbO)                                        | ዓረር (lead, PbO)                                         | Attested `ዓረር`. Keep `(Pb)` clear.      |
| iron, copper, cobalt, chrome, manganese           | ሓጺን (iron)፣ ነሓስ (copper)፣ ኮባልት፣ ክሮምየም፣ ማንጋኒዝ            | Attested `ሓጺን` (iron), `ነሓስ` (copper).  |
| feldspar **show English**                         | ፌልድስፓር                                                  | Loan. Not ፈልድስፓር.                       |
| nepheline syenite **show English**                | ኔፈሊን ሳየናይት                                              | Loan. Not ነፈሊን.                         |
| kaolin **show English**                           | ካኦሊን (ጻዕዳ ካይላ)                                          | Loan + gloss. No source.                |
| ball clay **show English**                        | ቦል ክለይ (ball clay)                                      | Loan; china clay ቻይና ክለይ. Not ክሌይ.      |
| bentonite, dolomite, talc, wollastonite           | ቤንቶናይት፣ ዶሎማይት፣ ታልክ፣ ዎላስቶናይት                             | Loans. No source.                       |
| whiting **show English**                          | ዋይቲንግ (ካልሲየም ካርቦኔት)                                     | No source, Native check.                |
| flint **show English**, quartz                    | ፍሊንት (flint)፣ ኳርትዝ (quartz)                             | No source, Native check.                |
| frit **show English**                             | ፍሪት (frit)                                              | Loan. No source.                        |
| wood ash, rice-straw ash, bone ash                | ናይ ዕንጨይቲ ሓሙዅሽቲ፣ ናይ ሓሰር ሩዝ ሓሙዅሽቲ፣ ናይ ዓጽሚ ሓሙዅሽቲ           | Attested `ሓሙዅሽቲ` (ash), `ዕንጨይቲ`, `ዓጽሚ`. |
| colorant **show English**, stain **show English** | ሕብሪ ወሃቢ (colorant)፣ ስቴይን (stain)                        | Never `ርስሓት` for stain. Native check.   |
| opacifier, zircon, suspender, calcined            | ኦፓሲፋየር፣ ዚርኮን፣ መንጠልጠሊ (suspender)፣ ቅድሚኡ ዝተቓጸለ (calcined) | No source, Native check.                |

### 2.3 Clay, ware, and firing stages

| English                           | Tigrinya (`ti`)                                  | Notes                                |
| --------------------------------- | ------------------------------------------------ | ------------------------------------ |
| clay body (body) **show English** | ናይ ካይላ ኣካል (clay body)                           | Attested `ካይላ`. Never human body.    |
| ware (pot, piece)                 | ኣቕሑ ካይላ፣ ኣቕሓ                                     | Distinct from `ጥረ ነገራት` (materials). |
| functional ware                   | ንምግብን መስተን ዝውዕሉ ኣቕሑ ካይላ                          | Native check.                        |
| earthenware **show English**      | ኣርዝንዌር (earthenware)                             | Loan. Never ዝቅታይ መሬት.                |
| stoneware **show English**        | ስቶንዌር (stoneware)                                | Loan. No source.                     |
| porcelain                         | ፖርሲሊን                                            | Loan. Not ፖርሰለይን.                    |
| vitreous, porous                  | ብርጭቆኣዊ (vitreous)፣ ነዃላት ዘለዎ (porous)             | Native check.                        |
| greenware **show English**        | ዘይተቓጸለ ካይላ (greenware)                           | Not green colour. Native check.      |
| leather-hard, bone dry            | ብዙሕ ዘይነቐጸ (leather-hard)፣ ፈጺሙ ዝነቐጸ (bone dry)    | Native check.                        |
| bisque (biscuit) **show English** | ናይ መጀመርታ ምቅጻል (bisque)                           | Never cookie/biscuit. Native check.  |
| glaze firing **show English**     | ናይ ግለይዝ ምቅጻል                                     | Native check.                        |
| once-firing **show English**      | ሓንሳብ ምቅጻል (once-firing)                          | Native check.                        |
| slip, engobe, underglaze          | ስሊፕ (slip)፣ ኢንጎብ (engobe)፣ ኣንደርግለይዝ (underglaze) | No source, Native check.             |
| foot                              | እግሪ ኣቕሓ (foot)                                   | Keep unglazed base clear.            |

### 2.4 Kilns, cones, and firing

| English                                                                          | Tigrinya (`ti`)                                                | Notes                              |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------- |
| kiln, electric / gas / manual kiln                                               | እቶን፣ ናይ ኤሌክትሪክ / ጋዝ / ብኢድ ዝምራሕ እቶን                             | Attested `እቶን`; never `ምድጃ`/`ሞጎጎ`. |
| firing, to fire, load                                                            | ምቅጻል፣ ምቅጻል (ግሲ)፣ ምምላእ እቶን                                      | Native check.                      |
| kiln shelf, element                                                              | መደርደሪ እቶን፣ መውዓዪ ሽቦ (element)                                   | Distinct from chemical element.    |
| cone **show English**, witness cone **show English**, cone pack **show English** | ኮን (cone)፣ ምስክር ኮን (witness cone)፣ ስብስብ ኮናት (cone pack)        | Keep leading zero (`cone 06`).     |
| heatwork **show English**                                                        | ስራሕ ሙቐት (heatwork)                                             | No source, Native check.           |
| ramp **show English**, hold **show English**, drop-and-hold **show English**     | ፍጥነት ሙቐት (ramp)፣ ምጽናሕ (hold)፣ ምውራድን ምጽናሕን (drop-and-hold)      | No source, Native check.           |
| controller, cone offset                                                          | መቆጻጸሪ (controller)፣ ምምዕርራይ ኮን (cone offset)                    | No source, Native check.           |
| kiln sitter **show English**, limit timer                                        | ኪልን ሲተር (kiln sitter)፣ ናይ ደረት ሰዓት (limit timer)                | No source, Native check.           |
| pyrometer, thermocouple, peephole                                                | ፓይሮሜተር፣ ቴርሞካፕል፣ መመልከቲ ነዃል (peephole)                           | No source, Native check.           |
| vent, downdraft vent, hood vent                                                  | መውጽኢ ትኪ (vent)፣ ናብ ታሕቲ ዝስሕብ መውጽኢ ትኪ፣ ናይ ላዕሊ መውጽኢ ትኪ            | Native check.                      |
| candling **show English**, quartz inversion **show English**                     | ብቐስታ ምንቃጽ (candling)፣ ለውጢ ኳርትዝ (quartz inversion)              | No source, Native check.           |
| oxidation **show English**, reduction **show English**                           | ኦክሲደሽን (oxidation)፣ ሪዳክሽን (reduction)                          | Not decrease/discount.             |
| kiln wash, stilt, cookie                                                         | መከላኸሊ ልባጥ እቶን (kiln wash)፣ መደገፊ እግሪ (stilt)፣ መቐበሊ ጠብታ (cookie) | No source, Native check.           |

### 2.5 Defects and glaze fit

| English                                                             | Tigrinya (`ti`)                                                        | Notes                                 |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------- |
| glaze fit **show English**                                          | ምስምማዕ ግለይዝን ካይላን (glaze fit)                                           | Not physical fitness/seizure.         |
| crazing **show English**, crackle                                   | ደቀቕቲ ነቓዓት (crazing)፣ ክራክል (crackle)                                    | Not "crazy".                          |
| shivering **show English**                                          | ምቕርፋፍ ግለይዝ (shivering)                                                 | Not shivering with cold.              |
| crawling **show English**                                           | ምእካብ ግለይዝ (crawling)                                                   | Keep baby crawling (`ምፍሓኽ`) distinct. |
| pinholing **show English**, blistering                              | ደቀቕቲ ነዃላት (pinholing)፣ ፊኛታት (blistering)                               | Native check.                         |
| running, devitrification **show English**, dunting **show English** | ምፍሳስ (running)፣ ክሪስታል ምውጻእ (devitrification)፣ ብሙቐት/ዝሕታለ ምንቃዕ (dunting) | Native check.                         |
| leaching **show English**                                           | ብረታት ምውጻእ (leaching)                                                   | No source, Native check.              |

### 2.6 Making and applying glaze

| English                                                                                              | Tigrinya (`ti`)                                                                      | Notes                                        |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------- |
| batch, batch recipe                                                                                  | ባች (batch)፣ ናይ ባች ኣዘገጃጀት                                                             | Native check.                                |
| scale, tare                                                                                          | ሚዛን፣ ዜሮ ምግባር (tare)                                                                  | Attested `ሚዛን`.                              |
| slurry **show English**, slake                                                                       | ስላሪ (ዝተሓወሰ ግለይዝ)፣ ኣብ ማይ ምርሓስ (slake)                                                 | No source, Native check.                     |
| sieve, mesh                                                                                          | መንፊት (sieve)፣ ሜሽ (mesh)                                                              | Attested `መንፊት`.                             |
| specific gravity (SG) **show English**, °Bé                                                          | ፍሉይ ጽቕጥነት (SG)፣ ዲግሪ ቦመ (°Bé)                                                         | Keep `SG`. No source, Native check.          |
| thixotropy **show English**, flocculant **show English**, deflocculant **show English**              | ቲክሶትሮፒ፣ ፍሎኩላንት (flocculant)፣ ዲፍሎኩላንት (deflocculant)                                  | Not መርግኢ (stabilizer) or መፍለዪ. Native check. |
| dipping, pouring, brushing, spraying                                                                 | ምጥላቕ (dipping)፣ ምፍሳስ (pouring)፣ ብብሩሽ ምልካይ፣ ምንጻግ (spraying)                           | Native check.                                |
| wax resist **show English**, test tile **show English**, line blend **show English**, triaxial blend | ስምዒ መከላኸሊ (wax resist)፣ ናይ ፈተና ካይላ (test tile)፣ መስመራዊ ሕውስዋስ (line blend)፣ ስሉሳዊ ሕውስዋስ | Native check.                                |

### 2.7 Health and safety

| English                                              | Tigrinya (`ti`)                          | Notes                                     |
| ---------------------------------------------------- | ---------------------------------------- | ----------------------------------------- |
| dust                                                 | ዶሮና                                      | Attested; distinct from `ሓሙዅሽቲ` (ash).    |
| respirable crystalline silica (RCS) **show English** | ናብ ሳንቡእ ዝኣቱ ክሪስታላዊ ሲሊካ (RCS)             | Keep `RCS`. No source, Native check.      |
| silicosis, COPD                                      | ሲሊኮሲስ (ሕማም ሳንቡእ)፣ COPD                   | Medical loan + gloss.                     |
| respirator                                           | መተንፈሲ ማስክ (respirator)                   | Never hospital ventilator.                |
| poison, toxic, harmful                               | ስሚ (poison)፣ መርዛም (toxic)፣ ጎዳኢ (harmful) | Attested `ስሚ`. Keep toxic > harmful.      |
| food safe **show English**, lead-free                | ንምግቢ ውሑስ (food safe)፣ ካብ ዓረር (lead) ነጻ   | Distinct concepts!                        |
| liner glaze **show English**                         | ውሽጣዊ ግለይዝ (liner glaze)                  | No source, Native check.                  |
| local exhaust ventilation (LEV) **show English**     | ናይ ቦታ መውጽኢ ኣየር (LEV)                     | No source, Native check.                  |
| safety data sheet (SDS)                              | ወረቐት ሓበሬታ ድሕነት (SDS)                     | Keep `SDS`. Native check.                 |
| at most / no more than, at least                     | እንተበዝሐ / ካብ … ዘይበልጽ፣ እንተወሓደ              | Never confuse `at most` with `less than`. |

### 2.8 The app's own words (`Native check`)

| English                | Tigrinya (`ti`)                                                                    | Notes                               |
| ---------------------- | ---------------------------------------------------------------------------------- | ----------------------------------- |
| recipe, Recipes        | ኣዘገጃጀት ግለይዝ፣ ኣዘገጃጀታት                                                               | Consistent across app.              |
| studio notebook        | ናይ ስቱድዮ ደብተር                                                                       |                                     |
| Materials, Additives   | ጥረ ነገራት፣ ተወሰኽቲ ነገራት                                                                |                                     |
| Compare, Settings      | ኣወዳድሩ፣ ቅጥዕታት                                                                       |                                     |
| Library, Standard      | ማህደር (library)፣ ስሩዕ                                                                | Not a book library.                 |
| My materials           | ናተይ ጥረ ነገራት                                                                        |                                     |
| Save, Save as a copy   | ዓቅቡ፣ ከም ቅዳሕ ዓቅቡ                                                                    |                                     |
| Remove, Delete, Cancel | ኣልግሱ፣ ደምስሱ፣ ይትረፍ                                                                   |                                     |
| Sign in, Sign out      | ኣትዉ፣ ውጽኡ                                                                           |                                     |
| Trial, Trash           | ፈተነ (Trial)፣ ጎሓፍ (Trash)                                                           | Never "guest".                      |
| Translation notice     | "እዚ ገጽ ካብ እንግሊዝኛ ብAI ተተርጒሙ እዩ፤ AI ነዚ ቋንቋ ካብ መብዛሕትኦም ቋንቋታት ብዝወሓደ ደረጃ እዩ ዝትርጉሞ። ..." | `plainNotice: true`; never shorten. |

## 3. Never translated

Oxide and material formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `BaCO₃`, `R₂O`, `RO`), cone numbers (`022` to `42`), mesh numbers (`80`, `325 mesh`), unit symbols (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `%`, `ppm`, `mg/m³`, `kWh`), codes and standards (`N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`, `EN 149`, `EN 140`, `AS/NZS 1716`, `HEPA`, `Class M`, `ASTM C738`, `ASTM D-4236`, `ISO 6486`, `84/500/EEC`, `(EU) 2017/2398`, `H350`, `H360FD`, `GHS08`), trade names (`Ferro 3134`, `Custer Spar`, `Gerstley Borate`, `Orton`, `Seger`, `Skutt`, `Dawson`, `Glazecalc`), placeholders (`{name}`, `{count}`), tags (`<settings>`, `<en>`), guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `:::orton`, `::poison-lines`), and the jar-label literals `"lead-free"` and `"leadless"` in `safe-mixing/ti.md`.

## Clay labels (2026-12)

| English                                         | ትግርኛ                           | Note                                                                                              |
| ----------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| terra cotta, red earthenware, white earthenware | ቴራ ኮታ; ቀይሕ ኣርዝንዌር; ጻዕዳ ኣርዝንዌር  | Body classes, as the clay guide's table. Native check.                                            |
| flameware                                       | ተጻዋሪ-ሃልሃልታ ኣቕሑ                 | Body class, as records/ti.json; no English gloss, as it shows as a badge. Native check.           |
| sculpture, raku                                 | ቅርጻቅርጺ; ራኩ                     | As records/ti.json.                                                                               |
| paper clay                                      | ናይ ወረቐት ካይላ                    | Body class. No source.                                                                            |
| throwing, handbuilding                          | ብመንኮርኮር ምስራሕ; ብኢድ ምስራሕ         | Forming methods; throwing as the clay guide. Native check.                                        |
| slip casting, casting slip                      | ስሊፕ ብምፍሳስ ምስራሕ; ካስቲንግ ስሊፕ      | ብምፍሳስ (cast) as the clay guide; casting slip as the clay file.                                    |
| pressing                                        | ብምጽቃጥ ምስራሕ                     | Forming method. No source.                                                                        |
| jiggering, jollying                             | Jiggering; jollying            | Kept in Latin.                                                                                    |
| extruding                                       | ብምድፋእ ምስራሕ                     | ምድፋእ as records/ti.json and the clay guide (ብምድፋእ). No gloss: it shows as a badge. Native check.  |
| terra sigillata                                 | ቴራ ሲጊላታ                        | The Latin name in Ethiopic letters, without a gloss (it shows in the list of the potter's clays). |
| fire clay                                       | ፋየር ክለይ (fire clay)            | Spelled as ball clay's ክለይ, in records too.                                                       |
| stoneware clay, earthenware clay, red clay      | ካይላ ስቶንዌር; ካይላ ኣርዝንዌር; ቀይሕ ካይላ | Material classes. Native check.                                                                   |
| plasticizer                                     | መፕላስቲኪ                         | As records/ti.json. Native check.                                                                 |
| grog, molochite                                 | ግሮግ; molochite                 | Grog as `fields.grog`; molochite is a trade name.                                                 |
| kyanite, pyrophyllite, refractory               | ካያናይት; ፓይሮፊላይት; ተጻዋሪ ሙቐት ነገር   | As records/ti.json ("ተጻወርቲ ሙቐት ኣካላት").                                                            |
| particle size, finer than 1 µm                  | ዓቐን ቅንጣብ; ካብ 1 µm ዝረቐቑ ቅንጣባት   | As records/ti.json.                                                                               |
| dry strength                                    | ጽንዓት ንቑጽ                       | ንቑጽ (dry) as the clay file and records. Native check.                                             |
| density of the solids                           | ጽቕጥነት ቅንጣባት                    | Data-sheet heading (g/cm³); ጽቕጥነት as "Bulk density". Native check.                                |
| boiling water, ice water                        | ዝፈልሕ ማይ; ማይ በረድ                | Fit tests, as the clay guide. IWCT, BWIW, GBBT kept.                                              |
| pressure cooker, autoclave                      | ድስቲ ጸቕጢ; ኣውቶክሌቭ                | Autoclave as the clay guide. No source.                                                           |
| glaze-body bend test (GBBT)                     | ፈተና ምጥዋይ ግለይዝን ኣካልን (GBBT)     | ምጥዋይ as the clay file's Bow.                                                                      |
| fit result: passed, crazed, shivered            | ሓሊፉ; ደቀቕቲ ነቓዓት ኣውጺኡ; ተቐርፊፉ     | As the clay guide and the clay file's notes.                                                      |
