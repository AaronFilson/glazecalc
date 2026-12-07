# Round 19 Plan (`ms`, `tk`, `mn`, `ky`, `nb`, `ka`, `be`, `bs`, `mk`)

Target scope: **9 dictionary-backed languages** (`ms` Malay, `tk` Turkmen, `mn` Mongolian, `ky` Kyrgyz, `nb` Norwegian Bokmål, `ka` Georgian, `be` Belarusian, `bs` Bosnian, `mk` Macedonian) + **8 new home regions** (`TM`, `MN`, `KG`, `NO`, `GE`, `BY`, `BA`, `MK`; `MY` and `SG` are already wired for `ms`).

All 9 languages are selected under **Option 1**: every candidate has both **full Node 24 CLDR / `Intl` locale data** and an **open-source Hunspell dictionary** (`scripts/proof/dictionaries.json`), and every language enters the pipeline gated from day one by Glazecalc's 4-tier proofing system (`npm run proof:i18n`).

Reverses [`docs/asia-plan.md`](asia-plan.md) decision 9 for **Malay (`ms`)** (matching Round 15a's decision for Filipino `fil`): `MY` and `SG` already list `'ms'` in [`lib/regions/index.js`](../lib/regions/index.js), and Malaysia's Dewan Bahasa dan Pustaka (DBP PRPM) provides authoritative ceramics and chemistry terminology.

All 9 languages remain `live: false, reference: false` until Linux CI (`npm run test:client`, `og-images`, Playwright E2E), Tiers 0–3 proofing, and native review checks pass. (Malay has passed them and is live; see Status.)

## Status (2026-12-07)

| Item                                                                    | State                                                                                                                                                                                                                                                                                                                      |
| :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase 0: 8 new regions (`NO`, `GE`, `BY`, `BA`, `MK`, `TM`, `MN`, `KG`) | **Done** (PR #230). Wired in `lib/regions/{index,groups,safety,workplace,food,suppliers}.js`, with format locales, regenerated locale fallback and chemistry outputs, and the `round 19 phase 0 regions` tests.                                                                                                            |
| Phase 0: baseline sweep of the 12 new `safety`/`regions` strings        | **Done** for all 96 translated languages (batch 1, 32 languages, in PR #230; batches 2–3, 64 languages, d66acd55). Tiers 0–2 clean; valid technical terms allowlisted.                                                                                                                                                     |
| Phase 0: Georgian fonts                                                 | **Done**: `ka` is in `$gc-script-fonts` and the e2e Dockerfile. Lora coverage for `tk`, `mn`, `ky`, `be`, `bs`, `mk` and `nb` letters is still to be checked when each goes live (`og-images` stops on a missing glyph).                                                                                                   |
| Phase 0: Hunspell dictionaries                                          | **Done**: `nb`, `ka`, `be`, `bs`, `mk`, `tk` and `mn` are cached (`ms` and `ky` have none, Tier 1C).                                                                                                                                                                                                                       |
| `ms` Malay                                                              | **Live** in `master` (PR #234), on the site from the next deploy: all five surfaces translated, L3 proofed, link preview image made, picker and Round 19 tests updated.                                                                                                                                                    |
| Wave 19a: `nb`, `ka`                                                    | **Translated** (e50c9aa3). Tiers 0–2 clean; Tier 3 and native checks to do.                                                                                                                                                                                                                                                |
| Wave 19b: `be`, `bs`, `mk`                                              | **Translated** (8821b1cc). Tiers 0–2 clean; Tier 3 and native checks to do.                                                                                                                                                                                                                                                |
| Wave 19c: `tk`, `mn`, `ky`                                              | **Translated** (cd276da3; material names and meta lengths in ae5077cf). Tiers 0–2 clean; Tier 3 and native checks to do.                                                                                                                                                                                                   |
| Before the other 8 go live                                              | Tier 3 (Gemini, run outside Claude) for `nb`, `ka`, `be`, `bs`, `mk`, `tk`, `mn`, `ky` and their ledger entries; the style sheets' Native check items and the new material names; the English fixes logged in the wave logs; the catalog bump (glazecalc-catalog PR #12) and the paste-help "Additions" example; Linux CI. |

Each language is roughly 3,800 interface strings (about 300,000 characters) plus the six guides, 21 famous glazes, 23 emails and the 38 material names.

`npm run check:i18n` checks material names (`data/material-names.json`) only for live languages, and does not check the 160-character limit on `meta.*` descriptions at all (only the server suite does, in `pages_tests.ts`). So before going live, run the server suite, and mark the languages live in a working tree and run the server and client suites: that is how the missing material names and 38 over-long descriptions were found (fixed in ae5077cf).

Going live, per language: `live: true, reference: true` in `lib/regions/languages.js`; move the code from the non-live prefixes to `offered` in `client/index.html`; `npm run og-images -- <code>` (Docker on macOS; the first run builds the image); update `client/app/i18n/language-groups.spec.ts`, `client/app/i18n/languages.spec.ts` (plain notice list, for `tk` and `ky`) and the Round 19 tests in `server/test/regions_tests.ts`; raise the language count in `README.md`, `client/public/llms.txt` (and `server/test/mcp_tests.ts`), `docs/famous-glazes.md`, `docs/seo-plan.md` and the outreach drafts in `docs/seo-outreach-and-gsc-checklist.md`. On this repo's older Macs, run the client specs with `NG_BUILD_SASS_EMBEDDED=0` (README).

---

## 1. Waves & Target Languages (9)

| Wave / Group                         | Code | Language         | Est. Speakers                     | Home Region        | Script / Dir           | CLDR Plurals            | Hunspell / Grammar                           | Notice              |
| :----------------------------------- | :--- | :--------------- | :-------------------------------- | :----------------- | :--------------------- | :---------------------- | :------------------------------------------- | :------------------ |
| Wave 19a (Wired + Nordic + Caucasus) | `ms` | Malay            | ~77M total (~20–30M MY/SG/BN std) | `MY`, `SG` (wired) | Latin, LTR             | `other`                 | `dictionary-ms` (Tier 1B)                    | Standard            |
| Wave 19a (Wired + Nordic + Caucasus) | `nb` | Norwegian Bokmål | ~5.3M                             | `NO` (new, EEA)    | Latin, LTR             | `one, other`            | `dictionary-nb` (Tier 1B)                    | Standard            |
| Wave 19a (Wired + Nordic + Caucasus) | `ka` | Georgian         | ~4M                               | `GE` (new)         | Georgian (`Geor`), LTR | `one, other`            | `dictionary-ka` (Tier 1B)                    | Standard / check    |
| Wave 19b (Slavic & Balkans)          | `be` | Belarusian       | ~2.5–4M                           | `BY` (new)         | Cyrillic, LTR          | `one, few, many, other` | `dictionary-be` + **LanguageTool** (Tier 1A) | Standard            |
| Wave 19b (Slavic & Balkans)          | `bs` | Bosnian          | ~2–2.5M                           | `BA` (new)         | Latin, LTR             | `one, few, other`       | `dictionary-bs` (Tier 1B)                    | Standard            |
| Wave 19b (Slavic & Balkans)          | `mk` | Macedonian       | ~2–2.5M                           | `MK` (new)         | Cyrillic, LTR          | `one, other`            | `dictionary-mk` (Tier 1B)                    | Standard            |
| Wave 19c (Central Asia Completion)   | `tk` | Turkmen          | ~7–8M                             | `TM` (new)         | Latin, LTR             | `one, other`            | `dictionary-tk` (Tier 1B)                    | `plainNotice: true` |
| Wave 19c (Central Asia Completion)   | `mn` | Mongolian        | ~5.5–6M                           | `MN` (new)         | Cyrillic, LTR          | `one, other`            | `dictionary-mn` (Tier 1B)                    | Standard / check    |
| Wave 19c (Central Asia Completion)   | `ky` | Kyrgyz           | ~5–5.5M                           | `KG` (new)         | Cyrillic, LTR          | `one, other`            | `dictionary-ky` (Tier 1B)                    | `plainNotice: true` |

---

## 2. Phase 0 Prerequisites (Before Translating Any Strings)

1. **Region Dossier & Owner Sign-Off (`docs/round-19-regions.md`):**
   - Research and verify official emergency numbers, poison control lines, workplace respirable crystalline silica limits, ceramic food-contact limits, and domestic raw-material shops for `TM`, `MN`, `KG`, `NO`, `GE`, `BY`, `BA`, and `MK` (plus verify `MY` and `SG` current status).
   - Confirm default material libraries (`EU` for `NO`, `GE`, `BY`, `BA`, `MK`, `TM`, `KG`; `US` or `EU` for `MN`) and `plainNotice` choices for `tk` and `ky`.
   - Wire the 8 new regions in `lib/regions/{index,groups,safety,workplace,food,suppliers}.js`, regenerate `scripts/chemistry-outputs.json` and `lib/regions/locale-fallback-data.json`, and run `npm run i18n:sources`.
   - **Baseline sweep:** Translate any newly added `safety/en.json` and `regions/en.json` strings across all 95 existing non-English languages before spawning Waves 19a–19c.
2. **Georgian (`ka`) Font & E2E Image Setup:**
   - Add `'ka'` to `$gc-script-fonts` in [`client/styles.scss`](../client/styles.scss) (`'Noto Serif Georgian', 'Sylfaen', 'Noto Sans Georgian', 'Segoe UI'`) and add `NotoSerifGeorgian|NotoSansGeorgian` to [`scripts/test-e2e-linux.Dockerfile`](../scripts/test-e2e-linux.Dockerfile).
   - Note: `scripts/i18n-check.mjs` (`NON_LATIN_SCRIPTS`) already includes `ka: 'Geor'` ahead of translation.
   - Verify on Linux CI / `og-images` whether `@fontsource-variable/lora` covers every extended Latin/Cyrillic character (`tk` `ä ç ň ö ş ü ý ž`, `mn` `ө ү`, `ky` `ң ө ү`, `be` `ў і`, `bs` `č ć đ š ž`, `mk` `ѓ ќ љ њ џ ѕ ј`, `nb` `æ ø å`); add any missing codepoints to `'Noto Serif Fill'` in [`client/styles.scss`](../client/styles.scss) if needed.
3. **Cache Round 19 Hunspell Dictionaries:**
   - Run `npm run proof:dicts -- --language ms,tk,mn,ky,nb,ka,be,bs,mk` so Tier 1 spellcheck runs offline during translation and review.

---

## 3. Single Per-Language Definition of Done (Proofing-Gated)

Every Round 19 language delivers all artifacts together before being marked complete:

1. **Style sheet (`docs/translations/<code>.md`)**: Sourced from national dictionaries/ceramics catalogues (`terms.md` complete), CLDR rules from [`docs/round-19-prep.md`](round-19-prep.md), and `Native check` / `No source` tags.
2. **Core UI (`client/public/i18n/<code>.json`)** + **13 sub-namespaces** (`account`, `chemistry`, `famous`, `guides`, `library`, `notebook`, `recipe`, `records`, `reference`, `regions`, `safety`, `server`, `site`).
3. **All 6 guides** (`firing`, `glazing-basics`, `home-safety`, `making-a-glaze`, `safe-mixing`, `teaching-glaze-calculation`) with identical titles across front matter, `guides/<code>.json`, and `<code>.json` (`checkGuideTitles`).
4. **Famous glazes (`data/famous-glazes/*.json`)** (all published glazes) + **all 23 email templates (`server/i18n/mail/<code>.json`)**.
5. **Non-live registration & router prefix**: `lib/regions/languages.js` (`live: false, reference: false`), `lib/regions/groups.js`, `client/index.html` non-live prefix list.
6. **4-Tier Proofing Gates (Mandatory):**
   - **Tier 0 (`npm run check:i18n`):** `0` problems, `0` English messages/guides, `0` script/mail/famous-glaze/title errors.
   - **Tier 1 (`npm run proof:i18n -- --language <code> --tier 1`):** Cached Hunspell pass with `0` unresolved probable typos (and LanguageTool check for `be`).
   - **Tier 2 (`npm run proof:i18n -- --language <code> --tier 2`):** `0` English leaks, `0` false friends, `0` contamination hits (`ms`↔`id`, `be`↔`ru`, `bs`↔`hr`/`sr`).
   - **Tier 3 (`scripts/proof/semantic-audit.mjs`):** Cross-model blind back-translation on `P0` safety/security bundle with `0` unresolved `critical` findings; ledger updated in `docs/translations/proof/ledger.json` and review packet generated via `npm run proof:packet -- --language <code>`.
