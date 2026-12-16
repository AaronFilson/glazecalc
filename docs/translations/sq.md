# Shqip: udhëzuesi i stilit dhe fjalorthi (sq)

For translating Glazecalc into Albanian (`sq`), in standard literary **Tosk** Albanian (**Shqip**, Latin script, left to right, Unicode **NFC**) for potters in Albania (`AL`, home region) and Kosovo (`XK`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Albanian message and guide follows this page: one Albanian term for one concept.

**Sourcing tier (`plainNotice: true`):** As recorded in [round-18-prep.md](../round-18-prep.md) and [round-18-regions.md](../round-18-regions.md), Albanian has established general ceramic, mineral, chemical, and occupational-safety terminology (**qeramika**, **argjilë** / **baltë**, **kaolinë**, **kuarc** / **dioksid silici**, **feldspat**, **glazurë**, **furrë qeramike**, **silikozë**, **plumb**, **kadmium**, **Rrezik**, **Paralajmërim**), plus official EU/Albanian/Kosovar regulatory translations. However, online Albanian studio-pottery literature and supplier catalogues for glaze-calculation concepts (UMF, witness cone, pyrometric cone series, specific gravity adjustments, kiln-sitter parts, glaze defects) are sparse. Accordingly, Glazecalc sets `plainNotice: true` for `sq`, bridges specialized studio/calculation terms cleanly with English (`{{en: ...}}` in guides and `<en>...</en>` in rich UI messages where appropriate), and marks unattested studio/technical coinages below with **`Native check`** / **`No source`** for review by Albanian-speaking potters.

Main references used:

- **Region data ([round-18-regions.md](../round-18-regions.md), `AL` and `XK`):**
  - **Albania (`AL`):** Currency `ALL` (**`0` decimals** in Node 24 CLDR, e.g. `1235 Lekë`); emergency numbers `112` (unified), `127` (ambulance, `urgjenca.gov.al`), `128` (fire), noting `129` (State Police); no public poison control line (`poison: []`); Ministry of Health **Ministria e Shëndetësisë dhe Mbrojtjes Sociale** (`https://shendetesia.gov.al/`); workplace safety agency **Inspektorati Shtetëror i Punës dhe Shërbimeve Shoqërore (ISHPSHSH)** (`https://inspektoriatipunes.gov.al/`).
  - **Kosovo (`XK`):** Currency `EUR` (2 decimals); emergency numbers `112`, `192` (Police), `193` (Fire), `194` (Ambulance); no public poison line (`poison: []`); Ministry of Health **Ministria e Shëndetësisë** (`https://msh.rks-gov.net/`); workplace safety agency **Inspektorati i Punës (IP)** (`https://ip.rks-gov.net/`).
- **CLDR:** Verified on Node `v24.22.0` (ICU / CLDR 48) on 2026-11-30:
  - `Intl.PluralRules('sq')` gives `['one', 'other']`: `1` → `one`; `0`, `2+`, and all decimals (`1.5`, `0.5`) → `other`.
  - `numberingSystem: 'latn'` (ASCII digits `0–9` only).
  - `Intl.NumberFormat('sq')` prints **`1\u00a0234\u00a0567,89`** (decimal **comma `,`**, NBSP `\u00a0` thousands separator), **`5%`** (percent sign after the number with no space), and **`ALL`** with `0` decimals (`1235\u00a0Lekë`).
  - `Intl.DateTimeFormat('sq')` prints `14 tet 2026` (Gregorian calendar, lowercase month names).

---

## 1. Style sheet

### Alphabet, Unicode NFC, and dialect (CRITICAL)

- Write strictly in **standard literary Tosk Albanian** (_Shqipja standarde_), Unicode **NFC**.
- Use the exact Albanian diacritics **`ç` / `Ç`** (`U+00E7` / `U+00C7`) and **`ë` / `Ë`** (`U+00EB` / `U+00CB`). Never drop diacritics (`c`/`e`), never use decomposed sequences, and never use dialectal Gheg forms (e.g. avoid Gheg infinitive _me ba_; use standard Tosk subjunctive/purpose constructions _të bëni_, _për të bërë_).
- **Apostrophes:** Use typographic `’` (`U+2019`) if needed in foreign names/possessives (`Laguna’s` → `e Laguna-s`, `Digitalfire’s` → `e Digitalfire`), and reserve straight ASCII `'` ONLY for ICU MessageFormat escaping (`''` or `'{'`) or verbatim English trademarks (`Kiln-Sitter`, `Bracker's`, `o'clock`). Never place an unescaped straight `'` immediately before `{`, `}` or `#` in an ICU message.

### Register

Polite, clear, everyday standard Albanian addressing the user in the **second-person plural (`ju`)** (lowercase _ju_, _juaj_, _tuaj_ in running text), matching standard Albanian software UI conventions and official Albanian/Kosovar safety leaflets.

- **Buttons and menu commands:** Concise second-person plural imperative (`Ruaj` / `Ruani` — keep UI buttons concise with 2nd-person plural or short imperative singular/plural consistently; in Albanian UI, 2nd-person plural imperative **`Ruani`**, **`Ruani si kopje`**, **`Krahasoni`**, **`Printoni`**, **`Hiqni`**, **`Fshini`**, **`Anuloni`**, **`Hyni`**, **`Dilni`**, **`Krijoni llogari`** or concise **`Ruaj`**, **`Krahasoni`** — here we use **2nd-person plural imperative (`-ni`)** uniformly for all interactive actions and guide instructions so there is zero ambiguity between buttons, tooltips, and prose: _Ruani_, _Krahasoni_, _Printoni_, _Hiqni_, _Anuloni_, _Mbyllni_, _Provoni përsëri_, _Shoshitni_, _Përzieni_, _Vishni respirator_).
- **Headings, tabs, and menu names:** Noun or noun phrase in sentence case (_Receta_, _Materiale_, _Shtesa_, _Regjistrat e pjekjes_, _Shënime_, _Këshilla_, _Udhëzues_, _Cilësime_, _Koshi_, _Biblioteka_).
- **Errors and notices:** Clear, factual, neutral sentences (_Receta nuk u gjet._, _Ndryshimet nuk mund të ruheshin. Ju lutemi provoni përsëri._). Confirmations: _U ruajt: “{title}”._
- **Safety strength (`must`, `should`, `may`):**
  - `must` → **duhet patjetër** / **duhet të** + verb (_Duhet të vishni respirator_, _Duhet të testohet në laborator_); `must not` → **nuk duhet kurrë** / **ndalohet** / negative imperative (_Mos përdorni_, _Fëmijët nuk duhet të futen në studio_).
  - `should` → **këshillohet të** / **rekomandohet të** / **duhet të** (softer context: _Këshillohet të vishni doreza_). Never soften `must` into _mund të_ or strengthen `should` into _është e detyrueshme me ligj_.
  - `may` (hazard/possibility) → **mund të** (_mund të përmbajë pak kuarc të imët_). Never turn "may contain" into "contains" (_përmban_).
  - "must be tested" means the test must be performed (_duhet t’i nënshtrohet testit laboratorik_ / _duhet të testohet në laborator_), never "must pass" (_duhet ta kalojë testin_).
  - Preserve every negation, hedge, and quantifier (`kurrë`, `vetëm`, `përveç nëse`, `të paktën`, `zakonisht`, `rreth`, `deri në`).

### Capitalisation

Sentence case everywhere: only the first word of a sentence, heading, button, tab, or table cell and proper names take a capital letter (no English Title Case).

- **Days and months:** lowercase (_janar_, _tetor_, _e hënë_).
- **Languages and nationalities:** lowercase (_shqip_, _anglisht_, _shqiptare_).
- **Chemical elements and materials:** lowercase (_plumb_, _kaolinë_, _feldspat_, _karbonat kalciumi_).
- **Trade names, makers, and organisations:** keep their original form (Orton, Seger, Ferro 3134, Kiln-Sitter, Glazecalc, Digitalfire, Glazy, Skutt, L&L).

### Punctuation

- **Quotation marks:** Curly double quotes `“…”` (U+201C, U+201D) for quotations and user-entered titles (`“{name}”`); avoid straight `"…"` in prose.
- **Spaces:** No space before `,`, `.`, `;`, `:`, `!`, `?`.
- **Dashes and ranges:** En dash `–` without spaces for numeric/cone ranges (_1222–1240 °C_, _konet 06–04_, _1–3%_); spaced en dash `–` or em dash `—` for parenthetical breaks.
- **Placeholders and trade names:** NEVER attach Albanian definite articles or case endings directly onto `{name}`, `{region}`, `{count}`, or trade names (`{name}-i`, `{region}-it` are forbidden). Place an inflected generic noun before or around the placeholder: _materiali {name}_, _receta “{name}”_, _në rajonin {region}_ / _për: {region}_, _frita Ferro 3134_. Never call `{region}` a country (_shtet/vend_) when it may be a territory; say **rajoni** or **vendi/rajoni** (matching _vend ose rajon_ in picker labels).

### Numbers, percentages, and units

- **Digits:** ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal separator:** **comma `,`** (_1,5_, _0,01 g_, _0,025 mg/m³_, _SG 1,45_). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim inside `{{...}}` in guides, and keep regulation codes with dots verbatim (_29 CFR 1910.1053_, _545.450_). Never add trailing zeros or digits absent from English!
- **Thousands separator:** Four-digit numbers ungrouped (_1222 °C_, _1000 g_, _5000 g_, _1100 mL_, _3000 mL_). Five digits and more take a **non-breaking space (`\u00a0`)** (_12\u00a0500 g_, _20\u00a0000_), matching `Intl.NumberFormat('sq')` (`1\u00a0234\u00a0567,89`) and `scripts/i18n-check.mjs`. Never use an ordinary ASCII space inside a multi-digit number, because `numbersIn` splits on ordinary spaces.
- **Percent sign:** Always **after the number** with no space: **`5%`**, **`0,5%`**, **`1–3%`**.
- **Units:** Keep all international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `mm`, `cm`, `µm`, `°C`, `°F`, `°Bé`, `mg/m³`, `µg/dL`, `µg/mL`, `ppm`, `kWh`, `lb`, `oz`, `fl oz`).
- **Inches and feet:** Use **inç** (pl. **inç**) and **këmbë** (ft), with metric figures in brackets as in English (_18 inç (46 cm)_, _3 këmbë (0,9 m)_, _1¾ inç (44 mm)_).
- **Dates:** _14 tetor 2026_ in prose; lowercase month names (_janar, shkurt, mars, prill, maj, qershor, korrik, gusht, shtator, tetor, nëntor, dhjetor_).
- **Time:** 24-hour clock (_20:00_, _08:00 deri në 20:00_). Convert `8am to 8pm` → _08:00 deri në 20:00_ and `8:30 to 1:30 the next morning` → _08:30 deri në 01:30 të mëngjesit tjetër_.

