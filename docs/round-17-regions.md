# Round 17 Regions Research Dossier (`ET`, `MG`, `CD`, `CG` Assessment, `MM`, `KH`, `AZ`)

Researched on **2026-11-29** for Round 17 Phase 0 on branch `round17`. **Nothing has been written to `lib/regions/*` yet** — open regulatory, default-library, and scope choices are listed in Section 7 for owner sign-off before wiring code.

Status tags follow `docs/round-15b-regions.md` and `docs/round-16-regions.md`:

- **`verified`**: directly confirmed from primary official `.gov.*` / statutory / WHO / UK FCDO / France Diplomatie sources retrieved on `2026-11-29`.
- **`secondary` / `extract`**: corroborated via ITU, encyclopedic/news/WHO PDF summaries, or interstate standards without direct read of the primary national annex/directory page.
- **`omitted/unconfirmed`**: insufficient or conflicting primary verification; omitted from `shownFor` / `lib/regions/*` until directly verified.

---

## Summary Matrix (Proposed Phase 0 Baseline)

| Code | Name                       | Languages      | Group    | Currency (Decimals) | Cones         | Library                | Emergency                                                   | Poison Line                                                                  | Silica Limit (Workplace Air)                                         | Food Contact (Pb / Cd)                                                                | Raw-Material Shops |
| ---- | -------------------------- | -------------- | -------- | ------------------- | ------------- | ---------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------ |
| `ET` | Ethiopia                   | `['am', 'om']` | `africa` | `ETB` (2)           | `temperature` | `US`? (`KE`/`UG`/`RW`) | `991`, `939`, `907` (`911` ITU only)                        | None (`[]`; hosp. toxicology `+251 11 154 1746`)                             | Omitted (`MoLS` agency verified)                                     | Omitted (`ES ISO 6486` unconfirmed verbatim)                                          | `[]`               |
| `MG` | Madagascar                 | `['mg', 'fr']` | `africa` | `MGA` (**0**)       | `temperature` | `US`? vs `EU`?         | `117`, `118` (vs `124` ITU)                                 | None (`[]`)                                                                  | Omitted (`MTEFPLS` agency verified)                                  | Omitted (no `NMG` migration table found)                                              | `[]`               |
| `CD` | DR Congo                   | `['fr', 'ln']` | `africa` | `CDF` (2)           | `temperature` | `US`? vs `EU`?         | `112`, `118` (Kinshasa; `115` omitted)                      | None (`[]`)                                                                  | Omitted (Labour Code 2002 / 1972 dust order, no numeric OEL)         | Omitted (`OCC` / ISO 6486 not readable)                                               | `[]`               |
| `CG` | Rep. of the Congo _(eval)_ | `['fr', 'ln']` | `africa` | `XAF` (0)           | `temperature` | `US`? vs `EU`?         | `117`, `118` (`diplomatie.gouv.fr`)                         | None (`[]`)                                                                  | Omitted (general ventilation laws only)                              | Omitted                                                                               | `[]`               |
| `MM` | Myanmar                    | `['my']`       | `asia`   | `MMK` (**0**)       | `temperature` | `US`? vs `EU`?         | `192`, `191`, `199` (`verified`)                            | None (`[]`; NPCC numbers unconfirmed on `dmr.gov.mm`)                        | Omitted (OSHA Law 2019 / Factories Act, no numeric OEL)              | Omitted (no statutory `FDA`/`DRI` Pb/Cd table)                                        | `[]`               |
| `KH` | Cambodia                   | `['km']`       | `asia`   | `KHR` (2)           | `temperature` | `US` (`TH`/`VN`)       | `119`, `117`, `118` (`trc.gov.kh` `verified`; health `115`) | None (`[]`; WHO 2019 Calmette mobile lines unconfirmed on `calmette.gov.kh`) | Omitted (Prakas 125 ventilation, no numeric OEL)                     | Omitted (no published `CS` Pb/Cd table)                                               | `[]`               |
| `AZ` | Azerbaijan                 | `['az']`       | `asia`   | `AZN` (2)           | `temperature` | `EU` (`TR`/`AM`/`RU`)  | `112`, `103` (`101`/`102`/`104` FHN/MoH `verified`)         | None (`[]`; inpatient KTM Baku tox., no national hotline)                    | `DƏMX` agency verified; GOST `1/2/4` omitted pending `e-qanun` table | Omitted (`AQTA` No. 56 covers paper `0.003/0.002`, not ceramics; `AZSTAND` paywalled) | `[]`               |

