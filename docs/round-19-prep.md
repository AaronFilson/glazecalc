# Round 19 Prep: CLDR Rules, Fonts, Dictionaries, and Initial Glossary Notes

Scoping notes verified against **Node `v24.22.0` (`Intl` / CLDR 48)** and `@fontsource-variable/lora` CSS `unicode-range` descriptors for all **9 Round 19 Option 1 languages** (`ms`, `nb`, `ka`, `be`, `bs`, `mk`, `tk`, `mn`, `ky`). None of the 9 languages are registered in `lib/regions/languages.js` yet (`MY` and `SG` already list `ms` in `lib/regions/index.js`; the remaining 8 home regions `TM`, `MN`, `KG`, `NO`, `GE`, `BY`, `BA`, `MK` wait for Phase 0).

---

## 1. Node `v24.22.0` (`Intl` / CLDR 48) Plural, Numbering, Currency, and Date Rules

Every translation file MUST write **ASCII digits `0–9` only** (`checkDigits` rejects non-ASCII digits across all JSON, guides, mail, and famous glazes). All 9 base tags resolve to `numberingSystem: 'latn'`.

| Language         | Code | Home Region        | Script / Dir                    | CLDR Plurals            | `0` / `1` / `1.5` / `2` / `5`         | Decimal / Group | Formatted Sample | Percent | Currency (Sample)       | `Intl` & Style-Sheet Notes                                                                                                                                                           |
| :--------------- | :--- | :----------------- | :------------------------------ | :---------------------- | :------------------------------------ | :-------------- | :--------------- | :------ | :---------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Malay            | `ms` | `MY`, `SG` (wired) | Latin, LTR                      | `other`                 | all `other`                           | `.` / `,`       | `1,234,567.89`   | `5%`    | `MYR` (`RM 1,234.50`)   | `decimalPoint('ms') === true` (`.`); date `13 Okt 2026`; standard notice; lexical separation from `id.md` (_glasir/sepuh_, _tanur/kiln_, _tetapan_, _simpan_).                       |
| Norwegian Bokmål | `nb` | `NO` (new)         | Latin (`æ ø å`), LTR            | `one, other`            | `other / one / other / other / other` | `,` / `NBSP`    | `1 234 567,89`   | `5 %`   | `NOK` (`1 234,50 kr`)   | `decimalPoint('nb') === false` (`,`); date `13. okt. 2026`; standard notice; impersonal/plain software register (`Lagre`, `Slett`).                                                  |
| Georgian         | `ka` | `GE` (new)         | Georgian (`Geor`), LTR          | `one, other`            | `other / one / other / other / other` | `,` / `NBSP`    | `1 234 567,89`   | `5%`    | `GEL` (`1234,50 ₾`)     | `decimalPoint('ka') === false` (`,`); date `13 ოქტ. 2026`; unicameral script (no uppercase/lowercase); `ka: 'Geor'` already in `NON_LATIN_SCRIPTS`.                                  |
| Belarusian       | `be` | `BY` (new)         | Cyrillic (`ў і`), LTR           | `one, few, many, other` | `many / one / other / few / many`     | `,` / `NBSP`    | `1 234 567,89`   | `5 %`   | `BYN` (`1234,50 Br`)    | `decimalPoint('be') === false` (`,`); date `13 кас 2026`; `be` **0 takes `many`** (`exactOneProblems` not triggered, check `few`/`many` agreement); lexical separation from `ru.md`. |
| Bosnian          | `bs` | `BA` (new)         | Latin (`č ć đ š ž`), LTR        | `one, few, other`       | `other / one / other / few / other`   | `,` / `.`       | `1.234.567,89`   | `5%`    | `BAM` (`1.234,50 KM`)   | `decimalPoint('bs') === false` (`,`); date `13. okt 2026.`; Ijekavian standard, distinct vocabulary from `hr.md` & `sr-Latn.md`.                                                     |
| Macedonian       | `mk` | `MK` (new)         | Cyrillic (`ѓ ќ љ њ џ ѕ ј`), LTR | `one, other`            | `other / one / other / other / other` | `,` / `.`       | `1.234.567,89`   | `5 %`   | `MKD` (`1.234,50 ден.`) | `decimalPoint('mk') === false` (`,`); date `13 окт. 2026 г.`; standard notice.                                                                                                       |
| Turkmen          | `tk` | `TM` (new)         | Latin (`ä ç ň ö ş ü ý ž`), LTR  | `one, other`            | `other / one / other / other / other` | `,` / `NBSP`    | `1 234 567,89`   | `5 %`   | `TMT` (`1 234,50 TMT`)  | `decimalPoint('tk') === false` (`,`); date `13 okt 2026`; `plainNotice: true`.                                                                                                       |
| Mongolian        | `mn` | `MN` (new)         | Cyrillic (`ө ү`), LTR           | `one, other`            | `other / one / other / other / other` | `.` / `,`       | `1,234,567.89`   | `5%`    | `MNT` (`₮ 1,234.50`)    | `decimalPoint('mn') === true` (`.`); date `2026 оны 10-р сарын 13`; check `₮` and Cyrillic `ө`/`ү` rendering on Linux CI.                                                            |
| Kyrgyz           | `ky` | `KG` (new)         | Cyrillic (`ң ө ү`), LTR         | `one, other`            | `other / one / other / other / other` | `,` / `NBSP`    | `1 234 567,89`   | `5%`    | `KGS` (`1 234,50 сом`)  | `decimalPoint('ky') === false` (`,`); date `2026-ж. 13-окт.`; `plainNotice: true`.                                                                                                   |

