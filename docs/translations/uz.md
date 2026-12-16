# Oʻzbek tili: uslub qoʻllanmasi va atamalar lugʻati (uz)

For translating Glazecalc into Uzbek (`uz`), in standard written Uzbek Latin (**oʻzbek tili**, Latin script, left to right, Unicode NFC) for potters in Uzbekistan (home region `UZ`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Uzbek message and guide follows this page: one Uzbek term for one concept.

**Sourcing tier (`Partial / ru-bridged`):** As recorded in [round-16-prep.md](../round-16-prep.md), Uzbek has a rich traditional pottery and ceramics lexicon (**kulolchilik**, **sir / glazir**, **loy / gil**, **xumdon**, **kaolin**, **dala shpati**, **kvars**), while modern oxide-calculation, Seger-formula, OSHA-style respirator, GHS hazard-statement, and software/email conventions rely on Russian-bridged silicate terminology (`ru.md`) and standard Uzbek chemical/technical nomenclature. Unverified oxide, respirator, GHS, kiln-sitter, and email choices are marked **`No source`** and **`Native check`** below so an Uzbek-speaking ceramicist can review them before release.

Main references used:

- **Uzbekistan region data ([round-16-regions.md](../round-16-regions.md), Section 3 `UZ`):** Emergency numbers `112` (unified emergency line), `103` (ambulance), `101` (fire), `102` (police), `104` (gas), `1050` (MES rescue); workplace silica limits under **СанПиН РУз № 0294-11** (`>70%` free SiO₂: `1 mg/m³`; `10–70%`: `2 mg/m³`; `2–10%`: `4 mg/m³`).
- **Russian-bridged silicate & GHS reference ([ru.md](ru.md)):** Used as structural bridge for modern ceramic chemistry (`Seger formulasi (UMF)`, `fritta`, `flokulyant`, `deflokulyant`, `tiksotropiya`, `kvars inversiyasi`), GHS signal words (`XAVF`, `OGOHLANTIRISH`), and equipment parts.
- **CLDR:** Verified on Node `v24.22.0` (ICU / CLDR 48) on 2026-11-29: `Intl.PluralRules('uz')` gives `['one', 'other']` (`1` → `one`; `0`, `2+`, decimals `1.5` → `other`), `latn` digits (`0–9`), decimal comma (`1\u00a0234\u00a0567,89`).

## 1. Style sheet

### Alphabet and apostrophes (CRITICAL)

Write strictly in **standard Uzbek Latin** (Unicode **NFC**):

- **Always use modifier letter turned comma `U+02BB` (`ʻ`)** for **`oʻ` / `Oʻ`** and **`gʻ` / `Gʻ`** (`oʻzbek`, `oʻlchash`, `toʻgʻri`, `koʻrsatkich`, `yoʻriqnoma`, `qoʻllanma`, `gʻovak`, `ogʻirlik`, `yogʻoch`, `roʻyxat`). NEVER use straight ASCII `'` or curly `‘`/`’` for `oʻ`/`gʻ`.
- **Always use `’` (`U+2019`, tutuq belgisi)** in Uzbek prose words (`ma’lumot`, `ta’sir`, `ta’minlash`, `e’lon`, `e’tibor`, `me’yor`, `ba’zi`, `mas’ul`, `san’at`, `sun’iy`, `sur’at`). NEVER use straight ASCII `'` in Uzbek prose words.
- **Reserve straight ASCII `'`** ONLY for ICU MessageFormat escaping (`''` or `'{'`) or verbatim kept English/trade tokens (`Kiln-Sitter`, `Bracker's`, `o'clock`).
- Use standard digraphs **`sh`**, **`ch`**, **`ng`**.

### Register

Polite formal **`siz`** (lowercase _siz_, _sizning_, _sizga_ in running text). Instructions in guides and UI prompts use the polite second-person plural imperative (`-ing` / `-ng`: «Sirni ikki marta elakdan oʻtkazing», «Respirator taqing», «Retseptni saqlang») or impersonal modal constructions (`kerak`, `zarur`, `lozim`, `mumkin`).

- **Buttons and menu commands**: verbal noun (`-ish` / `-sh`: «Saqlash», «Nusxa sifatida saqlash», «Taqqoslash», «Oʻchirish», «Chop etish», «Kirish», «Chiqish», «Bekor qilish») or concise noun («Sozlamalar», «Retseptlar», «Materiallar»).
- **Errors**: impersonal or factual statements, never blaming the user («Retsept topilmadi.», «Oʻzgarishlarni saqlab boʻlmadi. Qaytadan urinib koʻring.»).
- **Notices**: «Saqlandi: …», «Bu amalni ortga qaytarib boʻlmaydi.»
- **Must, should, may**: keep safety strength exact.
  - "must" → **shart** / **majburiy** / **zarur** / **kerak** («Idish sinovdan oʻtkazilishi shart»); "must not" → **mumkin emas** / **taqiqlanadi** («Qoʻrgʻoshinli sir ishlatish mumkin emas»).
  - "should" → **tavsiya etiladi** / **lozim** («Respirator taqish tavsiya etiladi» / «Respirator taqish lozim»).
  - "may" (possibility/hazard) → **mumkin** («Tarkibida biroz mayda kvars boʻlishi mumkin»). Never weaken "must" into "tavsiya etiladi" or strengthen "should" into "shart". "must be tested" means the test must be performed («laboratoriya sinovidan oʻtkazilishi shart»), not passed.

### Capitalisation

Sentence case everywhere (only the first word and proper nouns capitalised; no English Title Case): "Fired Weight" → «Pishirilgandan keyingi ogʻirlik». Languages, days, months, and adjectives from country/region names are lowercase («oʻzbek tili», «oktyabr», «britancha»). Trade names keep their English form (Orton, Seger, Ferro 3134, Kiln-Sitter, Glazecalc).

### Punctuation

- **Quotation marks**: `«…»` or `"…"` consistently (use `«…»` in prose and guides, `"…"` where code/UI literals appear such as `"boron blue"` → `«borli koʻk»` or `"SG 1,45"`).
- **Spaces**: no space before `:`, `;`, `!`, `?`, `,`, `.`.
- **Dashes and ranges**: en dash `–` without spaces between figures («1222–1240 °C», «konuslar 06–04», «1–3 %»); em dash `—` with spaces on both sides in sentences.
- **Placeholders and trade names**: NEVER attach Uzbek case suffixes (`-ni`, `-ning`, `-ga`, `-da`, `-dan`, `-i`) directly onto `{name}`, `{region}`, `{count}`, or trade names (`{name}ni`, `{region}da` are forbidden). Place an inflected generic noun after or around the placeholder: `{name} retsepti`, `{material} materialining`, `{region} hududida`, `Ferro 3134 frittasi`. Never call `{region}` a country («mamlakat» / «davlat»): always say **hudud** or **mintaqa**.

### Numbers and units

- **Digits**: write ASCII `0–9` only.
- **Decimal separator**: comma `,` («1,5», «0,01 g», `"SG 1,45"`). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: four-digit numbers ungrouped («1222 °C», «1000 g»); five digits and more grouped with a **non-breaking space `U+00A0`** («12\u00a0500 g», «1\u00a0234\u00a0567,89»). Never use a plain ASCII space inside a number.
- **Units and `%`**: keep international Latin symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `mm`, `cm`, `µm`, `°C`, `°F`, `°Bé`, `mg/m³`, `%`, `ppm`, `kWh`).
- **Inches and feet**: **dyuym** and **fut**, with metric figures in brackets as in English («2 dyuym (51 mm)»).
- **Dates**: «2026-yil 14-oktyabr» or «14-oktyabr, 2026-yil» (Gregorian calendar).
- **Time**: 24-hour clock («20:00»). "8pm" → «20:00»; "8 to 5" → «08:00–17:00».