---

## 1. Ethiopia (`ET`)

- **Impact on already-live Amharic (`am`):** Amharic (`am`) has been live since Round 10 without a home region (`server/test/regions_tests.ts:1981, 2127` currently explicitly assert `regionFor('ET') === undefined`). Adding `ET` gives `am` and new `om` their home region (`prerenderRegion('am')` -> `'ET'`, requiring `ETB` pricing / library fallback checks and explicit update of those two waiting-list assertions in `regions_tests.ts`).
- **Picker & defaults:** `code: 'ET'`, `name: 'Ethiopia'`, `languages: ['am', 'om']`, `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `currency: 'ETB'`, `library`: **`'US'`** candidate (matching `KE`, `UG`, `RW` and English material names in `docs/translations/am.md`; owner confirm), group `'africa'`. `FORMAT_LOCALES`: `'am-ET'`, `'om-ET'`.
- **Emergency & poison:**
  - `991` — Federal Police (`verified`: `https://www.federalpolice.gov.et/`, corroborated by `https://batu.gov.et/` & `diplomatie.gouv.fr`).
  - `939` — Fire & Disaster Risk Management (`verified`: `https://addisfire.gov.et/`, `https://batu.gov.et/`).
  - `907` — Ethiopian Red Cross Ambulance (`verified`: `https://redcrosseth.org/`, `https://batu.gov.et/`, `diplomatie.gouv.fr`).
  - `911` appears only in ITU/secondary aggregators (`omitted/unconfirmed` on `.gov.et`); `997` unconfirmed.
  - **Poison (`poison: []`):** WHO regional assessments confirm no standalone national public poison hotline exists in Ethiopia. St. Peter's Specialized Hospital (`https://kpsh.gov.et/`) lists a 24/7 Toxicology Center line `+251 11 154 1746` (`verified` hospital toxicology unit line, not a national poison control center); EPHI `8335` is general health inquiries.
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): `Ministry of Health`, `https://moh.gov.et/`.
  - Workplace (`agency` verified): **Ministry of Labor and Skills** (`MoLS`, `https://www.mols.gov.et/`). Labour Proclamation No. 1156/2019 and 2008 OSH Directive (`ilo.org` NATLEX) lack publicly readable statutory silica `mg/m³` PEL tables -> `silica` omitted.
  - Food (`omitted`): **ESA / EFDA** reference `ES ISO 6486`, paywalled/unconfirmed verbatim -> omit.
  - Suppliers: `[]`.

---

## 2. Madagascar (`MG`)

- **Picker & defaults:** `code: 'MG'`, `name: 'Madagascar'`, `languages: ['mg', 'fr']` (after `FR`, so `fr` stays written for France), `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `currency: 'MGA'` (**`0` decimal digits in Node CLDR**), `library`: owner decision (`'EU'` vs `'US'`), group `'africa'`.
- **Emergency & poison:**
  - **Conflict noted (`secondary` / needs owner decision):** UK FCDO (`gov.uk`) & France Diplomatie (`diplomatie.gouv.fr`) give **`117`** (Police, landline `17`) and **`118`** (Fire / Pompiers, landline `18`, plus `119` Gendarmerie); meanwhile ITU & local directories (`mada360.mg`, `wikibooks.org`) list `117` Police, **`118`** Ambulance/SAMU, **`124`** Fire. No primary `.gov.mg` emergency directory resolved in search. Recommend `117` & `118` (with clear note) OR owner sign-off.
  - **Poison (`poison: []`):** WHO assessments confirm no standalone poison control centre in Madagascar (acute poisonings route to hospital emergency departments such as CHUJRA Antananarivo).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): `Ministère de la Santé Publique`, `https://www.msanp.gov.mg/`.
  - Workplace (`agency` verified): **MTEFPLS** (`https://www.mtefpls.gov.mg/`); Code du travail (Loi n° 2003-044 / 2024-014) & Loi n° 94-027 set general duties without a numeric silica OEL table -> `silica` omitted.
  - Food (`omitted`): Bureau des Normes de Madagascar (`https://www.bnm.mg/`), no ceramic migration table found -> omit.
  - Suppliers: `[]`.

