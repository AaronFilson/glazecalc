# Native-Reading Review Packet: Croatian (`hr`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/hr.md`](../hr.md) (`0` `Native check` hits, `13` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `3` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/hr-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 3 minor (3 total open)
- **[MINOR]** `i18n-json:recipe:checks.aluminaHigh#182` (`naturalness`) — EN: "There is a lot of alumina for the silica (silica to alumina {ratio}:1)." — Back-translation: "There is a lot of alumina relative to silicon dioxide here (SiO₂ : Al₂O₃ = {ratio} : 1)." — Note: Leading "Ovdje" ("here") is slightly redundant in a recipe check note; safety and chemistry meaning are preserved. — Suggested fix: `Ima mnogo glinice u odnosu na silicijev dioksid (SiO₂ : Al₂O₃ = {ratio} : 1).`
- **[MINOR]** `i18n-json:records:high-silica-devon-ball-clay-with-all38y#343` (`terminology`) — EN: "High-silica Devon ball clay with good plasticity, medium strength and low iron; fires ivory buff. A common ball clay in UK glazes and slips." — Back-translation: "Devon ball clay with a lot of silicon dioxide, good plasticity, medium strength, and low iron; fires ivory-beige. A common ball clay in British glazes and engobes." — Note: Renders "slips" as "engobama" (decorative engobes) rather than general "glinenim kašama" per hr.md §2.3. — Suggested fix: `Ball clay iz Devona s mnogo silicijeva dioksida, dobre plastičnosti, srednje čvrstoće i s malo željeza; peče se u bež boju bjelokosti. Čest ball clay u britanskim glazurama i glinenim kašama.`
- **[MINOR]** `material-names:material-names:Silica.aliases#939` (`terminology`) — EN: "Silica" — Back-translation: "Silicon dioxide; Quartz flour; Flint (Kremen)" — Note: Includes "Kremen" as a search alias for Silica (valid Croatian synonym for quartz per HJP and Slovenian bags, though hr.md §2.2 cautions against using kremen for flint in prose); harmless as a silica search alias. — Suggested fix: `Silicijev dioksid; Kvarcno brašno`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 0 probable typos, 731 frequent unknown tokens.
