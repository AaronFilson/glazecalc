# Azərbaycan dili: üslub qaydaları və terminlər lüğəti (az)

For translating Glazecalc into Azerbaijani (`az`), in standard written literary Azerbaijani (**Azərbaycan dili**, Latin script, left to right, Unicode NFC) for potters in Azerbaijan (home region `AZ`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Azerbaijani message and guide follows this page: one Azerbaijani term for one concept.

**Sourcing tier (`Well sourced`):** As recorded in [round-17-prep.md](../round-17-prep.md), Azerbaijani has established academic and craft ceramics terminology (**şir**, **gil**, **kaolin** / **ağ gil**, **çöl şpatı**, **kvars**, **silisium dioksid**, **əridici**, **kürə**, **bişirmə**, **Zeger formulu**, **çini**, **saxsı**), alongside modern silicate, GHS, and respirator terminology. Glazecalc uses standard notice (`plainNotice: false`), comparable to `tr` and `uz`.

Main references used:

- **Azerbaijan region data ([round-17-regions.md](../round-17-regions.md), Section 6 `AZ`):** Emergency numbers `112` (unified emergency hotline, FHN) and `103` (ambulance, TƏBİB / Səhiyyə Nazirliyi), plus `101` (fire), `102` (police), `104` (gas); no standalone national public poison hotline (`poison: []`); workplace safety agency **Dövlət Əmək Müfəttişliyi Xidməti** (`DƏMX`); Ministry of Health **Azərbaycan Respublikası Səhiyyə Nazirliyi** (`https://sehiyye.gov.az/`).
- **Turkish false-friend avoidance ([tr.md](tr.md) & [round-17-prep.md](../round-17-prep.md)):** Strictly distinguish Azerbaijani ceramics terms from Turkish false friends (`şir` vs TR `sır`; `kürə` / `keramika sobası` vs TR `fırın`; `gil` vs TR `çamur`; `bişirmə` vs TR `pişirim`; `çini` porcelain vs TR `çini` decorative tile; `saxsı` earthenware vs TR `saksı` flowerpot; `nümunə` vs TR `örnek`; `xammal` vs TR `hammadde`; `əridici` vs TR `ergitici`; `5%` suffix vs TR `%5` prefix).
- **CLDR:** Verified on Node `v24.22.0` (ICU / CLDR 48) on 2026-11-29: `Intl.PluralRules('az')` gives `['one', 'other']` (`1` → `one`; `0`, `2+`, decimals `1.5` → `other`), `latn` digits (`0–9`), decimal comma (`1.234.567,89`), percent suffix (`5%`).

## 1. Style sheet

### Alphabet, Unicode NFC, and casing (CRITICAL)

Write strictly in **standard Latin Azerbaijani** (Unicode **NFC**):

- Use the exact Azerbaijani Latin characters: **`ə` / `Ə`**, **`ğ` / `Ğ`**, **`ı` / `I`**, **`i` / `İ`**, **`ö` / `Ö`**, **`ş` / `Ş`**, **`ü` / `Ü`**, **`ç` / `Ç`**. Never substitute Cyrillic letters or Turkish dotted/dotless casing errors.
- **Dotted `İ` and dotless `I`:** Capital of `i` is **`İ`** (`İstifadə`, `İngilis`, `İstilik`); capital of `ı` is **`I`** (`Ilıq`). Never write `ISTIFADƏ` or `İN` wrongly.
- **Apostrophes:** Use typographic `’` (`U+2019`) if needed in foreign names/possessives, and reserve straight ASCII `'` ONLY for ICU MessageFormat escaping (`''` or `'{'`) or verbatim English/trade strings (`Kiln-Sitter`, `Bracker's`, `o'clock`).

### Register

Polite formal **`siz`** (lowercase _siz_, _sizin_, _sizə_ in running text). Never _sən_.

- **Instructions in guides and UI prompts:** polite second-person plural imperative (`-ın` / `-in` / `-un` / `-ün` / `-yın` / `-yin` / `-yun` / `-yün`: «Şiri 80 meshlik ələkdən iki dəfə keçirin.», «Respirator taxın.», «Qapaqları bağlı saxlayın.»).
- **Buttons and menu commands:** concise imperative or verbal noun matching Azerbaijani UI conventions («Yadda saxla», «Surət kimi saxla», «Müqayisə et», «Çap et», «Sil», «Daxil ol», «Çıxış», «Ləğv et», «Təsdiqlə»). Headings, tabs, and menu names are nouns or noun phrases («Reseptlər», «Xammallar», «Parametrlər», «Bişirmə jurnalları», «Qeydlər», «Zibil qutusu»).
- **Errors and notices:** factual and polite, never blaming the user («Resept tapılmadı.», «Dəyişiklikləri yadda saxlamaq mümkün olmadı. Zəhmət olmasa, yenidən cəhd edin.»). Confirmations: «Yadda saxlanıldı: …».
- **Must, should, may (safety strength):**
  - "must" → **mütləq …-malıdır/-məlidir** / **vacibdir** / **şərtdir** («Qab laboratoriya sınağından keçirilməlidir»); "must not" → **qətiyyən … olmaz** / **qadağandır**.
  - "should" → **tövsiyə olunur** / **məsləhətdir** / **lazımdır**.
  - "may" (possibility/hazard) → **ola bilər** / **-a/-ə bilər** («Tərkibində bir qədər narın kvars ola bilər»). Never weaken "must" into "tövsiyə olunur" or strengthen "should" into "vacibdir". "must be tested" means the test must be performed («sınaqdan keçirilməlidir»), not passed.

### Capitalisation

Sentence case everywhere (only the first word of a sentence, heading, button, or list item and proper names are capitalised; no English Title Case): "Fired Weight" → «Bişdikdən sonrakı çəki». Languages, days, and months are lowercase («azərbaycan dili», «oktyabr»). Trade names keep their original form (Orton, Seger, Ferro 3134, Kiln-Sitter, Glazecalc).

### Punctuation

- **Quotation marks:** `«…»` in prose/guides or `"…"` for short literal UI strings/code tokens (consistently without stray spaces inside).
- **Spaces:** no space before `:`, `;`, `!`, `?`, `,`, `.`.
- **Dashes and ranges:** en dash `–` without spaces between numbers («1222–1240 °C», «06–04 nömrəli konuslar», «1–3%»); em dash `—` with spaces on both sides in sentences.
- **Placeholders and trade names:** NEVER attach Azerbaijani case suffixes (`-ı`, `-ın`, `-a`, `-da`, `-dan`, `-lı`) directly onto `{name}`, `{region}`, `{count}`, or trade names (`{name}ni`, `{region}da` are forbidden). Place an inflected generic noun after the placeholder: `{name} resepti`, `{material} xammalının`, `{region} bölgəsində`, `Ferro 3134 frittası`. Never call `{region}` a country («ölkə»): always say **bölgə** or **region**.

### Numbers, percentages, and units

- **Digits:** ASCII `0–9` only.
- **Decimal separator:** comma `,` («1,5», «0,01 g», `"SG 1,45"`). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator:** four-digit numbers ungrouped («1222 °C», «1000 g»); five digits and more grouped with a **period `.`** («12.500 g», «1.234.567,89», matching CLDR).
- **Percent sign:** ALWAYS **after the number** with no space: **`5%`**, **`0,5%`**, **`10–60%`** (never Turkish `%5`!).
- **Units:** Keep ALL international Latin unit symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `mm`, `cm`, `µm`, `°C`, `°F`, `°Bé`, `mg/m³`, `%`, `ppm`, `kWh`, `lb`, `oz`, `fl oz`). Never replace `g` with `q`, `kg` with `kq`, or `cm` with `sm`.
- **Inches and feet:** **düym** and **fut**, with metric figures in brackets as in English («2 düym (51 mm)», «3 fut (0,9 m)»).
- **Dates:** «14 oktyabr 2026», «oktyabr 2026» (Gregorian calendar, lowercase month names: yanvar, fevral, mart, aprel, may, iyun, iyul, avqust, sentyabr, oktyabr, noyabr, dekabr).
- **Time:** 24-hour clock («20:00»). "8pm" → «20:00»; "8am to 8pm" → «08:00–20:00».