### Plural forms

CLDR (`Intl.PluralRules('sq')`) gives Albanian two categories:

| Category | Numbers            | Example (recetë) | Example (material) |
| -------- | ------------------ | ---------------- | ------------------ |
| `one`    | `1`                | `1 recetë`       | `1 material`       |
| `other`  | `0`, `2+`, `1,5` … | `# receta`       | `# materiale`      |

Write both `one` and `other` in every plural ICU message, keeping `=0 {…}` where English has it.

### Cones

Use **kon pirometrike** (pl. **kone pirometrike**; short **kon**, pl. **kone**; Orton: **kon Orton**). `Native check` / `No source` for the studio cone sense.

- Keep leading zeros intact: _kon 06_, _kon 6_, _kon 04_, _konet 06–04_. Never put the count before _kon_ (_6 kon_ is wrong).
- **Hotter and cooler, never higher and lower:** _një kon më i nxehtë_ ("one cone hotter") / _një kon më i ftohtë_ ("one cone cooler"); never _më i lartë_ / _më i ulët_ for cone numbers.
- **SK cones:** _konet SK (JIS R 8101)_, _SK 6a_, _SK 8_. Never call them Seger cones or convert SK numbers to Orton numbers.

### The unity formula

Use **formula e Segerit (formula unitare molekulare, UMF)** at first mention on a page, then **formula unitare (UMF)** or **formula unitare** (short UI label: _Formula unitare:_). `Native check` for standard studio usage of _formula unitare_ alongside _formula e Segerit_. Oxide formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `R₂O`, `RO`) are never translated.

