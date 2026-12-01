# Round 18 Prep: CLDR Rules, Fonts, and Initial Glossary Notes

Scoping notes verified on **2026-11-30** against Node `v24.22.0` (ICU / CLDR 48) and source research across all **12 Round 18 languages** (`sr`, `sr-Latn`, `sq`, `ht`, `ff`, `wo`, `bm`, `ak`, `ti`, `lg`, `st`, `ki`). None of the 12 languages are live yet (`live: false, reference: false`), and all 9 new home regions (`SN`, `ML`, `GN`, `HT`, `RS`, `AL`, `XK`, `ER`, `LS`) plus 5 existing-region language additions (`ZA`, `KE`, `GH`, `UG`, `ET`) are wired in Phase 0a before translation waves start.

Code Scanning Alert #49 (`js/polynomial-redos` in `lib/core/plain.ts`) was resolved ahead of Phase 0 by bumping `lib/core` to `v0.2.1` (`8791c96`, which replaces `/^-?\d*\.?\d+$/` with `/^-?(?:\d+(?:\.\d+)?|\.\d+)$/`) and `lib/catalog` to `v0.2.0` (`2bf388e`). That submodule update also introduced 6 `chemistry/en.json` keys and 12 `records/en.json` keys translated across all 83 existing languages in Phase 0b alongside Round 18's new `safety/en.json` keys.

---

## 1. Node `v24.22.0` (`Intl`) Plural, Numbering, Currency, and Digit Rules

Every translation file MUST write ASCII digits `0–9` only (`checkDigits` rejects non-ASCII digits in `.json`/`.md`). All 12 Round 18 base tags resolve to `numberingSystem: 'latn'` across all 310 CLDR regions (including `UN M49` codes), so no `DIGITS` overrides are needed.

| Language        | Code      | Home (`prerender`)  | Script / Dir             | CLDR Plurals      | `0` ->    | `1` ->  | `1.5` ->  | Formatted Sample | Currency (Decimals)        | `Intl` Notes & Style-Sheet Rules                                                                                                                                                |
| --------------- | --------- | ------------------- | ------------------------ | ----------------- | --------- | ------- | --------- | ---------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Serbian (Cyrl)  | `sr`      | `RS`                | Cyrillic, LTR            | `one, few, other` | `other`   | `one`   | `other`   | `1.234.567,89`   | `RSD` (`1.234,50 RSD`, 2)  | `5%`, `14. 10. 2026.`, Ekavian, `decimalPoint('sr') === false` (`,`), `plainNotice: false`, GHS `опасност`/`пажња`, lexical separation from `hr.md`.                            |
| Serbian (Latin) | `sr-Latn` | `RS`                | Latin (`č ć đ š ž`), LTR | `one, few, other` | `other`   | `one`   | `other`   | `1.234.567,89`   | `RSD` (`1.234,50 RSD`, 2)  | `5%`, `14. 10. 2026.`, Ekavian, `decimalPoint('sr-Latn') === false` (`,`), `plainNotice: false`, GHS `opasnost`/`pažnja`, lexical separation from `hr.md`.                      |
| Albanian        | `sq`      | `AL`                | Latin (`ç ë`), LTR       | `one, other`      | `other`   | `one`   | `other`   | `1 234 567,89`   | `ALL` (`1235 Lekë`, **0**) | `5%`, `14 tet 2026`, `decimalPoint('sq') === false` (`,`), `plainNotice: true` (sparse online studio-glaze terminology). Note `ALL` is `0` decimals in Node 24 CLDR.            |
| Haitian Creole  | `ht`      | `HT`                | Latin (`è ò`), LTR       | `one, other`      | `other`   | `one`   | `other`   | `1,234,567.89`   | `HTG` (`HTG 1,234.50`, 2)  | `5%`, `decimalPoint('ht') === true` (`.`), `plainNotice: true`, 1979 phonemic orthography (`è`, `ò`, `an/en/on`). **Node 24 falls back 100% to English** for dates/lists/names. |
| Fula (Latin)    | `ff`      | `SN`                | Latin (`ɓ ɗ ƴ ŋ ñ`), LTR | `one, other`      | **`one`** | `one`   | **`one`** | `1 234 567,89`   | `XOF` (`1 235 F CFA`, 0)   | `5%`, `14 yar, 2026`, `decimalPoint('ff') === false` (`,`), **`=1` required** (`0/1/1.5 -> one`). Senegalese Pulaar (`ñ`), `ff-Adlm` deferred, `plainNotice: true`.             |
| Wolof           | `wo`      | `SN`                | Latin (`é è ë ñ ŋ`), LTR | `other`           | `other`   | `other` | `other`   | `1.234.567,89`   | `XOF` (`1.235 F CFA`, 0)   | `5%`, `14 Okt, 2026`, `decimalPoint('wo') === false` (`,`), `plainNotice: true`. Standard Senegalese orthography (`ban` clay, `kew` kaolin).                                    |
| Bambara         | `bm`      | `ML`                | Latin (`ɛ ɔ ɲ ŋ`), LTR   | `other`           | `other`   | `other` | `other`   | `1,234,567.89`   | `XOF` (`F CFA 1,235`, 0)   | `5%`, `14 ɔku, 2026`, `decimalPoint('bm') === true` (`.`), `plainNotice: true`. Standard Malian DNAFLA/AMALAN (`ɛ ɔ ɲ ŋ` without tone marks in UI).                             |
| Akan            | `ak`      | `GH`                | Latin (`ɛ ɔ`), LTR       | `one, other`      | **`one`** | `one`   | `other`   | `1,234,567.89`   | `GHS` (`GH₵1,234.50`, 2)   | `5%`, `14, Ahinime, 2026`, `decimalPoint('ak') === true` (`.`), **`=1` required** (`0 -> one`). Asante Twi AOC 1978 (`hye`/`ogya` for firing, never false-friend `ɔhyɛ`).       |
| Tigrinya        | `ti`      | `ER`                | Ethiopic (`Ge'ez`), LTR  | `one, other`      | **`one`** | `one`   | `other`   | `1,234,567.89`   | `ERN` (`Nfk 1,234.50`, 2)  | `5%`, `ጥቅ 14, 2026`, `decimalPoint('ti') === true` (`.`), **`=1` required** (`0 -> one`). Ethiopic punctuation `። ፣ ፤` like `am.md`; keep 24h prose times; `plainNotice: true`. |
| Luganda         | `lg`      | `UG`                | Latin (`ŋ`), LTR         | `one, other`      | `other`   | `one`   | `other`   | `1,234,567.89`   | `UGX` (`1,235 USh`, 0)     | `5%`, `14 Oki 2026`, `decimalPoint('lg') === true` (`.`), `plainNotice: true`. Standard `ŋ`/`Ŋ` NFC (not `ng'`).                                                                |
| Southern Sotho  | `st`      | `ZA` (`COUNTRY_OF`) | Latin (`ZA`), LTR        | `one, other`      | `other`   | `one`   | `other`   | `1,234,567.89`   | `ZAR` (`R 1,234.50`, 2)    | `5%`, `2026 Mph 14`, `decimalPoint('st') === true` (`.`), `plainNotice: true`. **South African Sesotho (`st-ZA`: `di`, `tjh`, `kg`, `ya/wa`, `tsh`, `mm`)** matches CLDR `st`.  |
| Kikuyu          | `ki`      | `KE`                | Latin (`ĩ ũ`), LTR       | `one, other`      | `other`   | `one`   | `other`   | `1,234,567.89`   | `KES` (`Ksh 1,234.50`, 2)  | `5%`, `14 WIK 2026`, `decimalPoint('ki') === true` (`.`), `plainNotice: true`. Strict NFC precomposed `ĩ`/`ũ`/`Ĩ`/`Ũ` (`U+0129`/`U+0169`).                                      |