### Plural forms

CLDR (`Intl.PluralRules('az')`) gives Azerbaijani two categories:

| Category | Numbers            | Example (resept) | Example (sınaq) |
| -------- | ------------------ | ---------------- | --------------- |
| `one`    | `1`                | `1 resept`       | `1 sınaq`       |
| `other`  | `0`, `2+`, `1,5` … | `# resept`       | `# sınaq`       |

Write both `one` and `other` in every plural ICU message, keeping `=0 {…}` where English has it. In Azerbaijani, nouns after numerals stay singular (`1 resept`, `5 resept`).

### Cones

Use **pirometrik konus** (short **konus**; Orton: **Orton konusu**).

- Keep leading zeros intact: «06 nömrəli konus», «6 nömrəli konus», «04 nömrəli konus» (or short «konus 06», «konus 6»). Inflect **konus**, never the number («6 nömrəli konusa qədər»).
- **One number hotter / cooler:** «bir nömrə daha isti» / «bir nömrə daha soyuq» (never «yüksək/aşağı»).
- **SK cones:** «SK 6a konusu», «SK konusları (JIS R 8101)»; never convert SK to Orton or call Orton cones Seger cones.

### The unity formula

**Vahid Molekulyar Formul (UMF)** / **Zeger formulu** (**Zeger formulu (Vahid Molekulyar Formul, UMF)** at first mention on a page, then **Zeger formulu** or **Vahid formul** for short UI labels such as «Vahid formul:»). Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### EU law

Keep directive and regulation numbers exact: **84/500/EEC saylı Şura Direktivi**, **2005/31/EC saylı Komissiya Direktivi**, **(EU) 2017/2398 saylı Direktivi**, **(EC) № 1272/2008 (CLP) Reqlamenti**, **(EU) 2016/425 saylı Reqlament**.

### Pitfalls (Turkish false friends and key distinctions)

