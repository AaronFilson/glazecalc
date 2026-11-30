# Round 17 Plan (`om`, `my`, `ln`, `mg`, `az`, `km`)

Branch: `round17` (branched off `master` `38c0bfe1`, merged Round 16 PR #199).
Target scope: **6 languages** (`om` Oromo, `my` Burmese, `ln` Lingala, `mg` Malagasy, `az` Azerbaijani, `km` Khmer) plus **6 home regions** (`ET`, `MM`, `CD`, `MG`, `AZ`, `KH`, with `CG` evaluated/deferred pending owner sign-off). All 6 languages remain `live: false, reference: false` until Linux CI and native review pass.

---

## 1. Target Languages (6)

| Wave / Group            | Code | Language    | Home Region                | Script / Dir                 | CLDR Plurals              | Sourcing Tier                       |
| ----------------------- | ---- | ----------- | -------------------------- | ---------------------------- | ------------------------- | ----------------------------------- |
| Wave 17a (Well-sourced) | `az` | Azerbaijani | `AZ` (new)                 | Latin (`ə`/`Ə`), LTR         | `one`, `other`            | Well sourced (`plainNotice: false`) |
| Wave 17a (SE Asia)      | `my` | Burmese     | `MM` (new)                 | Myanmar, LTR (`mymr` digits) | `other`                   | Partial (`plainNotice: true`)       |
| Wave 17a (SE Asia)      | `km` | Khmer       | `KH` (new)                 | Khmer, LTR (`khmr` optional) | `other`                   | Partial (`plainNotice: true`)       |
| Wave 17b (Africa)       | `om` | Oromo       | `ET` (new, + live `am`)    | Latin (`Qubee`), LTR         | `one`, `other`            | Partial (`plainNotice: true`)       |
| Wave 17b (Africa)       | `ln` | Lingala     | `CD` (new, `['fr', 'ln']`) | Latin (`ɛ`, `ɔ`), LTR        | `one`, `other` (**`=1`**) | Partial (`plainNotice: true`)       |
| Wave 17b (Africa)       | `mg` | Malagasy    | `MG` (new, `['mg', 'fr']`) | Latin, LTR (`MGA` 0 dec.)    | `one`, `other` (**`=1`**) | Partial (`plainNotice: true`)       |

---

## 2. Phase 0 Prerequisites (Before Translating Any Strings)

1. **Owner Sign-Off on Region & Configuration Choices ([`docs/round-17-regions.md`](round-17-regions.md#7-open-owner-decisions-before-phase-0-implementation)):**
   - Default material libraries (`US` vs `EU`) for `ET`, `MG`, `CD`, and `MM` (`KH` -> `US`, `AZ` -> `EU`).
   - Confirm deferring `CG` (shipping `CD` for Lingala), language order (`CD: ['fr', 'ln']`, `MG: ['mg', 'fr']`), `MG` `117`/`118` note, `LANGUAGE_GROUP_OF.az` (`middle-east-north-africa` vs `central-asia`), `plainNotice: true` for `om`/`ln`/`mg`/`my`/`km` (`false` for `az`), and `DIGITS.my` / `DIGITS.km`.
2. **Region Data, Existing Amharic (`am`) Impact, and `regions_tests.ts` Updates:**
   - Wire `ET`, `MG`, `CD`, `MM`, `KH`, `AZ` in `lib/regions/{index,groups,safety,workplace,food,suppliers}.js`.
   - Note that landing `ET` gives already-live **Amharic (`am`)** its home region (`regions_tests.ts` lines 1981 & 2127 explicitly assert `ET` waits and must be updated intentionally, and `check:outputs` + `scripts/chemistry-outputs.json` must be regenerated for the 6 new regions).
   - Also check `client/app/core/first-render.ts` / `locale-fallback.mjs` and translate any new Phase 0 `safety/*.json` / `regions/*.json` / `regions.json` English strings across all 77 existing non-English languages before spawning translation waves.
3. **Font, CSS, Script Checker, and E2E Image Setup:**
   - Add `NotoSerifMyanmar|NotoSansMyanmar|NotoSerifKhmer|NotoSansKhmer` to [`scripts/test-e2e-linux.Dockerfile`](../scripts/test-e2e-linux.Dockerfile).
   - Add `'my'` and `'km'` script stacks & tall line heights / wrapping to [`client/styles.scss`](../client/styles.scss) and `LINE_HEIGHTS` in [`scripts/og-images.mjs`](../scripts/og-images.mjs).
   - Verify whether `'Noto Serif Fill'` needs `Ə`/`ə` (`az`) or `Ɛ`/`ɛ`/`Ɔ`/`ɔ` (`ln`) on Linux Chromium, and register `'ln'` & `'mg'` in the `=1` plural verification scope.

---

## 3. Single Per-Language Definition of Done (No Tail Sweeps)

Every Round 17 language delivers all 22 artifacts together before being marked complete:

1. **Style sheet (`docs/translations/<code>.md`)**: CLDR rules (including `=1` for `ln`/`mg`, `0`-decimal currencies `MMK`/`MGA`, `%5` suffix `5%` for `az`, ASCII `0–9` digits for all 6), glossary table, and `Native check` / `No source` tags.
2. **Core UI (`client/public/i18n/<code>.json`)** + **13 sub-namespaces** (`account`, `chemistry`, `famous`, `guides`, `library`, `notebook`, `recipe`, `records`, `reference`, `regions`, `safety`, `server`, `site`).
3. **All 6 guides** (`firing`, `glazing-basics`, `home-safety`, `making-a-glaze`, `safe-mixing`, `teaching-glaze-calculation`) with matching titles across front matter, `guides/<code>.json`, `<code>.json`, and cross-references (`guide_titles_tests.ts`).
4. **Email templates (`server/i18n/mail/<code>.json`)**.
5. **Non-live registration & router prefix**: `lib/regions/languages.js` (`live: false, reference: false`), `lib/regions/groups.js`, `client/index.html` `offered.concat(...)` non-live prefixes.
6. **Automated verification & safety back-translation**:
   - `npm run i18n:sources -- --force`, `node scripts/locale-fallback.mjs`, `npm run check:i18n` (`0` problems, `0` English messages/guides),
   - Blind safety back-translation & figure-parity audit across `safety`, `regions`, `home-safety`, `safe-mixing`, `teaching-glaze-calculation`, and `server/i18n/mail`,
   - Non-DB Mocha suites (`regions_tests.ts`, `messages_tests.ts`, `i18n_check_tests.ts`, `i18n_scripts_tests.ts`, `plural_one_tests.ts`, `locale_fallback_tests.ts`, `guide_titles_tests.ts`, `wave_tests.ts`, `chemistry_outputs_tests.ts`), `check:outputs`, `typecheck`, `lint`, and Prettier `3.10.1` (`format:check`).