### Plural forms

CLDR (`Intl.PluralRules('uz')`) gives Uzbek two cardinal categories:

| Category | Numbers            | Example (retsept) | Example (sinov) |
| -------- | ------------------ | ----------------- | --------------- |
| `one`    | `1`                | `1 retsept`       | `1 sinov`       |
| `other`  | `0`, `2+`, `1,5` … | `# retsept`       | `# sinov`       |

Write both `one` and `other` in every plural ICU message, keeping `=0 {…}` where English has it. In Uzbek, nouns after numerals stay singular (`1 retsept`, `5 retsept`).

### Cones

Use **pirometrik konus** (short **konus**; Orton: **Orton konusi**).

- Keep leading zeros intact: «konus 06», «konus 6», «konus 04». Inflect **konus** or add a word after, never inflect the number («konus 6 gacha», «konus 06 haroratida»).
- **One number hotter / cooler**: «bir raqam issiqroq» / «bir raqam salqinroq» (never «balandroq» or «pastroq»).
- **SK cones**: write «SK 6a konusi», «SK konuslari» (JIS R 8101); never convert SK to Orton or call Orton cones Seger cones.

### The unity formula

**Seger formulasi (UMF)** at first mention on a page, then **Seger formulasi** or **unitar formula (UMF)** for short UI labels («Unitar formula:»). Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### EU law

Keep EU directive numbers exact: **84/500/EEC Kengash Direktivasiga**, **2005/31/EC Komissiya Direktivasiga**, **(EU) 2017/2398 Direktivasiga**, **(EC) № 1272/2008 (CLP) Reglamentiga**.

### Pitfalls

- **Glaze vs enamel vs varnish**: use **sir** (**show English**; also **sir (glazir)** on first introduction). Never **emal** (enamel on metal) or **lok** (varnish). Note that in everyday Uzbek _sir_ also means "secret", so use clear pottery context (**sir qoplamasi**, **kulolchilik siri**, **sirli pishirish**) where needed.
- **Frit vs flux**: **fritta** (pre-melted factory glass) vs **flyus** (flux oxide). Never mix them.
- **Kiln vs oven**: **xumdon** (or **kulolchilik pechi**) vs **duxovka** (kitchen oven).
- **Bisque vs raw**: **biskvit pishirish** (birinchi pishirish) vs **xom** / **pishirilmagan** (raw).
- **China clay**: **kaolin**, never «Xitoy loyi».
- **Whiting vs lime**: **boʻr (kalsiy karbonat)** vs **ohak (CaO)**.
- **Silica vs silicon vs silicone**: **kremnezem (kremniy dioksidi, SiO₂)** / **kvars**, **kremniy (Si)**, **silikon**.
- **Respirator vs ventilator**: **respirator** vs **sun’iy nafas berish apparati** / **ventilyator**.
- **Specific gravity (SG)**: **solishtirma ogʻirlik (SG)** (dimensionless ratio such as `1,45`). `settings.density.sg.example` writes `"SG 1,45"`.

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Uzbek                                                        | Notes                                                                    |
| -------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| glaze                                        | sir (glazir)                                                 | **show English**. Traditional Uzbek craft term (**sir**). Verb: sirlash. |
| glass former                                 | shisha hosil qiluvchi (oksid)                                | **show English**. **No source**. **Native check**.                       |
| flux                                         | flyus (erituvchi)                                            | **show English**. **No source**. **Native check**.                       |
| stabilizer                                   | stabilizator (barqarorlashtiruvchi)                          | **show English**. **No source**. **Native check**.                       |
| oxide                                        | oksid                                                        | Standard chemistry term.                                                 |
| R₂O and RO                                   | R₂O va RO                                                    | Symbols never translated.                                                |
| alkali, alkaline                             | ishqor; ishqoriy                                             | Standard chemistry (**ishqor**).                                         |
| unity molecular formula (UMF)                | Seger formulasi (UMF)                                        | **show English**. Ru-bridged term («Seger formulasi»).                   |
| unity                                        | unitarlik                                                    | **No source**. **Native check**.                                         |
| limit formula (target formula)               | chegaraviy formula (maqsadli formula)                        | **show English**. **No source**. Not a legal limit. **Native check**.    |
| silica to alumina ratio                      | kremnezem va glinozem nisbati                                | **show English**. **No source**. **Native check**.                       |
| flux balance                                 | flyuslar balansi                                             | **No source**. **Native check**.                                         |
| oxide analysis (analysis, chemical analysis) | oksid tahlili (kimyoviy tahlil)                              | Standard chemistry term.                                                 |
| formula (raw formula, fired)                 | formula (xom formula, pishirilgan formula)                   | **No source**. **Native check**.                                         |
| loss on ignition (LOI)                       | qizdirishdagi yoʻqotish (LOI)                                | **show English**. **No source**. **Native check**.                       |
| mole                                         | mol                                                          | Standard SI unit.                                                        |
| molecular weight                             | molekulyar ogʻirlik (molekulyar massa)                       | Standard chemistry term.                                                 |
| equivalent weight, fired weight              | ekvivalent ogʻirlik; pishirilgandan keyingi ogʻirlik         | **No source**. **Native check**.                                         |
| melt (noun)                                  | eritma (suyuq sir)                                           | **No source**. **Native check**.                                         |
| thermal expansion (expansion)                | issiqlikdan kengayish                                        | **show English**. Standard physics term.                                 |
| stiff, fluid, runny (viscosity)              | quyuq (qovushoq); oquvchan; suyuq (qovushoqlik)              | **No source**. **Native check**.                                         |
| raw, fired                                   | xom (pishirilmagan); pishirilgan                             | Standard craft terms.                                                    |
| gloss, satin, matte                          | yaltiroq; yarim mat (satin); mat                             | **Native check**.                                                        |
| opaque, transparent, translucent, clear      | shaffof emas (xira); shaffof; yarim shaffof; rangsiz shaffof | **Native check**.                                                        |
| stable, durable                              | barqaror; chidamli                                           | **No source**. **Native check**.                                         |
| crystals, crystalline                        | kristallar; kristall                                         | Standard chemistry term.                                                 |
| boron blue                                   | «borli koʻk»                                                 | **No source**. Keep quotes. **Native check**.                            |
| celadon                                      | seladon                                                      | Established pottery loanword. **Native check**.                          |
| tenmoku (temmoku)                            | tenmoku (temmoku)                                            | Japanese loanword. **Native check**.                                     |

