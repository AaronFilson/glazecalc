# دری (افغانستان): رهنمای سبک و واژه‌نامه (fa-AF)

For translating Glazecalc into Dari (`fa-AF`), in standard written Afghan Dari (دری معیار افغانستان) for potters in Afghanistan (`AF` in `lib/regions/`, where kilns fire by temperature in °C by default and the EU material library or owner-chosen library applies; Orton cones remain one setting away). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Dari message and guide follows this page: one Dari term for one thing.

**What sources and standards establish:** Afghan Dari shares core formal Persian scientific and silicate vocabulary (**لعاب** for glaze, **سیلیس** for silica, **آلومینا** for alumina, **فلدسپار** for feldspar, **کائولن** for kaolin, **فریت** for frit, **فرمول سگر (UMF)**, **کوره** for kiln, **پخت** for firing, **مخروط پیرومتریک** for pyrometric cone, **بدنه** for clay body, **دوغاب** for slurry). Traditional Afghan pottery centres (Herat, Istalif, Kabul, Mazar-e-Sharif) also use craft terms such as **کلالی** (pottery), **کلال** (potter), and **داش / بټۍ / کوره** (kiln), while modern studio glaze chemistry, pyrometric cones, OSHA/NIOSH respirator ratings, and GHS hazard terminology are largely unattested in published Dari craft manuals. Afghanistan (`AF`) has no confirmed national statutory crystalline silica OEL, no confirmed ANSA ceramic migration table, and no standalone national poison control line (`119` MOI police/emergency, `102` Kabul/ambulance, `101` fire; acute poisonings route through hospital emergency departments). Unverified regulatory wording, Iranian-vs-Afghan ceramic loanwords, and studio UI phrasing are marked **No source** and/or **Native check** for review by a native Afghan ceramicist.

Main references and verification checks:

- **Region data (`docs/round-16-regions.md` Section 5 & `safety/en.json`)**: `AF` (`Afghanistan`, `['fa-AF', 'ps']`, `cones: 'temperature'`, `density: 'sg'`, `currency: 'AFN'`), emergency `119` (MOI police/emergency, also `101` fire), `102` (ambulance, primarily Kabul), no confirmed standalone poison line or statutory silica/food-contact limits.
- **CLDR (`Node 24 / ICU`)**: verified for `fa-AF`:
  - `Intl.PluralRules('fa-AF')`: categories `one` and `other`, where **`one` matches BOTH `0` and `1`** (`select(0) === 'one'`, `select(1) === 'one'`, `select(2) === 'other'`, `select(1.5) === 'other'`).
  - `Intl.NumberFormat('fa-AF')`: `arabext` digits (`۱٬۲۳۴٬۵۶۷٫۸۹`), decimal mark `٫` (`decimalPoint('fa-AF') === true`), percent after the number (`۵٪`), Gregorian date with Afghan Dari month names (`14 اکتوبر 2026`).

---

## 1. Style sheet

### Script, letters, direction and digits

- **Perso-Arabic alphabet**, right to left (`dir: 'rtl'`), Unicode NFC. Use standard Perso-Arabic letters strictly:
  - **`ی`** (`U+06CC`), never Arabic `ي` (`U+064A`) or dotless `ى` (`U+0649`);
  - **`ک`** (`U+06A9`), never Arabic `ك` (`U+0643`);
  - **`ه`** (`U+0647`), never Arabic `ة` (`U+0629`);
  - **`پ چ ژ گ`** as spelled in standard Dari orthography.
