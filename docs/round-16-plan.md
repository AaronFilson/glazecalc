# Round 16 Plan (`ca`, `ru`, `fa`, `fa-AF`, `tg`, `ps`, `uz`, `kk`)

Branch: `round16-phase0` (branched off `round15a`).
Target scope: **8 languages** (`7` originally queued for Round 16 + Catalan `ca`, added per owner decision). All 8 languages remain `live: false, reference: false` until verified on Linux CI and native-checked.

---

## 1. Target Languages (8)

| Wave / Group        | Code    | Language | Home Region | Script / Dir     | CLDR Plurals                  | Sourcing Tier          |
| ------------------- | ------- | -------- | ----------- | ---------------- | ----------------------------- | ---------------------- |
| Anchored EU         | `ca`    | Catalan  | `ES` (live) | Latin, LTR       | `one`, `many`, `other`        | Well sourced           |
| EAEU / Slavonic     | `ru`    | Russian  | `RU` (new)  | Cyrillic, LTR    | `one`, `few`, `many`, `other` | Well sourced           |
| Persian             | `fa`    | Persian  | `IR` (15b)  | Perso-Arabic RTL | `one`, `other` (`=1`)         | Well sourced           |
| Central / S. Asia A | `fa-AF` | Dari     | `AF` (new)  | Perso-Arabic RTL | `one`, `other` (`=1`)         | Partial / `fa` base    |
| Central / S. Asia A | `ps`    | Pashto   | `AF` (new)  | Perso-Arabic RTL | `one`, `other`                | Partial / craft-only   |
| Central Asia        | `tg`    | Tajik    | `TJ` (new)  | Cyrillic, LTR    | `one`, `other`                | Partial / `ru`-bridged |
| Central Asia        | `uz`    | Uzbek    | `UZ` (new)  | Latin, LTR       | `one`, `other`                | Partial / `ru`-bridged |
| Central Asia        | `kk`    | Kazakh   | `KZ` (new)  | Cyrillic, LTR    | `one`, `other`                | Partial / `ru`-bridged |

---

## 2. Phase 0 Prerequisites (Before Translating Any Strings)

Learnings from the Round 15 process review showed that wiring regions in two passes or patching English source copy late multiplies rework across every locale. Phase 0 resolves every shared prerequisite up front:

1. **Owner Sign-Off on Region Choices & Status Tiers ([`docs/round-16-regions.md`](round-16-regions.md)):**
   - Resolve open choices for `RU`, `KZ`, `UZ`, `TJ`, `AF` (default material libraries under sanctions, Afghanistan emergency codes `119`/`102`/`101` vs `112`, `secondary` vs `extract` policy for EAEU/CIS silica and food limits).
   - Land `RU`, `AF`, `TJ`, `UZ`, `KZ` in `lib/regions/*` **plus** all new English `safety/*.json` and `regions/*.json` strings, and complete the 69-language + new Round 16 translation baseline for those keys before spawning translation waves.
