# Native-Reading Review Packet: Swedish (`sv`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/sv.md`](../sv.md) (`0` `Native check` hits, `13` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/sv-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:recipe:limits.sets.glazecalc#235` (`terminology`) — EN: "Glazecalc's own checks" — Back-translation: "Glazecalc's own checks" — Note: Uses genitive -s on Glazecalc ('Glazecalcs'), whereas sv.md §3 prefers leaving Glazecalc uninflected; same in limits.ownLimits (#266); clear and zero safety impact. — Suggested fix: `Egna kontroller i Glazecalc`
- **[MINOR]** `i18n-json:records:historical-biogenic-amorphous-silica-ash-produced-1nm3qs6#446` (`terminology`) — EN: "Historical: biogenic amorphous silica ash produced by burning Vietnamese rice husks, supplying the high-silica backbone of traditional Bát Tràng men tro and men rạn ash glazes." — Back-translation: "Historical: biogenic ash of amorphous silica produced by burning Vietnamese rice husks, which provides the silica-rich backbone [stommen] in traditional ash glazes from Bát Tràng of the types men tro and men rạn." — Note: Minor chemistry terminology polish in a historical material note; silica is correctly identified as 'amorf kiseldioxid' earlier in the same sentence. — Suggested fix: `Use 'kiseldioxidrika stommen' instead of 'kiselrika stommen' to distinguish SiO2 (kiseldioxid) from elemental silicon (kisel) per sv.md §1.`
- **[MINOR]** `i18n-json:records:high-iron-volcanic-basalt-quarry-powder-xtnndc#449` (`terminology`) — EN: "High-iron volcanic basalt quarry powder from Ababi, Karangasem Regency, Bali, Indonesia, used raw as the primary colorant, flux, and silica-alumina source in Indonesian Cone 8–10 basalt stoneware glazes. XRF oxide analysis and ignition loss are from Sundari et al. (2024), Table 3." — Back-translation: "Rock dust [Stenmjöl] of iron-rich volcanic basalt from Ababi, Karangasem, Bali, Indonesia, used raw as main colorant, flux and silica and alumina source in Indonesian basalt stoneware glazes at cone 8–10. The XRF oxide analysis and loss on ignition [glödgningsförlusten] come from Sundari et al. (2024), table 3." — Note: Uses valid synonyms ('färgämne', 'glödgningsförlusten') instead of the glossary's preferred 'färgmedel' and 'glödförlust'; completely intelligible. — Suggested fix: `Prefer 'färgmedel' and 'glödförlusten' for consistency with sv.md §2.1–2.2.`
- **[MINOR]** `i18n-json:records:warning-pq-corp-sds-01-2013-1oa3ykg#497` (`terminology`) — EN: "Warning (PQ Corp SDS 01/2013): H315 causes skin irritation; H319 causes serious eye irritation." — Back-translation: "Warning [Varning] (PQ Corp SDS 01/2013): H315 irritates the skin; H319 causes serious eye irritation." — Note: Leaves 'SDS' untranslated here while neighboring records spell out 'säkerhetsdatablad'; hazard codes and meaning are fully accurate. — Suggested fix: `Varning (PQ Corp säkerhetsdatablad 01/2013): H315 irriterar huden; H319 orsakar allvarlig ögonirritation.`
- **[MINOR]** `i18n-json:regions:dust-masks-for-work-in-korea-s8e7ic#507` (`terminology`) — EN: "Dust masks for work in Korea (방진마스크) carry the KOSHA safety certification mark (안전인증)." — Back-translation: "Dust masks [Dammasker] for work in Korea (방진마스크) carry the KOSHA safety certification mark (안전인증)." — Note: Uses 'Dammasker' in the Korea/Taiwan/China/India region notes (#507, #509, #513, #520) where EN says 'Dust masks', though the standard codes and filtering percentages clarify they are certified particulate respirators. — Suggested fix: `Prefer 'Andningsskydd mot damm' to match the Japan entry (#503) and sv.md §2.7.`
- **[MINOR]** `mail:mail:SECOND_STEP_UNFINISHED.text#909` (`naturalness`) — EN: "Resetting your password by email shuts that person out: any sign-in they started ends, the password they know stops working, and codes work again." — Back-translation: "Resetting the password via email ends this: their incomplete sign-ins cease, they no longer have the password and the codes work again." — Note: Slightly looser phrasing ('de har inte längre lösenordet' vs 'the password they know stops working'), while the security remediation remains completely clear. — Suggested fix: `Att återställa lösenordet via e-post stänger ute personen: alla påbörjade inloggningar avbryts, lösenordet de känner till slutar fungera och koderna fungerar igen.`
- **[MINOR]** `i18n-json:recipe:limits.notes.hesselberth-roy#236` (`terminology`) — EN: "John Hesselberth and Ron Roy's recommended limits for stable glazes on functional stoneware and porcelain, at cone 6 and cone 10." — Back-translation: "John Hesselberth's and Ron Roy's recommended limits for stable glazes on functional stoneware [stengods] and porcelain [porslin], at cone 6 and cone 10." — Note: Uses 'funktionellt' rather than 'bruksgods'; meaning is completely clear. — Suggested fix: `Use 'bruksgods i stengods och porslin' instead of 'funktionellt stengods och porslin' per sv.md §2.3.`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 1591 frequent unknown tokens.
