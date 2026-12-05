# Native-Reading Review Packet: Danish (`da`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/da.md`](../da.md) (`0` `Native check` hits, `9` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/da-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:records:quartz-rich-sedimentary-kaolinitic-white-clay-wanlhz#447` (`terminology`) — EN: "Quartz-rich sedimentary kaolinitic white clay from Bijoypur in Netrokona District, Bangladesh. XRF oxide values are reported on a calcined basis without LOI (Mousharraf et al., 2011)." — Back-translation: "Quartz-rich sedimentary kaolinitic white clay from Bijoypur in Netrokona District, Bangladesh. XRF oxide values are reported on a calcined basis without LOI (Mousharraf et al., 2011)." — Note: Uses untranslated 'LOI' in #447 and #449 whereas da.md §2.1 prefers writing 'glødetab' in full; completely clear to ceramicists. — Suggested fix: `Replace 'LOI' with 'glødetab (LOI)' or 'glødetab' per da.md §2.1.`
- **[MINOR]** `i18n-json:records:quartz-albite-spodumene-pegmatite-mineral-processing-nefw9u#450` (`terminology`) — EN: "Quartz-albite-spodumene pegmatite mineral processing byproduct from Minas Gerais, Brazil, documented by Coelho et al. (2016) as a lithium-bearing feldspathic flux in Brazilian ceramic tile frits and matte glazes." — Back-translation: "Byproduct from mineral processing of quartz-albite-spodumene pegmatite from Minas Gerais, Brazil, documented by Coelho et al. (2016) as a lithium-containing feldspathic flux in Brazilian frits for ceramic tiles and matte glazes." — Note: Uses valid Danish 'litium-' spelling while the rest of the corpus uses 'lithium-'; minor spelling consistency note. — Suggested fix: `Use 'lithiumholdigt' to match the 'lithium' spelling used across da.md §2.2 and neighboring entries.`
- **[MINOR]** `i18n-json:recipe:limits.topNote#262` (`terminology`) — EN: "The published glaze limits we found stop at cone 10, and Glazecalc reads them no further than cone 11, so a firing from cone 12 up is not checked against limits. Your test tiles decide." — Back-translation: "The published glaze limits we have found stop at cone 10, and Glazecalc does not read them further than cone 11, so a firing from cone 12 and up is not checked against limits. The test tiles decide it." — Note: Uses 'Prøvefliserne' here while guides use 'prøvebrikker'; both are clear Danish terms for test tiles. — Suggested fix: `Prefer 'Prøvebrikkerne' to match da.md §2.6 and home-safety/da.md ('prøvebrikker').`
- **[MINOR]** `i18n-json:recipe:limits.notes.hesselberth-roy#236` (`terminology`) — EN: "John Hesselberth and Ron Roy's recommended limits for stable glazes on functional stoneware and porcelain, at cone 6 and cone 10." — Back-translation: "John Hesselberth's and Ron Roy's recommended limits for stable glazes on functional stoneware and porcelain, at cone 6 and cone 10." — Note: Uses 'funktionelt stentøj og porcelæn' instead of 'brugskeramik'; meaning is unambiguous. — Suggested fix: `Prefer 'brugskeramik i stentøj og porcelæn' per da.md §2.3 ('functional ware -> brugskeramik').`
- **[MINOR]** `i18n-json:regions:dust-masks-in-japan-pass-a-1yvkm6r#503` (`terminology`) — EN: "Dust masks in Japan pass a national test (国家検定). DS masks are disposable and RS masks take replaceable filters; class 2 filters at least 95.0% of the test particles, class 3 at least 99.9%." — Back-translation: "Dust masks [Støvmasker] in Japan pass a national test (国家検定). DS masks are disposable masks, and RS masks have replaceable filters; class 2 filters at least 95.0 % of the test particles, class 3 at least 99.9 %." — Note: Mirrors EN 'Dust masks' literally as 'Støvmasker', though the national certification standards and filtration percentages make clear these are certified respirators. — Suggested fix: `Prefer 'Partikelfiltrerende åndedrætsværn' where referring to certified occupational masks in #503, #507, #509, #513, #520.`
- **[MINOR]** `mail:mail:SECOND_STEP_UNFINISHED.text#909` (`naturalness`) — EN: "Resetting your password by email shuts that person out: any sign-in they started ends, the password they know stops working, and codes work again." — Back-translation: "Resetting the password via email locks the person out: any sign-in they have started ends, that person no longer has the password, and codes work again." — Note: Slightly looser phrasing ('vedkommende har ikke længere adgangskoden' vs 'the password they know stops working'), while the security outcome is clearly communicated. — Suggested fix: `... den adgangskode, vedkommende kender, holder op med at virke, og koder virker igen.`
- **[MINOR]** `guide:home-safety:if-something-is-swallowed#817` (`register`) — EN: "If a child or pet may have swallowed, breathed in or spilled a glaze material, call the poison line for your region now, even if they seem fine." — Back-translation: "If a child or a pet may have swallowed, inhaled, or spilled a glaze raw material, then call the poison line for your [din, du] region immediately, even if the child or animal seems unaffected." — Note: Guides mostly use impersonal Danish per da.md §1, with occasional natural 'du/din' in urgent emergency/personal lines (also #820, #829); reads smoothly and warmly. — Suggested fix: `Keep as-is or consider 'regionen' if minimizing direct 'du/din'; direct 'du' is completely natural in urgent emergency instructions.`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 1551 frequent unknown tokens.
