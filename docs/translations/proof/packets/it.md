# Native-Reading Review Packet: Italian (`it`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/it.md`](../it.md) (`0` `Native check` hits, `2` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/it-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:records:quartz-rich-sedimentary-kaolinitic-white-clay-wanlhz#447` (`terminology`) — EN: "Quartz-rich sedimentary kaolinitic white clay from Bijoypur in Netrokona District, Bangladesh. XRF oxide values are reported on an LOI-free calcined basis (Mousharraf et al., 2011)." — Back-translation: "Quartz-rich sedimentary kaolinitic white clay from Bijoypur in Netrokona district, Bangladesh. XRF oxide values are expressed on an LOI-free calcined basis [base calcinata priva di LOI] (Mousharraf et al., 2011)." — Note: Uses untranslated 'LOI' here while neighboring records write 'P.F.' or 'perdita al fuoco'; completely intelligible to ceramicists. — Suggested fix: `Replace 'LOI' with 'perdita al fuoco (P.F.)' or 'P.F.' per it.md §2.1.`
- **[MINOR]** `i18n-json:records:toxic-will-volatilize-at-1742-f-1ger4wq#306` (`grammar`) — EN: "Toxic. Will volatilize at 1742 F (950 C) in reduction." — Back-translation: "Toxic. Volatilizes at 1742 F (950 C) [no degree symbols] in reduction." — Note: Mirrors EN's missing degree symbols in #306, #333, #461, and #468; adding ° symbols would match it.md §1 formatting rules. — Suggested fix: `Tossico. Volatilizza a 1742 °F (950 °C) in riduzione.`
- **[MINOR]** `i18n-json:regions:this-limit-is-for-the-free-9amjv4#515` (`terminology`) — EN: "The free silica in all the dust breathed in is limited to 0.3 mg/m³." — Back-translation: "Free silica in all inspired/inhaled dust [polvere inspirata] is limited to 0.3 [0,3] mg/m³." — Note: Uses 'inspirata' instead of 'inalata'/'respirata'; meaning is accurate and clearly distinguished from the respirable fraction in the preceding sentence. — Suggested fix: `Prefer 'polvere inalata' or 'polvere respirata' to match it.md §2.7.`
- **[MINOR]** `i18n-json:safety:the-national-emergency-service-the-call-som5kv#700` (`terminology`) — EN: "It reaches the police, the fire service and an ambulance, as the government''s entry in an ITU list describes it." — Back-translation: "Reaches police, fire brigade, and an ambulance, as described by the government's entry in an ITU [UIT] list." — Note: Uses Italian acronym 'UIT' here while #710 and #711 use 'ITU'; both refer unambiguously to the International Telecommunication Union. — Suggested fix: `Standardize on 'ITU' (used in #710 and #711) or 'UIT' across all three entries.`
- **[MINOR]** `mail:mail:SECOND_STEP_UNFINISHED.text#909` (`naturalness`) — EN: "Resetting your password by email shuts that person out: any sign-in they started ends, the password they know stops working, and codes work again." — Back-translation: "Resetting the password via email puts an end to all this: that person's incomplete sign-ins end, that person no longer has the password, and codes start working again." — Note: Slightly looser phrasing ('quella persona non ha più la password' vs 'the password they know stops working'), while the security remediation remains clear. — Suggested fix: `... la password che conosce smette di funzionare e i codici tornano a funzionare.`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`naturalness`) — EN: "Follow your kiln's manual and local fire code; if you are unsure, allow 18 inches from any wall and 3 feet from anything that can burn." — Back-translation: "[infinitive] Follow the kiln manual and local fire codes; if in doubt, leave 18 inches [18 pollici] from any wall and 3 feet [3 piedi] from anything that can burn." — Note: Metric equivalents appear in the immediately preceding sentence, mirroring EN structure; repeating them would aid quick scanning. — Suggested fix: `Optionally repeat '(46 cm)' and '(0,9 m)' in the summary sentence (also in safe-mixing #832) for Italian readers scanning only the takeaway.`
- **[MINOR]** `guide:home-safety:the-kiln#823-ir-spacing` (`grammar`) — EN: "Infrared light, which you cannot see, "starts at 752°F (400°C)"" — Back-translation: "Infrared light, which cannot be seen, "starts at 752°F (400°C)" [«inizia a 752°F (400°C)»]" — Note: Mirrors EN's missing space before ° inside the direct quote; it.md §1 specifies a space before °C and °F. — Suggested fix: `«inizia a 752 °F (400 °C)»`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 517 frequent unknown tokens.
