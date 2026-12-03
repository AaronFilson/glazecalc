# Native-Reading Review Packet: Sindhi (`sd`)

- **Script / Direction:** `rtl` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/sd.md`](../sd.md) (`296` `Native check` hits, `237` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `10` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/sd-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 10 minor (10 total open)
- **[MINOR]** `i18n-json:recipe:checks.aluminaLow#178` (`contamination`) — EN: "There is very little alumina here ({alumina})." — Back-translation: "Here too there is very little alumina ({alumina})." — Note: Extraneous Urdu-orthography 'بہ' (with U+06C1 ہ instead of Sindhi 'به' and no 'also' in English). — Suggested fix: `هتي ايلومينا تمام گهٽ آهي ({alumina})۔`
- **[MINOR]** `i18n-json:recipe:checks.lowExpansionFrit#220` (`terminology`) — EN: "Low-expansion frits are craze cures, used at about 5-10%. As the main frit the glaze may not melt fully at cone 06-02 and can look dull; where it does melt, it may shiver, throwing sharp flakes off rims." — Back-translation: "...are crack cures..." — Note: Uses loanword 'ڪريڪ' instead of sd.md 2.5 glossary term 'باريڪ درار' (same in recipe#157). — Suggested fix: `گهٽ پکيڙ وارا فرٽ باريڪ درار جا علاج آهن، لڳ ڀڳ 5-10% تي استعمال ٿين ٿا۔ بنيادي فرٽ طور گلیز شنڪي 06-02 تي پوري طرح نه ڳري سگھي ٿو ۽ ڌنڌلو نظر اچي سگھي ٿو؛ جتي اهو ڳري، اهو اُکڙي سگھي ٿو، ڪنارن تان تکا ٽڪرا اڇلائي۔`
- **[MINOR]** `i18n-json:regions:the-law-gives-every-limit-in-sv74ap#535` (`contamination`) — EN: "The law gives every limit in milligrams per litre of the test solution, the shallow pieces'' too." — Back-translation: "The law gives every limit in milligrams per litre of the test solution, the shallow (Urdu: uthlan) pieces' too." — Note: Urduism 'اُٿلن' (from Urdu 'اُتھلا') instead of natural Sindhi 'گهٽ اونهن'. — Suggested fix: `قانون هر حد ٽيسٽ محلول جي في ليٽر ملي گرام ۾ ڏئي ٿو، گهٽ اونهن ٽڪرن جي به۔`
- **[MINOR]** `guide:home-safety:if-something-is-swallowed#817` (`contamination`) — EN: "## If something is swallowed {#if-something-is-swallowed}" — Back-translation: "## If (Urdu: agar) something is swallowed" — Note: Urdu 'اگر' in heading where the body uses Sindhi 'جيڪڏهن'. — Suggested fix: `## جيڪڏهن ڪا شيءِ نگلي وڃي {#if-something-is-swallowed}`
- **[MINOR]** `guide:home-safety:most-dangerous#818` (`grammar`) — EN: "and there is no antidote." — Back-translation: "and there is no antidote (misspelled taryaāq)." — Note: Typo 'تریااق' (doubled alif + Farsi 'ی') -> 'ترياق'. — Suggested fix: `۽ ان جو ڪو ترياق ناهي۔`
- **[MINOR]** `guide:safe-mixing:the-main-hazard#827` (`contamination`) — EN: "(µg, thousandths of a milligram)" — Back-translation: "(µg, thousandth [Urdu: hazaarwaan] part of a milligram)" — Note: Urdu ordinal 'هزارواں' instead of Sindhi 'هزارون'. — Suggested fix: `(µg، ملي گرام جو هزارون حصو)`
- **[MINOR]** `guide:safe-mixing:kiln#832` (`grammar`) — EN: ""a little carbon monoxide" ... **combustible** material" — Back-translation: ""[typo: thoriyo] carbon monoxide" ... **combustible** (untranslated) material" — Note: Typo 'ٿوريو' -> 'ٿورو' and untranslated '**combustible**'. — Suggested fix: `“ٿورو ڪاربن مونو آڪسائيڊ” ... **ٻرندڙ** (جيڪا باهه پڪڙي سگھي ٿي) شيءِ`
- **[MINOR]** `guide:safe-mixing:official-guidance#836` (`contamination`) — EN: "are under Exposure limits, above." — Back-translation: "are under Exposure limits, above." — Note: Section cross-reference 'Exposure limits' left untranslated while the heading above is 'نمائش جون حدون'. — Suggested fix: `مٿي «نمائش جون حدون» هيٺ آهن۔`
- **[MINOR]** `i18n-json:records:leadless-frit-glass-cas-65997-18-1jelw38#430` (`terminology`) — EN: "Leadless frit (glass, CAS 65997-18-4) with about 6% barium oxide and 22% boron oxide bound in the glass. No SDS was found for this product. Some EU suppliers label boron-rich frits as toxic to reproduction (H360FD), so check the SDS that comes with the bag. Avoid breathing the dust." — Back-translation: "...Some EU suppliers label boron-rich frits as toxic to fertility (H360FD)..." — Note: 'زرخيزي لاءِ زهريلو' narrows 'toxic to reproduction (H360FD)' (which covers both fertility and the unborn child) to fertility only; 'توليدي صحت لاءِ زهريلو' is accurate. — Suggested fix: `سيسي کان پاڪ فرٽ (شيشو، CAS 65997-18-4) جنهن ۾ لڳ ڀڳ 6% بيريم آڪسائيڊ ۽ 22% بورون آڪسائيڊ شيشي ۾ بند آهن۔ هن پراڊڪٽ لاءِ ڪو SDS نه مليو۔ ڪجهه يورپي سپلائر بورون-ڀرپور فرٽ کي توليدي صحت لاءِ زهريلو (H360FD) نشان لڳائين ٿا، تنهنڪري بيگ سان گڏ ايندڙ SDS چيڪ ڪريو۔ ڌوڙ ساھ ۾ نه کڻو۔`
- **[MINOR]** `i18n-json:records:wood-ash-is-caustic-and-so-1l63h70#438` (`grammar`) — EN: "Wood ash is caustic, and so is the water it is washed in: wear gloves and eye protection, and avoid breathing the dust." — Back-translation: "Wood ash is caustic, and so is the water it is washed in (Urdu orthography 'بہ')..." — Note: Urdu orthography 'بہ' (U+06C1) -> Sindhi 'به' (U+06BE/U+0647 per Sindhi convention). Also note minor untranslated English words/Urduisms in records/sd.json: #343 ('good لچڪ' -> 'سٺي لچڪ'), #391/#393/#394/#396/#404/#418/#420/#422-#425/#429 (untranslated 'Expansion'), #441 ('بھٽيءَ' -> 'ڀٽيءَ'), #443 ('ڪون 13 کان هيٺ' -> 'شنڪي 13 کان وڌيڪ ٿڌي پچاءُ تي'), #445/#446 (Urdu 'راکھ' -> 'رک'/'ايش'), #449/#474 (Latin 'Cone'/'cone' -> 'شنڪو'). — Suggested fix: `ڪاٺ جو ايش ڪاسٽڪ آهي، ۽ اهو پاڻي جنهن ۾ اهو ڌوتو وڃي ٿو به: دستانا ۽ اکين جي حفاظت پائو، ۽ ڌوڙ ساھ ۾ نه کڻو۔`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L197** (`2.1 Glaze and its chemistry`): **silica to alumina ratio** → `سليڪا ۽ ايلومينا جو تناسب` _(show English. No source. Native check.)_
- **L223** (`2.2 Materials and oxides`): **silica (SiO₂)** → `سليڪا` _(show English. No source. Native check.)_
- **L238** (`2.2 Materials and oxides`): **lead (PbO)** → `سيسو` _(No source. Show English. Native check.)_
- **L257** (`2.2 Materials and oxides`): **quartz (free quartz, free silica)** → `ڪوارٽز (آزاد ڪوارٽز؛ آزاد سليڪا)` _(Free silica (آزاد سليڪا) is uncombined SiO₂ (vs silica bound in silicates); kept in translations. No source. Native check.)_
- **L348** (`2.4 Kilns, cones and firing`): **Salt, Soda, Sawdust** → `لوڻ؛ سوڊا؛ ڪاٺ جو برادو` _(No source. Native check.)_
- **L416** (`2.7 Health and safety`): **dust** → `ڌوڙ` _(No Sindh source. Native check.)_
- **L417** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `سانس ۾ وڃڻ وارو ڪرسٽلائن سليڪا` _(show English. No source. Native check.)_
- **L418** (`2.7 Health and safety`): **crystalline silica, amorphous silica, cristobalite** → `ڪرسٽلائن سليڪا؛ اڻ ڪرسٽلائن سليڪا؛ ڪرسٽوبلائٽ` _(No source. Native check.)_
- **L419** (`2.7 Health and safety`): **tridymite** → `ٽرائڊائمائٽ` _(No source. Native check.)_
- **L420** (`2.7 Health and safety`): **silicosis, COPD** → `سليڪوسس؛ COPD` _(No source. Native check.)_
- **L421** (`2.7 Health and safety`): **exposure limit, action level** → `نمائش جي حد؛ ايڪشن ليول` _(Sindh OSH Act 2017: no silica limit found. No source. Native check.)_
- **L422** (`2.7 Health and safety`): **respirator** → `تنفس جو ماسڪ` _(Not وينٽيليٽر (ventilator). No source. Native check.)_
- **L424** (`2.7 Health and safety`): **half mask, powered respirator (PAPR)** → `اڌ ماسڪ؛ طاقت وارو تنفس ماسڪ` _(No source. Native check.)_
- **L425** (`2.7 Health and safety`): **fit test** → `فٽ ٽيسٽ` _(No source. Native check.)_
- **L426** (`2.7 Health and safety`): **HEPA vacuum (dust Class M)** → `HEPA ويڪيوم` _(No source. Native check.)_
- **L427** (`2.7 Health and safety`): **wet cleaning (wet mop, wet-wipe), dry sweeping** → `گيلي صفائي؛ سُڪي جهاڙو` _(No source. Native check.)_
- **L428** (`2.7 Health and safety`): **local exhaust ventilation (LEV)** → `مقامي هوا نڪاس (LEV)` _(show English. No source. Native check.)_
- **L429** (`2.7 Health and safety`): **make-up air** → `تازي هوا` _(No source. Native check.)_
- **L430** (`2.7 Health and safety`): **spray booth (water-backed booth), overspray** → `اسپري بوٿ؛ اوور اسپري` _(No source. Native check.)_
- **L431** (`2.7 Health and safety`): **fumes (kiln fumes)** → `دونھون؛ بخارات` _(No source. Native check.)_
- **L432** (`2.7 Health and safety`): **carbon monoxide (CO), CO alarm** → `ڪاربن مونو آڪسائيڊ؛ CO الارم` _(No source. Native check.)_
- **L433** (`2.7 Health and safety`): **metal fume fever, manganism** → `ڌاتو جي بخارات جو بخار؛ منگنيزم` _(No source. Native check.)_
- **L434** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `حفاظتي ڊيٽا شيٽ (SDS)` _(No source. Native check.)_
- **L435** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS؛ تصويري نشان؛ اشاري لفظ؛ خطري جو بيان` _(No source. Native check.)_
- **L436** (`2.7 Health and safety`): **danger** → `خطرو` _(No source. Native check.)_

### Ceramics, Kiln & UI Terms (235 rows; showing top 40)

- **L186** (`2.1 Glaze and its chemistry`): **glaze** → `گلیز` _(show English. No Sindhi source found; "show English" kept. Verb: گلیز ڪرڻ. Not روغن (paint). Native check.)_
- **L187** (`2.1 Glaze and its chemistry`): **glass former** → `شيشو ٺاهيندڙ آڪسائيڊ` _(show English. No source. Native check.)_
- **L188** (`2.1 Glaze and its chemistry`): **flux** → `فلڪس (flux)` _(show English. No source. Native check.)_
- **L189** (`2.1 Glaze and its chemistry`): **stabilizer** → `استحڪام ڏيندڙ` _(show English. No source. Native check.)_
- **L192** (`2.1 Glaze and its chemistry`): **alkali, alkaline** → `الڪلي؛ الڪلائن` _(No source. Native check.)_
- **L193** (`2.1 Glaze and its chemistry`): **alkaline earths** → `الڪلائن ارٿ` _(No source. Native check.)_
- **L194** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `يونٽي مالیڪيولر فارمولا (UMF)` _(show English. No source. Native check.)_
- **L195** (`2.1 Glaze and its chemistry`): **unity** → `يونٽي` _(No source. Native check.)_
- **L196** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `حد وارو فارمولا` _(show English. No source. A guide, not a rule. Native check.)_
- **L198** (`2.1 Glaze and its chemistry`): **flux balance** → `فلڪس جو توازن` _(No source. Native check.)_
- **L199** (`2.1 Glaze and its chemistry`): **oxide analysis (analysis, chemical analysis)** → `آڪسائيڊ جو تجزيو؛ ڪيميائي تجزيو` _(No source. Native check.)_
- **L200** (`2.1 Glaze and its chemistry`): **formula (raw formula, fired)** → `فارمولا؛ ڪچو فارمولا؛ پچايل فارمولا` _(No source. Native check.)_
- **L201** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `پچاءُ ۾ وزن جو نقصان` _(show English. No source. Show English. Native check.)_
- **L202** (`2.1 Glaze and its chemistry`): **mole** → `مول` _(No source. Native check.)_
- **L203** (`2.1 Glaze and its chemistry`): **molecular weight** → `مالیڪيولر وزن` _(No source. Native check.)_
- **L204** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `برابر وزن؛ پچايل وزن` _(No source. Native check.)_
- **L205** (`2.1 Glaze and its chemistry`): **melt (noun)** → `پگھل (melt)` _(No source. Native check.)_
- **L206** (`2.1 Glaze and its chemistry`): **thermal expansion (expansion)** → `حرارتي پھيلاءُ` _(show English. No source. Show English. Native check.)_
- **L207** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `سخت؛ وهندڙ؛ پتلو` _(No source. Native check.)_
- **L208** (`2.1 Glaze and its chemistry`): **raw, fired** → `ڪچو؛ پچايل` _(No source. Native check.)_
- **L209** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `چمڪندڙ؛ ساٽن؛ ماٽ` _(No source. Native check.)_
- **L210** (`2.1 Glaze and its chemistry`): **opaque, transparent, translucent, clear** → `اپيڪ؛ شفاف؛ اڌ شفاف؛ صاف` _(No source. Native check.)_
- **L211** (`2.1 Glaze and its chemistry`): **stable, durable** → `مستحڪم؛ پائيدار` _(No source. Native check.)_
- **L212** (`2.1 Glaze and its chemistry`): **crystals, crystalline** → `ڪرسٽل؛ ڪرسٽلائن` _(No source. Native check.)_
- **L213** (`2.1 Glaze and its chemistry`): **boron blue** → `بورون نيرو` _(No source. Native check.)_
- **L214** (`2.1 Glaze and its chemistry`): **celadon** → `سيلڊن (celadon)` _(No source. Native check.)_
- **L215** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `tenmoku` _(Kept as the English name. Native check.)_
- **L216** (`2.1 Glaze and its chemistry`): **Stull chart** → `Stull چارٹ` _(No source. Native check.)_
- **L217** (`2.1 Glaze and its chemistry`): **plum** → `ڄامني` _(No source. Native check.)_
- **L224** (`2.2 Materials and oxides`): **alumina (Al₂O₃)** → `ايلومينا` _(No source. Native check.)_
- **L225** (`2.2 Materials and oxides`): **boron (B₂O₃)** → `بورون` _(No source. Native check.)_
- **L226** (`2.2 Materials and oxides`): **potash (K₂O)** → `پوٽاش` _(show English. No source. Show English. Native check.)_
- **L227** (`2.2 Materials and oxides`): **potassium** → `پوٽاشيم` _(No source. Native check.)_
- **L228** (`2.2 Materials and oxides`): **soda (Na₂O)** → `سوڊا` _(show English. No source. Show English. Native check.)_
- **L229** (`2.2 Materials and oxides`): **sodium** → `سوڊيم` _(No source. Native check.)_
- **L230** (`2.2 Materials and oxides`): **lithium (Li₂O)** → `ليٿيم` _(No source. Native check.)_
- **L231** (`2.2 Materials and oxides`): **lithium carbonate** → `ليٿيم ڪاربونيٽ` _(No source. Native check.)_
- **L232** (`2.2 Materials and oxides`): **calcium, lime (CaO)** → `ڪيلشيم؛ چونو` _(No source. Native check.)_
- **L233** (`2.2 Materials and oxides`): **magnesium, magnesia (MgO)** → `ميگنيشيم؛ ميگنيشيا` _(No source. Native check.)_
- **L234** (`2.2 Materials and oxides`): **barium (BaO), barium carbonate** → `بيريم؛ بيريم ڪاربونيٽ` _(No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language sd` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (2):**
  - famous-glazes/bat-trang-men-ran sd firing.note: figures differ (0.2, 0.4 mm, 1200, 1300 °C vs 0.2, 0.4, 1200, 1300 °C)
  - famous-glazes/jaipur-blue-pottery sd recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
