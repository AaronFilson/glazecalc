# Round 16 Regions Research Dossier (`RU`, `KZ`, `UZ`, `TJ`, `AF`, plus `IR` & `ES` Checks)

Researched on **2026-11-29** for Round 16 Phase 0 on branch `round16-phase0`. **Nothing has been written to `lib/regions/*` yet** — unresolved regulatory/sanction choices are listed in Section 6 for owner sign-off before wiring code.

Status tags follow `docs/round-15b-regions.md`:

- **`verified`**: directly confirmed via primary official source / HTTP check in this session.
- **`secondary` / `extract`**: corroborated via legal databases (`consultant.ru`, `sudact.ru`, `zan.kz`, `lex.uz`, `nrm.uz`) or government summaries, but primary annex tables still need direct verbatim read before promoting.
- **omitted / unconfirmed**: insufficient or conflicting primary verification; omitted from `lib/regions/*` until directly checked.

---

## Summary Matrix (Proposed Phase 0 Baseline)

| Code | Name        | Languages         | Group    | Currency | Cones         | Library       | Emergency                               | Poison Line                             | Silica Limit (Workplace Air)                                     | Food Contact (Pb / Cd)                                       | Candidate Raw-Material Shops          |
| ---- | ----------- | ----------------- | -------- | -------- | ------------- | ------------- | --------------------------------------- | --------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------- |
| `RU` | Russia      | `['ru']`          | `europe` | `RUB`    | `temperature` | Owner (`EU`?) | `112`, `103` (`sklif.mos.ru` 200)       | `+7 (495) 628-16-87` FMBA (`secondary`) | `СанПиН 1.2.3685-21`: `3/1` (`>70%`), `6/2` (`10–70%`) `extract` | EAEU Decision 299 Table 3 (`0.8/0.07`..`0.5/0.05`) `extract` | `portalkeramiki.ru`, `breezecolor.ru` |
| `KZ` | Kazakhstan  | `['kk', 'ru']`    | `asia`   | `KZT`    | `temperature` | Owner (`EU`?) | `112`, `103` (note `101`/`102`/`104`)   | None confirmed (`[]`)                   | `ҚР ДСМ-70` App. 2 (`1–4 mg/m³` range) `extract`                 | EAEU Decision 299 Table 3 `extract`                          | None (`[]`; orders from RU / China)   |
| `UZ` | Uzbekistan  | `['uz', 'ru']`    | `asia`   | `UZS`    | `temperature` | `EU`          | `112`, `103` (`101`/`102`/`104`/`1050`) | None confirmed (`[]`)                   | `СанПиН РУз № 0294-11`: `1`/`2`/`4 mg/m³` `extract`              | Omitted (SanQvaN / `O'zDSt` table not read)                  | None (`[]`)                           |
| `TJ` | Tajikistan  | `['tg', 'ru']`    | `asia`   | `TJS`    | `temperature` | `EU`          | `112`, `103` (note `101`/`102`)         | None confirmed (`[]`)                   | Unconfirmed (`extract` legacy GOST/SanPiN)                       | Omitted (no Tajik table read)                                | None (`[]`)                           |
| `AF` | Afghanistan | `['fa-AF', 'ps']` | `asia`   | `AFN`    | `temperature` | Owner (`EU`?) | Needs owner choice (`119`/`102`/`112`)  | None confirmed (`[]`)                   | None confirmed (`{}` / unconfirmed)                              | Omitted (no verified ANSA table)                             | None (`[]`)                           |

---