---

## 3. DR Congo (`CD`) and Republic of the Congo (`CG`) Assessment

- **DR Congo (`CD`):**
  - Picker & defaults: `code: 'CD'`, `name: 'DR Congo'`, `languages`: `['fr', 'ln']` candidate matching `RW`/`NG`/`KE`/`CM`/`CI` pattern (`CD` added after `FR`, so `fr` stays `FR` while `ln` resolves to `CD`; alternatively `['ln', 'fr']` or `['fr', 'ln', 'sw']`), `eu: false`, `currency: 'CDF'`, `cones: 'temperature'`, `density: 'sg'`, `library`: owner decision (`'US'` vs `'EU'`), group `'africa'`. `FORMAT_LOCALES`: `'fr-CD'` (plus `'ln-CD'` only if Chromium parity passes).
  - Emergency (`verified`): **`112`** (Police Nationale Congolaise, Kinshasa; `https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo`, `gouv.cd`, `interieur.gouv.cd`) and **`118`** (Fire / Sapeurs-Pompiers, Kinshasa; UK FCDO), noting coverage outside Kinshasa is limited. UK FCDO explicitly confirms **no general medical/ambulance emergency number** (`115` is NOT a nationwide SAMU line; `116` is child protection; `151` is MoH epidemic reporting).
  - Poison (`poison: []`): Confirmed absent from WHO _World Directory of Poisons Centres_ (UNIKIN Laboratoire de Toxicologie is academic).
  - Ministry (`verified`): `Ministère de la Santé Publique, Hygiène et Prévoyance Sociale`, `https://sante.gouv.cd/`.
  - Workplace / Food / Suppliers: `Code du Travail` (Loi n° 015/2002) & `Arrêté n° 13` (1972) mandate general dust control without a statutory `mg/m³` OEL -> `workplace` omitted; `OCC` (`occ.cd`) / ISO 6486 limits unconfirmed -> `food` omitted; suppliers `[]`.
- **Republic of the Congo (`CG`) — Evaluation:**
  - Verified profile: `name: 'Republic of the Congo'`, `currency: 'XAF'` (0 decimals), `languages: ['fr', 'ln']` (Kituba ~50% is larger nationally than Lingala), verified `diplomatie.gouv.fr` emergency `117` (Police) & `118` (Fire), Ministry `https://sante.gouv.cg/`, no poison line / silica / food limits / shops.
  - **Assessment:** Defer `CG` unless owner wants dual-Congo Lingala coverage; `CD` (~50–60% Lingala in 100M+ population) is sufficient as Lingala's home region.

---

## 4. Myanmar (`MM`)

- **Picker & defaults:** `code: 'MM'`, `name: 'Myanmar'`, `languages: ['my']`, `eu: false`, `currency: 'MMK'` (**`0` decimal digits in Node CLDR**), `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library`: owner decision (`'US'` matching SE Asia vs `'EU'` under sanctions), group `'asia'`. `FORMAT_LOCALES`: `'my-MM'`.
- **Emergency & poison:**
  - **`192`** Ambulance / Medical (`verified`: UK FCDO `gov.uk/foreign-travel-advice/myanmar/getting-help`, ITU `+95`, `mdn.gov.mm`), **`191`** Fire & Rescue (`verified`: `https://www.fsd.gov.mm/`, UK FCDO, ITU), **`199`** Police (`verified`: UK FCDO, ITU).
  - **Poison (`poison: []`):** DMR operates the National Poison Control Centre (`https://www.dmr.gov.mm/`) and New Yangon General Hospital has a Poison Treatment Unit, **but** historical WHO numbers (`+95 1 379 480`, `+95 9-5136701`) did not appear on `dmr.gov.mm` -> hold omitted (`poison: []`).
