# Plan: Round 15 (next languages by speakers)

Status: proposed 2026-11-27. Ranked by total speakers (first and second language), using Ethnologue 2026 via Wikipedia and Wikipedia language articles. Figures are approximate; differences under about 10% are ties. Speakers overlap across languages.

## Round 15a: region-ready (eight), plus pilots

Every home country is already in the app. No region work gates these.

| Language | Code | Speakers (m) | Home country | Notes |
|---|---|---|---|---|
| Punjabi, Shahmukhi | pa-Arab | ~90 | PK | Right-to-left. Gurmukhi `pa` stays. |
| Filipino (Tagalog) | fil | ~87 | PH | Reverses asia-plan decision 9. |
| Sindhi | sd | ~37 | PK | Right-to-left. |
| Assamese | as | ~24 | IN | Bengali-based script; Bengali is live. |
| Cebuano | ceb | ~20 | PH | |
| Xhosa | xh | ~19 | ZA | Zulu is live. Plain notice. |
| Kinyarwanda | rw | ~15 | RW | Plain notice. |
| Shona | sn | ~14 | ZW | Plain notice. |

Pilots, run only if a sourced glossary can be built: Bhojpuri (`bho`, ~53M, IN) and Saraiki (`skr`, ~29M, PK).

## Round 15b: needs region data, but does not wait for it

Languages can go live before their country is a region, as Swahili did. Region builds run in parallel.

| Language | Code | Speakers (m) | Home country | Notes |
|---|---|---|---|---|
| Ukrainian | uk | ~39 | UA (region to build) | Cyrillic. |
| Hebrew | he | ~9 (2018) | IL (region to build) | Right-to-left. |
| Armenian | hy | ~5 | AM (region to build) | Own script; check fonts. |
| Kurmanji Kurdish | ku | part of ~29 | TR (in app), IQ/IR/SY not | Latin script. |
| Sorani Kurdish | ckb | part of ~29 | IQ/IR (not in app) | Arabic script, right-to-left. |

Speaker split between the two Kurdish varieties is not yet checked. The ~29M figure covers all Kurdish.

## Later rounds

- **Round 16 (region data first):** Russian, Persian (Dari and Tajik as variants), Pashto, Uzbek, Kazakh.
- **Round 17:** Oromo, Burmese, Lingala, Malagasy, Azerbaijani, Khmer.
- **Round 18:** Fula, Wolof, Bambara, Haitian Creole, Tigrinya, Serbian, Albanian, Akan, Luganda, Sotho, Kikuyu.
- **Later or on request:** Javanese, Sundanese, Magahi, Chhattisgarhi, Maithili, Tamazight, Balochi, Tswana, Santali, Guarani, Uyghur.

Not separate translations: Arabic dialects (Modern Standard Arabic covers them), Chinese varieties (zh-Hans and zh-Hant), Nigerian Pidgin (English).

## Decisions

- Filipino in 15a reverses asia-plan decision 9 (Malay and Filipino on request). Malay stays on request.
- Catalan (~9M, ES) was proposed as an optional addition. Not yet decided.

## Checklist: 15a, first part

- [ ] Add the 15a languages to `docs/translations/process/wave.js` (shops, termbank, kilns, law, terms, poison and other research fields, per language).
- [ ] Add each to `lib/regions/languages.js` (live: false), `lib/regions/groups.js`, and the region's language list where its country is in the app.
- [ ] Generate glossary prompts (`make-glossary-prompts.js`) and write each style sheet from sourced terms.
- [ ] Translate, review, make consistent, back-translate, then go live one language at a time.
- [ ] Pilot sourcing check for Bhojpuri and Saraiki.