### EU law & GHS

- Directives and regulations: **Direktiva e Këshillit 84/500/KEE** (amended by **Direktiva 2005/31/KE**), **Direktiva (BE) 2017/2398**, **Rregullorja (KE) Nr. 1272/2008 (CLP)**, **Rregullorja (BE) 2016/425**.
- GHS signal words (attested in Albanian chemicals legislation): **Rrezik** ("Danger"), **Paralajmërim** ("Warning").

### Pitfalls and key distinctions

- **Glazurë vs smalt vs llak:** Ceramic glaze is **glazurë** (verb: _glazuroj_; _i/e glazuruar_). **Smalt** is enamel on metal or tooth enamel; **llak** is varnish.
- **Argjilë vs baltë:** **Argjilë** is the standard technical term for clay and clay bodies (_masë argjilore_); **baltë** is everyday wet clay/mud (acceptable as a colloquial gloss).
- **Furrë qeramike vs furrë kuzhine:** Kiln is **furrë qeramike** (short **furrë** once clear in context); never confuse with a kitchen oven (_furrë kuzhine_). Firing is **pjekje** (verb: _pjek_).
- **SiO₂ vs silic vs silikon:** Silica (SiO₂) is **dioksid silici** / **silicë (SiO₂)** (material: **kuarc**). **Silic** is the element silicon (Si) and **silikon** is silicone rubber.
- **Respirator vs ventilator:** A dust mask/respirator is **respirator** (or _maskë respiratore me filtër_); a hospital ventilator is _ventilator mjekësor_, and a room fan is _ventilator_ / _freskuese_.
- **Pesha specifike (SG):** **pesha specifike (SG)** (e.g. `SG 1,45`). Keep `{{SG 1.45}}` verbatim in guides.
- **Guide titles (identical across front matter, `guides/sq.json`, `sq.json` `titles.*`, and links):**
  - Glazing from first principles → **Glazurimi nga parimet bazë**
  - How to make a glaze → **Si të përgatisni një glazurë**
  - Safe mixing and ventilation → **Përzierja e sigurt dhe ajrosja**
  - Don't poison your family → **Mos helmoni familjen tuaj**
  - Firing a basic kiln → **Pjekja në një furrë bazë qeramike**
  - Teaching glaze calculation → **Mësimdhënia e llogaritjes së glazurave**
  - Learn with John Britt's free glaze course → **Mësoni me kursin falas të glazurave të John Britt**

---

## 2. Glossary

Terms marked **show English** carry `{{en: ...}}` at their first use in each `##` section of the guides (and `<en>...</en>` in rich UI messages whose English already uses tags). Terms without an attested Albanian ceramic-studio source are tagged **`No source`** / **`Native check`**.

### 2.1 Glaze and its chemistry