- **Şir vs sır:** glaze is **şir** (verb: **şirləmək**); NEVER Turkish _sır_ (which means "secret" in Azerbaijani). **Emal** is enamel on metal; **lak** is varnish. Use **keramika şiri** where context might be ambiguous.
- **Kürə vs soba:** kiln is **kürə** (on first mention **kürə (keramika sobası)**); kitchen oven is **mətbəx sobası**. **Bişirmə** is firing (verb: **bişirmək**); NEVER Turkish _pişirim_. Fire as a hazard is **yanğın**.
- **Gil vs çamur:** clay is **gil**; NEVER Turkish _çamur_.
- **Çini vs saxsı:** **çini** is porcelain (high-fire white translucent ware); **saxsı** is earthenware (low-fire porous pottery). NEVER use Turkish senses (`çini` tile, `saksı` flowerpot).
- **Xammal:** raw materials are **xammal** (pl. **xammallar**); NEVER Turkish _hammadde_.
- **Əridici vs fritta:** **əridici** is flux (NEVER Turkish _ergitici_); **fritta** is frit (factory-melted quenched glass). Never confuse the two.
- **Nümunə:** sample/example is **nümunə**; NEVER Turkish _örnek_.
- **Respirator vs süni tənəffüs aparatı:** **respirator** is a particle-filtering mask; never confuse with a hospital ventilator.
- **Xüsusi çəki (SG):** **xüsusi çəki (SG)** (dimensionless ratio such as `1,45`). `settings.density.sg.example` writes `"SG 1,45"`.
- **Guide titles (identical everywhere):**
  - Glazing from first principles → **Şirləmənin əsas prinsipləri**
  - How to make a glaze → **Şir necə hazırlanır**
  - Safe mixing and ventilation → **Təhlükəsiz qarışdırma və ventilyasiya**
  - Don't poison your family → **Ailənizi zəhərləməyin**
  - Firing a basic kiln → **Sadə kürədə bişirmə**
  - Teaching glaze calculation → **Şir hesablamasının tədrisi**

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Azerbaijani                                                | Notes                                                                        |
| -------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| glaze                                        | şir; şirləmək; şirli; şirləmə                              | **show English**. Never _sır_, _emal_, _lak_.                                |
| glass former                                 | şüşəəmələgətirən (pl. şüşəəmələgətirənlər)                 | **show English**. UI "Glass Formers - RO₂" → «Şüşəəmələgətirənlər - RO₂».    |
| flux                                         | əridici (pl. əridicilər)                                   | **show English**. Never _ergitici_. Category «Əridicilər».                   |
| stabilizer                                   | stabilizator (pl. stabilizatorlar)                         | **show English**. UI "Stabilizers - R₂O₃" → «Stabilizatorlar - R₂O₃».        |
| oxide                                        | oksid                                                      | Formal «Kalsium oksid», potters' «kalsium».                                  |
| R₂O and RO                                   | R₂O və RO; qələvilər (R₂O), qələvi-torpaqlar (RO)          | UI "Fluxes - R₂O and RO" → «Əridicilər - R₂O və RO».                         |
| alkali, alkaline                             | qələvi; qələvili, qələvi ilə zəngin                        | Not pH sense («əsas»).                                                       |
| unity molecular formula (UMF)                | Zeger formulu (Vahid Molekulyar Formul, UMF)               | **show English**. Short UI: «Vahid formul».                                  |
| unity                                        | vahid formul; əridicilərin cəmi 1                          | Library toggle: «Molekulyar (vahid)».                                        |
| limit formula (target formula)               | hədd formulu (hədəf formulu)                               | **show English**. Distinct from legal limit («hədd dəyəri»).                 |
| silica to alumina ratio                      | silisium dioksid / alüminium oksid nisbəti                 | **show English**. UI: «Silisium dioksid / alüminium oksid nisbəti: {ratio}». |
| flux balance                                 | əridici balansı                                            | UI: «Əridici balansı».                                                       |
| oxide analysis (analysis, chemical analysis) | oksid analizi (kimyəvi analiz)                             | UI: «Analiz», «Bişmiş oksid analizi, çəki üzrə».                             |
| formula (raw formula, fired)                 | formul; xam formul; bişmiş formul                          | «Xam formul:», «Satıldığı kimi formul:».                                     |
| loss on ignition (LOI)                       | közərtmə itkisi (LOI)                                      | **show English**. UI short «LOI».                                            |
| mole                                         | mol                                                        |                                                                              |
| molecular weight                             | molekulyar çəki                                            |                                                                              |
| equivalent weight, fired weight              | ekvivalent çəki; bişmiş çəki                               | UI columns «Ekvivalent çəki», «Bişmiş çəki».                                 |
| melt (noun)                                  | ərinti (maye şir)                                          | Verb: «əriyir».                                                              |
| thermal expansion (expansion)                | istilik genişlənməsi; istilik genişlənməsi əmsalı          | **show English**. UI «Genişlənmə, ×10⁻⁶/°C».                                 |
| stiff, fluid, runny (viscosity)              | qatı (özlü); axıcı; duru (özlülük)                         |                                                                              |
| raw, fired                                   | xam (bişirilməmiş); bişmiş                                 |                                                                              |
| gloss, satin, matte                          | parlaq; satin; mat                                         |                                                                              |
| opaque, transparent, translucent, clear      | tutqun (qeyri-şəffaf); şəffaf; yarımşəffaf; rəngsiz şəffaf |                                                                              |
| stable, durable                              | sabit (dayanıqlı); davamlı                                 |                                                                              |
| crystals, crystalline                        | kristallar; kristallik                                     |                                                                              |
| boron blue                                   | «bor mavisi»                                               | Keep quotes.                                                                 |
| celadon                                      | seladon                                                    | Palette: «Seladon yaşılı».                                                   |
| tenmoku (temmoku)                            | tenmoku (temmoku)                                          | Palette: «Tenmoku pası».                                                     |

### 2.2 Materials and oxides

