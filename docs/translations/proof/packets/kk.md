# Native-Reading Review Packet: Kazakh (`kk`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/kk.md`](../kk.md) (`120` `Native check` hits, `109` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/kk-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:account:secondStep.leadRecovery#2` (`grammar`) — EN: "Enter one of the recovery codes you saved when you turned on two-step sign-in. Each code works once." — Back-translation: "Enter one of the recovery codes you saved when you turned on two-step sign-in. Each code works only once (assimilation typo: бір рет ғана)." — Note: Voiceless consonant assimilation: after voiceless "т" in "бір рет", particle must be "қана", not "ғана" (same in mail CONFIRM_CHANGE/RESET/VERIFY). — Suggested fix: `Екі сатылы кіруді қосқан кезде сақтаған қалпына келтіру кодтарының бірін енгізіңіз. Әр код бір рет қана жұмыс істейді.`
- **[MINOR]** `i18n-json:recipe:checks.zincLowFire#200` (`terminology`) — EN: "Below about cone 03, zinc ({zinc}) does little melting. It may crawl or pinhole and give a matte or crystal surface; calcined zinc crawls less." — Back-translation: "Below about cone 03, zinc ({zinc}) does little melting..." — Note: Uses vertical direction "төменде" ("below") with leading-zero cone 03; kk.md prescribes temperature direction ("салқынырақ") for cones. — Suggested fix: `Шамамен 03 конусынан салқынырақ күйдіруде мырыш ({zinc}) аз балқиды. Ол жиырылуы немесе тесікшеленуі және күңгірт немесе кристалды бет беруі мүмкін; кальцийленген мырыш азырақ жиырылады.`
- **[MINOR]** `i18n-json:safety:national-poison-control-centre-military-medical-1m9imvm#806` (`terminology`) — EN: "National Poison Control Centre, Military Medical Academy (VMA)" — Back-translation: "National Poison Control Centre, Military Medical Academy (VMA) (translated into Kazakh instead of kept verbatim)." — Note: kk.md Section 3 keeps official foreign poison centre proper names verbatim for lookup consistency. — Suggested fix: `National Poison Control Centre, Military Medical Academy (VMA)`
- **[MINOR]** `i18n-json:records:danger-contains-2-8-crystalline-silica-1ujj7v4#442` (`terminology`) — EN: "Danger: contains 2–8% crystalline silica (quartz); avoid breathing dust." — Back-translation: "Danger: contains 2–8% crystalline silica (quartz); do not swallow/inhale dust (шаңды жұтпаңыз)." — Note: "шаңды жұтпаңыз" uses "жұту" (primary sense "swallow"); other SDS entries consistently use unambiguous "шаңымен тыныс алмаңыз" ("avoid breathing dust"). — Suggested fix: `Қауіпті: құрамында 2–8% кристалды кремнезём (кварц) бар; шаңымен тыныс алмаңыз.`
- **[MINOR]** `i18n-json:records:danger-contains-20-30-crystalline-silica-yp6bt1#444` (`terminology`) — EN: "Danger: contains 20–30% crystalline silica (quartz); avoid breathing dust." — Back-translation: "Danger: contains 20–30% crystalline silica (quartz); do not swallow/inhale dust (шаңды жұтпаңыз)." — Note: Prefer unambiguous "шаңымен тыныс алмаңыз" over "шаңды жұтпаңыз" to match the rest of records/kk.json. — Suggested fix: `Қауіпті: құрамында 20–30% кристалды кремнезём (кварц) бар; шаңымен тыныс алмаңыз.`
- **[MINOR]** `guide:safe-mixing:kiln#832` (`terminology`) — EN: "## Venting the kiln {#kiln} ### What a firing gives off Every firing releases fumes, even with plain clay. Water and carbon dioxide come off, with "a little carbon monoxide" from burning organic matter, and Dave Finkel" — Back-translation: "...and a fire extinguisher at a distance of 25 ft (7.6 m) (slightly loses upper bound "within")." — Note: Slightly weakens "within 25 ft" to "at 25 ft" and uses non-glossary variants for make-up air and carbon monoxide. — Suggested fix: `Replace "25 фут (7,6 m) қашықтықта" with "25 футтан (7,6 m) аспайтын қашықтықта" and use glossary "иіс газы (CO)" / "келетін таза ауа".`
- **[MINOR]** `guide:safe-mixing:safety-data-sheets#835` (`terminology`) — EN: "## Reading a safety data sheet {#safety-data-sheets} A **safety data sheet** (SDS; older ones say MSDS) is the supplier's document on a product's contents, hazards and handling. Every raw material and commercial glaze s" — Back-translation: "...signal word ("сигнал сөзі")..." — Note: Glossary consistency: kk.md specifies "дабыл сөзі" for GHS signal word. — Suggested fix: `Use glossary term "дабыл сөзі" instead of "сигнал сөзі" per kk.md.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L112** (`2.1 Глазурь және оның химиясы`): **silica to alumina ratio** → `кремнезём мен глинозём қатынасы` _(show English. No source. Native check.)_
- **L317** (`2.7 Денсаулық және қауіпсіздік`): **respirable crystalline silica (RCS)** → `респирабельді кристалды кремнезём (RCS)` _(show English. No source. Native check.)_
- **L318** (`2.7 Денсаулық және қауіпсіздік`): **crystalline silica, amorphous silica, cristobalite** → `кристалды кремнезём; аморфты кремнезём; кристобалит` _(Native check.)_
- **L323** (`2.7 Денсаулық және қауіпсіздік`): **half mask, powered respirator (PAPR)** → `жартылай маска; ауаны мәжбүрлеп беретін респиратор (PAPR)` _(No source. Native check.)_
- **L333** (`2.7 Денсаулық және қауіпсіздік`): **safety data sheet (SDS; older: MSDS)** → `қауіпсіздік паспорты (SDS)` _(МЕМСТ 30333 («Қауіпсіздік паспорты»). Native check.)_
- **L334** (`2.7 Денсаулық және қауіпсіздік`): **GHS, pictogram, signal word, hazard statement** → `СГС (GHS); қауіптілік пиктограммасы; дабыл сөзі; қауіптілік сипаттамасы` _(No source. Native check.)_
- **L342** (`2.7 Денсаулық және қауіпсіздік`): **blood lead test, blood lead reference value** → `қандағы қорғасын мөлшеріне талдау; қандағы қорғасынның бағдарлық деңгейі` _(No source. Native check.)_

### Ceramics, Kiln & UI Terms (112 rows; showing top 40)

- **L103** (`2.1 Глазурь және оның химиясы`): **glass former** → `шыны түзуші` _(show English. No source. Native check.)_
- **L105** (`2.1 Глазурь және оның химиясы`): **stabilizer** → `тұрақтандырғыш (стабилизатор)` _(show English. No source. Native check.)_
- **L109** (`2.1 Глазурь және оның химиясы`): **unity molecular formula (UMF)** → `Зегер формуласы (UMF) / унитарлық молекулалық формула (UMF)` _(show English. No source. Native check.)_
- **L110** (`2.1 Глазурь және оның химиясы`): **unity** → `унитарлық (бірлікке келтірілген)` _(No source. Native check.)_
- **L111** (`2.1 Глазурь және оның химиясы`): **limit formula (target formula)** → `шекті формула (мақсатты формула)` _(show English. No source. Заңдық шек емес. Native check.)_
- **L113** (`2.1 Глазурь және оның химиясы`): **flux balance** → `флюстер теңгерімі` _(No source. Native check.)_
- **L115** (`2.1 Глазурь және оның химиясы`): **formula (raw formula, fired)** → `формула (шикі формула, күйдірілген формула)` _(No source. Native check.)_
- **L116** (`2.1 Глазурь және оның химиясы`): **loss on ignition (LOI)** → `қыздыру кезіндегі шығын (LOI)` _(show English. No source. Native check.)_
- **L119** (`2.1 Глазурь және оның химиясы`): **equivalent weight, fired weight** → `эквиваленттік салмақ; күйдіруден кейінгі салмақ` _(No source. Native check.)_
- **L122** (`2.1 Глазурь және оның химиясы`): **stiff, fluid, runny (viscosity)** → `тұтқыр; аққыш; сұйық (тұтқырлық)` _(No source. Native check.)_
- **L124** (`2.1 Глазурь және оның химиясы`): **gloss, satin, matte** → `жылтыр; сатинді (жартылай күңгірт); күңгірт (матовый)` _(No source. Native check.)_
- **L125** (`2.1 Глазурь және оның химиясы`): **opaque, transparent, translucent, clear** → `мөлдір емес (күңгірт/тұйық); мөлдір; жартылай мөлдір; түссіз` _(No source. Native check.)_
- **L126** (`2.1 Глазурь және оның химиясы`): **stable, durable** → `тұрақты; берік (төзімді)` _(No source. Native check.)_
- **L128** (`2.1 Глазурь және оның химиясы`): **boron blue** → `«бор көк»` _(No source. Тырнақшаны сақтаңыз. Native check.)_
- **L130** (`2.1 Глазурь және оның химиясы`): **tenmoku (temmoku)** → `тэммоку (тенмоку)` _(Жапон кірме сөзі. Native check.)_
- **L153** (`2.2 Материалдар мен оксидтер`): **nepheline syenite** → `нефелинді сиенит` _(show English. Native check.)_
- **L154** (`2.2 Материалдар мен оксидтер`): **Cornish stone (Cornwall stone, china stone)** → `корнуолл тасы (фарфор тасы)` _(No source. Native check.)_
- **L157** (`2.2 Материалдар мен оксидтер`): **ball clay** → `иілімді (шар тәрізді) саз (ball clay)` _(show English. No source. Native check.)_
- **L159** (`2.2 Материалдар мен оксидтер`): **slip clay** → `шликерлік саз (оңай балқитын табиғи саз)` _(No source. Native check.)_
- **L163** (`2.2 Материалдар мен оксидтер`): **flint** → `шақпақ тас (кремень)` _(show English. No source. Native check.)_
- **L166** (`2.2 Материалдар мен оксидтер`): **raw borates (borax, colemanite, ulexite)** → `шикі бораттар (бура, колеманит, улексит)` _(Стандартты минерал атаулары. Native check.)_
- **L168** (`2.2 Материалдар мен оксидтер`): **colorant** → `бояғыш (бояғыш оксид)` _(show English. No source. Native check.)_
- **L169** (`2.2 Материалдар мен оксидтер`): **stain** → `пигмент (дайын керамикалық пигмент)` _(show English. No source. Native check.)_
- **L172** (`2.2 Материалдар мен оксидтер`): **opacifier** → `мөлдірсіздендіргіш (глушитель)` _(No source. Native check.)_
- **L174** (`2.2 Материалдар мен оксидтер`): **suspender** → `суспензия тұрақтандырғышы` _(No source. Native check.)_
- **L176** (`2.2 Материалдар мен оксидтер`): **softening point, half-sphere point (fusion, flow)** → `жұмсару температурасы; жартылай сфера нүктесі (балқу, ағу)` _(No source. Native check.)_
- **L185** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **functional ware** → `тағамдық / тұрмыстық ыдыс` _(No source. Native check.)_
- **L186** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **hollowware, flatware** → `шұңғыл ыдыстар; жалпақ ыдыстар` _(No source. Native check.)_
- **L187** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **earthenware** → `фаянс / төмен температуралы қыш` _(show English. No source. Native check.)_
- **L188** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **stoneware** → `тас масса (жоғары температуралы керамика)` _(show English. No source. Native check.)_
- **L190** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **vitreous, vitrification** → `шыны тәрізді; пісірілу (шынылану)` _(No source. Native check.)_
- **L192** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **mature, maturity** → `пісіп-жетілу (масса/глазурьдің дайындық күйі)` _(No source. Native check.)_
- **L194** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **greenware** → `шикізат бұйым (күйдірілмеген бұйым)` _(show English. No source. Native check.)_
- **L195** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **leather-hard** → `терідей қатты (жартылай құрғақ)` _(No source. Native check.)_
- **L196** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **bone dry** → `толық құрғақ (сүйектей құрғақ)` _(No source. Native check.)_
- **L197** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **bisque (UK: biscuit)** → `бисквитті күйдіру (алғашқы күйдіру)` _(show English. No source. Native check.)_
- **L198** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **glaze firing (UK: glost firing)** → `глазурь күйдіруі (сырлы күйдіру)` _(show English. No source. Native check.)_
- **L199** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **once-firing (single firing)** → `бір реттік күйдіру` _(show English. No source. Native check.)_
- **L202** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **underglaze** → `глазурь асты бояуы` _(Native check.)_
- **L203** (`2.3 Саз, бұйымдар және күйдіру кезеңдері`): **foot** → `түп (бұйымның табаны)` _(No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language kk` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (3):**
  - famous-glazes/bat-trang-men-ran kk firing.note: figures differ (0.2, 0.4 mm, 1200, 1300 °C vs 0.2, 0.4, 1200, 1300 °C)
  - famous-glazes/jaipur-blue-pottery kk recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
  - famous-glazes/longquan-celadon kk recipe.note: figures differ (1511.07825, 20, 5, 80 vs 07825, 1511, 20, 5, 80)
