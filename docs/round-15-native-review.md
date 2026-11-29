# Round 15 Native-Reading Review Packet & Go-Live Readiness Summary

Status on branch `round15a`: all 13 Round 15 languages (`8` in Round 15a + `5` in Round 15b) are translated, fingerprinted, and `live: false, reference: false` in `lib/regions/languages.js`. None have been flipped live yet pending Linux CI verification and native-speaker checks below.

---

## 1. Go-Live Readiness Summary (13 Languages)

> **Important [`docs/translations/process/go-live.mjs`](translations/process/go-live.mjs) note:**
> Running `go-live.mjs <code>` flips `live: true` in `lib/regions/languages.js`, normalizes `client/public/i18n/account/<code>.json` (`settings.density.sg.example`), copies `mail/*.json` from `GLAZECALC_SCRATCH`, and updates fingerprints. It **does not** set `reference: true` — remember to add `reference: true` alongside `live: true` in `lib/regions/languages.js` when promoting any language live (the Round 15 check is `live === reference`). Also note that every Round 15 `account/<code>.json` currently stores `"SG 1.45"`, which `go-live.mjs` strips/replaces as shown in the dry-run column below.

| Code      | Language            | Wave | Script / Dir   | Special Flags       | Home Regions (`lib/regions/index.js`) | `Native check` Hits | Current `density.sg.example` | `go-live.mjs --dry` Normalized Value | Current State             |
| --------- | ------------------- | ---- | -------------- | ------------------- | ------------------------------------- | ------------------: | ---------------------------- | ------------------------------------ | ------------------------- |
| `fil`     | Filipino            | 15a  | Latin / LTR    | —                   | `PH`                                  |                  12 | `SG 1.45`                    | `1.45`                               | `live: false, ref: false` |
| `xh`      | Xhosa               | 15a  | Latin / LTR    | `plainNotice: true` | `ZA`                                  |                  20 | `SG 1.45`                    | `specific gravity (SG) 1.45`         | `live: false, ref: false` |
| `as`      | Assamese            | 15a  | Assamese / LTR | `textDigits: true`  | `IN`                                  |                   6 | `SG 1.45`                    | `SG 1.45`                            | `live: false, ref: false` |
| `pa-Arab` | Punjabi (Shahmukhi) | 15a  | Arabic / RTL   | —                   | `PK`                                  |                 224 | `SG 1.45`                    | `1.45`                               | `live: false, ref: false` |
| `sd`      | Sindhi              | 15a  | Arabic / RTL   | —                   | `PK`                                  |                 296 | `SG 1.45`                    | `1.45`                               | `live: false, ref: false` |
| `ceb`     | Cebuano             | 15a  | Latin / LTR    | —                   | `PH`                                  |                  91 | `SG 1.45`                    | `SG 1.45`                            | `live: false, ref: false` |
| `rw`      | Kinyarwanda         | 15a  | Latin / LTR    | `plainNotice: true` | `RW`                                  |                   2 | `SG 1.45`                    | `1,45`                               | `live: false, ref: false` |
| `sn`      | Shona               | 15a  | Latin / LTR    | `plainNotice: true` | `ZW`                                  |                 101 | `SG 1.45`                    | `specific gravity (SG) 1.45`         | `live: false, ref: false` |
| `uk`      | Ukrainian           | 15b  | Cyrillic / LTR | —                   | `UA`                                  |                 108 | `SG 1.45`                    | `1,45`                               | `live: false, ref: false` |
| `he`      | Hebrew              | 15b  | Hebrew / RTL   | —                   | `IL`                                  |                 104 | `SG 1.45`                    | `1,45`                               | `live: false, ref: false` |
| `hy`      | Armenian            | 15b  | Armenian / LTR | —                   | `AM`                                  |                 133 | `SG 1.45`                    | `1,45`                               | `live: false, ref: false` |
| `ku`      | Kurmanji Kurdish    | 15b  | Latin / LTR    | —                   | `TR`, `IQ`, `SY`                      |                 209 | `SG 1.45`                    | `1,45`                               | `live: false, ref: false` |
| `ckb`     | Sorani Kurdish      | 15b  | Arabic / RTL   | `textDigits: true`  | `IQ`, `IR`                            |                 222 | `SG 1.45`                    | `1.45`                               | `live: false, ref: false` |