### 2.2 Materials and oxides

| English                                           | Uzbek                                                          | Notes                                                                                      |
| ------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| silica (SiO₂)                                     | kremniy dioksidi (SiO₂; kremnezem)                             | **show English**. Standard Uzbek chemistry; not kremniy (Si) or silikon. **Native check**. |
| alumina (Al₂O₃)                                   | glinozem (alyuminiy oksidi, Al₂O₃)                             | Ru-bridged standard ceramics term. **Native check**.                                       |
| boron (B₂O₃)                                      | bor (bor oksidi, B₂O₃)                                         | Standard chemistry.                                                                        |
| potash (K₂O)                                      | kaliy oksidi (K₂O)                                             | **show English**. Avoid plain _potash_ (K₂CO₃). **Native check**.                          |
| soda (Na₂O)                                       | natriy oksidi (Na₂O)                                           | **show English**. Avoid plain _soda_ (Na₂CO₃). **Native check**.                           |
| lithium (Li₂O)                                    | litiy oksidi (litiy, Li₂O)                                     | Standard chemistry.                                                                        |
| calcium, lime (CaO)                               | kalsiy; kalsiy oksidi (CaO)                                    | Avoid _ohak_ for CaO in UMF.                                                               |
| magnesium, magnesia (MgO)                         | magniy; magneziya (magniy oksidi, MgO)                         | Standard chemistry.                                                                        |
| barium (BaO), barium carbonate                    | bariy (BaO); bariy karbonat                                    | Standard chemistry.                                                                        |
| strontium (SrO)                                   | stronsiy (SrO)                                                 | Standard chemistry.                                                                        |
| zinc (ZnO), zinc oxide                            | rux (ZnO); rux oksidi                                          | Standard Uzbek chemistry (**rux**).                                                        |
| lead (PbO)                                        | qoʻrgʻoshin (PbO)                                              | Standard Uzbek chemistry (**qoʻrgʻoshin**).                                                |
| iron (red iron oxide, black iron oxide)           | temir (qizil temir oksidi, qora temir oksidi)                  | Standard Uzbek chemistry.                                                                  |
| titanium, titania (TiO₂)                          | titan; titan dioksidi (TiO₂)                                   | Standard chemistry.                                                                        |
| raw materials (materials)                         | xomashyo (materiallar)                                         | Standard Uzbek industry term.                                                              |
| feldspar (spar)                                   | dala shpati                                                    | **show English**. Standard Uzbek geology/ceramics term.                                    |
| potash feldspar, soda feldspar                    | kaliyli dala shpati; natriyli dala shpati                      | Standard mineralogy.                                                                       |
| nepheline syenite                                 | nefelin siyenit                                                | **show English**. **No source**. **Native check**.                                         |
| Cornish stone (Cornwall stone, china stone)       | Kornuoll toshi                                                 | **No source**. **Native check**.                                                           |
| kaolin (UK: china clay)                           | kaolin                                                         | **show English**. Standard Uzbek ceramics term.                                            |
| calcined                                          | kalsinatsiyalangan (kuydirilgan)                               | **No source**. **Native check**.                                                           |
| ball clay                                         | plastik gil (ball clay)                                        | **show English**. **No source**. **Native check**.                                         |
| bentonite                                         | bentonit                                                       | Standard mineral name.                                                                     |
| slip clay                                         | shliker gili (oson eriydigan tabiiy gil)                       | **No source**. **Native check**.                                                           |
| whiting                                           | boʻr (kalsiy karbonat)                                         | **show English**. Not ohak (lime).                                                         |
| dolomite, talc                                    | dolomit; talk                                                  | Standard mineral names.                                                                    |
| wollastonite                                      | vollastonit                                                    | Standard mineral name. **Native check**.                                                   |
| flint                                             | chaqmoqtosh (flint)                                            | **show English**. **No source**. Explain US ground quartz vs UK flint.                     |
| quartz (free quartz, free silica)                 | kvars (erkin kvars, erkin kremnezem)                           | Standard mineral name (**kvars**).                                                         |
| frit                                              | fritta                                                         | **show English**. Ru-bridged term. **Native check**.                                       |
| raw borates (borax, colemanite, ulexite)          | xom boratlar (bura, kolemanit, uleksit)                        | **No source**. **Native check**.                                                           |
| soda ash, bone ash, wood ash                      | kalsinatsiyalangan soda; suyak kuli; yogʻoch kuli              | Standard terms.                                                                            |
| colorant                                          | boʻyovchi modda (boʻyovchi oksid)                              | **show English**. **No source**. **Native check**.                                         |
| stain                                             | pigment (tayyor keramik pigment)                               | **show English**. **Native check**.                                                        |
| cobalt, copper, chrome, manganese, nickel         | kobalt; mis; xrom; marganets; nikel                            | Standard Uzbek element names.                                                              |
| rutile                                            | rutil                                                          | Standard mineral name.                                                                     |
| opacifier                                         | xiralashtiruvchi (opatsifikator)                               | **No source**. **Native check**.                                                           |
| zircon                                            | tsirkon (tsirkoniy silikat)                                    | Standard mineral name. **Native check**.                                                   |
| suspender                                         | suspenziya ushlab turuvchi qoʻshimcha                          | **No source**. **Native check**.                                                           |
| refractory                                        | olovbardosh                                                    | Standard Uzbek technical term.                                                             |
| softening point, half-sphere point (fusion, flow) | yumshash harorati; yarim sharcha nuqtasi (erish, oqib tushish) | **No source**. **Native check**.                                                           |
| substitute (stand-in, replacement)                | oʻrinbosar (almashtiruvchi)                                    | Standard Uzbek term.                                                                       |