| English                                           | Azerbaijani                                                    | Notes                                                            |
| ------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------- |
| silica (SiO₂)                                     | silisium dioksid (SiO₂)                                        | **show English**. Material: kvars. Not silisium (Si) or silikon. |
| alumina (Al₂O₃)                                   | alüminium oksid (Al₂O₃)                                        | Category «Alüminium oksid».                                      |
| boron (B₂O₃)                                      | bor (bor oksidi, B₂O₃)                                         | Category «Bor mənbələri».                                        |
| potash (K₂O)                                      | kalium oksid (K₂O)                                             | **show English**. Material potash: kalium karbonat.              |
| soda (Na₂O)                                       | natrium oksid (Na₂O)                                           | **show English**. Material soda ash: kalsinasiya olunmuş soda.   |
| lithium (Li₂O)                                    | litium oksid (litium, Li₂O)                                    |                                                                  |
| calcium, lime (CaO)                               | kalsium; əhəng (CaO)                                           |                                                                  |
| magnesium, magnesia (MgO)                         | maqnezium; maqnezium oksid (MgO)                               |                                                                  |
| barium (BaO), barium carbonate                    | barium (BaO); barium karbonat                                  |                                                                  |
| strontium (SrO)                                   | stronsium (SrO); stronsium karbonat                            |                                                                  |
| zinc (ZnO), zinc oxide                            | sink (ZnO); sink oksid                                         |                                                                  |
| lead (PbO)                                        | qurğuşun (PbO); qurğuşun oksid                                 |                                                                  |
| iron (red iron oxide, black iron oxide)           | dəmir; qırmızı dəmir oksidi (Fe₂O₃), qara dəmir oksidi (Fe₃O₄) |                                                                  |
| titanium, titania (TiO₂)                          | titan; titan dioksid (TiO₂)                                    |                                                                  |
| raw materials (materials)                         | xammallar (xammal)                                             | Never _hammadde_.                                                |
| feldspar (spar)                                   | çöl şpatı                                                      | **show English**. Category «Çöl şpatları və daşlar».             |
| potash feldspar, soda feldspar                    | kaliumlu çöl şpatı; natriumlu çöl şpatı                        |                                                                  |
| nepheline syenite                                 | nefelin siyenit                                                | **show English**.                                                |
| Cornish stone (Cornwall stone, china stone)       | Kornuoll daşı                                                  |                                                                  |
| kaolin (UK: china clay)                           | kaolin (ağ gil)                                                | **show English**.                                                |
| calcined                                          | kalsinasiya olunmuş (közərdilmiş)                              |                                                                  |
| ball clay                                         | plastik gil (ball clay)                                        | **show English**.                                                |
| bentonite                                         | bentonit                                                       |                                                                  |
| slip clay                                         | şliker gili (özü şir kimi əriyən gil)                          |                                                                  |
| whiting                                           | təbaşir (kalsium karbonat)                                     | **show English**.                                                |
| dolomite, talc                                    | dolomit; talk                                                  |                                                                  |
| wollastonite                                      | vollastonit                                                    |                                                                  |
| flint                                             | çaxmaqdaşı (flint)                                             | **show English**.                                                |
| quartz (free quartz, free silica)                 | kvars (sərbəst kvars, sərbəst silisium dioksid)                |                                                                  |
| frit                                              | fritta                                                         | **show English**.                                                |
| raw borates (borax, colemanite, ulexite)          | xam boratlar (boraks, kolemanit, uleksit)                      |                                                                  |
| soda ash, bone ash, wood ash                      | kalsinasiya olunmuş soda; sümük külü; odun külü                |                                                                  |
| colorant                                          | rəngləndirici                                                  | **show English**.                                                |
| stain                                             | piqment (hazır keramika boyası)                                | **show English**.                                                |
| cobalt, copper, chrome, manganese, nickel         | kobalt; mis; xrom; manqan; nikel                               |                                                                  |
| rutile                                            | rutil                                                          |                                                                  |
| opacifier                                         | tutqunlaşdırıcı                                                |                                                                  |
| zircon                                            | sirkon (sirkonium silikat)                                     |                                                                  |
| suspender                                         | suspenziya saxlayıcı                                           |                                                                  |
| refractory                                        | odadavamlı                                                     |                                                                  |
| softening point, half-sphere point (fusion, flow) | yumşalma temperaturu; yarımkürə nöqtəsi (ərimə, axma)          |                                                                  |
| substitute (stand-in, replacement)                | əvəzedici                                                      |                                                                  |

### 2.3 Clay, ware and firing stages

| English                         | Azerbaijani                              | Notes                                        |
| ------------------------------- | ---------------------------------------- | -------------------------------------------- |
| clay body (body)                | gil kütləsi (keramika kütləsi)           | **show English**.                            |
| ware (pot, piece)               | məmulatlar (qab, parça)                  |                                              |
| functional ware                 | məişət qabları (qida qabları)            |                                              |
| hollowware, flatware            | dərin qablar; dayaz qablar               |                                              |
| earthenware                     | saxsı                                    | **show English**. Never _saksı_ (flowerpot). |
| stoneware                       | daş keramika (stoneware)                 | **show English**.                            |
| porcelain                       | çini                                     | Never TR decorative tile sense.              |
| vitreous, vitrification         | şüşəvari; şüşələşmə                      |                                              |
| porous, porosity                | məsaməli; məsaməlilik                    |                                              |
| mature, maturity                | bişib yetişmə; yetişmə                   |                                              |
| plastic, plasticity             | plastik; plastiklik                      |                                              |
| greenware                       | xam məmulat (bişirilməmiş məmulat)       | **show English**.                            |
| leather-hard                    | dəri sərtliyində (yarımquru)             |                                              |
| bone dry                        | tam quru                                 |                                              |
| bisque (UK: biscuit)            | biskvit bişirmə (biskvit)                | **show English**.                            |
| glaze firing (UK: glost firing) | şirli bişirmə                            | **show English**.                            |
| once-firing (single firing)     | birdəfəlik bişirmə                       | **show English**.                            |
| slip                            | şliker (maye gil)                        |                                              |
| engobe                          | anqob                                    |                                              |
| underglaze                      | şiraltı boya                             |                                              |
| foot                            | oturacaq (qabın altı)                    |                                              |
| low fire, mid fire, high fire   | aşağı temperaturlu bişirmə; orta; yüksək |                                              |
| raku                            | raku                                     |                                              |

### 2.4 Kilns, cones and firing