`go-live.mjs --dry` verification across all 13 codes exited `0` with `{}` fingerprint diffs and `0 files would change`.

---

## 2. Native Reviewer Instructions

For each language before flipping `live: true` / `reference: true`, ask a native-reading potter or editor to check three layers in priority order:

1. **Safety & Poison Wording (Highest Priority):**
   - `client/public/i18n/safety/<code>.json` (emergency & poison-control notices, workplace RCS limits, food-contact lead/cadmium warnings).
   - `client/public/i18n/guides/home-safety/<code>.md` and `client/public/i18n/guides/safe-mixing/<code>.md` (dust, respirator vs medical mask, lead `PbO` vs verbal "lead", cadmium, kiln fumes, disposal).
   - Verify that workplace-limit comparators (`at most`, `less than`, `at least`) match natural legal/safety phrasing rather than ambiguous idioms.
2. **Flagged `Native check` Chemistry & Ceramics Rows:**
   - Start with the items in Section 3 below for that language (every row in `docs/translations/<code>.md` marked `Native check`, where studio/supplier sources were unavailable or thin).
   - Confirm whether `Seger` vs `Unity` (`UMF`), `glaze` loanword vs craft term, cone names (`guide`/`firing`/`guard`), and metal names (`lead`, `copper`, `cobalt`, `iron`, `zinc`, `barium`) read naturally to practicing potters without confusing pottery terms with food/paint/metalworking words.
3. **UI Chrome, RTL/Bidi, & Density Example:**
   - Check core action verbs (`Save`, `Delete`, `Cancel`, `Compare`, `Settings`) in `client/public/i18n/<code>.json` and `client/public/i18n/account/<code>.json`.
   - For RTL (`pa-Arab`, `sd`, `he`, `ckb`) and non-Latin scripts (`as`, `uk`, `hy`), check mixed English/formula tokens (`UMF`, `SiO₂`, `Al₂O₃`, `PbO`, `SG`, `Orton`) and `settings.density.sg.example` (`client/public/i18n/account/<code>.json`) after `go-live.mjs` normalization.

---

## 3. Per-Language `Native check` Inventory

Counts reflect lines matching `Native check` in each translation sheet (`docs/translations/<code>.md`). Languages with `<= 20` hits list every hit inline; higher-count languages list prioritized highlights and exact line numbers in the sheet.

### Small Inventories (Full Inline List, `<= 20` Hits)

#### `rw` — Kinyarwanda (`2` hits in [`docs/translations/rw.md`](translations/rw.md))

- **L7:** "best guesses for a native potter (Native check). Nothing here is a Rwandan regulation."
- **L107:** "(no source read: Native check)."

#### `as` — Assamese (`6` hits in [`docs/translations/as.md`](translations/as.md))