### 2.3 Clay, ware and firing stages

| English                         | Uzbek                                          | Notes                                                    |
| ------------------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| clay body (body)                | loy massasi (keramik massa)                    | **show English**. Standard craft term (**loy massasi**). |
| ware (pot, piece)               | buyumlar (idish, buyum)                        | Standard craft term.                                     |
| functional ware                 | roʻzgʻor idishlari (oziq-ovqat idishlari)      | **No source**. **Native check**.                         |
| hollowware, flatware            | chuqur idishlar; yassi idishlar                | **No source**. **Native check**.                         |
| earthenware                     | past haroratli sopol (fayans / terrakota)      | **show English**. **No source**. **Native check**.       |
| stoneware                       | toshsimon keramika (stoneware)                 | **show English**. **No source**. **Native check**.       |
| porcelain                       | chinni                                         | Standard Uzbek ceramics term (**chinni**).               |
| vitreous, vitrification         | shishasimon; shishalanish (pishib zichlashish) | **No source**. **Native check**.                         |
| porous, porosity                | gʻovak; gʻovaklik                              | Standard Uzbek term (**gʻovak**).                        |
| mature, maturity                | pishish darajasi (tayyor holat)                | **No source**. **Native check**.                         |
| plastic, plasticity             | plastik; plastiklik                            | Standard ceramics term.                                  |
| greenware                       | xom sopol (pishirilmagan buyumlar)             | **show English**. **No source**. **Native check**.       |
| leather-hard                    | charmdek qattiq (yarim quruq)                  | **No source**. **Native check**.                         |
| bone dry                        | toʻliq quruq                                   | **No source**. **Native check**.                         |
| bisque (UK: biscuit)            | biskvit pishirish (birinchi pishirish)         | **show English**. **No source**. **Native check**.       |
| glaze firing (UK: glost firing) | sirli pishirish                                | **show English**. Standard craft term.                   |
| once-firing (single firing)     | bir martalik pishirish                         | **show English**. **No source**. **Native check**.       |
| slip                            | shliker (suyuq loy)                            | Ru-bridged ceramics term. **Native check**.              |
| engobe                          | angob                                          | Standard Uzbek pottery term (**angob**).                 |
| underglaze                      | sir osti boʻyogʻi                              | **No source**. **Native check**.                         |
| foot                            | taglik (idish tagi)                            | **Native check**.                                        |
| low fire, mid fire, high fire   | past haroratli pishirish; oʻrta; yuqori        | **Native check**.                                        |
| raku                            | raku                                           | Japanese loanword.                                       |

### 2.4 Kilns, cones and firing

