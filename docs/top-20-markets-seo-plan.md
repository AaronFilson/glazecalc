# Top-20 Markets SEO & Localization Plan

Roadmap for applying the Japan (`ja`) Search Console audit, local-terminology SEO alignment, famous-glaze/material localization, and community outreach playbook to the **next 20 largest pottery and glaze-chemistry markets** after Japan.

Grounded in live 90-day Google Search Console data for `sc-domain:glazecalcapp.com` (`2026-09-07` to `2026-12-06`), verified supplier catalogues in `lib/regions/suppliers.js`, translation style sheets in `docs/translations/`, and the adversarial review lessons from Round 19's Japan work (PR #238).

---

## 1. Live Search Console Baseline Findings (Outside Japan)

1. **Missing Seger & reverse-calculation (`Target & Solve`) terminology across major locales:**
   - **Hispanic Latin America (`es-419`, `514+` impressions across `MX`/`AR`/`CL`/`CO`/`EC`):** `meta.description` and several `meta.*` strings say `fórmula unitaria (UMF)` without `fórmula Seger`, even though Latin American potters search both.
   - **Simplified Chinese (`zh-Hans`):** `meta.description` and `site/zh-Hans.json` say `釉式（UMF）` without `塞格式` / `塞格尔式`.
   - **Vietnamese (`vi`, `9.1%` CTR at pos `2.9`):** `site/vi.json` `landing.lead` omits `công thức Seger`.
   - **English (`en`, `1,589` impressions across `US`/`UK`/`AU`/`CA`, `0.69%` CTR):** `en.json` `meta.description` omits `Seger formula` (Commonwealth/UK/AU usage) and target-to-recipe solving, and almost all 105 languages omit reverse calculation from `meta.description` and `landing.lead`.
   - **South Korea (`ko`, `361` KR impressions):** Live queries cluster heavily around `유약 배합 비율 계산(기)` (`청자 유약 배합 비율 계산`, `도자기 유약 배합 비율 계산`, `백자 유약 배합 비율 계산`), which `ko.json` `meta.description` did not explicitly pair with `제게르식(제겔식, UMF)` and `역산`.
2. **Crawl-budget bottleneck (`Discovered - currently not indexed`) across the 24,466-URL sitemap:**
   - Out of `233` public pages per non-English language, live GSC shows active impressions on only `2` pages in `/ko/`, `4` in `/zh-Hant/`, `3` in `/sv/`, `3` in `/tr/`, `2` in `/nl/`, `1` in `/vi/`, `1` in `/pl/`, and few in `/pt-BR/` (causing Brazilian searchers to be served English `/cones` or `/pt-PT/`).
   - Flagship localized famous-glaze pages such as `/zh-Hant/famous-glazes/longquan-celadon` (`URL is unknown to Google`), `/es-419/famous-glazes/talavera-poblana` (`Discovered - currently not indexed`), and `/de/famous-glazes/seger-porcelain` (`Discovered - currently not indexed`) need localized internal anchor links and post-deploy GSC URL Inspection submission.
3. **Famous-glaze ware/town names vs. glaze names:**
   - Just as `志野` / `織部` needed `志野釉` / `織部釉` in `ja`, several markets name the ware or town rather than the glaze (`龍泉青瓷` → `龍泉青瓷釉` in `zh-Hant`/`zh-Hans`; `İznik` → `İznik sırrı` / `İznik çini sırrı` in `tr`; `สังคโลก` → `เคลือบสังคโลก` in `th`; `Vidriado de porcelana de Seger` → `Esmalte de porcelana de Seger` in `es-419`).
4. **Raw English internal links & trade-plus-generic material names:**
   - Several localized `reference/*.json` (`bandHighSummary`) and `teaching-glaze-calculation/*.md` files kept raw English `<silica>Silica</silica>`, `[Whiting]`, `[Silica]`, or `[Fukushima Feldspar]` links.
   - Live Mexican queries (`caolin epk` — `17` impressions at pos `7.4`, `0` clicks) land on `/es-419/materials/epk-kaolin`, where trade+generic material names remain English outside the 39 generic entries in `data/material-names.json`.

---

