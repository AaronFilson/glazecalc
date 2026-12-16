# پښتو: د سبک لارښود او قاموس (ps)

For translating Glazecalc into Pashto (`ps`), in standard written Afghan Pashto (معیاري پښتو) for potters in Afghanistan (`AF` in `lib/regions/`, where kilns fire by temperature in °C by default; Orton cones remain one setting away). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Pashto message and guide follows this page: one Pashto term for one thing.

**What sources and standards establish:** Pashto is a partial / craft-sourced language (`docs/round-16-prep.md`). Traditional Afghan Pashto pottery vocabulary is well established (**کلالي** for pottery, **کلال** for potter, **خټه / خاوره** for clay/earth, **بټۍ / داش** for kiln, **پخول** for firing, **لعاب** for glaze, **د خټې لوښي** for clay ware), while modern oxide-calculation chemistry, Seger/UMF terminology, pyrometric cones, OSHA/NIOSH respirator ratings, and GHS hazard statements are unattested in published Pashto ceramic manuals and are adapted cleanly from international chemistry and regional Persian/English technical conventions. Afghanistan (`AF`) has no confirmed national statutory crystalline silica OEL, no confirmed ANSA ceramic migration limits, and no standalone national poison control line (`119` MOI police/emergency, `102` Kabul/ambulance, `101` fire; acute poisonings route through hospital emergency departments). Unverified modern chemistry, kiln-controller, regulatory, and UI terms are marked **No source** and/or **Native check** for review by a native Pashto-speaking ceramicist.

Main references and verification checks:

- **Region data (`docs/round-16-regions.md` Section 5 & `safety/en.json`)**: `AF` (`Afghanistan`, `['fa-AF', 'ps']`, `cones: 'temperature'`, `density: 'sg'`, `currency: 'AFN'`), emergency `119` (MOI police/emergency, also `101` fire), `102` (ambulance, primarily Kabul), no confirmed standalone poison line or statutory silica/food-contact limits.
- **CLDR (`Node 24 / ICU`)**: verified for `ps` and `ps-AF`:
  - `Intl.PluralRules('ps')`: categories `one` (`1` only; `0` -> `other`) and `other`. Keep `=0 {...}` wherever English has `=0`.
  - `Intl.NumberFormat('ps')`: `arabext` digits (`۱٬۲۳۴٬۵۶۷٫۸۹`), decimal mark `٫` (`decimalPoint('ps') === true`), percent after the number (`۵٪`), Gregorian date with Pashto month names (`14 اکتوبر 2026`).

---

## 1. Style sheet

### Script, letters, direction and digits

- **Pashto Perso-Arabic alphabet**, right to left (`dir: 'rtl'`), Unicode NFC. Use standard Afghan Pashto letters strictly:
  - Pashto letters: **`ټ ډ ړ ږ ښ ګ ڼ ی ې ۍ ئ`** (`ټ` U+067C, `ډ` U+0689, `ړ` U+0693, `ږ` U+0696, `ښ` U+069A, `ګ` U+06AB, `ڼ` U+06BC, `ی` U+06CC, `ې` U+06D0, `ۍ` U+06CD, `ئ` U+0626);
  - Perso-Arabic **`ک`** (`U+06A9`), **`ه`** (`U+0647`), and **`ګ`** (`U+06AB`) — use `گ` (`U+06AF`) only if quoting a non-Pashto Persian name, never Arabic `ك` (`U+0643`), Arabic `ي` (`U+064A`), dotless `ى` (`U+0649`), or Arabic `ة` (`U+0629`). Note: in accordance with repository Perso-Arabic normalization rules (`never ي/ك/ة`), soft/plain yē uses **`ی`** (`U+06CC`), majhul yē uses **`ې`** (`U+06D0`), feminine tailed yē uses **`ۍ`** (`U+06CD`), and hamza yē uses **`ئ`** (`U+0626`), avoiding `ي` (`U+064A`).