| English                                                                     | Azerbaijani                                                                             | Notes                                              |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | elektrik kürəsi; qaz kürəsi; əl ilə idarə olunan kürə                                   | First mention in guides: «kürə (keramika sobası)». |
| firing, fire (verb), load                                                   | bişirmə; bişirmək; kürəni doldurmaq / boşaltmaq                                         | Never _pişirim_.                                   |
| kiln shelf (shelf)                                                          | kürə rəfi                                                                               |                                                    |
| element                                                                     | qızdırıcı element (spiral)                                                              |                                                    |
| cone (pyrometric cone)                                                      | pirometrik konus (konus)                                                                | **show English**. Orton: «Orton konusu».           |
| cone number, cone chart                                                     | konus nömrəsi; konus cədvəli                                                            |                                                    |
| self-supporting, large and small (junior) cones, bars                       | özü dayanan konuslar; böyük və kiçik konuslar; çubuqlar                                 |                                                    |
| witness cone                                                                | nəzarət konusu                                                                          | **show English**.                                  |
| cone pack                                                                   | konus dəsti (üçlü dəst)                                                                 | **show English**.                                  |
| guide cone, firing cone, guard cone                                         | bələdçi konus; əsas bişirmə konusu; qoruyucu konus                                      |                                                    |
| heatwork                                                                    | istilik işi                                                                             | **show English**.                                  |
| heating rate (rate, climb), peak                                            | qızdırma sürəti; maksimum temperatur                                                    |                                                    |
| ramp                                                                        | qızdırma/soyutma sürəti (rampa)                                                         | **show English**.                                  |
| hold (soak)                                                                 | temperaturda saxlama                                                                    | **show English**.                                  |
| schedule (firing schedule, program, preset, segment)                        | bişirmə qrafiki (proqram, hazır rejim, seqment)                                         |                                                    |
| controller                                                                  | kontroller (elektron idarəetmə bloku)                                                   |                                                    |
| cone offset (offset)                                                        | konus düzəlişi                                                                          |                                                    |
| kiln sitter (Kiln-Sitter, sitter)                                           | Kiln-Sitter (mexaniki söndürücü)                                                        | **show English**.                                  |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | sensor çubuğu; qarmaq; yük; tətik lövhəsi; konus dayaqları; borucuq; tənzimləmə şablonu |                                                    |
| limit timer                                                                 | məhdudiyyət taymeri                                                                     |                                                    |
| infinite switch (Off, Low, Medium, High)                                    | pilləsiz açar (Off, Low, Medium, High)                                                  |                                                    |
| pyrometer, thermocouple                                                     | pirometr; termocüt                                                                      |                                                    |
| peephole (spy hole)                                                         | müşahidə dəliyi                                                                         |                                                    |
| vent, downdraft vent, hood vent                                             | kürə ventilyasiyası; aşağıdan sorucu ventilyasiya; sorucu qapaq                         |                                                    |
| candling (preheat)                                                          | ilkin qurutma (öncədən qızdırma)                                                        | **show English**.                                  |
| burnout                                                                     | üzvi maddələrin yanması                                                                 |                                                    |
| red heat, dull red                                                          | qırmızı közərmə; tünd qırmızı                                                           |                                                    |
| quartz inversion                                                            | kvars inversiyası                                                                       | **show English**.                                  |
| oxidation                                                                   | oksidləşmə                                                                              | **show English**.                                  |
| reduction                                                                   | reduksiya (bərpaedici mühit)                                                            | **show English**.                                  |
| atmosphere                                                                  | bişirmə mühiti (atmosfer)                                                               |                                                    |
| drop-and-hold                                                               | salma və saxlama (drop-and-hold)                                                        | **show English**.                                  |
| slow cooling (slow cool)                                                    | yavaş soyutma                                                                           |                                                    |
| underfired, overfired                                                       | az bişmiş; həddən artıq bişmiş                                                          |                                                    |
| kiln wash                                                                   | rəf qoruyucu örtüyü                                                                     |                                                    |
| stilt                                                                       | üçayaq dayaq (stilt)                                                                    |                                                    |
| cookie                                                                      | damcı altlığı                                                                           |                                                    |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger konusları; Staffordshire konusları; Bullers halqaları; Holdcroft çubuqları        |                                                    |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Damper, İlkin hava, İkinci hava, Ocaq (gorelka), Pilot alovlar, Hava üfləyicisi         |                                                    |
| Ox Probe                                                                    | Oksigen zondu                                                                           |                                                    |
| Draw Tile                                                                   | Çıxarılan sınaq lövhəsi                                                                 |                                                    |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta, Temperatur fərqi, Yuxarı konuslar, Aşağı konuslar                                |                                                    |
| Salt, Soda, Sawdust                                                         | Duz, Soda, Yonqar                                                                       |                                                    |
| Ring {n}                                                                    | Halqa {n}                                                                               |                                                    |

### 2.5 Defects and glaze fit

| English                     | Azerbaijani                              | Notes             |
| --------------------------- | ---------------------------------------- | ----------------- |
| glaze fit (fit)             | şir və gil uyğunluğu                     | **show English**. |
| defect                      | qüsur                                    |                   |
| crazing (craze)             | xırda çatlar toru (krazinq)              | **show English**. |
| crackle                     | krakle                                   |                   |
| shivering                   | şirin qopub tökülməsi                    | **show English**. |
| crawling (crawl)            | şirin yığılıb qalması                    | **show English**. |
| pinholing (pinholes)        | iynə deşikləri                           | **show English**. |
| blistering (blisters)       | qabarcıqlar                              |                   |
| running (run, runny)        | şirin axması (axma)                      |                   |
| devitrification             | kristallaşma (devitrifikasiya)           | **show English**. |
| dunting                     | termik çatlama                           | **show English**. |
| leaching (leach, leachable) | miqrasiya (metalların həll olub çıxması) | **show English**. |
| specks                      | ləkələr (qara nöqtələr)                  |                   |
| milky, clouding             | südümsü; bulanıqlaşma                    |                   |
| dry, chalky                 | quru; təbaşirimsi                        |                   |
| breaks (over edges)         | kənarlarda rəng açılması                 |                   |
| flashing (flash)            | buxar ləkələnməsi                        |                   |
| thermal shock               | termik şok                               |                   |