## 2. The Next 20 Largest Markets (Ranked by GSC Traction + Studio Ceramics TAM)

| Rank | Market                                           | Locale(s)            | Live 90d GSC Baseline                                                 | Local Formula & Search Terms to Pair                                                                | Flagship Glazes, Materials & Supplier Hooks                                                                       |
| ---: | ------------------------------------------------ | -------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    1 | **United States & Canada**                       | `en` (`US`, `CA`)    | `1,166` impr, `10` clicks (`0.86%` CTR, pos `15.0`)                   | `UMF`, `unity molecular formula`, `target UMF to recipe`, `Stull chart`, `cone 06/04/6/10`          | `albany-slip`, `Custer Spar`, `EPK Kaolin`, `OM-4 Ball Clay`, `Alberta Slip`, `Ferro Frit 3134/3124`              |
|    2 | **Brazil**                                       | `pt-BR`              | `584` impr (`#2` country), `3` clicks (`0.51%` CTR)                   | `fórmula de Seger (UMF)`, `formular esmaltes cerâmicos`, `cálculo inverso`, `gráfico de Stull`      | `porcelanato-matte`, `Minas Gerais Spodumene-Albite Pegmatite`, Arte Brasil Cerâmica (_caulim, calcita, quartzo_) |
|    3 | **Hispanic Latin America** (`MX`,`AR`,`CL`,`CO`) | `es-419`             | `514+` impr, `5` clicks (`~1.0%` CTR), `25` `/es-419/` pages          | Add `fórmula Seger` beside `fórmula unitaria (UMF)`, `cálculo inverso`, `gráfico de Stull`          | `talavera-poblana`, `Caolín EPK`, `Frita 3134`, CeramiColor (`MX`) / Cezart (`AR`) / La Casa del Ceramista (`CL`) |
|    4 | **South Korea**                                  | `ko`                 | `361` impr (`#4` country), `12` clicks (`3.3%` CTR, pos `5.6`)        | `도자기 유약 배합 비율 계산`, `제게르식(제겔식, UMF)`, `역산`, `스털 차트`, `SK 콘 / 오튼 콘`       | `Korean Kaolin`, `shino`/`oribe`/`longquan-celadon` (`시노유`, `오리베유`, `청자유`), 중앙도재 / 클레이어 aliases |
|    5 | **Taiwan & Hong Kong**                           | `zh-Hant`            | `328` impr, `13` clicks (`#2` non-EN clicks, pos `6.3`)               | `塞格式（UMF）`, `釉藥配方網站`, `釉藥學`, `中英文術語對照`, `由目標塞格式反推釉方`                 | `longquan-celadon` (`龍泉青瓷釉`), `shino`/`oribe` (`志野釉`/`織部釉`), `益田長石`/`福島長石`, 太麟 / 釉藥堂      |
|    6 | **DACH (`DE`, `AT`, `CH`)**                      | `de`                 | `295` impr, `6` clicks (`/de/` pos `4.7`, `1.35%` CTR)                | `Segerformel (UMF)`, `Glasurrechner`, `Rückrechnung`, `Stull-Diagramm`, strict `Orton`/`Seger`/`SK` | `seger-porcelain`, `Kalifeldspat K 11`, `Natronfeldspat LF 90`, `Zettlitzer Kaolin`, Carl Jäger / Keramik-Kraft   |
|    7 | **United Kingdom & Ireland**                     | `en` (`UK`, `IE`)    | `256` impr, `1` click (`0.39%` CTR, pos `19.1`)                       | `Seger formula` + `UMF`, UK terms (_china clay, cornish stone, whiting, calcined flint_)            | Potclays (`3426`, `2263`), Potterycrafts (`P3296`, `P2953`), Valentine Clays, Bath Potters / CTM                  |
|    8 | **India**                                        | `en`, `hi`           | `294` impr, `2` clicks (`0.68%` CTR); `65` impr on `/hi/`             | `Seger formula / UMF`, `सेगर सूत्र (UMF)`, Indian raw-material & cone terms                            | `jaipur-blue-pottery`, `Jaipur Soda-Lime Glass Cullet`, `Walker BA340 (India)`                                    |
|    9 | **Nordics (`SE`, `DK`, `FI`, `NO`)**             | `sv`,`da`,`fi`,`nb`  | `694` combined impr (`"segerformel"` pos `4` in SE; `3` `/sv/` pages) | `Segerformel` (`sv`/`da`/`nb`), `Segerin kaava` (`fi`), reverse calculation, `kägeltabell`          | `Forshammar Feldspar (Sweden)`, `FFF Feldspar K7-60 (Finland)`, Cerama / Cebex, Round 19 `nb` kickstart           |
|   10 | **France, Wallonia & Francophone**               | `fr`                 | `230+` impr, `4+` clicks (pos `10.7`)                                 | `formule de Seger / formule molaire (UMF)`, `calcul d'émail`, `formule vers recette`, `Stull`       | `Ceradel FP325`, `Feldspath mixte 64`, `Kaolinor 1C (Arvor)`, Solargil / Céram Décor                              |
|   11 | **Netherlands & Flanders**                       | `nl`                 | `220+` impr, `7` clicks (`2` `/nl/` pages active)                     | `Segerformule (UMF)`, `glazuurberekening`, `omrekenen naar recept`, `kegeltabel`                    | `Keramikos` frits (`32.21`, `32.22`, `15.10`, `10.05`), Silex / Colpaert                                          |
|   12 | **Australia & New Zealand**                      | `en` (`AU`, `NZ`)    | `193+` impr, `0` clicks (pos `7.9`)                                   | `UMF & Seger formula`, AU/NZ terms (_Eckalite, NZ Halloysite, silica 200#, Walker frits_)           | `New Zealand Halloysite`, `Ball Clay CA1/CA2`, `Clay Ceram`, `Potash Feldspar K200`, `Walker BA280/BA340`         |
|   13 | **Spain & Portugal**                             | `es`, `pt-PT`        | `227` impr (`129` ES + `98` PT), `5` clicks (`2` `/pt-PT/` pages)     | `fórmula de Seger (UMF)`, `formulación de esmaltes / cálculo de vidrados`, `Stull`                  | `Prodesco` (`Feldespato potásico M`, `Pegmatita`, `Caolín Nacional Superfino`), `ICE 10`                          |
|   14 | **Central Europe (`CZ`, `SK`, `PL`, `HU`)**      | `cs`,`sk`,`pl`,`hu`  | `396` combined impr (`1` `/pl/` & `1` `/sk/` page active)             | `Segerův vzorec` (`cs`), `Segerov vzorec` (`sk`), `wzór Segera` (`pl`), `Seger-képlet` (`hu`)       | `Zettlitz Kaolin (Sedlec Ia)`, Keramické centrum (`cs`), BP Kerámia (`hu`), ASP Wrocław (`pl`)                    |
|   15 | **Italy**                                        | `it`                 | `157` impr, `7` clicks (`4.5%` CTR, avg pos `19.1`)                   | `formula di Seger (UMF)`, `calcolo smalti ceramici / cristalline`, `tabella coni`                   | `Feldspato potassico (Sila Argille)`, Faenza / Deruta / Montelupo suppliers                                       |
|   16 | **Türkiye**                                      | `tr`                 | `144` impr, `6` clicks (`"seger formülü"` pos `9`; `3` `/tr/` pages)  | `Seger formülü (UMF)`, `seramik sır hesaplama`, `hedef formülden reçete`, `pirometrik koni`         | `iznik` (`İznik sırı` / `İznik çini sırı`), `Ulexite (Etimine)` & `Colemanite` (Eti Maden boron)                  |
|   17 | **Mainland China, Singapore & Malaysia**         | `zh-Hans`, `ms`      | Early Google (`MY` `16.7%` CTR) + Bing/Baidu IndexNow upside          | Add `塞格式 / 塞格尔式` beside `釉式（UMF）`, `釉方反推`, `斯图尔图`, `化学组成`                    | `longquan-celadon` (`龙泉青瓷釉`), Jingdezhen / Dehua shop aliases, Round 19 `ms` indexing                        |
|   18 | **Southeast Asia (`ID`, `VN`, `TH`, `PH`)**      | `id`,`vi`,`th`,`fil` | `309+` combined impr (`1` `/vi/` page at pos `2.9`, `6` `/id/` pages) | `formula Seger` (`id`), `công thức Seger` (`vi`), `สูตรเซเกอร์` (`th`), `pormula ng Seger` (`fil`)    | `ababi-basalt-glaze` (`id`), `bat-trang-men-ran` (`vi`), `sawankhalok-celadon` (`th`), `pinatubo-volcanic-ash`    |
|   19 | **Arabic World & Iran**                          | `ar`, `fa`           | `50+` `/ar/` impr + Maghreb/Levant queries                            | `صيغة سيجر / قاعدة سيكر (UMF)` (`ar`), `فرمول سگر / زگر (UMF)` (`fa`), reverse calc                 | `egyptian-faience` (`ar`), `kashan-turquoise` (`fa`), RTL bidi prose verification                                 |
|   20 | **Russian- & Ukrainian-Speaking Market**         | `ru`, `uk`           | Google + Yandex/Bing IndexNow studio market                           | `формула Зегера (UMF)`, `расчёт / пересчёт глазури` (`ru`), `розрахунок поливи` (`uk`)              | `gzhel-porcelain`, _полевой шпат, каолин, молотый кварц, мел, диаграмма Сталла_                                   |

---

## 3. Phase 0 — Platform Prerequisites (Build Once)

Already shipped in Round 19 (PR #238) for all 105 languages:

- Compact per-glaze localized `materialNames` in `scripts/famous-glazes.mjs` + `FamousGlazePage` + `scripts/indexnow.mjs`.
- Concise `localizedMaterialShortName` in `client/app/shared/material-label.ts` + `MaterialInfoPage` running prose (keeping `<h1>`, `<caption>`, breadcrumbs, `<title>`, `<meta>`, and JSON-LD bilingual).

Additional one-time prerequisites for the 20-market rollout:

1. **Expand `KNOWN_GLAZE_TERMS` in `client/app/i18n/titles.ts`:** Add Thai (`เคลือบ`), Vietnamese (`\bmen\b`), Indonesian (`\bglasir\b`), Hindi (`ग्लेज़`), and Bengali (`গ্লেজ`) with unit tests in `client/app/i18n/titles.spec.ts` so localized glaze names never stutter in `<title>` or `<meta>`.
2. **Add `scripts/gsc-market-audit.mjs`:** Reusable read-only CLI querying Search Console `searchAnalytics/query` and `urlInspection/index:inspect` by `--lang`, `--country`, and `--inspect` so every wave begins with empirical GSC data in seconds.
3. **Catalog follow-up (separate `lib/catalog` PR):** Populate `region` tags for the 12 regional materials added in the Top-20 Famous Glazes expansion (`Lampang Kaolin`, `Bangka Kaolin`, `Ababi Basalt`, `Tro trấu`, `Mount Pinatubo Volcanic Ash`, `Jaipur Glass Cullet`, etc.) and evaluate localized aliases for high-impression trade+generic materials (`EPK Kaolin`, `OM-4 Ball Clay`, `Zettlitz Kaolin`).

---

## 4. Repeatable 6-Step Per-Market Workflow & 7 Adversarial Review Gates

Execute markets in waves of 4–5 languages per PR:

1. **GSC + Native Terminology & Supplier Research:** Run `node scripts/gsc-market-audit.mjs`, read `docs/translations/<code>.md`, and inspect shop bag names in `lib/regions/suppliers.js`.
2. **Metadata & Landing Copy Alignment:** Update `client/public/i18n/<code>.json`, `site/<code>.json`, `reference/<code>.json`, and `guides/<code>.json` to pair local Seger terms (and spelling variants) with `UMF`, reverse calculation (`Target & Solve`), Stull chart, and oxide analysis terminology.
3. **Famous Glazes, Material Bag Aliases & Internal Links:** Audit `data/famous-glazes/*.json`, append real shop-bag synonyms to `data/material-names.json`, and localize any raw English anchor text in `reference/<code>.json` (`band*Summary`) and `guides/teaching-glaze-calculation/<code>.md`.
4. **Mandatory 7-Point Adversarial Review (Learned from Japan):**
   - **Gate 1 — Glossary & Cone-Series Separation:** Cross-check against `docs/translations/<code>.md`; never equate Orton cones, German `Segerkegel`, and Japanese `SK` (JIS R 8101) cones.
   - **Gate 2 — English Fingerprint & OG Image Hash Isolation:** Never touch `en.json` / `*/en.*` during non-English waves; never touch `site/<code>.json` `landing.heading` without regenerating `scripts/og-images.mjs`.
   - **Gate 3 — Exact Figure/Unit/Placeholder Parity & Length Caps:** Keep every digit (`6`, `022`), unit (`°C`, `°F`), placeholder, and tag identical to English; keep non-skipped `meta.*` `<= 155` codepoints (`<= 160` hard check).
   - **Gate 4 — `{{en: ...}}` Token Ordering & Markdown Flanking:** Place native parentheticals _before_ `{{en: ...}}` so `"Show English terms"` never renders adjacent `) (` brackets; keep CJK punctuation outside `**...**`.
   - **Gate 5 — Register, Punctuation & Script Purity:** Follow each style sheet's register (`Sie`/`tú`/`você`/`합쇼체`/`您`), punctuation, and script checks (`no Hanja` in `ko`, `no 硅/Simplified` in `zh-Hant`, `ی/ک` in `fa`).
   - **Gate 6 — Title Deduplication Check:** Verify `cleanFamousTitle` and `cleanFamousDescription` never repeat glaze words (`유 유약`, `釉釉`, `sırı sırı`).
   - **Gate 7 — Cross-Locale SSR Prerender Check:** Prerender `en` + all wave locales (+ `ar` whenever shared code changes) with `0` fallbacks and inspect rendered HTML.
5. **GSC Indexing Shortlist & Outreach Drafts:** Record unindexed flagship URLs and native outreach notes in `docs/seo-outreach-and-gsc-checklist.md`.
6. **Full Verification Gate:** `node scripts/material-i18n.mjs && node scripts/famous-glazes.mjs`, `npm run check:i18n`, `node scripts/proof/run.mjs --language <codes> --tier 1` & `--tier 2` (`T2:clean`), `npm run format:check`, `npm run typecheck`, `npm run lint`, `npm run test:client`, targeted server Mocha (`pages_tests.ts`, `famous_glazes_tests.ts`, `indexnow_tests.ts`, `i18n_proof_tests.ts`), and multi-locale `scripts/prerender.mjs`.

---

## 5. 4-Wave Rollout Schedule

| Wave        | Markets & Locales                                                       | Status      | Rationale                                                                                                                         |
| ----------- | ----------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Wave 1**  | `pt-BR`, `es-419`, `ko`, `zh-Hant`, `de` (`2,082+` live 90d impr)       | Done        | Highest non-English impression volume; fixes missing `Seger` in `es-419` and unindexed flagship glazes; zero EN fingerprint churn |
| **Wave 2**  | `es`, `fr`, `it`, `tr`, `zh-Hans` (`656+` live 90d impr)                | In progress | Major European & East Asian studio markets; pairs `塞格式` in `zh-Hans`, fixes `it` register & `tr`/`fr` title boundaries         |
| **Wave 2b** | `sv`, `da`, `fi`, `nb`, `nl`, `pt-PT` (`1,012+` live 90d impr)          | Planned     | High-intent Nordic, Benelux & Portuguese Seger-tradition studio markets with verified suppliers in `lib/regions/suppliers.js`     |
| **Wave 3**  | Dedicated `en` (`US`/`CA`, `UK`/`IE`, `AU`/`NZ`) + `hi` (`1,883+` impr) | Planned     | Isolates English source edits (`en.json` / `site/en.json`) into one controlled fingerprint-sync wave                              |
| **Wave 4**  | `cs`,`sk`,`pl`,`hu`, `ms`, `id`,`vi`,`th`,`fil`, `ar`,`fa`, `ru`,`uk`   | Planned     | Captures Central Europe, `vi` (`công thức Seger`), SE Asia, MENA RTL, and CIS/Yandex                                              |