## 1. Russia (`RU`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'RU'`, `name`: `'Russia'`, `languages`: `['ru']`, `eu`: `false`, `currency`: `'RUB'`, `cones`: `'temperature'`, `library`: `'EU'` or `'US'` (**owner decision needed** — like `IR`/`SY`/`BY`, US export/sanctions vs European suppliers used by Russian studios; e.g. EU materials dominate Russian ceramic supply catalogues alongside domestic Russian raw clays/kaolins), `density`: `'sg'`.
  - Group: `'europe'`.
  - Verified Node `Intl`: `ru-RU` -> `latn`, `1\u00a0234\u00a0567,89`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - `112` — Unified Emergency Response Number (`mos.ru` / `sechenov.ru`; free nationwide from mobile/landline).
  - `103` (landline `03`) — Ambulance / Emergency Medical Service (`sechenov.ru`). Direct severe acute poisoning care in Moscow routes via `103`/`112` to the **N.V. Sklifosovsky Research Institute for Emergency Medicine** (`https://sklif.mos.ru/`, HTTP `200` verified 2026-11-29).
  - **Poison hotline (`secondary`):** **Scientific & Practical Toxicological Center (НПТЦ ФМБА России / Rtiac)** 24/7 acute poisoning consultation line: **`+7 (495) 628-16-87`** (cited on `rtiac.ru` and `samu.ru`; direct HTTPS check to `https://rtiac.ru/` failed with `SSL_ERROR_SYSCALL`, so hold as `secondary` or `extract` until directly confirmed in a browser).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Regulation: **СанПиН 1.2.3685-21** («Гигиенические нормативы...», Table 2.1 «ПДК загрязняющих веществ в воздухе рабочей зоны», valid since 2021-03-01; `cntd.ru`, `sudact.ru`).
  - Values (`secondary` / `extract` — verify full Table 2.1 notes directly): crystalline SiO₂ (fibrogenic aerosol **АПФД**, Hazard Class 3):
    - **`>70%` free SiO₂**: **3 mg/m³ (ПДКм.р., max single) / 1 mg/m³ (ПДКсс, shift average)**.
    - **`10–70%` free SiO₂**: **6 mg/m³ (ПДКм.р.) / 2 mg/m³ (ПДКсс)**.
- **Ceramic food contact (`lib/regions/food.js`):**
  - EAEU **Decision of the Customs Union Commission No. 299** (2010-05-28, Chapter II Section 11 Table 3; `consultant.ru`) + test method **ГОСТ 25185-93** (4% acetic acid extraction; `meganorm.ru`):
    - Flatware (плоская посуда): **0.8 mg/dm²** Pb, **0.07 mg/dm²** Cd.
    - Small hollowware (`< 1.1 L`): **2.0 mg/L** Pb, **0.5 mg/L** Cd.
    - Large hollowware (`>= 1.1 L`): **1.0 mg/L** Pb, **0.25 mg/L** Cd.
    - Deep storage ware: **0.5 mg/L** Pb, **0.25 mg/L** Cd.
    - Cups & mugs / Cooking ware (тепловая обработка): **0.5 mg/L** Pb, **0.05 mg/L** Cd.
  - Hold as `extract` until checked against official `eaeunion.org` consolidated text (`TR CU 005/2011` / Decision 299 updates).
- **Candidate raw-material shops (inspect SKU pages & pack weights before adding to `suppliers.js`):**
  - `https://portalkeramiki.ru/` (HTTP `200` verified 2026-11-29; «Портал Керамики» / «6Конус», Moscow) — raw materials, glazes, pigments, ships within RU/EAEU.
  - `https://breezecolor.ru/` (HTTP `200` verified 2026-11-29; «БризКолор», St. Petersburg) — kaolin, frits, raw materials, ships to RU/KZ/BY/UZ.
  - Note: `https://ceramgzhel.ru/` timed out after 8s in automated check (`2026-11-29`); `лаборатория керамики`, `керамистам.ру` (`xn--80aannhoc1amk.xn--p1ai`), `mekryclay.ru` not yet directly HTTP-probed.

---

