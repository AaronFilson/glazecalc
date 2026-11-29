# Round 15b Regions Research Dossier (`UA`, `IL`, `AM`, `IQ`, `IR`, `SY`)

Researched and independently double-checked on **2026-11-29**. **No production files in `lib/regions/` or `safety/en.json` were modified** — adding new region prose changes English sources and awaits owner review before running `npm run i18n:sources`.

## Summary Matrix

| Code | Name    | Languages             | Picker Group               | Currency | Default Firing | Library | Emergency                           | Poison Line                        | Silica Limit (8h TWA)                                         | Food Contact                              | Candidate Shops (needs direct site check) |
| ---- | ------- | --------------------- | -------------------------- | -------- | -------------- | ------- | ----------------------------------- | ---------------------------------- | ------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `UA` | Ukraine | `['uk']`              | `europe`                   | `UAH`    | `temperature`  | `EU`    | `112`, `103`, `101`, `102`          | None confirmed for public calls    | MoH Order No. 1192: `1 mg/m³` (>70% SiO₂) `secondary/extract` | MoH Order No. 2373 (Directive 84/500/EEC) | `prokeramiku.com`, `ceramist.com.ua`      |
| `IL` | Israel  | `['he', 'ar']`        | `middle-east-north-africa` | `ILS`    | `orton`        | `US`    | `101`, `100`, `102`                 | `04-7771900` (Rambam, 24/7, free)  | 1984 Harmful Dust Regs Sch. 1: `0.1 mg/m³` respirable quartz  | SI 1003 (`חלק 1.1` / `1.2`, ISO 6486)     | `minerco.co.il` (Netanya), `hasipor.com`  |
| `AM` | Armenia | `['hy']`              | `middle-east-north-africa` | `AMD`    | `temperature`  | `EU`    | `911`, `112`, `103`, `101`, `102`   | Muratsan Hospital `82-82` (verify) | MoH SanPiN N 2.2.5-004-10: `1 mg/m³` resp. / `3 mg/m³` total  | EAEU TR CU 021/2011 + Armenian decree     | None confirmed for raw materials          |
| `IQ` | Iraq    | `['ar', 'ckb', 'ku']` | `middle-east-north-africa` | `IQD`    | `temperature`  | `US`    | `122`, `104`, `115` (`911` Federal) | None confirmed                     | No national silica limit confirmed                            | COSQC (IQS conformity framework; verify)  | None confirmed                            |
| `IR` | Iran    | `['fa', 'ckb']`       | `middle-east-north-africa` | `IRR`    | `temperature`  | `US`    | `115`, `110`, `125` (`112` mobile)  | DPIC `190` / `1490` (verify hours) | `0.025 mg/m³` respirable quartz (MoHME) `secondary`           | ISIRI 3081 / 3082 (ISO 6486 alignment)    | `tooskawood.ir`, `ceramosstore.com`       |
| `SY` | Syria   | `['ar', 'ku']`        | `middle-east-north-africa` | `SYP`    | `temperature`  | `US`    | `110`, `112`, `113`                 | None confirmed                     | No national silica limit confirmed                            | No food-contact numeric law verified      | None confirmed                            |

> **Sourcing discipline applied in the verification pass:** Only official government/centre facts directly confirmed in official sources are marked `verified` below. Search-engine summaries for decrees hosted behind redirects or PDF/HTML statutes without reading the exact clause word-for-word are marked `extract` or `secondary`, and ceramic supply shops found via search are listed strictly as **candidates needing direct product-page verification** (for pack sizes in kg, exact SKU strings, and `Status`) before shipping in `lib/regions/suppliers.js`.

---