| English                                                                     | Uzbek                                                                                            | Notes                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | elektr xumdon; gaz xumdon; qoʻlda boshqariladigan xumdon                                         | Standard craft term (**xumdon**).                   |
| firing, fire (verb), load                                                   | pishirish; pishirish (fe’l); yuklash                                                             | Standard craft terms.                               |
| kiln shelf (shelf)                                                          | xumdon tokchasi                                                                                  | **No source**. **Native check**.                    |
| element                                                                     | qizdirish elementi (spiral)                                                                      | Standard term.                                      |
| cone (pyrometric cone)                                                      | pirometrik konus                                                                                 | **show English**. **No source**. **Native check**.  |
| cone number, cone chart                                                     | konus raqami; konuslar jadvali                                                                   | **No source**. **Native check**.                    |
| self-supporting, large and small (junior) cones, bars                       | oʻzi tik turuvchi konuslar; katta va kichik konuslar; sterjenlar                                 | **No source**. **Native check**.                    |
| witness cone                                                                | nazorat konusi                                                                                   | **show English**. **No source**. **Native check**.  |
| cone pack                                                                   | konuslar toʻplami (3 talik toʻplam)                                                              | **show English**. **No source**. **Native check**.  |
| guide cone, firing cone, guard cone                                         | ogohlantiruvchi konus; asosiy (ishchi) konus; ehtiyot konusi                                     | **No source**. **Native check**.                    |
| heatwork                                                                    | issiqlik ishi (harorat va vaqt ta’siri)                                                          | **show English**. **No source**. **Native check**.  |
| heating rate (rate, climb), peak                                            | qizdirish tezligi; eng yuqori harorat                                                            | **No source**.                                      |
| ramp                                                                        | qizdirish/sovutish bosqichi (rampa)                                                              | **show English**. **No source**. **Native check**.  |
| hold (soak)                                                                 | ushlab turish (haroratda ushlash)                                                                | **show English**. **No source**. **Native check**.  |
| schedule (firing schedule, program, preset, segment)                        | pishirish jadvali (dastur, tayyor rejim, segment)                                                | **No source**. **Native check**.                    |
| controller                                                                  | kontroller (dasturlagich)                                                                        | **No source**.                                      |
| cone offset (offset)                                                        | konus siljishi (harorat tuzatishi)                                                               | **No source**. **Native check**.                    |
| kiln sitter (Kiln-Sitter, sitter)                                           | Kiln-Sitter mexanik oʻchirgichi                                                                  | **show English**. **No source**. **Native check**.  |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | oʻlchov sterjeni; tutqich; yukcha; ishga tushirish plastinasi; konus tayanchlari; naycha; kalibr | **No source**. **Native check**.                    |
| limit timer                                                                 | cheklov taymeri                                                                                  | **No source**.                                      |
| infinite switch (Off, Low, Medium, High)                                    | silliq quvvat regulyatori (Off, Low, Medium, High)                                               | **No source**. **Native check**.                    |
| pyrometer, thermocouple                                                     | pirometr; termopara                                                                              | Standard instrument terms.                          |
| peephole (spy hole)                                                         | kuzatuv tuynugi                                                                                  | **No source**. **Native check**.                    |
| vent, downdraft vent, hood vent                                             | xumdon tortmasi (ventilyatsiya); pastki tortma; tortma qalpoq                                    | **No source**. **Native check**.                    |
| candling (preheat)                                                          | dastlabki quritish (oldindan qizdirish)                                                          | **show English**. **No source**. **Native check**.  |
| burnout                                                                     | organik moddalarning yonib ketishi                                                               | **No source**. **Native check**.                    |
| red heat, dull red                                                          | qizil qizish; toʻq qizil                                                                         | **No source**. **Native check**.                    |
| quartz inversion                                                            | kvars inversiyasi                                                                                | **show English**. **No source**. **Native check**.  |
| oxidation                                                                   | oksidlanish muhitida pishirish (oksidlanish)                                                     | **show English**. **No source**. **Native check**.  |
| reduction                                                                   | qaytarilish muhitida pishirish (qaytarilish)                                                     | **show English**. **No source**. **Native check**.  |
| atmosphere                                                                  | xumdon muhiti (atmosfera)                                                                        | **No source**. **Native check**.                    |
| drop-and-hold                                                               | tushirish va ushlab turish (drop-and-hold)                                                       | **show English**. **No source**. **Native check**.  |
| slow cooling (slow cool)                                                    | sekin sovutish                                                                                   | **No source**.                                      |
| underfired, overfired                                                       | chala pishgan; ortiqcha pishgan                                                                  | Standard craft terms.                               |
| kiln wash                                                                   | tokcha himoya qoplamasi                                                                          | **No source**. **Native check**.                    |
| stilt                                                                       | uch oyoqli taglik (stilt)                                                                        | **No source**. **Native check**.                    |
| cookie                                                                      | taglik plastinka (biskvit taglik)                                                                | **No source**. Not shirinlik. **Native check**.     |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger konuslari; Staffordshire konuslari; Bullers halqalari; Holdcroft sterjenlari               | Keep proper names. **Native check**.                |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | toʻsiq (shiber); birlamchi havo; ikkilamchi havo; gorelka; nazorat alangasi; havo haydagich      | Firing-log labels. **No source**. **Native check**. |
| Ox Probe                                                                    | kislorod datchigi (Ox Probe)                                                                     | Firing-log label. **No source**. **Native check**.  |
| Draw Tile                                                                   | sinov namunasi (tortib olinadigan plitka)                                                        | Firing-log label. **No source**. **Native check**.  |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | delta; harorat farqi; yuqori konuslar; pastki konuslar                                           | Firing-log labels. **No source**. **Native check**. |
| Salt, Soda, Sawdust                                                         | tuz; soda; qipiq                                                                                 | Salt/soda/sawdust firing labels.                    |
| Ring {n}                                                                    | Halqa {n}                                                                                        | Pyrometric Bullers/Holdcroft ring reading.          |

### 2.5 Defects and glaze fit

| English                     | Uzbek                                     | Notes                                              |
| --------------------------- | ----------------------------------------- | -------------------------------------------------- |
| glaze fit (fit)             | sir va loyning mosligi                    | **show English**. **No source**. **Native check**. |
| defect                      | nuqson                                    | Standard term.                                     |
| crazing (craze)             | mayda yoriqlar toʻri (tsek)               | **show English**. **No source**. **Native check**. |
| crackle                     | krakle (bezak yoriqlar)                   | Established pottery loanword. **Native check**.    |
| shivering                   | sirning koʻchib tushishi                  | **show English**. **No source**. **Native check**. |
| crawling (crawl)            | sirning yigʻilib qolishi                  | **show English**. **No source**. **Native check**. |
| pinholing (pinholes)        | igna teshikchalar                         | **show English**. **No source**. **Native check**. |
| blistering (blisters)       | pufakchalar (qabariqlar)                  | **No source**. **Native check**.                   |
| running (run, runny)        | oqib ketish (oqma)                        | **No source**. **Native check**.                   |
| devitrification             | kristallanish (devitrifikatsiya)          | **show English**. **No source**. **Native check**. |
| dunting                     | termik yorilish                           | **show English**. **No source**. **Native check**. |
| leaching (leach, leachable) | metallarning erib chiqishi (ishqorlanish) | **show English**. **No source**. **Native check**. |
| specks                      | dogʻlar (qora nuqtalar)                   | **No source**.                                     |
| milky, clouding             | sutdek oqish; xiralashish                 | **No source**.                                     |
| dry, chalky                 | quruq; boʻrsimon                          | **No source**.                                     |
| breaks (over edges)         | qirralarda rangning ochilishi             | **No source**. **Native check**.                   |
| flashing (flash)            | bugʻlar bilan rang koʻchishi              | **No source**. **Native check**.                   |
| thermal shock               | termik zarba                              | Standard physics term.                             |

### 2.6 Making and applying glaze