## 2. Kazakhstan (`KZ`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'KZ'`, `name`: `'Kazakhstan'`, `languages`: `['kk', 'ru']`, `eu`: `false`, `currency`: `'KZT'`, `cones`: `'temperature'`, `library`: `'EU'` or `'US'` (**owner decision**), `density`: `'sg'`.
  - Group: `'asia'`.
  - Verified Node `Intl`: `kk-KZ` -> `latn`, `1\u00a0234\u00a0567,89`; `ru-KZ` -> `latn`, `1\u00a0234\u00a0567,89`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - `112` — Unified Emergency Dispatch Service (Ministry of Emergency Situations).
  - `103` — Ambulance / Medical Emergency (`101` fire, `102` police, `104` gas; Kcell notes `9101`/`9102`/`9103` fallback prefixes on some imported phones).
  - _Poison line:_ None confirmed nationwide (`[]`).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Regulation: Order of the Minister of Health of RK **No. ҚР ДСМ-70** (2022-08-02).
  - **Verification catch (`ambient` vs `workplace`):** Ambient settlement air limits under `ҚР ДСМ-70` are `0.15/0.05 mg/m³` (`>70%` SiO₂) and `0.3/0.1 mg/m³` (`20–70%`) — **do not** confuse those ambient limits with workplace air. **Appendix 2** («ПДК вредных веществ в воздухе рабочей зоны») regulates **workplace zone** crystalline silica aerosols in the **`1–4 mg/m³`** range depending on free SiO₂ fraction. Hold as `extract` until the exact Appendix 2 rows on `adilet.zan.kz` / `zan.kz` are read directly.
- **Ceramic food contact (`lib/regions/food.js`):**
  - Subject to the same EAEU **Decision No. 299** (Chapter II Section 11 Table 3) limits listed under `RU` above (`extract` pending direct `eaeunion.org` check).
- **Candidate shops:** None verified locally in Kazakhstan (studios commonly order from Russian EAEU shops shipping to KZ or Chinese wholesale channels). Leave `suppliers.js` empty `[]`.

---

## 3. Uzbekistan (`UZ`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'UZ'`, `name`: `'Uzbekistan'`, `languages`: `['uz', 'ru']`, `eu`: `false`, `currency`: `'UZS'`, `cones`: `'temperature'`, `library`: `'EU'`, `density`: `'sg'`.
  - Group: `'asia'`.
  - Verified Node `Intl`: `uz-UZ` -> `latn`, `1\u00a0234\u00a0567,89`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - `112` — Unified emergency line.
  - `103` — Ambulance / Medical emergency (`101` fire, `102` police, `104` gas, `1050` Ministry of Emergency Situations rescue).
  - _Poison line:_ None confirmed standalone (`[]`; acute poisonings route via `103`/`112`).
- **Workplace silica (`lib/regions/workplace.js`):**
  - Regulation: **СанПиН РУз № 0294-11** («ПДК вредных веществ в воздухе рабочей зоны», `nrm.uz`, `lex.uz`):
    - **`>70%` free SiO₂**: **1 mg/m³** (shift/OEL, fibrogenic aerosol, Class 3).
    - **`10–70%` free SiO₂**: **2 mg/m³**.
    - **`2–10%` free SiO₂**: **4 mg/m³**.
  - Hold as `extract` until the `lex.uz` PDF/text annex is read verbatim (also check whether any newer `SanQvaN` superseded `0294-11`).
- **Ceramic food contact & shops:** No verified SanQvaN / `O'zDSt` Pb/Cd table or verified local raw-material shop confirmed; omit both (`[]` / unconfirmed).

---

## 4. Tajikistan (`TJ`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'TJ'`, `name`: `'Tajikistan'`, `languages`: `['tg', 'ru']`, `eu`: `false`, `currency`: `'TJS'`, `cones`: `'temperature'`, `library`: `'EU'`, `density`: `'sg'`.
  - Group: `'asia'`.
  - Verified Node `Intl`: `tg-TJ` -> `latn`, `1\u00a0234\u00a0567,89`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - `112` — Unified rescue/crisis line (KChS).
  - `103` (landline `03`) — Ambulance / Medical emergency (`101`/`01` fire, `102`/`02` police).
  - _Poison line:_ None confirmed standalone (`[]`; acute poisonings route via `103`).
