# Українська: стильовий посібник і глосарій (uk)

For translating Glazecalc into Ukrainian (`uk`), in standard written Ukrainian (літературна українська мова, Cyrillic script, left to right) for potters in Ukraine (region `UA`, to be added). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Ukrainian message and guide follows this page: one Ukrainian word for one thing. Terms come from Ukrainian ceramic suppliers, Ukrainian Wikipedia, Ukrainian technical and legal texts (Ministry of Health Order No. 2373, GHS/СГС safety data sheets), and Microsoft and Google Ukrainian localization pages. Where no Ukrainian ceramics source was read for a term, the Notes say **No source** and **Native check** so a Ukrainian potter can verify it before release.

Main sources, cited below by short name (all read 2026-11-28 via search summaries unless noted):

- **Ceramist**: Інтернет-магазин «Керамист», [ceramist.com.ua](https://www.ceramist.com.ua/): глазурі, фрити, каоліни, пігменти, пічне обладнання, термопари.
- **ClayLab**: Магазин керамічних матеріалів «ClayLab», [claylab.shop](https://claylab.shop/): компоненти для мас і глазурей, білий каолін, глазурі, ангоби.
- **uk.wikipedia**: Ukrainian Wikipedia articles [Полива](https://uk.wikipedia.org/wiki/%D0%9F%D0%BE%D0%BB%D0%B8%D0%B2%D0%B0), [Шлікер](https://uk.wikipedia.org/wiki/%D0%A8%D0%BB%D1%96%D0%BA%D0%B5%D1%80), [Косівська мальована кераміка](https://uk.wikipedia.org/wiki/%D0%9A%D0%BE%D1%81%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%BC%D0%B0%D0%BB%D1%8C%D0%BE%D0%B2%D0%B0%D0%BD%D0%B0_%D0%BA%D0%B5%D1%80%D0%B0%D0%BC%D1%96%D0%BA%D0%B0) («утильний випал», «политий випал»).
- **Studio guides**: Ukrainian ceramic studio guides ([lihtaryk.com.ua](https://lihtaryk.com.ua/), [rezon.com.ua](https://rezon.com.ua/), [stasenko.com.ua](https://stasenko.com.ua/), [kpi.ua](https://kpi.ua/)) for «утильний випал» / «бісквітний випал», «питома вага шлікера», and «цек».
- **МОЗ № 2373**: Наказ Міністерства охорони здоров’я України від 29.12.2022 № 2373 «Про затвердження Вимог до виробів з кераміки, призначених для контакту з харчовими продуктами» ([moz.gov.ua](https://moz.gov.ua/)), implementing Directive 84/500/EEC («міграція свинцю та кадмію», «вироби з кераміки, призначені для контакту з харчовими продуктами»).
- **СГС / SDS**: Ukrainian GHS safety data sheets ([azovsintez.ua](https://azovsintez.ua/)): «Паспорт безпеки», сигнальні слова «НЕБЕЗПЕКА» та «УВАГА», «кристалічний кремнезем», «силікоз», H-фрази («H350: Може спричинити рак», «H372: Спричиняє ушкодження органів»).
- **MS**: Microsoft Ukrainian Localization Style Guide (UI elements in «…», «Зберегти», «Увійти», «Двоетапна перевірка»).
- **Google**: Google Account Help in Ukrainian ([support.google.com/accounts](https://support.google.com/accounts/answer/185839?hl=uk)): «Двоетапна перевірка», «код підтвердження», «резервні коди», «ключ безпеки».
- **CLDR**: Node 24 (`ICU` / `CLDR 48`) verified on 2026-11-28: `Intl.PluralRules('uk')` gives `['one', 'few', 'many', 'other']`, decimal comma (`12\u00a0345,6`), `latn` digits (`0–9`).

Not reached: full PDF text of ДСанПіН / гігієнічні регламенти for the exact Ukrainian workplace silica limit, the full Ukrainian text of ДСТУ ISO 6486 / ДСТУ EN 1388, and the official Ukrainian poison-line listing (`UA` region data is not yet built). Rows relying on general Ukrainian ceramics usage rather than a directly read supplier bag or standard are marked **No source** and **Native check**.

## 1. Style sheet

### Register

Formal, polite plural **ви** (lower case in running text: _ви_, _ваш_, _вам_; capital _Ви_ only in personal correspondence, not in software per MS). Instructions in guides and UI prompts use the second-person plural imperative («Просійте поливу двічі», «Використовуйте респіратор», «Збережіть рецепт»).

- **Buttons and menu commands**: the **infinitive** or concise **verb imperative** as Ukrainian software uses (MS: «Зберегти», «Увійти», «Видалити», «Скасувати», «Друк» or «Друкувати» — use the infinitive consistently for action buttons: «Зберегти», «Зберегти як копію», «Порівняти», «Видалити», «Скасувати»).
- **Errors**: impersonal or passive statements, never blaming the user («Рецепт не знайдено.», «Не вдалося зберегти зміни. Спробуйте ще раз.»).
- **Notices**: «Збережено: …» (past passive participle), «Цю дію не можна скасувати.»
- **Should, must, may**: keep them distinct. "must" → **має** / **повинен** / **необхідно** / **обов’язково** («Виріб має пройти випробування»); "must not" → **не можна** / **заборонено** / **не повинен**; "should" → **слід** / **варто** / **рекомендується** («Слід одягати респіратор»); "may" (possibility/hazard) → **може** («Може містити дрібний кварц»); "may" (permission) → **можна**. Never turn "should" into «обов’язково» or soften "must" into «варто». "must be tested" means the test must be performed («має бути випробуваний» / «потрібно провести випробування»), not passed. "some" (some fine quartz) → **трохи** / **деяку кількість** («може містити дрібний кварц»), keeping the English caution without weakening it.

### Buttons, menus, headings, labels and tabs

- **Buttons**: infinitive («Зберегти», «Друкувати», «Порівняти», «Додати матеріал», «Скасувати»).
- **Headings, tabs, menu items, page titles**: noun or noun phrase («Рецепти», «Матеріали», «Налаштування», «Журнали випалу», «Посібники»).
- **Field labels**: noun phrase with a colon where English has one («Назва матеріалу:»).
- **Confirmations**: past passive participle first («Збережено: …»).

### Capitalisation

Sentence case everywhere (first word and proper names capitalised; no English Title Case): "Fired Weight" → «Маса після випалу». Languages, days, months, and adjectives from country names are lower case («українська», «січень», «британський»). Trade names keep their English form (Orton, Seger, Ferro 3134, Kiln-Sitter, Glazecalc).

### Punctuation

- **Quotation marks**: «…» (guillemets) as primary quotes; „…“ inside «…» if nested. Do not put UI button names in quotes in running prose unless MS rules require it for clarity; keep quotes around `"boron blue"` («боровий блакитний»).
- **Apostrophe**: typographic `’` (U+2019) inside Ukrainian words («роз’єм», «об’єм», «в’язкість», «з’єднання», «п’ять»). Write straight `''` only where README requires (before `{`, `}` or `#`, and in `safety`, `regions`, `records`).
- **Spaces**: no space before `:`, `;`, `!`, `?`, `,`, `.`.
- **Dashes and ranges**: en dash `–` without spaces between figures («1222–1240 °C», «конуси 06–04», «1–3 %»); em dash `—` with spaces on both sides in sentences.
- **Placeholders and trade names**: `{name}`, `{region}`, `{count}`, and trade names (Ferro 3134, Custer, Orton) never take Ukrainian case endings directly (`{name}-а` is forbidden). Place an inflected generic noun before the placeholder or trade name: «рецепт {name}», «для регіону {region}», «фритта Ferro 3134». Never call `{region}` a country («країна»): always say **регіон** («у вашому регіоні», since Hong Kong is a region).

### Numbers and units

- **Digits**: write ASCII `0–9` only.
- **Decimal separator**: comma `,` («1,5», «0,01 g», «1,45»). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: four-digit numbers ungrouped («1222 °C», «1000 g»); five digits and more grouped with a non-breaking space U+00A0 («12\u00a0500 g»). Never a plain space (the check reads it as two numbers).
- **Units and %**: keep international symbols untouched with a space (non-breaking space where possible) before them: «100 g», «1222 °C», «5 %» (note: in UI/guides keep space before `%` or match unit spacing; numbers check accepts `5%` and `5 %`).
- **Inches and feet**: **дюйм** (дюйма, дюймів) and **фут** (фута, футів), with metric figure in brackets as in English («2 дюйми (51 мм)»).
- **Dates**: «14 жовтня 2026» (day, genitive month name, year; Gregorian calendar).
- **Time**: 24-hour clock («20:00»). "8pm" → «20:00»; "8 to 5" → «з 8 до 17» or «08:00–17:00» (never 12-hour "8 вечора").

### Plural forms

CLDR (`Intl.PluralRules('uk')`) gives Ukrainian four cardinal categories: `one`, `few`, `many`, `other`.

| Category | Numbers                           | Masculine (рецепт) | Feminine (сировина / глазур) | Neuter (рішення / випробування) |
| -------- | --------------------------------- | ------------------ | ---------------------------- | ------------------------------- |
| `one`    | 1, 21, 31, 101 … (not 11)         | 1 рецепт           | 1 сировина                   | 1 випробування                  |
| `few`    | 2–4, 22–24, 102–104 … (not 12–14) | 2 рецепти          | 2 сировини                   | 2 випробування                  |
| `many`   | 0, 5–20, 25–30, 11–14, 111 …      | 5 рецептів         | 5 сировин / матеріалів       | 5 випробувань                   |
| `other`  | fractions (1,5; 0,5)              | 1,5 рецепта        | 1,5 грама                    | 1,5 випробування                |

Write all four forms (`one`, `few`, `many`, `other`) in every plural ICU message, keeping `=0 {…}` where English has it. After `one` use nominative singular; after `few` nominative plural (genitive singular in some constructions); after `many` genitive plural; after `other` (decimals) genitive singular.

### Cones

Ukrainian suppliers and studios say **конус Ортона** (Orton cone) or **піроскоп** (pyrometric cone). Use **пірометричний конус** (short **конус**, pl. **конуси**; Orton: **конус Ортона**).

- Keep leading zeros intact: «конус 06», «конус 6», «конус 04». Inflect **конус**, never the number («до конуса 6», «на конусі 06»).
- **One number hotter / cooler**: «на один номер гарячіший» / «на один номер холодніший» (конус 05 холодніший за конус 04). Never say «вищий» (higher) or «нижчий» (lower) for cone numbers.
- **SK cones**: write «конус SK 6a», «конуси SK» (JIS R 8101); never convert SK to Orton or call Orton cones «конус Зегера». **Конуси Зегера** applies only where English names European Seger cones.

### The unity formula

**Формула Зегера (UMF)** at first mention on a page (note: Ukrainian studios and `portalkeramiki` use «формула Зегера» or «мольний склад глазурі»), then **формула Зегера** or **унітарна формула (UMF)** for short UI labels ("Unity formula" → «Формула Зегера», "Unity:" → «Унітарна формула:» or «Формула Зегера:»). **Native check** on whether Ukrainian potters prefer «формула Зегера» or «унітарна молекулярна формула (UMF)» in UI tables. Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Use plural nouns («керамісти», «гончарі», «користувачі»), impersonal constructions («потрібно», «можна»), or polite second-person plural **ви** (which is gender-neutral in present and imperative verbs). Avoid masculine-only singular nouns for generic roles where a plural or «людина» works, and avoid slashed forms (`кераміст/ка`).

### The reader in the guides

Address the potter in short, direct sentences using the polite plural imperative for steps («Просійте глазур двічі через сито 80 mesh.») and impersonal or second-person plural forms for explanations («Якщо полива занадто рідка, вона стікатиме.»). Keep all `{#id}`, `{{…}}` blocks, callout tags, and table rows intact.

### The app's feature names

Keep exact UI names from section 2.8 without quotes in buttons and tabs. The app's five guides are **посібник** (pl. **посібники**; e.g., «посібник [Випал у простій печі]»). A kiln's or controller's own manual is **інструкція** («інструкція до печі», «інструкція до контролера»). Never swap **посібник** and **інструкція**.

### EU law

Ukraine implements EU Directive 84/500/EEC via **Наказ МОЗ України від 29.12.2022 № 2373** (МОЗ № 2373). Official Ukrainian translations write: **Директива Ради 84/500/ЄЕС**, **Директива Комісії 2005/31/ЄС**, **Директива (ЄС) 2017/2398**, **Регламент (ЄС) № 1272/2008 (CLP)**. Keep the directive numbers exact.

### Pitfalls

- **Glaze vs enamel vs varnish**: use **глазур** (or **полива** — see below: **глазур** is the standard technical and shop term at Ceramist/ClayLab alongside traditional **полива**; pick **глазур** consistently as the primary term with **полива** noted once, **show English**). Never **емаль** (enamel on metal) or **лак** (varnish).
- **Frit vs flux**: **фрита** (pre-melted factory glass, Ceramist/uk.wikipedia) vs **флюс** or **плавень** (flux oxide). Never mix them.
- **Kiln vs oven**: **піч** / **керамічна піч** / **муфельна піч** (kiln) vs **духовка** (kitchen oven).
- **Bisque vs raw**: **утильний випал** / **бісквітний випал** (uk.wikipedia, Studio guides: bisque) vs **сирий** / **невипалений** (raw). Note **бісквіт** in everyday Ukrainian also means sponge cake, so write «утиль (бісквіт)» or «бісквітний випал» in full.
- **Earthenware, faience, stoneware, porcelain, china clay**: **фаянс** / **теракота** / **низькотемпературна кераміка** (earthenware — note _фаянс_ is tin-glazed/porous white ware), **кам’яна маса** (stoneware, **Native check**), **порцеляна** / **фарфор** (porcelain). "China clay" is **каолін** (порцелянова глина), never «Китай».
- **Whiting vs lime**: **крейда** (calcium carbonate, CaCO₃) vs **вапно** (lime, CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **кремнезем** / **діоксид кремнію** (silica, SiO₂; raw material: **кварц**), **кремній** (element silicon, Si), **силікон** (silicone rubber).
- **Respirator vs ventilator**: **респіратор** (filtering mask) vs **апарат ШВЛ** (hospital ventilator) / **вентилятор** (fan).
- **Leach test**: **випробування на вилуговування** / **тест на міграцію металів** — covers all metals released, not only lead and cadmium unless English names them.
- **Specific gravity (SG)**: **питома вага (SG)** (relative density, dimensionless ratio such as 1,45, NOT «густина в кг/м³» or «г/л»). `guides.density.sg` writes «питома вага {value}».

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Ukrainian                                                | Notes                                                                                                |
| -------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| glaze                                        | глазур                                                   | **show English**. Ceramist, ClayLab; uk.wikipedia also gives полива. Verb: глазурувати / поливати.   |
| glass former                                 | склоутворювач                                            | **show English**. No source; standard silicate chemistry term. Native check.                         |
| flux                                         | флюс (плавень)                                           | **show English**. Ceramist / studio usage («флюс»). Native check.                                    |
| stabilizer                                   | стабілізатор                                             | **show English**. General silicate chemistry. Native check.                                          |
| oxide                                        | оксид                                                    | uk.wikipedia («оксиди металів»).                                                                     |
| R₂O and RO                                   | R₂O та RO                                                | Symbols never translated.                                                                            |
| alkali, alkaline                             | луг; лужний                                              | Standard Ukrainian chemistry (not pH sense here: R₂O oxides).                                        |
| unity molecular formula (UMF)                | формула Зегера (UMF)                                     | **show English**. Studio guides («формула Зегера»). Native check.                                    |
| unity                                        | унітарність                                              | No source; scaling fluxes to 1. Native check.                                                        |
| limit formula (target formula)               | гранична формула (цільова формула)                       | **show English**. No source; not a legal limit. Native check.                                        |
| silica to alumina ratio                      | співвідношення кремнезему до глинозему                   | **show English**. No source. Native check.                                                           |
| flux balance                                 | баланс флюсів                                            | No source. Native check.                                                                             |
| oxide analysis (analysis, chemical analysis) | оксидний аналіз (хімічний аналіз)                        | No source. Native check.                                                                             |
| formula (raw formula, fired)                 | формула (сира формула, випалена формула)                 | No source. Native check.                                                                             |
| loss on ignition (LOI)                       | втрати при прожарюванні (ВПП / LOI)                      | **show English**. Standard Ukrainian analytical chemistry («втрати при прожарюванні»). Native check. |
| mole                                         | моль                                                     | Standard SI unit.                                                                                    |
| molecular weight                             | молекулярна маса                                         | Standard chemistry term.                                                                             |
| equivalent weight, fired weight              | еквівалентна маса; маса після випалу                     | No source. Native check.                                                                             |
| melt (noun)                                  | розплав                                                  | Standard silicate chemistry.                                                                         |
| thermal expansion (expansion)                | теплове розширення (КТР)                                 | **show English**. Studio guides («коефіцієнт температурного розширення»).                            |
| stiff, fluid, runny (viscosity)              | в’язкий; текучий; рідкий (в’язкість)                     | No source. Native check.                                                                             |
| raw, fired                                   | сирий (невипалений); випалений                           | uk.wikipedia («сира» полива, «випалений»).                                                           |
| gloss, satin, matte                          | глянцевий; сатиновий; матовий                            | Ceramist / ClayLab glaze finishes.                                                                   |
| opaque, transparent, translucent, clear      | непрозорий (глухий); прозорий; напівпрозорий; безбарвний | Ceramist («прозора глазур», «глуха»).                                                                |
| stable, durable                              | стійкий; довговічний                                     | No source. Native check.                                                                             |
| crystals, crystalline                        | кристали; кристалічний                                   | СГС («кристалічний»); crystal glaze: кристалічна глазур.                                             |
| boron blue                                   | «боровий блакитний»                                      | No source. Keep quotes. Native check.                                                                |
| celadon                                      | селадон                                                  | Established pottery term.                                                                            |
| tenmoku (temmoku)                            | тенмоку                                                  | Japanese loanword. Native check.                                                                     |

### 2.2 Materials and oxides

| English                                           | Ukrainian                                                        | Notes                                                               |
| ------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------- |
| silica (SiO₂)                                     | кремнезем (діоксид кремнію, SiO₂)                                | **show English**. СГС («діоксид кремнію»). Not кремній/силікон.     |
| alumina (Al₂O₃)                                   | глинозем (оксид алюмінію, Al₂O₃)                                 | Standard Ukrainian chemistry/ceramics.                              |
| boron (B₂O₃)                                      | бор (оксид бору, B₂O₃)                                           | uk.wikipedia («бор»).                                               |
| potash (K₂O)                                      | оксид калію (K₂O)                                                | **show English**. Avoid «поташ» alone (potassium carbonate K₂CO₃).  |
| soda (Na₂O)                                       | оксид натрію (Na₂O)                                              | **show English**. Avoid «сода» alone (soda ash Na₂CO₃).             |
| lithium (Li₂O)                                    | оксид літію (літій, Li₂O)                                        | Standard chemistry.                                                 |
| calcium, lime (CaO)                               | кальцій; оксид кальцію (CaO)                                     | Avoid «вапно» where CaO in UMF is meant.                            |
| magnesium, magnesia (MgO)                         | магній; магнезія (оксид магнію, MgO)                             | Standard chemistry.                                                 |
| barium (BaO), barium carbonate                    | барій (BaO); карбонат барію                                      | Standard chemistry.                                                 |
| strontium (SrO)                                   | стронцій (SrO)                                                   | Standard chemistry.                                                 |
| zinc (ZnO), zinc oxide                            | цинк (ZnO); оксид цинку                                          | Standard chemistry.                                                 |
| lead (PbO)                                        | свинець (PbO)                                                    | МОЗ № 2373 («свинець»).                                             |
| iron (red iron oxide, black iron oxide)           | залізо (червоний оксид заліза, чорний оксид заліза)              | Standard chemistry.                                                 |
| titanium, titania (TiO₂)                          | титан; діоксид титану (TiO₂)                                     | Standard chemistry.                                                 |
| raw materials (materials)                         | сировина (матеріали)                                             | Ceramist / ClayLab («сировина», «матеріали»).                       |
| feldspar (spar)                                   | польовий шпат                                                    | **show English**. Ceramist / uk.wikipedia («польовий шпат»).        |
| potash feldspar, soda feldspar                    | калієвий польовий шпат; натрієвий польовий шпат                  | ДП «Шпат» («калієві та натрієві польові шпати»).                    |
| nepheline syenite                                 | нефеліновий сієніт                                               | **show English**. Standard mineralogy. Native check.                |
| Cornish stone (Cornwall stone, china stone)       | корнуольський камінь                                             | No source. Native check.                                            |
| kaolin (UK: china clay)                           | каолін                                                           | **show English**. Ceramist, ClayLab («каолін»).                     |
| calcined                                          | кальцинований (прожарений)                                       | No source. Native check.                                            |
| ball clay                                         | пластична глина (ball clay)                                      | **show English**. No Ukrainian bag source read. Native check.       |
| bentonite                                         | бентоніт                                                         | Standard mineral name.                                              |
| slip clay                                         | шлікерна глина (природно-плавка глина)                           | No source. Native check.                                            |
| whiting                                           | крейда (карбонат кальцію)                                        | **show English**. Not вапно (lime). Native check.                   |
| dolomite, talc                                    | доломіт; тальк                                                   | Standard mineral names.                                             |
| wollastonite                                      | воластоніт                                                       | Standard mineral name.                                              |
| flint                                             | кремінь                                                          | **show English**. No source; explain US ground quartz vs UK flint.  |
| quartz (free quartz, free silica)                 | кварц (вільний кварц, вільний кремнезем)                         | СГС («вільний кристалічний діоксид кремнію»); uk.wikipedia.         |
| frit                                              | фрита                                                            | **show English**. Ceramist, uk.wikipedia («фрита»).                 |
| raw borates (borax, colemanite, ulexite)          | сирі борати (бура, колеманіт, улексит)                           | Standard mineral names. Native check.                               |
| soda ash, bone ash, wood ash                      | кальцинована сода; кістковий попіл; деревний попіл               | No source. Native check.                                            |
| colorant                                          | барвник (пігментний оксид)                                       | **show English**. No source; Ceramist has «пігменти». Native check. |
| stain                                             | пігмент (готовий керамічний пігмент)                             | **show English**. Ceramist («пігменти»). Native check.              |
| cobalt, copper, chrome, manganese, nickel         | кобальт; мідь; хром; марганець; нікель                           | Standard element names.                                             |
| rutile                                            | рутил                                                            | Standard mineral name.                                              |
| opacifier                                         | глушник (опацифікатор)                                           | No source. Native check.                                            |
| zircon                                            | циркон (силікат цирконію)                                        | Standard mineral name.                                              |
| suspender                                         | суспендувальна добавка (стабілізатор суспензії)                  | No source. Native check.                                            |
| refractory                                        | вогнетривкий                                                     | Standard ceramics/metallurgy term.                                  |
| softening point, half-sphere point (fusion, flow) | температура розм’якшення; точка півсфери (плавлення, розтікання) | No source. Native check.                                            |
| substitute (stand-in, replacement)                | замінник                                                         | No source.                                                          |

### 2.3 Clay, ware and firing stages

| English                         | Ukrainian                                    | Notes                                                             |
| ------------------------------- | -------------------------------------------- | ----------------------------------------------------------------- |
| clay body (body)                | керамічна маса (черепок)                     | **show English**. ClayLab («керамічні маси»).                     |
| ware (pot, piece)               | вироби (посудина, виріб)                     | МОЗ № 2373 («вироби з кераміки»).                                 |
| functional ware                 | ужитковий посуд (побутова кераміка)          | No source. Native check.                                          |
| hollowware, flatware            | порожнистий посуд; плоский посуд             | No source. Native check.                                          |
| earthenware                     | фаянс / низькотемпературна кераміка          | **show English**. No source settling both. Native check.          |
| stoneware                       | кам’яна маса (високотемпературна кераміка)   | **show English**. No source. Native check.                        |
| porcelain                       | порцеляна (фарфор)                           | uk.wikipedia («порцеляна»).                                       |
| vitreous, vitrification         | склоподібний; спікання (склування)           | No source. Native check.                                          |
| porous, porosity                | пористий; пористість                         | Studio guides («пористий черепок»).                               |
| mature, maturity                | спілість (готовність маси/глазурі)           | No source. Native check.                                          |
| plastic, plasticity             | пластичний; пластичність                     | ClayLab / ceramics texts («пластичність»).                        |
| greenware                       | сирець (невипалені вироби)                   | **show English**. No source. Native check.                        |
| leather-hard                    | шкіряно-твердий (напівсухий)                 | No source. Native check.                                          |
| bone dry                        | повністю сухий (повітряно-сухий)             | No source. Native check.                                          |
| bisque (UK: biscuit)            | утильний випал (бісквіт)                     | **show English**. uk.wikipedia («утильний випал»), Studio guides. |
| glaze firing (UK: glost firing) | политий випал (глазурний випал)              | **show English**. uk.wikipedia («политий випал»).                 |
| once-firing (single firing)     | одноразовий випал                            | **show English**. No source. Native check.                        |
| slip                            | шлікер                                       | uk.wikipedia («Шлікер»).                                          |
| engobe                          | ангоб                                        | ClayLab («ангоби»).                                               |
| underglaze                      | підглазурна фарба                            | Standard pottery term. Native check.                              |
| foot                            | денце (ніжка виробу)                         | No source. Native check.                                          |
| low fire, mid fire, high fire   | низький випал; середній випал; високий випал | No source. Native check.                                          |
| raku                            | раку                                         | Japanese loanword.                                                |

### 2.4 Kilns, cones and firing

| English                                                                     | Ukrainian                                                                               | Notes                                                      |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | електрична піч; газова піч; піч із ручним керуванням                                    | Ceramist («пічне обладнання»). Not духовка.                |
| firing, fire (verb), load                                                   | випал; випалювати; завантаження                                                         | uk.wikipedia («випал»).                                    |
| kiln shelf (shelf)                                                          | полиця для печі (лещадка)                                                               | No source. Native check.                                   |
| element                                                                     | нагрівальний елемент (спіраль)                                                          | No source.                                                 |
| cone (pyrometric cone)                                                      | пірометричний конус (піроскоп)                                                          | **show English**. Ceramist / studio usage.                 |
| cone number, cone chart                                                     | номер конуса; таблиця конусів                                                           | No source. Native check.                                   |
| self-supporting, large and small (junior) cones, bars                       | самоопорні конуси; великі й малі конуси; стрижні                                        | No source. Native check.                                   |
| witness cone                                                                | контрольний конус (конус-свідок)                                                        | **show English**. No source. Native check.                 |
| cone pack                                                                   | набір із трьох конусів (пакет конусів)                                                  | **show English**. No source. Native check.                 |
| guide cone, firing cone, guard cone                                         | попереджувальний конус; робочий конус; запобіжний конус                                 | No source. Native check.                                   |
| heatwork                                                                    | теплова робота                                                                          | **show English**. Studio guides («теплове коло» / робота). |
| heating rate (rate, climb), peak                                            | швидкість нагрівання; пікова температура                                                | No source.                                                 |
| ramp                                                                        | етап нагрівання/охолодження (рампа)                                                     | **show English**. No source. Native check.                 |
| hold (soak)                                                                 | витримка                                                                                | **show English**. Studio guides («витримка»).              |
| schedule (firing schedule, program, preset, segment)                        | графік випалу (програма, шаблон, сегмент)                                               | No source. Native check.                                   |
| controller                                                                  | контролер (програматор)                                                                 | No source.                                                 |
| cone offset (offset)                                                        | зсув конуса (корекція температури)                                                      | No source. Native check.                                   |
| kiln sitter (Kiln-Sitter, sitter)                                           | механічний вимикач Kiln-Sitter                                                          | **show English**. No source. Native check.                 |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | вимірювальний стрижень; фіксатор; важок; пускова пластина; опори конуса; трубка; калібр | No source. Native check.                                   |
| limit timer                                                                 | обмежувальний таймер                                                                    | No source.                                                 |
| infinite switch (Off, Low, Medium, High)                                    | плавний регулятор потужності (Off, Low, Medium, High)                                   | No source. Native check.                                   |
| pyrometer, thermocouple                                                     | пірометр; термопара                                                                     | Ceramist («термопари»).                                    |
| peephole (spy hole)                                                         | оглядове віконце                                                                        | Studio guides («оглядове вікно»).                          |
| vent, downdraft vent, hood vent                                             | витяжка для печі; нижня витяжка; витяжний зонт                                          | No source. Native check.                                   |
| candling (preheat)                                                          | попереднє просушування (прогрів)                                                        | **show English**. No source. Native check.                 |
| burnout                                                                     | вигоряння органіки                                                                      | No source. Native check.                                   |
| red heat, dull red                                                          | червоне розжарювання; темно-червоний                                                    | No source. Native check.                                   |
| quartz inversion                                                            | кварцова інверсія                                                                       | **show English**. No source. Native check.                 |
| oxidation                                                                   | окиснювальний випал (окиснення)                                                         | **show English**. No source. Native check.                 |
| reduction                                                                   | відновлювальний випал (відновлення)                                                     | **show English**. No source. Native check.                 |
| atmosphere                                                                  | атмосфера в печі                                                                        | No source.                                                 |
| drop-and-hold                                                               | зниження з витримкою (drop-and-hold)                                                    | **show English**. No source. Native check.                 |
| slow cooling (slow cool)                                                    | повільне охолодження                                                                    | No source.                                                 |
| underfired, overfired                                                       | недопалений; перепалений                                                                | Standard pottery terms. Native check.                      |
| kiln wash                                                                   | захисна обмазка для полиць                                                              | No source. Native check.                                   |
| stilt                                                                       | підставка-триніжок                                                                      | No source. Native check.                                   |
| cookie                                                                      | підкладка з утилю (піддончик)                                                           | No source. Not печиво. Native check.                       |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | конуси Зегера; стаффордширські конуси; кільця Буллерса; стрижні Голдкрофта              | Keep proper names. Native check.                           |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | шибер; первинне повітря; вторинне повітря; пальник; запальники; повітродувка            | Firing-log labels. No source. Native check.                |
| Ox Probe                                                                    | датчик кисню (Ox Probe)                                                                 | Firing-log label. No source. Native check.                 |
| Draw Tile                                                                   | контрольна плитка                                                                       | Firing-log label. No source. Native check.                 |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | дельта; різниця температур; верхні конуси; нижні конуси                                 | Firing-log labels. No source. Native check.                |
| Salt, Soda, Sawdust                                                         | сіль; сода; тирса                                                                       | Salt/soda/sawdust firing labels.                           |
| Ring {n}                                                                    | Кільце {n}                                                                              | Pyrometric Bullers/Holdcroft ring reading, not jewellery.  |

### 2.5 Defects and glaze fit

| English                     | Ukrainian                              | Notes                                                     |
| --------------------------- | -------------------------------------- | --------------------------------------------------------- |
| glaze fit (fit)             | узгодженість глазурі з масою           | **show English**. No source. Native check.                |
| defect                      | дефект                                 | Standard term.                                            |
| crazing (craze)             | цек                                    | **show English**. Studio guides («цек глазурі»).          |
| crackle                     | кракле                                 | Studio guides («ефект кракле»).                           |
| shivering                   | відшарування (лущення)                 | **show English**. No source. Native check.                |
| crawling (crawl)            | збирання (відповзання глазурі)         | **show English**. No source. Native check.                |
| pinholing (pinholes)        | наколи (дірочки)                       | **show English**. No source. Native check.                |
| blistering (blisters)       | пухирі (бульбашки)                     | No source. Native check.                                  |
| running (run, runny)        | стікання (патьоки)                     | No source. Native check.                                  |
| devitrification             | розсклування (девітрифікація)          | **show English**. Standard glass chemistry. Native check. |
| dunting                     | термічне розтріскування (холодний бій) | **show English**. No source. Native check.                |
| leaching (leach, leachable) | вилуговування (міграція металів)       | **show English**. МОЗ № 2373 («міграція»).                |
| specks                      | цятки (вкраплення)                     | No source.                                                |
| milky, clouding             | молочний; помутніння                   | No source.                                                |
| dry, chalky                 | сухий; крейдяний                       | No source.                                                |
| breaks (over edges)         | витончення кольору на гранях           | No source. Native check.                                  |
| flashing (flash)            | перенесення кольору випарами (флешинг) | **Native check**. No source.                              |
| thermal shock               | термічний удар                         | Standard physics/ceramics.                                |

### 2.6 Making and applying glaze

| English                                | Ukrainian                                           | Notes                                                                |
| -------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------- |
| batch                                  | заміс (партія)                                      | No source. Native check.                                             |
| batch recipe                           | рецепт замісу (ваговий рецепт)                      | No source. Native check.                                             |
| base (base glaze), on top              | базова глазур (основа); поверх основи               | No source. Native check.                                             |
| percent, parts (parts by weight)       | відсоток; масові частки                             | Standard chemistry.                                                  |
| scale (weighing)                       | ваги                                                | Not масштаб (rescaling).                                             |
| tare                                   | тарування (обнулення тари)                          | Standard lab usage.                                                  |
| slurry                                 | суспензія (шлікер глазурі)                          | **show English**. uk.wikipedia («полив’яний шлікер»).                |
| slake                                  | замочувати (розмочувати без перемішування)          | No source. Native check.                                             |
| sieve (UK also: lawn)                  | сито                                                | Standard term.                                                       |
| mesh                                   | меш (mesh)                                          | Mesh numbers never translated.                                       |
| specific gravity (SG)                  | питома вага (SG)                                    | **show English**. Studio guides («питома вага»). Ratio, never kg/m³. |
| pint weight                            | вага пінти (імперської пінти)                       | Historical UK unit; 568 ml.                                          |
| degrees Baumé (°Bé), hydrometer        | градуси Боме (°Bé); ареометр                        | Studio guides («ареометр»).                                          |
| density (glaze density)                | густина глазурі                                     | Studio guides («густина шлікера»).                                   |
| thixotropy (thixotropic, gelled)       | тиксотропія (тиксотропний, желеподібний)            | **show English**. Standard rheology.                                 |
| flocculant (flocculate)                | флокулянт (коагулянт)                               | **show English**. Standard chemistry.                                |
| deflocculant                           | дефлокулянт (розріджувач)                           | **show English**. Standard chemistry.                                |
| Epsom salts                            | англійська сіль (сульфат магнію)                    | Standard chemical name.                                              |
| CMC gum (gum, binder, brushing medium) | КМЦ-клей (карбоксиметилцелюлоза, зв’язувач)         | Keep CMC / КМЦ. Native check.                                        |
| suspension, settle, hard-panning       | суспензія; осідання; злежування на дні              | No source. Native check.                                             |
| dipping, pouring, brushing, spraying   | занурення; поливання; нанесення пензлем; розпилення | No source. Native check.                                             |
| coat (coating)                         | шар (покриття)                                      | No source.                                                           |
| wax resist                             | восковий резерваж                                   | **show English**. No source. Native check.                           |
| test tile                              | пробник (тестова плитка)                            | **show English**. No source. Native check.                           |
| line blend                             | лінійний ряд проб                                   | **show English**. No source. Native check.                           |
| triaxial blend                         | трикомпонентна діаграма проб (тріаксіальний ряд)    | No source. Native check.                                             |
| lot number                             | номер партії                                        | Standard supplier term.                                              |
| technical data sheet (TDS)             | технічний паспорт (TDS)                             | Not паспорт безпеки (SDS).                                           |

### 2.7 Health and safety

| English                                                | Ukrainian                                                                          | Notes                                                                 |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| dust                                                   | пил                                                                                | СГС («пил»).                                                          |
| respirable crystalline silica (RCS)                    | респірабельний кристалічний кремнезем (RCS)                                        | **show English**. СГС («кристалічний кремнезем»). Native check.       |
| crystalline silica, amorphous silica, cristobalite     | кристалічний кремнезем; аморфний кремнезем; кристобаліт                            | СГС.                                                                  |
| silicosis, COPD                                        | силікоз; ХОЗЛ                                                                      | СГС («силікоз»); ХОЗЛ is official Ukrainian medical abbr. for COPD.   |
| exposure limit, action level                           | гранично допустима концентрація (ГДК); пороговий рівень дій                        | СГС / ДСанПіН («ГДК»). Native check.                                  |
| respirator                                             | респіратор                                                                         | СГС («протипиловий респіратор»). Not вентилятор.                      |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                                      | Never translated.                                                     |
| half mask, powered respirator (PAPR)                   | напівмаска; респіратор із примусовою подачею повітря (PAPR)                        | No source. Native check.                                              |
| fit test                                               | перевірка щільності прилягання                                                     | No source. Native check.                                              |
| HEPA vacuum (dust Class M)                             | пилосос із HEPA-фільтром (клас пилу M)                                             | Keep HEPA and Class M.                                                |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | вологе прибирання; сухе підмітання                                                 | Standard occupational safety.                                         |
| local exhaust ventilation (LEV)                        | місцева витяжна вентиляція                                                         | **show English**. СГС («витяжна вентиляція»).                         |
| make-up air                                            | припливне повітря                                                                  | Standard HVAC term.                                                   |
| spray booth (water-backed booth), overspray            | фарбувальна камера (камера з водяною завісою); туман від розпилення                | No source. Native check.                                              |
| fumes (kiln fumes)                                     | випари та гази з печі                                                              | СГС («дим/газ»).                                                      |
| carbon monoxide (CO), CO alarm                         | чадний газ (CO); датчик чадного газу                                               | Standard Ukrainian term.                                              |
| metal fume fever, manganism                            | ливарна лихоманка; манганізм                                                       | Standard occupational medicine. Native check.                         |
| safety data sheet (SDS; older: MSDS)                   | паспорт безпеки (SDS)                                                              | СГС («Паспорт безпеки»).                                              |
| GHS, pictogram, signal word, hazard statement          | СГС (GHS); піктограма небезпеки; сигнальне слово; фраза небезпеки                  | СГС («СГС», «Сигнальне слово», «Фрази небезпеки»).                    |
| Not classified                                         | Не класифікується                                                                  | СГС.                                                                  |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | Група 1, 2A, 2B, 3 МАІР (канцерогенний)                                            | СГС («МАІР», «Група 1»).                                              |
| toxic, harmful                                         | токсичний; шкідливий                                                               | Distinct GHS levels.                                                  |
| soluble, insoluble, slightly soluble                   | розчинний; нерозчинний; слабкорозчинний                                            | Standard chemistry.                                                   |
| swallow (ingestion), breathe in (inhalation)           | проковтування; вдихання                                                            | СГС («у разі вдихання»).                                              |
| acute, chronic                                         | гострий; хронічний                                                                 | Standard medical terms.                                               |
| poison centre (poison line, poison control)            | токсикологічний центр (лінія допомоги при отруєннях)                               | No UA poison line verified yet; keep emergency service wording.       |
| blood lead test, blood lead reference value            | аналіз крові на свинець; референтне значення рівня свинцю в крові                  | No source. Native check.                                              |
| lead-free (leadless)                                   | безсвинцевий                                                                       | Standard term.                                                        |
| food safe (food-safe)                                  | безпечний для контакту з харчовими продуктами                                      | **show English**. МОЗ № 2373 («для контакту з харчовими продуктами»). |
| leach test (laboratory leach test, metal release test) | лабораторне випробування на міграцію металів                                       | Covers all metals released, not only Pb/Cd. МОЗ № 2373.               |
| liner glaze                                            | внутрішня захисна глазур                                                           | **show English**. No source. Native check.                            |
| contact dermatitis, barrier cream                      | контактний дерматит; захисний крем                                                 | Standard medical terms.                                               |
| infrared (IR), IR-rated welding glasses, shade 3       | інфрачервоне випромінювання (ІЧ); зварювальні окуляри з захистом від ІЧ, ступінь 3 | Standard safety term. Native check.                                   |
| combustible, clearance, dedicated circuit              | горючий; безпечна відстань; окрема лінія живлення                                  | Standard fire/electrical safety.                                      |

### 2.8 The app's own words

| English                                                                                | Ukrainian                                                                                     | Notes                                    |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------- |
| recipe (Recipes)                                                                       | рецепт (Рецепти)                                                                              | Main record.                             |
| studio notebook (notebook)                                                             | робочий зошит майстерні (зошит)                                                               | No source. Native check.                 |
| material (Materials)                                                                   | матеріал (Матеріали)                                                                          |                                          |
| My materials                                                                           | Мої матеріали                                                                                 |                                          |
| Standard (standard materials)                                                          | Стандартні (стандартні матеріали)                                                             |                                          |
| library                                                                                | бібліотека матеріалів                                                                         | Not a book library; built-in list.       |
| additive (Additives)                                                                   | добавка (Добавки)                                                                             |                                          |
| amount (Amount)                                                                        | кількість (Кількість)                                                                         |                                          |
| Share                                                                                  | Частка                                                                                        | % of batch, not sharing with users.      |
| To percent, To parts, Scale to a batch, Scale                                          | У відсотки; У частки; Масштабувати під заміс; Масштабувати                                    |                                          |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Розмір замісу; список для зважування; Зважити в; Зважити; Зважено; Проміжний підсумок; Разом  | Native check.                            |
| Unity formula (Unity)                                                                  | Формула Зегера (Унітарна формула)                                                             |                                          |
| Wildcards                                                                              | Інші оксиди                                                                                   | Colorants/opacifiers column, not jokers. |
| Compare                                                                                | Порівняти                                                                                     |                                          |
| Save, Save and add next recipe, Save as a copy, Print                                  | Зберегти; Зберегти й додати наступний рецепт; Зберегти як копію; Друкувати                    | MS («Зберегти»).                         |
| swap (Try modern materials and compare, Undo the swap)                                 | заміна (Спробувати сучасні матеріали й порівняти; Скасувати заміну)                           |                                          |
| like for like, gram for gram, one for one, pound for pound                             | один до одного; грам на грам; фунт на фунт                                                    |                                          |
| Suggest amounts and compare                                                            | Підібрати кількості й порівняти                                                               |                                          |
| Replace lead (Replace lead and compare)                                                | Замінити свинець (Замінити свинець і порівняти)                                               |                                          |
| Match with what I have (Match and compare)                                             | Скласти з наявного (Підібрати з наявного й порівняти)                                         |                                          |
| materials on hand (the shelf)                                                          | матеріали в наявності (полиця)                                                                | Figurative shelf, not kiln shelf.        |
| Materials to try, Must use                                                             | Матеріали для підбору; Обов’язково використати                                                |                                          |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Вилучити; Дозволити більше; Додати; Використати натомість; Перерахувати; На що звернути увагу |                                          |
| Discontinued, Hard to get, Historical                                                  | Знято з виробництва; Важко знайти; Історичний                                                 |                                          |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Використовувати натомість; Подібний; Замінює; Також відомий як; Виробник; Небезпеки           |                                          |
| Kind (All kinds)                                                                       | Тип (Усі типи)                                                                                |                                          |
| Sold in, Where you work                                                                | Де продається; Де ви працюєте                                                                 |                                          |
| Firing logs (firing record)                                                            | Журнали випалу (запис випалу)                                                                 |                                          |
| field, row                                                                             | поле; рядок                                                                                   | Data field/row.                          |
| trial (Your trial, Try it now, Discard trial)                                          | пробний режим (Ваш пробний доступ; Спробувати зараз; Скасувати пробний доступ)                |                                          |
| Typing amounts                                                                         | Введення чисел                                                                                |                                          |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Випал (За конусами Orton; За температурою, як у програмі контролера)                          |                                          |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Густина глазурі (Питома вага; Градуси Боме; Вага пінти)                                       |                                          |
| Light or dark, Colors                                                                  | Світла чи темна тема; Кольори                                                                 |                                          |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Одиниці маси замісу (Грами; Фунти й унції); Грами у друкованих списках                        |                                          |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Свинець (Вимкнено; Увімкнено; Увімкнути свинець; Залишити вимкненим)                          |                                          |
| English terms (Show the English after key terms)                                       | Англійські терміни (Показувати англійський термін після ключових понять)                      |                                          |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Примітка про переклад (Про цей переклад; Запропонувати виправлення; Читати англійською)       |                                          |
| Trash                                                                                  | Кошик                                                                                         |                                          |
| Remove (Yes, remove), Delete my account                                                | Видалити (Так, видалити); Видалити мій обліковий запис                                        |                                          |
| Blends for test tiles (Line, Biaxial, Triaxial)                                        | Суміші для пробників (лінійний ряд, двовісний ряд, тріаксіальний ряд)                         |                                          |
| Solve for a target (Solve, Open as a new recipe)                                       | Підібрати під ціль (Розрахувати; Відкрити як новий рецепт)                                    |                                          |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                   | Діаграма Сталла (нерозплавлена, матова, напівматова, блискуча, недопалена, з цеком)           | R. T. Stull → Р. Т. Сталл.               |
| Limits (Limit set), Cone fit                                                           | Межі (Набір меж); Відповідність конусу                                                        |                                          |
| Form layout (Standard, Workbench, Guided steps)                                        | Макет форми (Стандартний; Робочий стіл; Покроково)                                            |                                          |
| Paste in recipes, Famous glazes                                                        | Вставити рецепти; Відомі глазурі                                                              |                                          |
| Dry SG                                                                                 | суха SG (питома вага сухого порошку)                                                          |                                          |

### 2.9 Signing in

| English           | Ukrainian              | Notes                               |
| ----------------- | ---------------------- | ----------------------------------- |
| two-step sign-in  | двоетапна перевірка    | Google («Двоетапна перевірка»), MS. |
| authenticator app | додаток-автентифікатор | Google («Google Authenticator»).    |
| setup key         | ключ налаштування      | No source. Native check.            |
| QR code           | QR-код                 | Standard Ukrainian software term.   |
| passkey           | ключ доступу (passkey) | Google / Apple Ukrainian.           |
| recovery code     | резервний код          | Google («резервні коди»).           |
| security key      | ключ безпеки           | Google («ключ безпеки»).            |
| sign in           | увійти                 | MS («Увійти»).                      |
| sign out          | вийти                  | MS («Вийти»).                       |
| account           | обліковий запис        | MS / Google («обліковий запис»).    |
| password          | пароль                 | MS / Google.                        |
| trusted device    | довірений пристрій     | Google / Apple Ukrainian.           |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **дюйм** and **фут**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398 (84/500/ЄЕС, (ЄС) 2017/2398 in running text), CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside формула Зегера; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                             | Українська                                                 | Note                                                                                                                                      |
| --------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage; water absorption                         | усадка; водопоглинання                                     | As the clay file and the clay guide. Summary line "shrinkage 12%" → «усадка 12 %», "absorption 1%" → «водопоглинання 1 %».                |
| fired at cone                                       | конус випалу                                               | Data-sheet heading: the cone the sheet's figures were taken at.                                                                           |
| water of plasticity                                 | вода пластичності                                          | As the clay file's `materialSheet`.                                                                                                       |
| finer than 1 µm, finer than 2 µm                    | частки, дрібніші за 1 µm; частки, дрібніші за 2 µm         | Data-sheet headings, with «(%)» after them. No source. Native check.                                                                      |
| particle size                                       | розмір часток                                              | Data-sheet heading; the sheet's own words beside it stay as printed.                                                                      |
| dry strength                                        | міцність у сухому стані                                    | As the records («міцності у вологому й сухому стані»).                                                                                    |
| density of the solids                               | густина твердих часток                                     | Data-sheet heading, in g/cm³. No source. Native check.                                                                                    |
| terra cotta, red earthenware, white earthenware     | теракота; червона низькотемпературна кераміка; білий фаянс | Body classes, as the clay guide's table («Теракота», «Білий фаянс»).                                                                      |
| flameware                                           | жаростійка маса                                            | Body class: ware for cooking on a flame. As the records («жаростійких масах»). Not вогнетривкий (refractory). Native check.               |
| sculpture or raku (body class); sculpture (forming) | маса для скульптури або раку; скульптура                   |                                                                                                                                           |
| paper clay                                          | паперова глина                                             | No source. Native check.                                                                                                                  |
| throwing                                            | формування на гончарному колі                              | Forming method, as the clay guide (2026-12). Native check.                                                                                |
| handbuilding                                        | ручне ліплення                                             | Forming method.                                                                                                                           |
| slip casting; casting slip                          | шлікерне лиття; ливарний шлікер                            | Forming method; recipe kind, as the clay file and the records.                                                                            |
| pressing                                            | відтискання у формах                                       | Forming method (press moulding). Native check.                                                                                            |
| jiggering, jollying                                 | формування шаблоном                                        | Forming method "Jiggering or jollying": one term for both, on the mould (jigger) or in it (jolly); a badge, so no gloss. Native check.    |
| extruding                                           | екструзія                                                  | As the records («мастило для екструзії») and the clay guide («екструдовані»).                                                             |
| terra sigillata                                     | терра сигілата                                             | No source. Native check.                                                                                                                  |
| fire clay                                           | вогнетривка глина                                          | Material class, as the records.                                                                                                           |
| stoneware clay; earthenware clay                    | глина для кам’яної маси; низькотемпературна глина          | Material classes, as the records.                                                                                                         |
| plasticizer                                         | пластифікатор                                              | As the records.                                                                                                                           |
| grog; molochite                                     | шамот; Molochite                                           | As the clay file («Шамот / фактура»); Molochite is Imerys's trade name, kept.                                                             |
| kyanite, pyrophyllite                               | кіаніт; пірофіліт                                          | As the records. "Kyanite, pyrophyllite or refractory" → «Кіаніт, пірофіліт або інший вогнетривкий матеріал».                              |
| ice water; boiling water (glaze-fit tests)          | крижана вода; кипляча вода                                 | As the clay guide.                                                                                                                        |
| pressure cooker                                     | скороварка                                                 | Glaze-fit test «Скороварка або автоклав».                                                                                                 |
| glaze-body bend test (GBBT)                         | тест на вигин глазурі й маси (GBBT)                        | No source. Native check.                                                                                                                  |
| fit result: passed, crazed, shivered                | Успішний; З цеком; З відшаруванням                         | Options under «Результат узгодження»: each qualifies _результат_ («успішний», as the benchmark notes); "crazed" «з цеком» as 2.8 (Stull). |
| standard (a standard clay)                          | стандартна                                                 | "{name} (standard)" → «{name} (стандартна)», agreeing with _глина_.                                                                       |