| English                                | Uzbek                                            | Notes                                              |
| -------------------------------------- | ------------------------------------------------ | -------------------------------------------------- |
| batch                                  | qorishma (partiya)                               | **No source**. **Native check**.                   |
| batch recipe                           | qorishma retsepti (ogʻirlik retsepti)            | **No source**. **Native check**.                   |
| base (base glaze), on top              | asosiy sir (asos); asos ustiga                   | **No source**. **Native check**.                   |
| percent, parts (parts by weight)       | foiz; ogʻirlik qismlari                          | Standard chemistry.                                |
| scale (weighing)                       | tarozi                                           | Not masshtab (rescaling).                          |
| tare                                   | taralash (idish ogʻirligini nolga tushirish)     | Standard lab usage.                                |
| slurry                                 | sir suspenziyasi (suyuq sir)                     | **show English**. **No source**. **Native check**. |
| slake                                  | suvda ivitish (aralashtirmasdan boʻktish)        | **No source**. **Native check**.                   |
| sieve (UK also: lawn)                  | elak                                             | Standard craft term.                               |
| mesh                                   | mesh                                             | Mesh numbers never translated.                     |
| specific gravity (SG)                  | solishtirma ogʻirlik (SG)                        | **show English**. Dimensionless ratio (`1,45`).    |
| pint weight                            | pinta ogʻirligi (imperiya pintasi)               | Historical UK unit; 568 mL.                        |
| degrees Baumé (°Bé), hydrometer        | Bome gradusi (°Bé); areometr                     | Standard lab terms.                                |
| density (glaze density)                | sir zichligi                                     | Umbrella setting label (SG, °Bé, pint weight).     |
| thixotropy (thixotropic, gelled)       | tiksotropiya (tiksotrop, jelesimon)              | **show English**. Standard rheology.               |
| flocculant (flocculate)                | flokulyant (quyuqlashtiruvchi)                   | **show English**. **No source**. **Native check**. |
| deflocculant                           | deflokulyant (suyultiruvchi)                     | **show English**. **No source**. **Native check**. |
| Epsom salts                            | achchiq tuz (magniy sulfat)                      | Standard chemical name.                            |
| CMC gum (gum, binder, brushing medium) | KMS yelimi (karboksimetilsellyuloza, bogʻlovchi) | Keep CMC / KMS. **Native check**.                  |
| suspension, settle, hard-panning       | suspenziya; choʻkish; tubida qotib qolish        | **No source**. **Native check**.                   |
| dipping, pouring, brushing, spraying   | botirish; quyish; choʻtka bilan surtish; purkash | Standard craft actions.                            |
| coat (coating)                         | qatlam (qoplama)                                 | Standard term.                                     |
| wax resist                             | mumli himoya (mum qoplamasi)                     | **show English**. **No source**. **Native check**. |
| test tile                              | sinov plitkasi                                   | **show English**. **No source**. **Native check**. |
| line blend                             | chiziqli sinov qatori                            | **show English**. **No source**. **Native check**. |
| triaxial blend                         | uch komponentli sinov jadvali (triaksial qator)  | **No source**. **Native check**.                   |
| lot number                             | partiya raqami                                   | Standard supplier term.                            |
| technical data sheet (TDS)             | texnik pasport (TDS)                             | Not xavfsizlik pasporti (SDS).                     |

### 2.7 Health and safety

| English                                                | Uzbek                                                                      | Notes                                                          |
| ------------------------------------------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------------- |
| dust                                                   | chang                                                                      | Standard Uzbek term.                                           |
| respirable crystalline silica (RCS)                    | nafas yoʻllariga kiruvchi kristall kremniy dioksidi (RCS)                  | **show English**. **No source**. **Native check**.             |
| crystalline silica, amorphous silica, cristobalite     | kristall kremniy dioksidi; amorf kremniy dioksidi; kristobalit             | **No source**. **Native check**.                               |
| silicosis, COPD                                        | silikoz; OʻSOK (oʻpkaning surunkali obstruktiv kasalligi)                  | Standard Uzbek medical terms. **Native check**.                |
| exposure limit, action level                           | ruxsat etilgan chegaraviy konsentratsiya (REK); chora koʻrish darajasi     | **No source**. **Native check**.                               |
| respirator                                             | respirator                                                                 | Standard Uzbek safety term. Not ventilyator.                   |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                              | Never translated.                                              |
| half mask, powered respirator (PAPR)                   | yarim niqob; majburiy havo beruvchi respirator (PAPR)                      | **No source**. **Native check**.                               |
| fit test                                               | yuzga zich oʻtirishini tekshirish                                          | **No source**. **Native check**.                               |
| HEPA vacuum (dust Class M)                             | HEPA-filtrli changyutkich (chang boʻyicha M sinfi)                         | Keep HEPA and M. **Native check**.                             |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | nam tozalash; quruq supurish                                               | Standard safety wording.                                       |
| local exhaust ventilation (LEV)                        | mahalliy tortma shamollatish tizimi                                        | **show English**. **No source**. **Native check**.             |
| make-up air                                            | kiruvchi toza havo                                                         | **No source**. **Native check**.                               |
| spray booth (water-backed booth), overspray            | purkash kamerasi (suv pardali kamera); purkash tumani                      | **No source**. **Native check**.                               |
| fumes (kiln fumes)                                     | xumdon bugʻlari va gazlari                                                 | Standard safety wording.                                       |
| carbon monoxide (CO), CO alarm                         | is gazi (CO); is gazi detektori                                            | Standard Uzbek term (**is gazi**).                             |
| metal fume fever, manganism                            | metall bugʻlari isitmasi; marganetsdan zaharlanish (manganizm)             | **No source**. **Native check**.                               |
| safety data sheet (SDS; older: MSDS)                   | xavfsizlik pasporti (SDS)                                                  | **No source**. **Native check**.                               |
| GHS, pictogram, signal word, hazard statement          | GHS; xavf belgisi (piktogramma); ogohlantiruvchi soʻz; xavf bayonoti       | **No source**. **Native check**.                               |
| Not classified                                         | Tasniflanmagan                                                             | **No source**. **Native check**.                               |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC 1, 2A, 2B, 3-guruhi (kanserogen)                                      | Keep IARC. **Native check**.                                   |
| toxic, harmful                                         | zaharli; zararli                                                           | Keep distinct GHS levels.                                      |
| soluble, insoluble, slightly soluble                   | eriydigan; erimaydigan; kam eriydigan                                      | Standard chemistry.                                            |
| swallow (ingestion), breathe in (inhalation)           | yutib yuborish; nafas bilan yutish (nafas olish)                           | Plain Uzbek words.                                             |
| acute, chronic                                         | oʻtkir; surunkali                                                          | Standard medical terms.                                        |
| poison centre (poison line, poison control)            | toksikologiya markazi (zaharlanish boʻyicha yordam liniyasi)               | Keep regional emergency service wording from `safety/en.json`. |
| blood lead test, blood lead reference value            | qondagi qoʻrgʻoshin tahlili; qondagi qoʻrgʻoshinning me’yoriy koʻrsatkichi | **No source**. **Native check**.                               |
| lead-free (leadless)                                   | qoʻrgʻoshinsiz                                                             | Standard term.                                                 |
| food safe (food-safe)                                  | oziq-ovqat bilan aloqa qilish uchun xavfsiz                                | **show English**. **Native check**.                            |
| leach test (laboratory leach test, metal release test) | laboratoriyada metallarning erib chiqish sinovi                            | Covers all metals released, not only Pb/Cd.                    |
| liner glaze                                            | ichki himoya siri                                                          | **show English**. **No source**. **Native check**.             |
| contact dermatitis, barrier cream                      | kontakt dermatit; himoya kremi                                             | Standard medical terms.                                        |
| infrared (IR), IR-rated welding glasses, shade 3       | infraqizil nurlanish (IQ); IQ himoyali payvandlash koʻzoynagi, 3-daraja    | **No source**. **Native check**.                               |
| combustible, clearance, dedicated circuit              | yonuvchan; xavfsiz masofa; alohida elektr tarmogʻi                         | Standard fire/electrical safety.                               |