## 1. Ukraine (`UA`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'UA'`, `name`: `'Ukraine'`, `languages`: `['uk']`, `eu`: `false`, `currency`: `'UAH'`, `cones`: `'temperature'`, `library`: `'EU'` (European material suppliers dominate `prokeramiku.com` such as Goerg & Schneider, Witgert, Colorobbia, Botz), `density`: `'sg'`.
  - Group in `lib/regions/groups.js`: `'europe'`.
  - Verified Node `Intl.NumberFormat('uk-UA')`: `latn`, `1\u00a0234\u00a0567,89`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - `112` — Unified Emergency Helpline (`dsns.gov.ua`, State Emergency Service / MIA Ukraine; verified).
  - `103` — Emergency Medical Assistance (`moz.gov.ua`; verified).
  - `101` — Fire and Rescue (`dsns.gov.ua`; verified).
  - `102` — Police (`mvs.gov.ua`; verified).
  - _Poison line:_ No confirmed nationwide 24/7 public poison control hotline. Note for context (do not list as a national poison hotline): Okhmatdyt's pediatric intoxication unit in Kyiv (`moz.gov.ua`, Mon–Fri general hospital inquiry `+380 (67) 216 40 96`) suffered missile damage in July 2024; MoH public contact center is `0 800 60 20 19` (`moz.gov.ua`), which is a ministry inquiry line rather than an acute poison helpline.
  - _Ministries:_ Ministry of Health (`https://moz.gov.ua`), State Emergency Service (`https://dsns.gov.ua`), State Labour Service (`https://dsp.gov.ua`).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Regulation: MoH Ukraine Order No. 1192 of 2024-07-09 («Про затвердження державних медико-санітарних нормативів допустимого вмісту хімічних і біологічних речовин у повітрі робочої зони», registered Ministry of Justice 2024-07-24 No. 1107/42452; `moz.gov.ua`).
  - Values found in summaries (`extract` — read exact PDF/Rada annex before `status: 'verified'`): crystalline silicon dioxide CAS `14808-60-7` **ГДК 1 mg/m³** (`>70%` free SiO₂), **2 mg/m³** (`10–70%`), **4 mg/m³** (`2–10%`), Hazard Class 3, fibrogenic action (`Ф`).
  - Agency: Державна служба України з питань праці (State Labour Service of Ukraine), `https://dsp.gov.ua`.
- **Ceramic food contact (`lib/regions/food.js`):**
  - Regulation: MoH Ukraine Order No. 2373 of 2022-12-29 («Про затвердження Вимог до виробів з кераміки, призначених для контакту з харчовими продуктами», registered Ministry of Justice 2023-01-12 No. 71/39127; `moz.gov.ua`), explicitly harmonizing EU Directive 84/500/EEC.
  - Confirmed limits across all 3 categories (`status: 'extract'` pending direct reading of `zakon.rada.gov.ua` full text):
    - Category 1 (flatware / depth `<= 25 mm`): **0.8 mg/dm²** Pb, **0.07 mg/dm²** Cd.
    - Category 2 (fillable depth `> 25 mm`): **4.0 mg/L** Pb, **0.3 mg/L** Cd.
    - Category 3 (cooking ware; packaging & storage `> 3 L`): **1.5 mg/L** Pb, **0.1 mg/L** Cd.
- **Candidate shops (needs direct page visit for pack sizes & SKUs):**
  - `prokeramiku.com` («Все для кераміки») — sells clays/porcelains (`SIO-2`, `Witgert`, `Goerg & Schneider`), glazes, frits, oxides, pigments, cones.
  - `ceramist.com.ua` («Кераміст») — industrial/studio raw materials, kaolins, clays, frits, glazes, kiln supplies (raw silica/feldspar pages not indexed in Google summary — inspect site directly).
  - `stasenko.com.ua` — glaze powders and pigments (`extract`).

---

## 2. Israel (`IL`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'IL'`, `name`: `'Israel'`, `languages`: `['he', 'ar']`, `eu`: `false`, `currency`: `'ILS'`, `cones`: `'orton'` (Israeli ceramic suppliers/studios widely use Orton cones alongside °C; confirm before go-live), `library`: `'US'`, `density`: `'sg'`.
  - Group: `'middle-east-north-africa'`.
  - Verified Node `Intl.NumberFormat('he-IL')`: `latn`, `1,234,567.89`. (`ar-IL` uses `arab` in ICU unless region `IL` keeps default per `ar`).