| English                                      | Albanian                                                                      | Notes                                                                                      |
| -------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| glaze                                        | glazurë; glazuroj; i/e glazuruar                                              | **show English**. Attested. Never _smalt_, _llak_.                                         |
| glass former                                 | formues qelqi (pl. formues qelqi)                                             | **show English**. `No source` / `Native check`. UI: _Formues qelqi - RO₂_.                 |
| flux                                         | shkrirës (pl. shkrirës)                                                       | **show English**. `No source` / `Native check`. UI: _Shkrirësit_.                          |
| stabilizer                                   | stabilizues (pl. stabilizues)                                                 | **show English**. `Native check`. UI: _Stabilizuesit - R₂O₃_.                              |
| oxide                                        | oksid (pl. okside)                                                            | Attested.                                                                                  |
| R₂O and RO                                   | R₂O dhe RO; okside alkaline (R₂O), okside alkalino-tokësore (RO)              | UI: _Shkrirësit - R₂O dhe RO_.                                                             |
| alkali, alkaline                             | alkal; alkalin, i pasur me alkale                                             | Chemical/glaze sense, not pH.                                                              |
| unity molecular formula (UMF)                | formula e Segerit (formula unitare molekulare, UMF)                           | **show English**. `Native check`. Short UI: _Formula unitare_.                             |
| unity                                        | formula unitare; shuma e shkrirësve = 1                                       | Library toggle: _Molekulare (unitare)_.                                                    |
| limit formula (target formula)               | formulë kufitare (formulë e synuar)                                           | **show English**. `No source` / `Native check`. Distinct from legal limit (_kufi ligjor_). |
| silica to alumina ratio                      | raporti dioksid silici / oksid alumini                                        | **show English**. UI: _Raporti i silicit ndaj aluminit: {ratio}_.                          |
| flux balance                                 | bilanci i shkrirësve                                                          | `No source` / `Native check`.                                                              |
| oxide analysis (analysis, chemical analysis) | analiza e oksideve (analizë kimike)                                           | UI: _Analiza_, _Analiza e oksideve, pas pjekjes, në peshë_.                                |
| formula (raw formula, fired)                 | formulë; formulë e papjekur; formulë pas pjekjes                              |                                                                                            |
| loss on ignition (LOI)                       | humbja në pjekje / kalcinim (LOI)                                             | **show English**. `Native check`. UI short: _LOI_.                                         |
| mole                                         | mol (pl. mole)                                                                | Attested.                                                                                  |
| molecular weight                             | pesha molekulare                                                              | Attested.                                                                                  |
| equivalent weight, fired weight              | pesha ekuivalente; pesha pas pjekjes                                          |                                                                                            |
| melt (noun)                                  | shkrirje (glazura e shkrirë)                                                  | `Native check`. Verb: _shkrihet_.                                                          |
| thermal expansion (expansion)                | zgjerimi termik (zgjerimi)                                                    | **show English**. Attested. UI: _Zgjerimi, ×10⁻⁶/°C_.                                      |
| stiff, fluid, runny (viscosity)              | i trashë (viskoz); i rrjedhshëm; shumë i lëngshëm                             |                                                                                            |
| raw, fired                                   | i papjekur (i paglazuruar / i pakalcinurar); i pjekur                         | Never "uncooked" (_i pazier_).                                                             |
| gloss, satin, matte                          | me shkëlqim; saten; mat                                                       |                                                                                            |
| opaque, transparent, translucent, clear      | opak (i patejdukshëm); transparent; gjysmëtransparent; i tejdukshëm pa ngjyrë |                                                                                            |
| stable, durable                              | i qëndrueshëm; jetëgjatë (rezistent)                                          |                                                                                            |
| crystals, crystalline                        | kristale; kristalin                                                           |                                                                                            |
| boron blue                                   | “blu bori”                                                                    | Keep quotes. `No source`.                                                                  |
| celadon                                      | seladon                                                                       | Palette: _Jeshile seladon_.                                                                |
| tenmoku (temmoku)                            | tenmoku (temmoku)                                                             | Palette: _Ndryshk tenmoku_.                                                                |

### 2.2 Materials and oxides

| English                                           | Albanian                                                     | Notes                                                           |
| ------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------- |
| silica (SiO₂)                                     | dioksid silici / silicë (SiO₂)                               | **show English**. Attested. Material: _kuarc_. Never _silikon_. |
| alumina (Al₂O₃)                                   | oksid alumini (Al₂O₃)                                        | Attested.                                                       |
| boron (B₂O₃)                                      | bor (oksid borik, B₂O₃)                                      | Attested. Category: _Burime bori_.                              |
| potash (K₂O)                                      | oksid kaliumi (potas, K₂O)                                   | **show English**. Material potash: _karbonat kaliumi_.          |
| soda (Na₂O)                                       | oksid natriumi (sodë, Na₂O)                                  | **show English**. Material soda ash: _sodë e kalcinuar_.        |
| lithium (Li₂O)                                    | oksid litiumi (litium, Li₂O)                                 | Attested.                                                       |
| calcium, lime (CaO)                               | kalcium; gëlqere (CaO)                                       |                                                                 |
| magnesium, magnesia (MgO)                         | magnez; oksid magnezi (MgO)                                  |                                                                 |
| barium (BaO), barium carbonate                    | barium (BaO); karbonat bariumi                               |                                                                 |
| strontium (SrO)                                   | stroncium (SrO); karbonat stronciumi                         |                                                                 |
| zinc (ZnO), zinc oxide                            | zink (ZnO); oksid zinku                                      |                                                                 |
| lead (PbO)                                        | plumb (PbO); oksid plumbi                                    | Attested.                                                       |
| iron (red iron oxide, black iron oxide)           | hekur; oksid i kuq hekuri (Fe₂O₃), oksid i zi hekuri (Fe₃O₄) |                                                                 |
| titanium, titania (TiO₂)                          | titan; dioksid titani (TiO₂)                                 |                                                                 |
| raw materials (materials)                         | lëndë të para (materiale)                                    | Attested.                                                       |
| feldspar (spar)                                   | feldspat                                                     | **show English**. Attested. Category: _Feldspate dhe gurë_.     |
| potash feldspar, soda feldspar                    | feldspat kaliumi; feldspat natriumi                          |                                                                 |
| nepheline syenite                                 | sienit nefeline                                              | **show English**. `Native check`.                               |
| Cornish stone (Cornwall stone, china stone)       | gur i Kornuollit                                             | `No source`.                                                    |
| kaolin (UK: china clay)                           | kaolinë (argjilë e bardhë porcelani)                         | **show English**. Attested.                                     |
| calcined                                          | i kalcinuar                                                  | Attested.                                                       |
| ball clay                                         | argjilë plastike (ball clay)                                 | **show English**. `No source` / `Native check`.                 |
| bentonite                                         | bentonit                                                     | Attested.                                                       |
| slip clay                                         | argjilë vetëglazuruese (slip clay)                           | `No source` / `Native check`.                                   |
| whiting                                           | karbonat kalciumi (shkumës)                                  | **show English**. Never _gëlqere_ (CaO) or _allçi_ (plaster).   |
| dolomite, talc                                    | dolomit; talk                                                | Attested.                                                       |
| wollastonite                                      | volastonit                                                   |                                                                 |
| flint                                             | strall (flint)                                               | **show English**. `Native check`.                               |
| quartz (free quartz, free silica)                 | kuarc (kuarc i lirë, silicë e lirë)                          | Attested.                                                       |
| frit                                              | fritë (qelq i bluar industrial)                              | **show English**. `Native check`.                               |
| raw borates (borax, colemanite, ulexite)          | borate të papërpunuara (boraks, kolemanit, uleksit)          |                                                                 |
| soda ash, bone ash, wood ash                      | sodë e kalcinuar; hi kockash; hi druri                       |                                                                 |
| colorant                                          | ngjyrues                                                     | **show English**.                                               |
| stain                                             | pigment qeramik i gatshëm                                    | **show English**. `No source` / `Native check`.                 |
| cobalt, copper, chrome, manganese, nickel         | kobalt; bakër; krom; mangan; nikel                           | Attested.                                                       |
| rutile                                            | rutil                                                        |                                                                 |
| opacifier                                         | opakuarës                                                    | `No source` / `Native check`.                                   |
| zircon                                            | zirkon (silikat zirkoniumi)                                  |                                                                 |
| suspender                                         | pezullues (mbajtës në pezulli)                               | `No source` / `Native check`.                                   |
| refractory                                        | zjarrdurues                                                  | Attested.                                                       |
| softening point, half-sphere point (fusion, flow) | pika e zbutjes; pika e gjysmësferës (shkrirja, rrjedhja)     | `No source` / `Native check`.                                   |
| substitute (stand-in, replacement)                | zëvendësues                                                  |                                                                 |

