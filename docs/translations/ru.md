# Русский язык: руководство по стилю и глоссарий (ru)

For translating Glazecalc into Russian (`ru`), in standard written Russian (литературный русский язык, Cyrillic script, left to right) for potters in Russia (region `RU` in `lib/regions/index.js`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Russian message and guide follows this page: one Russian word for one thing. Terms come from standard Russian silicate and ceramic technology literature, Russian GHS/СГС safety terminology (ГОСТ 32419 / ГОСТ 30333), food-contact regulations (ТР ТС 005/2011, ГОСТ 28389 / ГОСТ Р ИСО 6486), and standard Microsoft/Google Russian localization conventions. Where no specific Russian supplier bag or standard text was directly inspected in this session for a term, the Notes say **No source** and **Native check** so a Russian-speaking potter can verify it before release.

Main sources and standards referenced (note: external websites were not fetched in this session; industry-standard Russian terminology and official standard designations are marked **No source** / **Native check** where appropriate):

- **GOST / СГС**: ГОСТ 30333-2022 «Паспорт безопасности химической продукции», ГОСТ 32419-2022 «Классификация опасности химической продукции» (сигнальные слова «ОПАСНО» и «ОСТОРОЖНО», «кристаллический диоксид кремния», «силикоз», H-фразы).
- **Food contact**: ГОСТ Р ИСО 6486-1 / ГОСТ 28389 «Изделия фарфоровые. Выделение свинца и кадмия», ТР ТС 005/2011 / СанПиН (миграция свинца и кадмия, изделия для контакта с пищевыми продуктами).
- **Russian ceramic literature & studio usage**: standard Russian silicate technology and pottery studio terminology («глазурь», «утельный обжиг», «политой обжиг», «формула Зегера», «пирометрический конус», «цек», «фритта», «кремнезём», «глинозём», «полевой шпат», «каолин»).
- **Russian UI conventions**: Microsoft / Google Russian localization standards (инфинитив на кнопках действия: «Сохранить», «Войти», «Удалить», «Отмена»; «Двухэтапная аутентификация», «код подтверждения», «резервные коды», «ключ доступа (passkey)»).
- **CLDR**: Node 24 (`ICU` / `CLDR 48`) verified on 2026-11-29: `Intl.PluralRules('ru')` gives `['one', 'few', 'many', 'other']`, decimal comma (`1\u00a0234\u00a0567,89`), `latn` digits (`0–9`), percent (`5\u00a0%`).

## 1. Style sheet

### Register

Formal, polite plural **вы** (lower case in running text: _вы_, _ваш_, _вам_; never capital _Вы_ in software UI or guides). Instructions in guides and UI prompts use the second-person plural imperative («Просейте глазурь дважды», «Используйте респиратор», «Сохраните рецепт») or infinitive/impersonal constructions where natural.

- **Buttons and menu commands**: the **infinitive** or standard Russian UI noun («Сохранить», «Сохранить как копию», «Сравнить», «Удалить», «Печать» / «Печатать», «Войти», «Отмена» for Cancel buttons, «Отменить» for Undo/Discard).
- **Errors**: impersonal or passive statements, never blaming the user («Рецепт не найден.», «Не удалось сохранить изменения. Попробуйте ещё раз.»).
- **Notices**: «Сохранено: …» (short past passive participle), «Это действие нельзя отменить.»
- **Should, must, may**: keep them distinct. "must" → **должен** / **необходимо** / **обязательно** («Изделие должно пройти испытание»); "must not" → **нельзя** / **запрещено** / **не должен**; "should" → **следует** / **стоит** / **рекомендуется** («Следует надевать респиратор»); "may" (possibility/hazard) → **может** («Может содержать мелкий кварц»); "may" (permission) → **можно**. Never turn "should" into «обязательно» or soften "must" into «стоит». "must be tested" means the test must be performed («необходимо провести испытание» / «должно быть испытано»), not passed. "some" (some fine quartz) → **некоторое количество** / **мелкий** («может содержать мелкий кварц» / «небольшое количество мелкого кварца»), keeping the English caution without weakening it.

### Buttons, menus, headings, labels and tabs

- **Buttons**: infinitive or standard action noun («Сохранить», «Печать», «Сравнить», «Добавить материал», «Отмена»).
- **Headings, tabs, menu items, page titles**: noun or noun phrase («Рецепты», «Материалы», «Настройки», «Журналы обжига», «Руководства»).
- **Field labels**: noun phrase with a colon where English has one («Название материала:»).
- **Confirmations**: short passive participle first («Сохранено: …»).

### Capitalisation

Sentence case everywhere (first word and proper names capitalised; no English Title Case): "Fired Weight" → «Масса после обжига». Languages, days, months, and adjectives from country names are lower case («русский», «январь», «британский»). Trade names keep their English form (Orton, Seger, Ferro 3134, Kiln-Sitter, Glazecalc).

### Spelling of ё

Write **ё** consistently throughout all Russian files («кремнезём», «глинозём», «щёлочь», «обожжённый», «кожетвёрдый», «тёмный», «зелёный», «чёрный», «жёлтый», «ещё», «всё», «путём»).

### Punctuation

- **Quotation marks**: «…» (guillemets) as primary quotes; „…“ inside «…» if nested. Keep quotes around `"boron blue"` («боровый синий»).
- **Apostrophe**: avoid straight `'` in running text; write `''` only where README requires (before `{`, `}` or `#`, and in `safety`, `regions`, `records`), or use typographic `’` (U+2019).
- **Spaces**: no space before `:`, `;`, `!`, `?`, `,`, `.`.
- **Dashes and ranges**: en dash `–` without spaces between figures («1222–1240 °C», «конусы 06–04», «1–3 %»); em dash `—` with spaces on both sides in sentences.
- **Placeholders and trade names**: `{name}`, `{region}`, `{count}`, and trade names (Ferro 3134, Custer, Orton) never take Russian case endings directly (`{name}-а` is forbidden). Place an inflected generic noun before the placeholder or trade name: «рецепт {name}», «для региона {region}», «фритта Ferro 3134». Never call `{region}` a country («страна»): always say **регион** («в вашем регионе», since Hong Kong is a region).

### Numbers and units

- **Digits**: write ASCII `0–9` only.
- **Decimal separator**: comma `,` («1,5», «0,01 g», «1,45», `"SG 1,45"`). Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides.
- **Thousands separator**: four-digit numbers ungrouped («1222 °C», «1000 g»); five digits and more (or CLDR full examples like `1\u00a0234\u00a0567,89`) grouped with a non-breaking space U+00A0 («12\u00a0500 g»). Never a plain space inside a number (the automated check reads a plain space as two separate numbers).
- **Units and %**: keep international Latin symbols untouched with a space (or non-breaking space) before them: `100 g`, `1222 °C`, `100 mL`, `0,15 mm`, `5 %` (the automated numbers check requires Latin unit symbols `g`, `kg`, `mg`, `mL`, `mm`, `cm`, `µm`, `°C`, `°F`, `%`, `ppm`, `kWh` to match English; never replace `g` with `г` or `mm` with `мм` where English uses the symbol).
- **Inches and feet**: **дюйм** (дюйма, дюймов) and **фут** (фута, футов), with metric figure in brackets as in English («2 дюйма (51 mm)»).
- **Dates**: «14 октября 2026» (day, genitive month name, year; Gregorian calendar).
- **Time**: 24-hour clock («20:00»). "8pm" → «20:00»; "8 to 5" → «с 8 до 17» or «08:00–17:00» (never 12-hour "8 вечера").

### Plural forms

CLDR (`Intl.PluralRules('ru')`) gives Russian four cardinal categories: `one`, `few`, `many`, `other`.

| Category | Numbers                           | Masculine (рецепт) | Feminine (проба / глазурь) | Neuter (испытание / изменение) |
| -------- | --------------------------------- | ------------------ | -------------------------- | ------------------------------ |
| `one`    | 1, 21, 31, 101 … (not 11)         | 1 рецепт           | 1 проба                    | 1 изменение                    |
| `few`    | 2–4, 22–24, 102–104 … (not 12–14) | 2 рецепта          | 2 пробы                    | 2 изменения                    |
| `many`   | 0, 5–20, 25–30, 11–14, 111 …      | 5 рецептов         | 5 проб                     | 5 изменений                    |
| `other`  | fractions (1,5; 0,5)              | 1,5 рецепта        | 1,5 пробы                  | 1,5 изменения                  |

Write all four forms (`one`, `few`, `many`, `other`) in every plural ICU message, keeping `=0 {…}` where English has it. After `one` use nominative singular; after `few` genitive singular; after `many` genitive plural; after `other` (decimals) genitive singular.

### Cones

Russian studios and suppliers say **конус Ортона** (Orton cone) or **пирометрический конус** (pyrometric cone). Use **пирометрический конус** (short **конус**, pl. **конусы**; Orton: **конус Ортона**).

- Keep leading zeros intact: «конус 06», «конус 6», «конус 04». Inflect **конус**, never the number («до конуса 6», «на конусе 06»).
- **One number hotter / cooler**: «на один номер горячее» / «на один номер холоднее» (конус 05 холоднее конуса 04). Never say «выше» (higher) or «ниже» (lower) for cone numbers.
- **SK cones**: write «конус SK 6a», «конусы SK» (JIS R 8101); never convert SK to Orton or call Orton cones «конус Зегера». **Конусы Зегера** applies only where English names European Seger cones.

### The unity formula

**Формула Зегера (UMF)** at first mention on a page, then **формула Зегера** or **унитарная формула (UMF)** for short UI labels ("Unity formula" → «Формула Зегера», "Unity:" → «Формула Зегера:» or «Унитарная формула:»). Oxide formulas (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`) are never translated.

### Gender-neutral wording

Use plural nouns («керамисты», «гончары», «пользователи»), impersonal constructions («нужно», «можно»), or polite second-person plural **вы** (which is gender-neutral in present and imperative verbs). Avoid slashed forms (`керамист/ка`).

### The reader in the guides

Address the potter in short, direct sentences using the polite plural imperative for steps («Просейте глазурь дважды через сито 80 mesh.») and impersonal or second-person plural forms for explanations («Если глазурь слишком жидкая, она будет стекать.»). Keep all `{#id}`, `{{…}}` blocks, callout tags, and table rows intact.

### The app's feature names

Keep exact UI names from section 2.8 without quotes in buttons and tabs. The app's guides are **руководство** (pl. **руководства**; e.g., «руководство [Обжиг в базовой печи]»). A kiln's or controller's own manual is **инструкция** («инструкция к печи», «инструкция к контроллеру»). Never swap **руководство** and **инструкция**.

### EU law

Keep EU directive numbers exact in their Russian official form: **Директива Совета 84/500/ЕЭС**, **Директива Комиссии 2005/31/ЕС**, **Директива (ЕС) 2017/2398**, **Регламент (ЕС) № 1272/2008 (CLP)**.

### Pitfalls

- **Glaze vs enamel vs varnish**: use **глазурь** (**show English**). Never **эмаль** (enamel on metal) or **лак** (varnish).
- **Frit vs flux**: **фритта** (pre-melted factory glass) vs **флюс** or **плавень** (flux oxide). Never mix them.
- **Kiln vs oven**: **печь** / **керамическая печь** / **муфельная печь** (kiln) vs **духовка** (kitchen oven).
- **Bisque vs raw**: **утельный обжиг (бисквит)** (bisque) vs **сырой** / **необожжённый** (raw). Note **бисквит** in everyday Russian also means sponge cake, so write «утельный обжиг (бисквит)» or «утель (бисквит)» in full.
- **Earthenware, faience, stoneware, porcelain, china clay**: **фаянс** / **терракота** / **низкотемпературная керамика** (earthenware), **каменная масса** (stoneware, **Native check**), **фарфор** (porcelain). "China clay" is **каолин** (фарфоровая глина), never «Китай».
- **Whiting vs lime**: **мел** (calcium carbonate, CaCO₃) vs **известь** (lime, CaO / Ca(OH)₂).
- **Material vs oxide vs silicon/silicone**: **кремнезём** / **диоксид кремния** (silica, SiO₂; raw material: **кварц**), **кремний** (element silicon, Si), **силикон** (silicone rubber).
- **Respirator vs ventilator**: **респиратор** (filtering mask) vs **аппарат ИВЛ** (hospital ventilator) / **вентилятор** (fan).
- **Leach test**: **испытание на выщелачивание** / **тест на миграцию металлов** — covers all metals released, not only lead and cadmium unless English names them.
- **Specific gravity (SG)**: **удельный вес (SG)** (relative density, dimensionless ratio such as `1,45`, NOT «плотность в кг/м³» or «г/л»). `settings.density.sg.example` writes `"SG 1,45"`.

## 2. Glossary

### 2.1 Glaze and its chemistry

| English                                      | Russian                                                       | Notes                                                                                |
| -------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| glaze                                        | глазурь                                                       | **show English**. Standard Russian ceramics term. Verb: глазуровать.                 |
| glass former                                 | стеклообразователь                                            | **show English**. Standard Russian silicate chemistry term.                          |
| flux                                         | флюс (плавень)                                                | **show English**. Standard Russian ceramics term.                                    |
| stabilizer                                   | стабилизатор                                                  | **show English**. Standard silicate chemistry term.                                  |
| oxide                                        | оксид                                                         | Standard Russian chemistry term.                                                     |
| R₂O and RO                                   | R₂O и RO                                                      | Symbols never translated.                                                            |
| alkali, alkaline                             | щёлочь; щелочной                                              | Standard Russian chemistry (not pH sense here: R₂O oxides).                          |
| unity molecular formula (UMF)                | формула Зегера (UMF)                                          | **show English**. Standard Russian ceramics term («формула Зегера»).                 |
| unity                                        | унитарность                                                   | **No source**. Scaling fluxes to 1. **Native check**.                                |
| limit formula (target formula)               | предельная формула (целевая формула)                          | **show English**. **No source**. Not a legal limit. **Native check**.                |
| silica to alumina ratio                      | соотношение кремнезёма и глинозёма                            | **show English**. Standard silicate chemistry.                                       |
| flux balance                                 | баланс флюсов                                                 | **No source**. **Native check**.                                                     |
| oxide analysis (analysis, chemical analysis) | оксидный анализ (химический анализ)                           | Standard chemistry term.                                                             |
| formula (raw formula, fired)                 | формула (сырая формула, обожжённая формула)                   | **No source**. **Native check**.                                                     |
| loss on ignition (LOI)                       | потери при прокаливании (ППП / LOI)                           | **show English**. Standard Russian analytical chemistry («потери при прокаливании»). |
| mole                                         | моль                                                          | Standard SI unit.                                                                    |
| molecular weight                             | молекулярная масса                                            | Standard chemistry term.                                                             |
| equivalent weight, fired weight              | эквивалентная масса; масса после обжига                       | **No source**. **Native check**.                                                     |
| melt (noun)                                  | расплав                                                       | Standard silicate chemistry.                                                         |
| thermal expansion (expansion)                | тепловое расширение (КТР)                                     | **show English**. Standard physics/ceramics («коэффициент теплового расширения»).    |
| stiff, fluid, runny (viscosity)              | вязкий; текучий; жидкий (вязкость)                            | **No source**. **Native check**.                                                     |
| raw, fired                                   | сырой (необожжённый); обожжённый                              | Standard ceramics terms.                                                             |
| gloss, satin, matte                          | глянцевый; сатиновый; матовый                                 | Standard glaze finishes.                                                             |
| opaque, transparent, translucent, clear      | непрозрачный (глухой); прозрачный; полупрозрачный; бесцветный | Standard ceramics terms («прозрачная глазурь», «глухая»).                            |
| stable, durable                              | стойкий; долговечный                                          | **No source**. **Native check**.                                                     |
| crystals, crystalline                        | кристаллы; кристаллический                                    | ГОСТ 32419 («кристаллический»); crystal glaze: кристаллическая глазурь.              |
| boron blue                                   | «боровый синий»                                               | **No source**. Keep quotes. **Native check**.                                        |
| celadon                                      | селадон                                                       | Established pottery term.                                                            |
| tenmoku (temmoku)                            | тэммоку (тенмоку)                                             | Japanese loanword. **Native check**.                                                 |

### 2.2 Materials and oxides

| English                                           | Russian                                                          | Notes                                                                  |
| ------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------- |
| silica (SiO₂)                                     | кремнезём (диоксид кремния, SiO₂)                                | **show English**. ГОСТ / СГС («диоксид кремния»). Not кремний/силикон. |
| alumina (Al₂O₃)                                   | глинозём (оксид алюминия, Al₂O₃)                                 | Standard Russian chemistry/ceramics.                                   |
| boron (B₂O₃)                                      | бор (оксид бора, B₂O₃)                                           | Standard chemistry («бор», «оксид бора»).                              |
| potash (K₂O)                                      | оксид калия (K₂O)                                                | **show English**. Avoid «поташ» alone (potassium carbonate K₂CO₃).     |
| soda (Na₂O)                                       | оксид натрия (Na₂O)                                              | **show English**. Avoid «сода» alone (soda ash Na₂CO₃).                |
| lithium (Li₂O)                                    | оксид лития (литий, Li₂O)                                        | Standard chemistry.                                                    |
| calcium, lime (CaO)                               | кальций; оксид кальция (CaO)                                     | Avoid «известь» where CaO in UMF is meant.                             |
| magnesium, magnesia (MgO)                         | магний; магнезия (оксид магния, MgO)                             | Standard chemistry.                                                    |
| barium (BaO), barium carbonate                    | барий (BaO); карбонат бария                                      | Standard chemistry.                                                    |
| strontium (SrO)                                   | стронций (SrO)                                                   | Standard chemistry.                                                    |
| zinc (ZnO), zinc oxide                            | цинк (ZnO); оксид цинка                                          | Standard chemistry.                                                    |
| lead (PbO)                                        | свинец (PbO)                                                     | ГОСТ 28389 («свинец»).                                                 |
| iron (red iron oxide, black iron oxide)           | железо (красный оксид железа, чёрный оксид железа)               | Standard chemistry.                                                    |
| titanium, titania (TiO₂)                          | титан; диоксид титана (TiO₂)                                     | Standard chemistry.                                                    |
| raw materials (materials)                         | сырьё (материалы)                                                | Standard Russian industry terms.                                       |
| feldspar (spar)                                   | полевой шпат                                                     | **show English**. Standard mineralogy/ceramics.                        |
| potash feldspar, soda feldspar                    | калиевый полевой шпат; натриевый полевой шпат                    | Standard mineralogy.                                                   |
| nepheline syenite                                 | нефелиновый сиенит                                               | **show English**. Standard mineralogy. **Native check**.               |
| Cornish stone (Cornwall stone, china stone)       | корнуоллский камень                                              | **No source**. **Native check**.                                       |
| kaolin (UK: china clay)                           | каолин                                                           | **show English**. Standard Russian ceramics term.                      |
| calcined                                          | кальцинированный (прокалённый)                                   | Standard chemistry/ceramics.                                           |
| ball clay                                         | комовая глина (ball clay)                                        | **show English**. **No source**. **Native check**.                     |
| bentonite                                         | бентонит                                                         | Standard mineral name.                                                 |
| slip clay                                         | шликерная глина (легкоплавкая природная глина)                   | **No source**. **Native check**.                                       |
| whiting                                           | мел (карбонат кальция)                                           | **show English**. Not известь (lime).                                  |
| dolomite, talc                                    | доломит; тальк                                                   | Standard mineral names.                                                |
| wollastonite                                      | волластонит                                                      | Standard mineral name.                                                 |
| flint                                             | кремень                                                          | **show English**. **No source**; explain US ground quartz vs UK flint. |
| quartz (free quartz, free silica)                 | кварц (свободный кварц, свободный кремнезём)                     | СГС («свободный кристаллический диоксид кремния»).                     |
| frit                                              | фритта                                                           | **show English**. Standard Russian ceramics term.                      |
| raw borates (borax, colemanite, ulexite)          | сырые бораты (бура, колеманит, улексит)                          | Standard mineral names. **Native check**.                              |
| soda ash, bone ash, wood ash                      | кальцинированная сода; костяная зола; древесная зола             | Standard Russian terms.                                                |
| colorant                                          | краситель (красящий оксид)                                       | **show English**. **No source**. **Native check**.                     |
| stain                                             | пигмент (готовый керамический пигмент)                           | **show English**. Standard Russian studio term.                        |
| cobalt, copper, chrome, manganese, nickel         | кобальт; медь; хром; марганец; никель                            | Standard element names.                                                |
| rutile                                            | рутил                                                            | Standard mineral name.                                                 |
| opacifier                                         | глушитель (опацификатор)                                         | Standard Russian glass/ceramics term.                                  |
| zircon                                            | циркон (силикат циркония)                                        | Standard mineral name.                                                 |
| suspender                                         | суспендирующая добавка (стабилизатор суспензии)                  | **No source**. **Native check**.                                       |
| refractory                                        | огнеупорный                                                      | Standard ceramics/metallurgy term.                                     |
| softening point, half-sphere point (fusion, flow) | температура размягчения; точка полусферы (плавление, растекание) | **No source**. **Native check**.                                       |
| substitute (stand-in, replacement)                | заменитель                                                       | **No source**.                                                         |

### 2.3 Clay, ware and firing stages

| English                         | Russian                                       | Notes                                                                |
| ------------------------------- | --------------------------------------------- | -------------------------------------------------------------------- |
| clay body (body)                | керамическая масса (черепок)                  | **show English**. Standard Russian ceramics term.                    |
| ware (pot, piece)               | изделия (сосуд, изделие)                      | ГОСТ / ТР ТС («изделия из керамики»).                                |
| functional ware                 | утилитарная посуда (бытовая керамика)         | **No source**. **Native check**.                                     |
| hollowware, flatware            | полая посуда; плоская посуда                  | **No source**. **Native check**.                                     |
| earthenware                     | фаянс / низкотемпературная керамика           | **show English**. **No source**. **Native check**.                   |
| stoneware                       | каменная масса (высокотемпературная керамика) | **show English**. **No source**. **Native check**.                   |
| porcelain                       | фарфор                                        | Standard Russian ceramics term.                                      |
| vitreous, vitrification         | стекловидный; спекание (остекловывание)       | **No source**. **Native check**.                                     |
| porous, porosity                | пористый; пористость                          | Standard ceramics term («пористый черепок»).                         |
| mature, maturity                | спелость (готовность массы/глазури)           | **No source**. **Native check**.                                     |
| plastic, plasticity             | пластичный; пластичность                      | Standard ceramics term («пластичность»).                             |
| greenware                       | сырец (необожжённые изделия)                  | **show English**. **No source**. **Native check**.                   |
| leather-hard                    | кожетвёрдый (полусухой)                       | Standard Russian studio term. **Native check**.                      |
| bone dry                        | полностью сухой (воздушно-сухой)              | **No source**. **Native check**.                                     |
| bisque (UK: biscuit)            | утельный обжиг (бисквит)                      | **show English**. Standard Russian ceramics term («утельный обжиг»). |
| glaze firing (UK: glost firing) | политой обжиг (глазурный обжиг)               | **show English**. Standard Russian ceramics term («политой обжиг»).  |
| once-firing (single firing)     | однократный обжиг                             | **show English**. **No source**. **Native check**.                   |
| slip                            | шликер                                        | Standard Russian ceramics term.                                      |
| engobe                          | ангоб                                         | Standard Russian ceramics term.                                      |
| underglaze                      | подглазурная краска                           | Standard pottery term. **Native check**.                             |
| foot                            | донце (ножка изделия)                         | **No source**. **Native check**.                                     |
| low fire, mid fire, high fire   | низкий обжиг; средний обжиг; высокий обжиг    | **No source**. **Native check**.                                     |
| raku                            | раку                                          | Japanese loanword.                                                   |

### 2.4 Kilns, cones and firing

| English                                                                     | Russian                                                                                   | Notes                                                     |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | электрическая печь; газовая печь; печь с ручным управлением                               | Not духовка.                                              |
| firing, fire (verb), load                                                   | обжиг; обжигать; загрузка                                                                 | Standard ceramics term.                                   |
| kiln shelf (shelf)                                                          | полка для печи (лещадка)                                                                  | **No source**. **Native check**.                          |
| element                                                                     | нагревательный элемент (спираль)                                                          | Standard term.                                            |
| cone (pyrometric cone)                                                      | пирометрический конус (пироскоп)                                                          | **show English**. Standard Russian studio usage.          |
| cone number, cone chart                                                     | номер конуса; таблица конусов                                                             | **No source**. **Native check**.                          |
| self-supporting, large and small (junior) cones, bars                       | самонесущие конусы; большие и малые конусы; стержни                                       | **No source**. **Native check**.                          |
| witness cone                                                                | контрольный конус (конус-свидетель)                                                       | **show English**. **No source**. **Native check**.        |
| cone pack                                                                   | набор из трёх конусов (пакет конусов)                                                     | **show English**. **No source**. **Native check**.        |
| guide cone, firing cone, guard cone                                         | предупреждающий конус; рабочий конус; предохранительный конус                             | **No source**. **Native check**.                          |
| heatwork                                                                    | тепловая работа                                                                           | **show English**. **No source**. **Native check**.        |
| heating rate (rate, climb), peak                                            | скорость нагрева; пиковая температура                                                     | **No source**.                                            |
| ramp                                                                        | этап нагрева/охлаждения (рампа)                                                           | **show English**. **No source**. **Native check**.        |
| hold (soak)                                                                 | выдержка                                                                                  | **show English**. Standard ceramics term («выдержка»).    |
| schedule (firing schedule, program, preset, segment)                        | график обжига (программа, шаблон, сегмент)                                                | **No source**. **Native check**.                          |
| controller                                                                  | контроллер (программатор)                                                                 | **No source**.                                            |
| cone offset (offset)                                                        | смещение конуса (коррекция температуры)                                                   | **No source**. **Native check**.                          |
| kiln sitter (Kiln-Sitter, sitter)                                           | механический выключатель Kiln-Sitter                                                      | **show English**. **No source**. **Native check**.        |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | измерительный стержень; фиксатор; грузик; пусковая пластина; опоры конуса; трубка; калибр | **No source**. **Native check**.                          |
| limit timer                                                                 | ограничительный таймер                                                                    | **No source**.                                            |
| infinite switch (Off, Low, Medium, High)                                    | плавный регулятор мощности (Off, Low, Medium, High)                                       | **No source**. **Native check**.                          |
| pyrometer, thermocouple                                                     | пирометр; термопара                                                                       | Standard instrument terms.                                |
| peephole (spy hole)                                                         | смотровое окошко                                                                          | Standard kiln term.                                       |
| vent, downdraft vent, hood vent                                             | вытяжка для печи; нижняя вытяжка; вытяжной зонт                                           | **No source**. **Native check**.                          |
| candling (preheat)                                                          | предварительная сушка (прогрев)                                                           | **show English**. **No source**. **Native check**.        |
| burnout                                                                     | выгорание органики                                                                        | **No source**. **Native check**.                          |
| red heat, dull red                                                          | красное каление; тёмно-красный                                                            | **No source**. **Native check**.                          |
| quartz inversion                                                            | кварцевая инверсия                                                                        | **show English**. **No source**. **Native check**.        |
| oxidation                                                                   | окислительный обжиг (окисление)                                                           | **show English**. **No source**. **Native check**.        |
| reduction                                                                   | восстановительный обжиг (восстановление)                                                  | **show English**. **No source**. **Native check**.        |
| atmosphere                                                                  | атмосфера в печи                                                                          | **No source**.                                            |
| drop-and-hold                                                               | снижение с выдержкой (drop-and-hold)                                                      | **show English**. **No source**. **Native check**.        |
| slow cooling (slow cool)                                                    | медленное охлаждение                                                                      | **No source**.                                            |
| underfired, overfired                                                       | недожжённый; пережжённый                                                                  | Standard pottery terms. **Native check**.                 |
| kiln wash                                                                   | защитная обмазка для полок                                                                | **No source**. **Native check**.                          |
| stilt                                                                       | подставка-треножник                                                                       | **No source**. **Native check**.                          |
| cookie                                                                      | подкладка из утеля (поддончик)                                                            | **No source**. Not печенье. **Native check**.             |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | конусы Зегера; стаффордширские конусы; кольца Буллерса; стержни Холдкрофта                | Keep proper names. **Native check**.                      |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | шибер; первичный воздух; вторичный воздух; горелка; запальники; воздуходувка              | Firing-log labels. **No source**. **Native check**.       |
| Ox Probe                                                                    | датчик кислорода (Ox Probe)                                                               | Firing-log label. **No source**. **Native check**.        |
| Draw Tile                                                                   | контрольная плитка                                                                        | Firing-log label. **No source**. **Native check**.        |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | дельта; разница температур; верхние конусы; нижние конусы                                 | Firing-log labels. **No source**. **Native check**.       |
| Salt, Soda, Sawdust                                                         | соль; сода; опилки                                                                        | Salt/soda/sawdust firing labels.                          |
| Ring {n}                                                                    | Кольцо {n}                                                                                | Pyrometric Bullers/Holdcroft ring reading, not jewellery. |

### 2.5 Defects and glaze fit

| English                     | Russian                                   | Notes                                                     |
| --------------------------- | ----------------------------------------- | --------------------------------------------------------- |
| glaze fit (fit)             | согласованность глазури с массой          | **show English**. **No source**. **Native check**.        |
| defect                      | дефект                                    | Standard term.                                            |
| crazing (craze)             | цек                                       | **show English**. Standard Russian ceramics term («цек»). |
| crackle                     | кракле                                    | Standard ceramics term («кракле»).                        |
| shivering                   | отслаивание (отскок, шелушение)           | **show English**. **No source**. **Native check**.        |
| crawling (crawl)            | сборка (стягивание глазури)               | **show English**. **No source**. **Native check**.        |
| pinholing (pinholes)        | наколы (дырочки)                          | **show English**. **No source**. **Native check**.        |
| blistering (blisters)       | пузыри (вздутия)                          | **No source**. **Native check**.                          |
| running (run, runny)        | стекание (подтёки)                        | **No source**. **Native check**.                          |
| devitrification             | расстекловывание (девитрификация)         | **show English**. Standard glass chemistry.               |
| dunting                     | термическое растрескивание (холодный бой) | **show English**. **No source**. **Native check**.        |
| leaching (leach, leachable) | выщелачивание (миграция металлов)         | **show English**. ГОСТ 28389 («выделение / миграция»).    |
| specks                      | крапинки (вкрапления)                     | **No source**.                                            |
| milky, clouding             | молочный; помутнение                      | **No source**.                                            |
| dry, chalky                 | сухой; меловой                            | **No source**.                                            |
| breaks (over edges)         | утончение цвета на гранях                 | **No source**. **Native check**.                          |
| flashing (flash)            | перенос цвета парами (флешинг)            | **Native check**. **No source**.                          |
| thermal shock               | термический удар                          | Standard physics/ceramics.                                |

### 2.6 Making and applying glaze

| English                                | Russian                                             | Notes                                                        |
| -------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------ |
| batch                                  | замес (партия)                                      | **No source**. **Native check**.                             |
| batch recipe                           | рецепт замеса (весовой рецепт)                      | **No source**. **Native check**.                             |
| base (base glaze), on top              | базовая глазурь (основа); поверх основы             | **No source**. **Native check**.                             |
| percent, parts (parts by weight)       | процент; массовые части                             | Standard chemistry.                                          |
| scale (weighing)                       | весы                                                | Not масштаб (rescaling).                                     |
| tare                                   | тарирование (обнуление тары)                        | Standard lab usage.                                          |
| slurry                                 | суспензия (глазурный шликер)                        | **show English**. Standard Russian ceramics term.            |
| slake                                  | замачивать (размачивать без перемешивания)          | **No source**. **Native check**.                             |
| sieve (UK also: lawn)                  | сито                                                | Standard term.                                               |
| mesh                                   | меш (mesh)                                          | Mesh numbers never translated.                               |
| specific gravity (SG)                  | удельный вес (SG)                                   | **show English**. Dimensionless ratio (`1,45`), never kg/m³. |
| pint weight                            | вес пинты (имперской пинты)                         | Historical UK unit; 568 mL.                                  |
| degrees Baumé (°Bé), hydrometer        | градусы Боме (°Bé); ареометр                        | Standard lab terms.                                          |
| density (glaze density)                | плотность глазури                                   | Used as the umbrella setting label (SG, °Bé, pint weight).   |
| thixotropy (thixotropic, gelled)       | тиксотропия (тиксотропный, желеобразный)            | **show English**. Standard rheology.                         |
| flocculant (flocculate)                | флокулянт (коагулянт)                               | **show English**. Standard chemistry.                        |
| deflocculant                           | дефлокулянт (разжижитель)                           | **show English**. Standard chemistry.                        |
| Epsom salts                            | английская соль (сульфат магния)                    | Standard chemical name.                                      |
| CMC gum (gum, binder, brushing medium) | КМЦ-клей (карбоксиметилцеллюлоза, связующее)        | Keep CMC / КМЦ. **Native check**.                            |
| suspension, settle, hard-panning       | суспензия; оседание; слёживание на дне              | **No source**. **Native check**.                             |
| dipping, pouring, brushing, spraying   | окунание; полив; нанесение кистью; распыление       | **No source**. **Native check**.                             |
| coat (coating)                         | слой (покрытие)                                     | **No source**.                                               |
| wax resist                             | восковой резерв                                     | **show English**. **No source**. **Native check**.           |
| test tile                              | пробник (тестовая плитка)                           | **show English**. **No source**. **Native check**.           |
| line blend                             | линейный ряд проб                                   | **show English**. **No source**. **Native check**.           |
| triaxial blend                         | трёхкомпонентная диаграмма проб (триаксиальный ряд) | **No source**. **Native check**.                             |
| lot number                             | номер партии                                        | Standard supplier term.                                      |
| technical data sheet (TDS)             | технический паспорт (TDS)                           | Not паспорт безопасности (SDS).                              |

### 2.7 Health and safety

| English                                                | Russian                                                                           | Notes                                                                       |
| ------------------------------------------------------ | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| dust                                                   | пыль                                                                              | СГС («пыль»).                                                               |
| respirable crystalline silica (RCS)                    | респирабельный кристаллический кремнезём (RCS)                                    | **show English**. СГС («кристаллический диоксид кремния»).                  |
| crystalline silica, amorphous silica, cristobalite     | кристаллический кремнезём; аморфный кремнезём; кристобалит                        | СГС.                                                                        |
| silicosis, COPD                                        | силикоз; ХОБЛ                                                                     | СГС («силикоз»); ХОБЛ is official Russian medical abbr. for COPD.           |
| exposure limit, action level                           | предельно допустимая концентрация (ПДК); пороговый уровень действий               | СГС / ГН («ПДК»). **Native check**.                                         |
| respirator                                             | респиратор                                                                        | СГС («противопылевой респиратор»). Not вентилятор.                          |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                                     | Never translated.                                                           |
| half mask, powered respirator (PAPR)                   | полумаска; респиратор с принудительной подачей воздуха (PAPR)                     | **No source**. **Native check**.                                            |
| fit test                                               | проверка плотности прилегания                                                     | **No source**. **Native check**.                                            |
| HEPA vacuum (dust Class M)                             | пылесос с HEPA-фильтром (класс пыли M)                                            | Keep HEPA and Class M.                                                      |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | влажная уборка; сухое подметание                                                  | Standard occupational safety.                                               |
| local exhaust ventilation (LEV)                        | местная вытяжная вентиляция                                                       | **show English**. СГС («вытяжная вентиляция»).                              |
| make-up air                                            | приточный воздух                                                                  | Standard HVAC term.                                                         |
| spray booth (water-backed booth), overspray            | покрасочная камера (камера с водяной завесой); туман от распыления                | **No source**. **Native check**.                                            |
| fumes (kiln fumes)                                     | испарения и газы из печи                                                          | СГС («дым/газ»).                                                            |
| carbon monoxide (CO), CO alarm                         | угарный газ (CO); датчик угарного газа                                            | Standard Russian term.                                                      |
| metal fume fever, manganism                            | литейная лихорадка; манганизм                                                     | Standard occupational medicine. **Native check**.                           |
| safety data sheet (SDS; older: MSDS)                   | паспорт безопасности (SDS)                                                        | ГОСТ 30333 («Паспорт безопасности»).                                        |
| GHS, pictogram, signal word, hazard statement          | СГС (GHS); пиктограмма опасности; сигнальное слово; характеристика опасности      | ГОСТ 32419 («СГС», «Сигнальное слово», «Краткая характеристика опасности»). |
| Not classified                                         | Не классифицируется                                                               | СГС.                                                                        |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | Группа 1, 2A, 2B, 3 МАИР (канцерогенный)                                          | СГС («МАИР», «Группа 1»).                                                   |
| toxic, harmful                                         | токсичный; вредный                                                                | Distinct GHS levels.                                                        |
| soluble, insoluble, slightly soluble                   | растворимый; нерастворимый; слабо растворимый                                     | Standard chemistry.                                                         |
| swallow (ingestion), breathe in (inhalation)           | проглатывание; вдыхание                                                           | СГС («при вдыхании»).                                                       |
| acute, chronic                                         | острый; хронический                                                               | Standard medical terms.                                                     |
| poison centre (poison line, poison control)            | токсикологический центр (линия помощи при отравлениях)                            | Keep regional emergency service wording from `safety/en.json`.              |
| blood lead test, blood lead reference value            | анализ крови на свинец; референтное значение уровня свинца в крови                | **No source**. **Native check**.                                            |
| lead-free (leadless)                                   | бессвинцовый                                                                      | Standard term.                                                              |
| food safe (food-safe)                                  | безопасный для контакта с пищевыми продуктами                                     | **show English**. ГОСТ / ТР ТС («для контакта с пищевыми продуктами»).      |
| leach test (laboratory leach test, metal release test) | лабораторное испытание на выщелачивание (миграцию металлов)                       | Covers all metals released, not only Pb/Cd.                                 |
| liner glaze                                            | внутренняя защитная глазурь                                                       | **show English**. **No source**. **Native check**.                          |
| contact dermatitis, barrier cream                      | контактный дерматит; защитный крем                                                | Standard medical terms.                                                     |
| infrared (IR), IR-rated welding glasses, shade 3       | инфракрасное излучение (ИК); сварочные очки с защитой от ИК, степень затемнения 3 | Standard safety term. **Native check**.                                     |
| combustible, clearance, dedicated circuit              | горючий; безопасное расстояние; выделенная линия питания                          | Standard fire/electrical safety.                                            |

### 2.8 The app's own words

| English                                                                                | Russian                                                                                                | Notes                                    |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| recipe (Recipes)                                                                       | рецепт (Рецепты)                                                                                       | Main record.                             |
| studio notebook (notebook)                                                             | рабочая тетрадь мастерской (тетрадь)                                                                   | **No source**. **Native check**.         |
| material (Materials)                                                                   | материал (Материалы)                                                                                   |                                          |
| My materials                                                                           | Мои материалы                                                                                          |                                          |
| Standard (standard materials)                                                          | Стандартные (стандартные материалы)                                                                    |                                          |
| library                                                                                | библиотека материалов                                                                                  | Built-in list, not a book library.       |
| additive (Additives)                                                                   | добавка (Добавки)                                                                                      |                                          |
| amount (Amount)                                                                        | количество (Количество)                                                                                |                                          |
| Share                                                                                  | Доля                                                                                                   | % of batch, not sharing with users.      |
| To percent, To parts, Scale to a batch, Scale                                          | В проценты; В части; Масштабировать под замес; Масштабировать                                          |                                          |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Размер замеса; список для взвешивания; Взвесить в; Взвесить; Взвешено; Промежуточный итог; Всего       | **Native check**.                        |
| Unity formula (Unity)                                                                  | Формула Зегера (Унитарная формула)                                                                     |                                          |
| Wildcards                                                                              | Прочие оксиды                                                                                          | Colorants/opacifiers column, not jokers. |
| Compare                                                                                | Сравнить                                                                                               |                                          |
| Save, Save and add next recipe, Save as a copy, Print                                  | Сохранить; Сохранить и добавить следующий рецепт; Сохранить как копию; Печать                          |                                          |
| swap (Try modern materials and compare, Undo the swap)                                 | замена (Попробовать современные материалы и сравнить; Отменить замену)                                 |                                          |
| like for like, gram for gram, one for one, pound for pound                             | один к одному; грамм на грамм; фунт на фунт                                                            |                                          |
| Suggest amounts and compare                                                            | Подобрать количества и сравнить                                                                        |                                          |
| Replace lead (Replace lead and compare)                                                | Заменить свинец (Заменить свинец и сравнить)                                                           |                                          |
| Match with what I have (Match and compare)                                             | Составить из имеющегося (Подобрать из имеющегося и сравнить)                                           |                                          |
| materials on hand (the shelf)                                                          | материалы в наличии (полка)                                                                            | Figurative shelf, not kiln shelf.        |
| Materials to try, Must use                                                             | Материалы для подбора; Обязательно использовать                                                        |                                          |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Исключить; Разрешить больше; Добавить; Использовать вместо него; Пересчитать; На что обратить внимание |                                          |
| Discontinued, Hard to get, Historical                                                  | Снято с производства; Трудно найти; Исторический                                                       |                                          |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Использовать вместо; Похожий; Заменяет; Также известен как; Производитель; Опасности                   |                                          |
| Kind (All kinds)                                                                       | Тип (Все типы)                                                                                         |                                          |
| Sold in, Where you work                                                                | Где продаётся; Где вы работаете                                                                        |                                          |
| Firing logs (firing record)                                                            | Журналы обжига (запись обжига)                                                                         |                                          |
| field, row                                                                             | поле; строка                                                                                           | Data field/row.                          |
| trial (Your trial, Try it now, Discard trial)                                          | пробный режим (Ваш пробный доступ; Попробовать сейчас; Отменить пробный доступ)                        |                                          |
| Typing amounts                                                                         | Ввод чисел                                                                                             |                                          |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Обжиг (По конусам Orton; По температуре, как в программе контроллера)                                  |                                          |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Плотность глазури (Удельный вес; Градусы Боме; Вес пинты)                                              |                                          |
| Light or dark, Colors                                                                  | Светлая или тёмная тема; Цвета                                                                         |                                          |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Единицы массы замеса (Граммы; Фунты и унции); Граммы в печатных списках                                |                                          |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Свинец (Выкл.; Вкл.; Включить свинец; Оставить выключенным)                                            |                                          |
| English terms (Show the English after key terms)                                       | Английские термины (Показывать английский термин после ключевых понятий)                               |                                          |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Примечание о переводе (Об этом переводе; Предложить исправление; Читать на английском)                 |                                          |
| Trash                                                                                  | Корзина                                                                                                |                                          |
| Remove (Yes, remove), Delete my account                                                | Удалить (Да, удалить); Удалить мой аккаунт                                                             |                                          |
| Blends for test tiles (Line, Biaxial, Triaxial)                                        | Смеси для пробников (линейный ряд, двухосный ряд, триаксиальный ряд)                                   |                                          |
| Solve for a target (Solve, Open as a new recipe)                                       | Подобрать под цель (Рассчитать; Открыть как новый рецепт)                                              |                                          |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                   | Диаграмма Сталла (нерасплавленная, матовая, полуматовая, блестящая, недожжённая, с цеком)              | R. T. Stull → Р. Т. Сталл.               |
| Limits (Limit set), Cone fit                                                           | Пределы (Набор пределов); Соответствие конусу                                                          |                                          |
| Form layout (Standard, Workbench, Guided steps)                                        | Макет формы (Стандартный; Рабочий стол; Пошагово)                                                      |                                          |
| Paste in recipes, Famous glazes                                                        | Вставить рецепты; Известные глазури                                                                    |                                          |
| Dry SG                                                                                 | удельный вес сухого порошка (dry SG)                                                                   |                                          |

### 2.9 Signing in

| English           | Russian                    | Notes                            |
| ----------------- | -------------------------- | -------------------------------- |
| two-step sign-in  | двухэтапная аутентификация | Google / MS Russian UI.          |
| authenticator app | приложение-аутентификатор  | Google («Google Authenticator»). |
| setup key         | ключ настройки             | Standard UI term.                |
| QR code           | QR-код                     | Standard Russian software term.  |
| passkey           | ключ доступа (passkey)     | Google / Apple Russian.          |
| recovery code     | резервный код              | Google («резервные коды»).       |
| security key      | ключ безопасности          | Google («ключ безопасности»).    |
| sign in           | войти                      | MS («Войти»).                    |
| sign out          | выйти                      | MS («Выйти»).                    |
| account           | аккаунт (учётная запись)   | Standard Russian UI («аккаунт»). |
| password          | пароль                     | MS / Google.                     |
| trusted device    | доверенное устройство      | Google / Apple Russian.          |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **дюйм** and **фут**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398 (84/500/ЕЭС, (ЕС) 2017/2398 in running text), CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside формула Зегера; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                              | Русский                                                     | Note                                                                                                              |
| ------------------------------------ | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| shrinkage (drying, firing, total)    | усадка (воздушная, огневая, полная)                         | As the clay pages. The summary line "shrinkage 12%" → «усадка 12 %».                                              |
| water absorption (absorption)        | водопоглощение                                              | As the clay pages. The summary line "absorption 1%" → «водопоглощение 1 %».                                       |
| fired at cone                        | конус обжига                                                | Data-sheet heading.                                                                                               |
| water of plasticity                  | формовочная влажность                                       | Data-sheet heading, as `materialSheet.waterOfPlasticity`.                                                         |
| finer than 1 µm, 2 µm                | мельче 1 µm, 2 µm                                           | Data-sheet headings: the share of particles finer than that size.                                                 |
| particle size                        | размер частиц                                               | Data-sheet heading, as the records write it.                                                                      |
| dry strength                         | прочность в сухом состоянии                                 | Data-sheet heading, as the records (2026-12).                                                                     |
| density of the solids                | плотность сухих частиц                                      | Data-sheet heading, in g/cm³: плотность, not удельный вес (SG); «сухих частиц» as `vitrification.solidsSg`.       |
| terra cotta, red earthenware         | терракота; красная керамика                                 | Body class "Terra cotta or red earthenware", short for its chip; «Терракота» as the clay guide.                   |
| white earthenware                    | белый фаянс                                                 | Body class, as the clay guide's table.                                                                            |
| flameware                            | жаростойкая масса                                           | Body class, as the records («жаростойких масс»). **Native check**.                                                |
| paper clay                           | бумажная глина                                              | Body class. Russian potters also write «пейперклей». **Native check**.                                            |
| sculpture                            | скульптура                                                  | Body class "Sculpture or raku" → «Скульптура или раку»; forming method «Скульптура».                              |
| throwing                             | выкручивание на круге                                       | Forming method, as the clay guide and the clay pages («выкручивать»).                                             |
| handbuilding                         | ручная лепка                                                | Forming method.                                                                                                   |
| slip casting, casting slip           | шликерное литьё; литейный шликер                            | «Литейный шликер» as the clay pages, the records and the chemistry warnings.                                      |
| pressing                             | прессование                                                 | Forming method. **Native check**.                                                                                 |
| jiggering, jollying                  | формовка шаблоном                                           | Forming method, both kinds; no gloss in its badge. «Формовка» as `fields.forming`. **Native check**.              |
| extruding                            | экструзия                                                   | Forming method, as the records.                                                                                   |
| terra sigillata                      | терра сигиллата                                             |                                                                                                                   |
| fire clay                            | огнеупорная глина                                           | Material class, as the records.                                                                                   |
| stoneware clay, earthenware clay     | глина для каменной массы; низкотемпературная глина          | Material classes, as the records; "Earthenware or red clay" → «Низкотемпературная или красная глина».             |
| plasticizer                          | пластификатор                                               | As the records and the chemistry warnings.                                                                        |
| grog, molochite                      | шамот; молохит                                              | Material class "Grog or molochite"; «шамот» as `fields.grog`.                                                     |
| kyanite, pyrophyllite                | кианит; пирофиллит                                          | As the records.                                                                                                   |
| pressure cooker, autoclave           | скороварка; автоклав                                        | Fit test; «автоклав» as the clay guide.                                                                           |
| IWCT, BWIW                           | 300 °F — ледяная вода (IWCT); кипяток — ледяная вода (BWIW) | Fit tests, written like the clay guide's «кипяток — ледяная вода»; the names IWCT, BWIW and GBBT kept.            |
| glaze-body bend test (GBBT)          | тест на изгиб «глазурь — масса» (GBBT)                      | «Тест» as the clay pages' «Тест…». **Native check**.                                                              |
| fit result: passed, crazed, shivered | успешный; с цеком; с отслаиванием                           | Options that agree with «результат»: «Успешный», «С цеком», «С отслаиванием»; «с цеком» as the Stull chart (2.8). |
