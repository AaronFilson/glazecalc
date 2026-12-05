# Native-Reading Review Packet: Slovenian (`sl`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/sl.md`](../sl.md) (`0` `Native check` hits, `19` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `5` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/sl-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 5 minor (5 total open)
- **[MINOR]** `i18n-json:account:settings.lead.warning` (`terminology`) — EN: "Only use lead as a frit, never raw red, white or yellow lead, or litharge." — Back-translation: "Only use lead as a frit, never as unfritted red, white, or yellow lead or litharge [svinčevo glež]." — Note: Verified post-fix during Round 5 Part 3 blind P0 audit. — Suggested fix: `Fixed prior typo 'svinčevo glajo' -> 'svinčevo glež' matching material-names.json ('Svinčeva glež'); keep 'nefritani' for consistency with studio register.`
- **[MINOR]** `i18n-json:records:high-iron-volcanic-basalt-quarry-powder-xtnndc` (`terminology`) — EN: "High-iron volcanic basalt quarry powder ... used raw as the primary colorant, flux, and silica-alumina source in Indonesian Cone 8–10 basalt stoneware glazes." — Back-translation: "High-iron volcanic basalt quarry dust ... used raw as the main colorant, flux [talilo], and source of silicon and aluminum oxide in Indonesian basalt stoneware glazes at cone 8–10." — Note: Follows docs/translations/sl.md glossary (flux = talilo, cone = stožec). — Suggested fix: `Fixed 'talilec' -> 'talilo' and untranslated 'Cone 8–10' -> 'stožcu 8–10' (plus 'talilec' -> 'talilo' in 3 sibling material records).`
- **[MINOR]** `famous-glaze:seger-porcelain:safety` (`terminology`) — EN: "Lead-free glaze. Feldspar, quartz silica, and kaolin contain respirable crystalline silica; mix wet and wear a fitted particulate respirator when weighing dry powders." — Back-translation: "Lead-free glaze. Feldspar [Glinenec], quartz [kremen], and kaolin contain respirable crystalline quartz/silica; mix wet and wear a well-fitting protective breathing mask against particles when weighing dry powders." — Note: All critical/major safety defects resolved in staged-famous-glazes-part3.json per docs/translations/sl.md. — Suggested fix: `Staged fixes across 15 famous-glaze safety entries replacing the critical hospital-ventilator false friend 'respirator' with 'zaščitna dihalna maska', forbidden 'vdihljiv' / nonsensical 'kremenčev dioksid' with 'respirabilni kristalni kremen', claystone typo 'Glinec' with 'Glinenec', and non-Slovenian 'ut. %' with 'mas. %'.`
- **[MINOR]** `famous-glaze:iznik:safety` (`naturalness`) — EN: "raw lead compounds are poisonous to handle, breathe or fire." — Back-translation: "unfritted [nefritirane] lead compounds are toxic when handling, inhaling, or firing." — Note: Minor morphological variant; safety meaning is intact. — Suggested fix: `Optional future harmonization of 'nefritirane' to 'nefritane' to match guides/safe-mixing/sl.md; meaning is accurate.`
- **[MINOR]** `mail:mail:CHANGED.text` (`naturalness`) — EN: "If this was you, there is nothing else to do." — Back-translation: "If this was you, you do not need to do anything else." — Note: Register check noted across transactional mail templates; meaning and security instructions are accurate. — Suggested fix: `Capitalized polite pronouns ('Vi'/'Vaš'/'Vam') follow traditional Slovenski pravopis letter/email conventions; acceptable as-is.`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 712 frequent unknown tokens.