### 2.3 Clay, ware and firing stages

| English                         | Albanian                                      | Notes                                           |
| ------------------------------- | --------------------------------------------- | ----------------------------------------------- |
| clay body (body)                | masë argjilore (trup argjilor)                | **show English**. `Native check`.               |
| ware (pot, piece)               | enë qeramike (enë, copë)                      |                                                 |
| functional ware                 | enë ushqimore / funksionale                   |                                                 |
| hollowware, flatware            | enë të thella; enë të cekëta                  |                                                 |
| earthenware                     | qeramikë me pjekje të ulët (earthenware)      | **show English**. `No source` / `Native check`. |
| stoneware                       | qeramikë e pjekur fort / gres (stoneware)     | **show English**. `No source` / `Native check`. |
| porcelain                       | porcelan                                      | Attested.                                       |
| vitreous, vitrification         | qelqor; qelqëzim                              |                                                 |
| porous, porosity                | poroz; porozitet                              | Attested.                                       |
| mature, maturity                | pjekje e plotë; pjekuri                       |                                                 |
| plastic, plasticity             | plastik; plasticitet                          | Attested.                                       |
| greenware                       | qeramikë e papjekur (greenware)               | **show English**. `No source` / `Native check`. |
| leather-hard                    | fortësi lëkure (gjysmë e tharë)               | `No source` / `Native check`.                   |
| bone dry                        | plotësisht e tharë                            |                                                 |
| bisque (UK: biscuit)            | pjekje e parë / biskotë (bisque)              | **show English**. `No source` / `Native check`. |
| glaze firing (UK: glost firing) | pjekje e glazurës                             | **show English**.                               |
| once-firing (single firing)     | pjekje e njëfishtë                            | **show English**. `No source` / `Native check`. |
| slip                            | argjilë e lëngshme (angobë / slip)            |                                                 |
| engobe                          | angobë                                        | Attested.                                       |
| underglaze                      | bojë nën glazurë                              | `No source` / `Native check`.                   |
| foot                            | baza e enës (këmba e enës)                    |                                                 |
| low fire, mid fire, high fire   | pjekje e ulët; pjekje e mesme; pjekje e lartë |                                                 |
| raku                            | raku                                          |                                                 |

### 2.4 Kilns, cones and firing

