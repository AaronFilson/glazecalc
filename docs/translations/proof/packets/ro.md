# Native-Reading Review Packet: Romanian (`ro`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/ro.md`](../ro.md) (`0` `Native check` hits, `25` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `6` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ro-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 6 minor (6 total open)
- **[MINOR]** `i18n-json:records:quartz-rich-sedimentary-kaolinitic-white-clay-wanlhz#447` (`terminology`) — EN: "Quartz-rich sedimentary kaolinitic white clay from Bijoypur in Netrokona District, Bangladesh. XRF oxide values are reported on an LOI-free calcined basis (Mousharraf et al., 2011)." — Back-translation: "Quartz-rich sedimentary white kaolinitic clay from Bijoypur, Netrokona district, Bangladesh. XRF oxide values are reported on an ignited [calcined] basis without LOI [LOI kept in EN] (Mousharraf et al., 2011)." — Note: Keeps English 'LOI' untranslated where ro.md §2.3 uses 'pierdere la calcinare (PC)'. — Suggested fix: `Argilă albă caolinitică sedimentară bogată în cuarț, din Bijoypur, districtul Netrokona, Bangladesh. Valorile oxizilor XRF sunt raportate pe bază calcinată, fără pierderea la calcinare (PC) (Mousharraf et al., 2011).`
- **[MINOR]** `i18n-json:records:warning-pq-corp-sds-01-2013-1oa3ykg#497` (`terminology`) — EN: "Warning (PQ Corp SDS 01/2013): H315 causes skin irritation; H319 causes serious eye irritation." — Back-translation: "Warning (PQ Corp SDS [SDS kept in EN] 01/2013): H315 causes skin irritation; H319 causes serious eye irritation." — Note: Leaves 'SDS' untranslated instead of 'FDS' used throughout records/ro.json and ro.md §2.7. — Suggested fix: `Atenție (FDS PQ Corp 01/2013): H315 provoacă iritarea pielii; H319 provoacă o iritare gravă a ochilor.`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`grammar`) — EN: "Infrared light, which you cannot see, "starts at 752°F (400°C)", and the Ceramic Arts Network says looking into a kiln above this should always be done with eye protection." — Back-translation: "Infrared light, which cannot be seen, 'starts at 752°F (400°C)', and Ceramic Arts Network says [dumneavoastră/2pl] looking into a kiln above this temperature should always be done with eye protection." — Note: Copies English source's missing space before °F and °C ('752°F (400°C)') relative to ro.md §1 spacing rule. — Suggested fix: `Lumina infraroșie, pe care nu o puteți vedea, „începe la 752 °F (400 °C)”, iar Ceramic Arts Network spune că a privi într-un cuptor peste această temperatură trebuie făcut întotdeauna cu protecție pentru ochi.`
- **[MINOR]** `famous-glaze:abuja-stoneware-celadon:safety#839` (`terminology`) — EN: "Lead-free glaze. Feldspar, silica, and raw clay contain respirable crystalline silica; mix wet and wear a fitted particulate respirator when weighing dry powders." — Back-translation: "[dumneavoastră/2pl] Lead-free glaze. Feldspar, silica and raw clay contain respirable crystalline silica; wet-mix and wear a well-fitted particulate respiratory mask [mască respiratorie pentru particule] when weighing dry powders." — Note: Uses shorter 'mască respiratorie' where ro.md §2.7 prefers 'mască de protecție respiratorie' or 'semimască filtrantă' (same minor phrasing in albany-slip, pinatubo-volcanic-ash, sawankhalok-celadon). — Suggested fix: `Glazură fără plumb. Feldspatul, silicea și argila brută conțin silice cristalină respirabilă; amestecați umed și purtați o mască de protecție respiratorie pentru particule bine ajustată când cântăriți pulberile uscate.`
- **[MINOR]** `famous-glaze:bangladesh-porcelain-clear:safety#841` (`terminology`) — EN: "Export porcelain clear glazes represented by Digitalfire G2926B are completely lead-free and cadmium-free for food-contact tableware. Raw nepheline syenite, kaolin, wollastonite, and 325-mesh silica contain respirable crystalline silica dust; mix slurries wet and wear a particulate respirator when weighing dry materials." — Back-translation: "[dumneavoastră/2pl] Clear glazes for export porcelain represented by Digitalfire G2926B are completely free of lead and cadmium for tableware intended for food contact. Raw nepheline syenite [sienitul nefelinic], kaolin, wollastonite and 325 mesh silica contain respirable crystalline silica dust; prepare slurries wet and wear a particulate respiratory protection mask when weighing dry materials." — Note: Uses 'Sienitul nefelinic' where ro.md §2.2 standardizes 'nefelin-sienit'. — Suggested fix: `Glazurile transparente pentru porțelan de export reprezentate de Digitalfire G2926B sunt complet lipsite de plumb și cadmiu pentru vesela destinată contactului cu alimentele. Nefelin-sienitul brut, caolinul, wollastonitul și silicea de 325 mesh conțin praf respirabil de silice cristalină; preparați suspensiile pe cale umedă și purtați mască de protecție respiratorie împotriva particulelor la cântărirea materialelor uscate.`
- **[MINOR]** `mail:mail:DELETED.text#880` (`grammar`) — EN: "Copies in the site backups are deleted as the backups expire, within {days} days." — Back-translation: "Copies in the site backups are deleted as these expire, within at most {days}." — Note: Awkward lexical repetition 'Copiile din copiile de siguranță'; 'Datele din copiile de siguranță' reads more naturally (note: {days} is intentionally unitless per server/lib/account_mail.ts COUNTED.ro). — Suggested fix: `Datele din copiile de siguranță ale site-ului sunt șterse pe măsură ce acestea expiră, în cel mult {days}.`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 0 probable typos, 466 frequent unknown tokens.