### 2.8 The app's own words

| English                                                                                | Uzbek                                                                                                                      | Notes                                    |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| recipe (Recipes)                                                                       | retsept (Retseptlar)                                                                                                       | Main record.                             |
| studio notebook (notebook)                                                             | ustaxona daftari (daftar)                                                                                                  | **No source**. **Native check**.         |
| material (Materials)                                                                   | material (Materiallar)                                                                                                     |                                          |
| My materials                                                                           | Mening materiallarim                                                                                                       |                                          |
| Standard (standard materials)                                                          | Standart (standart materiallar)                                                                                            |                                          |
| library                                                                                | materiallar kutubxonasi                                                                                                    | Built-in list, not a book library.       |
| additive (Additives)                                                                   | qoʻshimcha (Qoʻshimchalar)                                                                                                 |                                          |
| amount (Amount)                                                                        | miqdor (Miqdor)                                                                                                            |                                          |
| Share                                                                                  | Ulush                                                                                                                      | % of batch, not sharing with users.      |
| To percent, To parts, Scale to a batch, Scale                                          | Foizga; Qismlarga; Qorishmaga moslash; Masshtablash                                                                        |                                          |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Qorishma hajmi; tortish roʻyxati; Oʻlchash birligi; Tortish; Tortildi; Oraliq jami; Hammasi birga                          | **Native check**.                        |
| Unity formula (Unity)                                                                  | Seger formulasi (Unitar formula)                                                                                           |                                          |
| Wildcards                                                                              | Boshqa oksidlar                                                                                                            | Colorants/opacifiers column, not jokers. |
| Compare                                                                                | Taqqoslash                                                                                                                 |                                          |
| Save, Save and add next recipe, Save as a copy, Print                                  | Saqlash; Saqlash va keyingi retseptni qoʻshish; Nusxa sifatida saqlash; Chop etish                                         |                                          |
| swap (Try modern materials and compare, Undo the swap)                                 | almashtirish (Zamonaviy materiallarni sinab taqqoslash; Almashtirishni bekor qilish)                                       |                                          |
| like for like, gram for gram, one for one, pound for pound                             | birga bir; grammga gramm; funtga funt                                                                                      |                                          |
| Suggest amounts and compare                                                            | Miqdorlarni taklif qilish va taqqoslash                                                                                    |                                          |
| Replace lead (Replace lead and compare)                                                | Qoʻrgʻoshinni almashtirish (Qoʻrgʻoshinni almashtirish va taqqoslash)                                                      |                                          |
| Match with what I have (Match and compare)                                             | Bor materiallardan tuzish (Moslashtirish va taqqoslash)                                                                    |                                          |
| materials on hand (the shelf)                                                          | qoʻldagi materiallar (javon)                                                                                               | Figurative shelf, not kiln shelf.        |
| Materials to try, Must use                                                             | Sinash uchun materiallar; Albatta ishlatish                                                                                |                                          |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Chiqarib tashlash; Koʻprogʻiga ruxsat berish; Qoʻshish; Oʻrniga ishlatish; Qayta hisoblash; Nimalarga e’tibor berish kerak |                                          |
| Discontinued, Hard to get, Historical                                                  | Ishlab chiqarish toʻxtatilgan; Topish qiyin; Tarixiy                                                                       |                                          |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Oʻrniga ishlatish; Oʻxshash; Oʻrnini bosadi; Boshqa nomlari; Ishlab chiqaruvchi; Xavflar                                   |                                          |
| Kind (All kinds)                                                                       | Turi (Barcha turlar)                                                                                                       |                                          |
| Sold in, Where you work                                                                | Sotiladigan hudud; Ishlash hududingiz                                                                                      |                                          |
| Firing logs (firing record)                                                            | Pishirish jurnallari (pishirish yozuvi)                                                                                    |                                          |
| field, row                                                                             | maydon; qator                                                                                                              | Data field/row.                          |
| trial (Your trial, Try it now, Discard trial)                                          | sinov rejimi (Sizning sinov rejangiz; Hozir sinab koʻrish; Sinovni bekor qilish)                                           |                                          |
| Typing amounts                                                                         | Sonlarni kiritish                                                                                                          |                                          |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Pishirish (Orton konuslari boʻyicha; Harorat boʻyicha, xumdon kontrolleri dasturidek)                                      |                                          |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Sir zichligi (Solishtirma ogʻirlik; Bome gradusi; Pinta ogʻirligi)                                                         |                                          |
| Light or dark, Colors                                                                  | Yorugʻ yoki qorongʻi mavzu; Ranglar                                                                                        |                                          |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Qorishma ogʻirliklari (Gramm; Funt va unsiya); Chop etilgan roʻyxatlarda gramm                                             |                                          |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Qoʻrgʻoshin (Oʻchirilgan; Yoqilgan; Qoʻrgʻoshinni yoqish; Oʻchirib qoʻyish)                                                |                                          |
| English terms (Show the English after key terms)                                       | Inglizcha atamalar (Asosiy atamalardan keyin inglizchasini koʻrsatish)                                                     |                                          |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Tarjima haqida eslatma (Bu tarjima haqida; Tuzatish taklif qilish; Inglizchasini oʻqish)                                   |                                          |
| Trash                                                                                  | Savat                                                                                                                      |                                          |
| Remove (Yes, remove), Delete my account                                                | Oʻchirish (Ha, oʻchirish); Hisobimni oʻchirish                                                                             |                                          |
| Blends for test tiles (Line, Biaxial, Triaxial)                                        | Sinov plitkalari uchun aralashmalar (Chiziqli, ikki oʻqli, uch oʻqli)                                                      |                                          |
| Solve for a target (Solve, Open as a new recipe)                                       | Maqsad boʻyicha hisoblash (Hisoblash; Yangi retsept sifatida ochish)                                                       |                                          |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                   | Stull diagrammasi (erimagani, mat, yarim mat, yaltiroq, chala pishgan, yoriqli)                                            | R. T. Stull → R. T. Stull.               |
| Limits (Limit set), Cone fit                                                           | Chegaralar (Chegaralar toʻplami); Konusga mosligi                                                                          |                                          |
| Form layout (Standard, Workbench, Guided steps)                                        | Shakl koʻrinishi (Standart; Ish stoli; Bosqichma-bosqich)                                                                  |                                          |
| Paste in recipes, Famous glazes                                                        | Retseptlarni joylashtirish; Mashhur sirlar                                                                                 |                                          |
| Dry SG                                                                                 | quruq kukunning solishtirma ogʻirligi (dry SG)                                                                             |                                          |