| English                                                                     | Albanian                                                                                     | Notes                                           |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | furrë elektrike qeramike; furrë me gaz; furrë me kontroll manual                             |                                                 |
| firing, fire (verb), load                                                   | pjekje; pjek; ngarkesë (mbush / zbraz furrën)                                                | Attested.                                       |
| kiln shelf (shelf)                                                          | raft i furrës                                                                                |                                                 |
| element                                                                     | element ngrohës (rezistencë)                                                                 |                                                 |
| cone (pyrometric cone)                                                      | kon pirometrik (kon)                                                                         | **show English**. `No source` / `Native check`. |
| cone number, cone chart                                                     | numër koni; tabela e koneve                                                                  |                                                 |
| self-supporting, large and small (junior) cones, bars                       | kone vetëmbështetëse; kone të mëdha dhe të vogla; shufra                                     | `No source`.                                    |
| witness cone                                                                | kon dëshmitar                                                                                | **show English**. `No source` / `Native check`. |
| cone pack                                                                   | grup tre konesh                                                                              | **show English**. `No source`.                  |
| guide cone, firing cone, guard cone                                         | kon udhëzues; kon pjekjeje; kon mbrojtës                                                     | `No source`.                                    |
| heatwork                                                                    | puna termike (kohë dhe temperaturë)                                                          | **show English**. `No source` / `Native check`. |
| heating rate (rate, climb), peak                                            | shpejtësia e ngrohjes; kulmi i temperaturës                                                  |                                                 |
| ramp                                                                        | ritëm ngrohjeje/ftohjeje (rampë)                                                             | **show English**. `No source`.                  |
| hold (soak)                                                                 | mbajtje në temperaturë                                                                       | **show English**. `No source`.                  |
| schedule (firing schedule, program, preset, segment)                        | program pjekjeje (orari, paravendosje, segment)                                              |                                                 |
| controller                                                                  | kontrollues elektronik                                                                       |                                                 |
| cone offset (offset)                                                        | korrigjim i konit                                                                            | `No source`.                                    |
| kiln sitter (Kiln-Sitter, sitter)                                           | ndërprerës mekanik me kon (Kiln-Sitter)                                                      | **show English**. `No source` / `Native check`. |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | shufra ndjese; kapësja; pesha; pllaka lëshuese; mbajtëset e konit; tubi; matësi i kalibrimit | `No source`.                                    |
| limit timer                                                                 | kohëmatës kufizues                                                                           |                                                 |
| infinite switch (Off, Low, Medium, High)                                    | çelës i vazhdueshëm (Off, Low, Medium, High)                                                 | Keep switch labels verbatim.                    |
| pyrometer, thermocouple                                                     | pirometër; termoçift                                                                         | Attested.                                       |
| peephole (spy hole)                                                         | vrimë vëzhgimi                                                                               |                                                 |
| vent, downdraft vent, hood vent                                             | ajrim i furrës; sistem ajrimi me thithje poshtë; kapuç thithës                               | `No source`.                                    |
| candling (preheat)                                                          | tharje e ngadaltë (parangrohje)                                                              | **show English**. `No source`.                  |
| burnout                                                                     | djegia e lëndës organike                                                                     |                                                 |
| red heat, dull red                                                          | skuqje nga nxehtësia; skuqje e zbehtë                                                        |                                                 |
| quartz inversion                                                            | inversi i kuarcit                                                                            | **show English**. `Native check`.               |
| oxidation                                                                   | oksidim                                                                                      | **show English**. Attested.                     |
| reduction                                                                   | reduktim                                                                                     | **show English**. Attested.                     |
| atmosphere                                                                  | atmosferë e furrës                                                                           |                                                 |
| drop-and-hold                                                               | zbritje dhe mbajtje (drop-and-hold)                                                          | **show English**. `No source`.                  |
| slow cooling (slow cool)                                                    | ftohje e ngadaltë                                                                            |                                                 |
| underfired, overfired                                                       | e papjekur mjaftueshëm; e tejkaluar në pjekje                                                |                                                 |
| kiln wash                                                                   | shtresë mbrojtëse për raftet                                                                 | `No source` / `Native check`.                   |
| stilt                                                                       | mbështetëse me maja (stilt)                                                                  | `No source`.                                    |
| cookie                                                                      | disk mbledhës (biskotë mbrojtëse)                                                            | `No source`.                                    |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | konet Seger; konet Staffordshire; unazat Bullers; shufrat Holdcroft                          |                                                 |

### 2.5 Defects and glaze fit

| English                     | Albanian                                 | Notes                                           |
| --------------------------- | ---------------------------------------- | ----------------------------------------------- |
| glaze fit (fit)             | përshtatshmëria e glazurës me argjilën   | **show English**. `No source` / `Native check`. |
| defect                      | defekt (pl. defekte)                     | Attested.                                       |
| crazing (craze)             | rrjetë krisjesh të holla (crazing)       | **show English**. `No source` / `Native check`. |
| crackle                     | efekt krakle (çarje dekorative)          |                                                 |
| shivering                   | copëzim nga shtypja (shivering)          | **show English**. `No source`.                  |
| crawling (crawl)            | tërheqje e glazurës në njolla (crawling) | **show English**. `No source`.                  |
| pinholing (pinholes)        | vrima gjilpëre                           | `No source` / `Native check`.                   |
| blistering (blisters)       | flluska (kraterë)                        |                                                 |
| running (run, runny)        | rrjedhje e glazurës (e rrjedhshme)       |                                                 |
| devitrification             | çqelqëzim (devitrifikim)                 | **show English**. `Native check`.               |
| dunting                     | çarje nga ftohja ose ngrohja (dunting)   | **show English**. `No source`.                  |
| leaching (leach, leachable) | çlirim / shpëlarje e metaleve            | **show English**. `Native check`.               |
| specks                      | njolla / pika të zeza                    |                                                 |
| milky, clouding             | qumështore; turbullim                    |                                                 |
| dry, chalky                 | e thatë; si shkumës                      |                                                 |
| breaks (over edges)         | hollim ngjyre nëpër skaje                |                                                 |
| flashing (flash)            | njollosje nga avujt                      |                                                 |
| thermal shock               | goditje termike                          | Attested.                                       |

### 2.6 Making and applying glaze