- **Zero-width non-joiner (نیم‌فاصله, ZWNJ `U+200C`)**: use ZWNJ cleanly where standard Dari orthography requires it (`می‌شود`, `نمی‌تواند`, `مواد اولیه`, `شیشه‌ای`, `کاشی‌ها`, `پخته‌شده`). Never insert ZWJ (`U+200D`) or bidi control characters (`LRM`, `RLM`, `ALM`, embeddings, or isolates); the app handles directionality.
- **Embedded LTR**: oxide formulas (`SiO₂`, `Al₂O₃`, `PbO`, `Cd`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`), and units (`°C`, `°F`, `g`, `mg/m³`) keep their LTR order inside RTL prose.
- **Digits (CRITICAL)**: translations ALWAYS write **ASCII `0–9` and `.` (decimal point)** inside every `.json` and `.md` file (`1.45`, `0.01 g`, `1222 °C`, `12,500 g`). **NEVER write Persian/Eastern-Arabic digits `۰–۹` or Arabic-Indic digits `٠–٩` in translation files** (`checkDigits` rejects non-ASCII digits in source files). At runtime, `DIGITS['fa-AF']` and `textDigits: true` render localized digits automatically according to the reader's settings.

### Register and Afghan Dari localization

Polite, clear, natural standard Afghan Dari using **شما** (second-person plural/polite) in explanations, notices, and guide instructions («لعاب را دو بار از الک 80 mesh تیر کنید.»). Never mix `تو` with `شما`.

Where standard Iranian Persian (`fa`) uses Iranian colloquial/administrative phrasing or Farhangestan coinages unfamiliar in Afghanistan, use natural **Afghan Dari**:

| Concept                               | Iranian (`fa`)            | Afghan Dari (`fa-AF`)                                                              | Notes                                                                                 |
| ------------------------------------- | ------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| information                           | اطلاعات                   | **معلومات**                                                                        | Standard Dari (`برگه معلومات ایمنی (SDS)`، `مرکز معلومات سموم`).                      |
| try / effort                          | تلاش                      | **کوشش**                                                                           | «لطفاً دوباره کوشش کنید.»                                                              |
| contact / ref number                  | شماره                     | **نمبر** (contact/lot/phone) / **شماره** (cone/table)                              | `نمبر تماس`, `نمبر سری ساخت (Lot)`, `شماره مخروط`. **Native check**.                  |
| doctor / vet                          | پزشک / دامپزشک            | **داکتر** / **داکتر حیوانات (وترنر)**                                              | Standard Dari medical usage.                                                          |
| hospital / clinic                     | بیمارستان / درمانگاه      | **شفاخانه** / **کلینیک**                                                           | Standard Dari medical usage.                                                          |
| fire service                          | آتش‌نشانی                 | **اطفائیه**                                                                        | Standard Dari emergency service.                                                      |
| police                                | پلیس                      | **پولیس**                                                                          | Standard Dari spelling.                                                               |
| medical emergency                     | اورژانس                   | **عاجل (اورژانس)**                                                                 | «خدمات عاجل طبی»، «حالت عاجل».                                                        |
| medical advice                        | مشاوره پزشکی              | **مشوره طبی**                                                                      | Standard Dari.                                                                        |
| cancel                                | انصراف                    | **لغو**                                                                            | Standard Dari UI button.                                                              |
| link                                  | پیوند                     | **لینک** (or **لینک / پیوند**)                                                     | Standard Dari web/UI term (`لغو لینک`).                                               |
| export                                | برون‌بری                  | **صادرکردن**                                                                       | Standard Dari software term.                                                          |
| spreadsheet                           | صفحه‌گسترده               | **جدول داده‌ها (CSV)**                                                             | Avoids Iranian Farhangestan coinage.                                                  |
| computer                              | رایانه                    | **کمپیوتر**                                                                        | Standard Dari.                                                                        |
| internet / website                    | اینترنت / وب‌سایت         | **انترنت** / **ویب‌سایت** (or **وب‌سایت**)                                         | Standard Afghan Dari orthography.                                                     |
| password                              | گذرواژه                   | **رمز عبور**                                                                       | Standard Dari UI term.                                                                |
| address                               | نشانی                     | **آدرس**                                                                           | Standard Dari (`آدرس ایمیل`, `آدرس ویب‌سایت`).                                        |
| hash                                  | درهم‌سازی                 | **هش (Hash) یک‌طرفه**                                                              | Standard Dari technical term.                                                         |
| Gregorian months                      | ژانویه…دسامبر             | **جنوری، فبروری، مارچ، اپریل، می، جون، جولای، اگست، سپتمبر، اکتوبر، نومبر، دسمبر** | Standard Afghan Dari month names.                                                     |
| Japan / Korea / Netherlands / Germany | ژاپن / کره / هلند / آلمان | **جاپان** / **کوریای جنوبی** / **هالند** / **جرمنی** (or **آلمان**)                | Standard Afghan Dari country names.                                                   |
| pottery / potter                      | سفالگری / سفالگر          | **سفالگری (کلالی)** / **سفالگر**                                                   | Keep `سفالگر / سفالگری` as primary clear term; note `کلال / کلالی`. **Native check**. |

- **Buttons and menu commands**: concise Dari action nouns or standard UI verbs («ذخیره»، «ذخیره به‌عنوان رونوشت»، «چاپ»، «مقایسه»، «حذف»، «لغو»، «ورود»، «خروج»، «ایجاد حساب»). **Native check**.
- **Errors**: plain impersonal statements («دستور یافت نشد.»، «تغییرات ذخیره نشد. لطفاً دوباره کوشش کنید.»).
- **Notices**: «ذخیره شد: …»، «این عمل قابل بازگشت نیست.»
- **Should, must, may**: keep obligations and possibilities strictly distinct.
  - "must" → **باید** («باید آزمایش شود»)
  - "must not" → **نباید** / **ممنوع است**
  - "should" → **بهتر است** / **توصیه می‌شود** (never turn "should" into `باید`)
  - "may" (possibility/hazard) → **ممکن است** / **می‌تواند** («ممکن است حاوی مقداری کوارتز ریز باشد»)
  - "may" (permission) → **می‌توانید** / **اجازه است**
  - "never" → **هرگز**; "unless" → **مگر اینکه**; "at least" → **دست‌کم** (or **حداقل**); "some" (hazard context) → **مقداری** / **برخی** (never minimize a hazard).

### Buttons, menus, headings, labels and tabs

- **Buttons**: «ذخیره»، «ذخیره و افزودن دستور بعدی»، «ذخیره به‌عنوان رونوشت»، «چاپ»، «مقایسه»، «لغو».
- **Headings, tabs, menus, page titles**: noun or noun phrase («دستورها»، «مواد اولیه»، «تنظیمات»، «ثبت‌های پخت»، «رهنماها»).
- **Field labels**: noun phrase with Latin colon `:` («نام ماده:»).
- **Confirmations**: «ذخیره شد: …».

### Capitalisation

Dari has no uppercase/lowercase distinction. Embedded Latin names, trade names, chemical formulas, and abbreviations keep their English capitalisation (`UMF`, `SG`, `LOI`, `Orton`, `Seger`, `SK`, `Glazecalc`, `N95`, `FFP2`, `HEPA`).

### Punctuation

- **Sentence end**: full stop `.` (no space before it).
- **Dari punctuation**: Perso-Arabic comma **`،`** (`U+060C`), semicolon **`؛`** (`U+061B`), question mark **`؟`** (`U+061F`); Latin colon `:` in labels and ratios (`3:1`).
- **Quotation marks**: guillemets **`«…»`** consistently (e.g., `«آبی بور»` for `"boron blue"`). Avoid mismatched ASCII `"..."` in prose; keep `''` only where ICU requires escaping straight apostrophes before `{`, `}` or `#`, or in `safety`, `regions`, `records` for kept English names.
- **Dashes and ranges**: en dash `–` without spaces between figures (`1222–1240 °C`, `مخروط 06–04`, `1–3%`); spaced en dash `–` inside sentences.
- **Ezafe and suffixes with placeholders**: NEVER attach suffixes or prepositions directly onto `{name}`, `{count}`, `{region}`, or trade names (`{name}ها` or `در{name}` is forbidden). Place a Dari noun before the placeholder or trade name: `دستور {name}`، `در منطقه {region}`، `فریت Ferro 3134`. Never call `{region}` a country (`کشور`): always say **منطقه** (or **کشور یا منطقه** where English says "country or region").

### Numbers and units

- **Digits**: ALWAYS **ASCII `0–9`** in translation files (`1.45`, `12,500 g`, `1222 °C`, `20:00`).
- **Decimal separator**: point `.` in translation files (`1.5`, `0.01 g`, `1.45` — `decimalPoint('fa-AF')` is `true`). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: comma `,` for five digits and more (`12,500 g`); four-digit temperatures ungrouped (`1222 °C`, `1000 g`).
- **Units and %**: keep international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`), with a space before the unit (`100 g`, `1222 °C`). Write `5%` with no space before `%`.
- **Inches and feet**: **اینچ** and **فوت**, with metric figure in brackets as in English (`2 اینچ (51 mm)` — **Native check**).
- **Dates**: `14 اکتوبر 2026` (ASCII digits in translations; day, Afghan Dari Gregorian month name, year).
- **Time**: 24-hour clock (`20:00`). "8pm" → `20:00`; "8 to 5" → `8 تا 17` or `08:00–17:00`.

### Plural forms (`=1` rule — CRITICAL)

CLDR in Node 24 (`Intl.PluralRules('fa-AF')`) gives Dari two cardinal categories: `one` and `other`. Because **`one` covers BOTH `0` and `1`**:

| Category | Numbers         | Example                  |
| -------- | --------------- | ------------------------ |
| `one`    | 0, 1            | 0 ماده، 1 ماده، 0 دستور  |
| `other`  | 2+, 1.5, 1000 … | 2 ماده، 5 دستور، 1.5 گرم |

In Dari, a noun after a cardinal number stays in the **singular** (`0 ماده`, `1 ماده`, `2 ماده`, `5 ماده`).

- Where `one` shows `#`, write both `one` and `other`: `{count, plural, one {# ماده} other {# ماده}}` (and keep `=0 {…}` where English has `=0`).
- **CRITICAL (`=1` rule):** Whenever English's `one` branch does **NOT** show `#` (and has no `=0`), `one` in Dari would also be selected for `0`. You **MUST** include explicit **`=1 {...}`** alongside `one {...}` and `other {...}` (for example: `{count, plural, =1 {کلید عبور خود را بردارید} one {# کلید عبور را بردارید} other {# کلید عبور را بردارید}}`). Check `server/test/plural_one_tests.ts`.

### Cones

- **مخروط پیرومتریک (مخروط)** (**show English**), `مخروط Orton` where Orton is named.
- Keep leading zeros intact: `مخروط 06`, `مخروط 6`, `مخروط 04`; `مخروط Orton 6`.
- **One number hotter / cooler**: `یک شماره داغ‌تر` / `یک شماره خنک‌تر` (`مخروط 05 از مخروط 04 خنک‌تر است`). Never say `بالاتر` or `پایین‌تر` for cone numbers.
- **SK cones**: `مخروط SK 6a`، `مخروط‌های SK` (JIS R 8101); never convert SK to Orton or call Orton cones `Seger`. **مخروط‌های Seger** only where English names European Seger cones.

### The unity formula

- **فرمول مولکولی واحد (UMF / فرمول سگر)** (**show English**); short forms: **فرمول سگر (UMF)**, **فرمول واحد**, **واحد:**. Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Dari has no grammatical gender in nouns, pronouns, or verbs. Use polite **شما** and neutral plural/generic nouns (`سفالگران`, `کاربران`, `شاگردان`) naturally.

### The reader in the guides

Address the potter directly in clear, concise sentences using polite **شما** imperatives («لعاب را دو بار از الک 80 mesh تیر کنید.») or impersonal «باید» / «می‌توانید». Keep all `{#id}`, `{{…}}`, callout tags (`> [!NOTE]`, `> [!WARNING]`), marks (`:::orton`, `::poison-lines`, etc.), and table/list structure identical to English.

### Guide titles

Keep these exact guide titles everywhere (front matter `title:`, links, `guides/fa-AF.json`, `fa-AF.json` `titles.*`, `site/fa-AF.json`, `famous/fa-AF.json`):

| Slug                         | Dari title                         |
| ---------------------------- | ---------------------------------- |
| `glazing-basics`             | اصول پایه لعاب‌سازی                |
| `making-a-glaze`             | نحوه ساخت لعاب                     |
| `safe-mixing`                | مخلوط‌کردن ایمن و تهویه            |
| `home-safety`                | خانواده خود را مسموم نکنید         |
| `firing`                     | پخت در کوره ساده                   |
| `learn-with-john-britt`      | آموزش با کورس رایگان لعاب جان بریت |
| `teaching-glaze-calculation` | آموزش محاسبه لعاب                  |

A kiln's or controller's own manual is **دفترچه رهنمای کوره** (or **دفترچه رهنما**). Keep **رهنما** for Glazecalc's guides.

### Pitfalls

- **Glaze vs enamel vs varnish**: **لعاب** (**show English**). Never **میناکاری** (enamel on metal) or **لاک / جلا** (varnish).
- **Frit vs flux**: **فریت** (**show English**) vs **گدازآور** (**show English**).
- **Kiln vs oven**: **کوره** (کوره سفالگری/سرامیک) vs **داش نانوایی / فر آشپزخانه**.
- **Bisque vs raw**: **پخت بیسکویت (بیسک)** (**show English**) vs **خام / نپخته**.
- **Earthenware, stoneware, porcelain, china clay**: **سفال کم‌حرارت (earthenware)** (**show English**), **استون‌ور (stoneware)** (**show English**), **چینی (پرسلن)** (porcelain). "China clay" is **کائولن (خاک چینی)**, never the country چین.
- **Whiting vs lime**: **کربنات کلسیم (وایتینگ)** (**show English**) vs **چونه / آهک** (CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **سیلیس (SiO₂)** vs **سیلیسیم** (element Si) vs **سیلیکون** (silicone rubber).
- **Respirator vs ventilator**: **ماسک تنفسی استاندارد (رسپیراتور)** vs **دستگاه تنفس مصنوعی (ونتیلاتور)** / **هواکش** (fan).
- **Leach test**: **آزمایش نشت فلزات** — covers all metals released into food/acid, not only lead and cadmium.
- **Specific gravity (SG)**: **وزن مخصوص (SG)** (**show English**), dimensionless ratio (`1.45`), never density in kg/m³ or g/L. In `account/fa-AF.json`, `settings.density.sg.example` is `"1.45"`.

---

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Dari                                 | Notes                                                |
| -------------------------------------------- | ------------------------------------ | ---------------------------------------------------- |
| glaze                                        | لعاب                                 | **show English**. Standard Dari/Persian ceramics.    |
| glass former                                 | شیشه‌ساز                             | **show English**. UI column «شیشه‌سازها - RO₂».      |
| flux                                         | گدازآور                              | **show English**. UI column «گدازآورها - RO».        |
| stabilizer                                   | پایدارکننده                          | **show English**. UI column «پایدارکننده‌ها - R₂O₃». |
| oxide                                        | اکسید                                | Standard chemistry.                                  |
| R₂O and RO                                   | R₂O و RO                             | Symbols never translated.                            |
| alkali, alkaline                             | قلیایی                               | Alkali oxides (R₂O), not pH sense.                   |
| unity molecular formula (UMF)                | فرمول سگر (UMF / فرمول مولکولی واحد) | **show English**. Keep UMF / سگر.                    |
| unity                                        | واحد                                 | Scaling fluxes to 1.                                 |
| limit formula (target formula)               | فرمول حد (فرمول هدف)                 | **show English**. Not a legal limit.                 |
| silica to alumina ratio                      | نسبت سیلیس به آلومینا                | **show English**.                                    |
| flux balance                                 | توازن گدازآورها                      |                                                      |
| oxide analysis (analysis, chemical analysis) | تجزیه اکسیدی (تجزیه شیمیایی)         | Weight %.                                            |
| formula (raw formula, fired)                 | فرمول (فرمول خام، فرمول پخته‌شده)    |                                                      |
| loss on ignition (LOI)                       | افت حرارتی (LOI)                     | **show English**.                                    |
| mole                                         | مول                                  | SI unit.                                             |
| molecular weight                             | وزن مولکولی (جرم مولکولی)            |                                                      |
| equivalent weight, fired weight              | وزن هم‌ارز؛ وزن پخته‌شده             |                                                      |
| melt (noun)                                  | مذاب                                 |                                                      |
| thermal expansion (expansion)                | انبساط حرارتی                        | **show English**.                                    |
| stiff, fluid, runny (viscosity)              | سفت؛ روان؛ رقیق (ویسکوزیته)          |                                                      |
| raw, fired                                   | خام؛ پخته‌شده                        |                                                      |
| gloss, satin, matte                          | براق؛ ساتن (نیمه‌مات)؛ مات           |                                                      |
| opaque, transparent, translucent, clear      | کدر؛ شفاف؛ نیمه‌شفاف؛ شفاف بی‌رنگ    |                                                      |
| stable, durable                              | پایدار؛ بادوام                       |                                                      |
| crystals, crystalline                        | بلورها؛ بلوری                        |                                                      |
| boron blue                                   | «آبی بور»                            | Keep guillemets.                                     |
| celadon                                      | سلادون                               | Native check.                                        |
| tenmoku (temmoku)                            | تنمکو (tenmoku)                      | Native check.                                        |

### 2.2 Materials and oxides

| English                                           | Dari                                                  | Notes                                                 |
| ------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| silica (SiO₂)                                     | سیلیس (SiO₂)                                          | **show English**. Standard usage.                     |
| alumina (Al₂O₃)                                   | آلومینا (Al₂O₃)                                       | Standard usage.                                       |
| boron (B₂O₃)                                      | بور (اکسید بوریک، B₂O₃)                               |                                                       |
| potash (K₂O)                                      | پتاس (اکسید پتاسیم، K₂O)                              | **show English**.                                     |
| soda (Na₂O)                                       | سودا (اکسید سدیم، Na₂O)                               | **show English**.                                     |
| lithium (Li₂O)                                    | لیتیم (Li₂O)                                          |                                                       |
| calcium, lime (CaO)                               | کلسیم؛ اکسید کلسیم (CaO)                              | Avoid «چونه/آهک» alone for CaO.                       |
| magnesium, magnesia (MgO)                         | منیزیم؛ منیزیا (MgO)                                  |                                                       |
| barium (BaO), barium carbonate                    | باریم (BaO)؛ کربنات باریم                             |                                                       |
| strontium (SrO)                                   | استرانسیم (SrO)                                       |                                                       |
| zinc (ZnO), zinc oxide                            | جست / روی (ZnO)؛ اکسید روی                            | Keep chemical clarity with «روی (ZnO)». Native check. |
| lead (PbO)                                        | سرب (PbO)                                             | Keep PbO.                                             |
| iron (red iron oxide, black iron oxide)           | آهن (اکسید آهن سرخ، اکسید آهن سیاه)                   |                                                       |
| titanium, titania (TiO₂)                          | تیتانیم؛ تیتانیا (TiO₂)                               |                                                       |
| raw materials (materials)                         | مواد خام (مواد اولیه)                                 |                                                       |
| feldspar (spar)                                   | فلدسپار                                               | **show English**.                                     |
| potash feldspar, soda feldspar                    | فلدسپار پتاسیک؛ فلدسپار سدیک                          |                                                       |
| nepheline syenite                                 | نفلین سینیت                                           | **show English**.                                     |
| Cornish stone (Cornwall stone, china stone)       | سنگ کورنیش (Cornish stone)                            |                                                       |
| kaolin (UK: china clay)                           | کائولن (خاک چینی)                                     | **show English**.                                     |
| calcined                                          | کلسینه‌شده                                            |                                                       |
| ball clay                                         | بال کلی (رس شکل‌پذیر)                                 | **show English**. Not «رس توپی» (false friend).       |
| bentonite                                         | بنتونیت                                               |                                                       |
| slip clay                                         | رس دوغابی گدازنده (slip clay)                         |                                                       |
| whiting                                           | کربنات کلسیم (وایتینگ)                                | **show English**.                                     |
| dolomite, talc                                    | دولومیت؛ تالک                                         |                                                       |
| wollastonite                                      | ولاستونیت                                             |                                                       |
| flint                                             | سنگ چخماق (فلینت)                                     | **show English**.                                     |
| quartz (free quartz, free silica)                 | کوارتز (کوارتز آزاد، سیلیس آزاد)                      |                                                       |
| frit                                              | فریت                                                  | **show English**.                                     |
| raw borates (borax, colemanite, ulexite)          | بورات‌های خام (بوراکس، کلمنیت، اولکسیت)               |                                                       |
| soda ash, bone ash, wood ash                      | خاکستر سودا (کربنات سدیم)؛ خاکستر استخوان؛ خاکستر چوب |                                                       |
| colorant                                          | رنگ‌زا                                                | **show English**.                                     |
| stain                                             | پیگمنت لعاب (استین)                                   | **show English**.                                     |
| cobalt, copper, chrome, manganese, nickel         | کبالت؛ مس؛ کروم؛ منگنز؛ نیکل                          |                                                       |
| rutile                                            | روتیل                                                 |                                                       |
| opacifier                                         | کدرکننده                                              |                                                       |
| zircon                                            | زیرکن                                                 |                                                       |
| suspender                                         | معلق‌کننده                                            |                                                       |
| refractory                                        | نسوز                                                  |                                                       |
| softening point, half-sphere point (fusion, flow) | نقطه نرم‌شدگی؛ نقطه نیم‌کره (ذوب، جریان)              | No source. Native check.                              |
| substitute (stand-in, replacement)                | جایگزین                                               |                                                       |

### 2.3 Clay, ware and firing stages

| English                         | Dari                                             | Notes                           |
| ------------------------------- | ------------------------------------------------ | ------------------------------- |
| clay body (body)                | بدنه رسی (بدنه)                                  | **show English**.               |
| ware (pot, piece)               | ظروف سفالی و سرامیکی (ظرف، قطعه)                 |                                 |
| functional ware                 | ظروف مصرفی (خوراکی)                              |                                 |
| hollowware, flatware            | ظروف گود؛ ظروف هموار (تخت)                       |                                 |
| earthenware                     | سفال کم‌حرارت (earthenware)                      | **show English**. Native check. |
| stoneware                       | استون‌ور (stoneware)                             | **show English**. Native check. |
| porcelain                       | چینی (پرسلن)                                     |                                 |
| vitreous, vitrification         | شیشه‌ای؛ شیشه‌ای‌شدن                             |                                 |
| porous, porosity                | متخلخل؛ تخلخل                                    |                                 |
| mature, maturity                | پخت کامل (بلوغ پخت)                              |                                 |
| plastic, plasticity             | شکل‌پذیر؛ شکل‌پذیری (پلاستیسیته)                 |                                 |
| greenware                       | بدنه خام (نپخته)                                 | **show English**.               |
| leather-hard                    | چرم‌سخت (نیمه‌خشک)                               |                                 |
| bone dry                        | کاملاً خشک (خشک استخوانی)                         |                                 |
| bisque (UK: biscuit)            | پخت بیسکویت (بیسک)                               | **show English**.               |
| glaze firing (UK: glost firing) | پخت لعاب                                         | **show English**.               |
| once-firing (single firing)     | تک‌پخت                                           | **show English**.               |
| slip                            | دوغاب رس (اسلیپ)                                 |                                 |
| engobe                          | انگوب                                            |                                 |
| underglaze                      | زیرلعابی                                         |                                 |
| foot                            | پایه (کف ظرف)                                    |                                 |
| low fire, mid fire, high fire   | پخت حرارت پایین؛ پخت حرارت میانی؛ پخت حرارت بالا |                                 |
| raku                            | راکو                                             |                                 |

### 2.4 Kilns, cones and firing

| English                                                                     | Dari                                                                           | Notes                            |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | کوره برقی؛ کوره گازی؛ کوره دستی                                                |                                  |
| firing, fire (verb), load                                                   | پخت؛ پختن؛ بار کوره (چیدمان)                                                   |                                  |
| kiln shelf (shelf)                                                          | طبقه کوره (تخته نسوز)                                                          |                                  |
| element                                                                     | المنت کوره                                                                     |                                  |
| cone (pyrometric cone)                                                      | مخروط پیرومتریک (مخروط)                                                        | **show English**.                |
| cone number, cone chart                                                     | شماره مخروط؛ جدول مخروط‌ها                                                     |                                  |
| self-supporting, large and small (junior) cones, bars                       | مخروط خودنگهدار؛ مخروط بزرگ و کوچک؛ میله‌های پیرومتریک                         |                                  |
| witness cone                                                                | مخروط شاهد                                                                     | **show English**.                |
| cone pack                                                                   | بسته سه‌تایی مخروط‌ها                                                          | **show English**.                |
| guide cone, firing cone, guard cone                                         | مخروط رهنما؛ مخروط پخت؛ مخروط نگهبان                                           |                                  |
| heatwork                                                                    | کار حرارتی                                                                     | **show English**.                |
| heating rate (rate, climb), peak                                            | نرخ گرمایش؛ درجه اوج                                                           |                                  |
| ramp                                                                        | شیب حرارت (رمپ)                                                                | **show English**.                |
| hold (soak)                                                                 | توقف در حرارت (نگه‌داشت)                                                       | **show English**.                |
| schedule (firing schedule, program, preset, segment)                        | برنامه پخت (برنامه، پیش‌تنظیم، مرحله)                                          |                                  |
| controller                                                                  | کنترلر کوره                                                                    |                                  |
| cone offset (offset)                                                        | اصلاح مخروط (آفست)                                                             |                                  |
| kiln sitter (Kiln-Sitter, sitter)                                           | قطع‌کن مکانیکی کوره (Kiln-Sitter)                                              | **show English**.                |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | میله حسگر؛ چنگک؛ وزنه؛ صفحه رهاساز؛ تکیه‌گاه مخروط؛ نل؛ سنجه تنظیم             | No source. Native check.         |
| limit timer                                                                 | تایمر ایمنی                                                                    |                                  |
| infinite switch (Off, Low, Medium, High)                                    | کلید چرخان پیوسته (Off، Low، Medium، High)                                     |                                  |
| pyrometer, thermocouple                                                     | پیرومتر؛ ترموکوپل                                                              |                                  |
| peephole (spy hole)                                                         | دریچه دید                                                                      |                                  |
| vent, downdraft vent, hood vent                                             | تهویه کوره؛ هواکش رو‌به‌پایین؛ هود هواکش                                       |                                  |
| candling (preheat)                                                          | پیش‌گرمایش آرام (رطوبت‌زدایی)                                                  | **show English**.                |
| burnout                                                                     | سوختن مواد آلی                                                                 |                                  |
| red heat, dull red                                                          | سرخی کوره؛ سرخ تیره                                                            |                                  |
| quartz inversion                                                            | وارونگی کوارتز                                                                 | **show English**.                |
| oxidation                                                                   | اکسایش (اکسیداسیون)                                                            | **show English**.                |
| reduction                                                                   | احیا                                                                           | **show English**.                |
| atmosphere                                                                  | اتمسفر کوره                                                                    |                                  |
| drop-and-hold                                                               | کاهش حرارت و نگه‌داشت                                                          | **show English**.                |
| slow cooling (slow cool)                                                    | سردشدن آهسته                                                                   |                                  |
| underfired, overfired                                                       | کم‌پخت؛ بیش‌پخت                                                                |                                  |
| kiln wash                                                                   | پوشش محافظ طبقه کوره                                                           |                                  |
| stilt                                                                       | سه‌پایه نسوز کوره                                                              |                                  |
| cookie                                                                      | زیرانداز نسوز (کوکی کوره)                                                      |                                  |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | مخروط‌های Seger؛ مخروط‌های Staffordshire؛ حلقه‌های Bullers؛ میله‌های Holdcroft | Keep proper names.               |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | دمپر؛ هوای اولیه؛ هوای ثانویه؛ مشعل؛ شعله رهنما؛ دمنده                         | Firing-log labels.               |
| Ox Probe                                                                    | حسگر اکسیژن (Ox Probe)                                                         | Firing-log label.                |
| Draw Tile                                                                   | کاشی نمونه‌گیری                                                                | Firing-log label.                |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | دلتا؛ تفاوت حرارت؛ مخروط‌های بالا؛ مخروط‌های پایین                             | Firing-log labels.               |
| Salt, Soda, Sawdust                                                         | نمک؛ سودا؛ اره میده (خاک‌اره)                                                  | Firing-log labels. Native check. |
| Ring {n}                                                                    | حلقه {n}                                                                       | Pyrometric ring reading.         |

### 2.5 Defects and glaze fit

| English                     | Dari                                   | Notes                           |
| --------------------------- | -------------------------------------- | ------------------------------- |
| glaze fit (fit)             | انطباق لعاب و بدنه                     | **show English**.               |
| defect                      | عیب لعاب                               |                                 |
| crazing (craze)             | ترک‌خوردگی شبکه‌ای (کریزینگ)           | **show English**.               |
| crackle                     | ترک تزیینی (کراکل)                     |                                 |
| shivering                   | لب‌پریدگی و پوسته‌شدن لبه‌ها (شیورینگ) | **show English**. Native check. |
| crawling (crawl)            | جمع‌شدگی لعاب (کرالینگ)                | **show English**. Native check. |
| pinholing (pinholes)        | سوزنک‌زدگی (سوراخ‌های سوزنی)           | **show English**.               |
| blistering (blisters)       | تاول‌زدگی (آبله‌زدگی)                  |                                 |
| running (run, runny)        | شره‌کردن                               |                                 |
| devitrification             | تبلور ناخواسته (شیشه‌زدایی)            | **show English**.               |
| dunting                     | ترک تنش حرارتی (دانتینگ)               | **show English**. Native check. |
| leaching (leach, leachable) | نشت فلزات (انحلال فلزات)               | **show English**.               |
| specks                      | لکه‌های تیره                           |                                 |
| milky, clouding             | شیری‌شدن؛ کدرشدن                       |                                 |
| dry, chalky                 | خشک؛ گچی                               |                                 |
| breaks (over edges)         | تغییر رنگ روی لبه‌ها                   |                                 |
| flashing (flash)            | رنگ‌نشینی بخار (فلشینگ)                |                                 |
| thermal shock               | شوک حرارتی                             |                                 |

### 2.6 Making and applying glaze

| English                                | Dari                                    | Notes                                                                                        |
| -------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------- |
| batch                                  | دسته (بچ)                               |                                                                                              |
| batch recipe                           | دستور وزنی                              |                                                                                              |
| base (base glaze), on top              | لعاب پایه (پایه)؛ روی پایه              |                                                                                              |
| percent, parts (parts by weight)       | فیصدی؛ بخش (بخش وزنی)                   | `فیصد / درصد` — keep `%` symbol intact for figures; in prose `فیصد / فیصدی` is natural Dari. |
| scale (weighing)                       | ترازو                                   |                                                                                              |
| tare                                   | صفرکردن ترازو (تار)                     |                                                                                              |
| slurry                                 | دوغاب لعاب                              | **show English**.                                                                            |
| slake                                  | خیساندن در آب (بدون هم‌زدن)             |                                                                                              |
| sieve (UK also: lawn)                  | الک                                     |                                                                                              |
| mesh                                   | مش (mesh)                               | Mesh numbers never translated.                                                               |
| specific gravity (SG)                  | وزن مخصوص (SG)                          | **show English**. Dimensionless ratio.                                                       |
| pint weight                            | وزن پاینت (پاینت امپریال)               |                                                                                              |
| degrees Baumé (°Bé), hydrometer        | درجه بومه (°Bé)؛ هیدرومتر               |                                                                                              |
| density (glaze density)                | چگالی لعاب (کثافت)                      |                                                                                              |
| thixotropy (thixotropic, gelled)       | تیکسوتروپی (ژله‌ای‌شدن در سکون)         | **show English**.                                                                            |
| flocculant (flocculate)                | لخته‌ساز (فلوکولانت)                    | **show English**.                                                                            |
| deflocculant                           | پراکنده‌ساز (دی‌فلوکولانت)              | **show English**.                                                                            |
| Epsom salts                            | نمک اپسوم (سولفات منیزیم)               |                                                                                              |
| CMC gum (gum, binder, brushing medium) | صمغ CMC (چسباننده)                      | Keep CMC.                                                                                    |
| suspension, settle, hard-panning       | تعلیق؛ ته‌نشینی؛ سخت‌شدن رسوب در کف ظرف |                                                                                              |
| dipping, pouring, brushing, spraying   | غوطه‌وری؛ ریختن؛ برس‌زدن؛ اسپری‌کردن    |                                                                                              |
| coat (coating)                         | لایه                                    |                                                                                              |
| wax resist                             | واکس مقاوم (واکس رزست)                  | **show English**.                                                                            |
| test tile                              | کاشی آزمایشی                            | **show English**.                                                                            |
| line blend                             | آزمایش خطی (ترکیب خطی)                  | **show English**.                                                                            |
| triaxial blend                         | آزمایش سه‌گانه (مثلثی)                  |                                                                                              |
| lot number                             | نمبر سری ساخت (Lot)                     |                                                                                              |
| technical data sheet (TDS)             | برگه معلومات فنی (TDS)                  | Distinct from برگه معلومات ایمنی (SDS).                                                      |

### 2.7 Health and safety

| English                                                | Dari                                                 | Notes                                                                                                    |
| ------------------------------------------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| dust                                                   | گردوغبار (خاک‌باد)                                   |                                                                                                          |
| respirable crystalline silica (RCS)                    | سیلیس بلوری قابل استنشاق (RCS)                       | **show English**. No Afghan statutory OEL.                                                               |
| crystalline silica, amorphous silica, cristobalite     | سیلیس بلوری؛ سیلیس آمورف؛ کریستوبالیت                |                                                                                                          |
| silicosis, COPD                                        | سیلیکوزیس؛ COPD                                      | Keep COPD.                                                                                               |
| exposure limit, action level                           | حد مجاز تماس شغلی؛ سطح اقدام                         |                                                                                                          |
| respirator                                             | ماسک تنفسی استاندارد (رسپیراتور)                     | Not دستگاه تنفس مصنوعی.                                                                                  |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                        | Never translated.                                                                                        |
| half mask, powered respirator (PAPR)                   | نیم‌ماسک؛ ماسک تنفسی موتوردار (PAPR)                 |                                                                                                          |
| fit test                                               | آزمایش تناسب ماسک                                    |                                                                                                          |
| HEPA vacuum (dust Class M)                             | جاروبرقی HEPA (کلاس گردوغبار Class M)                | Keep HEPA and Class M.                                                                                   |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | پاک‌کاری مرطوب؛ جاروکشیدن خشک                        |                                                                                                          |
| local exhaust ventilation (LEV)                        | تهویه موضعی مکنده (LEV)                              | **show English**.                                                                                        |
| make-up air                                            | هوای جایگزین                                         |                                                                                                          |
| spray booth (water-backed booth), overspray            | غرفه اسپری (پاشش)؛ ذرات اسپری سرگردان                |                                                                                                          |
| fumes (kiln fumes)                                     | دود و بخارهای کوره                                   |                                                                                                          |
| carbon monoxide (CO), CO alarm                         | مونواکسید کاربن (CO)؛ هشداردهنده CO                  |                                                                                                          |
| metal fume fever, manganism                            | تب دود فلزات؛ مسمومیت مزمن منگنز (منگانیسم)          |                                                                                                          |
| safety data sheet (SDS; older: MSDS)                   | برگه معلومات ایمنی (SDS)                             | No source. Native check.                                                                                 |
| GHS, pictogram, signal word, hazard statement          | GHS؛ علامت خطر؛ کلمه هشدار؛ عبارت خطر                | No official Dari GHS wording; Native check.                                                              |
| Not classified                                         | طبقه‌بندی نشده                                       |                                                                                                          |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | گروه 1، 2A، 2B، 3 IARC (سرطان‌زا)                    | Keep IARC and group numbers.                                                                             |
| toxic, harmful                                         | سمی؛ زیان‌آور                                        | Keep hazard levels distinct.                                                                             |
| soluble, insoluble, slightly soluble                   | محلول؛ نامحلول؛ کم‌محلول                             |                                                                                                          |
| swallow (ingestion), breathe in (inhalation)           | بلعیدن؛ تنفس‌کردن (استنشاق)                          |                                                                                                          |
| acute, chronic                                         | حاد؛ مزمن                                            |                                                                                                          |
| poison centre (poison line, poison control)            | مرکز معلومات سموم (خط سموم)                          | Afghanistan (`AF`): no standalone line; acute poisoning goes through hospital emergency / `102` / `119`. |
| blood lead test, blood lead reference value            | آزمایش سرب خون؛ مقدار مرجع سرب خون                   |                                                                                                          |
| lead-free (leadless)                                   | بدون سرب                                             |                                                                                                          |
| food safe (food-safe)                                  | ایمن برای تماس با غذا                                | **show English**.                                                                                        |
| leach test (laboratory leach test, metal release test) | آزمایش لابراتواری نشت فلزات                          | `لابراتوار` is standard Dari for laboratory.                                                             |
| liner glaze                                            | لعاب آستری (داخلی)                                   | **show English**.                                                                                        |
| contact dermatitis, barrier cream                      | درماتیت تماسی؛ کریم محافظ پوست                       |                                                                                                          |
| infrared (IR), IR-rated welding glasses, shade 3       | مادون سرخ (IR)؛ عینک ولدینگ محافظ IR با تیرگی درجه 3 | `عینک ولدینگ` / `جوشکاری`. Native check.                                                                 |
| combustible, clearance, dedicated circuit              | قابل اشتعال؛ فاصله ایمن؛ لین برق اختصاصی             |                                                                                                          |

### 2.8 The app's own words

| English                                                                                | Dari                                                                              | Notes                                |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------ |
| recipe (Recipes)                                                                       | دستور (دستورها)                                                                   | Glaze recipe.                        |
| studio notebook (notebook)                                                             | دفترچه کارگاه (دفترچه یادداشت)                                                    |                                      |
| material (Materials)                                                                   | ماده (مواد اولیه)                                                                 |                                      |
| My materials                                                                           | مواد من                                                                           |                                      |
| Standard (standard materials)                                                          | استاندارد (مواد استاندارد)                                                        |                                      |
| library                                                                                | کتابخانه مواد                                                                     | Built-in list of standard materials. |
| additive (Additives)                                                                   | افزودنی (افزودنی‌ها)                                                              |                                      |
| amount (Amount)                                                                        | مقدار                                                                             |                                      |
| Share                                                                                  | سهم                                                                               | % of batch, not sharing with others. |
| To percent, To parts, Scale to a batch, Scale                                          | تبدیل به فیصدی (درصد)؛ تبدیل به بخش؛ تنظیم برای دسته؛ تغییر مقیاس                 |                                      |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | اندازه دسته؛ فهرست وزن‌کشی؛ وزن‌کردن در ظرف؛ وزن‌کردن؛ وزن‌شد؛ جمع تجمعی؛ جمع کل  | Native check.                        |
| Unity formula (Unity)                                                                  | فرمول سگر / فرمول واحد (واحد)                                                     |                                      |
| Wildcards                                                                              | سایر اکسیدها                                                                      | Colorants/opacifiers column.         |
| Compare                                                                                | مقایسه                                                                            |                                      |
| Save, Save and add next recipe, Save as a copy, Print                                  | ذخیره؛ ذخیره و افزودن دستور بعدی؛ ذخیره به‌عنوان رونوشت؛ چاپ                      |                                      |
| swap (Try modern materials and compare, Undo the swap)                                 | جایگزینی (آزمایش مواد امروزی و مقایسه؛ بازگرداندن جایگزینی)                       |                                      |
| like for like, gram for gram, one for one, pound for pound                             | یک‌به‌یک؛ گرم به گرم؛ پوند به پوند                                                |                                      |
| Suggest amounts and compare                                                            | پیشنهاد مقادیر و مقایسه                                                           |                                      |
| Replace lead (Replace lead and compare)                                                | جایگزینی سرب (جایگزینی سرب و مقایسه)                                              |                                      |
| Match with what I have (Match and compare)                                             | تطبیق با موجودی من (تطبیق و مقایسه)                                               |                                      |
| materials on hand (the shelf)                                                          | مواد موجود در دسترس (الماری / قفسه مواد)                                          |                                      |
| Materials to try, Must use                                                             | مواد برای آزمایش؛ باید استفاده شود                                                |                                      |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | حذف شود؛ مقدار بیشتر مجاز است؛ افزودن؛ جایگزین شود؛ محاسبه دوباره؛ نکات قابل توجه |                                      |
| Discontinued, Hard to get, Historical                                                  | توقف تولید؛ کمیاب؛ تاریخی                                                         |                                      |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | جایگزین پیشنهادی؛ مشابه؛ جایگزین برای؛ نام‌های دیگر؛ سازنده؛ خطرات                |                                      |
| Kind (All kinds)                                                                       | نوع (همه انواع)                                                                   |                                      |
| Sold in, Where you work                                                                | عرضه‌شده در؛ محل کار شما                                                          |                                      |
| Firing logs (firing record)                                                            | ثبت‌های پخت (گزارش پخت)                                                           |                                      |
| field, row                                                                             | فیلد (ستون)؛ ردیف                                                                 |                                      |
| trial (Your trial, Try it now, Discard trial)                                          | دوره آزمایشی (دوره آزمایشی شما؛ اکنون امتحان کنید؛ حذف دوره آزمایشی)              | Never «مهمان» (guest).               |
| Typing amounts                                                                         | واردکردن مقادیر                                                                   |                                      |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | پخت (بر اساس مخروط‌های Orton؛ بر اساس درجه حرارت، مانند برنامه کنترلر کوره)       |                                      |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | چگالی لعاب (وزن مخصوص؛ درجه بومه؛ وزن پاینت)                                      |                                      |
| Light or dark, Colors                                                                  | روشن یا تیره؛ رنگ‌ها                                                              |                                      |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | وزن دسته (گرم؛ پوند و اونس)؛ گرم در ورقه‌های چاپی                                 |                                      |
| Lead (Off, On, Turn lead on, Keep it off)                                              | سرب (خاموش؛ روشن؛ فعال‌کردن سرب؛ غیرفعال بماند)                                   |                                      |
| English terms (Show the English after key terms)                                       | اصطلاحات انگلیسی (نمایش معادل انگلیسی پس از اصطلاحات کلیدی)                       |                                      |
| Translation notice (About this translation, Suggest a correction, Read the English)    | یادداشت ترجمه (درباره این ترجمه؛ پیشنهاد اصلاح؛ مطالعه متن انگلیسی)               |                                      |
| Trash                                                                                  | سطل زباله                                                                         |                                      |
| Remove (Yes, remove), Delete my account                                                | حذف (بله، حذف شود)؛ حذف حساب کاربری من                                            |                                      |

### 2.9 Signing in

| English           | Dari                    | Notes             |
| ----------------- | ----------------------- | ----------------- |
| two-step sign-in  | ورود دومرحله‌ای         | Standard UI.      |
| authenticator app | برنامه احراز هویت       | Standard UI.      |
| setup key         | کلید تنظیم (راه‌اندازی) | Standard UI.      |
| QR code           | کد QR                   | Standard UI.      |
| passkey           | کلید عبور (Passkey)     | Native check.     |
| recovery code     | کد بازیابی              | Standard UI.      |
| security key      | کلید امنیتی             | Standard UI.      |
| sign in           | ورود                    | Standard UI.      |
| sign out          | خروج                    | Standard UI.      |
| account           | حساب کاربری             | Standard UI.      |
| password          | رمز عبور                | Standard Dari UI. |
| trusted device    | دستگاه مورد اعتماد      | Standard UI.      |

### 2.10 Additional technical and UI terms

| English                                     | Dari                                                  | Notes            |
| ------------------------------------------- | ----------------------------------------------------- | ---------------- |
| Stull chart                                 | نمودار Stull                                          | UI & guides.     |
| molar mass                                  | وزن (جرم) مولی                                        | Chemistry.       |
| phosphorus, zirconium, antimony, fluorine   | فسفر؛ زیرکونیم؛ آنتیموان؛ فلوئور                      | Elements.        |
| borosilicate, biaxial                       | بوروسیلیکات؛ دومحوره                                  | Recipe/blends.   |
| pit (firing process)                        | پخت گودالی (چاله‌ای)                                  | Process label.   |
| workbench, guided steps (form layout)       | میز کار؛ مراحل رهنما                                  | Recipe UI.       |
| mix ticket                                  | برگه اختلاط                                           | Batch printout.  |
| dry-footing, wadding                        | بدون لعاب نگه‌داشتن کف ظرف؛ خمیر نسوز زیر ظرف (ودینگ) | Firing/records.  |
| mirror test, bending face                   | آزمایش آینه؛ وجه خمش                                  | Firing guide.    |
| shrinkage, water absorption                 | انقباض (جمع‌شدگی)؛ جذب آب                             | Teaching guide.  |
| alkaline earths                             | فلزات قلیایی خاکی                                     | Glazing basics.  |
| cristobalite inversion                      | وارونگی کریستوبالیت                                   | Firing/basics.   |
| inhalable fraction, nuisance dust           | بخش قابل استنشاق؛ گردوغبار مزاحم                      | Safety/records.  |
| sensory/respiratory sensitiser              | حساسیت‌زای پوستی و تنفسی                              | Safety/records.  |
| stannosis, skeletal fluorosis               | استانوزیس؛ فلوئوروزیس اسکلتی                          | Health hazards.  |
| access token, connected app, pending change | توکن دسترسی؛ برنامه متصل؛ تغییر در انتظار تأیید       | Account/apps UI. |

---

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **اینچ** and **فوت**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside فرمول سگر; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                    | Dari                             | Note                                            |
| ------------------------------------------ | -------------------------------- | ----------------------------------------------- |
| fired at cone (data sheet)                 | پخته‌شده در مخروط                | Not مخروط پخت (the firing cone of a cone pack). |
| water of plasticity                        | آب شکل‌پذیری                     | As the clay file already writes it.             |
| finer than 1 µm                            | ریزتر از 1 µm                    | Particle-size heading.                          |
| particle size                              | اندازه ذرات                      | As the root file's meta text.                   |
| dry strength                               | استحکام خشک                      | As the records.                                 |
| density of the solids                      | چگالی جامدات                     | In g/cm³; not وزن مخصوص (SG).                   |
| terra cotta, red earthenware               | تراکوتا؛ سفال سرخ                | As the clay guide: تراکوتا (سفال سرخ).          |
| white earthenware                          | سفال کم‌حرارت سفید               | As the clay guide.                              |
| flameware                                  | ظروف مقاوم در برابر شعله         | As the records. Native check.                   |
| paper clay                                 | رس کاغذی                         | Native check.                                   |
| throwing                                   | چرخ‌کاری                         | As the clay file and guide.                     |
| handbuilding                               | شکل‌دهی دستی                     | Native check.                                   |
| slip casting                               | ریخته‌گری دوغابی                 | Casting slip is دوغاب ریخته‌گری.                |
| pressing                                   | پرس‌کاری                         | Native check.                                   |
| jiggering, jollying                        | شکل‌دهی با جیگر؛ شکل‌دهی با جولی | Native check.                                   |
| extruding (extrusion)                      | اکستروژن                         | As the records; the guide writes اکسترودشده.    |
| sculpture                                  | مجسمه‌سازی                       | As the records.                                 |
| terra sigillata                            | ترا سیگیلاتا                     | Native check.                                   |
| fire clay                                  | رس نسوز                          | Records: رس نسوز (فایرکلی).                     |
| stoneware clay, earthenware clay, red clay | رس استون‌ور؛ رس سفالی؛ رس سرخ    | Native check.                                   |
| plasticizer                                | شکل‌پذیرکننده                    | Not نرم‌کننده. As chemistry and the records.    |
| grog, molochite                            | شاموت؛ مولوکیت                   | The clay file writes شاموت (گراگ).              |
| kyanite, pyrophyllite                      | کیانیت؛ پیروفیلیت                | As the records.                                 |
| pressure cooker, autoclave                 | دیگ بخار (زودپز)؛ اتوکلاو        | The clay guide writes اتوکلاو. Native check.    |
| glaze-body bend test (GBBT)                | آزمایش خمش لعاب و بدنه (GBBT)    | Keep GBBT. Native check.                        |
| passed, crazed, shivered (fit results)     | موفق؛ ترک‌خورده؛ لب‌پریده        | As the clay guide's benchmarks.                 |
