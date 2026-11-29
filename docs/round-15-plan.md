# Plan: Round 15 (next languages by speakers)

Status: proposed 2026-11-27. Ranked by total speakers (first and second language), using Ethnologue 2026 via Wikipedia and Wikipedia language articles. Figures are approximate; differences under about 10% are ties. Speakers overlap across languages.

## Round 15a: region-ready (eight), plus pilots

Every home country is already in the app. No region work gates these.

| Language           | Code    | Speakers (m) | Home country | Notes                                  |
| ------------------ | ------- | ------------ | ------------ | -------------------------------------- |
| Punjabi, Shahmukhi | pa-Arab | ~90          | PK           | Right-to-left. Gurmukhi `pa` stays.    |
| Filipino (Tagalog) | fil     | ~87          | PH           | Reverses asia-plan decision 9.         |
| Sindhi             | sd      | ~37          | PK           | Right-to-left.                         |
| Assamese           | as      | ~24          | IN           | Bengali-based script; Bengali is live. |
| Cebuano            | ceb     | ~20          | PH           |                                        |
| Xhosa              | xh      | ~19          | ZA           | Zulu is live. Plain notice.            |
| Kinyarwanda        | rw      | ~15          | RW           | Plain notice.                          |
| Shona              | sn      | ~14          | ZW           | Plain notice.                          |

Pilots — **deferred (2026-11-28)** under the sourced-glossary rule above: Bhojpuri (`bho`, ~53M, IN; no online Bhojpuri ceramics/chemistry glossary — craft and school texts are in Hindi and English) and Saraiki (`skr`, ~29M, PK; no written online ceramics/chemistry glossary and no CLDR/ICU locale data — Multan syllabi are in Urdu/English; Urdu + 5 extension letters `ٻ ڄ ݙ ڳ ݨ` orthography recorded for later). See [docs/round-15-follow-up.md#pilots](round-15-follow-up.md#pilots).

## Round 15b: needs region data, but does not wait for it

Languages can go live before their country is a region, as Swahili did. Region builds run in parallel.

| Language         | Code | Speakers (m) | Home country              | Notes                         |
| ---------------- | ---- | ------------ | ------------------------- | ----------------------------- |
| Ukrainian        | uk   | ~39          | UA (region to build)      | Cyrillic.                     |
| Hebrew           | he   | ~9 (2018)    | IL (region to build)      | Right-to-left.                |
| Armenian         | hy   | ~5           | AM (region to build)      | Own script; check fonts.      |
| Kurmanji Kurdish | ku   | part of ~29  | TR (in app), IQ/IR/SY not | Latin script.                 |
| Sorani Kurdish   | ckb  | part of ~29  | IQ/IR (not in app)        | Arabic script, right-to-left. |

Speaker split between the two Kurdish varieties is not yet checked. The ~29M figure covers all Kurdish.

## Later rounds

- **Round 16 (region data first):** Russian, Persian (Dari and Tajik as variants), Pashto, Uzbek, Kazakh.
- **Round 17:** Oromo, Burmese, Lingala, Malagasy, Azerbaijani, Khmer.
- **Round 18:** Fula, Wolof, Bambara, Haitian Creole, Tigrinya, Serbian, Albanian, Akan, Luganda, Sotho, Kikuyu.
- **Later or on request:** Javanese, Sundanese, Magahi, Chhattisgarhi, Maithili, Tamazight, Balochi, Tswana, Santali, Guarani, Uyghur, plus Bhojpuri (`bho`) and Saraiki (`skr`, deferred from 15a pending sourced/vetted glossaries).

Not separate translations: Arabic dialects (Modern Standard Arabic covers them), Chinese varieties (zh-Hans and zh-Hant), Nigerian Pidgin (English).

## Decisions

- Filipino in 15a reverses asia-plan decision 9 (Malay and Filipino on request). Malay stays on request.
- Catalan (~9M, ES) was proposed as an optional addition. Not yet decided.
- **2026-11-28 — Defer Bhojpuri (`bho`) and Saraiki (`skr`) pilots from Round 15a:** Neither has a sourced online ceramics/chemistry glossary (`skr` also lacks CLDR/ICU locale data); parked until a vetted glossary, native-potter review, or Multan IBPD/BZU input is obtained (see `docs/round-15-follow-up.md#pilots`).

## Checklist: 15a, first part

- [x] Add the 15a languages to `docs/translations/process/wave.js` (shops, termbank, kilns, law, terms, poison and other research fields, per language).
- [x] Add each to `lib/regions/languages.js` (live: false), `lib/regions/groups.js`, and the region's language list where its country is in the app (`as` in `IN`, `xh` in `ZA`, `fil`/`ceb` in `PH`, `pa-Arab`/`sd` in `PK`, `rw` in `RW`, `sn` in `ZW`).
- [x] Generate glossary prompts (`make-glossary-prompts.js`) and write each style sheet from sourced terms.
- [ ] Translate, review, make consistent, back-translate, then go live one language at a time (all 8 Round 15a languages translated, reviewed, and safety back-translated; waiting on native reading and go-live).
- [x] Pilot sourcing check for Bhojpuri and Saraiki (both deferred — no sourced ceramics/chemistry glossaries online; see `docs/round-15-follow-up.md#pilots`).

## Checklist: 15b, first part

- [x] Add the 15b languages (`uk`, `he`, `hy`, `ku`, `ckb`) to `docs/translations/process/wave.js`, `lib/regions/languages.js` (`live: false`), `lib/regions/groups.js`, and `'ku'` to `TR` in `lib/regions/index.js`.
- [x] Write initial style sheets (`docs/translations/{uk,he,hy,ku,ckb}.md`) from sourced terms.
- [x] First-pass translations for `uk`, `he`, `hy`, `ku`, and `ckb` across all 14 JSON scopes, 6 guides, `server/i18n/mail/*.json` (all 23 keys across all 13 Round 15 languages), `data/famous-glazes/{iznik,oribe,shino}.json`, and glossary additions (`0` `i18n-check` problems, `0` English messages/sections).
- [x] Independent second-pass review, consistency pass, and blind safety back-translation across `uk`, `he`, `hy`, `ku`, and `ckb` (`0` `i18n-check` problems across all 13 Round 15 languages, `23/23` `messages_tests.ts` passing); font/tall-script stacks added in `client/styles.scss` & `scripts/og-images.mjs`; double-verified region research dossier written in `docs/round-15b-regions.md`.
- [x] Land Round 15b region data (`docs/round-15b-regions.md`: `UA`, `IL`, `AM`, `IQ`, `IR`, `SY` in `lib/regions/*`), add Hebrew/Armenian fonts to `scripts/test-e2e-linux.Dockerfile`, run `scripts/i18n-sources.mjs`, and translate all 17 new `safety`/`regions` strings across all 69 languages (`0` `i18n-check` problems).
- [ ] Run Linux CI / macOS 14+ browser checks (`npm run test:client`, `og-images`, Playwright E2E), native reading, and `go-live.mjs --dry <code>` / go-live one language at a time (`live: false` untouched so far).
