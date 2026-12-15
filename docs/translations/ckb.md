# کوردیی ناوەندی (سۆرانی): ڕێبەری شێواز و فەرهەنگۆک (ckb)

For translating Glazecalc into Sorani Kurdish (`ckb`), in standard written Sorani (Arabic-based Kurdish alphabet, right to left) for potters in Iraq and Iran (`IQ`, `IR`, regions to be added). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Sorani message and guide follows this page: one Sorani word for one thing. Terms come from Sorani Wikipedia articles on ceramics and materials, Sorani craft and dictionary summaries, and Sorani software UI conventions where attested. Because Sorani has almost no published online glaze-chemistry or kiln-controller glossary, unattested technical terms keep English (**show English**) or are marked **No source** and **Native check** for a Sorani-speaking potter to review before release.

Main sources, cited below by short name (all read 2026-11-28 via search summaries unless noted):

- **ckb.wikipedia**: Sorani Wikipedia articles [سێرامیک](https://ckb.wikipedia.org/wiki/%D8%B3%DB%8E%D8%B1%D8%A7%D9%85%DB%8C%DA%A9), [گۆزە](https://ckb.wikipedia.org/wiki/%DA%AF%DB%86%D8%B2%DB%95), [سیلیکا](https://ckb.wikipedia.org/wiki/%D8%B3%DB%8C%D9%84%DB%8C%DA%A9%D8%A7): سێرامیک، گۆزە، قوڕ (گڵکاری)، سیلیکا.
- **Sorani craft / Ferheng**: Sorani pottery summary and [ferheng.info](https://www.ferheng.info/): گڵکاری، گڵەیز (ڕووپۆش / شووشەبەند)، فڕن / فڕنی گڵکاری، فەخفوری، گەرمی، کارگەی گڵکاری.
- **Sorani UI**: Sorani software localisation usage (Apple/community UI strings): «پاشەکەوتکردن»، «چوونەژوورەوە».
- **CLDR**: Node 24 (`ICU` / `CLDR 48`) verified on 2026-11-28: `Intl.PluralRules('ckb')` gives `['one', 'other']` (`one` = 1 only; `other` = 0, 2+, 1.5), `arab` digits (`١٢٬٣٤٥٫٦`), decimal mark `٫` (`decimalPoint('ckb') === true`), date format `١٤ی تشرینی یەکەمی ٢٠٢٦`.

Not reached: print editions of Kurdish Academy of Language (Hewlêr) science dictionaries, KRG school chemistry textbooks in Sorani, Iraqi/KRG occupational safety or food-contact regulations in Sorani, and a Microsoft or Google Sorani localization style guide (none published). `IQ` and `IR` region data are not yet built in `lib/regions/`. All unattested rows are marked **No source** and **Native check**.

## 1. Style sheet

### Script, letters, direction and digits

- **Sorani Arabic-based alphabet**, right to left (`dir: 'rtl'`), Unicode NFC. Use Sorani's own letters strictly:
  - Kurdish **`ی`** (`U+06CC`), never Arabic `ي` (`U+064A`) or dotless `ى` (`U+0649`) for the consonant/vowel `y`/`î`;
  - Kurdish **`ک`** (`U+06A9`), never Arabic `ك` (`U+0643`);
  - Sorani vowel **`ە`** (`U+06D5`) at the end or middle of words (`وشە`, `گڵکارییە`), never Arabic `ة` (`U+0629`) or consonant `ه` (`U+0647`) for the vowel `/ɛ/`;
  - Sorani consonant **`ه`** (`U+0647`) only for `/h/` (`هەموو`, `هێڵ`);
  - Sorani letters **`پ چ ژ گ ڤ ڕ ڵ ۆ ێ وو`** as spelled in standard Sorani orthography (`ڕ` U+0695 for rolled r, `ڵ` U+06B5 for dark l, `ۆ` U+06C6, `ێ` U+06CE, `ڤ` U+06A4).
- **Embedded LTR**: oxide formulas (`SiO₂`, `Al₂O₃`), trade names (`Orton`, `Ferro 3134`), and units (`°C`, `g`, `mg/m³`) keep their LTR order inside RTL prose.
- **Digits (CRITICAL)**: translations ALWAYS write **ASCII `0–9`** (never Arabic-Indic `٠–٩` or Extended Arabic-Indic `۰–۹` — `checkDigits` rejects non-ASCII digits in translation files). At runtime, `lib/regions/languages.js` (`textDigits: true`) and `lib/regions/index.js` (`DIGITS.ckb = { usual: 'arab', native: 'arab' }`) automatically render formatted numbers and text digits in Arabic-Indic (`٠–٩`) by default unless the reader chooses `0–9` in Settings.
- **Fonts**: `client/styles.scss` currently has no `ckb` entry in `$gc-script-fonts` (falls back to system fonts); before `ckb` goes live, configure a clean Naskh Arabic/Kurdish font stack (`Noto Naskh Arabic`, `Segoe UI`, `Geeza Pro` — never Nastaliq, which lacks Sorani letters or crops tall marks).

### Register

Polite, direct **ئێوە** (second-person plural/polite) or impersonal phrasing in explanations and notices, and standard verbal nouns or polite imperatives in commands («پاشەکەوتکردن» for buttons, «گڵەیزەکە دوو جار لە بێژنگ بدەن» for guide steps).

- **Buttons and menu commands**: **verbal noun** (مصدر / چاوگ, as Sorani UI strings write «پاشەکەوتکردن», «چوونەژوورەوە», «چاپکردن», «بەراوردکردن», «سڕینەوە», «پاشگەزبوونەوە»). **Native check**.
- **Errors**: plain impersonal statements («ڕێچەتەکە نەدۆزرایەوە.», «گۆڕانکارییەکان پاشەکەوت نەکران. تکایە دووبارە هەوڵ بدەنەوە.»).
- **Notices**: «پاشەکەوت کرا: …», «ئەم کردارە ناگەڕێتەوە.»
- **Should, must, may**: keep them distinct. "must" → **پێویستە** / **دەبێت** («دەبێت تاقی بکرێتەوە»); "must not" → **نابێت** / **قەدەغەیە**; "should" → **باشترە** / **پێشنیار دەکرێت** (do not turn "should" into `دەبێت`); "may" (possibility/hazard) → **لەوانەیە** / **دەکرێت** («لەوانەیە کورتزی وردی تێدا بێت»); "may" (permission) → **دەتوانن** / **دەکرێت**. "must be tested" means the test must be performed («دەبێت تاقیکردنەوەی بۆ بکرێت»), not passed. "some" (some fine quartz) → **هەندێک** (keeping the hazard sense without minimizing it).

### Buttons, menus, headings, labels and tabs

- **Buttons**: verbal noun («پاشەکەوتکردن», «پاشەکەوتکردن وەک کۆپی», «چاپکردن», «بەراوردکردن», «پاشگەزبوونەوە»).
- **Headings, tabs, menus, page titles**: noun or noun phrase («ڕێچەتەکان», «ماددە خاوەکان», «ڕێکخستنەکان», «تۆمارەکانی سووتاندن», «ڕێبەرەکان»).
- **Field labels**: noun phrase with Latin colon `:` («ناوی ماددەکە:»).
- **Confirmations**: «پاشەکەوت کرا: …».

### Capitalisation

Sorani Kurdish Arabic script has no uppercase/lowercase distinction. Embedded Latin names, trade names, chemical formulas, and abbreviations keep their English capitalisation (`UMF`, `SG`, `LOI`, `Orton`, `Seger`, `Glazecalc`, `N95`, `FFP2`, `HEPA`).

### Punctuation

- **Sentence end**: full stop `.` (no space before it; standard in Sorani publishing, distinct from Urdu/Sindhi `۔`).
- **Arabic-script punctuation**: Arabic comma **`،`** (U+060C), Arabic semicolon **`؛`** (U+061B), Arabic question mark **`؟`** (U+061F); Latin colon `:` in labels and ratios.
- **Quotation marks**: `«…»` or `“…”` consistently (keep quotes around `«شینی بۆرۆن»` for `"boron blue"`). Never wrap UI button names in quotes unnecessarily.
- **Dashes and ranges**: en dash `–` without spaces between figures (`1222–1240 °C`, `قوچەک 06–04`, `1–3%`); spaced en dash `–` inside sentences.
- **Apostrophes**: none in Sorani text; write straight `''` only where README requires (before `{`, `}` or `#`, and in `safety`, `regions`, `records`).
- **Ezafe (`-ی`, `-ە`) and suffixes with placeholders**: never attach Kurdish suffixes or prepositions directly onto `{name}`, `{region}`, `{count}`, or trade names (`{name}ەکە` or `لە{name}` is forbidden). Place a generic Sorani noun before the placeholder or trade name: `ڕێچەتەی {name}`, `بۆ هەرێمی {region}`, `فریتی Ferro 3134`. Never call `{region}` a country (`وڵات`): always say **هەرێم** (Hong Kong is a region, not a country).

### Numbers and units

- **Digits**: write **ASCII `0–9`** in all translation files (`1.5`, `12,500 g`, `1222 °C`, `20:00`). Never write `٠–٩` or `۰–۹` in translation files (the app formats Arabic-Indic digits via `textDigits: true` and `DIGITS.ckb` at runtime).
- **Decimal separator**: point `.` in translation files (`1.5`, `0.01 g`, `1.45` — `scripts/i18n-check.mjs` `decimalPoint('ckb')` is `true` because CLDR's `٫` matches the point branch). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: comma `,` for five digits and more (`12,500 g`); four-digit temperatures ungrouped (`1222 °C`, `1000 g`).
- **Units and %**: keep international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`), with a space before the unit (`100 g`, `1222 °C`). Write `5%` with no space before `%`.
- **Inches and feet**: **ئینچ** and **پێ**, with metric figure in brackets as in English (`2 ئینچ (51 mm)` — **Native check**).
- **Dates**: `14 تشرینی یەکەمی 2026` (ASCII digits in translations; day, month name, year; Gregorian calendar, matching CLDR month names).
- **Time**: 24-hour clock (`20:00`). "8pm" → `20:00`; "8 to 5" → `8 تا 17` or `08:00–17:00`.

### Plural forms

CLDR in Node 24 (`Intl.PluralRules('ckb')`) gives Sorani two cardinal categories: `one` and `other`.

| Category | Numbers            | Example                    |
| -------- | ------------------ | -------------------------- |
| `one`    | 1                  | 1 ماددە، 1 ڕێچەتە          |
| `other`  | 0, 2+, 1.5, 1000 … | 0 ماددە، 2 ماددە، 5 ڕێچەتە |

In Sorani, a noun after a cardinal number stays in the **singular** (`1 ماددە`, `2 ماددە`, `5 ماددە`; never add `-ان` / `-ەکان` after a number). Write both `one` and `other` in every ICU plural message, keeping `=0 {…}` where English has it:
`{count, plural, one {# ماددە} other {# ماددە}}`.

### Cones

No Sorani pottery source with cone terms was found. Use **قوچەکی پیرۆمەتری (قوچەک)** (`Orton قوچەکی`) or keep English `Orton` (**show English**; **Native check**).

- Keep leading zeros intact: `قوچەکی 06`, `قوچەکی 6`, `قوچەکی 04`; `Orton قوچەکی 6`.
- **One number hotter / cooler**: `یەک ژمارە گەرمتر` / `یەک ژمارە ساردتر` (قوچەکی 05 لە قوچەکی 04 ساردترە). Never say `بەرزتر` (higher) or `نزمتر` (lower) for cone numbers.
- **SK cones**: `قوچەکی SK 6a`, `قوچەکەکانی SK` (JIS R 8101); never convert SK to Orton or call Orton cones `Seger`. **قوچەکەکانی Seger** only where English names European Seger cones.

### The unity formula

**فۆرمولای سێگەر (UMF)** or **فۆرمولای یەکێتی (UMF)** — **No source; Native check**. Use **فۆرمولای یەکێتی (UMF)** (short: **فۆرمولای یەکێتی** / **یەکێتی:**) with **Seger** noted at first mention on a page. Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Sorani Kurdish has no grammatical gender in nouns, pronouns, or verbs (`ئەو` and `ئێوە` cover all speakers equally). Use polite plural **ئێوە** and plural nouns (`گڵکارەکان`, `بەکارهێنەران`) naturally.

### The reader in the guides

Address the potter in short, clear sentences using polite second-person plural imperative («گڵەیزەکە دوو جار لە بێژنگی 80 mesh بدەن.») or impersonal `دەکرێت` / `پێویستە`. Keep all `{#id}`, `{{…}}`, callout tags, and table rows intact.

### The app's feature names

Keep exact UI names from section 2.8 without quotes. The app's five guides are **ڕێبەر** (e.g., `ڕێبەری [سووتاندنی فڕنی سادە]`). A kiln's or controller's own manual is **کتێبچەی ڕێنمایی** (or **دەفتەری بەکارهێنان**). Never use **ڕێبەر** for a kiln's manual.

### EU law

Iraq and Iran (`IQ`, `IR`) are not EU member states and their region data is not built in `lib/regions/` yet (do not hardcode unverified emergency or poison numbers). Where English names EU directives (`Directive 84/500/EEC`, `Directive (EU) 2017/2398`, `CLP Regulation (EC) No 1272/2008`), describe them plainly in Sorani and keep the numbers exact: `ڕێنمایی یەکێتیی ئەورووپا 84/500/EEC`, `ڕێنمایی CLP (EC) No 1272/2008`.

### Pitfalls

- **Glaze vs enamel vs varnish**: **گڵەیز** (glaze, attested in Sorani craft summary: `گڵەیز - ڕووپۆش / شووشەبەند`; **show English**). Never **مینا** (enamel on metal) or **وارنیش** (varnish).
- **Frit vs flux**: **فریت (frit)** (factory glass) vs **توانەوەدەر / فلەکس (flux)** (melting oxide). Both **No source; Native check**.
- **Kiln vs oven**: **فڕنی گڵکاری / فڕن** (kiln, Sorani craft summary) vs **تەنوور / فڕنی نان** (bread/kitchen oven).
- **Bisque vs raw**: **سووتاندنی یەکەم (بیسک)** (**show English**) vs **خاو / نەسووتێنراو** (raw, unfired).
- **Earthenware, stoneware, porcelain, china clay**: **گڵینەی کەم-گەرمی (earthenware)** (**show English**), **ستۆنوێر (stoneware)** (**show English**), **فەخفوری / پۆرسەلین** (porcelain, ferheng.info). "China clay" is **کاۆلین (گڵی سپی)**, never the country چین.
- **Whiting vs lime**: **کالیسیۆم کاربۆنەیت / تەباشیر (whiting)** (**show English**) vs **قسڵ / ئاهەک** (lime, CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **سیلیکا (SiO₂)** (ckb.wikipedia) vs **سیلیکۆن (element Si)** vs **سیلیکۆن لاستیک** (silicone rubber). Keep `SiO₂` distinct.
- **Respirator vs ventilator**: **دەمامکی هەناسەدان (respirator)** vs **ئامێری هەناسەدانی دەستکرد (ventilator)** / **هەواگۆڕکێ** (fan).
- **Leach test**: **تاقیکردنەوەی دەرچوونی کانزاکان (leach test)** — covers all metals released into food/acid, not only lead and cadmium.
- **Specific gravity (SG)**: **کێشی تایبەتی (SG)** (**show English**, dimensionless ratio such as `1.45`, never density in kg/m³ or g/L). `guides.density.sg` writes `کێشی تایبەتی {value}`.

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Sorani Kurdish                               | Notes                                                         |
| -------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------- |
| glaze                                        | گڵەیز (شووشەبەند)                            | **show English**. Sorani craft («گڵەیز»). Native check.       |
| glass former                                 | دروستکەری شووشە (glass former)               | **show English**. No source. Native check.                    |
| flux                                         | توانەوەدەر (flux)                            | **show English**. No source. Native check.                    |
| stabilizer                                   | جێگیرکەر (stabilizer)                        | **show English**. No source. Native check.                    |
| oxide                                        | ئۆکساید                                      | Standard Kurdish chemistry. Native check.                     |
| R₂O and RO                                   | R₂O و RO                                     | Symbols never translated.                                     |
| alkali, alkaline                             | ئەلکالی؛ ئەلکالینی                           | No source. Native check.                                      |
| unity molecular formula (UMF)                | فۆرمولای یەکێتی (UMF / سێگەر)                | **show English**. No source. Native check.                    |
| unity                                        | یەکێتی                                       | No source. Native check.                                      |
| limit formula (target formula)               | فۆرمولای سنوور (فۆرمولای ئامانج)             | **show English**. No source; not a legal limit. Native check. |
| silica to alumina ratio                      | ڕێژەی سیلیکا بۆ ئەلومینا                     | **show English**. No source. Native check.                    |
| flux balance                                 | هاوسەنگیی توانەوەدەرەکان                     | No source. Native check.                                      |
| oxide analysis (analysis, chemical analysis) | شیکاریی ئۆکسایدەکان (شیکاریی کیمیایی)        | No source. Native check.                                      |
| formula (raw formula, fired)                 | فۆرمولا (فۆرمولای خاو، فۆرمولای سووتاو)      | No source. Native check.                                      |
| loss on ignition (LOI)                       | ونبوون لە سووتاندندا (LOI)                   | **show English**. No source. Native check.                    |
| mole                                         | مۆڵ                                          | Standard SI unit.                                             |
| molecular weight                             | کێشی مۆلیکیولی                               | No source. Native check.                                      |
| equivalent weight, fired weight              | کێشی هاوتا؛ کێشی دوای سووتاندن               | No source. Native check.                                      |
| melt (noun)                                  | تواوە                                        | No source. Native check.                                      |
| thermal expansion (expansion)                | کشانی گەرمی (thermal expansion)              | **show English**. No source. Native check.                    |
| stiff, fluid, runny (viscosity)              | خەست؛ ڕەوان؛ شل (لێکچوون / ویسکۆزیتی)        | No source. Native check.                                      |
| raw, fired                                   | خاو؛ سووتاو                                  | Sorani craft («خاو»).                                         |
| gloss, satin, matte                          | بریقەدار؛ ساتن؛ مات (بێ بریقە)               | No source. Native check.                                      |
| opaque, transparent, translucent, clear      | لێڵ (ناڕوون)؛ ڕوون؛ نیمچەڕوون؛ ڕوونی بێ ڕەنگ | No source. Native check.                                      |
| stable, durable                              | جێگیر؛ بەردەوام (خۆڕاگر)                     | No source. Native check.                                      |
| crystals, crystalline                        | کریستاڵ؛ کریستاڵی                            | No source. Native check.                                      |
| boron blue                                   | «شینی بۆرۆن»                                 | Keep quotes. No source. Native check.                         |
| celadon                                      | سێلادۆن (celadon)                            | No source. Native check.                                      |
| tenmoku (temmoku)                            | tenmoku                                      | Kept as Japanese loanword.                                    |

### 2.2 Materials and oxides

| English                                           | Sorani Kurdish                                  | Notes                                               |
| ------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| silica (SiO₂)                                     | سیلیکا (SiO₂)                                   | **show English**. ckb.wikipedia («سیلیکا»).         |
| alumina (Al₂O₃)                                   | ئەلومینا (Al₂O₃)                                | No source. Native check.                            |
| boron (B₂O₃)                                      | بۆرۆن (B₂O₃)                                    | No source. Native check.                            |
| potash (K₂O)                                      | پۆتاش (ئۆکسایدی پۆتاسیۆم، K₂O)                  | **show English**. No source. Native check.          |
| soda (Na₂O)                                       | سۆدا (ئۆکسایدی سۆدیۆم، Na₂O)                    | **show English**. No source. Native check.          |
| lithium (Li₂O)                                    | لیسیۆم (Li₂O)                                   | No source. Native check.                            |
| calcium, lime (CaO)                               | کالیسیۆم؛ ئۆکسایدی کالیسیۆم (CaO)               | Avoid «قسڵ» alone for CaO. Native check.            |
| magnesium, magnesia (MgO)                         | مەگنیسیۆم؛ مەگنیزیا (MgO)                       | No source. Native check.                            |
| barium (BaO), barium carbonate                    | باریۆم (BaO)؛ باریۆم کاربۆنەیت                  | No source. Native check.                            |
| strontium (SrO)                                   | سترۆنشیۆم (SrO)                                 | No source. Native check.                            |
| zinc (ZnO), zinc oxide                            | زینک (ZnO)؛ ئۆکسایدی زینک                       | No source. Native check.                            |
| lead (PbO)                                        | قوڕقوشم (PbO)                                   | Keep (PbO). No source. Native check.                |
| iron (red iron oxide, black iron oxide)           | ئاسن (ئۆکسایدی ئاسنی سوور، ئۆکسایدی ئاسنی ڕەش)  | No source. Native check.                            |
| titanium, titania (TiO₂)                          | تیتانیۆم؛ تیتانیا (TiO₂)                        | No source. Native check.                            |
| raw materials (materials)                         | ماددە خاوەکان (ماددەکان)                        | No source. Native check.                            |
| feldspar (spar)                                   | فێلدسپار                                        | **show English**. No source. Native check.          |
| potash feldspar, soda feldspar                    | فێلدسپاری پۆتاسیۆم؛ فێلدسپاری سۆدیۆم            | No source. Native check.                            |
| nepheline syenite                                 | نێفێلین سایەنایت                                | **show English**. No source. Native check.          |
| Cornish stone (Cornwall stone, china stone)       | بەردی کۆرنواڵ (Cornish stone)                   | No source. Native check.                            |
| kaolin (UK: china clay)                           | کاۆلین (گڵی سپی)                                | **show English**. No source. Native check.          |
| calcined                                          | برژاو (کالسینەکراو)                             | No source. Native check.                            |
| ball clay                                         | بۆڵ کلەی (ball clay)                            | **show English**. No source. Native check.          |
| bentonite                                         | بێنتۆنایت                                       | No source. Native check.                            |
| slip clay                                         | گڵی سلیپ (slip clay)                            | No source. Native check.                            |
| whiting                                           | کالیسیۆم کاربۆنەیت / تەباشیر (whiting)          | **show English**. No source. Not قسڵ. Native check. |
| dolomite, talc                                    | دۆلۆمایت؛ تالک                                  | No source. Native check.                            |
| wollastonite                                      | وۆلاستۆنایت                                     | No source. Native check.                            |
| flint                                             | بەردەئەستێ (flint)                              | **show English**. No source. Native check.          |
| quartz (free quartz, free silica)                 | کوارتز (کوارتزی ئازاد، سیلیکای ئازاد)           | No source. Native check.                            |
| frit                                              | فریت (frit)                                     | **show English**. No source. Native check.          |
| raw borates (borax, colemanite, ulexite)          | بۆرەیتە خاوەکان (بۆراکس، کۆلێمانایت، یولێکسایت) | No source. Native check.                            |
| soda ash, bone ash, wood ash                      | سۆدەی کاربۆنەیت؛ خۆڵەمێشی ئێسک؛ خۆڵەمێشی دار    | No source. Native check.                            |
| colorant                                          | ڕەنگدەر (colorant)                              | **show English**. No source. Native check.          |
| stain                                             | پیگمێنت (stain)                                 | **show English**. No source. Native check.          |
| cobalt, copper, chrome, manganese, nickel         | کۆباڵت؛ مس؛ کرۆم؛ مەنگەنیز؛ نیکڵ                | Standard element names. Native check.               |
| rutile                                            | ڕوتایل                                          | No source. Native check.                            |
| opacifier                                         | لێڵکەر (opacifier)                              | No source. Native check.                            |
| zircon                                            | زیرکۆن                                          | No source. Native check.                            |
| suspender                                         | ماددەی ڕاگر (suspender)                         | No source. Native check.                            |
| refractory                                        | بەرگەگری گەرمی                                  | No source. Native check.                            |
| softening point, half-sphere point (fusion, flow) | خاڵی نەرمبوون؛ خاڵی نیوگۆ (توانەوە، ڕۆیشتن)     | No source. Native check.                            |
| substitute (stand-in, replacement)                | جێگرەوە                                         | Standard term.                                      |

### 2.3 Clay, ware and firing stages

| English                         | Sorani Kurdish                                  | Notes                                                 |
| ------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| clay body (body)                | تێکەڵەی گڵ (لاشەی گڵ)                           | **show English**. No source. Native check.            |
| ware (pot, piece)               | قاپوقاچاغی گڵین (گۆزە، پارچە)                   | ckb.wikipedia («گۆزە»); Sorani summary («قاپوقاچاغ»). |
| functional ware                 | قاپوقاچاغی بەکارهێنان                           | No source. Native check.                              |
| hollowware, flatware            | قاپی قووڵ؛ قاپی تەخت                            | No source. Native check.                              |
| earthenware                     | گڵینەی کەم-گەرمی (earthenware)                  | **show English**. No source. Native check.            |
| stoneware                       | ستۆنوێر (stoneware)                             | **show English**. No source. Native check.            |
| porcelain                       | فەخفوری (پۆرسەلین)                              | ferheng.info («فەخفوری»).                             |
| vitreous, vitrification         | شووشەیی؛ شووشەبوون                              | No source. Native check.                              |
| porous, porosity                | کونیلەدار؛ کونیلەداری                           | No source. Native check.                              |
| mature, maturity                | پێگەیشتن (گەیشتنە پلەی پێویست)                  | No source. Native check.                              |
| plastic, plasticity             | نەرم و شێوەگر؛ شێوەگری                          | No source. Native check.                              |
| greenware                       | گڵینەی خاو (نەسووتێنراو)                        | **show English**. No source. Native check.            |
| leather-hard                    | نیمچەوشک (چەرم-ڕەق)                             | No source. Native check.                              |
| bone dry                        | بەتەواوی وشک                                    | No source. Native check.                              |
| bisque (UK: biscuit)            | بیسک (سووتاندنی یەکەم، bisque)                  | **show English**. No source. Native check.            |
| glaze firing (UK: glost firing) | سووتاندنی گڵەیز (glaze firing)                  | **show English**. No source. Native check.            |
| once-firing (single firing)     | سووتاندنی یەکجاری                               | **show English**. No source. Native check.            |
| slip                            | قوڕی شل (slip)                                  | No source. Native check.                              |
| engobe                          | ئەنگۆب                                          | No source. Native check.                              |
| underglaze                      | ڕەنگی ژێرگڵەیز (underglaze)                     | No source. Native check.                              |
| foot                            | بنکەی قاپ (پێ)                                  | No source. Native check.                              |
| low fire, mid fire, high fire   | سووتاندنی کەم؛ سووتاندنی ناوەند؛ سووتاندنی بەرز | No source. Native check.                              |
| raku                            | ڕاکو                                            | Japanese loanword.                                    |

### 2.4 Kilns, cones and firing

| English                                                                     | Sorani Kurdish                                                                    | Notes                                                |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | فڕنی کارەبایی؛ فڕنی گاز؛ فڕنی دەستی                                               | Sorani craft («فڕنی گڵکاری»). Not تەنوور.            |
| firing, fire (verb), load                                                   | سووتاندن؛ سووتاندن (کردار)؛ بارکردن                                               | Sorani craft («سووتاندن»).                           |
| kiln shelf (shelf)                                                          | ڕەفەی فڕن                                                                         | No source. Native check.                             |
| element                                                                     | هیتەری فڕن (تەلی گەرمکەرەوە)                                                      | No source. Native check.                             |
| cone (pyrometric cone)                                                      | قوچەکی پیرۆمەتری (قوچەک)                                                          | **show English**. No source. Native check.           |
| cone number, cone chart                                                     | ژمارەی قوچەک؛ خشتەی قوچەکەکان                                                     | No source. Native check.                             |
| self-supporting, large and small (junior) cones, bars                       | قوچەکی خۆڕاگر؛ قوچەکی گەورە و بچووک؛ شیشەکان                                      | No source. Native check.                             |
| witness cone                                                                | قوچەکی شایەت (witness cone)                                                       | **show English**. No source. Native check.           |
| cone pack                                                                   | کۆمەڵەی سێ قوچەک (cone pack)                                                      | **show English**. No source. Native check.           |
| guide cone, firing cone, guard cone                                         | قوچەکی ڕێنیشاندەر؛ قوچەکی سووتاندن؛ قوچەکی پارێزەر                                | No source. Native check.                             |
| heatwork                                                                    | کاری گەرمی (heatwork)                                                             | **show English**. No source. Native check.           |
| heating rate (rate, climb), peak                                            | خێرایی گەرمبوون؛ بەرزترین پلەی گەرمی                                              | No source. Native check.                             |
| ramp                                                                        | هەنگاوی گەرمبوون (ramp)                                                           | **show English**. No source. Native check.           |
| hold (soak)                                                                 | ڕاگرتن لەسەر پلەی گەرمی (hold)                                                    | **show English**. No source. Native check.           |
| schedule (firing schedule, program, preset, segment)                        | خشتەی سووتاندن (بەرنامە، بەرنامەی ئامادە، بەش)                                    | No source. Native check.                             |
| controller                                                                  | کۆنترۆڵکەر                                                                        | No source. Native check.                             |
| cone offset (offset)                                                        | گۆڕینی قوچەک (offset)                                                             | No source. Native check.                             |
| kiln sitter (Kiln-Sitter, sitter)                                           | کوژێنەرەوەی میکانیکی Kiln-Sitter                                                  | **show English**. No source. Native check.           |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | شیشی هەستەوەر؛ چنگ؛ قورسایی؛ پلێتی کارپێکەر؛ ڕاگری قوچەک؛ بۆری؛ پێوەری سووتاندن   | No source. Native check.                             |
| limit timer                                                                 | کاتژمێری سنوور                                                                    | No source. Native check.                             |
| infinite switch (Off, Low, Medium, High)                                    | سویچی بێسنوور (Off, Low, Medium, High)                                            | No source. Native check.                             |
| pyrometer, thermocouple                                                     | پیرۆمەتر؛ سێرمۆکەپڵ                                                               | No source. Native check.                             |
| peephole (spy hole)                                                         | کونی سەیرکردن                                                                     | No source. Native check.                             |
| vent, downdraft vent, hood vent                                             | هەواکێشی فڕن؛ هەواکێشی خوارەوە؛ هەواکێشی سەرەوە                                   | No source. Native check.                             |
| candling (preheat)                                                          | پێشگەرمکردنی هێواش (preheat)                                                      | **show English**. No source. Native check.           |
| burnout                                                                     | سووتاندنی ماددە ئەندامییەکان                                                      | No source. Native check.                             |
| red heat, dull red                                                          | سووربوونەوەی گەرم؛ سووری تاریک                                                    | No source. Native check.                             |
| quartz inversion                                                            | گۆڕانی کوارتز (quartz inversion)                                                  | **show English**. No source. Native check.           |
| oxidation                                                                   | ئۆکسیداسیۆن (oxidation)                                                           | **show English**. No source. Native check.           |
| reduction                                                                   | کەمکردنەوەی ئۆکسجین (reduction)                                                   | **show English**. No source. Native check.           |
| atmosphere                                                                  | کەشی ناو فڕن                                                                      | No source. Native check.                             |
| drop-and-hold                                                               | دابەزاندن و ڕاگرتن (drop-and-hold)                                                | **show English**. No source. Native check.           |
| slow cooling (slow cool)                                                    | ساردبوونەوەی هێواش                                                                | No source. Native check.                             |
| underfired, overfired                                                       | کەم-سووتاو؛ زێدە-سووتاو                                                           | No source. Native check.                             |
| kiln wash                                                                   | ڕووپۆشی پارێزەری ڕەفەی فڕن                                                        | No source. Native check.                             |
| stilt                                                                       | سێپایەی فڕن (stilt)                                                               | No source. Native check.                             |
| cookie                                                                      | ژێرە گڵینەی پارێزەر                                                               | No source. Not پسکیت. Native check.                  |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | قوچەکەکانی Seger؛ قوچەکەکانی Staffordshire؛ ئەڵقەکانی Bullers؛ شیشەکانی Holdcroft | Keep proper names. Native check.                     |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | دەرچەی دووکەڵ؛ هەوای سەرەتایی؛ هەوای لاوەکی؛ سەرەئاگر؛ ئاگری سەرەکی؛ هەواپێدەر    | Firing-log labels. No source. Native check.          |
| Ox Probe                                                                    | هەستەوەری ئۆکسجین (Ox Probe)                                                      | Firing-log label. No source. Native check.           |
| Draw Tile                                                                   | پلێتی تاقیکردنەوەی دەرکێشان                                                       | Firing-log label. No source. Native check.           |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | دێلتا؛ جیاوازیی پلەی گەرمی؛ قوچەکەکانی سەرەوە؛ قوچەکەکانی خوارەوە                 | Firing-log labels. No source. Native check.          |
| Salt, Soda, Sawdust                                                         | خوێ؛ سۆدە؛ وردەی دار                                                              | Salt/soda/sawdust labels.                            |
| Ring {n}                                                                    | ئەڵقە {n}                                                                         | Pyrometric ring reading, not jewellery (ئەنگوستیلە). |

### 2.5 Defects and glaze fit

| English                     | Sorani Kurdish                           | Notes                                      |
| --------------------------- | ---------------------------------------- | ------------------------------------------ |
| glaze fit (fit)             | گونجانی گڵەیز لەگەڵ گڵ                   | **show English**. No source. Native check. |
| defect                      | کەموکوڕی                                 | Standard term.                             |
| crazing (craze)             | قڵیشی ورد (crazing)                      | **show English**. No source. Native check. |
| crackle                     | قڵیشی نەخشدار (crackle)                  | No source. Native check.                   |
| shivering                   | هەڵوەرین و لێبوونەوە (shivering)         | **show English**. No source. Native check. |
| crawling (crawl)            | کشانەوە و کۆبوونەوەی گڵەیز (crawling)    | **show English**. No source. Native check. |
| pinholing (pinholes)        | کونی ورد وەک دەرزی (pinholes)            | **show English**. No source. Native check. |
| blistering (blisters)       | بڵق                                      | No source. Native check.                   |
| running (run, runny)        | شۆڕبوونەوە                               | No source. Native check.                   |
| devitrification             | کریستاڵبوونی ناخوازراو (devitrification) | **show English**. No source. Native check. |
| dunting                     | شکان بەهۆی گەرمی/ساردی (dunting)         | **show English**. No source. Native check. |
| leaching (leach, leachable) | دەرچوونی کانزاکان (leaching)             | **show English**. No source. Native check. |
| specks                      | خاڵی ورد                                 | No source. Native check.                   |
| milky, clouding             | شیری؛ لێڵبوون                            | No source. Native check.                   |
| dry, chalky                 | وشک؛ تەباشیرئاسا                         | No source. Native check.                   |
| breaks (over edges)         | گۆڕانی ڕەنگ لەسەر لێوارەکان              | No source. Native check.                   |
| flashing (flash)            | ڕەنگدان بە هەڵم (flashing)               | No source. Native check.                   |
| thermal shock               | شۆکی گەرمی                               | No source. Native check.                   |

### 2.6 Making and applying glaze

| English                                | Sorani Kurdish                               | Notes                                               |
| -------------------------------------- | -------------------------------------------- | --------------------------------------------------- |
| batch                                  | کۆمەڵە (بڕی ئامادەکراو)                      | No source. Native check.                            |
| batch recipe                           | ڕێچەتەی کێش                                  | No source. Native check.                            |
| base (base glaze), on top              | گڵەیزی بنەڕەت (بنەڕەت)؛ لەسەر بنەڕەت         | No source. Native check.                            |
| percent, parts (parts by weight)       | لە سەدا؛ بەش (بەپێی کێش)                     | Standard terms.                                     |
| scale (weighing)                       | تەرازوو                                      | Not گۆڕینی قەبارە (rescaling).                      |
| tare                                   | سفرکردنی دەفر (tare)                         | No source. Native check.                            |
| slurry                                 | شلەی گڵەیز (slurry)                          | **show English**. No source. Native check.          |
| slake                                  | خووساندن لە ئاودا (بێ تێکدان)                | No source. Native check.                            |
| sieve (UK also: lawn)                  | بێژنگ                                        | Standard term.                                      |
| mesh                                   | مێش (mesh)                                   | Mesh numbers never translated.                      |
| specific gravity (SG)                  | کێشی تایبەتی (SG)                            | **show English**. Dimensionless ratio, never kg/m³. |
| pint weight                            | کێشی پاینت (پاینتی ئیمپراتۆری)               | Historical UK unit; 568 ml.                         |
| degrees Baumé (°Bé), hydrometer        | پلەکانی Baumé (°Bé)؛ هایدرۆمەتر              | No source. Native check.                            |
| density (glaze density)                | چڕیی گڵەیز                                   | No source. Native check.                            |
| thixotropy (thixotropic, gelled)       | سیکسۆترۆپی (thixotropic، جێڵی)               | **show English**. No source. Native check.          |
| flocculant (flocculate)                | فلۆکیولانت (خەستکەرەوە)                      | **show English**. No source. Native check.          |
| deflocculant                           | دێفلۆکیولانت (شلکەرەوە)                      | **show English**. No source. Native check.          |
| Epsom salts                            | خوێی ئێپسۆم (مەگنیسیۆم سەلفەیت)              | No source. Native check.                            |
| CMC gum (gum, binder, brushing medium) | کەتیرەی CMC (CMC، لکێنەر)                    | Keep CMC. Native check.                             |
| suspension, settle, hard-panning       | هەڵواسراوی لە ئاودا؛ نیشتن؛ ڕەقبوون لە بنەوە | No source. Native check.                            |
| dipping, pouring, brushing, spraying   | نوقمکردن؛ ڕژاندن؛ فڵچەلێدان؛ پرژاندن         | No source. Native check.                            |
| coat (coating)                         | چین (ڕووپۆش)                                 | Sorani craft («چین»).                               |
| wax resist                             | پاراستن بە مۆم (wax resist)                  | **show English**. No source. Native check.          |
| test tile                              | پلێتی تاقیکردنەوە (test tile)                | **show English**. No source. Native check.          |
| line blend                             | زنجیرە تاقیکردنەوەی هێڵی                     | **show English**. No source. Native check.          |
| triaxial blend                         | تاقیکردنەوەی سێگۆشەیی (triaxial blend)       | No source. Native check.                            |
| lot number                             | ژمارەی کۆمەڵە (Lot)                          | No source. Native check.                            |
| technical data sheet (TDS)             | پەڕەی زانیاریی تەکنیکی (TDS)                 | Distinct from پەڕەی سەلامەتی (SDS).                 |

### 2.7 Health and safety

| English                                                | Sorani Kurdish                                              | Notes                                              |
| ------------------------------------------------------ | ----------------------------------------------------------- | -------------------------------------------------- |
| dust                                                   | تۆز                                                         | Standard Sorani word.                              |
| respirable crystalline silica (RCS)                    | سیلیکای کریستاڵیی هەڵمژراو (RCS)                            | **show English**. No source. Native check.         |
| crystalline silica, amorphous silica, cristobalite     | سیلیکای کریستاڵی؛ سیلیکای نامۆرف؛ کریستۆباڵایت              | No source. Native check.                           |
| silicosis, COPD                                        | سیلیکۆزیس؛ COPD                                             | Keep COPD. No source. Native check.                |
| exposure limit, action level                           | سنووری بەرکەوتن؛ ئاستی کردار                                | No source. Native check.                           |
| respirator                                             | دەمامکی هەناسەدان (respirator)                              | Not ئامێری هەناسەدانی نەخۆشخانە. Native check.     |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                               | Never translated.                                  |
| half mask, powered respirator (PAPR)                   | نیودەمامک؛ دەمامکی ماتۆڕدار (PAPR)                          | No source. Native check.                           |
| fit test                                               | تاقیکردنەوەی گونجاویی دەمامک                                | No source. Native check.                           |
| HEPA vacuum (dust Class M)                             | گسکی کارەبایی HEPA (پۆلی تۆز Class M)                       | Keep HEPA and Class M.                             |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | پاککردنەوەی تەڕ؛ گسکدانی وشک                                | No source. Native check.                           |
| local exhaust ventilation (LEV)                        | هەواکێشانی ناوخۆیی (LEV)                                    | **show English**. No source. Native check.         |
| make-up air                                            | هەوای تازەی جێگرەوە                                         | No source. Native check.                           |
| spray booth (water-backed booth), overspray            | ژوورۆچکەی پرژاندن؛ پرژەی زیادە                              | No source. Native check.                           |
| fumes (kiln fumes)                                     | دووکەڵ و هەڵمی فڕن                                          | No source. Native check.                           |
| carbon monoxide (CO), CO alarm                         | یەکئۆکسایدی کاربۆن (CO)؛ زەنگی CO                           | No source. Native check.                           |
| metal fume fever, manganism                            | تای هەڵمی کانزا؛ ژەهراویبوون بە مەنگەنیز                    | No source. Native check.                           |
| safety data sheet (SDS; older: MSDS)                   | پەڕەی زانیاریی سەلامەتی (SDS)                               | No source. Native check.                           |
| GHS, pictogram, signal word, hazard statement          | GHS؛ نیشانەی مەترسی؛ وشەی ئاگادارکردنەوە؛ ڕاگەیاندنی مەترسی | No source. Native check.                           |
| Not classified                                         | پۆلێن نەکراوە                                               | No source. Native check.                           |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC گرووپی 1, 2A, 2B, 3 (شێرپەنجەدەر)                      | Keep IARC and group numbers.                       |
| toxic, harmful                                         | ژەهراوی؛ زیانبەخش                                           | Keep hazard levels distinct.                       |
| soluble, insoluble, slightly soluble                   | تواوە؛ نەتواوە؛ کەم تواوە                                   | No source. Native check.                           |
| swallow (ingestion), breathe in (inhalation)           | قووتدان؛ هەڵمژین                                            | No source. Native check.                           |
| acute, chronic                                         | توند (کوتوپڕ)؛ درێژخایەن                                    | No source. Native check.                           |
| poison centre (poison line, poison control)            | سەنتەری ژەهر (هێڵی ژەهر)                                    | No IQ/IR poison line built yet; keep generic text. |
| blood lead test, blood lead reference value            | پشکنینی قوڕقوشم لە خوێندا؛ بەهای سەرچاوەی قوڕقوشم           | No source. Native check.                           |
| lead-free (leadless)                                   | بێ قوڕقوشم                                                  | No source. Native check.                           |
| food safe (food-safe)                                  | سەلامەت بۆ بەرکەوتن لەگەڵ خواردن (food-safe)                | **show English**. No source. Native check.         |
| leach test (laboratory leach test, metal release test) | تاقیکردنەوەی تاقیگەیی بۆ دەرچوونی کانزاکان                  | Covers all metals released, not only Pb/Cd.        |
| liner glaze                                            | گڵەیزی ناوەوەی پارێزەر                                      | **show English**. No source. Native check.         |
| contact dermatitis, barrier cream                      | هەوکردنی پێست لە بەرکەوتن؛ کرێمی پارێزەر                    | No source. Native check.                           |
| infrared (IR), IR-rated welding glasses, shade 3       | تیشکی ژێرسوور (IR)؛ چاویلکەی پارێزەری IR، پلە 3             | No source. Native check.                           |
| combustible, clearance, dedicated circuit              | گڕگرتوو؛ دووریی سەلامەت؛ هێڵی کارەبایی تایبەت               | No source. Native check.                           |

### 2.8 The app's own words

| English                                                                                | Sorani Kurdish                                                                               | Notes                                       |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------- |
| recipe (Recipes)                                                                       | ڕێچەتە (ڕێچەتەکان)                                                                           | No source. Native check.                    |
| studio notebook (notebook)                                                             | دەفتەری ستۆدیۆ (دەفتەر)                                                                      | No source. Native check.                    |
| material (Materials)                                                                   | ماددە (ماددە خاوەکان)                                                                        |                                             |
| My materials                                                                           | ماددەکانی من                                                                                 |                                             |
| Standard (standard materials)                                                          | ستاندارد (ماددە ستانداردەکان)                                                                |                                             |
| library                                                                                | ئەرشیفی ماددەکان                                                                             | Built-in list, not کتێبخانە (book library). |
| additive (Additives)                                                                   | زیادکراو (زیادکراوەکان)                                                                      |                                             |
| amount (Amount)                                                                        | بڕ (بڕ)                                                                                      |                                             |
| Share                                                                                  | پشک                                                                                          | % of batch, not sharing with others.        |
| To percent, To parts, Scale to a batch, Scale                                          | گۆڕین بۆ لەسەدا؛ گۆڕین بۆ بەش؛ گونجاندن بۆ کۆمەڵە؛ گۆڕینی قەبارە                             |                                             |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | قەبارەی کۆمەڵە؛ لیستی کێشان؛ کێشانە ناو؛ کێشان؛ کێشراو؛ کۆی بەردەوام؛ هەمووی پێکەوە          | Native check.                               |
| Unity formula (Unity)                                                                  | فۆرمولای یەکێتی (یەکێتی)                                                                     |                                             |
| Wildcards                                                                              | ئۆکسایدەکانی تر                                                                              | Colorants/opacifiers column.                |
| Compare                                                                                | بەراوردکردن                                                                                  |                                             |
| Save, Save and add next recipe, Save as a copy, Print                                  | پاشەکەوتکردن؛ پاشەکەوتکردن و زیادکردنی ڕێچەتەی دواتر؛ پاشەکەوتکردن وەک کۆپی؛ چاپکردن         | Sorani UI («پاشەکەوتکردن»).                 |
| swap (Try modern materials and compare, Undo the swap)                                 | گۆڕین (ماددە نوێیەکان تاقی بکەرەوە و بەراورد بکە؛ پاشگەزبوونەوە لە گۆڕین)                    |                                             |
| like for like, gram for gram, one for one, pound for pound                             | یەک بە یەک؛ گرام بە گرام؛ پاوەند بە پاوەند                                                   |                                             |
| Suggest amounts and compare                                                            | پێشنیارکردنی بڕەکان و بەراوردکردن                                                            |                                             |
| Replace lead (Replace lead and compare)                                                | گۆڕینی قوڕقوشم (گۆڕینی قوڕقوشم و بەراوردکردن)                                                |                                             |
| Match with what I have (Match and compare)                                             | گونجاندن لەگەڵ ئەوەی هەمە (گونجاندن و بەراوردکردن)                                           |                                             |
| materials on hand (the shelf)                                                          | ماددە بەردەستەکان (ڕەفە)                                                                     | Figurative shelf, not kiln shelf.           |
| Materials to try, Must use                                                             | ماددەکان بۆ تاقیکردنەوە؛ پێویستە بەکاربهێنرێت                                                |                                             |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | لابردن؛ ڕێگەدان بە زیاتر؛ زیادکردن؛ بەکارهێنان لە جیاتی؛ هەژمارکردنەوە؛ سەرنجی چی بدەن       |                                             |
| Discontinued, Hard to get, Historical                                                  | وەستاوە؛ بە زەحمەت دەست دەکەوێت؛ مێژوویی                                                     |                                             |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | بەکارهێنان لە جیاتی؛ هاوشێوە؛ جێگرەوەیە بۆ؛ هەروەها پێی دەوترێت؛ دروستکەر؛ مەترسییەکان       |                                             |
| Kind (All kinds)                                                                       | جۆر (هەموو جۆرەکان)                                                                          |                                             |
| Sold in, Where you work                                                                | دەفرۆشرێت لە؛ لە کوێ کار دەکەن                                                               |                                             |
| Firing logs (firing record)                                                            | تۆمارەکانی سووتاندن (تۆماری سووتاندن)                                                        |                                             |
| field, row                                                                             | خانە؛ ڕیز                                                                                    |                                             |
| trial (Your trial, Try it now, Discard trial)                                          | تاقیکردنەوە (تاقیکردنەوەکەت؛ ئێستا تاقی بکەرەوە؛ لابردنی تاقیکردنەوە)                        |                                             |
| Typing amounts                                                                         | نووسینی بڕەکان                                                                               |                                             |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | سووتاندن (بە قوچەکی Orton؛ بە پلەی گەرمی، وەک بەرنامەی کۆنترۆڵکەری فڕن)                      |                                             |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | چڕیی گڵەیز (کێشی تایبەتی؛ پلەکانی Baumé؛ کێشی پاینت)                                         |                                             |
| Light or dark, Colors                                                                  | ڕووناک یان تاریک؛ ڕەنگەکان                                                                   |                                             |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | یەکەکانی کێشی کۆمەڵە (گرام؛ پاوەند و ئۆنس)؛ گرام لە لیستە چاپکراوەکاندا                      |                                             |
| Lead (Off, On, Turn lead on, Keep it off)                                              | قوڕقوشم (داخراو؛ کراوە؛ کردنەوەی قوڕقوشم؛ بە داخراوی هێشتنەوە)                               |                                             |
| English terms (Show the English after key terms)                                       | زاراوە ئینگلیزییەکان (نیشاندانی ئینگلیزی لە دوای زاراوە سەرەکییەکان)                         |                                             |
| Translation notice (About this translation, Suggest a correction, Read the English)    | ئاگاداریی وەرگێڕان (دەربارەی ئەم وەرگێڕانە؛ پێشنیارکردنی ڕاستکردنەوە؛ خوێندنەوە بە ئینگلیزی) |                                             |
| Trash                                                                                  | سەبەتەی زبڵ                                                                                  |                                             |
| Remove (Yes, remove), Delete my account                                                | سڕینەوە (بەڵێ، بسڕێتەوە)؛ سڕینەوەی هەژمارەکەم                                                |                                             |

### 2.9 Signing in

| English           | Sorani Kurdish           | Notes                       |
| ----------------- | ------------------------ | --------------------------- |
| two-step sign-in  | چوونەژوورەوەی دوو-هەنگاو | No source. Native check.    |
| authenticator app | ئەپی دڵنیاکەرەوە         | No source. Native check.    |
| setup key         | کلیلی ڕێکخستن            | No source. Native check.    |
| QR code           | کۆدی QR                  | Standard UI.                |
| passkey           | کلیلی تێپەڕبوون          | No source. Native check.    |
| recovery code     | کۆدی گەڕاندنەوە          | No source. Native check.    |
| security key      | کلیلی ئاسایش             | No source. Native check.    |
| sign in           | چوونەژوورەوە             | Sorani UI («چوونەژوورەوە»). |
| sign out          | چوونەدەرەوە              | Sorani UI.                  |
| account           | هەژمار                   | Standard Sorani UI.         |
| password          | وشەی نهێنی               | Standard Sorani UI.         |
| trusted device    | ئامێری متمانەپێکراو      | No source. Native check.    |

### 2.10 Additional technical and UI terms (Round 15b)

| English                                     | Sorani Kurdish                                                        | Notes                          |
| ------------------------------------------- | --------------------------------------------------------------------- | ------------------------------ |
| Stull chart                                 | هێڵکاریی Stull / نەخشەی Stull                                         | UI & guides. Native check.     |
| molar mass                                  | بارستایی مۆلار                                                        | Chemistry. Native check.       |
| phosphorus, zirconium, antimony, fluorine   | فۆسفۆر؛ زیرکۆنیۆم؛ ئەنتیمۆنی؛ فلۆرین                                  | Elements. Native check.        |
| borosilicate, biaxial                       | بۆرۆسیلیکەیت؛ دووتەوەرە                                               | Recipe/blends. Native check.   |
| pit (firing process)                        | چاڵ                                                                   | Process label. Native check.   |
| workbench, guided steps (form layout)       | مێزی کار؛ هەنگاوی ڕێنمایکراو                                          | Recipe UI. Native check.       |
| mix ticket                                  | پسوولەی تێکەڵکردن                                                     | Batch printout. Native check.  |
| dry-footing, wadding                        | وشک-بنکەکردن؛ گڵەپێچ                                                  | Firing/records. Native check.  |
| mirror test, bending face                   | تاقیکردنەوەی ئاوێنە؛ ڕووی چەماندنەوە                                  | Firing guide. Native check.    |
| shrinkage, water absorption                 | گرژبوون؛ مژینی ئاو                                                    | Teaching guide. Native check.  |
| alkaline earths                             | زەمینە ئەلکالینییەکان                                                 | Glazing basics. Native check.  |
| cristobalite inversion                      | گۆڕانی کریستۆباڵایت                                                   | Firing/basics. Native check.   |
| inhalable fraction, nuisance dust           | بەشی هەناسەپێدراو (inhalable)؛ تۆزی بێزارکەر                          | Safety/records. Native check.  |
| sensory/respiratory sensitiser              | هەستیارکەری پێست و کۆئەندامی هەناسە                                   | Safety/records. Native check.  |
| stannosis, skeletal fluorosis               | ستانۆزیس؛ فلۆرۆزیسی ئێسک                                              | Health hazards. Native check.  |
| access token, connected app, pending change | کۆدی دەستگەیشتن (تۆکنی دەستگەیشتن)؛ ئەپی بەستراو؛ گۆڕانکاریی چاوەڕوان | Account/apps UI. Native check. |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **ئینچ** and **پێ**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside فۆرمولای یەکێتی; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                          | Sorani Kurdish                                 | Note                                                                                       |
| ------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| water of plasticity                              | ئاوی شێوەگری                                   | As `clay.materialSheet.waterOfPlasticity`. No source. Native check.                        |
| particle size                                    | قەبارەی تەنۆلکە                                | As the materials' notes. No source. Native check.                                          |
| dry strength                                     | پتەویی وشک                                     | As the materials' notes. No source. Native check.                                          |
| density of the solids                            | چڕیی ماددە ڕەقەکان                             | g/cm³, not SG. No source. Native check.                                                    |
| terra cotta (red earthenware), white earthenware | تێراکۆتا (گڵینەی سوور)؛ گڵینەی سپی             | Body classes, as the clay guide's table. Native check.                                     |
| flameware                                        | قاپی بەرگەگری گڕ                               | Body class for direct flame, as the kyanite note in `records/ckb.json`. Native check.      |
| sculpture                                        | پەیکەرسازی                                     | Body class "Sculpture or raku" and forming method, as the kyanite note. Native check.      |
| paper clay                                       | گڵی کاغەزی                                     | No source. Native check.                                                                   |
| throwing, handbuilding                           | دروستکردن لەسەر چەرخ؛ دروستکردن بە دەست        | Forming methods; "throwing" as the clay guide. Native check.                               |
| slip casting, casting slip                       | ڕشتنی قوڕی شل لە قاڵبدا؛ قوڕی شلی قاڵب         | Casting slip as the clay file; chemistry and the materials' notes follow it. Native check. |
| pressing, extruding                              | پەستاندن لە قاڵبدا؛ دەرکردن بە ئێکسترودەر      | Forming methods. Extruding as the materials' notes and the clay guide. Native check.       |
| jiggering, jollying                              | دروستکردن بە جیگەر یان جۆلی                    | No source. Native check.                                                                   |
| terra sigillata                                  | تێرا سیگیلاتا                                  | Latin name. Native check.                                                                  |
| fire clay                                        | گڵی بەرگەگری گەرمی (fire clay)                 | Material class, from "refractory" (2.2); the materials' notes follow it. Native check.     |
| plasticizer                                      | شێوەگرکەر                                      | From شێوەگری (2.3), as the materials' notes and the chemistry warning. Native check.       |
| grog, molochite                                  | شامۆت؛ مۆلۆکایت                                | Grog as `clay.fields.grog`. Native check.                                                  |
| kyanite, pyrophyllite                            | کیانایت؛ پایرۆفیلایت                           | As the materials' notes.                                                                   |
| pressure cooker, autoclave                       | مەنجەڵی پەستان؛ ئۆتۆکلاڤ                       | Glaze-fit tests; autoclave as the clay guide. Native check.                                |
| glaze-body bend test (GBBT)                      | تاقیکردنەوەی چەماندنەوەی گڵەیز و تێکەڵە (GBBT) | GBBT, IWCT and BWIW keep their names. Native check.                                        |
| fit result: passed, crazed, shivered             | سەرکەوتوو؛ قڵیشاو؛ هەڵوەریو                    | As the clay guide's benchmarks. Native check.                                              |
