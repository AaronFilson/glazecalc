# Round 16 Prep: CLDR Rules & Initial Glossary Notes

Scoping notes verified on **2026-11-29** against Node `v24.22.0` (ICU / CLDR 48) and initial search checks. No Round 16 language or region has been registered in `lib/regions/`. Per `docs/round-15-plan.md`, Round 16 builds home-country region data first.

## 1. Node `v24.22.0` (`Intl`) Plural, Numbering, and Digit Rules

Every translation file MUST still write ASCII digits `0–9` only (`checkDigits` rejects localized digits in `.json`/`.md`); languages with `arabext` use `DIGITS` + `textDigits: true` for runtime rendering.

| Language | Code    | Sample Locale | Script / Dir     | CLDR Plural Categories        | `0` ->  | `1` -> | `1.5` -> | Runtime `nu` | Formatted Sample | Notes for Style Sheets                                                                                                                                                                     |
| -------- | ------- | ------------- | ---------------- | ----------------------------- | ------- | ------ | -------- | ------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Russian  | `ru`    | `ru-RU`       | Cyrillic, LTR    | `one`, `few`, `many`, `other` | `many`  | `one`  | `other`  | `latn`       | `1 234 567,89`   | Decimal comma; U+00A0 grouping; keep `4`-digit years/temps ungrouped as style dictates.                                                                                                    |
| Persian  | `fa`    | `fa-IR`       | Perso-Arabic RTL | `one`, `other`                | `one`   | `one`  | `other`  | `arabext`    | `۱٬۲۳۴٬۵۶۷٫۸۹`   | **`=1` required** where English `one` omits `#` because `0` selects `one`. Decimal separator U+066B (`٫`) at runtime (`decimalPoint: true` in `i18n-check`). Write ASCII `0–9` in sources. |
| Dari     | `fa-AF` | `fa-AF`       | Perso-Arabic RTL | `one`, `other`                | `one`   | `one`  | `other`  | `arabext`    | `۱٬۲۳۴٬۵۶۷٫۸۹`   | Same **`=1` rule** as `fa` (`0` -> `one`); evaluate whether Dari overrides Persian `fa` terms/regional UI or shares base `fa`.                                                             |
| Tajik    | `tg`    | `tg-TJ`       | Cyrillic, LTR    | `one`, `other`                | `other` | `one`  | `other`  | `latn`       | `1 234 567,89`   | Decimal comma; U+00A0 grouping. Check diacritic vowels (`ӯ`, `қ`, `ғ`, `ҳ`, `ҷ`, `ӣ`).                                                                                                     |
| Pashto   | `ps`    | `ps-AF`       | Perso-Arabic RTL | `one`, `other`                | `other` | `one`  | `other`  | `arabext`    | `۱٬۲۳۴٬۵۶۷٫۸۹`   | Needs Pashto-specific letters (`ټ ډ ړ ږ ښ ګ ڼ ی ې ۍ ئ`). Write ASCII `0–9` in sources.                                                                                                     |
| Uzbek    | `uz`    | `uz-UZ`       | Latin, LTR       | `one`, `other`                | `other` | `one`  | `other`  | `latn`       | `1 234 567,89`   | Latin Uzbek script (`oʻ`, `gʻ`, `sh`, `ch`, modifier letter turned comma U+02BB vs apostrophe — verify ICU/orthography rule before `i18n-check`).                                          |
| Kazakh   | `kk`    | `kk-KZ`       | Cyrillic, LTR    | `one`, `other`                | `other` | `one`  | `other`  | `latn`       | `1 234 567,89`   | Cyrillic Kazakh (`ә ғ қ ң ө ұ ү һ і`), decimal comma.                                                                                                                                      |

## 2. Initial Ceramics-Glossary Sourcing Status

- **Russian (`ru`) — Well sourced:** Established studio & industrial glaze-chemistry vocabulary exists online (`глазурь`, `полевой шпат`, `кремнезём` / `диоксид кремния`, `каолин`, `формула Зегера`), along with GoST/EAEU ceramic & workplace silica standards (`ПДК`).
- **Persian (`fa`) — Well sourced:** Established Iranian ceramic-engineering & pottery literature exists (`لعاب`, `فلدسپار` / `فلدسپات`, `سیلیس`, `کائولن`, `فرمول سگر`, `کوره`, `شاموت`, plus `ISIRI 3081/3082` and MOHME `0.025 mg/m³` silica OEL).
- **Central Asian & Afghan languages (`tg`, `uz`, `kk`, `ps`, `fa-AF`) — Partial / traditional craft sources only:** Search checks confirm strong traditional pottery lexicons (`кулолӣ` / `сир` / `ишкор` in Tajik; `kulolchilik` / `sirdor` / `ishqor` in Uzbek; `қыш өнері` / `сыр` / `сілті` in Kazakh), while modern oxide-calculation / Seger-formula / OSHA-style respirator and GHS terminology mostly appears in Russian (`tg`, `uz`, `kk`) or Persian/English (`fa-AF`, `ps`). Plan explicit `show English` / Russian-bridged or **Native check** tagging under `docs/round-15-plan.md`'s sourcing discipline.

## 3. Prerequisite Region Work Before Round 16 Translations

- Build and verify home regions first: `RU` (`ru`), `AF` (`fa-AF`, `ps`), `TJ` (`tg`), `UZ` (`uz`), `KZ` (`kk`), plus complete `IR` (`ir` emergency/DPIC/ISIRI/OEL checks in `docs/round-15b-regions.md` for `fa` and `ckb`).