### 2.6 Making and applying glaze

| English                                | Azerbaijani                                                    | Notes                          |
| -------------------------------------- | -------------------------------------------------------------- | ------------------------------ |
| batch                                  | qarışıq (partiya)                                              |                                |
| batch recipe                           | şir resepti (çəki resepti)                                     |                                |
| base (base glaze), on top              | əsas şir (əsas); əsasın üzərinə                                |                                |
| percent, parts (parts by weight)       | faiz; hissə (çəki hissəsi)                                     |                                |
| scale (weighing)                       | tərəzi                                                         |                                |
| tare                                   | tara (sıfırlama)                                               |                                |
| slurry                                 | şir suspenziyası (maye şir)                                    | **show English**.              |
| slake                                  | suda islatmaq (qarışdırmadan şişirmək)                         |                                |
| sieve (UK also: lawn)                  | ələk                                                           |                                |
| mesh                                   | mesh                                                           | Mesh numbers never translated. |
| specific gravity (SG)                  | xüsusi çəki (SG)                                               | **show English**.              |
| pint weight                            | pint çəkisi (imperiya pintində unsiya)                         |                                |
| degrees Baumé (°Bé), hydrometer        | Bome dərəcəsi (°Bé); areometr                                  |                                |
| density (glaze density)                | şirin sıxlığı                                                  |                                |
| thixotropy (thixotropic, gelled)       | tiksotropiya (tiksotrop, jelləşmiş)                            | **show English**.              |
| flocculant (flocculate)                | flokulyant (qatılaşdırıcı)                                     | **show English**.              |
| deflocculant                           | deflokulyant (durulaşdırıcı)                                   | **show English**.              |
| Epsom salts                            | Epsom duzu (maqnezium sulfat)                                  |                                |
| CMC gum (gum, binder, brushing medium) | CMC yapışqanı (karboksimetilsellüloz, bağlayıcı, fırça mühiti) |                                |
| suspension, settle, hard-panning       | suspenziya; çökmə; dibdə bərkimə                               |                                |
| dipping, pouring, brushing, spraying   | batırma; tökmə; fırça ilə çəkmə; püskürtmə                     |                                |
| coat (coating)                         | qat (örtük)                                                    |                                |
| wax resist                             | mum qoruyucu (wax resist)                                      | **show English**.              |
| test tile                              | sınaq lövhəsi                                                  | **show English**.              |
| line blend                             | xətti qarışıq sınağı                                           | **show English**.              |
| triaxial blend                         | üçkomponentli qarışıq sınağı                                   |                                |
| lot number                             | partiya nömrəsi                                                |                                |
| technical data sheet (TDS)             | texniki məlumat vərəqi (TDS)                                   |                                |

### 2.7 Health and safety

| English                                                | Azerbaijani                                                          | Notes                     |
| ------------------------------------------------------ | -------------------------------------------------------------------- | ------------------------- |
| dust                                                   | toz                                                                  |                           |
| respirable crystalline silica (RCS)                    | nəfəs yollarına daxil olan kristallik silisium dioksid (RCS)         | **show English**.         |
| crystalline silica, amorphous silica, cristobalite     | kristallik silisium dioksid; amorf silisium dioksid; kristobalit     |                           |
| silicosis, COPD                                        | silikoz; XOAX (xroniki obstruktiv ağciyər xəstəliyi)                 | All Latin `XOAX`.         |
| exposure limit, action level                           | yol verilən hədd konsentrasiyası; tədbir səviyyəsi                   |                           |
| respirator                                             | respirator                                                           | Not surgical/cloth mask.  |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                        | Never translated.         |
| half mask, powered respirator (PAPR)                   | yarım maska; məcburi hava verən respirator (PAPR)                    |                           |
| fit test                                               | üzə oturma sınağı                                                    |                           |
| HEPA vacuum (dust Class M)                             | HEPA filtrli tozsoran (M sinif toz)                                  |                           |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | yaş təmizlik (yaş silmə, yaş döşəmə silmə); quru süpürmə             |                           |
| local exhaust ventilation (LEV)                        | yerli sorucu ventilyasiya (LEV)                                      | **show English**.         |
| make-up air                                            | əvəzedici təmiz hava                                                 |                           |
| spray booth (water-backed booth), overspray            | püskürtmə kamerası (su pərdəli kamera); püskürtmə dumanı             |                           |
| fumes (kiln fumes)                                     | kürə tüstüsü və qazları                                              |                           |
| carbon monoxide (CO), CO alarm                         | dəm qazı (CO); CO siqnalizatoru                                      |                           |
| metal fume fever, manganism                            | metal buxarı qızdırması; manqanizm                                   |                           |
| safety data sheet (SDS; older: MSDS)                   | təhlükəsizlik məlumat vərəqi (SDS)                                   |                           |
| GHS, pictogram, signal word, hazard statement          | GHS; piktoqram; siqnal sözü (Təhlükə, Xəbərdarlıq); təhlükə bəyanatı |                           |
| Not classified                                         | Təsnif olunmayıb                                                     |                           |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC Qrup 1, 2A, 2B, 3 (kanserogen)                                  |                           |
| toxic, harmful                                         | zəhərli; zərərli                                                     | Keep distinct GHS levels. |
| soluble, insoluble, slightly soluble                   | həll olan; həll olmayan; az həll olan                                |                           |
| swallow (ingestion), breathe in (inhalation)           | udma; nəfəs alma (tənəffüs)                                          |                           |
| acute, chronic                                         | kəskin; xroniki                                                      |                           |
| poison centre (poison line, poison control)            | zəhərlənmə mərkəzi (zəhərlənmə üzrə qaynar xətt)                     |                           |
| blood lead test, blood lead reference value            | qanda qurğuşun analizi; qanda qurğuşunun istinad dəyəri              |                           |
| lead-free (leadless)                                   | qurğuşunsuz                                                          |                           |
| food safe (food-safe)                                  | qida ilə təmas üçün təhlükəsiz                                       | **show English**.         |
| leach test (laboratory leach test, metal release test) | laboratoriya miqrasiya sınağı (metalların həll olub çıxması sınağı)  |                           |
| liner glaze                                            | daxili qoruyucu şir                                                  | **show English**.         |
| contact dermatitis, barrier cream                      | kontakt dermatit; qoruyucu krem                                      |                           |
| infrared (IR), IR-rated welding glasses, shade 3       | infraqırmızı şüalanma (İR); İR qorumalı qaynaq eynəyi, 3-cü dərəcə   |                           |
| combustible, clearance, dedicated circuit              | yanar; təhlükəsiz məsafə; ayrıca elektrik xətti                      |                           |