- **Zero-width non-joiner (ZWNJ `U+200C`)**: avoid stray ZWNJ or ZWJ (`U+200D`); use ZWNJ only if required inside an established compound where standard rendering breaks, and NEVER insert ZWJ or bidi control characters (`LRM`, `RLM`, `ALM`, embeddings, or isolates); the app handles directionality.
- **Embedded LTR**: oxide formulas (`SiO₂`, `Al₂O₃`, `PbO`, `Cd`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`), and units (`°C`, `°F`, `g`, `mg/m³`) keep their LTR order inside RTL prose.
- **Digits (CRITICAL)**: translations ALWAYS write **ASCII `0–9` and `.` (decimal point)** inside every `.json` and `.md` file (`1.45`, `0.01 g`, `1222 °C`, `12,500 g`). **NEVER write Eastern-Arabic digits `۰–۹` or Arabic-Indic digits `٠–٩` in translation files** (`checkDigits` rejects non-ASCII digits in source files). At runtime, `DIGITS.ps` and `textDigits: true` render localized digits automatically according to the reader's settings.

### Register

Polite, clear, natural standard Afghan Pashto using **تاسو** (second-person plural/polite, verb ending **-ئ**) in explanations, notices, and guide instructions («لعاب دوه ځلې د 80 mesh له چاڼ څخه تېر کړئ.»). Never mix informal `ته` with `تاسو`.

- **Buttons and menu commands**: concise Pashto action nouns or verbal imperatives («خوندي کول»، «د کاپي په توګه خوندي کول»، «چاپ»، «پرتله کول»، «لرې کول»، «لغوه کول»، «ننوتل»، «وتل»، «حساب جوړول»). **Native check**.
- **Errors**: plain impersonal statements («نسخه ونه موندل شوه.»، «بدلونونه خوندي نه شول. مهرباني وکړئ بیا هڅه وکړئ.»).
- **Notices**: «خوندي شو: …»، «دا کار بېرته نشي ګرځېدلای.»
- **Should, must, may**: keep obligations and possibilities strictly distinct.
  - "must" → **باید ... شي** / **اړینه ده چې** («باید وازمویل شي»)
  - "must not" → **باید ونه ...** / **منع دی**
  - "should" → **غوره ده چې** / **سپارښتنه کېږي** (never turn "should" into `باید`)
  - "may" (possibility/hazard) → **کېدای شي** / **ښایي** («کېدای شي لږ اندازه نری کوارتز ولري»)
  - "may" (permission) → **کولای شئ** / **اجازه ده**
  - "never" → **هېڅکله نه**; "unless" → **پرته له دې چې**; "at least" → **لږ تر لږه**; "some" (hazard context) → **یو اندازه** / **لږ اندازه** (never minimize a hazard).

### Buttons, menus, headings, labels and tabs

- **Buttons**: «خوندي کول»، «خوندي کول او بله نسخه ورزیاتول»، «د کاپي په توګه خوندي کول»، «چاپ»، «پرتله کول»، «لغوه کول».
- **Headings, tabs, menus, page titles**: noun or noun phrase («نسخې»، «خام مواد»، «تنظیمات»، «د پخونې ثبتونه»، «لارښودونه»).
- **Field labels**: noun phrase with Latin colon `:` («د مادې نوم:»).
- **Confirmations**: «خوندي شو: …».

### Capitalisation

Pashto has no uppercase/lowercase distinction. Embedded Latin names, trade names, chemical formulas, and abbreviations keep their English capitalisation (`UMF`, `SG`, `LOI`, `Orton`, `Seger`, `SK`, `Glazecalc`, `N95`, `FFP2`, `HEPA`).

### Punctuation

- **Sentence end**: full stop `.` (no space before it).
- **Pashto punctuation**: Perso-Arabic comma **`،`** (`U+060C`), semicolon **`؛`** (`U+061B`), question mark **`؟`** (`U+061F`); Latin colon `:` in labels and ratios (`3:1`).
- **Quotation marks**: guillemets **`«…»`** consistently (e.g., `«د بورون آبي»` for `"boron blue"`). Avoid mismatched ASCII `"..."` in prose; keep `''` only where ICU requires escaping straight apostrophes before `{`, `}` or `#`, or in `safety`, `regions`, `records` for kept English names.
- **Dashes and ranges**: en dash `–` without spaces between figures (`1222–1240 °C`, `مخروط 06–04`, `1–3%`); spaced en dash `–` inside sentences.
- **Placeholders**: NEVER attach Pashto suffixes, case endings, or enclitics directly onto `{name}`, `{count}`, `{region}`, or trade names (`د {name}په` or `{name}ونه` is forbidden). Place a Pashto noun around the placeholder or trade name: `د {name} نسخه`، `په {region} سیمه کې`، `Ferro 3134 فریت`. Never call `{region}` a country (`هېواد`): always say **سیمه** (or **هېواد یا سیمه** where English says "country or region").

### Numbers and units

- **Digits**: ALWAYS **ASCII `0–9`** in translation files (`1.45`, `12,500 g`, `1222 °C`, `20:00`).
- **Decimal separator**: point `.` in translation files (`1.5`, `0.01 g`, `1.45` — `decimalPoint('ps')` is `true`). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: comma `,` for five digits and more (`12,500 g`); four-digit temperatures ungrouped (`1222 °C`, `1000 g`).
- **Units and %**: keep international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`), with a space before the unit (`100 g`, `1222 °C`). Write `5%` with no space before `%`.
- **Inches and feet**: **انچ** and **فټ**, with metric figure in brackets as in English (`2 انچ (51 mm)` — **Native check**).
- **Dates**: `14 اکتوبر 2026` (ASCII digits in translations; day, Pashto Gregorian month name: **جنوري، فبروري، مارچ، اپرېل، مې، جون، جولای، اګست، سپتمبر، اکتوبر، نومبر، دسمبر**, year).
- **Time**: 24-hour clock (`20:00`). "8pm" → `20:00`; "8 to 5" → `له 8 تر 17` or `08:00–17:00`.

### Plural forms

CLDR in Node 24 (`Intl.PluralRules('ps')`) gives Pashto two cardinal categories: `one` (`1` only) and `other` (`0`, `2+`, decimals).

| Category | Numbers            | Example                           |
| -------- | ------------------ | --------------------------------- |
| `one`    | 1                  | 1 ماده، 1 نسخه                    |
| `other`  | 0, 2+, 1.5, 1000 … | 0 مواد، 2 مواد، 5 نسخې، 1.5 ګرامه |

- Write both `one` and `other` in every cardinal plural: `{count, plural, one {# ماده} other {# مواد}}` (and keep `=0 {…}` wherever English has `=0`).

### Cones

- **پیرومتریک مخروط (مخروط)** (**show English**), `د Orton مخروط` where Orton is named.
- Keep leading zeros intact: `مخروط 06`, `مخروط 6`, `مخروط 04`; `د Orton 6 مخروط`.
- **One number hotter / cooler**: `یوه شمېره ډېر ګرم` / `یوه شمېره سوړ` (`مخروط 05 تر مخروط 04 سوړ دی`). Never say `لوړ` or `ټیټ` for cone numbers.
- **SK cones**: `د SK 6a مخروط`، `د SK مخروطونه` (JIS R 8101); never convert SK to Orton or call Orton cones `Seger`. **د Seger مخروطونه** only where English names European Seger cones.

### The unity formula

- **واحد مالیکولي فرمول (UMF / د سگر فرمول)** (**show English**); short forms: **د سگر فرمول (UMF)**, **واحد فرمول**, **واحد:**. Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Where English addresses the user, use polite **تاسو** and neutral/generic plural nouns (`کلالان`, `کاروونکي`, `زده‌کوونکي`).

### The reader in the guides

Address the potter directly in clear, concise sentences using polite **تاسو** imperatives («لعاب دوه ځلې د 80 mesh له چاڼ څخه تېر کړئ.») or impersonal «باید» / «کولای شئ». Keep all `{#id}`, `{{…}}`, callout tags (`> [!NOTE]`, `> [!WARNING]`), marks (`:::orton`, `::poison-lines`, etc.), and table/list structure identical to English.

### Guide titles

Keep these exact guide titles everywhere (front matter `title:`, links, `guides/ps.json`, `ps.json` `titles.*`, `site/ps.json`, `famous/ps.json`):

| Slug                         | Pashto title                             |
| ---------------------------- | ---------------------------------------- |
| `glazing-basics`             | د لعاب جوړونې اساسي اصول                 |
| `making-a-glaze`             | د لعاب جوړولو طریقه                      |
| `safe-mixing`                | خوندي ګډول او هوا بدلول                  |
| `home-safety`                | خپله کورنۍ مه مسموموئ                    |
| `firing`                     | په ساده بټۍ کې پخول                      |
| `learn-with-john-britt`      | د جان بریټ له وړیا لعاب کورس سره زده‌کړه |
| `teaching-glaze-calculation` | د لعاب د محاسبې تدریس                    |

A kiln's or controller's own manual is **د بټۍ لارښود کتابچه** (or **د لارښود کتابچه**). Keep **لارښود** for Glazecalc's guides.

### Pitfalls

- **Glaze vs enamel vs varnish**: **لعاب** (**show English**). Never **میناکاري** (enamel on metal) or **وارنش / لاک** (varnish).
- **Frit vs flux**: **فریت** (**show English**) vs **ګدازوونکی (فلکس)** (**show English**).
- **Kiln vs oven**: **بټۍ (د کلالۍ بټۍ)** vs **د پخلنځي تنور / داش**.
- **Bisque vs raw**: **لومړنی پخون (بیسک)** (**show English**) vs **اوم / ناپخ**.
- **Earthenware, stoneware, porcelain, china clay**: **ټیټ‌تودوخې خټین لوښي (earthenware)** (**show English**), **سټون‌ویر (stoneware)** (**show English**), **چیني (پرسلن)** (porcelain). "China clay" is **کائولین (چیني خاوره)**, never the country چین.
- **Whiting vs lime**: **کلسیم کاربونېټ (وایټینګ)** (**show English**) vs **چونه** (CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **سیلیس (SiO₂)** vs **سیلیکان** (element Si) vs **سیلیکون** (silicone rubber).
- **Respirator vs ventilator**: **معیاري تنفسي ماسک (رسپیراتور)** vs **د مصنوعي تنفس ماشین (ونټیلېټر)** / **هواکش** (fan).
- **Leach test**: **د فلزاتو د وتلو آزمایش** — covers all metals released into food/acid, not only lead and cadmium.
- **Specific gravity (SG)**: **مخصوصه وزن (SG)** (**show English**), dimensionless ratio (`1.45`), never density in kg/m³ or g/L. In `account/ps.json`, `settings.density.sg.example` is `"1.45"`.

---

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Pashto                                        | Notes                                                                       |
| -------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------- |
| glaze                                        | لعاب                                          | **show English**. Shared traditional/modern craft term.                     |
| glass former                                 | ښیښه‌جوړوونکی                                 | **show English**. UI column «ښیښه‌جوړوونکي - RO₂». No source; Native check. |
| flux                                         | ګدازوونکی (فلکس)                              | **show English**. UI column «ګدازوونکي - RO». No source; Native check.      |
| stabilizer                                   | ثابتوونکی                                     | **show English**. UI column «ثابتوونکي - R₂O₃». No source; Native check.    |
| oxide                                        | اکسید                                         | Standard chemistry loanword.                                                |
| R₂O and RO                                   | R₂O او RO                                     | Symbols never translated.                                                   |
| alkali, alkaline                             | قلیایي                                        | Alkali oxides (R₂O), not pH sense.                                          |
| unity molecular formula (UMF)                | د سگر فرمول (UMF / واحد مالیکولي فرمول)       | **show English**. Keep UMF / سگر. No source; Native check.                  |
| unity                                        | واحد                                          | Scaling fluxes to 1.                                                        |
| limit formula (target formula)               | د حد فرمول (د هدف فرمول)                      | **show English**. Not a legal limit.                                        |
| silica to alumina ratio                      | د سیلیس او آلومینا نسبت                       | **show English**.                                                           |
| flux balance                                 | د ګدازوونکو انډول                             | No source; Native check.                                                    |
| oxide analysis (analysis, chemical analysis) | اکسیدي تحلیل (کیمیاوي تحلیل)                  | Weight %.                                                                   |
| formula (raw formula, fired)                 | فرمول (اوم فرمول، پخ شوی فرمول)               |                                                                             |
| loss on ignition (LOI)                       | پر سوځېدو بایلل (LOI)                         | **show English**. No source; Native check.                                  |
| mole                                         | مول                                           | SI unit.                                                                    |
| molecular weight                             | مالیکولي وزن                                  |                                                                             |
| equivalent weight, fired weight              | معادل وزن؛ پخ شوی وزن                         |                                                                             |
| melt (noun)                                  | ویلي شوې ماده (مذاب)                          |                                                                             |
| thermal expansion (expansion)                | تودوخیز پراخوالی                              | **show English**. No source; Native check.                                  |
| stiff, fluid, runny (viscosity)              | کلک؛ بهاند؛ نری (غوړښت / ویسکوزیتي)           |                                                                             |
| raw, fired                                   | اوم؛ پخ شوی                                   |                                                                             |
| gloss, satin, matte                          | ځلاند؛ نیمه‌مات (ساتن)؛ مات                   |                                                                             |
| opaque, transparent, translucent, clear      | تیاره (ناشفاف)؛ شفاف؛ نیمه‌شفاف؛ بې‌رنګه شفاف |                                                                             |
| stable, durable                              | ثابت؛ دوامدار                                 |                                                                             |
| crystals, crystalline                        | کرسټالونه؛ کرسټالي                            |                                                                             |
| boron blue                                   | «د بورون آبي»                                 | Keep guillemets.                                                            |
| celadon                                      | سېلاډون (celadon)                             | No source; Native check.                                                    |
| tenmoku (temmoku)                            | تېنموکو (tenmoku)                             | No source; Native check.                                                    |

### 2.2 Materials and oxides

| English                                           | Pashto                                                | Notes                                      |
| ------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------ |
| silica (SiO₂)                                     | سیلیس (SiO₂)                                          | **show English**. No source; Native check. |
| alumina (Al₂O₃)                                   | آلومینا (Al₂O₃)                                       | Standard chemistry.                        |
| boron (B₂O₃)                                      | بورون (بوریک اکسید، B₂O₃)                             |                                            |
| potash (K₂O)                                      | پوتاش (پوتاشیم اکسید، K₂O)                            | **show English**.                          |
| soda (Na₂O)                                       | سوډا (سوډیم اکسید، Na₂O)                              | **show English**.                          |
| lithium (Li₂O)                                    | لیتیم (Li₂O)                                          |                                            |
| calcium, lime (CaO)                               | کلسیم؛ کلسیم اکسید (CaO)                              | Avoid «چونه» alone for CaO.                |
| magnesium, magnesia (MgO)                         | مګنیزیم؛ مګنیزیا (MgO)                                |                                            |
| barium (BaO), barium carbonate                    | باریم (BaO)؛ باریم کاربونېټ                           |                                            |
| strontium (SrO)                                   | سټرانټیم (SrO)                                        |                                            |
| zinc (ZnO), zinc oxide                            | جست / زینک (ZnO)؛ د جست اکسید                         | Native check.                              |
| lead (PbO)                                        | سرب (PbO)                                             | Keep PbO.                                  |
| iron (red iron oxide, black iron oxide)           | اوسپنه (سور د اوسپنې اکسید، تور د اوسپنې اکسید)       |                                            |
| titanium, titania (TiO₂)                          | تیتانیم؛ تیتانیا (TiO₂)                               |                                            |
| raw materials (materials)                         | خام مواد (مواد)                                       |                                            |
| feldspar (spar)                                   | فلدسپار                                               | **show English**. No source; Native check. |
| potash feldspar, soda feldspar                    | پوتاش فلدسپار؛ سوډا فلدسپار                           |                                            |
| nepheline syenite                                 | نفلین سینایټ                                          | **show English**. No source.               |
| Cornish stone (Cornwall stone, china stone)       | د کورنیش ډبره (Cornish stone)                         |                                            |
| kaolin (UK: china clay)                           | کائولین (چیني خاوره)                                  | **show English**.                          |
| calcined                                          | کلسین شوی (سوځول شوی)                                 |                                            |
| ball clay                                         | بال کلې (نرمه خټه)                                    | **show English**. No source; Native check. |
| bentonite                                         | بېنټونایټ                                             |                                            |
| slip clay                                         | ویلي کېدونکې د خټې شیره (slip clay)                   | No source.                                 |
| whiting                                           | کلسیم کاربونېټ (وایټینګ)                              | **show English**.                          |
| dolomite, talc                                    | ډولومایټ؛ تالک                                        |                                            |
| wollastonite                                      | ولاسټونایټ                                            |                                            |
| flint                                             | چخماق ډبره (فلېنټ)                                    | **show English**.                          |
| quartz (free quartz, free silica)                 | کوارتز (آزاد کوارتز، آزاد سیلیس)                      |                                            |
| frit                                              | فریت                                                  | **show English**. No source; Native check. |
| raw borates (borax, colemanite, ulexite)          | خام بوراټونه (بوراکس، کلمنایټ، اولېکسایټ)             |                                            |
| soda ash, bone ash, wood ash                      | سوډا اېش (سوډیم کاربونېټ)؛ د هډوکو ایرو؛ د لرګیو ایرو |                                            |
| colorant                                          | رنګ ورکوونکی                                          | **show English**.                          |
| stain                                             | د لعاب رنګ (سټېن)                                     | **show English**. No source; Native check. |
| cobalt, copper, chrome, manganese, nickel         | کوبالټ؛ مس؛ کروم؛ منګنیز؛ نکل                         |                                            |
| rutile                                            | روټایل                                                |                                            |
| opacifier                                         | تیاره کوونکی (ناشفافوونکی)                            | No source; Native check.                   |
| zircon                                            | زیرکون                                                |                                            |
| suspender                                         | معلق ساتونکی                                          | No source; Native check.                   |
| refractory                                        | تودوخې‌مقاوم (نسوز)                                   |                                            |
| softening point, half-sphere point (fusion, flow) | د نرمېدو ټکی؛ د نیمې کرې ټکی (ویلي کېدل، بهېدل)       | No source; Native check.                   |
| substitute (stand-in, replacement)                | بدیل                                                  |                                            |

### 2.3 Clay, ware and firing stages

| English                         | Pashto                                            | Notes                                      |
| ------------------------------- | ------------------------------------------------- | ------------------------------------------ |
| clay body (body)                | د خټې جوړښت (بدنه)                                | **show English**.                          |
| ware (pot, piece)               | د کلالۍ لوښي (لوښی، ټوټه)                         | Traditional craft word.                    |
| functional ware                 | د خوړو او څښاک لوښي (مصرفي لوښي)                  |                                            |
| hollowware, flatware            | ژور لوښي؛ هوار لوښي                               |                                            |
| earthenware                     | ټیټ‌تودوخې خټین لوښي (earthenware)                | **show English**. Native check.            |
| stoneware                       | سټون‌ویر (stoneware)                              | **show English**. No source; Native check. |
| porcelain                       | چیني (پرسلن)                                      |                                            |
| vitreous, vitrification         | ښیښه‌یي؛ ښیښه‌یي کېدل                             |                                            |
| porous, porosity                | سوري لرونکی؛ سوري‌توب (تخلخل)                     |                                            |
| mature, maturity                | بشپړ پخوالی                                       |                                            |
| plastic, plasticity             | نرم او شکل‌پذیر؛ شکل‌پذیري                        |                                            |
| greenware                       | اومه لوښي (ناپخ)                                  | **show English**.                          |
| leather-hard                    | چرم‌کلک (نیمه‌وچ)                                 | No source; Native check.                   |
| bone dry                        | په بشپړه توګه وچ                                  |                                            |
| bisque (UK: biscuit)            | لومړنی پخون (بیسک)                                | **show English**. No source; Native check. |
| glaze firing (UK: glost firing) | د لعاب پخون                                       | **show English**.                          |
| once-firing (single firing)     | یوځلي پخون                                        | **show English**.                          |
| slip                            | د خټې شیره (اسلېپ)                                |                                            |
| engobe                          | انګوب                                             | No source.                                 |
| underglaze                      | تر لعاب لاندې رنګ                                 |                                            |
| foot                            | د لوښي تل (پایه)                                  |                                            |
| low fire, mid fire, high fire   | ټیټ‌تودوخې پخون؛ منځ‌تودوخې پخون؛ لوړ‌تودوخې پخون |                                            |
| raku                            | راکو                                              |                                            |

### 2.4 Kilns, cones and firing

| English                                                                     | Pashto                                                                       | Notes                                      |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------ |
| electric kiln, gas kiln, manual kiln                                        | برېښنایي بټۍ؛ ګازي بټۍ؛ لاسي بټۍ                                             | Traditional **بټۍ** for kiln.              |
| firing, fire (verb), load                                                   | پخون؛ پخول؛ د بټۍ بار (چینش)                                                 |                                            |
| kiln shelf (shelf)                                                          | د بټۍ تخته (طبقه)                                                            |                                            |
| element                                                                     | د بټۍ برېښنایي سیم (ایلمنټ)                                                  |                                            |
| cone (pyrometric cone)                                                      | پیرومتریک مخروط (مخروط)                                                      | **show English**. No source; Native check. |
| cone number, cone chart                                                     | د مخروط شمېره؛ د مخروطونو جدول                                               |                                            |
| self-supporting, large and small (junior) cones, bars                       | خپل‌ولاړ مخروط؛ غټ او واړه مخروطونه؛ پیرومتریک میلې                          | No source.                                 |
| witness cone                                                                | شاهد مخروط                                                                   | **show English**.                          |
| cone pack                                                                   | د درېیو مخروطونو بنډل                                                        | **show English**.                          |
| guide cone, firing cone, guard cone                                         | لارښود مخروط؛ د پخون مخروط؛ ساتونکی مخروط                                    |                                            |
| heatwork                                                                    | تودوخیز کار                                                                  | **show English**. No source; Native check. |
| heating rate (rate, climb), peak                                            | د تودوخې چټکتیا؛ لوړه تودوخه                                                 |                                            |
| ramp                                                                        | د تودوخې پړاو (رمپ)                                                          | **show English**. No source; Native check. |
| hold (soak)                                                                 | پر تودوخه درېدنه (ساتل)                                                      | **show English**.                          |
| schedule (firing schedule, program, preset, segment)                        | د پخون پروګرام (پروګرام، چمتو تنظیم، برخه)                                   |                                            |
| controller                                                                  | د بټۍ کنټرولر                                                                |                                            |
| cone offset (offset)                                                        | د مخروط سمونه (آفسېټ)                                                        |                                            |
| kiln sitter (Kiln-Sitter, sitter)                                           | میخانیکي بندوونکی (Kiln-Sitter)                                              | **show English**. No source.               |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | حسي میله؛ چنګک؛ وزن؛ خوشې کوونکې تخته؛ د مخروط تکیه‌ګاه؛ نل؛ د تنظیم پیمانه  | No source; Native check.                   |
| limit timer                                                                 | د خوندیتوب ټایمر                                                             |                                            |
| infinite switch (Off, Low, Medium, High)                                    | دوامدار ګرځېدونکی سویچ (Off، Low، Medium، High)                              |                                            |
| pyrometer, thermocouple                                                     | پایرومیټر؛ ترموکوپل                                                          |                                            |
| peephole (spy hole)                                                         | د کتلو سوری                                                                  |                                            |
| vent, downdraft vent, hood vent                                             | د بټۍ هواکش؛ ښکته کشوونکی هواکش؛ د لوګي چترۍ                                 |                                            |
| candling (preheat)                                                          | کراره لومړنۍ تودوخه (رطوبت ایستل)                                            | **show English**.                          |
| burnout                                                                     | د عضوي موادو سوځېدل                                                          |                                            |
| red heat, dull red                                                          | د بټۍ سوروالی؛ تیاره سور                                                     |                                            |
| quartz inversion                                                            | د کوارتز بدلون (انورژن)                                                      | **show English**. No source; Native check. |
| oxidation                                                                   | اکسیډېشن                                                                     | **show English**.                          |
| reduction                                                                   | رېډکشن (بې‌اکسیجنه پخون)                                                     | **show English**. No source; Native check. |
| atmosphere                                                                  | د بټۍ هوا (اتموسفیر)                                                         |                                            |
| drop-and-hold                                                               | ښکته‌کول او ساتل                                                             | **show English**.                          |
| slow cooling (slow cool)                                                    | کرار سوړېدل                                                                  |                                            |
| underfired, overfired                                                       | لږ پخ شوی؛ ډېر پخ شوی                                                        |                                            |
| kiln wash                                                                   | د بټۍ د تختې محافظتي پوښ                                                     |                                            |
| stilt                                                                       | درې‌‌پښې نسوز تکیه‌ګاه                                                       |                                            |
| cookie                                                                      | نسوز زیرانداز (کوکي)                                                         |                                            |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | د Seger مخروطونه؛ د Staffordshire مخروطونه؛ د Bullers حلقې؛ د Holdcroft میلې | Keep proper names.                         |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | ډمپر؛ لومړنۍ هوا؛ دویمه هوا؛ برنر؛ لارښود لمبې؛ بلور                         | Firing-log labels.                         |
| Ox Probe                                                                    | د اکسیجن حسي آله (Ox Probe)                                                  | Firing-log label.                          |
| Draw Tile                                                                   | د نمونې ټایل                                                                 | Firing-log label.                          |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | ډېلټا؛ د تودوخې توپیر؛ پورتني مخروطونه؛ ښکتني مخروطونه                       | Firing-log labels.                         |
| Salt, Soda, Sawdust                                                         | مالګه؛ سوډا؛ بوره (د ارې دوړه)                                               | Firing-log labels. Native check.           |
| Ring {n}                                                                    | حلقه {n}                                                                     | Pyrometric ring reading.                   |

### 2.5 Defects and glaze fit

| English                     | Pashto                               | Notes                                      |
| --------------------------- | ------------------------------------ | ------------------------------------------ |
| glaze fit (fit)             | د لعاب او خټې سمون                   | **show English**.                          |
| defect                      | د لعاب نیمګړتیا                      |                                            |
| crazing (craze)             | شبکه‌يي درزونه (کرېزینګ)             | **show English**. No source; Native check. |
| crackle                     | سینګاري درزونه (کراکل)               |                                            |
| shivering                   | د څنډو توږل کېدل او پرېوتل (شیورینګ) | **show English**. No source; Native check. |
| crawling (crawl)            | د لعاب راټولېدل (کرالینګ)            | **show English**. No source; Native check. |
| pinholing (pinholes)        | د ستنې غوندې سوري                    | **show English**.                          |
| blistering (blisters)       | تڼاکې وهل                            |                                            |
| running (run, runny)        | بهېدل (روانېدل)                      |                                            |
| devitrification             | ناغوښتل شوي کرسټالونه                | **show English**.                          |
| dunting                     | د تودوخې له فشاره چاودل (ډانټینګ)    | **show English**. No source; Native check. |
| leaching (leach, leachable) | د فلزاتو حل کېدل (وتل)               | **show English**.                          |
| specks                      | تور داغونه                           |                                            |
| milky, clouding             | شیده‌یي کېدل؛ خړېدل                  |                                            |
| dry, chalky                 | وچ؛ تباشیري                          |                                            |
| breaks (over edges)         | پر څنډو د رنګ بدلېدل                 |                                            |
| flashing (flash)            | د بړاس رنګ ناسته (فلېشینګ)           |                                            |
| thermal shock               | تودوخیز ټکان                         |                                            |

### 2.6 Making and applying glaze

| English                                | Pashto                                           | Notes                                         |
| -------------------------------------- | ------------------------------------------------ | --------------------------------------------- |
| batch                                  | جوپه (بچ)                                        |                                               |
| batch recipe                           | وزني نسخه                                        |                                               |
| base (base glaze), on top              | بنسټیز لعاب (بنسټ)؛ پر بنسټ سربېره               |                                               |
| percent, parts (parts by weight)       | سلنه؛ برخې (وزني برخې)                           | Keep `%` symbol untouched in figures.         |
| scale (weighing)                       | تله                                              |                                               |
| tare                                   | د تلې صفر کول (تار)                              |                                               |
| slurry                                 | د لعاب شیره                                      | **show English**.                             |
| slake                                  | په اوبو کې لمدول (بې لړلو)                       |                                               |
| sieve (UK also: lawn)                  | چاڼ (غلبېل)                                      |                                               |
| mesh                                   | مش (mesh)                                        | Mesh numbers never translated.                |
| specific gravity (SG)                  | مخصوصه وزن (SG)                                  | **show English**. Dimensionless ratio.        |
| pint weight                            | د پاینټ وزن (امپریال پاینټ)                      |                                               |
| degrees Baumé (°Bé), hydrometer        | د بومې درجه (°Bé)؛ هایډرومیټر                    |                                               |
| density (glaze density)                | د لعاب کثافت (ټینګوالی)                          |                                               |
| thixotropy (thixotropic, gelled)       | تیکسوټروپي (په ولاړ حالت کې جېل کېدل)            | **show English**. No source.                  |
| flocculant (flocculate)                | ټینګوونکی (فلوکولانټ)                            | **show English**. No source.                  |
| deflocculant                           | نري کوونکی (ډي‌فلوکولانټ)                        | **show English**. No source.                  |
| Epsom salts                            | ایپسم مالګه (مګنیزیم سلفېټ)                      |                                               |
| CMC gum (gum, binder, brushing medium) | CMC صمغ (نښلوونکی)                               | Keep CMC.                                     |
| suspension, settle, hard-panning       | معلق پاتې کېدل؛ ته‌ناست؛ د سطل په تل کې کلک کېدل |                                               |
| dipping, pouring, brushing, spraying   | ډوبول؛ تویول؛ برس وهل؛ شیندل (اسپرې)             |                                               |
| coat (coating)                         | پوښ (پرتله / قات)                                |                                               |
| wax resist                             | مقاوم موم (وکس رېزېسټ)                           | **show English**.                             |
| test tile                              | آزمایښتي ټایل                                    | **show English**.                             |
| line blend                             | خطي ترکیب (آزمایښت)                              | **show English**.                             |
| triaxial blend                         | درې‌اړخیز (مثلثي) ترکیب                          |                                               |
| lot number                             | د جوړولو لړۍ شمېره (Lot)                         |                                               |
| technical data sheet (TDS)             | د تخنیکي معلوماتو پاڼه (TDS)                     | Distinct from د خوندیتوب معلوماتو پاڼه (SDS). |

### 2.7 Health and safety

| English                                                | Pashto                                                     | Notes                                                                                                |
| ------------------------------------------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| dust                                                   | دوړې (ګرد)                                                 |                                                                                                      |
| respirable crystalline silica (RCS)                    | تنفس کېدونکی کرسټالي سیلیس (RCS)                           | **show English**. No Afghan statutory OEL.                                                           |
| crystalline silica, amorphous silica, cristobalite     | کرسټالي سیلیس؛ آمورف سیلیس؛ کرسټوبالایټ                    |                                                                                                      |
| silicosis, COPD                                        | سیلیکوزیس؛ COPD                                            | Keep COPD.                                                                                           |
| exposure limit, action level                           | د کاري چاپېریال د تماس حد؛ د اقدام کچه                     |                                                                                                      |
| respirator                                             | معیاري تنفسي ماسک (رسپیراتور)                              | Not د مصنوعي تنفس ماشین.                                                                             |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                              | Never translated.                                                                                    |
| half mask, powered respirator (PAPR)                   | نیم‌ماسک؛ برېښنایي تنفسي ماسک (PAPR)                       |                                                                                                      |
| fit test                                               | د ماسک د برابرۍ آزمایش                                     |                                                                                                      |
| HEPA vacuum (dust Class M)                             | HEPA برېښنایي جارو (د دوړو کچه Class M)                    | Keep HEPA and Class M.                                                                               |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | لوند پاکول؛ وچه جارو وهل                                   |                                                                                                      |
| local exhaust ventilation (LEV)                        | سیمه‌ییز هواکش (LEV)                                       | **show English**.                                                                                    |
| make-up air                                            | تازه بدله هوا                                              |                                                                                                      |
| spray booth (water-backed booth), overspray            | د شیندلو خونه (بوث)؛ سرګردانه شیندل شوې ذرې                |                                                                                                      |
| fumes (kiln fumes)                                     | د بټۍ لوګی او بخارونه                                      |                                                                                                      |
| carbon monoxide (CO), CO alarm                         | کاربن مونو اکسید (CO)؛ د CO خبرداری آله                    |                                                                                                      |
| metal fume fever, manganism                            | د فلزاتو د بخار تبه؛ د منګنیز اوږدمهاله مسمومیت (منګانیزم) |                                                                                                      |
| safety data sheet (SDS; older: MSDS)                   | د خوندیتوب معلوماتو پاڼه (SDS)                             | No source; Native check.                                                                             |
| GHS, pictogram, signal word, hazard statement          | GHS؛ د خطر نښان؛ د خبرداري کلمه؛ د خطر بیان                | No official Pashto GHS wording; Native check.                                                        |
| Not classified                                         | ډلبندي شوی نه دی                                           |                                                                                                      |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | د IARC ډله 1، 2A، 2B، 3 (سرطان‌زا)                         | Keep IARC and group numbers.                                                                         |
| toxic, harmful                                         | زهرجن؛ زیانمن                                              | Keep hazard levels distinct.                                                                         |
| soluble, insoluble, slightly soluble                   | حل کېدونکی؛ نه حل کېدونکی؛ لږ حل کېدونکی                   |                                                                                                      |
| swallow (ingestion), breathe in (inhalation)           | تېرول (خوړل)؛ تنفس کول                                     |                                                                                                      |
| acute, chronic                                         | شدید (چټک)؛ اوږدمهاله (مزمن)                               |                                                                                                      |
| poison centre (poison line, poison control)            | د زهرو د معلوماتو مرکز (د زهرو کرښه)                       | Afghanistan (`AF`): no standalone line; acute poisoning goes via hospital emergency / `102` / `119`. |
| blood lead test, blood lead reference value            | د وینې د سرب آزمایش؛ د وینې د سرب معیاري کچه               |                                                                                                      |
| lead-free (leadless)                                   | بې‌سربه                                                    |                                                                                                      |
| food safe (food-safe)                                  | د خوړو لپاره خوندي                                         | **show English**.                                                                                    |
| leach test (laboratory leach test, metal release test) | د فلزاتو د وتلو لابراتواري آزمایش                          |                                                                                                      |
| liner glaze                                            | د ننه خوندي لعاب (آستري لعاب)                              | **show English**.                                                                                    |
| contact dermatitis, barrier cream                      | د پوستکي حساسیت (تماسي التهاب)؛ محافظتي کریم               |                                                                                                      |
| infrared (IR), IR-rated welding glasses, shade 3       | انفرارېډ (IR)؛ د IR ضد وېلډینګ عینکې (درجه 3)              | No source; Native check.                                                                             |
| combustible, clearance, dedicated circuit              | اور اخیستونکی؛ خوندي واټن؛ ځانګړې برېښنایي کرښه            |                                                                                                      |

### 2.8 The app's own words

| English                                                                                | Pashto                                                                                | Notes                                |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------ |
| recipe (Recipes)                                                                       | نسخه (نسخې)                                                                           | Glaze recipe.                        |
| studio notebook (notebook)                                                             | د کارځای کتابچه (د یادداشت کتابچه)                                                    |                                      |
| material (Materials)                                                                   | ماده (خام مواد)                                                                       |                                      |
| My materials                                                                           | زما مواد                                                                              |                                      |
| Standard (standard materials)                                                          | معیاري (معیاري مواد)                                                                  |                                      |
| library                                                                                | د موادو کتابتون                                                                       | Built-in list of standard materials. |
| additive (Additives)                                                                   | اضافي ماده (اضافي مواد)                                                               |                                      |
| amount (Amount)                                                                        | اندازه                                                                                |                                      |
| Share                                                                                  | برخه (%)                                                                              | % of batch, not sharing with others. |
| To percent, To parts, Scale to a batch, Scale                                          | سلنې ته اړول؛ برخو ته اړول؛ جوپې ته برابرول؛ کچه بدلول                                |                                      |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | د جوپې اندازه؛ د تللو لست؛ په لوښي کې تلل؛ تلل؛ وتلل شو؛ پرله‌پسې مجموعه؛ ټوله مجموعه | Native check.                        |
| Unity formula (Unity)                                                                  | د سگر فرمول / واحد فرمول (واحد)                                                       |                                      |
| Wildcards                                                                              | نور اکسیدونه                                                                          | Colorants/opacifiers column.         |
| Compare                                                                                | پرتله کول                                                                             |                                      |
| Save, Save and add next recipe, Save as a copy, Print                                  | خوندي کول؛ خوندي کول او بله نسخه ورزیاتول؛ د کاپي په توګه خوندي کول؛ چاپ              |                                      |
| swap (Try modern materials and compare, Undo the swap)                                 | بدلول (نوي مواد ازمویل او پرتله کول؛ بدلون بېرته ګرځول)                               |                                      |
| like for like, gram for gram, one for one, pound for pound                             | یو پر بل؛ ګرام پر ګرام؛ یو پر یو؛ پونډ پر پونډ                                        |                                      |
| Suggest amounts and compare                                                            | اندازې وړاندیز کول او پرتله کول                                                       |                                      |
| Replace lead (Replace lead and compare)                                                | سرب بدلول (سرب بدلول او پرتله کول)                                                    |                                      |
| Match with what I have (Match and compare)                                             | له شته موادو سره برابرول (برابرول او پرتله کول)                                       |                                      |
| materials on hand (the shelf)                                                          | په لاس کې شته مواد (د موادو المارۍ)                                                   |                                      |
| Materials to try, Must use                                                             | د ازمویلو مواد؛ باید وکارول شي                                                        |                                      |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | پرېږدئ؛ ډېره اندازه اجازه ده؛ ورزیاتول؛ پر ځای یې وکاروئ؛ بیا یې محاسبه کړئ؛ مهم ټکي  |                                      |
| Discontinued, Hard to get, Historical                                                  | تولید بند شوی؛ کم‌موندل؛ تاریخي                                                       |                                      |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | بدیل وکاروئ؛ ورته؛ د دې پر ځای؛ نور نومونه؛ جوړونکی؛ خطرونه                           |                                      |
| Kind (All kinds)                                                                       | ډول (ټول ډولونه)                                                                      |                                      |
| Sold in, Where you work                                                                | پلورل کېږي په؛ ستاسو د کار ځای                                                        |                                      |
| Firing logs (firing record)                                                            | د پخونې ثبتونه (د پخونې راپور)                                                        |                                      |
| field, row                                                                             | خانه (ستون)؛ قطار                                                                     |                                      |
| trial (Your trial, Try it now, Discard trial)                                          | آزموینې دوره (ستاسو آزموینې دوره؛ اوس یې وازمویئ؛ آزموینې دوره لرې کول)               | Never «مېلمه» (guest).               |
| Typing amounts                                                                         | د اندازو لیکل                                                                         |                                      |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | پخون (د Orton مخروطونو له مخې؛ د تودوخې له مخې، لکه د بټۍ د کنټرولر پروګرام)          |                                      |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | د لعاب کثافت (مخصوصه وزن؛ د بومې درجه؛ د پاینټ وزن)                                   |                                      |
| Light or dark, Colors                                                                  | روښانه یا تیاره؛ رنګونه                                                               |                                      |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | د جوپې وزنونه (ګرام؛ پونډ او اونس)؛ پر چاپ شویو پاڼو ګرام                             |                                      |
| Lead (Off, On, Turn lead on, Keep it off)                                              | سرب (بند؛ فعال؛ سرب فعالول؛ بند ساتل)                                                 |                                      |
| English terms (Show the English after key terms)                                       | انګلیسي اصطلاحات (تر مهمو اصطلاحاتو وروسته انګلیسي ښودل)                              |                                      |
| Translation notice (About this translation, Suggest a correction, Read the English)    | د ژباړې یادداشت (د دې ژباړې په اړه؛ سمون وړاندیز کول؛ انګلیسي متن لوستل)              |                                      |
| Trash                                                                                  | کثافاتو سطل (چټلیو سطل)                                                               |                                      |
| Remove (Yes, remove), Delete my account                                                | لرې کول (هو، لرې یې کړئ)؛ زما حساب پاکول                                              |                                      |

### 2.9 Signing in

| English           | Pashto                  | Notes               |
| ----------------- | ----------------------- | ------------------- |
| two-step sign-in  | دوه‌پړاویز ننوتل        | Standard UI.        |
| authenticator app | د تصدیق اپلیکېشن        | Standard UI.        |
| setup key         | د تنظیم کیلي            | Standard UI.        |
| QR code           | QR کوډ                  | Standard UI.        |
| passkey           | د ننوتلو کیلي (Passkey) | Native check.       |
| recovery code     | د بېرته راګرځولو کوډ    | Standard UI.        |
| security key      | امنیتي کیلي             | Standard UI.        |
| sign in           | ننوتل                   | Standard UI.        |
| sign out          | وتل                     | Standard UI.        |
| account           | حساب                    | Standard UI.        |
| password          | پټنوم (پاسورډ)          | Standard Pashto UI. |
| trusted device    | باوري وسیله             | Standard UI.        |

### 2.10 Additional technical and UI terms

| English                                     | Pashto                                                       | Notes            |
| ------------------------------------------- | ------------------------------------------------------------ | ---------------- |
| Stull chart                                 | د Stull چارت (نمودار)                                        | UI & guides.     |
| molar mass                                  | مولر کتله                                                    | Chemistry.       |
| phosphorus, zirconium, antimony, fluorine   | فاسفورس؛ زیرکونیم؛ انټیموني؛ فلورین                          | Elements.        |
| borosilicate, biaxial                       | بوروسیلیکېټ؛ دوه‌محوره                                       | Recipe/blends.   |
| pit (firing process)                        | په کنده کې پخون                                              | Process label.   |
| workbench, guided steps (form layout)       | د کار مېز؛ لارښود شوي پړاوونه                                | Recipe UI.       |
| mix ticket                                  | د ګډولو ټکټ (پاڼه)                                           | Batch printout.  |
| dry-footing, wadding                        | د لوښي تل بې‌لعابه پرېښودل؛ نسوز خمیر لاندې ایښودل (wadding) | Firing/records.  |
| mirror test, bending face                   | د هندارې آزمایش؛ د کږېدو مخ                                  | Firing guide.    |
| shrinkage, water absorption                 | راټولېدنه (انقباض)؛ د اوبو جذب                               | Teaching guide.  |
| alkaline earths                             | قلیایي خاورین فلزات                                          | Glazing basics.  |
| cristobalite inversion                      | د کرسټوبالایټ بدلون                                          | Firing/basics.   |
| inhalable fraction, nuisance dust           | تنفس کېدونکې برخه؛ مزاحمې دوړې                               | Safety/records.  |
| sensory/respiratory sensitiser              | حسي او تنفسي حساسیت راوړونکی                                 | Safety/records.  |
| stannosis, skeletal fluorosis               | ستانوزیس؛ هډوکیز فلوروزیس                                    | Health hazards.  |
| access token, connected app, pending change | د لاسرسي ټوکن؛ نښلول شوی اپلیکېشن؛ په تمه بدلون              | Account/apps UI. |

---

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **انچ** and **فټ**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside د سگر فرمول; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                    | Pashto                                  | Note                                                                 |
| ------------------------------------------ | --------------------------------------- | -------------------------------------------------------------------- |
| fired at cone (data sheet)                 | پر مخروط پخ شوی                         | Not د پخون مخروط (the firing cone of a cone pack). Native check.     |
| water of plasticity                        | د شکل‌پذیرۍ اوبه                        | As the clay file already writes it.                                  |
| finer than 1 µm                            | تر 1 µm نرۍ ذرې                         | Particle-size heading. Native check.                                 |
| particle size                              | د ذرو کچه                               | As the root file's meta text.                                        |
| dry strength                               | د وچ حالت پیاوړتیا                      | As the records.                                                      |
| density of the solids                      | د جامدو موادو کثافت                     | In g/cm³; not مخصوصه وزن (SG).                                       |
| terra cotta, red earthenware               | ټېراکوټا؛ سور ټیټ‌تودوخې خټین لوښی      | The clay guide writes ټېراکوټا (سره خټه). Native check.              |
| white earthenware                          | سپین ټیټ‌تودوخې خټین لوښی               | As the clay guide.                                                   |
| flameware                                  | اورزغم لوښی                             | As the records (اورزغمو لوښو). Native check.                         |
| paper clay                                 | کاغذی خټه                               | No source. Native check.                                             |
| throwing                                   | چرخ‌کاری                                | As the clay file and guide.                                          |
| handbuilding                               | په لاس جوړونه                           | No source. Native check.                                             |
| slip casting                               | د شیرې ریخته‌ګری                        | Casting slip is د ریخته‌ګرۍ شیره (clay file). Native check.          |
| pressing                                   | پرس کول                                 | No source. Native check.                                             |
| jiggering, jollying                        | په جیګر شکل ورکول؛ په جولی شکل ورکول    | No source. Native check.                                             |
| extruding (extrusion)                      | اکستروژن                                | The clay guide and records now write it too. Native check.           |
| sculpture                                  | مجسمه‌جوړونه                            | As the records.                                                      |
| terra sigillata                            | ټېرا سیګیلاټا                           | No source. Native check.                                             |
| fire clay                                  | نسوز خټه                                | As the records.                                                      |
| stoneware clay, earthenware clay, red clay | سټون‌ویر خټه؛ د ټیټ‌تودوخې خټه؛ سره خټه | As the records.                                                      |
| plasticizer                                | شکل‌پذیروونکی                           | As the chemistry file.                                               |
| grog, molochite                            | شاموټ؛ مولوکایټ                         | The clay file writes شاموټ (ګراګ). Native check.                     |
| kyanite, pyrophyllite                      | کیانایټ؛ پایروفیلایټ                    | As the records.                                                      |
| pressure cooker, autoclave                 | د بخار دېګ (پرېشر ککر)؛ اوټوکلیو        | The clay guide writes اوټوکلیو. Native check.                        |
| glaze-body bend test (GBBT)                | د لعاب او خټې د کږېدو آزمایش (GBBT)     | Keep GBBT. Native check.                                             |
| passed, crazed, shivered (fit results)     | بریالۍ؛ درز لرونکې؛ توږل شوې            | Feminine, agreeing with پایله; the clay guide's words. Native check. |
