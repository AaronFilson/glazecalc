# Native-Reading Review Packet: Albanian (`sq`)

- **Script / Direction:** `ltr` | **Notice:** Plain (`plainNotice: true`) | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/sq.md`](../sq.md) (`42` `Native check` hits, `51` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `9` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/sq-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 9 minor (9 total open)
- **[MINOR]** `i18n-json:recipe:limits.notes.glazecalc#237` (`terminology`) — EN: "The figures the app warns at when it swaps materials: boron, alumina, soda and potash, and magnesia at low fire." — Back-translation: "The figures at which the app warns when swapping materials: boron, aluminum oxide, sodium and potassium, and magnesium in low fire." — Note: Uses element names ("natrium e kalium, dhe magnez") as shorthand for "soda and potash, and magnesia" in a brief summary; clear in context alongside "oksid alumini". — Suggested fix: `Shifrat te të cilat paralajmëron aplikacioni kur shkëmben materiale: bor, oksid alumini, oksid natriumi e kaliumi, dhe oksid magnezi në pjekje të ulët.`
- **[MINOR]** `i18n-json:records:high-silica-devon-ball-clay-with-all38y#343` (`terminology`) — EN: "High-silica Devon ball clay with good plasticity, medium strength and low iron; fires ivory buff. A common ball clay in UK glazes and slips." — Back-translation: "High-silica Devon ball clay [lit. plastic clay], with good plasticity, medium strength, and low iron; fires ivory to buff. A common ball clay in United Kingdom glazes and slips." — Note: Uses spelling variant "engobat" instead of sq.md preferred "angobat" (sq.md lines 222–223); meaning is identical. — Suggested fix: `Argjilë plastike e Devonit me silicë të lartë, me plasticitet të mirë, forcë mesatare dhe hekur të ulët; piqet fildish në bezhë. Një argjilë plastike e zakonshme në glazurat dhe angobat e Mbretërisë së Bashkuar.`
- **[MINOR]** `i18n-json:records:the-plain-kaolin-that-bodmer-ton-hgczzf#377` (`terminology`) — EN: "The plain ''Kaolin'' that Bodmer Ton, a large Swiss pottery supplier, sells alongside its English china clay. It is coarser and less plastic than Cornish china clay (only 19% finer than 2 microns) and has more silica and potash (2.9% K2O), so it adds a little flux. Used to bring alumina and silica into glazes and for white engobes." — Back-translation: "The plain “Kaolin” that Bodmer Ton, a major Swiss pottery supplier, sells alongside its English kaolin. It is coarser and less plastic than Cornwall kaolin (only 19% finer than 2 microns) and has more silica and potassium (2.9% K2O), so it adds a little flux. Used to bring aluminum oxide and silica into glazes and for white slips." — Note: Uses spelling variant "engoba" instead of sq.md preferred "angoba" (sq.md line 223); meaning is identical. — Suggested fix: `“Kaolin” i thjeshtë që Bodmer Ton, një furnizues i madh zviceran i qeramikës, shet krahas kaolinës së tij angleze. Është më e trashë dhe më pak plastike se kaolina e Kornuollit (vetëm 19% më e imët se 2 mikronë) dhe ka më shumë silicë dhe kalium (2,9% K2O), kështu që shton pak shkrirës. Përdoret për të sjellë oksid alumini dhe silicë në glazura dhe për angoba të bardha.`
- **[MINOR]** `i18n-json:records:the-spanish-national-kaolin-that-spanish-ah6hj0#382` (`terminology`) — EN: "The Spanish ''national'' kaolin that Spanish pottery shops (Prodesco, Marphil in Madrid) sell for glazes, engobes and high-fire bodies, as against imported English kaolin. Slightly more silica and less potash than Cornish or Breton kaolin." — Back-translation: "The Spanish “national” kaolin that Spanish pottery shops (Prodesco, Marphil in Madrid) sell for glazes, slips, and high-fire bodies, as opposed to imported English kaolin. Slightly more silica and less potassium than Cornwall or Brittany kaolin." — Note: Uses spelling variant "engoba" instead of sq.md preferred "angoba" (sq.md line 223); meaning is identical. — Suggested fix: `Kaolina “kombëtare” spanjolle që dyqanet spanjolle të qeramikës (Prodesco, Marphil në Madrid) shesin për glazura, angoba dhe masa të pjekjes së lartë, në dallim nga kaolina e importuar angleze. Pak më shumë silicë dhe më pak kalium se kaolina e Kornuollit ose e Bretanjës.`
- **[MINOR]** `i18n-json:records:a-light-firing-kaolinitic-westerwald-clay-145wnzk#384` (`terminology`) — EN: "A light-firing, kaolinitic Westerwald clay (46% kaolinite, 18% mica, 25% quartz) from one of the main German clay miners, sold as milled clay powder. Its analysis and fineness are close to an English ball clay such as TWVA (about 28% alumina, 11.6% LOI), so it can stand in for one in glazes and engobes." — Back-translation: "A light-firing kaolinitic Westerwald clay (46% kaolinite, 18% mica, 25% quartz) from one of the main German clay miners, sold as ground clay powder. Its analysis and fineness are close to an English ball clay like TWVA (about 28% aluminum oxide, 11.6% LOI), so it can replace it in glazes and slips." — Note: Uses spelling variant "engoba" instead of sq.md preferred "angoba" (sq.md line 223); meaning is identical. — Suggested fix: `Një argjilë kaolinitike e Westerwald me pjekje të çelët (46% kaolinit, 18% mikë, 25% kuarc) nga një prej nxjerrësve kryesorë gjermanë të argjilës, e shitur si pluhur argjile i bluar. Analiza dhe imtësia e saj janë afër një argjile plastike angleze si TWVA (rreth 28% oksid alumini, 11,6% LOI), kështu që mund ta zëvendësojë atë në glazura dhe angoba.`
- **[MINOR]** `guide:home-safety:storing-materials#819` (`omission`) — EN: "Keep studio tools (scoops, spoons, whisks, sieves, scales) in the studio." — Back-translation: "Keep studio tools (spoons, whisks, sieves, scales) in the studio." — Note: Merges "scoops, spoons" into a single word "lugët" ("spoons/scoops"); safety meaning of keeping all studio tools out of the kitchen is preserved. — Suggested fix: `Mbajini veglat e studios (lugët matëse, lugët, rrahëset, sitat, peshoret) në studio.`
- **[MINOR]** `guide:home-safety:pets#822` (`terminology`) — EN: "Birds and small mammals (rabbits, guinea pigs, hamsters) share the household air." — Back-translation: "Birds and small mammals (rabbits, guinea pigs, rodents) share the house air." — Note: Broadens "hamsters" to "brejtës" ("rodents") in the example list; safety guidance for small pet mammals is preserved. — Suggested fix: `Zogjtë dhe gjitarët e vegjël (lepuj, derra gini, hamsterë) ndajnë ajrin e shtëpisë.`
- **[MINOR]** `guide:home-safety:handmade-ware#824` (`naturalness`) — EN: "A Ceramics Monthly experiment found crazed tiles could be cleaned, best in a dishwasher, though they came out less clean than uncrazed tiles after soap and water." — Back-translation: "A Ceramics Monthly experiment found that crazed tiles could be cleaned, better in a dishwasher, though they came out less clean than uncrazed tiles after soap and water." — Note: Renders superlative "best in a dishwasher" as comparative "më mirë në pjatalarëse" ("better in a dishwasher"); safety conclusion ("do not use crazed pieces for food") is unaffected. — Suggested fix: `Një eksperiment i Ceramics Monthly gjeti se pllakëzat me krisje mund të pastroheshin, më së miri në pjatalarëse, megjithëse dilnin më pak të pastra se pllakëzat pa krisje pas sapunit dhe ujit.`
- **[MINOR]** `guide:safe-mixing:safety-data-sheets#835` (`modal_strength`) — EN: "Every raw material and commercial glaze should have one; look on the product page or ask the supplier." — Back-translation: "Every raw material and commercial glaze should [lit. 'duhet të', must/should] have one; look on the product page or ask the supplier." — Note: Uses standard Albanian "duhet të ketë" (which covers both "should" and "must" per sq.md line 37); conditional "do të duhej të kishte" would signal "should" more distinctly. — Suggested fix: `Çdo lëndë e parë dhe glazurë komerciale do të duhej të kishte një të tillë; shikoni në faqen e produktit ose pyetni furnizuesin.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Ceramics, Kiln & UI Terms (38 rows; showing top 40)

- **L125** (`2.1 Glaze and its chemistry`): **glass former** → `formues qelqi (pl. formues qelqi)` _(show English. No source / Native check. UI: Formues qelqi - RO₂.)_
- **L126** (`2.1 Glaze and its chemistry`): **flux** → `shkrirës (pl. shkrirës)` _(show English. No source / Native check. UI: Shkrirësit.)_
- **L127** (`2.1 Glaze and its chemistry`): **stabilizer** → `stabilizues (pl. stabilizues)` _(show English. Native check. UI: Stabilizuesit - R₂O₃.)_
- **L131** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `formula e Segerit (formula unitare molekulare, UMF)` _(show English. Native check. Short UI: Formula unitare.)_
- **L133** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `formulë kufitare (formulë e synuar)` _(show English. No source / Native check. Distinct from legal limit (kufi ligjor).)_
- **L135** (`2.1 Glaze and its chemistry`): **flux balance** → `bilanci i shkrirësve` _(No source / Native check.)_
- **L138** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `humbja në pjekje / kalcinim (LOI)` _(show English. Native check. UI short: LOI.)_
- **L142** (`2.1 Glaze and its chemistry`): **melt (noun)** → `shkrirje (glazura e shkrirë)` _(Native check. Verb: shkrihet.)_
- **L175** (`2.2 Materials and oxides`): **nepheline syenite** → `sienit nefeline` _(show English. Native check.)_
- **L179** (`2.2 Materials and oxides`): **ball clay** → `argjilë plastike (ball clay)` _(show English. No source / Native check.)_
- **L181** (`2.2 Materials and oxides`): **slip clay** → `argjilë vetëglazuruese (slip clay)` _(No source / Native check.)_
- **L185** (`2.2 Materials and oxides`): **flint** → `strall (flint)` _(show English. Native check.)_
- **L187** (`2.2 Materials and oxides`): **frit** → `fritë (qelq i bluar industrial)` _(show English. Native check.)_
- **L191** (`2.2 Materials and oxides`): **stain** → `pigment qeramik i gatshëm` _(show English. No source / Native check.)_
- **L194** (`2.2 Materials and oxides`): **opacifier** → `opakuarës` _(No source / Native check.)_
- **L196** (`2.2 Materials and oxides`): **suspender** → `pezullues (mbajtës në pezulli)` _(No source / Native check.)_
- **L198** (`2.2 Materials and oxides`): **softening point, half-sphere point (fusion, flow)** → `pika e zbutjes; pika e gjysmësferës (shkrirja, rrjedhja)` _(No source / Native check.)_
- **L205** (`2.3 Clay, ware and firing stages`): **clay body (body)** → `masë argjilore (trup argjilor)` _(show English. Native check.)_
- **L209** (`2.3 Clay, ware and firing stages`): **earthenware** → `qeramikë me pjekje të ulët (earthenware)` _(show English. No source / Native check.)_
- **L210** (`2.3 Clay, ware and firing stages`): **stoneware** → `qeramikë e pjekur fort / gres (stoneware)` _(show English. No source / Native check.)_
- **L216** (`2.3 Clay, ware and firing stages`): **greenware** → `qeramikë e papjekur (greenware)` _(show English. No source / Native check.)_
- **L217** (`2.3 Clay, ware and firing stages`): **leather-hard** → `fortësi lëkure (gjysmë e tharë)` _(No source / Native check.)_
- **L219** (`2.3 Clay, ware and firing stages`): **bisque (UK: biscuit)** → `pjekje e parë / biskotë (bisque)` _(show English. No source / Native check.)_
- **L221** (`2.3 Clay, ware and firing stages`): **once-firing (single firing)** → `pjekje e njëfishtë` _(show English. No source / Native check.)_
- **L224** (`2.3 Clay, ware and firing stages`): **underglaze** → `bojë nën glazurë` _(No source / Native check.)_
- **L237** (`2.4 Kilns, cones and firing`): **cone (pyrometric cone)** → `kon pirometrik (kon)` _(show English. No source / Native check.)_
- **L240** (`2.4 Kilns, cones and firing`): **witness cone** → `kon dëshmitar` _(show English. No source / Native check.)_
- **L243** (`2.4 Kilns, cones and firing`): **heatwork** → `puna termike (kohë dhe temperaturë)` _(show English. No source / Native check.)_
- **L250** (`2.4 Kilns, cones and firing`): **kiln sitter (Kiln-Sitter, sitter)** → `ndërprerës mekanik me kon (Kiln-Sitter)` _(show English. No source / Native check.)_
- **L260** (`2.4 Kilns, cones and firing`): **quartz inversion** → `inversi i kuarcit` _(show English. Native check.)_
- **L267** (`2.4 Kilns, cones and firing`): **kiln wash** → `shtresë mbrojtëse për raftet` _(No source / Native check.)_
- **L276** (`2.5 Defects and glaze fit`): **glaze fit (fit)** → `përshtatshmëria e glazurës me argjilën` _(show English. No source / Native check.)_
- **L278** (`2.5 Defects and glaze fit`): **crazing (craze)** → `rrjetë krisjesh të holla (crazing)` _(show English. No source / Native check.)_
- **L282** (`2.5 Defects and glaze fit`): **pinholing (pinholes)** → `vrima gjilpëre` _(No source / Native check.)_
- **L285** (`2.5 Defects and glaze fit`): **devitrification** → `çqelqëzim (devitrifikim)` _(show English. Native check.)_
- **L287** (`2.5 Defects and glaze fit`): **leaching (leach, leachable)** → `çlirim / shpëlarje e metaleve` _(show English. Native check.)_
- **L305** (`2.6 Making and applying glaze`): **slurry** → `pezulli e lëngshme glazurore (slurry)` _(show English. No source / Native check.)_
- **L322** (`2.6 Making and applying glaze`): **test tile** → `pllakëz prove` _(show English. No source / Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** missing-cache (run `npm run proof:dicts -- --language sq` to populate).