- **Emergency & poison (`lib/regions/safety.js`):**
  - `101` — Magen David Adom / Ambulance (`oref.org.il`, `gov.il`; verified). SMS/WhatsApp for deaf/hard of hearing: `052-7000101` (`oref.org.il`).
  - `100` — Police (`gov.il`, `oref.org.il`; verified).
  - `102` — Fire and Rescue (`gov.il`, `oref.org.il`; verified).
  - **Poison line:** **Israel Poison Information Center (`המרכז הארצי למידע בהרעלות`)** at Rambam Health Care Campus, Haifa (branch of Ministry of Health): **`04-7771900`** (international `+972-4-7771900`, `24/7, free`, public + clinicians; `rambam.org.il`; verified).
  - _Ministry:_ Ministry of Health (`https://www.gov.il/en/departments/ministry_of_health`), MoH info `*5400` (`health.gov.il`).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Regulation: `תקנות הבטיחות בעבודה (גיהות תעסוקתית ובריאות הציבור והעובדים באבק מזיק), התשמ"ד–1984`, Schedule 1 (first confirmed via Wikisource text + OSH Israel `osh.org.il`).
  - _Verification catch:_ Regulation 1's `0.1` figure refers to asbestos (`0.1 סיב/סמ״ק`); **Schedule 1** specifies **8h TWA `0.1 mg/m³`** (`0.1 מ״ג/מ״ק`) for **respirable crystalline silica (`<7 µm`)** and **`0.3 mg/m³`** for total airborne crystalline silica dust.
  - Agency: Occupational Safety and Health Administration, Ministry of Labor (`https://www.gov.il/en/departments/units/administrative_for_safety_and_occupational_health`), IIOSH (`https://www.osh.org.il`).
- **Ceramic food contact (`lib/regions/food.js`):**
  - Mandatory Official Standard **SI 1003 (`ת"י 1003`)**, Parts `1.1` (test methods) and `1.2` (limits), aligned with **ISO 6486** (`sii.org.il`, `gov.il`).
  - Numerical limits reported as aligned with ISO 6486 (`0.8 mg/dm²` Pb flatware, `4.0 mg/L` / `1.5 mg/L` hollowware/cooking ware) — mark `status: 'secondary'` / `'extract'` unless the locked SII Hebrew PDF table is directly purchased/read.
