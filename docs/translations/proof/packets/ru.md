# Native-Reading Review Packet: Russian (`ru`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/ru.md`](../ru.md) (`93` `Native check` hits, `91` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ru-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:guides:silica.actionLevel#43` (`naturalness`) — EN: "Action level" — Back-translation: "Action level [lit. threshold action level]" — Note: Renders OSHA "Action level" as slightly redundant "Пороговый уровень действий"; shorter "Уровень действий" is more concise in tables and matches standard Russian occupational safety phrasing. — Suggested fix: `Уровень действий`
- **[MINOR]** `i18n-json:records:a-fine-plastic-kentucky-ball-clay-1l3mfwi#329` (`terminology`) — EN: "A fine, plastic Kentucky ball clay, the usual US ''ball clay'' in glaze and body recipes. In glazes it adds alumina and silica and helps keep the slurry suspended; it fires off-white to buff because of its iron and titanium." — Back-translation: "Fine-grained plastic ball clay [lit. "комовая глина" / lump clay] from Kentucky — the usual American "ball clay" in glaze and clay body recipes. In glazes it adds alumina and silica [кремнезём] and helps hold suspension; after firing it takes on an off-white to creamy-yellow shade due to iron and titanium content." — Note: Uses "комовая глина" for "ball clay" (marked Native check in ru.md §2.2); native Russian ceramicist review requested on whether "комовая глина" or "пластичная глина (ball clay)" is preferred. — Suggested fix: `Тонкодисперсная пластичная комовая глина (ball clay) из Кентукки — обычная американская «ball clay» в рецептах глазурей и керамических масс. В глазурях она добавляет глинозём и кремнезём и помогает удерживать суспензию; после обжига приобретает оттенок от беловатого до кремово-жёлтого из-за содержания железа и титана.`
- **[MINOR]** `guide:safe-mixing:safety-data-sheets#835` (`modal_strength`) — EN: "Every raw material and commercial glaze should have one; look on the product page or ask the supplier." — Back-translation: "Every raw material and ready-made glaze{{en: glaze}} must [должен] have one; look for it on the product page or request it from the supplier." — Note: Russian "должен быть" expresses standard expectation for inanimate subjects, though slightly firmer than English "should"; also omits "commercial" before "глазури". — Suggested fix: `У каждого сырьевого материала и готовой коммерческой глазури{{en: glaze}} он, как правило, должен быть; ищите его на странице товара или запрашивайте у поставщика.`
- **[MINOR]** `guide:firing:bisque#ext143` (`modal_strength`) — EN: "The bisque should stay porous, "generally more than 15%" (Digitalfire), so it soaks water out of the glaze." — Back-translation: "The body after bisque firing must [должен] stay porous, "typically over 15 %" (Digitalfire), to absorb water from the glaze{{en: glaze}}." — Note: Uses expectation modal "должен оставаться" for EN "should stay"; natural in Russian technical prose, flagged as minor modal nuance. — Suggested fix: `Черепок после утельного обжига желательно оставлять пористым, «как правило, более 15 %» (Digitalfire), чтобы он впитывал воду из глазури{{en: glaze}}.`
- **[MINOR]** `guide:firing:cones#ext141` (`terminology`) — EN: "we found no published figure for cone 16 or above. Past cone 14, set witness cones and go by them" — Back-translation: "for cone 16 and higher we found no published values. Above cone 14, place witness cones{{en: witness cone}} and rely on them" — Note: Uses "выше" for cones above 14 (unambiguous in the non-zero series, though ru.md §Cones recommends "более горячих" everywhere for cone direction consistency). — Suggested fix: `а для конуса 16 и более горячих опубликованных значений мы не нашли. Для конусов горячее конуса 14 ставьте контрольные конусы{{en: witness cone}}, ориентируйтесь на них`
- **[MINOR]** `famous-glaze:seger-porcelain:summary#fg118` (`terminology`) — EN: "The classical German hard-paste porcelain glaze formulated by chemist Hermann August Seger at the Royal Porcelain Manufactory in Berlin (0.3 K2O, 0.7 CaO : 0.5 Al2O3 : 4.0 SiO2). Balancing potash feldspar, chalk, kaolin, and quartz, it became the foundational reference glaze for the Seger Unity Molecular Formula and European cone 9–10 porcelain." — Back-translation: "Classic German hard-paste porcelain glaze formulated by chemist Hermann August Seger at the Royal Porcelain Manufactory in Berlin (0.3 K2O, 0.7 CaO : 0.5 Al2O3 : 4.0 SiO2). Balancing potash feldspar, whiting [мел], kaolin, and quartz, it became the baseline reference glaze for Seger's unity molecular formula and European cone 9–10 porcelain." — Note: Calques "Unity Molecular Formula" as "единой молекулярной формулы Зегера" instead of ru.md §2.1 "формулы Зегера (UMF)" / "унитарной молекулярной формулы". — Suggested fix: `Классическая немецкая глазурь для твёрдого фарфора, составленная химиком Германом Августом Зегером на Королевской фарфоровой мануфактуре в Берлине (0,3 K2O, 0,7 CaO : 0,5 Al2O3 : 4,0 SiO2). Сбалансировав калиевый полевой шпат, мел, каолин и кварц, она стала базовой эталонной глазурью для формулы Зегера (UMF) и европейского фарфора конусов 9–10.`
- **[MINOR]** `famous-glaze:ababi-basalt-glaze:safety#838` (`naturalness`) — EN: "Lead-free glaze formula; zinc-bearing crystalline/matte glazes can release zinc under strong food acids and should be leach-tested before use on food-contact surfaces. Raw basalt, feldspar, silica, and kaolin dusts contain respirable crystalline silica; wear a respirator when mixing dry ingredients." — Back-translation: "Lead-free glaze formulation; zinc-containing crystalline and matte glazes can release zinc on contact with strong food acids and should [следует] be tested for leaching before use on food-contact surfaces. Dust of raw basalt, feldspar, silica [кремнезёма], and kaolin contains respirable [респирабельный] crystalline silicon dioxide [диоксид кремния]; wear a respirator [респиратор] when mixing dry components." — Note: Mixes "кремнезёма" and "диоксид кремния" in the same sentence; both are valid per ru.md §2.2, flagged for native stylistic polish. — Suggested fix: `Бессвинцовая рецептура глазури; цинксодержащие кристаллические и матовые глазури могут выделять цинк при контакте с сильными пищевыми кислотами и их следует проверять на выщелачивание перед использованием на поверхностях, контактирующих с пищей. Пыль сырого базальта, полевого шпата, кремнезёма и каолина содержит респирабельный кристаллический кремнезём (диоксид кремния); при смешивании сухих компонентов надевайте респиратор.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L335** (`2.7 Health and safety`): **exposure limit, action level** → `предельно допустимая концентрация (ПДК); пороговый уровень действий` _(СГС / ГН («ПДК»). Native check.)_
- **L338** (`2.7 Health and safety`): **half mask, powered respirator (PAPR)** → `полумаска; респиратор с принудительной подачей воздуха (PAPR)` _(No source. Native check.)_
- **L339** (`2.7 Health and safety`): **fit test** → `проверка плотности прилегания` _(No source. Native check.)_
- **L344** (`2.7 Health and safety`): **spray booth (water-backed booth), overspray** → `покрасочная камера (камера с водяной завесой); туман от распыления` _(No source. Native check.)_
- **L347** (`2.7 Health and safety`): **metal fume fever, manganism** → `литейная лихорадка; манганизм` _(Standard occupational medicine. Native check.)_
- **L357** (`2.7 Health and safety`): **blood lead test, blood lead reference value** → `анализ крови на свинец; референтное значение уровня свинца в крови` _(No source. Native check.)_
- **L361** (`2.7 Health and safety`): **liner glaze** → `внутренняя защитная глазурь` _(show English. No source. Native check.)_
- **L363** (`2.7 Health and safety`): **infrared (IR), IR-rated welding glasses, shade 3** → `инфракрасное излучение (ИК); сварочные очки с защитой от ИК, степень затемнения 3` _(Standard safety term. Native check.)_

### Ceramics, Kiln & UI Terms (82 rows; showing top 40)

- **L125** (`2.1 Glaze and its chemistry`): **unity** → `унитарность` _(No source. Scaling fluxes to 1. Native check.)_
- **L126** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `предельная формула (целевая формула)` _(show English. No source. Not a legal limit. Native check.)_
- **L128** (`2.1 Glaze and its chemistry`): **flux balance** → `баланс флюсов` _(No source. Native check.)_
- **L130** (`2.1 Glaze and its chemistry`): **formula (raw formula, fired)** → `формула (сырая формула, обожжённая формула)` _(No source. Native check.)_
- **L134** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `эквивалентная масса; масса после обжига` _(No source. Native check.)_
- **L137** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `вязкий; текучий; жидкий (вязкость)` _(No source. Native check.)_
- **L141** (`2.1 Glaze and its chemistry`): **stable, durable** → `стойкий; долговечный` _(No source. Native check.)_
- **L143** (`2.1 Glaze and its chemistry`): **boron blue** → `«боровый синий»` _(No source. Keep quotes. Native check.)_
- **L145** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `тэммоку (тенмоку)` _(Japanese loanword. Native check.)_
- **L168** (`2.2 Materials and oxides`): **nepheline syenite** → `нефелиновый сиенит` _(show English. Standard mineralogy. Native check.)_
- **L169** (`2.2 Materials and oxides`): **Cornish stone (Cornwall stone, china stone)** → `корнуоллский камень` _(No source. Native check.)_
- **L172** (`2.2 Materials and oxides`): **ball clay** → `комовая глина (ball clay)` _(show English. No source. Native check.)_
- **L174** (`2.2 Materials and oxides`): **slip clay** → `шликерная глина (легкоплавкая природная глина)` _(No source. Native check.)_
- **L181** (`2.2 Materials and oxides`): **raw borates (borax, colemanite, ulexite)** → `сырые бораты (бура, колеманит, улексит)` _(Standard mineral names. Native check.)_
- **L183** (`2.2 Materials and oxides`): **colorant** → `краситель (красящий оксид)` _(show English. No source. Native check.)_
- **L189** (`2.2 Materials and oxides`): **suspender** → `суспендирующая добавка (стабилизатор суспензии)` _(No source. Native check.)_
- **L191** (`2.2 Materials and oxides`): **softening point, half-sphere point (fusion, flow)** → `температура размягчения; точка полусферы (плавление, растекание)` _(No source. Native check.)_
- **L200** (`2.3 Clay, ware and firing stages`): **functional ware** → `утилитарная посуда (бытовая керамика)` _(No source. Native check.)_
- **L201** (`2.3 Clay, ware and firing stages`): **hollowware, flatware** → `полая посуда; плоская посуда` _(No source. Native check.)_
- **L202** (`2.3 Clay, ware and firing stages`): **earthenware** → `фаянс / низкотемпературная керамика` _(show English. No source. Native check.)_
- **L203** (`2.3 Clay, ware and firing stages`): **stoneware** → `каменная масса (высокотемпературная керамика)` _(show English. No source. Native check.)_
- **L205** (`2.3 Clay, ware and firing stages`): **vitreous, vitrification** → `стекловидный; спекание (остекловывание)` _(No source. Native check.)_
- **L207** (`2.3 Clay, ware and firing stages`): **mature, maturity** → `спелость (готовность массы/глазури)` _(No source. Native check.)_
- **L209** (`2.3 Clay, ware and firing stages`): **greenware** → `сырец (необожжённые изделия)` _(show English. No source. Native check.)_
- **L210** (`2.3 Clay, ware and firing stages`): **leather-hard** → `кожетвёрдый (полусухой)` _(Standard Russian studio term. Native check.)_
- **L211** (`2.3 Clay, ware and firing stages`): **bone dry** → `полностью сухой (воздушно-сухой)` _(No source. Native check.)_
- **L214** (`2.3 Clay, ware and firing stages`): **once-firing (single firing)** → `однократный обжиг` _(show English. No source. Native check.)_
- **L217** (`2.3 Clay, ware and firing stages`): **underglaze** → `подглазурная краска` _(Standard pottery term. Native check.)_
- **L218** (`2.3 Clay, ware and firing stages`): **foot** → `донце (ножка изделия)` _(No source. Native check.)_
- **L219** (`2.3 Clay, ware and firing stages`): **low fire, mid fire, high fire** → `низкий обжиг; средний обжиг; высокий обжиг` _(No source. Native check.)_
- **L228** (`2.4 Kilns, cones and firing`): **kiln shelf (shelf)** → `полка для печи (лещадка)` _(No source. Native check.)_
- **L231** (`2.4 Kilns, cones and firing`): **cone number, cone chart** → `номер конуса; таблица конусов` _(No source. Native check.)_
- **L232** (`2.4 Kilns, cones and firing`): **self-supporting, large and small (junior) cones, bars** → `самонесущие конусы; большие и малые конусы; стержни` _(No source. Native check.)_
- **L233** (`2.4 Kilns, cones and firing`): **witness cone** → `контрольный конус (конус-свидетель)` _(show English. No source. Native check.)_
- **L234** (`2.4 Kilns, cones and firing`): **cone pack** → `набор из трёх конусов (пакет конусов)` _(show English. No source. Native check.)_
- **L235** (`2.4 Kilns, cones and firing`): **guide cone, firing cone, guard cone** → `предупреждающий конус; рабочий конус; предохранительный конус` _(No source. Native check.)_
- **L236** (`2.4 Kilns, cones and firing`): **heatwork** → `тепловая работа` _(show English. No source. Native check.)_
- **L238** (`2.4 Kilns, cones and firing`): **ramp** → `этап нагрева/охлаждения (рампа)` _(show English. No source. Native check.)_
- **L240** (`2.4 Kilns, cones and firing`): **schedule (firing schedule, program, preset, segment)** → `график обжига (программа, шаблон, сегмент)` _(No source. Native check.)_
- **L242** (`2.4 Kilns, cones and firing`): **cone offset (offset)** → `смещение конуса (коррекция температуры)` _(No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 947 frequent unknown tokens.