### 2.8 The app's own words

| English                                                                                | Azerbaijani                                                                                         | Notes                             |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------- |
| recipe (Recipes)                                                                       | resept (Reseptlər)                                                                                  |                                   |
| studio notebook (notebook)                                                             | emalatxana dəftəri (dəftər)                                                                         |                                   |
| material (Materials)                                                                   | xammal (Xammallar)                                                                                  |                                   |
| My materials                                                                           | Xammallarım                                                                                         |                                   |
| Standard (standard materials)                                                          | Standart (standart xammallar)                                                                       |                                   |
| library                                                                                | kitabxana (xammallar kitabxanası)                                                                   |                                   |
| additive (Additives)                                                                   | əlavə (Əlavələr)                                                                                    |                                   |
| amount (Amount)                                                                        | miqdar (Miqdar)                                                                                     |                                   |
| Share                                                                                  | Pay                                                                                                 | % of batch.                       |
| To percent, To parts, Scale to a batch, Scale                                          | Faizə çevir; Hissələrə çevir; Qarışığa miqyasla; Miqyasla                                           |                                   |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Qarışıq həcmi; çəki siyahısı; Çəki vahidi; Çəkiləcək; Çəkildi; Yığılan cəm; Hamısı birlikdə         |                                   |
| Unity formula (Unity)                                                                  | Zeger formulu (Vahid formul)                                                                        |                                   |
| Wildcards                                                                              | Digər oksidlər                                                                                      |                                   |
| Compare                                                                                | Müqayisə et                                                                                         |                                   |
| Save, Save and add next recipe, Save as a copy, Print                                  | Yadda saxla; Saxla və növbəti resepti əlavə et; Surət kimi saxla; Çap et                            |                                   |
| swap (Try modern materials and compare, Undo the swap)                                 | əvəzetmə (Müasir xammalları sına və müqayisə et; Əvəzetməni geri al)                                |                                   |
| like for like, gram for gram, one for one, pound for pound                             | birə-bir; qramına qram; funtuna funt                                                                |                                   |
| Suggest amounts and compare                                                            | Miqdarları təklif et və müqayisə et                                                                 |                                   |
| Replace lead (Replace lead and compare)                                                | Qurğuşunu əvəz et (Qurğuşunu əvəz et və müqayisə et)                                                |                                   |
| Match with what I have (Match and compare)                                             | Əlimdəkilərlə uyğunlaşdır (Uyğunlaşdır və müqayisə et)                                              |                                   |
| materials on hand (the shelf)                                                          | əldə olan xammallar (rəf)                                                                           | Figurative shelf, not kiln shelf. |
| Materials to try, Must use                                                             | Sınanacaq xammallar; Mütləq istifadə et                                                             |                                   |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Çıxar; Daha çoxuna icazə ver; Əlavə et; Əvəzində istifadə et; Yenidən hesabla; Nələrə diqqət etməli |                                   |
| Discontinued, Hard to get, Historical                                                  | İstehsalı dayandırılıb; Tapmaq çətindir; Tarixi                                                     |                                   |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Əvəzində istifadə edin; Oxşar; Əvəz edir; Digər adları; İstehsalçı; Təhlükələr                      |                                   |
| Kind (All kinds)                                                                       | Növ (Bütün növlər)                                                                                  |                                   |
| Sold in, Where you work                                                                | Satıldığı bölgə; İşlədiyiniz bölgə                                                                  |                                   |
| Firing logs (firing record)                                                            | Bişirmə jurnalları (bişirmə qeydi)                                                                  |                                   |
| field, row                                                                             | sahə; sətir                                                                                         |                                   |
| trial (Your trial, Try it now, Discard trial)                                          | sınaq (Sınaq hesabınız; İndi sınayın; Sınağı sil)                                                   |                                   |
| Typing amounts                                                                         | Miqdarların yazılması                                                                               |                                   |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Bişirmə (Orton konuslarına görə; Temperatur üzrə, kürə kontrollerinin proqramı kimi)                |                                   |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Şir sıxlığı (Xüsusi çəki; Bome dərəcəsi; Pint çəkisi)                                               |                                   |
| Light or dark, Colors                                                                  | Açıq və ya tünd; Rənglər                                                                            |                                   |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Qarışıq çəkiləri (Qram; Funt və unsiya); Çap olunan siyahılarda qram                                |                                   |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Qurğuşun (Bağlı; Açıq; Qurğuşunu aç; Bağlı saxla)                                                   |                                   |
| English terms (Show the English after key terms)                                       | İngilis terminləri (Əsas terminlərdən sonra ingiliscəsini göstər)                                   |                                   |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Tərcümə haqqında qeyd (Bu tərcümə haqqında; Düzəliş təklif et; İngiliscəsini oxu)                   |                                   |
| Trash                                                                                  | Zibil qutusu                                                                                        |                                   |
| Remove (Yes, remove), Delete my account                                                | Sil (Bəli, sil); Hesabımı sil                                                                       |                                   |
| Blends for test tiles (Line, Biaxial, Triaxial)                                        | Sınaq lövhələri üçün qarışıqlar (Xətti, iki oxlu, üç oxlu)                                          |                                   |
| Solve for a target (Solve, Open as a new recipe)                                       | Hədəf üçün hesabla (Hesabla; Yeni resept kimi aç)                                                   |                                   |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                   | Stull diaqramı (əriməmiş, mat, yarımmat, parlaq, az bişmiş, xırda çatlamış)                         |                                   |
| Limits (Limit set), Cone fit                                                           | Hədlər (Hədd dəsti); Konusa uyğunluq                                                                |                                   |
| Form layout (Standard, Workbench, Guided steps)                                        | Forma düzümü (Standart; İş masası; Addım-addım)                                                     |                                   |
| Paste in recipes, Famous glazes                                                        | Reseptləri yapışdır; Məşhur şirlər                                                                  |                                   |
| Dry SG                                                                                 | quru xüsusi çəki (dry SG)                                                                           |                                   |
| Sign in, Sign out, Sign out everywhere                                                 | Daxil ol; Çıxış; Hər yerdən çıxış                                                                   |                                   |
| account, password, token                                                               | hesab; parol; token (giriş açarı)                                                                   |                                   |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), SK numbers as printed (SK 022, SK 015a, SK 6a, SK 20), and the "o'clock" bend positions («saat 5 vəziyyəti»).
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm, kWh (inches and feet take **düym** and **fut**). Percent sign after the number (`5%`).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, JIS R 8101, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside Zeger formulu; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags. No suffix on a placeholder.