2. **Font & CSS Audit Findings (Verified on `round16-phase0`):**
   - **Docker Linux E2E image ([`scripts/test-e2e-linux.Dockerfile`](../scripts/test-e2e-linux.Dockerfile#L33-L37)):** Already preserves `NotoNaskhArabic` and `NotoSansArabic`, which cover Persian/Dari (`fa`, `fa-AF`) and Pashto (`ps`) Perso-Arabic letters (`پ چ ژ گ ک ی ټ ډ ړ ږ ښ ګ ڼ ی ې ۍ ئ`). No Dockerfile package filter additions appear required unless `og-images` / Playwright checks show missing extended Cyrillic/Latin glyphs.
   - **Client CSS ([`client/styles.scss`](../client/styles.scss#L132-L208)):**
     - `$gc-script-fonts` (`client/styles.scss:132-164`) currently covers `'ar'`, `'ckb'`, `'sd'`, `'ur'`, `'pa-Arab'`, `'he'`, `'hy'`, Indian scripts, `'ja'`, `'zh-Hans'`, `'zh-Hant'`, `'ko'`, `'th'`, `'am'`. It **does not yet list `'fa'`, `'fa-AF'`, or `'ps'`** — Phase 0 must add all three (e.g., `'Noto Naskh Arabic', 'Segoe UI', 'Geeza Pro', 'Noto Sans Arabic', Tahoma` — checking glyph shapes on Linux CI) so Chrome/Playwright do not fall back outside the curated Arabic/Naskh stack.
     - `:is(:lang(ar), :lang(sd), :lang(ckb)):is(h1, h2, h3, h4) { line-height: 1.4; }` (`client/styles.scss:206`) **does not yet include `:lang(fa)`, `:lang(fa-AF)`, or `:lang(ps)`** — add them alongside `ar`/`sd`/`ckb`.
   - **Bundled Web Fonts (`@fontsource-variable/lora` vs `'Noto Serif Fill'`):**
     - `node_modules/@fontsource-variable/lora/index.css` declares `@font-face` `unicode-range` blocks covering `cyrillic` (`U+0400-045F, U+0490-0491, U+04B0-04B1`), `cyrillic-ext` (`U+0460-052F`), `latin` (`U+02BB-02BC` included), and `latin-ext` (`U+0100-02BA`, covering Catalan `ŀ`/`Ŀ`).
     - Because `@fontsource` CSS `unicode-range` descriptors do not guarantee every individual codepoint exists inside the binary `.woff2` (`fontTools` is not installed locally), **verify actual Linux Chromium / `og-images` rendering** for Tajik (`ӯ қ ғ ҳ ҷ ӣ`), Kazakh (`ә ғ қ ң ө ұ ү һ і`), Uzbek (`oʻ`/`gʻ` `U+02BB`), and Catalan (`l·l` / `ŀ`). If Lora lacks any glyph (falling back mid-word), add targeted codepoints to `'Noto Serif Fill'` (`@fontsource-variable/noto-serif`) in [`client/styles.scss`](../client/styles.scss#L66-L74) (just as Hausa/Igbo/Yoruba did).
   - **Prettier & ICU Rules:**
     - Ensure Uzbek `oʻ`/`gʻ` (`U+02BB`) vs apostrophe convention and Pashto/Persian digits (`arabext` runtime `DIGITS` + `textDigits: true`, ASCII `0–9` in source files, `=1` ICU branches for `fa` & `fa-AF`, `many` branch for `ca` & `ru`) are encoded in `scripts/i18n-check.mjs` tests and style sheets **before** translation starts.
3. **English Source & Chemistry Arithmetic Check:**
   - Re-verify all English source guides (`client/public/i18n/guides/*/*.md`) and new `safety`/`regions` keys for any typographic or arithmetic issues prior to translation so workers do not replicate a broken source value across languages.

---

## 3. Single Per-Language Definition of Done (No Tail Sweeps)

Every Round 16 language worker delivers all artifacts together in one cohesive unit before being marked complete:

1. **Style sheet (`docs/translations/<code>.md`)**: CLDR rules, terminology table, sources & `Native check` / `No source` tags.
2. **Core UI (`client/public/i18n/<code>.json`)**: All UI strings (respecting `=1`, `many`, `few`, `textDigits` / `decimalPoint` rules).
3. **Sub-namespaces**: `account/<code>.json` (including correct `settings.density.sg.example` convention), `chemistry/<code>.json`, `records/<code>.json`, `recipe/<code>.json`, `reference/<code>.json`, `famous/<code>.json`, `safety/<code>.json`, `regions/<code>.json`, `site/<code>.json`, `library/<code>.json`, `server/<code>.json`.
4. **All 6 guides**: `glazing-basics`, `making-a-glaze`, `safe-mixing`, `home-safety`, `firing`, `teaching-glaze-calculation` (`client/public/i18n/guides/<guide>/<code>.md` + `guides/<code>.json`).
5. **Email templates (`server/i18n/mail/<code>.json`)**: All account/OAuth/MFA email subjects and bodies (no tail pass later).
6. **Non-live registration & router prefix**: `lib/regions/languages.js` (`live: false, reference: false`), `lib/regions/index.js` home region binding, `client/index.html` `offered.concat(...)` non-live prefix list.
7. **Automated verification & safety back-translation**:
   - `scripts/i18n-fingerprints.mjs` updated (`check:i18n` exits `0`, `0` English-remaining UI/guide keys),
   - Blind back-translation review on `safety`, `regions`, `home-safety`, `safe-mixing`, and numeric/figure parity checks,
   - Touched files formatted with repository Prettier version (`3.10.1` once merged/rebased on `master`).
