# Kurdî (Kurmancî): rêbera şêwazê û ferhengok (ku)

For translating Glazecalc into Kurmanji Kurdish (`ku`), in standard written Kurmanji (Hawar Latin alphabet, left to right) for potters in Türkiye (region `TR`, already in `lib/regions/`) as well as Iraq, Iran, and Syria. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Kurmanji message and guide follows this page: one Kurmanji word for one thing. Terms come from Kurmanji Wikipedia articles on ceramics and chemistry, Kurmanji craft vocabulary, and Kurmanji software conventions where attested; for Türkiye's workplace silica limits, food-contact rules, and emergency numbers, see `lib/regions/` (`TR`) and [tr.md](tr.md). Because Kurmanji has almost no published online glaze-chemistry or kiln-controller glossary, unattested technical terms are kept with English (**show English**) or marked **No source** and **Native check** for a Kurmanji-speaking potter to review before release.

Main sources, cited below by short name (all read 2026-11-28 via search summaries unless noted):

- **ku.wikipedia**: Kurmanji Wikipedia articles [Seramîk](https://ku.wikipedia.org/wiki/Seram%C3%AEk), [Kîl](https://ku.wikipedia.org/wiki/K%C3%AEl), [Kîmya](https://ku.wikipedia.org/wiki/K%C3%AEmya), [Sîlîkon](https://ku.wikipedia.org/wiki/S%C3%AEl%C3%AEkon), [Kûze](https://ku.wikipedia.org/wiki/K%C3%BBze): seramîk, kîl, silîka, oksîd, kûze.
- **Kurmanji craft**: Kurmanji pottery and materials overview: herî, ax, xwelî, firin (firina seramîkê), germahî, pêjandin, sîlîkon, oksîdên hesin.
- **Kurmanji UI**: Kurmanji software localisation usage (Apple/community UI strings): «Tomar bike», «Têkeve».
- **TR region data**: `lib/regions/safety.js`, `lib/regions/workplace.js`, `lib/regions/food.js`, `lib/regions/suppliers.js` for `TR` (emergency 112, UZEM 114, Tozla Mücadele Yönetmeliği, Türk Gıda Kodeksi 2012/30, Pega Seramik, Tecnodieci Shopping, Seramiksir — see [tr.md](tr.md)).
- **CLDR**: Node 24 (`ICU` / `CLDR 48`) verified on 2026-11-28: `Intl.PluralRules('ku')` gives `['one', 'other']` (`one` = 1 only; `other` = 0, 2+, 1.5), decimal comma and dot thousands (`12.345,6`), `latn` digits (`0–9`), date format `14ê cotmeha 2026an`.

Not reached: print editions of Enstîtuya Kurdî ya Stenbolê / Amed dictionaries, Kurmanji-medium school chemistry textbooks, and a Microsoft or Google Kurmanji localization style guide (none published). All unattested rows are marked **No source** and **Native check**.

## 1. Style sheet

### Script and spelling

- **Hawar Latin alphabet** (31 letters: `a b c ç d e ê f g h i î j k l m n o p q r s ş t u û v w x y z`), Unicode NFC.
- **Never use Turkish dotless `ı`** in Kurmanji words: Kurmanji uses dotted `i` (short /ɪ/) and circumflex `î` (long /iː/), and uppercase `I` / `Î` (not `İ`).
- **Distinguish from Sorani (`ckb`)**: `ku` is Latin-script Kurmanji; do not mix Sorani Arabic-script words or Turkish glaze words directly into Kurmanji prose except where a Turkish supplier bag name (`TR`) is quoted for reference.

### Register

Polite, direct **hûn** (second-person plural/polite: _hûn_, _we_) in explanations and notices, and standard imperative singular/plural in commands («Tomar bike», «Du caran bi bêjingê re derbas bike», «Maskeya nefesê bi kar bîne»). **Native check** on whether Kurmanji software prefers singular imperative (`Tomar bike`) or plural imperative (`Tomar bikin`) in UI buttons — keep one form consistently (singular imperative is common in Kurmanji app translations such as `Tomar bike`, `Têkeve`).

- **Buttons and menu commands**: concise imperative (`Tomar bike`, `Wek kopî tomar bike`, `Çap bike`, `Bide ber hev`, `Jê bibe`, `Betal bike`). **Native check**.
- **Errors**: plain impersonal statements («Reçete nehat dîtin.», «Guhertin nehatin tomarkirin. Ji kerema xwe dîsa biceribînin.»).
- **Notices**: «Hat tomarkirin: …», «Ev kiryar nayê vegerandin.»
- **Should, must, may**: keep them distinct. "must" → **divê** / **pêwîst e** («Divê were ceribandin»); "must not" → **divê neyê** / **qedexe ye**; "should" → **tê pêşniyar kirin** / **baş e ku** (avoid turning "should" into `divê` so safety advice and mandatory rules stay distinct); "may" (possibility/hazard) → **dibe ku** («Dibe ku kwartza hûr tê de hebe»); "may" (permission) → **dikare** / **hûn dikarin**. "must be tested" means the test must be performed («divê ceribandin were kirin»), not passed. "some" (some fine quartz) → **hin** / **hindek** (keeping the hazard sense without minimizing it).

### Buttons, menus, headings, labels and tabs

- **Buttons**: imperative (`Tomar bike`, `Çap bike`, `Bide ber hev`, `Betal bike`).
- **Headings, tabs, menus, page titles**: noun or noun phrase (`Reçete`, `Madeyên xav`, `Mîheng`, `Tomarên pêjandinê`, `Rêber`).
- **Field labels**: noun phrase with a colon (`Navê madeyê:`).
- **Confirmations**: `Hat tomarkirin: …`.

### Capitalisation

Sentence case everywhere (first word and proper names capitalised; no English Title Case): "Fired Weight" → `Giraniya piştî pêjandinê`. Languages, months, and adjectives from country names are lower case (`kurdî`, `inglîzî`, `cotmeh`). Trade names keep their English form (`Orton`, `Seger`, `Ferro 3134`, `Kiln-Sitter`, `Glazecalc`).

### Punctuation

- **Sentence end**: Latin full stop `.` (no space before it).
- **Comma, question mark, colon**: `,` `?` `:` (no space before them; one space after).
- **Quotation marks**: `«…»` or `“…”` consistently (keep quotes around `"boron blue"` / `“şînê boronê”`). Never wrap UI button names in quotes unnecessarily.
- **Apostrophe**: typographic `’` only in foreign names if needed; Kurmanji words do not use apostrophes. Write straight `''` only where README requires (before `{`, `}` or `#`, and in `safety`, `regions`, `records`).
- **Dashes and ranges**: en dash `–` without spaces between figures (`1222–1240 °C`, `konî 06–04`, `1–3%`); spaced en dash `–` inside sentences.
- **Oblique case, ezafe, and placeholders**: in Kurmanji, nouns take oblique endings (`-ê`, `-î`, `-an`) and ezafe linkers (`-a`, `-ê`, `-ên`). Never attach an oblique or ezafe suffix directly to `{name}`, `{region}`, `{count}`, or a trade name (`{name}-ê` is forbidden). Put an inflected generic noun before the placeholder or trade name: `reçeteya {name}`, `ji bo herêma {region}`, `frîta Ferro 3134`. Never call `{region}` a country (`welat`): always say **herêm** (Hong Kong is a region, not a country).

### Numbers and units

- **Digits**: ASCII `0–9` only.
- **Decimal separator**: comma `,` (`1,5`, `0,01 g`, `1,45`), matching CLDR `ku` / `ku-TR`. Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: dot `.` for five digits and more (`12.500 g`); four-digit temperatures ungrouped (`1222 °C`, `1000 g`).
- **Units and %**: keep international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`), with a space before the unit (`100 g`, `1222 °C`). For percent in `ku`: `5%` or `%5` (`%5` matches Turkish convention in `TR`, while `5%` matches international/Kurdish Wikipedia — check numbers parser: `5%` is standard and unambiguous).
- **Inches and feet**: **înç** and **pê** (or keep English `inch`/`foot` where unattested; **înç** and **pê** with the metric figure in brackets as in English: `2 înç (51 mm)` — **Native check**).
- **Dates**: `14ê cotmeha 2026an` (CLDR `ku` long date format; Gregorian calendar).
- **Time**: 24-hour clock (`20:00`). "8pm" → `20:00`; "8 to 5" → `8 heta 17` or `08:00–17:00`.

### Plural forms

CLDR in Node 24 (`Intl.PluralRules('ku')`) gives Kurmanji two cardinal categories: `one` and `other`.

| Category | Numbers            | Example                  |
| -------- | ------------------ | ------------------------ |
| `one`    | 1                  | 1 made, 1 reçete         |
| `other`  | 0, 2+, 1,5, 1000 … | 0 made, 2 made, 5 reçete |

In Kurmanji, a noun after a cardinal number stays in the **singular** (`1 made`, `2 made`, `5 made`). Write both `one` and `other` in every ICU plural message, keeping `=0 {…}` where English has it:
`{count, plural, one {# made} other {# made}}`.

### Cones

No Kurmanji pottery source with cone terms was found. Keep **konî (pyrometric cone)** or **konîya Orton** (**show English**; **Native check**).

- Keep leading zeros intact: `konî 06`, `konî 6`, `konî 04`; `Orton konî 6`.
- **One number hotter / cooler**: `hejmarake germtir` / `hejmarekê sartir` (konî 05 ji konî 04 sartir e). Never say `bilindtir` (higher) or `nizmtir` (lower) for cone numbers.
- **SK cones**: `konî SK 6a`, `konîyên SK` (JIS R 8101); never convert SK to Orton or call Orton cones `Seger`. **Konîyên Seger** only where English names European Seger cones.

### The unity formula

**Formula Seger (UMF)** or **formula yekîtiyê (UMF)** — **No source; Native check**. Use **formula yekîtiyê (UMF)** (short: **formula yekîtiyê** / **Yekîtî:**) with **Seger** noted at first mention on a page. Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Kurmanji marks masculine/feminine gender only on singular nouns in the ezafe/oblique (`-ê` vs `-a`), not on plural nouns (`-ên`, `-an`) or verbs. Use plural **hûn** and plural nouns (`seramîkkar`, `kûzekar`, `bikarhêner`) so sentences remain neutral.

### The reader in the guides

Address the potter in short, direct sentences using imperative or polite **hûn** forms («Glazeyê du caran di bêjinga 80 mesh re derbas bike.»). Keep all `{#id}`, `{{…}}`, callout tags, and table structures intact.

### The app's feature names

Keep exact UI names from section 2.8 without quotes. The app's five guides are **rêber** (e.g., `rêbera [Pêjandina firineke bingehîn]`). A kiln's or controller's own manual is **pirtûka bikaranînê** (or **rêbaznameya bikaranînê**). Never use **rêber** for a kiln's manual.

### EU law

Türkiye (`TR`) follows EU food-contact ceramic rules via **Türk Gıda Kodeksi 2012/30** and workplace silica rules via **Tozla Mücadele Yönetmeliği** (see `lib/regions/` and [tr.md](tr.md)). Where English names EU directives (`Directive 84/500/EEC`, `Directive (EU) 2017/2398`, `CLP Regulation (EC) No 1272/2008`), describe them plainly in Kurmanji and keep the numbers exact: `Rêziknameya YE 84/500/EEC`, `Rêziknameya CLP (EC) No 1272/2008`.

### Pitfalls

- **Glaze vs enamel vs varnish**: no attested Kurmanji glaze word was found in `ku.wikipedia`; use the English loanword **glaze** (**show English**; **No source; Native check** vs Arabic-derived _mîna_ / _cîla_). Never **emay** (enamel on metal) or **vernîk** (varnish).
- **Frit vs flux**: **frît (frit)** (factory glass) vs **helîner (flux)** (melting oxide). Both **No source; Native check**.
- **Kiln vs oven**: **firin / firina seramîkê** (kiln, attested in Kurmanji craft overview) vs **firina nan / tendûr / firina metbexê** (kitchen/bread oven).
- **Bisque vs raw**: **pêjandina bîskwîtê (bisque)** (**show English**) vs **xav / nepêjandî** (raw, unfired).
- **Earthenware, stoneware, porcelain, china clay**: **firaxên herî (earthenware)** (**show English**), **stoneware** (**show English**), **porselen / fexfûr** (porcelain). "China clay" is **kaolîn (herîya spî)**, never the country Çîn.
- **Whiting vs lime**: **tebeşîr / karbonata kalsiyûmê (whiting)** (**show English**) vs **kils / ahek** (lime, CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **sîlîka (SiO₂)** (ku.wikipedia) vs **sîlîkon** (note: in Kurmanji overview, `sîlîkon` is used for both silicon/silicone rubber — keep **sîlîsyûm** for element Si and **sîlîkon** for rubber, and **sîlîka** for SiO₂!).
- **Respirator vs ventilator**: **maskeya nefesê (respirator)** vs **ventîlator** (hospital machine or fan).
- **Leach test**: **ceribandina derketina metalan (leach test)** — covers all metals released into food/acid, not only lead and cadmium.
- **Specific gravity (SG)**: **giraniya taybet (SG)** (**show English**, dimensionless ratio such as 1,45, never density in kg/m³ or g/L). `guides.density.sg` writes `giraniya taybet {value}`.

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Kurmanji Kurdish                          | Notes                                                         |
| -------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------- |
| glaze                                        | glaze (rûpûşa camî)                       | **show English**. No source. Native check.                    |
| glass former                                 | çêkerê camê (glass former)                | **show English**. No source. Native check.                    |
| flux                                         | helîner (flux)                            | **show English**. No source. Native check.                    |
| stabilizer                                   | sabîtker (stabilizer)                     | **show English**. No source. Native check.                    |
| oxide                                        | oksîd                                     | ku.wikipedia / craft overview («oksîdên hesin»).              |
| R₂O and RO                                   | R₂O û RO                                  | Symbols never translated.                                     |
| alkali, alkaline                             | alkalî; alkalîn                           | No source. Native check.                                      |
| unity molecular formula (UMF)                | formula yekîtiyê (UMF / formula Seger)    | **show English**. No source. Native check.                    |
| unity                                        | yekîtî                                    | No source. Native check.                                      |
| limit formula (target formula)               | formula sînor (formula armanc)            | **show English**. No source; not a legal limit. Native check. |
| silica to alumina ratio                      | rêjeya sîlîka û alûmînayê                 | **show English**. No source. Native check.                    |
| flux balance                                 | hevsengiya helîneran                      | No source. Native check.                                      |
| oxide analysis (analysis, chemical analysis) | analîza oksîdan (analîza kîmyewî)         | No source. Native check.                                      |
| formula (raw formula, fired)                 | formûl (formûla xav, formûla pêjandî)     | No source. Native check.                                      |
| loss on ignition (LOI)                       | windabûna di şewitandinê de (LOI)         | **show English**. No source. Native check.                    |
| mole                                         | mol                                       | Standard SI unit.                                             |
| molecular weight                             | giraniya molekulî                         | No source. Native check.                                      |
| equivalent weight, fired weight              | giraniya hevber; giraniya piştî pêjandinê | No source. Native check.                                      |
| melt (noun)                                  | heliyayî (helîn)                          | No source. Native check.                                      |
| thermal expansion (expansion)                | firehbûna termal (firehbûn)               | **show English**. No source. Native check.                    |
| stiff, fluid, runny (viscosity)              | hişk; herikbar; ron (vîskozîte)           | No source. Native check.                                      |
| raw, fired                                   | xav; pêjandî                              | No source. Native check.                                      |
| gloss, satin, matte                          | biriqok; satîn; mat                       | No source. Native check.                                      |
| opaque, transparent, translucent, clear      | neşefaf; şefaf; nîvşefaf; bêreng û şefaf  | No source. Native check.                                      |
| stable, durable                              | sabît; berxwedêr                          | ku.wikipedia («berxwedêr»).                                   |
| crystals, crystalline                        | krîstal; krîstalî                         | No source. Native check.                                      |
| boron blue                                   | “şînê boronê”                             | Keep quotes. No source. Native check.                         |
| celadon                                      | seladon (celadon)                         | No source. Native check.                                      |
| tenmoku (temmoku)                            | tenmoku                                   | Japanese loanword.                                            |

### 2.2 Materials and oxides

| English                                           | Kurmanji Kurdish                                    | Notes                                                   |
| ------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------- |
| silica (SiO₂)                                     | sîlîka (SiO₂)                                       | **show English**. ku.wikipedia («silîka»). Not sîlîkon. |
| alumina (Al₂O₃)                                   | alûmîna (Al₂O₃)                                     | No source. Native check.                                |
| boron (B₂O₃)                                      | boron (B₂O₃)                                        | No source. Native check.                                |
| potash (K₂O)                                      | potas (oksîda potasyûmê, K₂O)                       | **show English**. No source. Native check.              |
| soda (Na₂O)                                       | soda (oksîda sodyûmê, Na₂O)                         | **show English**. No source. Native check.              |
| lithium (Li₂O)                                    | lîtyûm (Li₂O)                                       | No source. Native check.                                |
| calcium, lime (CaO)                               | kalsiyûm; oksîda kalsiyûmê (CaO)                    | Avoid «kils» alone for CaO. Native check.               |
| magnesium, magnesia (MgO)                         | magnezyûm; magnezya (MgO)                           | No source. Native check.                                |
| barium (BaO), barium carbonate                    | baryûm (BaO); karbonata baryûmê                     | No source. Native check.                                |
| strontium (SrO)                                   | stronsiyûm (SrO)                                    | No source. Native check.                                |
| zinc (ZnO), zinc oxide                            | çînko (ZnO); oksîda çînkoyê                         | No source. Native check.                                |
| lead (PbO)                                        | risas (qurşûn, PbO)                                 | No source. Keep (PbO). Native check.                    |
| iron (red iron oxide, black iron oxide)           | hesin (oksîda hesinê sor, oksîda hesinê reş)        | Craft overview («oksîdên hesin»).                       |
| titanium, titania (TiO₂)                          | tîtanyûm; oksîda tîtanyûmê (TiO₂)                   | No source. Native check.                                |
| raw materials (materials)                         | madeyên xav (made)                                  | No source. Native check.                                |
| feldspar (spar)                                   | feldspar                                            | **show English**. No source. Native check.              |
| potash feldspar, soda feldspar                    | feldspara potasyûmê; feldspara sodyûmê              | No source. Native check.                                |
| nepheline syenite                                 | nefelîn siyenît                                     | **show English**. No source. Native check.              |
| Cornish stone (Cornwall stone, china stone)       | kevirê Cornwall (Cornish stone)                     | No source. Native check.                                |
| kaolin (UK: china clay)                           | kaolîn (herîya spî)                                 | **show English**. No source. Native check.              |
| calcined                                          | kalsînekirî (pêjandî)                               | No source. Native check.                                |
| ball clay                                         | ball clay (herîya plastîk)                          | **show English**. No source. Native check.              |
| bentonite                                         | bentonît                                            | No source. Native check.                                |
| slip clay                                         | herîya slipê (slip clay)                            | No source. Native check.                                |
| whiting                                           | tebeşîr (karbonata kalsiyûmê, whiting)              | **show English**. No source. Not kils. Native check.    |
| dolomite, talc                                    | dolomît; talk                                       | No source. Native check.                                |
| wollastonite                                      | wolastonît                                          | No source. Native check.                                |
| flint                                             | kevirê çaxmaq (flint)                               | **show English**. No source. Native check.              |
| quartz (free quartz, free silica)                 | kwartz (kwartza azad, sîlîkaya azad)                | No source. Native check.                                |
| frit                                              | frît (frit)                                         | **show English**. No source. Native check.              |
| raw borates (borax, colemanite, ulexite)          | boratên xav (boraks, kolemanît, ûleksît)            | No source. Native check.                                |
| soda ash, bone ash, wood ash                      | sodaya kalsînekirî; xweliya hestiyan; xweliya daran | No source. Native check.                                |
| colorant                                          | rengdêr (colorant)                                  | **show English**. No source. Native check.              |
| stain                                             | pîgment (stain)                                     | **show English**. No source. Native check.              |
| cobalt, copper, chrome, manganese, nickel         | kobalt; sifir (mis); krom; manganez; nîkel          | No source. Native check.                                |
| rutile                                            | rûtîl                                               | No source. Native check.                                |
| opacifier                                         | neşefafker (opacifier)                              | No source. Native check.                                |
| zircon                                            | zîrkon                                              | No source. Native check.                                |
| suspender                                         | madeya ragirtinê (suspender)                        | No source. Native check.                                |
| refractory                                        | berxwedêrê germê                                    | No source. Native check.                                |
| softening point, half-sphere point (fusion, flow) | xala nermbûnê; xala nîvkureyê (helîn, herikîn)      | No source. Native check.                                |
| substitute (stand-in, replacement)                | cîgir (alternatîf)                                  | No source.                                              |

### 2.3 Clay, ware and firing stages

| English                         | Kurmanji Kurdish                                  | Notes                                      |
| ------------------------------- | ------------------------------------------------- | ------------------------------------------ |
| clay body (body)                | laşê heriyê (clay body)                           | **show English**. No source. Native check. |
| ware (pot, piece)               | firaxên heriyê (kûze, parçe)                      | ku.wikipedia («kûze»).                     |
| functional ware                 | firaxên bikaranînê (firaxên xwarinê)              | No source. Native check.                   |
| hollowware, flatware            | firaxên kûr; firaxên pehn                         | No source. Native check.                   |
| earthenware                     | firaxên heriyê (earthenware)                      | **show English**. No source. Native check. |
| stoneware                       | stoneware (seramîka kevirîn)                      | **show English**. No source. Native check. |
| porcelain                       | porselen (fexfûr)                                 | ku.wikipedia («fexfûr», «Porselen»).       |
| vitreous, vitrification         | wek camê; camîbûn                                 | No source. Native check.                   |
| porous, porosity                | kunikdar; kunikdarî                               | No source. Native check.                   |
| mature, maturity                | gihîştî; gihîştin                                 | No source. Native check.                   |
| plastic, plasticity             | nerm û şiklgir; şiklgirî                          | Craft overview («nerm e û şikl digire»).   |
| greenware                       | firaxên xav (nepêjandî)                           | **show English**. No source. Native check. |
| leather-hard                    | nîvhişk (mîna çerm)                               | No source. Native check.                   |
| bone dry                        | bi temamî hişk                                    | No source. Native check.                   |
| bisque (UK: biscuit)            | bîskwît (pêjandina yekem, bisque)                 | **show English**. No source. Native check. |
| glaze firing (UK: glost firing) | pêjandina glazeyê (glaze firing)                  | **show English**. No source. Native check. |
| once-firing (single firing)     | pêjandina yekcarî                                 | **show English**. No source. Native check. |
| slip                            | heriya avî (slip)                                 | No source. Native check.                   |
| engobe                          | engob                                             | No source. Native check.                   |
| underglaze                      | rengê bin-glazeyê (underglaze)                    | No source. Native check.                   |
| foot                            | binê firaxê (ling)                                | No source. Native check.                   |
| low fire, mid fire, high fire   | pêjandina nizm; pêjandina navîn; pêjandina bilind | No source. Native check.                   |
| raku                            | rakû                                              | Japanese loanword.                         |

### 2.4 Kilns, cones and firing

| English                                                                     | Kurmanji Kurdish                                                                        | Notes                                               |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | firina elektrîkê; firina gazê; firina bi destan                                         | Craft overview («Firina seramîkê»). Not firina nan. |
| firing, fire (verb), load                                                   | pêjandin; pêjandin (fîêl); barkirin                                                     | Craft overview («pêjandin»).                        |
| kiln shelf (shelf)                                                          | refa firinê                                                                             | No source. Native check.                            |
| element                                                                     | têla germkirinê                                                                         | No source. Native check.                            |
| cone (pyrometric cone)                                                      | konîya pîrometrîk (konî)                                                                | **show English**. No source. Native check.          |
| cone number, cone chart                                                     | hejmara konîyê; tabloya konîyan                                                         | No source. Native check.                            |
| self-supporting, large and small (junior) cones, bars                       | konîyên xweragir; konîyên mezin û biçûk; şivik                                          | No source. Native check.                            |
| witness cone                                                                | konîya şahid (witness cone)                                                             | **show English**. No source. Native check.          |
| cone pack                                                                   | koma sê konîyan (cone pack)                                                             | **show English**. No source. Native check.          |
| guide cone, firing cone, guard cone                                         | konîya rêber; konîya pêjandinê; konîya parêzger                                         | No source. Native check.                            |
| heatwork                                                                    | karê germahiyê (heatwork)                                                               | **show English**. No source. Native check.          |
| heating rate (rate, climb), peak                                            | leza germkirinê; germahiya herî bilind                                                  | No source. Native check.                            |
| ramp                                                                        | gava germkirinê (ramp)                                                                  | **show English**. No source. Native check.          |
| hold (soak)                                                                 | rawestandin li ser germahiyê (hold)                                                     | **show English**. No source. Native check.          |
| schedule (firing schedule, program, preset, segment)                        | bernameya pêjandinê (bername, mîhengê amade, beş)                                       | No source. Native check.                            |
| controller                                                                  | kontrolker                                                                              | No source. Native check.                            |
| cone offset (offset)                                                        | guherandina konîyê (offset)                                                             | No source. Native check.                            |
| kiln sitter (Kiln-Sitter, sitter)                                           | guhêzerê mekanîkî Kiln-Sitter                                                           | **show English**. No source. Native check.          |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | şivika hestiyar; çeng; giranî; plakaya tetikê; piştgirên konîyê; lûle; pîvana pêjandinê | No source. Native check.                            |
| limit timer                                                                 | demjimêra sînor                                                                         | No source. Native check.                            |
| infinite switch (Off, Low, Medium, High)                                    | guhêzerê bêdawî (Off, Low, Medium, High)                                                | No source. Native check.                            |
| pyrometer, thermocouple                                                     | pîrometre; termokupl                                                                    | No source. Native check.                            |
| peephole (spy hole)                                                         | qula nihêrînê                                                                           | No source. Native check.                            |
| vent, downdraft vent, hood vent                                             | hewayên firinê; kişandina jêrîn; dûkêş                                                  | No source. Native check.                            |
| candling (preheat)                                                          | pêşgermkirina hêdî (preheat)                                                            | **show English**. No source. Native check.          |
| burnout                                                                     | şewitandina madeyên organîk                                                             | No source. Native check.                            |
| red heat, dull red                                                          | sorbûna germê; sorê tarî                                                                | No source. Native check.                            |
| quartz inversion                                                            | veguherîna kwartzê (quartz inversion)                                                   | **show English**. No source. Native check.          |
| oxidation                                                                   | oksîdasyon                                                                              | **show English**. No source. Native check.          |
| reduction                                                                   | kêmkirin (reduction)                                                                    | **show English**. No source. Native check.          |
| atmosphere                                                                  | atmosfera firinê                                                                        | No source. Native check.                            |
| drop-and-hold                                                               | daxistin û rawestandin (drop-and-hold)                                                  | **show English**. No source. Native check.          |
| slow cooling (slow cool)                                                    | sarkirina hêdî                                                                          | No source. Native check.                            |
| underfired, overfired                                                       | kêm-pêjandî; zêde-pêjandî                                                               | No source. Native check.                            |
| kiln wash                                                                   | rûpûşa parastinê ya refên firinê                                                        | No source. Native check.                            |
| stilt                                                                       | sêpêçka firinê (stilt)                                                                  | No source. Native check.                            |
| cookie                                                                      | binîka heriyê ya parastinê                                                              | No source. Not biskwît. Native check.               |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | konîyên Seger; konîyên Staffordshire; xelekên Bullers; şivikên Holdcroft                | Keep proper names. Native check.                    |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | derîçeya dûyê; hewaya seretayî; hewaya duyemîn; agirxane; agirên piçûk; hewa-fûrker     | Firing-log labels. No source. Native check.         |
| Ox Probe                                                                    | pîvana oksîjenê (Ox Probe)                                                              | Firing-log label. No source. Native check.          |
| Draw Tile                                                                   | plakaya ceribandinê ya kişandinê                                                        | Firing-log label. No source. Native check.          |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | delta; cudahiya germahiyê; konîyên jorîn; konîyên jêrîn                                 | Firing-log labels. No source. Native check.         |
| Salt, Soda, Sawdust                                                         | xwê; soda; hûrê daran                                                                   | Salt/soda/sawdust labels.                           |
| Ring {n}                                                                    | Xelek {n}                                                                               | Pyrometric ring reading, not jewellery (gustîlk).   |

### 2.5 Defects and glaze fit

| English                     | Kurmanji Kurdish                       | Notes                                      |
| --------------------------- | -------------------------------------- | ------------------------------------------ |
| glaze fit (fit)             | lihevkirina glaze û heriyê             | **show English**. No source. Native check. |
| defect                      | kêmasiya pêjandinê (kêmasî)            | No source. Native check.                   |
| crazing (craze)             | qelşên hûr (crazing)                   | **show English**. No source. Native check. |
| crackle                     | qelşên xemilî (crackle)                | No source. Native check.                   |
| shivering                   | qepaxbûn û perçebûn (shivering)        | **show English**. No source. Native check. |
| crawling (crawl)            | vekişîna glazeyê (crawling)            | **show English**. No source. Native check. |
| pinholing (pinholes)        | kunikên derziyê (pinholes)             | **show English**. No source. Native check. |
| blistering (blisters)       | bilbilok (peqik)                       | No source. Native check.                   |
| running (run, runny)        | herikîna jêr                           | No source. Native check.                   |
| devitrification             | neşefafbûna krîstalî (devitrification) | **show English**. No source. Native check. |
| dunting                     | şikestina germahiyê (dunting)          | **show English**. No source. Native check. |
| leaching (leach, leachable) | derketina metalan (leaching)           | **show English**. No source. Native check. |
| specks                      | deqên hûr                              | No source. Native check.                   |
| milky, clouding             | şîrî; mijbûn                           | No source. Native check.                   |
| dry, chalky                 | hişk; mîna tebeşîrê                    | No source. Native check.                   |
| breaks (over edges)         | guherîna rengî li ser keviyan          | No source. Native check.                   |
| flashing (flash)            | rengdayîna bi buxarê (flashing)        | No source. Native check.                   |
| thermal shock               | şoka termal                            | No source. Native check.                   |

### 2.6 Making and applying glaze

| English                                | Kurmanji Kurdish                                | Notes                                               |
| -------------------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| batch                                  | komeke amadekirî (batch)                        | No source. Native check.                            |
| batch recipe                           | reçeteya giraniyê                               | No source. Native check.                            |
| base (base glaze), on top              | glazeya bingehîn (bingeh); li ser bingehê       | No source. Native check.                            |
| percent, parts (parts by weight)       | ji sedî; beş (li gorî giraniyê)                 | No source. Native check.                            |
| scale (weighing)                       | mêzîn (terazû)                                  | Not pîvandina mezinahiyê (rescaling).               |
| tare                                   | sifirkirina firaqê (tare)                       | No source. Native check.                            |
| slurry                                 | şileyîya glazeyê (slurry)                       | **show English**. No source. Native check.          |
| slake                                  | di avê de nermkirin (bê tevdan)                 | No source. Native check.                            |
| sieve (UK also: lawn)                  | bêjing (moxil)                                  | No source. Native check.                            |
| mesh                                   | meş (mesh)                                      | Mesh numbers never translated.                      |
| specific gravity (SG)                  | giraniya taybet (SG)                            | **show English**. Dimensionless ratio, never kg/m³. |
| pint weight                            | giraniya pîntê (pînta împeratorî)               | Historical UK unit; 568 ml.                         |
| degrees Baumé (°Bé), hydrometer        | pileyên Baumé (°Bé); hîdrometre                 | No source. Native check.                            |
| density (glaze density)                | tîrbûna glazeyê                                 | No source. Native check.                            |
| thixotropy (thixotropic, gelled)       | tîksotropî (tîksotropîk, jelî)                  | **show English**. No source. Native check.          |
| flocculant (flocculate)                | flokûlant (madeya tîrkirinê)                    | **show English**. No source. Native check.          |
| deflocculant                           | deflokûlant (madeya ronkirinê)                  | **show English**. No source. Native check.          |
| Epsom salts                            | xwêya Epsom (sulfata magnezyûmê)                | No source. Native check.                            |
| CMC gum (gum, binder, brushing medium) | benîştê CMC (CMC, girêder)                      | Keep CMC. Native check.                             |
| suspension, settle, hard-panning       | ragirtina di avê de; rûniştin; hişkbûna li binî | No source. Native check.                            |
| dipping, pouring, brushing, spraying   | noqkirin; rijandin; bi firçeyê lêdan; reşandin  | No source. Native check.                            |
| coat (coating)                         | qat (rûpûş)                                     | No source. Native check.                            |
| wax resist                             | parastina bi şemayê (wax resist)                | **show English**. No source. Native check.          |
| test tile                              | plakaya ceribandinê (test tile)                 | **show English**. No source. Native check.          |
| line blend                             | rêza ceribandina xêzî                           | **show English**. No source. Native check.          |
| triaxial blend                         | tevliheviya sêgoşeyî (triaxial blend)           | No source. Native check.                            |
| lot number                             | hejmara komê (Lot)                              | No source. Native check.                            |
| technical data sheet (TDS)             | pelê agahiyên teknîkî (TDS)                     | Distinct from pelê ewlehiyê (SDS).                  |

### 2.7 Health and safety

| English                                                | Kurmanji Kurdish                                          | Notes                                                 |
| ------------------------------------------------------ | --------------------------------------------------------- | ----------------------------------------------------- |
| dust                                                   | toz                                                       | Standard Kurmanji word.                               |
| respirable crystalline silica (RCS)                    | sîlîkaya krîstalî ya bêhnkêş (RCS)                        | **show English**. No source. Native check.            |
| crystalline silica, amorphous silica, cristobalite     | sîlîkaya krîstalî; sîlîkaya amorf; krîstobalît            | No source. Native check.                              |
| silicosis, COPD                                        | sîlîkozîs; COPD                                           | Keep COPD. No source. Native check.                   |
| exposure limit, action level                           | sînorê rûbirûbûnê; asta kiryarê                           | No source. Native check.                              |
| respirator                                             | maskeya nefesê (respirator)                               | Not amûra bêhnstandinê ya nexweşxaneyê. Native check. |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                             | Never translated.                                     |
| half mask, powered respirator (PAPR)                   | nîvmaske; maskeya bi motor (PAPR)                         | No source. Native check.                              |
| fit test                                               | ceribandina guncawbûna maskeyê                            | No source. Native check.                              |
| HEPA vacuum (dust Class M)                             | gêzika elektrîkê ya HEPA (pola tozê Class M)              | Keep HEPA and Class M.                                |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | paqijkirina şil; maltina hişk                             | No source. Native check.                              |
| local exhaust ventilation (LEV)                        | hewakêşana herêmî (LEV)                                   | **show English**. No source. Native check.            |
| make-up air                                            | hewaya teze ya şûngir                                     | No source. Native check.                              |
| spray booth (water-backed booth), overspray            | kabîna reşandinê; reşandina zêde                          | No source. Native check.                              |
| fumes (kiln fumes)                                     | dû û buxarên firinê                                       | No source. Native check.                              |
| carbon monoxide (CO), CO alarm                         | karbon monoksît (CO); alarma CO                           | Standard chemistry.                                   |
| metal fume fever, manganism                            | tayê buxara metalan; manganîzm                            | No source. Native check.                              |
| safety data sheet (SDS; older: MSDS)                   | pelê agahiyên ewlehiyê (SDS)                              | No source. Native check.                              |
| GHS, pictogram, signal word, hazard statement          | GHS; nîşana xeterê; peyva hişyariyê; daxuyaniya xeterê    | No source. Native check.                              |
| Not classified                                         | Nehatiye dabeşkirin                                       | No source. Native check.                              |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC Koma 1, 2A, 2B, 3 (kanserojen)                       | Keep IARC and group numbers.                          |
| toxic, harmful                                         | jehrî; zirardar                                           | Keep hazard levels distinct.                          |
| soluble, insoluble, slightly soluble                   | dihele; nahele; hinekî dihele                             | No source. Native check.                              |
| swallow (ingestion), breathe in (inhalation)           | daqurtandin; bêhnkişandin                                 | No source. Native check.                              |
| acute, chronic                                         | tûj (akût); kronîk                                        | No source. Native check.                              |
| poison centre (poison line, poison control)            | navenda jehrê (xeta şêwirmendiya jehrê)                   | `TR` UZEM 114 in `lib/regions/safety.js`.             |
| blood lead test, blood lead reference value            | ceribandina risasê di xwînê de; nirxa referansê ya risasê | No source. Native check.                              |
| lead-free (leadless)                                   | bê-risas (bê qûrşûn)                                      | No source. Native check.                              |
| food safe (food-safe)                                  | ji bo têkiliya bi xwarinê re ewle ye (food-safe)          | **show English**. No source. Native check.            |
| leach test (laboratory leach test, metal release test) | ceribandina laboratuwarê ya derketina metalan             | Covers all metals released, not only Pb/Cd.           |
| liner glaze                                            | glazeya hundirîn a parêzger                               | **show English**. No source. Native check.            |
| contact dermatitis, barrier cream                      | iltîhaba çerm ji têkiliyê; krema parêzger                 | No source. Native check.                              |
| infrared (IR), IR-rated welding glasses, shade 3       | tîrêjên înfrasor (IR); berçavkên parêzger ên IR, pîvan 3  | No source. Native check.                              |
| combustible, clearance, dedicated circuit              | şewatbar; dûrahiya ewle; xeta elektrîkê ya taybet         | No source. Native check.                              |

### 2.8 The app's own words

| English                                                                                | Kurmanji Kurdish                                                                               | Notes                                         |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------- |
| recipe (Recipes)                                                                       | reçete (Reçete)                                                                                | Native check.                                 |
| studio notebook (notebook)                                                             | lênûska atolyeyê (lênûsk)                                                                      | No source. Native check.                      |
| material (Materials)                                                                   | made (Madeyên xav)                                                                             |                                               |
| My materials                                                                           | Madeyên min                                                                                    |                                               |
| Standard (standard materials)                                                          | Standard (madeyên standard)                                                                    |                                               |
| library                                                                                | arşîva madeyan                                                                                 | Built-in list, not pirtûkxane (book library). |
| additive (Additives)                                                                   | lêzêde (Lêzêde)                                                                                |                                               |
| amount (Amount)                                                                        | mîqdar (Mîqdar)                                                                                |                                               |
| Share                                                                                  | Par                                                                                            | % of batch, not sharing with others.          |
| To percent, To parts, Scale to a batch, Scale                                          | Bibe ji sedî; Bibe beş; Li gorî komê mezin/biçûk bike; Pîvan biguherîne                        |                                               |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Mezinahiya komê; lîsteya giraniyê; Giraniyê têxe; Bipîve; Hat pîvandin; Koma berdewam; Tevî    | Native check.                                 |
| Unity formula (Unity)                                                                  | Formula yekîtiyê (Yekîtî)                                                                      |                                               |
| Wildcards                                                                              | Oksîdên din                                                                                    | Colorants/opacifiers column.                  |
| Compare                                                                                | Bide ber hev                                                                                   |                                               |
| Save, Save and add next recipe, Save as a copy, Print                                  | Tomar bike; Tomar bike û reçeteya din lê zêde bike; Wek kopî tomar bike; Çap bike              | Kurmanji UI («Tomar bike»).                   |
| swap (Try modern materials and compare, Undo the swap)                                 | guhertin (Madeyên nûjen biceribîne û bide ber hev; Guhertinê betal bike)                       |                                               |
| like for like, gram for gram, one for one, pound for pound                             | yek bi yek; gram bi gram; pound bi pound                                                       |                                               |
| Suggest amounts and compare                                                            | Mîqdaran pêşniyar bike û bide ber hev                                                          |                                               |
| Replace lead (Replace lead and compare)                                                | Risasê biguherîne (Risasê biguherîne û bide ber hev)                                           |                                               |
| Match with what I have (Match and compare)                                             | Li gorî ya li cem min biguncîne (Biguncîne û bide ber hev)                                     |                                               |
| materials on hand (the shelf)                                                          | madeyên li ber dest (refik)                                                                    | Figurative shelf, not kiln shelf.             |
| Materials to try, Must use                                                             | Madeyên ji bo ceribandinê; Divê bikar bîne                                                     |                                               |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Derxe; Zêdetir destûr bide; Lê zêde bike; Li şûna wê bikar bîne; Dîsa hesab bike; Li çi binêre |                                               |
| Discontinued, Hard to get, Historical                                                  | Hilberîn rawestiyaye; Zêde nayê dîtin; Dîrokî                                                  |                                               |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Li şûna wê bikar bîne; Wekhev; Cîgir e ji bo; Her wiha tê gotin; Hilberîner; Xeter             |                                               |
| Kind (All kinds)                                                                       | Cure (Hemû cure)                                                                               |                                               |
| Sold in, Where you work                                                                | Tê firotin li; Li ku dixebitin                                                                 |                                               |
| Firing logs (firing record)                                                            | Tomarên pêjandinê (tomara pêjandinê)                                                           |                                               |
| field, row                                                                             | qad; rêz                                                                                       |                                               |
| trial (Your trial, Try it now, Discard trial)                                          | ceribandin (Ceribandina we; Niha biceribîne; Ceribandinê jê bibe)                              |                                               |
| Typing amounts                                                                         | Nivîsandina mîqdaran                                                                           |                                               |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Pêjandin (Bi konîyên Orton; Bi germahiyê, wek bernameya kontrolkerê firinê)                    |                                               |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Tîrbûna glazeyê (Giraniya taybet; Pileyên Baumé; Giraniya pîntê)                               |                                               |
| Light or dark, Colors                                                                  | Ronahî an tarî; Reng                                                                           |                                               |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Yekîneyên giraniya komê (Gram; Pound û ons); Gram di lîsteyên çapkirî de                       |                                               |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Risas (Girtî; Vekirî; Risasê veke; Girtî bihêle)                                               |                                               |
| English terms (Show the English after key terms)                                       | Termên inglîzî (Piştî termên sereke inglîzî nîşan bide)                                        |                                               |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Hişyariya wergerê (Derbarê vê wergerê de; Rastkirinekê pêşniyar bike; Bi inglîzî bixwîne)      |                                               |
| Trash                                                                                  | Çop                                                                                            |                                               |
| Remove (Yes, remove), Delete my account                                                | Jê bibe (Erê, jê bibe); Hesabê min jê bibe                                                     |                                               |

### 2.9 Signing in

| English           | Kurmanji Kurdish      | Notes                    |
| ----------------- | --------------------- | ------------------------ |
| two-step sign-in  | têketina du-gavî      | No source. Native check. |
| authenticator app | sepana piştrastkirinê | No source. Native check. |
| setup key         | mifteya sazkirinê     | No source. Native check. |
| QR code           | koda QR               | Standard UI.             |
| passkey           | mifteya derbasbûnê    | No source. Native check. |
| recovery code     | koda vegerandinê      | No source. Native check. |
| security key      | mifteya ewlehiyê      | No source. Native check. |
| sign in           | têkeve                | Kurmanji UI («Têkeve»).  |
| sign out          | derkeve               | Kurmanji UI.             |
| account           | hesab                 | Standard Kurmanji.       |
| password          | şîfre                 | Standard Kurmanji.       |
| trusted device    | cîhaza pêbawer        | No source. Native check. |

### 2.10 Newly chosen UI and technical terms (Round 15b)

Added during Round 15b first-pass translation (all **No source; Native check**):

| English                         | Kurmanji Kurdish                        | Notes                                          |
| ------------------------------- | --------------------------------------- | ---------------------------------------------- |
| Stull chart                     | Nexşeya Stull                           | Plot of SiO₂ vs Al₂O₃.                         |
| Solve for a target              | Li gorî armancê çareser bike            | Recipe solver page.                            |
| Paste in recipes                | Reçeteyan pêve bike                     | Bulk recipe import page.                       |
| Blends for test tiles           | Tevliheviyên ji bo plakayên ceribandinê | Line: `Xêzî`, Biaxial: `Du-eksenî`.            |
| Limits / Limit set              | Sînor / Koma sînoran                    | Glaze limit checks.                            |
| Access token / Connected app    | Nîşana gihîştinê / Sepana girêdayî      | Account API / OAuth UI; Revoke: `Betal bike`.  |
| Tin oxide (SnO₂)                | oksîda qelayê                           | Standard Kurmanji `qelay` for tin.             |
| Alkaline earths                 | erdên alkalî                            | RO flux group.                                 |
| Cristobalite inversion          | veguherîna krîstobalîtê                 | Silica phase change.                           |
| Danger (GHS signal word)        | Metirsî                                 | Distinct from `Xeter` (Hazards) and `Hişyarî`. |
| Oxidiser / Caustic / Sensitiser | oksîdker / xurîner / hesasker           | Safety hazard terms in `records/ku.json`.      |
| Engineering controls            | kontrolên endezyariyê                   | Workplace dust/fume controls.                  |
| Molar mass / Atomic weight      | giraniya molî / giraniya atomî          | Chemistry calculation terms.                   |
| Shrinkage / Water absorption    | biçûkbûn / mijandina avê                | Fired clay body tests.                         |
| Dry-footing                     | binî-ziwa                               | Uncoated pot foot on kiln shelf.               |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **înç** and **pê**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside formula yekîtiyê; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                          | Kurmanji Kurdish                                          | Note                                                                                               |
| ------------------------------------------------ | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| water of plasticity                              | ava şiklgiriyê                                            | As `clay.materialSheet.waterOfPlasticity`. No source. Native check.                                |
| particle size                                    | mezinahiya perçeyan                                       | As the materials' notes. No source. Native check.                                                  |
| dry strength                                     | hêza piştî hişkbûnê                                       | `hişk` as the clay file's "dry"; the records follow it. Native check.                              |
| density of the solids                            | tîrbûna madeyên hişk                                      | g/cm³, not SG. No source. Native check.                                                            |
| terra cotta (red earthenware), white earthenware | terakota (firaxên heriyê yên sor); firaxên heriyê yên spî | Body classes, as the clay guide's table. Native check.                                             |
| flameware                                        | firaxên li ser agir                                       | Body class for direct flame, as the kyanite note in `records/ku.json`. Native check.               |
| sculpture                                        | peykersazî                                                | Body class "Sculpture or raku" and forming method; the kyanite note writes `peyker`. Native check. |
| paper clay                                       | heriya kaxezî                                             | No source. Native check.                                                                           |
| throwing, handbuilding                           | çêkirina li ser çerxê; çêkirina bi destan                 | Forming methods; "throwing" as the clay guide. Native check.                                       |
| slip casting, casting slip                       | rijandina heriya avî di qalibê de; heriya avî ya qalibê   | Casting slip as the clay file. Native check.                                                       |
| pressing, extruding                              | pêlêkirina di qalibê de; derxistina bi ekstruderê         | Forming methods. No source. Native check.                                                          |
| jiggering, jollying                              | çêkirina bi jigger an jolly                               | English tool names kept. No source. Native check.                                                  |
| terra sigillata                                  | terra sigillata                                           | Latin name kept.                                                                                   |
| fire clay                                        | heriya berxwedêrê germê (fire clay)                       | Material class, from "refractory" (2.2); the records follow it. Native check.                      |
| plasticizer                                      | plastîkker                                                | As the chemistry warnings and materials' notes. Native check.                                      |
| grog, molochite                                  | şamot; molokît                                            | Grog as `clay.fields.grog`. Native check.                                                          |
| kyanite, pyrophyllite                            | kiyanît; pîrofîlît                                        | As the materials' notes.                                                                           |
| pressure cooker, autoclave                       | beroşa zextê; otoklav                                     | Glaze-fit tests. No source. Native check.                                                          |
| glaze-body bend test (GBBT)                      | ceribandina xwarbûna glaze û laş (GBBT)                   | GBBT, IWCT and BWIW keep their names. Native check.                                                |
| fit result: passed, crazed, shivered             | derbasbûyî; bi qelşên hûr; qepaxbûyî                      | Crazed as crazing (2.5) and the Stull chart, not bare `qelşdayî` (cracked). Native check.          |
