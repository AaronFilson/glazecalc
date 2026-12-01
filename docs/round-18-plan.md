# Round 18 Plan (`sr`, `sr-Latn`, `sq`, `ht`, `ff`, `wo`, `bm`, `ak`, `ti`, `lg`, `st`, `ki`)

Branch: `round18` (branched off `master` `684aca26`, merged Round 17 PR #201).
Target scope: **12 languages** (`sr` Serbian Cyrillic, `sr-Latn` Serbian Latin, `sq` Albanian, `ht` Haitian Creole, `ff` Fula, `wo` Wolof, `bm` Bambara, `ak` Akan, `ti` Tigrinya, `lg` Luganda, `st` Southern Sotho, `ki` Kikuyu) + **9 new regions** (`SN`, `ML`, `GN`, `HT`, `RS`, `AL`, `XK`, `ER`, `LS`) + **5 existing-region language updates** (`ZA`, `KE`, `GH`, `UG`, `ET`) + **Code Scanning Alert #49 fix** (`lib/core` `v0.2.1`, `lib/catalog` `v0.2.0`). All 12 languages remain `live: false, reference: false` until Linux CI and native checks pass.

---

## 1. Waves & Target Languages (12)

| Wave                    | Code      | Language        | Home Region (`prerender`)  | Script / Dir             | CLDR Plurals            | Notice              |
| ----------------------- | --------- | --------------- | -------------------------- | ------------------------ | ----------------------- | ------------------- |
| Wave 18a (Balkans & HT) | `sr`      | Serbian         | `RS` (`+XK`)               | Cyrillic, LTR            | `one, few, other`       | Standard            |
| Wave 18a (Balkans & HT) | `sr-Latn` | Serbian (Latin) | `RS` (`+XK`)               | Latin, LTR               | `one, few, other`       | Standard            |
| Wave 18a (Balkans & HT) | `sq`      | Albanian        | `AL` (`+XK`)               | Latin (`ç ë`), LTR       | `one, other` (`ALL` 0d) | `plainNotice: true` |
| Wave 18a (Balkans & HT) | `ht`      | Haitian Creole  | `HT`                       | Latin (`è ò`), LTR       | `one, other`            | `plainNotice: true` |
| Wave 18b (West Africa)  | `ff`      | Fula (Pulaar)   | `SN` (`+ML`, `+GN`)        | Latin (`ɓ ɗ ƴ ŋ ñ`), LTR | `one, other` (**`=1`**) | `plainNotice: true` |
| Wave 18b (West Africa)  | `wo`      | Wolof           | `SN`                       | Latin (`é è ë ñ ŋ`), LTR | `other`                 | `plainNotice: true` |
| Wave 18b (West Africa)  | `bm`      | Bambara         | `ML`                       | Latin (`ɛ ɔ ɲ ŋ`), LTR   | `other`                 | `plainNotice: true` |
| Wave 18b (West Africa)  | `ak`      | Akan (Twi)      | `GH` (existing)            | Latin (`ɛ ɔ`), LTR       | `one, other` (**`=1`**) | `plainNotice: true` |
| Wave 18c (E & S Africa) | `ti`      | Tigrinya        | `ER` (`+ET`)               | Ethiopic, LTR            | `one, other` (**`=1`**) | `plainNotice: true` |
| Wave 18c (E & S Africa) | `lg`      | Luganda         | `UG` (existing)            | Latin (`ŋ`), LTR         | `one, other`            | `plainNotice: true` |
| Wave 18c (E & S Africa) | `st`      | Southern Sotho  | `ZA` (`COUNTRY_OF`, `+LS`) | Latin (`st-ZA`), LTR     | `one, other`            | `plainNotice: true` |
| Wave 18c (E & S Africa) | `ki`      | Kikuyu          | `KE` (existing)            | Latin (`ĩ ũ`), LTR       | `one, other`            | `plainNotice: true` |

---

## 2. Phase 0 Prerequisites (Before Launching Translation Waves)

1. **Submodule Bump & Alert #49 Resolution (Done in Step 1):**
   - Bump `lib/core` to `v0.2.1` (`8791c96`, fixing polynomial ReDoS in `plain.ts`) and `lib/catalog` to `v0.2.0` (`2bf388e`), wire `bodies: BODIES` in `lib/chemistry/host.js` and `server/test/core_chemistry_tests.ts`, update `chemistry_tests.ts` regional casting-slip additives, regenerate `scripts/chemistry-outputs.json`, and pull in the 6 new `chemistry` + 12 new `records` English keys.
2. **Phase 0a Regions, `COUNTRY_OF`, Fonts/CSS, Tests, Baselines:**
   - Wire `SN`, `ML`, `GN`, `HT`, `RS`, `AL`, `XK`, `ER`, `LS` and update `ZA`, `KE`, `GH`, `UG`, `ET` in `lib/regions/*`.
   - Pin `COUNTRY_OF` `'st' -> 'ZA'` in `client/app/core/first-render.ts`.
   - Extend `'Noto Serif Fill'` with `Ɔ Ɛ Ɲ ɔ ɛ ɲ` and add `'ti'` Ethiopic font/tall-script rules in `client/styles.scss`, `scripts/og-images.mjs`, and `server/test/indic_tables_tests.ts`.
   - Regenerate `scripts/chemistry-outputs.json`, `lib/regions/locale-fallback-data.json`, and `client/public/i18n/safety/en.json`.
3. **Phase 0b 83-Language Baseline Sweep:**
   - Translate all newly added Phase 0 `safety` keys plus the 6 `chemistry` and 12 `records` keys from `lib/catalog@v0.2.0` across all 83 existing non-English languages before spawning Waves 18a–18c.

---

## 3. Single Per-Language Definition of Done (No Tail Sweeps)

Every Round 18 language delivers all 22 files together before being marked complete:

1. **Style sheet (`docs/translations/<code>.md`)**: CLDR rules (including `=1` for `ff`/`ti`/`ak`, Slavic `one`/`few`/`other` for `sr`/`sr-Latn`, `ALL` 0 decimals for `sq`, ASCII `0–9` digits everywhere), glossary table, and `Native check` / `No source` tags.
2. **Core UI (`client/public/i18n/<code>.json`)** + **13 sub-namespaces** (`account`, `chemistry`, `famous`, `guides`, `library`, `notebook`, `recipe`, `records`, `reference`, `regions`, `safety`, `server`, `site`).
3. **All 6 guides** (`firing`, `glazing-basics`, `home-safety`, `making-a-glaze`, `safe-mixing`, `teaching-glaze-calculation`) with identical titles across front matter, `guides/<code>.json`, and `<code>.json` (`guide_titles_tests.ts`).
4. **Email templates (`server/i18n/mail/<code>.json`)**.
5. **Registration & router prefixes:** `lib/regions/languages.js` (`live: false, reference: false`), `lib/regions/groups.js`, `client/index.html` `offered.concat(...)` prefixes, `server/test/regions_tests.ts`.
6. **Automated checks & safety audit:**
   - `npm run i18n:sources -- --force`, `node scripts/locale-fallback.mjs`, `npm run check:i18n` (`0` problems, `0` English messages/guides),
   - Blind safety back-translation & figure-parity audit across `safety`, `regions`, `home-safety`, `safe-mixing`, `teaching-glaze-calculation`, and `server/i18n/mail`,
   - Non-DB Mocha suites (`regions_tests.ts`, `messages_tests.ts`, `i18n_check_tests.ts`, `i18n_scripts_tests.ts`, `plural_one_tests.ts`, `locale_fallback_tests.ts`, `guide_titles_tests.ts`, `wave_tests.ts`, `chemistry_outputs_tests.ts`, `indic_tables_tests.ts`), `check:outputs`, `typecheck`, `lint`, and Prettier `3.10.1` (`format:check`).