- **Ministry, workplace, food, suppliers:**
  - Ministry: `Ministry of Health`, `https://moh.gov.mm/` (hold `status: 'unverified'` / verify HTTP before promotion; `dmr.gov.mm` & `doms.gov.mm` active).
  - Workplace / Food / Suppliers: OSH Law 2019 (`Law No. 8/2019`) & Factories Act 1951 (FGLLID) lack confirmed statutory silica `mg/m³` tables; Myanmar FDA / DRI lack published ceramic Pb/Cd migration tables; shops `[]`.

---

## 5. Cambodia (`KH`)

- **Picker & defaults:** `code: 'KH'`, `name: 'Cambodia'`, `languages: ['km']`, `eu: false`, `currency: 'KHR'` (2 decimals), `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'US'` (matching `TH`, `VN`, `ID`, `PH`, `MY`, `SG`), group `'asia'`. `FORMAT_LOCALES`: `'km-KH'`.
- **Emergency & poison:**
  - **`119`** Ambulance, **`117`** Police, **`118`** Fire (`verified` verbatim on Telecommunication Regulator of Cambodia `https://trc.gov.kh/en/emergency-number/` and UK FCDO `gov.uk/foreign-travel-advice/cambodia/getting-help`), plus MoH/CDC health hotline `115` (`https://cdcmoh.gov.kh/`). (One noisy search snippet inverted `117/118/119`; both TRC and FCDO confirm `117` Police / `118` Fire / `119` Ambulance.)
  - **Poison (`poison: []`):** Calmette Hospital Poison Control Center appears in WHO's 2019 directory (`+855 11 426 948` / `+855 11 414 051`, hospital switchboard `+855 23 426 948`), **not confirmed** as a public poison hotline on `https://www.calmette.gov.kh/` -> hold omitted (`poison: []`).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): `ក្រសួងសុខាភិបាល` (`Ministry of Health`, `https://moh.gov.kh/`).
  - Workplace / Food / Suppliers: 1997 Labour Law & MLVT Prakas No. 125 lack confirmed statutory silica OELs; ISC (`https://www.isc.gov.kh/`) has no published ceramic Pb/Cd migration table; shops `[]`.

---

## 6. Azerbaijan (`AZ`)