- **L47:** Imperative button verbs (Save, Print, Compare): exact verbs are **Native check** (no Assamese software style guide read).
- **L84:** Sentence-end punctuation: Assamese danda `।` vs Bengali danda (**Native check and owner's choice**).
- **L106:** Plurals and counters with glaze terms and loanword counts (**Native check** for each plural).
- **L121:** Comparison wording for cone "lower": **no source for the Assamese wording**, native-check row.
- **L144:** Firing/studio terminology row: both words are native-check rows.
- **L171:** **No source** for either Assamese word: both are native-check rows, shown in English until checked.

#### `fil` — Filipino (`12` hits in [`docs/translations/fil.md`](translations/fil.md))

- **L5:** Overview of thin ceramics sources; priority checks flagged: `pagpapaputok` (firing), focus-verb buttons, "one number hotter/cooler", legal comparators (`at most`, `less than`, `at least`), and register.
- **L23:** **Firing** — `pagpapaputok` (Tagalog Wikipedia) also covers firing a gun; keeps `load` in English (**Native check**).
- **L24:** **Register** — focus verb `I-` for buttons (`I-save`, `I-print`), with `Burahin` and `Kanselahin`; not verified against Google/Microsoft Filipino style guides (**Native check**).
- **L26:** **Legal wording** — `hindi hihigit sa` (at most), `mas mababa sa` (less than), `hindi bababa sa` (at least) not verified against official DOLE Filipino texts (**Native check**).
- **L32:** Impersonal / focus-verb address (`ikaw` only in guides, never buttons/errors/labels; **Native check**).
- **L72:** `"isang numero na mas mainit"` / `"isang numero na mas malamig"` (one number hotter/cooler; no source read, **Native check**).
- **L80:** Neutral pronouns (`siya` / `sila`, never `ikaw`/`kayo` for a potter's sex; **Native check** on remaining pronoun choices).
- **L94:** Legal silica comparators (`hindi hihigit sa` / `hindi lalampas sa` vs `mas mababa sa` / `hindi bababa sa`); `"binding"` kept in English (**Native check**).
- **L240:** `firing, fire (verb), load` → `pagpapaputok` (firing) + show English for verb `fire`, `load`, `loading` (**Native check**).
- **L345:** `respirable crystalline silica (RCS)` → **show English** (DOLE Rule 1070 read in English; **Native check**).
- **L426:** Account / Google / Apple help terms kept as **show English** (**Native check** before go-live).
- **L441:** `password` → `password` (**Native check**: kept as English spelling).

#### `xh` — Xhosa (`20` hits in [`docs/translations/xh.md`](translations/xh.md))

- **L17:** Owner's rule for unsourced terms (`plainNotice: true`, **Native check**).
- **L32:** Singular / button verb forms (**Native check**).
- **L42:** Unread PDFs / Greater Dictionary of isiXhosa / Xhosa SDS sources (**Native check**).
- **L48:** Unsourced software imperative and singular forms (**Native check**).
- **L53:** UI verbs kept **show English** until checked (`Save`, `Delete`, `Cancel`, `Settings`; **Native check**).
- **L59:** Ongoing actions in present continuous (**Native check**).
- **L64:** Noun class prefixes on English loans (_i-UMF_, _i-kiln_), agreement, and joined vs hyphenated spelling (**Native check**).
- **L67:** Language name capitalization (`isiXhosa`) and related rules (**Native check**).
- **L74:** Dates and 24-hour clock (`20:00`) formatting (**Native check**).
- **L84:** Numeral concord with noun classes (**Native check**).
- **L87:** Cones: loan **i-cone** with Orton (`"i-cone 6"`, Seger/SK never converted; **Native check**).
- **L96:** Feature names and guide titles kept **show English** until checked (**Native check**).
- **L114:** **i-kiln** with English `"kiln"` gloss at first use (**Native check**).
- **L122:** Unsoftened warning strength in every safety warning (**Native check**).
- **L170:** `boron (B₂O₃)` → `ibhoron (boron)` (**Native check**).
- **L171:** `potash (K₂O)` → `ipotaziyam (potassium)`; potash **show English** (**Native check**).
- **L173:** `lithium (Li₂O)` → `ilithium (lithium)` (**Native check**).
- **L174:** `calcium, lime (CaO)` → `ikhalsiyam (calcium)`; lime **show English** (**Native check**).
- **L175:** `magnesium, magnesia (MgO)` → `imagneziyam (magnesium)` (**Native check**).
- **L216:** `ware (pot, piece)` → `imbiza (pot)` (plural `iimbiza`); ware **show English** (**Native check**).

### Larger Inventories (Prioritized Highlights & Line References)

#### `ceb` — Cebuano (`91` hits in [`docs/translations/ceb.md`](translations/ceb.md))

- **Safety & legal wording:** **L27** (imperative safety phrases: `Salaa ang glaze kaduha`, `Gamita ang respirator`, `Ayaw pagginhawa sa abog`), **L118 & L471** (DOLE Rule 1070 Table 8a silica wording; `"binding"` unverified).
- **Core glaze & chemistry terms:** **L3** (overview & default **show English**), **L81–L82** (SK cones & `"usa ka numero nga mas init"` / `"mas bugnaw"`), **L87** (`unity molecular formula (UMF)` / `Seger`), **L126** (`palayok` / `kulon` vs clay bodies), **L144** (`glaze` kept English, not `pintura`/`enamel`), **L148** (`oksido`), **L163** (`tunaw nga glaze`), **L185–L207** (oxides & raw materials: `calcium; lime (CaO)`, `zinc oxide`, `hilaw nga materyales`, `kuwarts`).
- **Kilns, guides & UI:** **L28** (passive reader references), **L42** (sentence case: `Bug-at sa pagpaputok`), **L130** (`Giya` vs `manwal`), **L246** (`tiil` dry-footing), **L254–L255** (kilns kept English vs `pagpaputok` / `paputoka` / `karga`), **L278** (`vent`).

#### `sn` — Shona (`101` hits in [`docs/translations/sn.md`](translations/sn.md))

- **Safety & warnings:** **L62** (imperatives: `Shandisa mask yekudzivirira guruva`, `Musashandisa mvura yakawanda`), **L153** (`should` vs `must` separation), **L442, L447, L456, L463** (`guruva` dust, `mask yekuzvidzivirira guruva` vs ventilator, `mhute dzekiln` fumes, `chepfu` toxic vs `kukuvadza` harmful).
- **Core glaze & chemistry terms:** **L12** (sheet note on `No source` guesses), **L141** (`unity`), **L225, L233, L237, L243** (`glaze` class 9 loan, `unity`, `kuongorora kwemakemikari`, `glaze yakanyunguduka`), **L270, L273** (`lead (PbO)`, `zvinhu zvekugadzira glaze`).
- **Kilns & UI:** **L198, L321, L334, L339, L350** (`glaze firing`, `kiln` glossed `chitofu chekupisa dongo` at first use, cones, `cone offset`), **L384, L507, L522, L573** (`defect`, `Tsiva lead`, `sefa` filter verb, `region` vs `nyika`).

#### `he` — Hebrew (`104` hits in [`docs/translations/he.md`](translations/he.md))

- **Priority studio terminology:** **L3** (scope & Minerco/Wikipedia/Rambam sources), **L87** (`נוסחת יוניטי (UMF)` vs `נוסחת זגר (UMF)` preference), **L109** (`כבשן` vs colloquial `תנור קרמיקה`), **L127–L136** (`מייצב`, `יוניטי (אחדות)`, `יחס סיליקה לאלומינה`, `איזון מתכים`, `אנליזת תחמוצות`).
- **Kilns, cones & UI:** **L224** (`צבעי תת-גלזורה (אנדרגלייז)`), **L239–L251** (self-supporting/large/small cones, `קונוס עד` witness cone, `שלישיית קונוסים`, guide/firing/guard cones, `היסט קונוס (Offset)`, `מפסק מכני Kiln-Sitter` & parts), **L260, L267, L270** (`היפוך קוורץ`, `Kiln wash`, Seger/Staffordshire/Bullers/Holdcroft), **L424** (`מפתח הגדרה`).

#### `uk` — Ukrainian (`108` hits in [`docs/translations/uk.md`](translations/uk.md))

- **Safety & standards gaps:** **L3 & L17** (MOH Order No. 2373 read; ДСанПіН workplace silica PDF and full ДСТУ ISO 6486 / ДСТУ EN 1388 & official UA poison line not reached).
- **Chemistry & materials:** **L82** (`формула Зегера (UMF)` vs `унітарна формула (UMF)`), **L106** (`фаянс`/`теракота` vs `кам’яна маса` stoneware, `каолін` never `Китай`), **L120–L131** (`склоутворювач`, `флюс (плавень)`, `стабілізатор`, `унітарність`, `співвідношення кремнезему до глинозему`, `баланс флюсів`, `оксидний аналіз`), **L219** (`підглазурна фарба`).
- **Kilns, cones & UI:** **L230–L244** (`полиця для печі (лещадка)`, cones, `контрольний конус`, `набір із трьох конусів`, guide/firing/guard cones, `зсув конуса`), **L426** (`ключ налаштування`).

#### `hy` — Armenian (`133` hits in [`docs/translations/hy.md`](translations/hy.md))

- **Standards & regional gaps:** **L3 & L13** (no online Armenian glaze-material catalogue; SARM/ՀՍՏ food-contact & silica full texts not reached; Armenian GHS/SDS not read; verify newly added `AM` emergency/poison-line data in `lib/regions/`).
- **Chemistry & materials:** **L78 & L86** (`պիրոմետրիկ կոնուս`, `Զեգերի բանաձև (UMF)` vs `Սեգերի բանաձև`), **L107** (`ֆրիտա` vs `հալանյութ`), **L130–L135, L158, L186** (`միավորային բանաձև`, silica-to-alumina ratio, `հալանյութերի հավասարակշռություն`, `օքսիդային վերլուծություն`, `ալյումինի օքսիդ (կավահող)`, `ֆրիտա`).
- **Kilns, cones & UI:** **L223, L234–L248** (`ենթաջնարակային ներկ`, `վառարանի դարակ`, cones & pack, `կոնուսի շեղում`), **L436** (Round 15b first-pass additions).

#### `ku` — Kurmanji Kurdish (`209` hits in [`docs/translations/ku.md`](translations/ku.md))

- **Register & priority choices:** **L3** (`TR` regulations anchored via `lib/regions/` + `tr.md`), **L25** (polite `hûn`/`we`; verify singular `Tomar bike` vs plural `Tomar bikin` button imperatives).
- **Core glaze & chemistry terms:** **L76, L84, L104–L105** (`konîya Orton`, `formula yekîtiyê (UMF)` / `Seger`, `glaze` loan vs `mîna`/`cîla`, `frît` vs `helîner`), **L121–L133, L156–L189** (`rûpûşa camî`, `analîza oksîdan`, `alûmîna`, `baryûm`, `çînko`, `risas (qurşûn, PbO)`, `kwartz`, `frît`, transition metals).
- **Kilns & additions:** **L245** (`kontrolker`), **L434+** (Round 15b first-pass additions, all marked `No source; Native check`).

#### `ckb` — Sorani Kurdish (`222` hits in [`docs/translations/ckb.md`](translations/ckb.md))

- **Sources & regional gaps:** **L3 & L12** (no online Sorani glaze-chemistry glossary; Hewlêr Academy print dictionaries & KRG school texts not reached; verify newly added `IQ`/`IR` data in `lib/regions/`).
- **Chemistry & materials:** **L81, L89, L110** (`قوچەکی پیرۆمەتری` / `Orton`, `فۆرمولای یەکێتی (UMF)` vs `فۆرمولای سێگەر`, `فریت` vs `توانەوەدەر / فلەکس`), **L126–L138** (`گڵەیز (شووشەبەند)`, `ئۆکساید`, silica-to-alumina ratio, `هاوسەنگیی توانەوەدەرەکان`, `شیکاریی ئۆکسایدەکان`), **L161–L189** (`ئەلومینا`, `باریۆم`, `زینک`, `قوڕقوشم (PbO)`, `ئاسن`, `کوارتز`, `فریت`).
- **Kilns & UI:** **L256** (`پیرۆمەتر؛ سێرمۆکەپڵ`), **L456** (`کۆدی دەستگەیشتن (تۆکنی دەستگەیشتن)؛ ئەپی بەستراو؛ گۆڕانکاریی چاوەڕوان`).

#### `pa-Arab` — Punjabi (Shahmukhi) (`224` hits in [`docs/translations/pa-Arab.md`](translations/pa-Arab.md))

- **Safety & guides:** **L11 & L149 & L171** (unsourced terms, `"ہدایت نامہ"` kiln manual distinction, respirator/mask wording), **L516** (`PK` emergency number `1122`).
- **Chemistry & oxides:** **L189–L214** (`گلیز` grammatical gender — never `روغن`/`لعاب`, `فلکس`, `یونٹی مالیکیولر فارمولا (UMF)`, `اپاک/شفاف/نیم شفاف/صاف`), **L225–L257** (`سلیکا`, `ایلومینا`, `چونا`/`کیلشیم`, `سیسہ` PbO vs English "Lead" setting, `لوہا`, `کیڈمیم`, `فرٹ`).
- **Firing & kilns:** **L290–L304, L344** (`بسکٹ` bisque vs cookie/food biscuit, `پیر (تلا)` foot, `ہلکی/درمیانی/تیز پکائی`, `بھٹی` kiln + `ہتھ دی بھٹی` manual kiln, `کُکی` cookie).

#### `sd` — Sindhi (`296` hits in [`docs/translations/sd.md`](translations/sd.md))

- **Safety & chemistry terms:** **L7, L128, L134** (no Sindhi ceramics sources; cone comparison wording never `سطح`/`اونچو`/`هيٺ`, Seger & oxide formulas kept), **L186–L199** (`گلیز` never `روغن`, `فلڪس`, `يونٽي مالیڪيولر فارمولا (UMF)`, `سليڪا ۽ ايلومينا جو تناسب`, `آڪسائيڊ جو تجزيو`).
- **Oxides & raw materials:** **L223–L263** (`سليڪا`, `ايلومينا`, `بيريم`, `زنڪ`, `سيسو` PbO, `لوهه`, `ٽن آڪسائيڊ`, `ٽائيٽينيم ڊائي آڪسائيڊ`, `آزاد سليڪا` free silica for dust warnings, `فرٽ`, colorants).
- **Firing & ware words:** **L337** (`ڪري روڪڻ` drop-and-hold), **L542** (`اسٽون ويئر` kept, not `پتھر` stone).

---

## 4. Linux CI & Go-Live Checklist

1. **Why Linux CI is needed before flipping live:**
   - Local macOS 12 blocks `npm run test:client` because the installed `sass-embedded-darwin-x64` binary requires a newer macOS SDK (`dyld` / native binary incompatibility), and the local Docker daemon (`/var/run/docker.sock`) is not running.
   - `scripts/test-e2e-linux.Dockerfile` was updated on `round15a` (`49aa8c93`) to include `SerifHebrew|SansHebrew|SerifArmenian|SansArmenian` fonts for Playwright / OG image rendering.
2. **Recommended pre-launch sequence:**
   - Push `round15a` and open a **draft PR** to trigger GitHub Actions Linux CI (`Client unit tests`, `og-images`, and `Browser tests (1/3..3/3)` plus server/lint/chemistry checks).
   - Inspect rendered `og-images` / Playwright snapshots (especially RTL `pa-Arab`, `sd`, `he`, `ckb`, plus `as`, `hy`, `uk`) for glyph coverage, text truncation, and bidi ordering.
   - Have native reviewers verify Section 2 & Section 3 items per language (can be staggered: low-flag `rw`, `as`, `fil`, `xh` first, then `ceb`, `sn`, `uk`, `he`, `hy`, and high-flag `ku`, `ckb`, `pa-Arab`, `sd`).
   - Run `go-live.mjs` one language at a time (without `--dry`) as each is approved, add `reference: true` alongside `live: true` in `lib/regions/languages.js`, and re-run `i18n-check`, fingerprints, and Linux CI.
