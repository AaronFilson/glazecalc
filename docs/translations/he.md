# עברית: מדריך סגנון ומונחון (he)

For translating Glazecalc into Hebrew (`he`), in standard modern Hebrew (עברית תקנית, Hebrew script, right to left, without niqqud) for potters in Israel (region `IL`, to be added). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Hebrew message and guide follows this page: one Hebrew word for one thing. Terms come from Israeli ceramic suppliers (Minerco), Hebrew Wikipedia, Israeli occupational-safety and food-contact regulations, the Israel National Poison Information Center (Rambam), and Google Hebrew localization pages. Where no Hebrew ceramics source was read for a term, the Notes say **No source** and **Native check** so an Israeli potter can verify it before release.

Main sources, cited below by short name (all read 2026-11-28 via search summaries unless noted):

- **Minerco**: מינרקו (Minerco, Netanya), [minerco.co.il](https://www.minerco.co.il/): חומרי גלם, קאולין, פלדספר, סיליקה, פריטה, גלזורה, שריפת ביסק, חימר, אבנית (Stoneware), פורצלן, קונוס אורטון.
- **he.wikipedia**: Hebrew Wikipedia articles [קרמיקה](https://he.wikipedia.org/wiki/%D7%A7%D7%A8%D7%9E%D7%99%D7%A7%D7%94), [זיגוג (קרמיקה)](<https://he.wikipedia.org/wiki/%D7%96%D7%99%D7%92%D7%95%D7%92_(%D7%A7%D7%A8%D7%9E%D7%99%D7%A7%D7%94)>), [קאוליניט](https://he.wikipedia.org/wiki/%D7%A7%D7%90%D7%95%D7%9C%D7%99%D7%A0%D7%99%D7%98), [ביסקוויט (קרמיקה)](<https://he.wikipedia.org/wiki/%D7%91%D7%99%D7%A1%D7%A7%D7%95%D7%95%D7%99%D7%98_(%D7%A7%D7%A8%D7%9E%D7%99%D7%A7%D7%94)>): גלזורה / זיגוג, חרסית סינית, שריפת ביסקוויט, פצלת השדה, מתך, כבשן.
- **OSH 1984**: תקנות הבטיחות בעבודה (גהות תעסוקתית ובריאות הציבור והעובדים באבק מזיק), התשמ"ד-1984 ([gov.il](https://www.gov.il/), [osh.org.il](https://www.osh.org.il/)): סיליקה גבישית, סיליקוזיס, אבק מזיק, מערכות יניקה מקומית, מסכות נשימה.
- **SII / ת"י 1003**: מכון התקנים הישראלי ומשרד הבריאות ([sii.org.il](https://www.sii.org.il/), [health.gov.il](https://www.health.gov.il/), [hermonlabs.co.il](https://www.hermonlabs.co.il/)): זליגת עופרת וקדמיום מכלים הבאים במגע עם מזון, סדרת ת"י 1003.
- **Rambam**: המרכז הארצי למידע בהרעלות, הקריה הרפואית רמב"ם ([rambam.org.il](https://www.rambam.org.il/)).
- **Google**: Google Account Help in Hebrew ([support.google.com/accounts](https://support.google.com/accounts/answer/185839?hl=iw)): «אימות דו-שלבי», «מפתח גישה», «קוד», «סיסמה».
- **CLDR**: Node 24 (`ICU` / `CLDR 48`) verified on 2026-11-28: `Intl.PluralRules('he')` gives `['one', 'two', 'other']`, decimal point (`12,345.6`), `latn` digits (`0–9`).

Not reached: full text of the Academy of the Hebrew Language chemistry/ceramics term bank, the full Hebrew text of ת"י 1003, and the Microsoft Hebrew Localization Style Guide PDF. `IL` region data is not yet built in `lib/regions/`. Rows relying on general Hebrew technical usage rather than a directly read supplier bag or standard are marked **No source** and **Native check**.

## 1. Style sheet

### Register

Polite, direct second-person or impersonal Hebrew, avoiding gendered address where possible. In modern Hebrew software, imperative plural or impersonal infinitive/passive phrasing is standard for neutral UI copy; in guides, use second-person plural imperative («נפו את הגלזורה פעמיים», «הרכיבו מסכת נשימה») or infinitive («יש להרכיב מסכת נשימה») rather than masculine-singular imperative («נפה», «הרכב»).

- **Buttons and menu commands**: **infinitive** or **action noun** (Hebrew UI standard that avoids masculine/feminine verb endings): «שמירה» or «לשמור» (prefer concise **action noun / infinitive**: «שמירה», «הדפסה», «השוואה», «מחיקה», «ביטול», or imperative plural where UI convention expects a direct verb; keep one pattern consistently — use **infinitive/action noun** for standalone buttons like «שמירה», «הדפסה», «השוואה», «ביטול», «הוספת חומר»). **Native check**.
- **Errors**: impersonal statements, never blaming the user («המתכון לא נמצא.», «לא ניתן לשמור את השינויים. יש לנסות שוב.»).
- **Notices**: «נשמר: …» (passive), «לא ניתן לבטל פעולה זו.»
- **Should, must, may**: keep them strictly distinct. "must" → **חובה** / **חייב** / **יש ל-** («יש לבדוק את הכלי במעבדה»); "must not" → **אסור** («אסור לשאוף את האבק»); "should" → **מומלץ** / **כדאי** / **ראוי** («מומלץ להשתמש במסכת נשימה»); "may" (hazard/possibility) → **עלול** / **עשוי** («עלול להכיל קוורץ דק»); "may" (permission) → **ניתן** / **אפשר**. Never turn "should" into «חובה» or soften "must" into «מומלץ». "must be tested" means the test must be performed («יש לבצע בדיקת זליגה»), not passed. "some" (some fine quartz) → **כמות מסוימת של** / **מעט** (keeping the hazard sense without minimizing it to "harmless").

### Script, direction and fonts

- **Hebrew script**, right to left (`dir: 'rtl'`), Unicode NFC. Write without vowel points (ניקוד), except where needed to disambiguate a homograph.
- **Embedded LTR**: oxide formulas (`SiO₂`, `Al₂O₃`), trade names (`Orton`, `Ferro 3134`), units (`°C`, `g`, `mg/m³`), and numbers (`0–9`) keep their natural LTR order inside RTL text. Use CSS/Unicode isolation naturally; do not insert stray RTL/LTR marks unless needed around punctuation.
- **Fonts**: check `client/styles.scss` before go-live to ensure a clean Hebrew fallback stack is set if Lora lacks Hebrew glyphs (currently `client/styles.scss` has no `he` entry in `$gc-script-fonts` and falls back to `Georgia, 'Noto Serif', serif`).

### Buttons, menus, headings, labels and tabs

- **Buttons**: concise action noun / infinitive («שמירה», «שמירה כעותק», «הדפסה», «השוואה», «ביטול»).
- **Headings, tabs, menus, page titles**: noun or noun phrase («מתכונים», «חומרי גלם», «הגדרות», «יומני שריפה», «מדריכים»).
- **Field labels**: noun phrase with a colon where English has one («שם החומר:»).
- **Confirmations**: «נשמר: …».

### Capitalisation

Hebrew has no uppercase/lowercase distinction. Embedded Latin names, trade names, chemical formulas, and abbreviations keep their English capitalisation (`UMF`, `SG`, `LOI`, `Orton`, `Seger`, `Glazecalc`, `N95`, `FFP2`, `HEPA`).

### Punctuation

- **Sentence end**: Latin full stop `.` (no space before it).
- **Comma, question mark, colon**: `,` `?` `:` (no space before them; one space after).
- **Quotation marks**: `"`…`"` or `״`…`״` (use typographic `“…”` or standard straight `"…"` consistently — in Hebrew prose `"…"` is standard; keep quotes around `"כחול בורון"` for `"boron blue"`). Never wrap UI button names in quotes unnecessarily.
- **Apostrophe / geresh**: use `׳` (geresh) or typographic `’` where Hebrew spelling needs one; write straight `''` only where README requires (before `{`, `}` or `#`, and in `safety`, `regions`, `records`).
- **Dashes and ranges**: en dash `–` without spaces between figures («1222–1240 °C», «קונוסים 06–04», «1–3%»); spaced en dash `–` inside sentences.
- **Prefixes and placeholders**: Hebrew prepositional prefixes (`ב־`, `ל־`, `מ־`, `ה־`, `ו־`) must **never** be glued directly onto placeholders (`ב{name}` is hard to read with RTL/LTR boundaries and variable values). Always place a generic Hebrew noun before the placeholder: «במתכון {name}», «עבור האזור {region}», «פריטה Ferro 3134». Never call `{region}` a country («מדינה»): always say **אזור** (Hong Kong is a region, not a country).

### Numbers and units

- **Digits**: ASCII `0–9` only.
- **Decimal separator**: point `.` («1.5», «0.01 g», «1.45»). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: comma `,` for five digits and more («12,500 g»); four-digit temperatures ungrouped («1222 °C», «1000 g»).
- **Units and %**: keep international symbols untouched (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`), with a space before the unit («100 g», «1222 °C»). No space before `%` («5%») or with a thin space; `5%` matches English and Israeli usage.
- **Inches and feet**: **אינץ׳** (אינצ׳ים) and **רגל** (רגליים), with metric figure in brackets as in English («2 אינצ׳ים (51 מ״מ)» or keep `mm` symbol: «2 אינצ׳ים (51 mm)»).
- **Dates**: «14 באוקטובר 2026» (day, ב + month name, year; Gregorian calendar, matching Node 24 CLDR `14 באוקטובר 2026`).
- **Time**: 24-hour clock («20:00»). "8pm" → «20:00»; "8 to 5" → «8 עד 17» or «08:00–17:00».

### Plural forms

CLDR in Node 24 (`Intl.PluralRules('he')`) gives Hebrew three cardinal categories: `one`, `two`, `other`.

| Category | Numbers            | Masculine (מתכון / חומר) | Feminine (גלזורה / שריפה) |
| -------- | ------------------ | ------------------------ | ------------------------- |
| `one`    | 1                  | 1 מתכון (מתכון אחד)      | 1 גלזורה (גלזורה אחת)     |
| `two`    | 2                  | 2 מתכונים                | 2 גלזורות                 |
| `other`  | 0, 3+, 1.5, 1000 … | 0 מתכונים, 5 מתכונים     | 0 גלזורות, 5 גלזורות      |

Write all three branches (`one`, `two`, `other`) in every ICU plural message, keeping `=0 {…}` where English has it:
`{count, plural, one {# חומר} two {# חומרים} other {# חומרים}}` (use dual noun forms in `two` only where natural in Hebrew time/unit expressions such as `שעתיים`, `יומיים`).

### Cones

Israeli potters and Minerco say **קונוס אורטון** (Orton cone) / **קונוס** (pl. **קונוסים**).

- Keep leading zeros intact: «קונוס 06», «קונוס 6», «קונוס 04».
- **One number hotter / cooler**: «חם במספר אחד» / «קר במספר אחד» (קונוס 05 קר יותר מקונוס 04). Never say «גבוה יותר» (higher) or «נמוך יותר» (lower) for cone numbers.
- **SK cones**: «קונוס SK 6a», «קונוסי SK» (JIS R 8101); never convert SK to Orton or call Orton cones «קונוס זגר». **קונוסי זגר (Seger)** appears only where English names European Seger cones.

### The unity formula

**נוסחת זגר (UMF)** or **נוסחה מולקולרית מאוחדת (UMF)** — **Native check** on whether Israeli studios say «נוסחת זגר (UMF)» or «נוסחת יוניטי (UMF)» first. Use one term consistently: **נוסחת יוניטי (UMF)** (short: **נוסחת יוניטי** / **יוניטי:**) with **נוסחת זגר** noted at first mention on a page. Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Hebrew marks grammatical gender on verbs, adjectives, and second-person pronouns. Avoid gendered singular imperatives (`אתה` / `את` forms): use **infinitives / impersonal constructions** («יש לנפות», «ניתן לשמור», «מומלץ להרכיב») or **plural forms** («נפו», «הרכיבו», «אופים/קדרות» → «עוסקים בקרמיקה», «יוצרים»). Never use slashed forms (`שמור/י`, `משתמש/ת`).

### The reader in the guides

Use plural imperative or impersonal `יש ל-` / `ניתן ל-` in short plain sentences («נפו את הגלזורה פעמיים דרך נפת 80 mesh.»). Keep all `{#id}`, `{{…}}` blocks, callouts, and table structures intact.

### The app's feature names

Keep exact UI names from section 2.8 without quotes. The app's five guides are **מדריך** (pl. **מדריכים**; e.g., «מדריך [שריפה בכבשן בסיסי]»). A kiln's or controller's own manual is **ספר הוראות** (or **מדריך הוראות של היצרן** / **חוברת הפעלה**). Never use **מדריך** alone for a kiln's manual so the reader never confuses the two.

### EU law

Israel is not an EU member state; Israeli food-contact standards (**ת"י 1003**) and occupational dust rules (**תקנות הבטיחות בעבודה (אבק מזיק), התשמ"ד-1984**) apply locally once `IL` region data is added. Where English names EU directives (`Directive 84/500/EEC`, `Directive (EU) 2017/2398`, `CLP Regulation (EC) No 1272/2008`), translate the title plainly into Hebrew and keep the directive numbers exact: «דירקטיבה 84/500/EEC», «תקנת CLP (EC) No 1272/2008».

### Pitfalls

- **Glaze vs enamel vs varnish**: use **גלזורה** (Minerco, he.wikipedia: standard studio word; note **זיגוג** as the formal Hebrew noun in he.wikipedia; **show English**). Never **אמייל** (enamel on metal) or **לכה** (varnish).
- **Frit vs flux**: **פריטה** (Minerco: factory-melted glass) vs **מתך** (he.wikipedia: flux oxide). Never confuse them.
- **Kiln vs oven**: **כבשן** (he.wikipedia: ceramic kiln; **Native check** vs colloquial **תנור קרמיקה**) vs **תנור אפייה** (kitchen oven).
- **Bisque vs raw**: **ביסק** / **שריפת ביסק** (Minerco; he.wikipedia: ביסקוויט) vs **גולמי** / **לא שרוף** (raw, unfired).
- **Earthenware, stoneware, porcelain, china clay**: **חרס** / **אדמית** (earthenware, Minerco), **אבנית (Stoneware)** (Minerco: חימר אבנית), **פורצלן** / **חרסינה** (porcelain, Minerco). "China clay" is **קאולין** (חרסית סינית, he.wikipedia), never the country סין.
- **Whiting vs lime**: **גיר טחון (פחמת הסידן)** / **whiting** (calcium carbonate, CaCO₃) vs **סיד** (lime, CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **סיליקה** (צורן דו-חמצני, SiO₂) vs **צורן** (silicon, Si) vs **סיליקון** (silicone rubber).
- **Respirator vs ventilator**: **מסכת נשימה** / **נשמית** (filtering respirator, OSH 1984) vs **מנשם** (hospital ventilator) / **מאוורר** (fan).
- **Leach test**: **בדיקת זליגה (מיצוי מתכות)** — covers all metals released into food/acid, not only lead and cadmium unless English names them.
- **Specific gravity (SG)**: **משקל סגולי (SG)** (relative density, dimensionless ratio such as 1.45, never density in kg/m³ or g/L). `guides.density.sg` writes «משקל סגולי {value}».

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Hebrew                               | Notes                                                                            |
| -------------------------------------------- | ------------------------------------ | -------------------------------------------------------------------------------- |
| glaze                                        | גלזורה                               | **show English**. Minerco («גלזורה»); he.wikipedia also gives זיגוג. Verb: לזגג. |
| glass former                                 | יוצר זכוכית                          | **show English**. he.wikipedia / Minerco («יוצר זכוכית»).                        |
| flux                                         | מתך                                  | **show English**. he.wikipedia («מַתְּךָ»).                                          |
| stabilizer                                   | מייצב                                | **show English**. Standard glaze chemistry. Native check.                        |
| oxide                                        | תחמוצת (אוקסיד)                      | Standard Hebrew chemistry («תחמוצת»).                                            |
| R₂O and RO                                   | R₂O ו־RO                             | Symbols never translated.                                                        |
| alkali, alkaline                             | אלקלי; אלקליני                       | Standard chemistry (R₂O fluxes).                                                 |
| unity molecular formula (UMF)                | נוסחת יוניטי (UMF) / נוסחת זגר       | **show English**. No source. Native check.                                       |
| unity                                        | יוניטי (אחדות)                       | No source. Native check.                                                         |
| limit formula (target formula)               | נוסחת גבול (נוסחת יעד)               | **show English**. No source; not a legal limit. Native check.                    |
| silica to alumina ratio                      | יחס סיליקה לאלומינה                  | **show English**. No source. Native check.                                       |
| flux balance                                 | איזון מתכים                          | No source. Native check.                                                         |
| oxide analysis (analysis, chemical analysis) | אנליזת תחמוצות (אנליזה כימית)        | No source. Native check.                                                         |
| formula (raw formula, fired)                 | נוסחה (נוסחה גולמית, נוסחה שרופה)    | No source. Native check.                                                         |
| loss on ignition (LOI)                       | הפסד בשריפה (LOI)                    | **show English**. No source. Native check.                                       |
| mole                                         | מול                                  | Standard chemistry unit.                                                         |
| molecular weight                             | משקל מולקולרי                        | Standard chemistry term.                                                         |
| equivalent weight, fired weight              | משקל אקוויוולנטי; משקל לאחר שריפה    | No source. Native check.                                                         |
| melt (noun)                                  | נתך (תמיסה מותכת)                    | No source. Native check.                                                         |
| thermal expansion (expansion)                | התפשטות תרמית                        | **show English**. Standard physics/ceramics.                                     |
| stiff, fluid, runny (viscosity)              | צמיג; זורם; נוזלי (צמיגות)           | No source. Native check.                                                         |
| raw, fired                                   | גולמי (לא שרוף); שרוף                | Standard pottery terms.                                                          |
| gloss, satin, matte                          | מבריק; סאטן; מט                      | Standard glaze surfaces.                                                         |
| opaque, transparent, translucent, clear      | אטום; שקוף; שקוף למחצה; שקוף חסר צבע | Standard glaze optics.                                                           |
| stable, durable                              | יציב; עמיד                           | Standard terms.                                                                  |
| crystals, crystalline                        | גבישים; גבישי                        | OSH 1984 («גבישית»).                                                             |
| boron blue                                   | "כחול בורון"                         | Keep quotes. No source. Native check.                                            |
| celadon                                      | סלדון                                | Established glaze name.                                                          |
| tenmoku (temmoku)                            | טנמוקו                               | Japanese loanword. Native check.                                                 |

### 2.2 Materials and oxides

| English                                           | Hebrew                                      | Notes                                                             |
| ------------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------- |
| silica (SiO₂)                                     | סיליקה (צורן דו-חמצני, SiO₂)                | **show English**. Minerco, OSH 1984. Not צורן (Si) or סיליקון.    |
| alumina (Al₂O₃)                                   | אלומינה (תחמוצת אלומיניום, Al₂O₃)           | Standard ceramics term.                                           |
| boron (B₂O₃)                                      | בורון (תחמוצת בורון, B₂O₃)                  | Standard ceramics term.                                           |
| potash (K₂O)                                      | אשלג (תחמוצת אשלגן, K₂O)                    | **show English**. Keep K₂O clear vs potassium carbonate.          |
| soda (Na₂O)                                       | סודה (תחמוצת נתרן, Na₂O)                    | **show English**. Keep Na₂O clear vs soda ash.                    |
| lithium (Li₂O)                                    | ליתיום (תחמוצת ליתיום, Li₂O)                | Standard chemistry.                                               |
| calcium, lime (CaO)                               | סידן; תחמוצת סידן (CaO)                     | Avoid «סיד» alone where CaO oxide is meant.                       |
| magnesium, magnesia (MgO)                         | מגנזיום; מגנזיה (תחמוצת מגנזיום, MgO)       | Standard chemistry.                                               |
| barium (BaO), barium carbonate                    | בריום (BaO); בריום קרבונט                   | Standard chemistry.                                               |
| strontium (SrO)                                   | סטרונציום (SrO)                             | Standard chemistry.                                               |
| zinc (ZnO), zinc oxide                            | אבץ (ZnO); תחמוצת אבץ                       | Standard chemistry.                                               |
| lead (PbO)                                        | עופרת (PbO)                                 | ת"י 1003 («עופרת»).                                               |
| iron (red iron oxide, black iron oxide)           | ברזל (תחמוצת ברזל אדומה, תחמוצת ברזל שחורה) | Standard chemistry.                                               |
| titanium, titania (TiO₂)                          | טיטניום; טיטניה (טיטניום דו-חמצני, TiO₂)    | Standard chemistry.                                               |
| raw materials (materials)                         | חומרי גלם (חומרים)                          | Minerco («חומרי גלם»).                                            |
| feldspar (spar)                                   | פלדספר (פצלת השדה)                          | **show English**. Minerco («פלדספר»); he.wikipedia («פצלת השדה»). |
| potash feldspar, soda feldspar                    | פלדספר אשלגני; פלדספר נתרני                 | No source. Native check.                                          |
| nepheline syenite                                 | נפלין סיאניט                                | **show English**. Standard mineralogy. Native check.              |
| Cornish stone (Cornwall stone, china stone)       | אבן קורנוול                                 | No source. Native check.                                          |
| kaolin (UK: china clay)                           | קאולין (חרסית סינית)                        | **show English**. Minerco («קאולין»), he.wikipedia.               |
| calcined                                          | שרוף מראש (קלציני)                          | No source. Native check.                                          |
| ball clay                                         | בול קליי (Ball Clay)                        | **show English**. No Hebrew bag source read. Native check.        |
| bentonite                                         | בנטוניט                                     | Standard mineral name.                                            |
| slip clay                                         | חרסית סליפ (חימר זיגוג טבעי)                | No source. Native check.                                          |
| whiting                                           | ווייטינג (גיר טחון, פחמת הסידן)             | **show English**. No source. Not סיד. Native check.               |
| dolomite, talc                                    | דולומיט; טלק                                | Standard mineral names.                                           |
| wollastonite                                      | וולסטוניט                                   | Standard mineral name.                                            |
| flint                                             | צור (פלנט)                                  | **show English**. No source. Native check.                        |
| quartz (free quartz, free silica)                 | קוורץ (קוורץ חופשי, סיליקה חופשית)          | OSH 1984 / Minerco («קוורץ»).                                     |
| frit                                              | פריטה                                       | **show English**. Minerco («פריטה»).                              |
| raw borates (borax, colemanite, ulexite)          | בוראטים גולמיים (בוראקס, קולמניט, אולקסיט)  | No source. Native check.                                          |
| soda ash, bone ash, wood ash                      | אפר סודה (נתרן פחמתי); אפר עצמות; אפר עץ    | No source. Native check.                                          |
| colorant                                          | חומר צביעה (תחמוצת צביעה)                   | **show English**. No source. Native check.                        |
| stain                                             | פיגמנט קראמי (סטיין)                        | **show English**. No source. Native check.                        |
| cobalt, copper, chrome, manganese, nickel         | קובלט; נחושת; כרום; מנגן; ניקל              | Standard element names.                                           |
| rutile                                            | רוטיל                                       | Standard mineral name.                                            |
| opacifier                                         | חומר מאטים (מעכיר)                          | No source. Native check.                                          |
| zircon                                            | זירקון (סיליקט זירקוניום)                   | Standard mineral name.                                            |
| suspender                                         | חומר תרחיף (משהה שקיעה)                     | No source. Native check.                                          |
| refractory                                        | חסין אש (עמיד לחום)                         | Standard ceramics term.                                           |
| softening point, half-sphere point (fusion, flow) | נקודת ריכוך; נקודת חצי-כדור (התכה, זרימה)   | No source. Native check.                                          |
| substitute (stand-in, replacement)                | תחליף                                       | Standard term.                                                    |

### 2.3 Clay, ware and firing stages

| English                         | Hebrew                                   | Notes                                             |
| ------------------------------- | ---------------------------------------- | ------------------------------------------------- |
| clay body (body)                | גוף החימר (גוף הכלי)                     | **show English**. Minerco («גופי חימר»).          |
| ware (pot, piece)               | כלים (כלי)                               | ת"י 1003 («כלי חרס»).                             |
| functional ware                 | כלים שימושיים                            | Standard studio term.                             |
| hollowware, flatware            | כלים חלולים; כלים שטוחים                 | No source. Native check.                          |
| earthenware                     | חרס (אדמית)                              | **show English**. Minerco («אדמית»).              |
| stoneware                       | אבנית (Stoneware)                        | **show English**. Minerco («אבנית Stoneware»).    |
| porcelain                       | פורצלן (חרסינה)                          | Minerco («פורצלן»).                               |
| vitreous, vitrification         | זגוגי; זיגוג עצמי של החימר (ויטריפיקציה) | No source. Native check.                          |
| porous, porosity                | נקבובי; נקבוביות                         | he.wikipedia («נקבובי»).                          |
| mature, maturity                | בשלות (הבשלת החימר/הגלזורה)              | No source. Native check.                          |
| plastic, plasticity             | גמיש (פלסטי); פלסטיות                    | he.wikipedia («פלסטי»).                           |
| greenware                       | כלים ירוקים (כלים לפני שריפה)            | **show English**. No source. Native check.        |
| leather-hard                    | יבש כעור (קשה כעור)                      | No source. Native check.                          |
| bone dry                        | יבש לחלוטין (יבש כעצם)                   | No source. Native check.                          |
| bisque (UK: biscuit)            | ביסק (שריפת ביסק / ביסקוויט)             | **show English**. Minerco («ביסק»); he.wikipedia. |
| glaze firing (UK: glost firing) | שריפת גלזורה (שריפת זיגוג)               | **show English**. he.wikipedia («שרפת הזיגוג»).   |
| once-firing (single firing)     | שריפה חד-פעמית                           | **show English**. No source. Native check.        |
| slip                            | סליפ (חימר נוזלי)                        | No source. Native check.                          |
| engobe                          | אנגוב                                    | Standard pottery term.                            |
| underglaze                      | צבעי תת-גלזורה (אנדרגלייז)               | No source. Native check.                          |
| foot                            | תחתית הכלי (רגל)                         | No source. Native check.                          |
| low fire, mid fire, high fire   | שריפה נמוכה; שריפה בינונית; שריפה גבוהה  | Standard studio terms.                            |
| raku                            | ראקו                                     | Japanese loanword.                                |

### 2.4 Kilns, cones and firing

| English                                                                     | Hebrew                                                              | Notes                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | כבשן חשמלי; כבשן גז; כבשן ידני                                      | he.wikipedia («כבשן»). Not תנור אפייה.      |
| firing, fire (verb), load                                                   | שריפה; לשרוף; טעינת הכבשן                                           | Minerco / he.wikipedia («שריפה» / «שרפה»).  |
| kiln shelf (shelf)                                                          | מדף כבשן                                                            | Standard studio term.                       |
| element                                                                     | גוף חימום                                                           | Standard electrical term.                   |
| cone (pyrometric cone)                                                      | קונוס פירומטרי (קונוס)                                              | **show English**. Minerco («קונוס אורטון»). |
| cone number, cone chart                                                     | מספר קונוס; טבלת קונוסים                                            | Standard terms.                             |
| self-supporting, large and small (junior) cones, bars                       | קונוסים עומדים עצמאית; קונוסים גדולים וקטנים; מוטות                 | No source. Native check.                    |
| witness cone                                                                | קונוס עד                                                            | **show English**. No source. Native check.  |
| cone pack                                                                   | שלישיית קונוסים (סט קונוסים)                                        | **show English**. No source. Native check.  |
| guide cone, firing cone, guard cone                                         | קונוס מוביל; קונוס מטרה; קונוס הגנה                                 | No source. Native check.                    |
| heatwork                                                                    | עבודת חום (חום מצטבר)                                               | **show English**. No source. Native check.  |
| heating rate (rate, climb), peak                                            | קצב חימום; טמפרטורת שיא                                             | Standard terms.                             |
| ramp                                                                        | שיפוע חימום (Ramp)                                                  | **show English**. No source. Native check.  |
| hold (soak)                                                                 | השהיה (Hold)                                                        | **show English**. No source. Native check.  |
| schedule (firing schedule, program, preset, segment)                        | תוכנית שריפה (תוכנית, קביעה מראש, שלב)                              | No source. Native check.                    |
| controller                                                                  | בקר                                                                 | Standard studio term.                       |
| cone offset (offset)                                                        | היסט קונוס (Offset)                                                 | No source. Native check.                    |
| kiln sitter (Kiln-Sitter, sitter)                                           | מפסק מכני Kiln-Sitter                                               | **show English**. No source. Native check.  |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | מוט חישה; תפס; משקולת; לוחית הדק; תומכי קונוס; צינור; מד כיול       | No source. Native check.                    |
| limit timer                                                                 | טיימר הגבלה                                                         | Standard term.                              |
| infinite switch (Off, Low, Medium, High)                                    | מתג רציף (Off, Low, Medium, High)                                   | No source. Native check.                    |
| pyrometer, thermocouple                                                     | פירומטר; צמד תרמי (תרמוקפל)                                         | Standard terms.                             |
| peephole (spy hole)                                                         | חריר הצצה                                                           | Standard term.                              |
| vent, downdraft vent, hood vent                                             | מערכת יניקה לכבשן; יניקה תחתית; קולט אדים                           | No source. Native check.                    |
| candling (preheat)                                                          | חימום מוקדם איטי (ייבוש מקדים)                                      | **show English**. No source. Native check.  |
| burnout                                                                     | שריפת חומרים אורגניים                                               | No source. Native check.                    |
| red heat, dull red                                                          | להט אדום; אדום עמום                                                 | No source. Native check.                    |
| quartz inversion                                                            | היפוך קוורץ                                                         | **show English**. No source. Native check.  |
| oxidation                                                                   | חמצון                                                               | **show English**. Standard chemistry.       |
| reduction                                                                   | חיזור                                                               | **show English**. Standard chemistry.       |
| atmosphere                                                                  | אטמוספירת הכבשן                                                     | Standard studio term.                       |
| drop-and-hold                                                               | ירידה והשהיה (drop-and-hold)                                        | **show English**. No source. Native check.  |
| slow cooling (slow cool)                                                    | קירור איטי                                                          | Standard term.                              |
| underfired, overfired                                                       | שרוף בחסר; שרוף ביתר                                                | No source. Native check.                    |
| kiln wash                                                                   | ציפוי הגנה למדפים (Kiln wash)                                       | No source. Native check.                    |
| stilt                                                                       | תלת-רגל (סטילט)                                                     | No source. Native check.                    |
| cookie                                                                      | תחתית ביסק (דיסקית הגנה)                                            | No source. Not עוגייה. Native check.        |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | קונוסי זגר (Seger); קונוסי סטפורדשייר; טבעות בולרס; מוטות הולדקרופט | Keep proper names. Native check.            |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | מדף אוויר (דמפר); אוויר ראשוני; אוויר משני; מבער; להבת תמיד; מפוח   | Firing-log labels. No source. Native check. |
| Ox Probe                                                                    | חיישן חמצן (Ox Probe)                                               | Firing-log label. No source. Native check.  |
| Draw Tile                                                                   | אריח בדיקה נשלף                                                     | Firing-log label. No source. Native check.  |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | דלתא; הפרש טמפרטורות; קונוסים עליונים; קונוסים תחתונים              | Firing-log labels. No source. Native check. |
| Salt, Soda, Sawdust                                                         | מלח; סודה; נסורת                                                    | Salt/soda/sawdust firing labels.            |
| Ring {n}                                                                    | טבעת {n}                                                            | Pyrometric ring reading, not jewellery.     |

### 2.5 Defects and glaze fit

| English                     | Hebrew                                  | Notes                                                                                               |
| --------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| glaze fit (fit)             | התאמת גלזורה לגוף הכלי                  | **show English**. No source. Native check.                                                          |
| defect                      | פגם                                     | Standard term.                                                                                      |
| crazing (craze)             | סדקי גלזורה (קרייזינג)                  | **show English**. No source. Native check.                                                          |
| crackle                     | קרקל                                    | Standard studio term.                                                                               |
| shivering                   | התבקעות והתקלפות (Shivering)            | **show English**. No source. Native check. Short form, for a fit result: שיברינג («פיתחה שיברינג»). |
| crawling (crawl)            | התכווצות והיפרדות (Crawling)            | **show English**. No source. Native check.                                                          |
| pinholing (pinholes)        | חרירים (Pinholes)                       | **show English**. No source. Native check.                                                          |
| blistering (blisters)       | שלפוחיות (בועות)                        | No source. Native check.                                                                            |
| running (run, runny)        | נזילה                                   | No source. Native check.                                                                            |
| devitrification             | איבוד שקיפות (התגבשות, Devitrification) | **show English**. No source. Native check.                                                          |
| dunting                     | סדיקת קירור/חימום (Dunting)             | **show English**. No source. Native check.                                                          |
| leaching (leach, leachable) | זליגת מתכות (דליפה)                     | **show English**. SII / OSH («זליגה»).                                                              |
| specks                      | נקודות (כתמים זעירים)                   | No source.                                                                                          |
| milky, clouding             | חלבי; עכירות                            | Standard terms.                                                                                     |
| dry, chalky                 | יבש; גירי                               | Standard terms.                                                                                     |
| breaks (over edges)         | שינוי גוון בקצוות (שובר צבע)            | No source. Native check.                                                                            |
| flashing (flash)            | העברת אדים וצבע (Flashing)              | No source. Native check.                                                                            |
| thermal shock               | הלם תרמי                                | Standard physics/ceramics term.                                                                     |

### 2.6 Making and applying glaze

| English                                | Hebrew                               | Notes                                               |
| -------------------------------------- | ------------------------------------ | --------------------------------------------------- |
| batch                                  | אצווה (מנת ערבוב)                    | No source. Native check.                            |
| batch recipe                           | מתכון משקלי (מתכון אצווה)            | No source. Native check.                            |
| base (base glaze), on top              | גלזורת בסיס (בסיס); כתוספת מעל הבסיס | No source. Native check.                            |
| percent, parts (parts by weight)       | אחוז; חלקים (לפי משקל)               | Standard terms.                                     |
| scale (weighing)                       | מאזניים (משקל)                       | Not קנה מידה (rescaling).                           |
| tare                                   | איפוס משקל (טרה)                     | Standard lab term.                                  |
| slurry                                 | תרחיף גלזורה (סלרי)                  | **show English**. No source. Native check.          |
| slake                                  | השריה במים (ללא ערבוב)               | No source. Native check.                            |
| sieve (UK also: lawn)                  | נפה                                  | Standard term.                                      |
| mesh                                   | מש (mesh)                            | Mesh numbers never translated.                      |
| specific gravity (SG)                  | משקל סגולי (SG)                      | **show English**. Dimensionless ratio, never kg/m³. |
| pint weight                            | משקל פיינט (פיינט אימפריאלי)         | Historical UK unit; 568 ml.                         |
| degrees Baumé (°Bé), hydrometer        | מעלות בומה (°Bé); הידרומטר           | Standard physics/lab terms.                         |
| density (glaze density)                | צפיפות הגלזורה                       | Standard term.                                      |
| thixotropy (thixotropic, gelled)       | תיקסוטרופיה (תיקסוטרופי, ג׳לי)       | **show English**. Standard rheology.                |
| flocculant (flocculate)                | פלוקולנט (חומר מקריש)                | **show English**. Standard chemistry.               |
| deflocculant                           | דפלוקולנט (מדלל תרחיף)               | **show English**. Standard chemistry.               |
| Epsom salts                            | מלח אנגלי (מגנזיום סולפט)            | Standard chemical name.                             |
| CMC gum (gum, binder, brushing medium) | דבק CMC (תאית קרבוקסימתילית, מקשר)   | Keep CMC. Native check.                             |
| suspension, settle, hard-panning       | תרחיף; שקיעה; התקשות בתחתית          | No source. Native check.                            |
| dipping, pouring, brushing, spraying   | טבילה; מזיגה; הברשה; התזה            | Minerco («התזה», «מריחה»).                          |
| coat (coating)                         | שכבה (ציפוי)                         | Minerco («שכבת ציפוי»).                             |
| wax resist                             | דחיית שעווה (שעוות מיסוך)            | **show English**. No source. Native check.          |
| test tile                              | אריח ניסיון (טסטר)                   | **show English**. No source. Native check.          |
| line blend                             | סדרת ניסויים ליניארית                | **show English**. No source. Native check.          |
| triaxial blend                         | סדרת ניסויים משולשת                  | No source. Native check.                            |
| lot number                             | מספר אצווה (Lot)                     | Standard supplier term.                             |
| technical data sheet (TDS)             | דף נתונים טכני (TDS)                 | Distinct from דף בטיחות (SDS).                      |

### 2.7 Health and safety

| English                                                | Hebrew                                            | Notes                                                         |
| ------------------------------------------------------ | ------------------------------------------------- | ------------------------------------------------------------- |
| dust                                                   | אבק                                               | OSH 1984 («אבק מזיק»).                                        |
| respirable crystalline silica (RCS)                    | סיליקה גבישית נשימה (RCS)                         | **show English**. OSH 1984 («סיליקה גבישית»). Native check.   |
| crystalline silica, amorphous silica, cristobalite     | סיליקה גבישית; סיליקה אמורפית; קריסטובליט         | OSH 1984.                                                     |
| silicosis, COPD                                        | סיליקוזיס; מחלת ריאות חסימתית כרונית (COPD)       | OSH 1984 («סיליקוזיס»).                                       |
| exposure limit, action level                           | ערך חשיפה מרבי מותר; רמת פעולה                    | OSH 1984 («ערכי החשיפה המרביים המותרים»).                     |
| respirator                                             | מסכת נשימה (נשמית תקנית)                          | OSH 1984 («מסכות נשימה»). Not מנשם (ventilator).              |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                     | Never translated.                                             |
| half mask, powered respirator (PAPR)                   | חצי מסכה; מסכה ממונעת (PAPR)                      | No source. Native check.                                      |
| fit test                                               | בדיקת אטימות (Fit test)                           | No source. Native check.                                      |
| HEPA vacuum (dust Class M)                             | שואב אבק עם מסנן HEPA (דרגה Class M)              | Keep HEPA and Class M.                                        |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | ניקוי רטוב; טאטוא יבש                             | OSH 1984 («עבודה רטובה»).                                     |
| local exhaust ventilation (LEV)                        | מערכת יניקה מקומית                                | **show English**. OSH 1984 («מערכות יניקה מקומית»).           |
| make-up air                                            | אוויר משלים (אוויר חלופי)                         | Standard HVAC term.                                           |
| spray booth (water-backed booth), overspray            | תא התזה (תא עם מסך מים); עודף התזה                | No source. Native check.                                      |
| fumes (kiln fumes)                                     | אדים וגזים (אדי כבשן)                             | Standard safety term.                                         |
| carbon monoxide (CO), CO alarm                         | פחמן חד-חמצני (CO); גלאי פחמן חד-חמצני            | Standard term.                                                |
| metal fume fever, manganism                            | קדחת אדי מתכת; הרעלת מנגן (מנגניזם)               | Standard medical terms. Native check.                         |
| safety data sheet (SDS; older: MSDS)                   | גיליון בטיחות (דף בטיחות, SDS)                    | Standard Israeli regulatory term («דף בטיחות»).               |
| GHS, pictogram, signal word, hazard statement          | GHS; סמל סכנה; מילת אזהרה; הצהרת סיכון            | No source. Native check.                                      |
| Not classified                                         | לא מסווג                                          | Standard GHS wording.                                         |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC קבוצה 1, 2A, 2B, 3 (מסרטן)                   | Keep IARC and group numbers.                                  |
| toxic, harmful                                         | רעיל; מזיק                                        | Keep hazard levels distinct.                                  |
| soluble, insoluble, slightly soluble                   | מסיס; בלתי מסיס; מסיס מעט                         | Minerco («מסיסים»).                                           |
| swallow (ingestion), breathe in (inhalation)           | בליעה; שאיפה                                      | OSH 1984 («שאיפה»).                                           |
| acute, chronic                                         | חריף (אקוטי); כרוני                               | Standard medical terms.                                       |
| poison centre (poison line, poison control)            | מרכז ההרעלות (המרכז הארצי למידע בהרעלות)          | Rambam («המרכז הארצי למידע בהרעלות»); no hardcoded phone yet. |
| blood lead test, blood lead reference value            | בדיקת עופרת בדם; ערך ייחוס לעופרת בדם             | Standard medical terms.                                       |
| lead-free (leadless)                                   | נטול עופרת (ללא עופרת)                            | Standard term.                                                |
| food safe (food-safe)                                  | בטוח למגע עם מזון                                 | **show English**. SII / ת"י 1003 («מגע עם מזון»).             |
| leach test (laboratory leach test, metal release test) | בדיקת מעבדה לזליגת מתכות                          | Covers all metals released, not only Pb/Cd.                   |
| liner glaze                                            | גלזורה פנימית למזון                               | **show English**. No source. Native check.                    |
| contact dermatitis, barrier cream                      | דלקת עור ממגע; קרם הגנה לעור                      | Standard medical terms.                                       |
| infrared (IR), IR-rated welding glasses, shade 3       | קרינה תת-אדומה (IR); משקפי ריתוך מסנני IR, דרגה 3 | Standard safety terms. Native check.                          |
| combustible, clearance, dedicated circuit              | דליק; מרווח בטיחות; מעגל חשמלי ייעודי             | Standard fire/electrical safety.                              |

### 2.8 The app's own words

| English                                                                                | Hebrew                                                                | Notes                                     |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------- |
| recipe (Recipes)                                                                       | מתכון (מתכונים)                                                       | Minerco («מתכונים לגלזורות»).             |
| studio notebook (notebook)                                                             | מחברת הסטודיו (מחברת)                                                 | No source. Native check.                  |
| material (Materials)                                                                   | חומר גלם (חומרי גלם)                                                  |                                           |
| My materials                                                                           | החומרים שלי                                                           |                                           |
| Standard (standard materials)                                                          | תקניים (חומרים תקניים)                                                |                                           |
| library                                                                                | מאגר החומרים                                                          | Built-in list, not ספרייה (book library). |
| additive (Additives)                                                                   | תוסף (תוספים)                                                         |                                           |
| amount (Amount)                                                                        | כמות                                                                  |                                           |
| Share                                                                                  | חלק יחסי                                                              | % of batch, not sharing with others.      |
| To percent, To parts, Scale to a batch, Scale                                          | לאחוזים; לחלקים; התאמה לגודל אצווה; שינוי קנה מידה                    |                                           |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | גודל אצווה; רשימת שקילה; שקילה לתוך; לשקול; נשקל; סכום מצטבר; סך הכול | Native check.                             |
| Unity formula (Unity)                                                                  | נוסחת יוניטי (יוניטי)                                                 |                                           |
| Wildcards                                                                              | תחמוצות נוספות                                                        | Colorants/opacifiers column.              |
| Compare                                                                                | השוואה                                                                |                                           |
| Save, Save and add next recipe, Save as a copy, Print                                  | שמירה; שמירה והוספת מתכון נוסף; שמירה כעותק; הדפסה                    |                                           |
| swap (Try modern materials and compare, Undo the swap)                                 | החלפה (לנסות חומרים זמינים היום ולהשוות; ביטול ההחלפה)                |                                           |
| like for like, gram for gram, one for one, pound for pound                             | אחד לאחד; גרם לגרם; פאונד לפאונד                                      |                                           |
| Suggest amounts and compare                                                            | הצעת כמויות והשוואה                                                   |                                           |
| Replace lead (Replace lead and compare)                                                | החלפת עופרת (החלפת עופרת והשוואה)                                     |                                           |
| Match with what I have (Match and compare)                                             | התאמה למה שיש ברשותי (התאמה והשוואה)                                  |                                           |
| materials on hand (the shelf)                                                          | חומרים במלאי (המדף)                                                   | Figurative shelf, not kiln shelf.         |
| Materials to try, Must use                                                             | חומרים לניסיון; חובה לכלול                                            |                                           |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | להוציא; לאפשר יותר; להוסיף; להשתמש במקום; לחשב מחדש; למה לשים לב      |                                           |
| Discontinued, Hard to get, Historical                                                  | הופסק ייצורו; קשה להשגה; היסטורי                                      |                                           |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | שימוש חלופי; דומה; מחליף את; נקרא גם; יצרן; סיכונים                   |                                           |
| Kind (All kinds)                                                                       | סוג (כל הסוגים)                                                       |                                           |
| Sold in, Where you work                                                                | נמכר ב־; איפה אתם עובדים                                              |                                           |
| Firing logs (firing record)                                                            | יומני שריפה (רישום שריפה)                                             |                                           |
| field, row                                                                             | שדה; שורה                                                             |                                           |
| trial (Your trial, Try it now, Discard trial)                                          | גרסת ניסיון (תקופת הניסיון שלכם; נסו עכשיו; מחיקת גרסת הניסיון)       |                                           |
| Typing amounts                                                                         | הזנת כמויות                                                           |                                           |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | שריפה (לפי קונוסי Orton; לפי טמפרטורה, כתוכנית בקר כבשן)              |                                           |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | צפיפות הגלזורה (משקל סגולי; מעלות בומה; משקל פיינט)                   |                                           |
| Light or dark, Colors                                                                  | מצב בהיר או כהה; צבעים                                                |                                           |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | יחידות משקל לאצווה (גרמים; פאונד ואונקיות); גרמים ברשימות מודפסות     |                                           |
| Lead (Off, On, Turn lead on, Keep it off)                                              | עופרת (כבוי; מופעל; הפעלת עופרת; השארת העופרת כבויה)                  |                                           |
| English terms (Show the English after key terms)                                       | מונחים באנגלית (הצגת המונח באנגלית אחרי מונחי מפתח)                   |                                           |
| Translation notice (About this translation, Suggest a correction, Read the English)    | הודעה על התרגום (על תרגום זה; הצעת תיקון; קריאה באנגלית)              |                                           |
| Trash                                                                                  | אשפה                                                                  |                                           |
| Remove (Yes, remove), Delete my account                                                | הסרה (כן, להסיר); מחיקת החשבון שלי                                    |                                           |

### 2.9 Signing in

| English           | Hebrew          | Notes                                     |
| ----------------- | --------------- | ----------------------------------------- |
| two-step sign-in  | אימות דו-שלבי   | Google («אימות דו-שלבי»).                 |
| authenticator app | אפליקציית אימות | Standard Hebrew UI.                       |
| setup key         | מפתח הגדרה      | No source. Native check.                  |
| QR code           | קוד QR          | Standard Hebrew UI.                       |
| passkey           | מפתח גישה       | Google («מפתח גישה»).                     |
| recovery code     | קוד שחזור       | Standard Hebrew UI.                       |
| security key      | מפתח אבטחה      | Standard Hebrew UI.                       |
| sign in           | כניסה           | Standard Hebrew UI («כניסה» / «התחברות»). |
| sign out          | יציאה           | Standard Hebrew UI.                       |
| account           | חשבון           | Google («חשבון»).                         |
| password          | סיסמה           | Google («סיסמה»).                         |
| trusted device    | מכשיר מהימן     | Apple / Google Hebrew.                    |

### 2.10 Newly chosen technical and UI terms (Round 15b)

| English                 | Hebrew                        | Notes                                 |
| ----------------------- | ----------------------------- | ------------------------------------- |
| Stull chart             | תרשים Stull                   | Used across UI and guides.            |
| Blends (for test tiles) | סדרות ניסויים (לאריחי ניסיון) | Aligns with §2.6 סדרת ניסויים.        |
| biaxial blend           | סדרת ניסויים דו-צירית         | 4-corner test tile grid.              |
| Solve for a target      | פתרון לפי יעד                 | Target-solving UI and guide link.     |
| limit set               | קבוצת גבולות                  | Hesselberth & Roy / Glazecalc limits. |
| cone fit                | התאמת קונוס                   | Chemistry / firing-band check.        |
| molar mass              | מסה מולרית                    | Standard chemistry term.              |
| cristobalite inversion  | היפוך קריסטובליט              | Aligns with §2.4 היפוך קוורץ.         |
| cooking ware            | כלי בישול                     | Food-contact regulations.             |
| inhalable fraction      | המקטע הנשאף                   | Occupational dust limits.             |
| filtering half mask     | חצי מסכת סינון                | EN 149 respirator term.               |
| didymium glasses        | משקפי דידימיום                | Kiln viewing eye protection.          |
| access token            | אסימון גישה                   | Account / API UI.                     |
| connected app           | אפליקציה מחוברת               | Account / OAuth UI.                   |
| pending change          | שינוי הממתין לאישור           | Approval flow UI.                     |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **אינץ׳** and **רגל**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside נוסחת יוניטי; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                    | Hebrew                                     | Note                                                                        |
| ------------------------------------------ | ------------------------------------------ | --------------------------------------------------------------------------- |
| fired at cone (data sheet)                 | קונוס השריפה                               | Data-sheet heading. No source. Native check.                                |
| water of plasticity                        | מי פלסטיות                                 | As the clay file already writes it.                                         |
| finer than 1 µm                            | חלקיקים קטנים מ-1 µm                       | Particle-size heading. No source. Native check.                             |
| particle size                              | גודל חלקיקים                               | As the root file's meta text.                                               |
| dry strength                               | חוזק יבש                                   | As the records. No source. Native check.                                    |
| density of the solids                      | צפיפות המוצקים                             | In g/cm³; not משקל סגולי (SG). Native check.                                |
| terra cotta, red earthenware               | טרקוטה; חרס אדום                           | The clay guide writes טרקוטה. Native check.                                 |
| white earthenware                          | חרס לבן                                    | As the clay guide.                                                          |
| flameware                                  | חימר לאש ישירה                             | As the records. No source. Native check.                                    |
| paper clay                                 | חימר נייר                                  | No source. Native check.                                                    |
| throwing                                   | עבודה על האובניים                          | As the clay file.                                                           |
| handbuilding                               | בנייה ידנית                                | No source. Native check.                                                    |
| slip casting, casting slip                 | יציקת סליפ; סליפ יציקה                     | The clay file already writes סליפ יציקה.                                    |
| pressing (press molding)                   | כבישה                                      | No source. Native check.                                                    |
| jiggering, jollying                        | עיצוב בג׳יגר; עיצוב בג׳ולי                 | No source. Native check.                                                    |
| extruding (extrusion)                      | שיחול                                      | As the records; the clay guide writes «כלים משוחלים». Native check.         |
| sculpture                                  | פיסול                                      | Standard term.                                                              |
| terra sigillata                            | טרה סיגילטה                                | Loanword. Native check.                                                     |
| fire clay                                  | חרסית חסינת אש                             | As the records.                                                             |
| stoneware clay, earthenware clay, red clay | חימר אבנית; חימר חרס; חימר אדום            | Minerco: חימר אבנית. Native check.                                          |
| plasticizer                                | חומר להגברת הפלסטיות                       | Not «חומר פלסטי» (a plastic), nor מגמיש. As the records. Native check.      |
| grog, molochite                            | שמוט (גרוג); מולוכיט                       | The clay file writes שמוט (גרוג). Native check.                             |
| kyanite, pyrophyllite                      | קיאניט; פירופיליט                          | As the records.                                                             |
| pressure cooker, autoclave                 | סיר לחץ; אוטוקלב                           | The clay guide writes אוטוקלב.                                              |
| glaze-body bend test (GBBT)                | בדיקת כיפוף גלזורה-גוף (GBBT)              | Keep GBBT. No source. Native check.                                         |
| passed, crazed, shivered (fit results)     | עברה בהצלחה; פיתחה קרייזינג; פיתחה שיברינג | Feminine, agreeing with תוצאה, בדיקה and גלזורה; as the clay guide's words. |