| English                                | Albanian                                                   | Notes                                           |
| -------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------- |
| batch                                  | përzierje (sasi për përzierje)                             |                                                 |
| batch recipe                           | recetë me peshë                                            |                                                 |
| base (base glaze), on top              | glazurë bazë (bazë); mbi bazën                             |                                                 |
| percent, parts (parts by weight)       | përqind; pjesë (pjesë në peshë)                            |                                                 |
| scale (weighing)                       | peshore                                                    | Attested.                                       |
| tare                                   | tarë (zerim)                                               | Attested.                                       |
| slurry                                 | pezulli e lëngshme glazurore (slurry)                      | **show English**. `No source` / `Native check`. |
| slake                                  | njomje në ujë (pa përzierje)                               | `No source`.                                    |
| sieve (UK also: lawn)                  | sitë                                                       | Attested.                                       |
| mesh                                   | mesh                                                       | Keep `mesh` and mesh numbers untranslated.      |
| specific gravity (SG)                  | pesha specifike (SG)                                       | **show English**. Attested.                     |
| pint weight                            | pesha në pintë (ons për pintë perandorake)                 |                                                 |
| degrees Baumé (°Bé), hydrometer        | gradë Baumé (°Bé); hidrometër                              |                                                 |
| density (glaze density)                | dendësia e glazurës                                        |                                                 |
| thixotropy (thixotropic, gelled)       | tiksotropi (tiksotropike, e xhelatinizuar)                 | **show English**.                               |
| flocculant (flocculate)                | flokulant (trashës i pezullisë)                            | **show English**.                               |
| deflocculant                           | deflokulant (hollues i pezullisë)                          | **show English**.                               |
| Epsom salts                            | kripë Epsom (sulfat magnezi)                               |                                                 |
| CMC gum (gum, binder, brushing medium) | gomë CMC (karboksimetilcelulozë, lidhës, medium për furçë) |                                                 |
| suspension, settle, hard-panning       | pezulli; fundërrim; ngurtësim në fund të kovës             |                                                 |
| dipping, pouring, brushing, spraying   | zhytje; derdhje; lyerje me furçë; spërkatje                |                                                 |
| coat (coating)                         | shtresë                                                    |                                                 |
| wax resist                             | dyllë mbrojtës (wax resist)                                | **show English**. `No source`.                  |
| test tile                              | pllakëz prove                                              | **show English**. `No source` / `Native check`. |
| line blend, triaxial blend             | përzierje lineare; përzierje triaksiale                    |                                                 |
| dry-footing                            | lënie e bazës pa glazurë                                   | `No source`.                                    |

### 2.7 Health and safety

| English                                          | Albanian                                                         | Notes                          |
| ------------------------------------------------ | ---------------------------------------------------------------- | ------------------------------ |
| respirable crystalline silica (RCS)              | silicë kristaline e thithshme (RCS)                              | **show English**. Attested.    |
| silicosis                                        | silikozë                                                         | Attested.                      |
| COPD                                             | SPOK (sëmundje pulmonare obstruktive kronike)                    | Attested.                      |
| IARC                                             | IARC (Agjencia Ndërkombëtare për Kërkimin mbi Kancerin)          |                                |
| exposure limit, action level                     | kufiri i ekspozimit; niveli i veprimit                           | Attested.                      |
| respirator (half mask, powered respirator, PAPR) | respirator (gjysmëmaskë, respirator me furnizim ajri PAPR)       | Never hospital ventilator.     |
| fit test, seal                                   | test përshtatjeje; puthitje                                      |                                |
| local exhaust ventilation (LEV), make-up air     | ajrim lokal me thithje (LEV); ajër zëvendësues                   |                                |
| spray booth                                      | kabinë spërkatjeje me thithje                                    |                                |
| safety data sheet (SDS, MSDS)                    | fletë e të dhënave të sigurisë (SDS)                             | Attested.                      |
| GHS, signal word, Danger, Warning                | GHS; fjalë sinjalizuese; Rrezik; Paralajmërim                    | Attested.                      |
| fume, metal fume fever                           | avuj / tymra; ethet nga tymrat metalikë                          |                                |
| carbon monoxide (CO)                             | monoksid karboni (CO)                                            | Attested.                      |
| poison centre (poison line, poison control)      | qendër kundër helmimeve (linjë për helmimet)                     |                                |
| blood lead test, blood lead reference value      | analizë e plumbit në gjak; vlera referencë e plumbit në gjak     |                                |
| lead-free (leadless)                             | pa plumb                                                         |                                |
| food safe (food-safe)                            | i sigurt për kontakt me ushqimin                                 | **show English**.              |
| leach test (laboratory leach test)               | test laboratorik i çlirimit të metaleve                          |                                |
| liner glaze                                      | glazurë e brendshme për enë ushqimore                            | **show English**. `No source`. |
| contact dermatitis, barrier cream                | dermatit kontakti; krem mbrojtës                                 |                                |
| infrared (IR), IR-rated welding glasses, shade 3 | rrezatim infra i kuq (IR); syze saldimi me mbrojtje IR, nuanca 3 |                                |
| combustible, clearance, dedicated circuit        | i djegshëm; distancë sigurie; qark elektrik i dedikuar           |                                |

### 2.8 The app's own words