### 2.9 Signing in

| English           | Uzbek                   | Notes                            |
| ----------------- | ----------------------- | -------------------------------- |
| two-step sign-in  | ikki bosqichli kirish   | **No source**. **Native check**. |
| authenticator app | autentifikator ilovasi  | Standard Uzbek UI.               |
| setup key         | sozlash kaliti          | Standard Uzbek UI.               |
| QR code           | QR-kod                  | Standard Uzbek UI.               |
| passkey           | kirish kaliti (passkey) | **No source**. **Native check**. |
| recovery code     | tiklash kodi            | Standard Uzbek UI.               |
| security key      | xavfsizlik kaliti       | Standard Uzbek UI.               |
| sign in           | kirish                  | Standard Uzbek UI.               |
| sign out          | chiqish                 | Standard Uzbek UI.               |
| account           | hisob                   | Standard Uzbek UI.               |
| password          | parol                   | Standard Uzbek UI.               |
| trusted device    | ishonchli qurilma       | Standard Uzbek UI.               |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **dyuym** and **fut**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside Seger formulasi; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                              | Oʻzbekcha                                              | Note                                                                                                                                                    |
| ------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone                        | pishirish konusi                                       | Data-sheet heading.                                                                                                                                     |
| water of plasticity                  | plastiklik suvi                                        | As the clay pages (`materialSheet`, `workspace`).                                                                                                       |
| finer than 1 µm, 2 µm                | 1 µm dan mayda; 2 µm dan mayda                         | Data-sheet headings; the suffix stands apart from the unit, as the clay pages write «573 °C dagi».                                                      |
| particle size                        | zarracha oʻlchami                                      | Data-sheet heading, as the records.                                                                                                                     |
| dry strength                         | quruq mustahkamlik                                     | Data-sheet heading, as the records.                                                                                                                     |
| density of the solids                | qattiq zarrachalar zichligi                            | Data-sheet heading in g/cm³: zichlik, not solishtirma ogʻirlik (SG).                                                                                    |
| terra cotta, red earthenware         | terrakota; qizil sopol                                 | Body class "Terra cotta or red earthenware" → «Terrakota yoki qizil sopol», as the clay guide's table.                                                  |
| white earthenware                    | oq past haroratli sopol                                | Body class, as the clay guide's table.                                                                                                                  |
| flameware                            | olovga qoʻyiladigan keramika                           | Body class; kept apart from **olovbardosh** (refractory, fire clay). The records' kyanite note writes «olovga qoʻyiladigan idishlar». **Native check**. |
| paper clay                           | qogʻozli loy                                           | Body class. **No source**. **Native check**.                                                                                                            |
| sculpture                            | haykaltaroshlik                                        | Body class «Haykaltaroshlik yoki raku» and forming method, as the records.                                                                              |
| throwing                             | kulolchilik charxida yasash                            | Forming method; the clay guide writes «kulolchilik charxida ishlash».                                                                                   |
| handbuilding                         | qoʻlda shakllantirish                                  | Forming method; «shakllantirish» as `fields.forming`.                                                                                                   |
| slip casting, casting slip           | shlikerni qolipga quyish; quyma shliker                | «Quyma shliker» as the clay pages and the records.                                                                                                      |
| pressing                             | presslash                                              | Forming method. **No source**. **Native check**.                                                                                                        |
| jiggering, jollying                  | shablon bilan shakllantirish                           | Forming method, a badge: one term covers both. **No source**. **Native check**.                                                                         |
| extruding                            | ekstruziya qilish                                      | Forming method, as the records and the clay guide.                                                                                                      |
| terra sigillata                      | terra sigillata                                        |                                                                                                                                                         |
| fire clay                            | olovbardosh gil                                        | Material class, as the records.                                                                                                                         |
| stoneware clay, earthenware clay     | toshsimon keramika gili; past haroratli gil            | Material classes; «gil» for the raw clays, as the records; "Earthenware or red clay" → «Past haroratli yoki qizil gil».                                 |
| plasticizer                          | plastifikator                                          | As the records and the chemistry warnings.                                                                                                              |
| grog, molochite                      | shamot; moloxit                                        | Material class "Grog or molochite"; «shamot» as `fields.grog`.                                                                                          |
| kyanite, pyrophyllite                | kianit; pirofillit                                     | As the records.                                                                                                                                         |
| pressure cooker, autoclave           | bosimli qozon; avtoklav                                | Glaze-fit test. **Native check**.                                                                                                                       |
| glaze-body bend test (GBBT)          | sir va massaning egilish sinovi (GBBT)                 | IWCT, BWIW and GBBT keep their names. **Native check**.                                                                                                 |
| fit result: passed, crazed, shivered | muvaffaqiyatli; mayda yoriqlar bergan; koʻchib tushgan | Options read with «natija», as the clay guide and `recipeFit.warnHighAbsorption` («mayda yoriqlar»).                                                    |
