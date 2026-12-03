# Native-Reading Review Packet: Tajik (`tg`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/tg.md`](../tg.md) (`116` `Native check` hits, `119` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/tg-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:recipe:lead.antimony#161` (`grammar`) — EN: "Antimony gives Naples yellow only with lead: without it the yellow will not form. Use a commercial yellow stain rated for your cone." — Back-translation: "Antimony gives Naples yellow only with lead: without it the yellow [typo: рангги] will not form..." — Note: Double-g typo "рангги" instead of "ранги". — Suggested fix: `Сурма танҳо бо сурб зарди Неапол медиҳад: бе он ранги зарди он пайдо намешавад. Рангдодаи зарди тиҷоратиро истифода баред, ки барои конуси шумо мувофиқ бошад.`
- **[MINOR]** `i18n-json:recipe:checks.zincLowFire#200` (`terminology`) — EN: "Below about cone 03, zinc ({zinc}) does little melting. It may crawl or pinhole and give a matte or crystal surface; calcined zinc crawls less." — Back-translation: "Below about cone 03, zinc ({zinc}) does little melting..." — Note: Uses vertical "Дар поён аз" ("below") with leading-zero cone 03 instead of temperature direction "хунуктар аз" per tg.md. — Suggested fix: `Хунуктар аз тақрибан конуси 03, руҳ ({zinc}) кам мегудозад. Он метавонад ҷамъ шавад ё сӯрохчаҳо пайдо кунад ва сатҳи хира ё кристаллӣ диҳад; руҳи калсинатсияшуда камтар ҷамъ мешавад.`
- **[MINOR]** `i18n-json:regions:the-same-piece-is-tested-three-17q3ghz#534` (`grammar`) — EN: "The same piece is tested three times, each time for 24 hours in fresh 4% acetic acid, and the third result is held to the limit. Ware already on the market has until 30 June 2027 to comply." — Back-translation: "The same piece is tested three times, and the average of the three results is conformed to the limit." — Note: Awkward passive "ба меъёр мувофиқат карда мешавад" for "is held to the limit"; meaning preserved. — Suggested fix: `Ҳамон як маснуот се маротиба озмоиш карда мешавад ва миёнаи се натиҷа тибқи меъёр санҷида мешавад.`
- **[MINOR]** `i18n-json:records:warning-h373-may-cause-damage-to-1vkarkk#485` (`terminology`) — EN: "Warning: H373, may cause damage to the lungs through prolonged or repeated inhalation, because it contains respirable quartz (Promindsa Micronox R series SDS, rev. 2015-01, distributed by Laguna)." — Back-translation: "Warning: H373 may cause lung damage through prolonged or repeated inhalation (contains 1–10% respirable silica [drops "quartz"])." — Note: Generalizes "respirable quartz" to "кремнезёми нафасгиранда" ("respirable silica"), dropping explicit "кварс". — Suggested fix: `Огоҳӣ: H373 метавонад тавассути нафаскашии тӯлонӣ ё такрорӣ ба шуш зарар расонад (1–10 % кварси кристаллии нафасгиранда дорад).`
- **[MINOR]** `i18n-json:safety:ambulance-emergency-line-tdd7bo#811` (`naturalness`) — EN: "Ambulance emergency line." — Back-translation: "Emergency line of emergency aid." — Note: Minor tautology ("таъҷилии ёрии таъҷилӣ"); emergency meaning clear. — Suggested fix: `Хатти ёрии таъҷилии тиббӣ.`
- **[MINOR]** `guide:home-safety:lead-and-children#821` (`grammar`) — EN: "## Lead and children {#lead-and-children} Lead is the quiet risk. The CDC lists "Mixing or applying glaze or pigments containing lead" among the hobbies that can expose people to lead, and warns that "Most children and" — Back-translation: "A result below it does not mean [missing demonstrative pronoun онро] that..." — Note: Missing demonstrative pronoun "онро" in ezafe construction; negation and meaning remain clear. — Suggested fix: `Replace "маънои надорад, ки" with "маънои онро надорад, ки".`
- **[MINOR]** `guide:home-safety:pets#822` (`grammar`) — EN: "## Pets {#pets} > [!NOTE] > We found no veterinary study or guidance written for pets in potters' homes. The advice in this section is common sense, built on general facts about lead, barium and birds. It does not come" — Back-translation: "They is not from a veterinary source." — Note: Plural subject "Онҳо" with singular negative copula "нест" instead of "нестанд". — Suggested fix: `Replace "Онҳо аз манбаи байторӣ нест." with "Онҳо аз манбаи байторӣ нестанд.".`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L156** (`2.1 Сир ва кимиёи он`): **silica to alumina ratio** → `таносуби кремнезём ба глинозём` _(show English. No source. Native check.)_
- **L361** (`2.7 Саломатӣ ва бехатарӣ`): **respirable crystalline silica (RCS)** → `кремнезёми кристаллии нафасгиранда (RCS)` _(show English. No source. Native check.)_
- **L362** (`2.7 Саломатӣ ва бехатарӣ`): **crystalline silica, amorphous silica, cristobalite** → `кремнезёми кристаллӣ; кремнезёми аморфӣ; кристобалит` _(No source. Native check.)_
- **L367** (`2.7 Саломатӣ ва бехатарӣ`): **half mask, powered respirator (PAPR)** → `нимниқоб; респиратори дорои таъмини маҷбурии ҳаво (PAPR)` _(No source. Native check.)_
- **L377** (`2.7 Саломатӣ ва бехатарӣ`): **safety data sheet (SDS; older: MSDS)** → `варақаи маълумоти бехатарӣ (SDS)` _(No source. Native check.)_
- **L378** (`2.7 Саломатӣ ва бехатарӣ`): **GHS, pictogram, signal word, hazard statement** → `СГС (GHS); аломати хатар; калимаи огоҳкунанда; ибораи хатар` _(No source. Native check.)_
- **L386** (`2.7 Саломатӣ ва бехатарӣ`): **blood lead test, blood lead reference value** → `таҳлили хун барои сурб; нишондиҳандаи меъёрии сурб дар хун` _(No source. Native check.)_