| English                     | Albanian (button, label)       | In running text                       |
| --------------------------- | ------------------------------ | ------------------------------------- |
| Recipe / Recipes            | Receta                         | receta, recetat                       |
| Studio notebook             | Fletorja e studios             | fletorja juaj e studios               |
| Materials                   | Materiale                      | materialet, faqja Materiale           |
| My materials                | Materialet e mia               | materialet tuaja                      |
| Standard                    | Standarde                      | materialet standarde, skeda Standarde |
| Additives                   | Shtesa                         | shtesat dhe ngjyruesit                |
| Firing logs                 | Regjistrat e pjekjes           | regjistrat e pjekjes                  |
| Notes                       | Shënime                        | shënimet                              |
| Advice                      | Këshilla                       | këshillat                             |
| Guides                      | Udhëzues                       | udhëzuesit                            |
| Trash                       | Koshi                          | Koshi                                 |
| Settings                    | Cilësime                       | cilësimet                             |
| Compare                     | Krahasoni                      | butoni Krahasoni                      |
| Suggest amounts and compare | Sugjeroni sasitë dhe krahasoni | Sugjeroni sasitë dhe krahasoni        |
| Replace lead                | Zëvendësoni plumbin            | Zëvendësoni plumbin                   |
| Match with what I have      | Përputhni me ato që kam        | Përputhni me ato që kam               |
| Solve for a target          | Zgjidhni për një objektiv      | Zgjidhni për një objektiv             |
| Trial                       | Provë                          | prova juaj                            |

## Clay labels (2026-12)

| English                                    | Shqip                                                                      | Note                                                                                                                  |
| ------------------------------------------ | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| shrinkage (drying, firing, total)          | tkurrja (në tharje, në pjekje, totale)                                     | As the clay file and the clay guide write it. The summary line "shrinkage 12%" → _tkurrje 12%_.                       |
| water absorption (absorption)              | thithja e ujit                                                             | As the clay file. The summary line "absorption 1%" → _thithje 1%_.                                                    |
| water of plasticity                        | uji i plasticitetit                                                        | Data-sheet heading, as `materialSheet.waterOfPlasticity`.                                                             |
| particle size; finer than 1 µm             | madhësia e grimcave; grimca më të imëta se 1 µm                            | Data-sheet headings; `records` writes _madhësia e grimcave_.                                                          |
| dry strength                               | forca e thatë                                                              | Data-sheet heading, as `records` (_forca e papjekur/e thatë_). `Native check`.                                        |
| density of the solids                      | dendësia e lëndëve të ngurta                                               | Data-sheet heading, in g/cm³; _lëndë të ngurta_ as `records`.                                                         |
| terra cotta, red earthenware               | terrakotë; qeramikë e kuqe me pjekje të ulët                               | Body class "Terra cotta or red earthenware" → _Terrakotë ose qeramikë e kuqe me pjekje të ulët_.                      |
| white earthenware                          | qeramikë e bardhë me pjekje të ulët                                        | Body class, as the clay guide's table.                                                                                |
| flameware                                  | enë zjarri                                                                 | Body class, as `records`. Not _zjarrdurues_ (refractory). `Native check`.                                             |
| paper clay                                 | argjilë me letër                                                           | `No source`.                                                                                                          |
| sculpture                                  | skulpturë                                                                  | Body class "Sculpture or raku" → _Skulpturë ose raku_; forming method _Skulpturë_.                                    |
| throwing, handbuilding                     | punim në rrotë; modelim me dorë                                            | Forming methods; _punim në rrotë_ as the clay file.                                                                   |
| slip casting, pressing                     | derdhje në kallëp; shtypje në kallëp                                       | Forming methods. Never _shtypje_ alone, which is glaze compression.                                                   |
| jiggering, jollying                        | formësim me shabllon                                                       | Forming method; also a badge, so no English in brackets. `No source`.                                                 |
| extruding                                  | ekstrudim                                                                  | As `records` and the clay guide (_i ekstruduar_).                                                                     |
| casting slip                               | argjilë e lëngshme për derdhje                                             | As the clay file.                                                                                                     |
| terra sigillata                            | terra sigillata                                                            |                                                                                                                       |
| fire clay                                  | argjilë zjarrduruese                                                       | Material class, as `records`.                                                                                         |
| stoneware clay, earthenware clay, red clay | argjilë gresi; argjilë me pjekje të ulët; argjilë e kuqe                   | Material classes; _argjilë gresi_ as `records`.                                                                       |
| plasticizer                                | plastifikues                                                               | "Bentonite or other plasticizer" → _Bentonit ose plastifikues tjetër_, as `records`.                                  |
| grog, molochite                            | shamot; molochite                                                          | As `fields.grog`. Molochite is a trade name and keeps its form.                                                       |
| kyanite, pyrophyllite                      | cianit; pirofilit                                                          | As `records`.                                                                                                         |
| IWCT, BWIW                                 | nga 300 °F në ujë me akull (IWCT); nga uji i valuar në ujë me akull (BWIW) | Glaze-fit tests; IWCT, BWIW and GBBT keep their names.                                                                |
| pressure cooker, autoclave                 | tenxhere me presion; autoklavë                                             | Glaze-fit test; _autoklavë_ as the clay guide.                                                                        |
| glaze-body bend test (GBBT)                | test i përkuljes glazurë-masë (GBBT)                                       | `No source`.                                                                                                          |
| fit result: passed, crazed, shivered       | I suksesshëm; Me rrjetë krisjesh; Me shkëputje në luspa                    | Masculine, agreeing with _rezultati_; as the clay guide's _të suksesshme, me rrjetë krisjesh, me shkëputje në luspa_. |