## Clay labels (2026-12)

| English                              | Azərbaycanca                                       | Note                                                                                                                                                  |
| ------------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone (data sheet)           | bişirildiyi konus                                  | Data-sheet heading; the cone number follows.                                                                                                          |
| water of plasticity                  | plastiklik suyu                                    | Data-sheet heading, as `materialSheet.waterOfPlasticity`.                                                                                             |
| finer than 1 µm, finer than 2 µm     | 1 µm-dən narın; 2 µm-dən narın                     | Data-sheet headings.                                                                                                                                  |
| particle size                        | hissəcik ölçüsü                                    | Data-sheet heading, as records/az.json; the sheet's own words beside it stay as printed.                                                              |
| dry strength                         | quru möhkəmlik                                     | Data-sheet heading, as records/az.json.                                                                                                               |
| density of the solids                | bərk hissəciklərin sıxlığı                         | Data-sheet heading, in g/cm³; as `vitrification.solidsSg` (_quru gil hissəcikləri SG_).                                                               |
| terra cotta (red earthenware)        | terrakota; qırmızı saxsı                           | Body class "Terra cotta or red earthenware", as the clay guide's table.                                                                               |
| white earthenware                    | ağ saxsı                                           | Body class, as the clay guide's table.                                                                                                                |
| flameware                            | alova davamlı qablar                               | Body class, as records/az.json; kept apart from refractory (_odadavamlı_). Native check.                                                              |
| paper clay                           | kağızlı gil                                        | No source. Native check.                                                                                                                              |
| sculpture                            | heykəltəraşlıq                                     | Body class "Sculpture or raku" and forming method, as records/az.json.                                                                                |
| throwing, handbuilding               | dulusçu çarxında formalaşdırma; əllə formalaşdırma | Forming methods, as `fields.forming` and the clay guide (_dulusçu çarxında_).                                                                         |
| slip casting; casting slip           | şlikerlə tökmə; tökmə şlikeri                      | _tökmə şlikeri_ as the clay file, records and chemistry. Not glaze pouring (_tökmə_ alone, 2.6).                                                      |
| pressing                             | presləmə                                           | Forming method.                                                                                                                                       |
| jiggering, jollying                  | şablonla formalaşdırma                             | One forming method: a profile tool on a spinning plaster mould. No source. Native check.                                                              |
| extruding                            | ekstruziya                                         | As records/az.json and the clay guide (_ekstruziya olunmuş_).                                                                                         |
| terra sigillata                      | terra siqillata                                    | The Latin name in Azerbaijani spelling. Native check.                                                                                                 |
| fire clay                            | odadavamlı gil                                     | As records/az.json.                                                                                                                                   |
| stoneware clay, earthenware clay     | daş keramika gili; saxsı gili                      | As records/az.json. "Earthenware or red clay" → _Saxsı gili və ya qırmızı gil_.                                                                       |
| plasticizer                          | plastikləşdirici                                   | As records/az.json and chemistry/az.json.                                                                                                             |
| grog; molochite                      | şamot; Molochite                                   | _şamot_ as `fields.grog`. Molochite is a trade name and stays.                                                                                        |
| kyanite, pyrophyllite                | kianit; pirofillit                                 | As records/az.json.                                                                                                                                   |
| pressure cooker, autoclave           | təzyiqli qazan; avtoklav                           | Glaze-fit test. _avtoklav_ as the clay guide. No source. Native check.                                                                                |
| glaze-body bend test (GBBT)          | şir və kütlə əyilmə sınağı (GBBT)                  | IWCT, BWIW and GBBT keep their names. No source. Native check.                                                                                        |
| fit result: passed, crazed, shivered | uğurlu; xırda çatlamış; qopub tökülmüş             | _uğurlu_ and _qopub tökülmüş_ as the clay file and guide; crazed keeps the glossary's _xırda çat_ (2.5), as the clay guide and the Stull chart (2.8). |