---

## 2. Fonts, CSS, and E2E Image Audit

1. **`@fontsource-variable/lora` CSS `unicode-range` verification:**
   - The `latin`, `latin-ext`, `cyrillic`, and `cyrillic-ext` `@font-face` blocks in `node_modules/@fontsource-variable/lora/index.css` declare coverage for all special letters of **`ms`**, **`nb`** (`æ ø å`), **`tk`** (`ä ç ň ö ş ü ý ž`), **`bs`** (`č ć đ š ž`), **`be`** (`ў і`), **`mk`** (`ѓ ќ љ њ џ ѕ ј`), **`mn`** (`ө ү`), and **`ky`** (`ң ө ү`).
   - During Phase 0 / Linux CI `og-images`, verify actual glyph coverage in the `.woff2` binary for `tk` (`ň`/`ý`), `mn`/`ky` (`ө`/`ү`/`ң`), and `mk` (`ѓ`/`ќ`/`ѕ`) — if any glyph triggers mid-word fallback, add its codepoints to `'Noto Serif Fill'` in [`client/styles.scss`](../client/styles.scss).
2. **Georgian (`ka`) requires explicit Phase 0 setup:**
   - `Lora` does **not** cover Georgian (`U+10D0–U+10F0`).
   - Add `'ka': "'Noto Serif Georgian', 'Sylfaen', 'Noto Sans Georgian', 'Segoe UI'"` to `$gc-script-fonts` in [`client/styles.scss`](../client/styles.scss) and preserve `NotoSerifGeorgian|NotoSansGeorgian` in [`scripts/test-e2e-linux.Dockerfile`](../scripts/test-e2e-linux.Dockerfile).
3. **`scripts/locale-fallback.mjs`:**
   - In Phase 0, add format locales (`ms-SG`, `nb-NO`, `ka-GE`, `be-BY`, `bs-BA`, `mk-MK`, `tk-TM`, `mn-MN`, `ky-KG`) to `FORMAT_LOCALES` and verify Chromium/WebKit parity.

---

## 3. Proofing Dictionary & Ceramics Sourcing Map

All 9 languages are registered in [`scripts/proof/dictionaries.json`](../scripts/proof/dictionaries.json) and can be fetched ahead of translation via `npm run proof:dicts -- --language ms,tk,mn,ky,nb,ka,be,bs,mk`:

| Code | Hunspell Source                   | LanguageTool | Primary Reference / Ceramics Sources to Open in Phase 0                                                                      |
| :--- | :-------------------------------- | :----------- | :--------------------------------------------------------------------------------------------------------------------------- |
| `ms` | `wooorm/dictionaries` (`ms`)      | —            | Dewan Bahasa dan Pustaka (PRPM `prpm.dbp.gov.my`), Malaysia DOSH USECHH & Food Regulations, MY pottery studios.              |
| `nb` | `wooorm/dictionaries` (`nb`)      | —            | Språkrådet / Bokmålsordboka, Norwegian ceramics suppliers (e.g., Keramikkverksted / Clay), Arbeidstilsynet & Mattilsynet.    |
| `ka` | `wooorm/dictionaries` (`ka`)      | —            | Georgian National Academy explanatory & technical dictionaries, Georgian Arts & Culture Center / ceramics texts.             |
| `be` | `wooorm/dictionaries` (`be`)      | `be-BY`      | National Academy of Sciences of Belarus (`slounik.org` / `skarnik.by`), Belarusian chemistry/materials terminology.          |
| `bs` | `wooorm/dictionaries` (`bs`)      | —            | Institut za jezik UNSA / Bosnian technical standards, BH ceramics/chemistry sources (separated from `hr.md` / `sr-Latn.md`). |
| `mk` | `wooorm/dictionaries` (`mk`)      | —            | Digital Dictionary of the Macedonian Language (`drmj.eu`), Macedonian occupational safety & food-contact regulations.        |
| `tk` | `wooorm/dictionaries` (`tk`)      | —            | Turkmen Academy dictionaries, Turkmen ceramic/chemistry terminology (verify Latin 1999 orthography `ä ç ň ö ş ü ý ž`).       |
| `mn` | `wooorm/dictionaries` (`mn`)      | —            | Mongolian Academy of Sciences dictionary (`toli.query.mn`), Mongolian chemistry/geology & ceramics terms.                    |
| `ky` | `LibreOffice/dictionaries` (`ky`) | —            | Kyrgyz-Russian/English scientific & technical dictionaries (`el-sozduk.kg`), Kyrgyz chemistry/ceramics terminology.          |