- **Workplace silica, food contact & shops:** Legacy GOST / Tajik SanPiN frameworks regulate crystalline SiO₂ dust by free-silica percentage, but exact current statutory document numbers and numeric migration tables were not verified from primary Tajik portals. Hold silica/food omitted (`{}` / unconfirmed) and `suppliers.js` as `[]`.

---

## 5. Afghanistan (`AF`)

- **Picker & defaults (`lib/regions/index.js`, `groups.js`):**
  - `code`: `'AF'`, `name`: `'Afghanistan'`, `languages`: `['fa-AF', 'ps']`, `eu`: `false`, `currency`: `'AFN'`, `cones`: `'temperature'`, `library`: `'EU'` or `'US'` (**owner decision**), `density`: `'sg'`.
  - Group: `'asia'`.
  - Verified Node `Intl`: `fa-AF` & `ps-AF` -> `arabext`, `۱٬۲۳۴٬۵۶۷٫۸۹`.
- **Emergency & poison (`lib/regions/safety.js`):**
  - **Source discrepancy (needs owner verification before wiring):**
    - Ministry of Interior / UK FCDO & US travel/official digests cite **`119`** (Police / MOI national hotline), **`102`** (Ambulance, especially Kabul), and **`101`** (Fire).
    - Secondary international emergency aggregators (`saropa.com`, `consumers-protection.org`) list **`119`** (Police/Fire) and **`112`** (Ambulance).
  - _Poison line:_ None confirmed (`[]`; WHO/literature confirm acute poisonings go through general hospital emergency pathways).
- **Workplace silica, food contact & shops:** No national statutory crystalline silica OEL (`noLimit` / unconfirmed), no verified ANSA (`ansa.gov.af`) ceramic migration limits, and no confirmed raw-material online shop (`[]`).

---

## 6. Owner Decisions Needed Before Wiring `lib/regions/*` (Next Phase 0 Commit)

1. **Default Material Library (`library: 'EU' | 'US'`):**
   - Suggest `library: 'EU'` for `RU` (paralleling `IR`/`SY` under sanctions and matching European/Russian suppliers), `UZ`, `TJ`, and `AF`, and `library: 'EU'` (or `'US'`) for `KZ`. Confirm preference.
2. **Afghanistan (`AF`) Emergency Numbers:**
   - Use **`119`** (police), **`102`** (ambulance), **`101`** (fire) per UK/US government advisories & MOI, or also mention **`112`** in a note?
3. **Shipping Tier for EAEU / CIS Regulatory Limits (`RU`, `KZ`, `UZ`):**
   - `СанПиН 1.2.3685-21` (`RU`), `Decision No. 299` (`RU`/`KZ`), and `СанПиН № 0294-11` (`UZ`) are corroborated by multiple legal mirrors (`consultant.ru`, `sudact.ru`, `lex.uz`, `nrm.uz`), while direct PDF annex checks / `rtiac.ru` HTTPS failed in sandboxed curl. Should we wire these initially with `status: 'secondary'` / `'extract'` (as done for `UA` and `AM` in `lib/regions/`), or hold `KZ` Appendix 2 / `RU` poison line omitted until manually verified in a browser?
4. **Already Wired Regions (`ES`, `IR`):**
   - `ES` (`es`) is live in `lib/regions/index.js`; we will add `'ca'` alongside `'es'` when registering `ca`.
   - `IR` (`['fa', 'ckb']`) was wired in `9ba7901e`; confirm whether `IR`'s open manual checks (`fda.gov.ir` `190` IVR hours, `behdasht.gov.ir`, `tooskawood.ir`) block `fa` translation start or can wait until `fa` review/go-live.