### Ceramics, Kiln & UI Terms (106 rows; showing top 40)

- **L147** (`2.1 Сир ва кимиёи он`): **glass former** → `шишасоз` _(show English. Сутуни UI «Шишасозҳо - RO₂». No source. Native check.)_
- **L148** (`2.1 Сир ва кимиёи он`): **flux** → `флюс (гудозанда)` _(show English. Сутуни UI «Флюсҳо - RO». No source. Native check.)_
- **L149** (`2.1 Сир ва кимиёи он`): **stabilizer** → `муътадилсоз (стабилизатор)` _(show English. Сутуни UI «Муътадилсозҳо - R₂O₃». No source. Native check.)_
- **L153** (`2.1 Сир ва кимиёи он`): **unity molecular formula (UMF)** → `формулаи Зегер (UMF / формулаи ягонаи молекулавӣ)` _(show English. Аз русии «формула Зегера». Native check.)_
- **L154** (`2.1 Сир ва кимиёи он`): **unity** → `ягона (молекулӣ)` _(No source. Native check.)_
- **L155** (`2.1 Сир ва кимиёи он`): **limit formula (target formula)** → `формулаи ҳаддӣ (формулаи мақсаднок)` _(show English. На ҳадди қонунӣ. No source. Native check.)_
- **L157** (`2.1 Сир ва кимиёи он`): **flux balance** → `тавозуни флюсҳо` _(No source. Native check.)_
- **L159** (`2.1 Сир ва кимиёи он`): **formula (raw formula, fired)** → `формула (формулаи хом, формулаи пухта)` _(No source. Native check.)_
- **L160** (`2.1 Сир ва кимиёи он`): **loss on ignition (LOI)** → `талафот ҳангоми сӯзонидан (ППП / LOI)` _(show English. No source. Native check.)_
- **L163** (`2.1 Сир ва кимиёи он`): **equivalent weight, fired weight** → `вазни эквивалентӣ; вазни баъди пухт` _(No source. Native check.)_
- **L164** (`2.1 Сир ва кимиёи он`): **melt (noun)** → `гудохта (массаи гудохта)` _(No source. Native check.)_
- **L166** (`2.1 Сир ва кимиёи он`): **stiff, fluid, runny (viscosity)** → `ғализ; равон; суюқ (часпакӣ)` _(No source. Native check.)_
- **L168** (`2.1 Сир ва кимиёи он`): **gloss, satin, matte** → `дурахшон (ҷилодор); ниммат (сатин); хира (мат)` _(Native check.)_
- **L170** (`2.1 Сир ва кимиёи он`): **stable, durable** → `устувор; пойдор` _(No source. Native check.)_
- **L172** (`2.1 Сир ва кимиёи он`): **boron blue** → `«кабуди борӣ»` _(No source. Нохунакҳоро нигоҳ доред. Native check.)_
- **L174** (`2.1 Сир ва кимиёи он`): **tenmoku (temmoku)** → `тэммоку (тенмоку)` _(Калимаи иқтибосии ҷопонӣ. Native check.)_
- **L196** (`2.2 Мавод ва оксидҳо`): **potash feldspar, soda feldspar** → `шпати саҳроии калийдор; шпати саҳроии натрийдор` _(No source. Native check.)_
- **L197** (`2.2 Мавод ва оксидҳо`): **nepheline syenite** → `сиенити нефелинӣ` _(show English. No source. Native check.)_
- **L198** (`2.2 Мавод ва оксидҳо`): **Cornish stone (Cornwall stone, china stone)** → `санги корнуоллӣ` _(No source. Native check.)_
- **L200** (`2.2 Мавод ва оксидҳо`): **calcined** → `калсинатсияшуда (бирёншуда / тафдода)` _(No source. Native check.)_
- **L201** (`2.2 Мавод ва оксидҳо`): **ball clay** → `гили комовӣ (ball clay)` _(show English. No source. Native check.)_
- **L203** (`2.2 Мавод ва оксидҳо`): **slip clay** → `гили шликерӣ (гили табиии осонгудоз)` _(No source. Native check.)_
- **L207** (`2.2 Мавод ва оксидҳо`): **flint** → `чақмоқсанг (кремен)` _(show English. Native check.)_
- **L210** (`2.2 Мавод ва оксидҳо`): **raw borates (borax, colemanite, ulexite)** → `боратҳои хом (бура, колеманит, улексит)` _(No source. Native check.)_
- **L212** (`2.2 Мавод ва оксидҳо`): **colorant** → `рангдиҳанда (оксиди рангкунанда)` _(show English. Native check.)_
- **L213** (`2.2 Мавод ва оксидҳо`): **stain** → `пигменти сир (ранги тайёри сафолӣ)` _(show English. No source. Native check.)_
- **L216** (`2.2 Мавод ва оксидҳо`): **opacifier** → `тиракунанда (глушител)` _(No source. Native check.)_
- **L218** (`2.2 Мавод ва оксидҳо`): **suspender** → `иловаи муаллақнигоҳдоранда` _(No source. Native check.)_
- **L220** (`2.2 Мавод ва оксидҳо`): **softening point, half-sphere point (fusion, flow)** → `ҳарорати нармшавӣ; нуқтаи нимкура (гудохташавӣ, ҷоришавӣ)` _(No source. Native check.)_
- **L227** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **clay body (body)** → `массаи гилӣ (таркиби гил)` _(show English. Native check.)_
- **L229** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **functional ware** → `зарфҳои рӯзгор (зарфҳои хӯрокворӣ)` _(No source. Native check.)_
- **L230** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **hollowware, flatware** → `зарфҳои чуқур; зарфҳои ҳамвор` _(No source. Native check.)_
- **L231** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **earthenware** → `сафоли пастҳарорат (earthenware)` _(show English. No source. Native check.)_
- **L232** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **stoneware** → `сангвор (массаи баландҳарорат, stoneware)` _(show English. No source. Native check.)_
- **L234** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **vitreous, vitrification** → `шишамонанд; шишашавӣ (пухташавии пурра)` _(No source. Native check.)_
- **L236** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **mature, maturity** → `пухтагии комил (тайёрӣ)` _(No source. Native check.)_
- **L238** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **greenware** → `маснуоти хом (нопухта)` _(show English. No source. Native check.)_
- **L239** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **leather-hard** → `нимхушк (чарммонанд)` _(No source. Native check.)_
- **L241** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **bisque (UK: biscuit)** → `пухти якум (бисквит)` _(show English. Native check.)_
- **L243** (`2.3 Гил, маснуот ва марҳилаҳои пухт`): **once-firing (single firing)** → `пухти яккарата` _(show English. No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language tg` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (3):**
  - famous-glazes/bat-trang-men-ran tg firing.note: figures differ (0.2, 0.4 mm, 1200, 1300 °C vs 0.2, 0.4, 1200, 1300 °C)
  - famous-glazes/jaipur-blue-pottery tg recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
  - famous-glazes/longquan-celadon tg recipe.note: figures differ (1511.07825, 20, 5, 80 vs 07825, 1511, 20, 5, 80)