- **Picker & defaults:** `code: 'AZ'`, `name: 'Azerbaijan'`, `languages: ['az']` (sole constitutional official language per Art. 21, matching `AM: ['hy']` and `UA: ['uk']`), `eu: false`, `currency: 'AZN'` (2 decimals), `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `TR`, `AM`, `RU`, `KZ`, `UZ`, `TJ`), group `'asia'` (matching `TR` & `AM` in `REGION_GROUP_OF`; `LANGUAGE_GROUP_OF.az` candidate `'middle-east-north-africa'` alongside `'tr'` & `'hy'` vs `'central-asia'`). `FORMAT_LOCALES`: `'az-AZ'`.
- **Emergency & poison:**
  - **`112`** Unified Emergency Hotline (`verified`: FHN `https://fhn.gov.az/`), **`103`** Ambulance (`verified`: TƏBİB `https://tabib.gov.az/`, `https://sehiyye.gov.az/`), plus `101` Fire, `102` Police, `104` Gas (`verified` on `fhn.gov.az` / `mia.gov.az`).
  - **Poison (`poison: []`):** Acute poisonings route via `103` / `112` to **Kliniki Tibbi Mərkəz (KTM), Toksikologiya şöbəsi** (`https://ktmhospital.az/toksikologiya`; general hospital switchboard `(+994 12) 597-98-92` / `597-99-00`, **not** a dedicated public poison hotline; TƏBİB `815` is citizen inquiries). Omit from `poison` (`[]`, matching `UA`, `KZ`, `UZ`, `TJ`).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): `Azərbaycan Respublikası Səhiyyə Nazirliyi` (`https://sehiyye.gov.az/`).
  - Workplace: **Dövlət Əmək Müfəttişliyi Xidməti** (`DƏMX`, `https://demx.gov.az` / `https://sosial.gov.az`, `verified`). `e-qanun.az` mandatory medical exam rules cite crystalline silica (`α-kvars, α-kristobalit, α-tridimit`) and **DÜST 12.1.005-88 / GOST 12.1.005-88** (`1 / 2 / 4 mg/m³`, `secondary`/`extract`); recommend shipping `agency` verified while holding `silica` omitted pending primary `e-qanun` table read.
  - Food (`omitted`): **AQTA Collegium Decision No. 56 (2025-05-20)** (`https://e-qanun.az/framework/59853`) sets `0.003 mg/dm²` Pb / `0.002 mg/dm²` Cd **for paper-based materials only**, not ceramics; `AZSTAND` (`azstand.gov.az`) ISO 6486-1/2 & GOST 25185-93 are catalog-gated -> omit.
  - Suppliers: `[]`.

---

## 7. Open Owner Decisions Before Phase 0 Implementation

1. **Default Material Libraries (`US` vs `EU`):**
   - Clear defaults: `KH` (`'US'`, matching `TH`/`VN`/`ID`/`PH`), `AZ` (`'EU'`, matching `TR`/`AM`/`RU`/`KZ`/`UZ`/`TJ`).
   - Needs owner sign-off for: **`ET`** (`'US'` like `KE`/`UG`/`RW` vs `'EU'`), **`MG`** (`'US'` like all Sub-Saharan African regions `CI`/`CM`/`RW`/`ZA`/`KE`/`NG` vs `'EU'`), **`CD`** (`'US'` vs `'EU'`), and **`MM`** (`'US'` like `TH`/`BD`/`VN` vs `'EU'` under sanctions).
2. **`CG` (Republic of the Congo) & `CD` Language Order:**
   - Confirm whether to **defer `CG`** (adding only `CD` for Lingala, plus `ET`, `MG`, `MM`, `KH`, `AZ` = 6 regions) and whether `CD` uses **`['fr', 'ln']`** (matching `RW`, `NG`, `KE`, `CM`) or `['ln', 'fr']`, and similarly `MG` `['mg', 'fr']` vs `['fr', 'mg']` (`FR` comes first so `fr` stays written for France either way).
3. **`MG` & `ET` Emergency Edges + `AZ` Silica/Group:**
   - `MG`: confirm listing **`117`** (Police) + **`118`** (Fire per UK FCDO & France Diplomatie) while omitting `124` until a `.gov.mg` directory is verified (or clarify `118` ambulance vs fire in note).
   - `AZ`: confirm **`LANGUAGE_GROUP_OF.az = 'middle-east-north-africa'`** (alongside `'tr'` and `'hy'`) vs `'central-asia'`, and holding `GOST 12.1.005-88` (`1 / 2 / 4 mg/m³`) omitted vs `secondary`.
4. **Tiered `plainNotice` & Burmese/Khmer Digits:**
   - Confirm **`plainNotice: true`** for **`om`, `ln`, `mg`, `my`, `km`** (keeping **`az`** on standard notice **`plainNotice: false`**, like `tr` and `uz`).
   - Confirm **`my`** defaults to Myanmar digits (`DIGITS.my = { usual: 'mymr', native: 'mymr' }`, `textDigits: true`, sources still ASCII `0–9`) and whether **`km`** adds `DIGITS.km = { native: 'khmr' }` (`usual` stays `'latn'`, `textDigits` stays `false`).
