# Native-Reading Review Packet: Azerbaijani (`az`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/az.md`](../az.md) (`0` `Native check` hits, `0` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `5` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

- records az warning-potterycrafts-sds-p3303-h302-harmful-1662i06: English has a safety prohibition, but no expected negation marker matched
- records az warning-ctm-sds-27-h400-h410-1ie0hx7: English has a safety prohibition, but no expected negation marker matched
- records az contains-crystalline-silica-quartz-do-not-1h7pt9w: English has a safety prohibition, but no expected negation marker matched
- records az contains-crystalline-silica-quartz-do-not-1td5id6: English has a safety prohibition, but no expected negation marker matched
- records az borate-do-not-ingest-high-dose-kpnwt9: English has a safety prohibition, but no expected negation marker matched
- records az borate-do-not-ingest-high-dose-havqf3: English has a safety prohibition, but no expected negation marker matched
- records az borate-do-not-ingest-high-dose-13mdgfk: English has a safety prohibition, but no expected negation marker matched
- records az borate-do-not-ingest-high-dose-1q1jdvy: English has a safety prohibition, but no expected negation marker matched

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/az-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 5 minor (5 total open)
- **[MINOR]** `i18n-json:regions:cooking-ware-means-ceramic-ware-meant-lvdius#533` (`safety_meaning`) — EN: "Cooking ware means ceramic ware meant to be heated, conventionally or in a microwave." — Back-translation: "Cooking ware means ceramic ware meant to be heated in an ordinary oven or in a microwave oven." — Note: Narrowing 'conventionally' to 'adi sobada' ('in a regular oven') omits stovetop/direct-flame heating from the regulatory definition of cooking ware. — Suggested fix: `Bişirmə qabları adi üsulla və ya mikrodalğalı sobada qızdırılmaq üçün nəzərdə tutulan keramika qabları deməkdir.`
- **[MINOR]** `i18n-json:safety:there-is-no-public-poisons-line-11d8qte#566` (`grammar`) — EN: "There is no public poisons line in the UK: NHS 111 (NHS 24 in Scotland) gives advice, and 999 is for an emergency." — Back-translation: "There is no public poisons hotline in the UK: NHS 111 (NHS 24 in Scotland) gives advice, and in emergencies it is for 999." — Note: Garbled syntax ('təcili hallarda isə 999 üçündür' = 'and in emergencies it is for 999') on an emergency-number instruction. — Suggested fix: `Böyük Britaniyada ictimai zəhərlənmə qaynar xətti yoxdur: NHS 111 (Şotlandiyada NHS 24) məsləhət verir, 999 isə təcili hallar üçündür.`
- **[MINOR]** `mail:mail:CONNECTION_MADE.opening#870` (`safety_meaning`) — EN: "An app was connected to the Glazecalc account {account} on {date} at {time} (UTC)." — Back-translation: "On {date} around {time} (UTC), an app was connected to the Glazecalc account {account}." — Note: 'radələrində' means 'around / approximately', turning an exact security-audit UTC timestamp ('at {time} (UTC)') into an approximation. — Suggested fix: `{date} tarixində saat {time} (UTC) vaxtında {account} Glazecalc hesabına bir tətbiq qoşuldu.`
- **[MINOR]** `guide:safe-mixing:kiln#832` (`safety_meaning`) — EN: "and a fire extinguisher within 25 ft (7.6 m)." — Back-translation: "and a fire extinguisher at a distance of 25 ft (7.6 m)." — Note: '25 fut (7,6 m) məsafədə' reads as 'at a distance of 25 ft' rather than the upper distance limit 'within 25 ft' (<= 25 ft). — Suggested fix: `və 25 fut (7,6 m) məsafə daxilində yanğınsöndürən tövsiyə edir.`
- **[MINOR]** `guide:safe-mixing:official-guidance#836` (`terminology`) — EN: "Directive (EU) 2017/2398 sets the binding silica limit" — Back-translation: "Directive (Aİ) 2017/2398 sets the binding silica limit" — Note: Translates '(EU)' inside the official EU directive identifier to '(Aİ)', violating az.md lines 82 and 420 ('Keep directive and regulation numbers exact: (EU) 2017/2398 — Never translated'). — Suggested fix: `(EU) 2017/2398 saylı Direktiv məcburi silisium dioksid həddini qoyur`

## Priority 2 — Flagged `Native check` Glossary Rows

No `Native check` glossary table rows found; check prose notes in the style sheet if any.

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language az` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (2):**
  - famous-glazes/jaipur-blue-pottery az recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
  - famous-glazes/longquan-celadon az recipe.note: figures differ (1511.07825, 20, 5, 80 vs 07825, 1511, 20, 5, 80)
