# Native-Reading Review Packet: Portuguese (Portugal) (`pt-PT`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/pt-PT.md`](../pt-PT.md) (`0` `Native check` hits, `0` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `4` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/pt-PT-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 4 minor (4 total open)
- **[MINOR]** `i18n-json:guides:food.category.thCooking#128` (`grammar`) — EN: "Cooking ware, made to stand the heat of cooking" — Back-translation: "Kitchen ware [louça de cozinha; note spelling louça vs loiça elsewhere], made to withstand the heat of cooking food" — Note: Both 'louça' and 'loiça' are valid in pt-PT, though neighboring guides/pt-PT.json entries consistently use 'loiça'. — Suggested fix: `Loiça de cozinha, feita para suportar o calor da cozedura de alimentos`
- **[MINOR]** `i18n-json:records:historical-potters-made-their-own-by-1uwnwyu#436` (`register`) — EN: "Historical: potters made their own by burning rice straw, and it is not sold as a standard material." — Back-translation: "Historical: ceramicists made it themselves by burning rice straw, and it is not sold as a standard raw material." — Note: Adverbial gerund 'queimando' is grammatical in pt-PT, though 'ao queimar' is slightly more idiomatic in European Portuguese. — Suggested fix: `Histórica: os ceramistas faziam-na eles próprios ao queimar palha de arroz, e não se vende como matéria-prima padrão.`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`grammar`) — EN: "Infrared light, which you cannot see, "starts at 752°F (400°C)", and the Ceramic Arts Network says looking into a kiln above this should always be done with eye protection." — Back-translation: "Infrared light, which cannot be seen, «starts at 752°F (400°C)», and Ceramic Arts Network says that above that, looking inside a kiln should [deve] always be done with eye protection." — Note: Mirrors the English source's missing space before °F and °C ('752°F (400°C)') instead of pt-PT.md §1 spacing ('752 °F (400 °C)'). — Suggested fix: `A luz infravermelha, que não se vê, «começa aos 752 °F (400 °C)», e a Ceramic Arts Network diz que, acima disso, olhar para dentro de um forno deve ser sempre feito com proteção ocular.`
- **[MINOR]** `guide:safe-mixing:sources#837` (`terminology`) — EN: "- [PubChem: Cobalt carbonate, GHS classification, including its EU harmonised one](https://pubchem.ncbi.nlm.nih.gov/compound/10565#section=GHS-Classification)" — Back-translation: "- [PubChem: cobalt carbonate, GHS [SGH] classification, including its EU harmonized classification](https://pubchem.ncbi.nlm.nih.gov/compound/10565#section=GHS-Classification)" — Note: Uses 'SGH' in one reference link label whereas pt-PT.md §2.7 and the rest of the guide use 'GHS'. — Suggested fix: `- [PubChem: carbonato de cobalto, classificação GHS, incluindo a sua classificação harmonizada da UE](https://pubchem.ncbi.nlm.nih.gov/compound/10565#section=GHS-Classification)`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 616 frequent unknown tokens.