_Plural-checker auto-discovery:_ `server/test/plural_one_tests.ts` and `scripts/i18n-check.mjs` auto-discover every language whose `Intl.PluralRules(lang).select(0) === 'one'` — automatically enforcing `=1` before `one` on **`ff`**, **`ti`**, and **`ak`**.

---

## 2. Fonts, CSS, E2E Image, and Link Preview Audit

WOFF2 `cmap` verification across `@fontsource-variable/lora` and `@fontsource-variable/noto-serif`:

1. **`Lora Variable` full coverage (no fill codepoints needed):**
   - Covers 100% of `wo` (`é è ë ñ ŋ`), `ht` (`è ò`), `sr` Cyrillic (`А–Я а–я ђ ј љ њ ћ џ`), `sr-Latn` (`č ć đ š ž`), `sq` (`ç ë`), `lg` (`ŋ Ŋ`), `st` (`ō š`), and `ki` (`ĩ ũ Ĩ Ũ`).
2. **`client/styles.scss` `'Noto Serif Fill'` (`@fontsource-variable/noto-serif` latin-ext):**
   - `ɓ ɗ ƴ Ɓ Ɗ Ƴ` (`ff`) are already listed; `Lora` lacks **`Ɔ Ɛ Ɲ ɔ ɛ ɲ`** needed for `ff` (`ɲ Ɲ`), `bm` (`ɛ ɔ ɲ Ɛ Ɔ Ɲ`), and `ak` (`ɛ ɔ Ɛ Ɔ`).
   - Phase 0a extends `'Noto Serif Fill'` `unicode-range` with those 6 codepoints:
     `U+0186, U+0190, U+019D, U+0254, U+025B, U+0272`.
3. **`'ti'` (Tigrinya Ethiopic) in `client/styles.scss`, `scripts/og-images.mjs`, and `server/test/indic_tables_tests.ts`:**
   - Add `'ti'` alongside `'am'` in `$gc-script-fonts` (`"Ebrima, Kefa, 'Noto Sans Ethiopic', 'Abyssinica SIL', 'Noto Sans Ethiopic Served'"`) and `$gc-tall-scripts` (`1.65 1.4`), plus `ti: 1.4` in `LINE_HEIGHTS` in `scripts/og-images.mjs`.
   - `client/fonts/noto-sans-ethiopic-wght-normal.woff2` already covers all assigned Tigrinya syllables (`ቀ`/`ቐ`/`ኸ`/labiovelars and `፡።፣፤` punctuation). Update `server/test/indic_tables_tests.ts` to assert `'ƆƐƝɔɛɲ'` in `'Noto Serif Fill'` and increment `.split("'Noto Sans Ethiopic Served'").length` from `3` to `4`.
4. **`scripts/test-e2e-linux.Dockerfile`:** No changes required.
5. **Browser ICU parity (`scripts/locale-fallback.mjs`):** All 14 candidate locales run cleanly through Node 24's fallback generator (`ht` falls back to English in both Node and browsers; `st` falls back to ISO codes in `DisplayNames` and English lists). Add `'fr-SN'`, `'fr-ML'`, `'fr-GN'`, `'fr-HT'`, `'sr-RS'`, `'sr-Latn-RS'`, `'sq-AL'`, `'sq-XK'`, `'en-LS'`, `'ti-ER'` to `FORMAT_LOCALES` in Phase 0a, and verify Chromium/WebKit ICU parity before go-live for African languages (`ff`, `wo`, `bm`, `ak`, `lg`, `st`, `ki`).