- **Candidate shops (needs direct page visit for pack sizes & SKUs):**
  - `minerco.co.il` (Minerco Ltd. / מינרקו, Netanya) — confirmed via search to stock **kaolin, potash & soda feldspar, silica/quartz, and metal oxides** as well as clay bodies and glazes. Needs direct site check for exact pack weights (`1 kg`, `5 kg`, `25 kg`) and exact Hebrew SKU names.
  - `hasipor.com` (HaSipor, Modi'in) — commercial glazes, casting slips, clay bodies (`hasipor.com`).

---

## 3. Armenia (`AM`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'AM'`, `name`: `'Armenia'`, `languages`: `['hy']`, `eu`: `false`, `currency`: `'AMD'`, `cones`: `'temperature'`, `library`: `'EU'` (or check local imported clay sources; European ceramics imports), `density`: `'sg'`.
  - Group: `'middle-east-north-africa'`.
  - Verified Node `Intl.NumberFormat('hy-AM')`: `latn`, `1\u00a0234\u00a0567,89`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - `911` and `112` — Unified Emergency / Rescue Service, Ministry of Internal Affairs (`mia.gov.am`; verified).
  - `103` — Ambulance (`e-gov.am`; verified).
  - `101` — Fire and Rescue; `102` — Police (`104` gas).
  - **Poison line:** Muratsan University Hospital Complex, Clinic of Toxicology and Pediatric Reanimatology (`muratsan.am`) operates a **24-hour Intoxication Information Hotline: `82-82`** (short Yerevan / national service number seen on `muratsan.am`; verify dialing format from mobile networks before enabling `tel:` link -> mark `status: 'extract'` pending direct verification on `muratsan.am`).
  - _Ministries:_ Ministry of Health (`https://www.moh.am`), Ministry of Internal Affairs (`https://mia.gov.am`).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Regulation: Order of the Minister of Health of RA **N 2.2.5-004-10** («Կազմակերպությունների աշխատատեղերում աշխատանքային գոտու օդում քիմիական նյութերի սահմանային թույլատրելի կոնցենտրացիաները», `arlis.am`).
  - Values reported (`extract`, confirm exact table columns on `arlis.am`): crystalline SiO₂ `>70%` **3 mg/m³ (total) / 1 mg/m³ (respirable)**; `10–70%` **6 mg/m³ (total) / 2 mg/m³ (respirable)**.
- **Ceramic food contact (`lib/regions/food.js`):**
  - EAEU **TR CU 021/2011** («О безопасности пищевой продукции») + Armenian Government Technical Regulation on food-contact materials (`arlis.am`, Table 3 for ceramics/glassware). Numeric migration figures were not printed verbatim in the `arlis.am` summary, so treat as `extract` until the exact Table 3 rows on `arlis.am` are read directly.
- **Candidate shops:** None confirmed for raw ceramic powders (`feldspar`, `kaolin`, `silica`, `oxides`) in Armenia — studio/production ceramics (`fatato.am`, `ceramazart.com`, `lia-ceramics.am` tiles) were found instead. Keep `suppliers.js` empty for `AM` until a raw-material shop is verified.

---

## 4. Iraq (`IQ`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'IQ'`, `name`: `'Iraq'`, `languages`: `['ar', 'ckb', 'ku']`, `eu`: `false`, `currency`: `'IQD'`, `cones`: `'temperature'`, `library`: `'US'`, `density`: `'sg'`.
  - Group: `'middle-east-north-africa'`.
  - Verified Node `Intl`: `ar-IQ` & `ckb-IQ` -> `arab` (`١٬٢٣٤٬٥٦٧٫٨٩`); `ku-IQ` -> `latn` (`1,234,567.89`).
- **Emergency & poison (`lib/regions/safety.js`):**
  - `122` — Ambulance / Health Emergency (`moh.gov.iq`, `help.krd`; verified across Federal Iraq and Kurdistan Region).
  - `104` — Police; `115` — Fire / Civil Defense (`help.krd` + ITU/emergency listings; Federal Iraq has also piloted `911`).
  - _Poison line:_ None confirmed nationwide (`WHO` notes chemical safety & toxicology coordinated through hospitals / MoH Iraq). Leave `poison: []`.
  - _Ministries:_ Federal Ministry of Health (`https://moh.gov.iq`), Ministry of Interior (`https://moi.gov.iq`), KRG portal (`https://www.krg.org`).
- **Workplace silica & food contact:**
  - No national crystalline silica OEL confirmed (`noLimit` / leave unconfirmed).
  - Standard body: **COSQC** (Central Organization for Standardization and Quality Control, `https://mop.gov.iq/`, Law No. 54 of 1979); search references mention `IQS` food-contact conformity (e.g., `IQS 1854` unverified), so leave `food` unconfirmed until an exact `IQS` standard document is read directly.
- **Candidate shops:** None confirmed.

---

## 5. Iran (`IR`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'IR'`, `name`: `'Iran'`, `languages`: `['fa', 'ckb']`, `eu`: `false`, `currency`: `'IRR'`, `cones`: `'temperature'`, `library`: `'US'`, `density`: `'sg'`.
  - Group: `'middle-east-north-africa'`.
  - Verified Node `Intl`: `fa-IR` -> `arabext` (`۱٬۲۳۴٬۵۶۷٫۸۹`), `ckb-IR` -> `arab` (`١٬٢٣٤٬٥٦٧٫٨٩`). (Note: `fa` is planned for Round 16.)
- **Emergency & poison (`lib/regions/safety.js`):**
  - `115` — Ambulance / Medical Emergency (`Emergency Organization`).
  - `110` — Police; `125` — Fire (`112` mobile emergency).
  - **Poison line:** **Drug & Poison Information Center (DPIC, مرکز اطلاع‌رسانی داروها و سموم)** under Iran FDA / MOHME (`https://fda.gov.ir`, `https://behdasht.gov.ir`): national hotlines **`190`** and **`1490`** (`behdasht.gov.ir` / medical university portals confirm `190`/`1490` handle acute poisoning guidance as well as drug inquiries; confirm exact 24/7 operating hours & IVR prompt number on `fda.gov.ir` before marking `verified`).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Respirable crystalline silica **OEL-TWA: `0.025 mg/m³`** (MOHME Center for Environmental and Occupational Health, aligned with ACGIH TLV — cited across multiple Iranian peer-reviewed occupational health papers on `nih.gov`; mark `status: 'secondary'` until MOHME's published OEL booklet URL is read directly).
- **Ceramic food contact (`lib/regions/food.js`):**
  - Iranian National Standards **ISIRI 3081** (test methods) & **ISIRI 3082** (permissible migration limits for lead and cadmium, harmonized with ISO 6486) — mark `status: 'extract'` until official INSO (`inso.gov.ir`) PDF table values (`<1.1 L` vs `>=1.1 L` vs `2.0 / 1.0 mg/L` vs `0.8 mg/dm²`) are read verbatim.
- **Candidate shops (needs direct page visit for pack sizes & SKUs):**
  - `tooskawood.ir` — pottery clay bodies (ball clay, kaolin, chamotte), ceramic chemistry/raw materials (`feldspar`, `silica`, `kaolin`, `oxides`), brushing glazes.
  - `ceramosstore.com` (`سراموس`, Isfahan) — raw ceramic clay bodies, slips, glazes.
  - `markethonar.ir` — clays, glazes, kiln supplies.

---

## 6. Syria (`SY`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'SY'`, `name`: `'Syria'`, `languages`: `['ar', 'ku']`, `eu`: `false`, `currency`: `'SYP'`, `cones`: `'temperature'`, `library`: `'US'`, `density`: `'sg'`.
  - Group: `'middle-east-north-africa'`.
  - Verified Node `Intl`: `ar-SY` -> `arab` (`١٬٢٣٤٬٥٦٧٫٨٩`), `ku-SY` -> `latn` (`1.234.567,89`).
- **Emergency & poison (`lib/regions/safety.js`):**
  - `110` — Ambulance / Ministry of Health hotline (`sana.sy`).
  - `112` — Police (`113` — Fire Brigade).
  - _Poison line:_ None confirmed (WHO EMRO notes acute poisoning is handled through public hospital emergency departments under the Ministry of Health). Leave `poison: []`.
- **Workplace silica, food contact & shops:**
  - No national silica OEL, verified SSMO ceramic migration numbers, or online raw-material shops confirmed.

---

## Draft JS Snippets (Hold Until Owner Approval & `npm run i18n:sources`)

> **Important:** Only `UA`, `IL`, `AM`, `IQ`, `IR`, `SY` entries in `lib/regions/index.js` and `lib/regions/groups.js` require zero new `regions/en.json` prose keys if `safety.js` / `workplace.js` / `food.js` notes reuse existing English patterns or omit unverified lines. Any new regulatory note string added to `safety.js` / `workplace.js` / `food.js` MUST be reviewed against `scripts/i18n-sources.mjs` and translated across all live + Round 15 languages.

```js
// Candidate lib/regions/index.js entries (after owner verification of defaults):
region('UA', 'Ukraine', ['uk'], false, { cones: 'temperature', library: 'EU', currency: 'UAH' }),
region('IL', 'Israel', ['he', 'ar'], false, { cones: 'orton', library: 'US', currency: 'ILS' }),
region('AM', 'Armenia', ['hy'], false, { cones: 'temperature', library: 'EU', currency: 'AMD' }),
region('IQ', 'Iraq', ['ar', 'ckb', 'ku'], false, { cones: 'temperature', library: 'US', currency: 'IQD' }),
region('IR', 'Iran', ['fa', 'ckb'], false, { cones: 'temperature', library: 'US', currency: 'IRR' }),
region('SY', 'Syria', ['ar', 'ku'], false, { cones: 'temperature', library: 'US', currency: 'SYP' }),
```
