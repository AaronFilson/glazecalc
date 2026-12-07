# Round 19 Regions Research Dossier (`NO`, `GE`, `BY`, `BA`, `MK`, `TM`, `MN`, `KG`, plus `MY`/`SG` Status Check)

Researched on **2026-12-03** for Round 19 Phase 0 on branch `swarm/part3-r19-phase0`. **Wired 2026-12-05** in `lib/regions/{index,groups,safety,workplace,food,suppliers}.js` (commit `afd760f8`, PR #230); the owner decisions in section 10 are recorded as wired in section 11. The 12 new `safety/en.json` + `regions/en.json` strings are translated into all 96 non-English languages (batch 1 `afd760f8`, batches 2–3 on `round19-phase0-batch2-3`).

Status tags follow `docs/round-15b-regions.md` – `docs/round-18-regions.md`:

- **`verified`**: directly confirmed from primary national government/ministry/agency portals (`helsenorge.no`, `fhi.no`, `arbeidstilsynet.no`, `112.gov.ge`, `moh.gov.ge`, `lio.ge`, `mchs.gov.by`, `minzdrav.gov.by`, `medicinarada.ba`, `fsa.gov.ba`, `cuk.gov.mk`, `dit.gov.mk`, `saglykhm.gov.tm`, `nema.gov.mn`, `cmh.gov.mn`, `mchs.gov.kg`, `mlsp.gov.kg`), WHO _World Directory of Poisons Centres_, EAPCCT, UK FCDO, France Diplomatie, US State Department, and Node `v24.22.0` CLDR 48 retrieved on `2026-12-03`.
- **`secondary` / `extract`**: corroborated via legal databases (`lovnorge.no`, `matsne.gov.ge` summaries, `pravo.by` references, `fao.org`, `sgs.com`, `vkm.no`, `scirp.org`, EAEU legal mirrors) or hospital directories without a direct verbatim read of the statutory annex table.
- **`omitted` / `unverified`**: liquidated or inpatient-only toxicology listings, unverified/paywalled standards (`MNS 4990`, `TDS`, `MNS ISO`), conflicting short codes without direct `.gov` telecom confirmation, or unread statutory migration/OEL tables.

---

## Summary Matrix (Proposed Phase 0 Baseline)

All 8 new home-region ISO currencies have **2 decimal places** in Node `v24.22.0` CLDR 48 (`Intl.NumberFormat('en', { style: 'currency', currency })`), and all 10 Round 19 locales (`nb-NO`, `ka-GE`, `be-BY`, `bs-BA`, `mk-MK`, `tk-TM`, `mn-MN`, `ky-KG`, `ms-MY`, `ms-SG`) resolve cleanly to `numberingSystem: 'latn'`.

| Code | Name                   | Languages                        | Group    | Currency (Dec.) | Cones         | Library           | Emergency                                                            | Poison Line                                                                     | Workplace Agency / Silica OEL                                                         | Food Contact (Pb / Cd)                                                                   | Candidate Raw-Material Shops                                      |
| ---- | ---------------------- | -------------------------------- | -------- | --------------- | ------------- | ----------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `NO` | Norway                 | `['nb']`                         | `europe` | `NOK` (2)       | `temperature` | `'EU'`            | `110`, `112`, `113` (`verified`; `116 117` advice)                   | `22 59 13 00` (`+4722591300`, Giftinformasjonen 24/7, `verified`)               | `Arbeidstilsynet` (`verified`); **`0.05 mg/m³`** (`FOR-2011-12-06-1358`, `verified`)  | `Mattilsynet` / `FOR-1993-12-21-1381` (EEA `84/500` + stricter NO Pb/Cd/Ba — `extract`!) | `we.no`, `scan-form.no`, `cerama.no` (verify pack sizes directly) |
| `GE` | Georgia                | `['ka']`                         | `asia`?  | `GEL` (2)       | `temperature` | `'EU'`            | `112` (`112.gov.ge` / UK FCDO, `verified`)                           | `[]` (old WHO Tbilisi center **liquidated**; route via `112`)                   | `LIO` (`lio.ge`, `verified`); silica `omitted` (`matsne.gov.ge` table unread)         | `Resolution No. 446 (2023)` (`84/500/EEC`, in force `2026-01-01`, `secondary`/`extract`) | `[]` (`modiceramicshop.com`/`artista.ge` clays & commercial only) |
| `BY` | Belarus                | `['be', 'ru']`?                  | `europe` | `BYN` (2)       | `temperature` | `'EU'`            | `112`, `103`, `101`, `102` (`mchs.gov.by` / FCDO, `verified`)        | `[]` (WHO `+375 17 287 00 92` is BSMP 1st-fl. ward post, `extract`/omitted)     | `Minzdrav` / `Mintrud`; Res. No. 37 (`1/2/4 mg/m³` free SiO₂, `secondary`/`extract`)  | EAEU Decision 299 / TR CU 005/2011 (`secondary`/`extract`, matching `RU`/`KZ`)           | `[]` (`ceramik.by` has kaolin/talc/alumina 1 kg; verify directly) |
| `BA` | Bosnia and Herzegovina | `['bs', 'hr', 'sr', 'sr-Latn']`? | `europe` | `BAM` (2)       | `temperature` | `'EU'`            | `122`, `123`, `124` (UK FCDO `verified`; `112` inconsistent)         | `033 762 606` (`+38733762606`, CKT Sarajevo 24/7, `verified` `medicinarada.ba`) | Entity-split (FBiH/RS/Brčko); EU `0.1 mg/m³` harmonization `omitted` (unread)         | `fsa.gov.ba` `Pravilnik` (`Sl. glasnik BiH 42/10`, `84/500/EEC`, `secondary`/`extract`)  | `[]` (studios order from HR/RS, e.g. `Tapiker` in `HR`)           |
| `MK` | North Macedonia        | `['mk', 'sq']`?                  | `europe` | `MKD` (2)       | `temperature` | `'EU'`            | `112`, `194`, `192`, `193` (`cuk.gov.mk` / FCDO, `verified`)         | `[]` (Skopje Clinic / Pharmacy PCC academic; no 24/7 public hotline)            | `ДИТ` (`dit.gov.mk`, `verified`); silica `omitted` (Gazette table unread)             | `АХВ`/`FVA` (`fva.gov.mk`, `84/500/EEC`-aligned rulebook, `omitted` pending direct read) | `[]`                                                              |
| `TM` | Turkmenistan           | `['tk']`                         | `asia`   | `TMT` (2)       | `temperature` | `'EU'`            | `03`/`003`, `01`/`001`, `02`/`002` (FCDO/`saglykhm`; `101–103` note) | `[]` (WHO absent; route via `03`)                                               | `omitted` (`tds.gov.tm` standards not publicly readable)                              | `omitted` (`tds.gov.tm` TDS tables not publicly readable)                                | `[]`                                                              |
| `MN` | Mongolia               | `['mn']`                         | `asia`   | `MNT` (2)       | `temperature` | `'EU'` vs `'US'`? | `103`, `101`, `102`, `105` (`nema.gov.mn` / FCDO / US Emb.)          | `[]` (WHO `+976 11 458 091` not on `cmh.gov.mn`; hospital `11-453279`)          | `MFLSP` (`mflsp.gov.mn`, `verified`); `MNS 4990:2015` `0.1 mg/m³` `secondary`/omitted | `omitted` (`estandard.gov.mn` `MNS ISO 4531/7086` enamels/glass; no ceramic table read)  | `[]` (studios import from CN/RU/KR)                               |
| `KG` | Kyrgyzstan             | `['ky', 'ru']`?                  | `asia`   | `KGS` (2)       | `temperature` | `'EU'`            | `112`, `103`, `101`, `102` (`mchs.gov.kg` / FCDO, `verified`)        | `[]` (WHO absent; inpatient Bishkek tox. ward via `103`)                        | `MLSP` (`mlsp.gov.kg`, `verified`); CIS `1/2/4 mg/m³` `omitted` (matching `KZ`/`TJ`)  | EAEU Decision 299 / TR CU 005/2011 (`secondary`/`extract`, matching `RU`/`KZ`)           | `[]` (studios order via marketplaces)                             |

---

## 1. Norway (`NO`)

- **Picker & defaults:** `code: 'NO'`, `name: 'Norway'`, `languages: ['nb']`, `eu: false` (**EEA member, not EU member state** — same `eu: false` flag as non-EU European countries), `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'`, `currency: 'NOK'` (2 decimals; Node `nb-NO`: `1 234,50 kr`), group `'europe'`. `FORMAT_LOCALES`: `'nb-NO'`.
- **Emergency & poison (`verified`):**
  - **`110`** (`tel: '110'`) — Fire and Rescue (_Brann_, `https://www.nkom.no/`, `https://www.helsenorge.no/`).
  - **`112`** (`tel: '112'`) — Police (_Politi_, `https://www.nkom.no/`, `https://www.politiet.no/`).
  - **`113`** (`tel: '113'`) — Medical Emergency / Ambulance (_AMK_, `https://www.helsenorge.no/`).
  - _Optional medical advice (`advice`):_ **`116 117`** (`tel: '116117'`) — _Legevakt_ (urgent out-of-hours medical care when not life-threatening, `https://www.helsenorge.no/`).
  - **Poison (`verified`):** **Giftinformasjonen** (Norwegian Poisons Information Centre, Folkehelseinstituttet / FHI) — **`22 59 13 00`** (`tel: '+4722591300'`), `who: 'public'`, `hours: '24 hours, every day'`, free (standard telephone tariff), for both the public and health workers (`https://www.helsenorge.no/`, `https://www.fhi.no/`). Non-urgent general questions are answered weekdays 09:00–15:00.
- **Ministry (`verified`):** **Helse- og omsorgsdepartementet** / **Helsenorge** (`https://www.helsenorge.no/`, `https://www.regjeringen.no/no/dep/hod/`).
- **Workplace OSH (`verified`):**
  - Agency: **Arbeidstilsynet** (Norwegian Labour Inspection Authority, `https://www.arbeidstilsynet.no/`).
  - Silica OEL (`verified`): **Forskrift om tiltaks- og grenseverdier** (`FOR-2011-12-06-1358`, Vedlegg 1, `https://www.arbeidstilsynet.no/` / `https://lovdata.no/`): binding 8-hour TWA of **`0.05 mg/m³`** for **respirable crystalline silica** (`α`-quartz, cristobalite, and tridymite, carcinogen note `K`; lowered from `0.1 mg/m³` in 2021 — stricter than the EU `0.1 mg/m³` BOEL).
    - _Implementation note:_ Because `server/test/regions_tests.ts` asserts `silica.cristobalite < silica.quartz` whenever `cristobalite` is set separately, wire `quartz: 0.05` and note in `note` that cristobalite and tridymite carry the same `0.05 mg/m³` limit with a summation formula when mixtures occur.
  - Respirators (`verified` via `arbeidstilsynet.no`): European **EN 149** classes — `everyday: ['FFP2']`, `higher: ['FFP3']`, noting fit testing (_tetthetstesting_) for crystalline silica dust.
- **Food contact (`extract` / hold pending verbatim Lovdata check!):**
  - Authority: **Mattilsynet** (`https://www.mattilsynet.no/`), **Matkontaktforskriften** (`FOR-1993-12-21-1381`, Kapittel VI & Vedlegg III, `https://lovdata.no/dokument/SF/forskrift/1993-12-21-1381`).
  - **Verification catch:** Norway implements EU Directive `84/500/EEC` (`2005/31/EC`) via the EEA Agreement (`0.8/0.07 mg/dm²`, `4.0/0.3 mg/L`, `1.5/0.1 mg/L`), **but** Norwegian VKM/USDA/legal summaries also cite **stricter Norwegian national limits in Vedlegg III** covering **barium** as well as lead and cadmium (fillable ware: `0.1 mg/L` Pb, `0.01 mg/L` Cd, `1.0 mg/L` Ba; non-fillable / lip-and-rim: `0.02 mg/dm²` Pb, `0.002 mg/dm²` Cd, `0.2 mg/dm²` Ba). **Do not** blindly copy `84/500/EEC` for `NO` without reading `lovdata.no/dokument/SF/forskrift/1993-12-21-1381` Kapittel VI / Vedlegg III verbatim — hold `omitted` until checked directly in a browser.
- **Domestic raw-material suppliers (3 verified candidates; confirm pack sizes on live SKU pages before wiring):**
  - **Waldm. Ellefsen AS** (`https://www.we.no/`, Rosenholm, Oslo) — raw materials (`Kalifeltspat FKN45`, `Nefelinsyenitt Nordkapp`, `Kaolin Grolleg`, `Kaolin CC50 Puraflo`, `Kvarts`), clays, glazes, kilns; `1`, `5`, `25` kg packs seen.
  - **Scan-Form AS** (`https://www.scan-form.no/`, Sem/Tønsberg) — raw materials (`Kaolin`, `Natronfeldspat`, `Kvarts 200 mesh`), clays, glazes, kilns; `1` kg packs seen on product pages.
  - **Cerama NO A/S** (`https://cerama.no/`, Nøtterøy) — raw materials (`Zettlicher Kaolin`, `Kalifeldspat`, `Natronfeldspat`, `Kvarts 400 mesh`, `Kritt`, `Dolomitt`, `Bentonitt`), clays, glazes; `2` and `25` kg packs noted.

---

## 2. Georgia (`GE`)

- **Picker & defaults:** `code: 'GE'`, `name: 'Georgia'`, `languages: ['ka']`, `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `TR`, `AM`, `AZ`, `RU`), `currency: 'GEL'` (2 decimals; Node `ka-GE`: `1234,50 ₾`), group: **`'asia'`** (matching `AM` and `AZ` in `REGION_GROUP_OF`, or `'europe'` — owner decision; `LANGUAGE_GROUP_OF.ka` is `'middle-east-north-africa'` beside `hy`). `FORMAT_LOCALES`: `'ka-GE'`.
- **Emergency & poison:**
  - **`112`** (`tel: '112'`) — Unified Emergency Number (MIA Public Safety Command Center `112`, `https://112.gov.ge/`, corroborated by UK FCDO `https://www.gov.uk/foreign-travel-advice/georgia`): police, fire and rescue, ambulance; 24/7, free, Georgian/English/Russian operators (`verified`).
  - **Poison (`poison: []`, `verified` absent as national hotline):** WHO's older directory lists _Toxicology National Information - Advisory Center of Georgia_ (`+995 99 53 33 20`, 29 Vazha-Pshavela Ave, Tbilisi), which uses a pre-2011 mobile prefix and is recorded as **liquidated** in the Georgian public registry (`companyinfo.ge`). Acute poisonings route via **`112`** to hospital toxicology departments (e.g., National Center of Surgery, Tbilisi). Keep `poison: []`.
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): **საქართველოს ოკუპირებული ტერიტორიებიდან დევნილთა, შრომის, ჯანმრთელობისა და სოციალური დაცვის სამინისტრო** (Ministry of IDPs from the Occupied Territories, Labour, Health and Social Affairs, `https://www.moh.gov.ge/`).
  - Workplace: Agency **შრომის ინსპექციის სამსახური** (Labor Inspection Office, `LIO`, `https://lio.ge/`, `verified`). Technical regulations on workplace air MACs exist on `matsne.gov.ge`, but exact current crystalline silica `mg/m³` rows were not read verbatim -> hold `silica` omitted.
  - Food (`secondary` / `extract`): **National Food Agency (NFA)** (`https://nfa.gov.ge/`). **Government of Georgia Resolution No. 446 of 14 November 2023** (_„სურსათთან შეხებისთვის განკუთვნილი კერამიკული ნაწარმის შესახებ“ ტექნიკური რეგლამენტი_, `matsne.gov.ge` / `fao.org` / `sgs.com`) transposes EU Directives `84/500/EEC` and `2005/31/EC` (`0.8/0.07 mg/dm²`, `4.0/0.3 mg/L`, `1.5/0.1 mg/L`) with enforcement effective **2026-01-01**. Owner decision: wire as `secondary` or hold `omitted` until the `matsne.gov.ge` annex table is read verbatim.
  - Suppliers: `[]` (`MODI Ceramic Shop` `https://modiceramicshop.com/` and `Artista` `https://artista.ge/` in Tbilisi sell clays and ready-made commercial glazes, but raw glaze minerals were not confirmed on their sites).

---

## 3. Belarus (`BY`)

- **Picker & defaults:** `code: 'BY'`, `name: 'Belarus'`, `languages: ['be', 'ru']` (Belarus's two constitutional official languages; `RU` precedes `BY` so `ru` stays written for Russia while `be` resolves to `BY` — owner confirm `['be', 'ru']` vs `['be']`), `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `RU`, `UA`, `PL`, `LT`, `LV` and sanctions context), `currency: 'BYN'` (2 decimals; Node `be-BY`: `1234,50 Br`), group `'europe'`. `FORMAT_LOCALES`: `'be-BY'`.
- **Emergency & poison:**
  - **`112`** (`tel: '112'`) — Unified emergency dispatch service (`https://mchs.gov.by/`, UK FCDO `https://www.gov.uk/foreign-travel-advice/belarus`, `verified`).
  - **`103`** (`tel: '103'`) — Ambulance / Medical emergency (`https://minzdrav.gov.by/`, UK FCDO, `verified`).
  - **`101`** (`tel: '101'`) — Fire and Rescue (MChS `https://mchs.gov.by/`, `verified`); **`102`** (`tel: '102'`) — Police (UK FCDO, `verified`; `104` gas emergency noted).
  - **Poison (`poison: []` recommended / `extract`):** WHO lists _Belarus Republican Poison Centre_ at Minsk Municipal Hospital of Emergency Medical Aid (БСМП, Kizevatova st. 58, `+375 17 287 00 92`). On `bsmp.by`, however, `+375 (17) 287-00-92` is explicitly identified as the **1st-floor inpatient ward post (`пост, 1-й этаж`)** of the acute chemical poisoning department, not a standalone national public poison helpline (acute poisonings dispatch via `103` / `112`). Recommend keeping `poison: []` (or storing with `status: 'extract'`, hidden from `shownFor`, matching `RU`).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): **Міністэрства аховы здароўя Рэспублікі Беларусь** (`https://minzdrav.gov.by/`).
  - Workplace: **Міністэрства працы і сацыяльнай абароны** (`mintrud.gov.by` — verify HTTPS before wiring; `minzdrav.gov.by` sets hygienic norms). Council of Ministers **Resolution No. 37 (2021-01-25)** (`pravo.by`) sets EAEU/CIS free-SiO₂ dust limits (`1 mg/m³` for `>70%` free SiO₂, `2 mg/m³` for `10–70%`, `4 mg/m³` for `2–10%`) — `secondary`/`extract` pending verbatim `pravo.by` annex read.
  - Food (`secondary` / `extract`): As an EAEU member state, Belarus applies **EAEU Customs Union Commission Decision No. 299** (Chapter II Section 11 Table 3) and **TR CU 005/2011** (`0.8/0.07 mg/dm²` flatware; `2.0/0.5 mg/L` `<1.1 L`; `1.0/0.25 mg/L` `>=1.1 L`; `0.5/0.25 mg/L` deep storage; `0.5/0.05 mg/L` cooking ware — identical to `RU` and `KZ`, currently wired in `lib/regions/food.js` with `status: 'secondary'`).
  - Suppliers: Candidate **Ceramik.by** (`https://ceramik.by/`, Minsk) sells kaolin (_Каолин «Белая балка»_, `1 kg`), talc (`1 kg`), chamotte (`1 kg`), alumina (`1 kg`), glazes, oxides, and kilns (`ceramist.by` also sells ceramic supplies); pure feldspar was not seen in the 1 kg raw-material listing. Recommend `[]` in Phase 0 unless directly verified on site with HTTPS check.

---

## 4. Bosnia and Herzegovina (`BA`)

- **Picker & defaults:** `code: 'BA'`, `name: 'Bosnia and Herzegovina'`, `languages: ['bs', 'hr', 'sr', 'sr-Latn']` (all three official languages of BiH; `HR` and `RS` precede `BA`, so `hr`, `sr`, and `sr-Latn` remain anchored on `HR`/`RS` while `bs` resolves to `BA` — owner confirm vs `['bs']`), `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `HR`, `RS`, `AL`, `XK`, `SI`), `currency: 'BAM'` (2 decimals; Node `bs-BA`: `1.234,50 KM`), group `'europe'`. `FORMAT_LOCALES`: `'bs-BA'`.
- **Emergency & poison (`verified`):**
  - **`122`** (`tel: '122'`) — Police (UK FCDO `https://www.gov.uk/foreign-travel-advice/bosnia-and-herzegovina`, `verified`).
  - **`123`** (`tel: '123'`) — Fire Department (UK FCDO, `verified`).
  - **`124`** (`tel: '124'`) — Ambulance / Medical Emergency (UK FCDO, `verified`).
  - _Note on `112`:_ Pan-European `112` deployment in BiH remains regionally inconsistent; do not list `112` as primary dispatch (note `122`/`123`/`124` directly).
  - **Poison (`verified`):** **Centar za kontrolu trovanja (CKT)**, JU Zavod za medicinu rada Kantona Sarajevo (`https://medicinarada.ba/`, corroborated by EAPCCT `https://www.eapcct.org/`) — **`033 762 606`** (`tel: '+38733762606'`), `who: 'public'`, `hours: '24 hours, every day'`, for citizens and health workers (`ckt@medicinarada.ba`). Note in `note` that it is operated by the Institute of Occupational Medicine of Sarajevo Canton and that acute emergencies anywhere in BiH should call `124`.
- **Ministry, workplace, food, suppliers:**
  - Ministry: **Ministarstvo civilnih poslova Bosne i Hercegovine** (`mcp.gov.ba` — verify HTTPS before wiring; state coordination ministry; entity health ministries include Federal Ministry of Health `https://fmoh.gov.ba/`).
  - Workplace (`omitted`): OSH is decentralized across FBiH (_Federalno ministarstvo rada i socijalne politike_, `fmrsp.gov.ba`), Republika Srpska, and Brčko District. Secondary EU-harmonization reports cite `0.1 mg/m³` respirable quartz (`0.05 mg/m³` cristobalite), but primary entity Official Gazette rulebook tables were not read verbatim -> hold `silica` omitted in Phase 0.
  - Food (`secondary` / `extract`): **Agencija za sigurnost hrane Bosne i Hercegovine** (`https://www.fsa.gov.ba/`), **Pravilnik o keramičkim predmetima namijenjenim za kontakt s hranom** (_Službeni glasnik BiH_, br. 42/10, 2010-05-24), harmonized with EU Directives `84/500/EEC` and `2005/31/EC`. Owner decision: hold `omitted` until the `fsa.gov.ba` annex table is read verbatim, or wire `secondary`.
  - Suppliers: `[]` (no domestic raw-material glaze supplier confirmed; potters commonly order from neighboring Croatia/Serbia such as `Tapiker`, already listed under `HR`).

---

## 5. North Macedonia (`MK`)

- **Picker & defaults:** `code: 'MK'`, `name: 'North Macedonia'`, `languages: ['mk', 'sq']` (Macedonian and Albanian; `AL` precedes `MK` so `sq` stays anchored on `AL` while `mk` resolves to `MK` — owner confirm vs `['mk']`), `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `BG`, `GR`, `RS`, `AL`, `XK`), `currency: 'MKD'` (2 decimals; Node `mk-MK`: `1.234,50 ден.`), group `'europe'`. `FORMAT_LOCALES`: `'mk-MK'`.
- **Emergency & poison:**
  - **`112`** (`tel: '112'`) — Unified European emergency number (Crisis Management Center / ЦУК `https://www.cuk.gov.mk/`, UK FCDO `https://www.gov.uk/foreign-travel-advice/north-macedonia`, `verified`).
  - **`194`** (`tel: '194'`) — Ambulance / Medical emergency (UK FCDO, `verified`).
  - **`192`** (`tel: '192'`) — Police, **`193`** (`tel: '193'`) — Fire Brigade (UK FCDO, `verified`).
  - **Poison (`poison: []`):** Acute poisonings are treated at the **University Clinic of Toxicology** in Skopje via `194` / `112`. The Poison Control Center at the Faculty of Pharmacy, Ss. Cyril and Methodius University (`ukim.edu.mk`) is an academic/professional advisory center with no confirmed 24/7 public emergency hotline -> wire `poison: []`.
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): **Министерство за здравство** (`https://zdravstvo.gov.mk/`).
  - Workplace: Agency **Државен инспекторат за труд** (`ДИТ`, State Labour Inspectorate, `https://dit.gov.mk/`, `verified`; policy under `https://www.mtsp.gov.mk/`). National rulebooks harmonize toward the EU `0.1 mg/m³` respirable crystalline silica BOEL, but the Official Gazette annex table was not read verbatim -> hold `silica` omitted.
  - Food (`omitted`): **Агенција за храна и ветеринарство** (`АХВ` / FVA, `https://www.fva.gov.mk/`). _Правилник за керамичките производи наменети да дојдат во допир со храна_ aligns with EU Directives `84/500/EEC` and `2005/31/EC` (`fao.org` / `mfd.org.mk`), but the Official Gazette citation and annex table were not read verbatim on `fva.gov.mk` -> hold `omitted`.
  - Suppliers: `[]`.

---

## 6. Turkmenistan (`TM`)

- **Picker & defaults:** `code: 'TM'`, `name: 'Turkmenistan'`, `languages: ['tk']`, `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `UZ`, `KZ`, `TJ`, `TR`, `IR`, `AZ`), `currency: 'TMT'` (2 decimals; Node `tk-TM`: `1 234,50 TMT`), group `'asia'`. `FORMAT_LOCALES`: `'tk-TM'`.
- **Emergency & poison:**
  - **Source discrepancy (owner decision needed):**
    - **UK FCDO** (`https://www.gov.uk/foreign-travel-advice/turkmenistan`) and the **Ministry of Health** (`https://saglykhm.gov.tm/`) confirm **`03`** (Ambulance, mobile `003`), **`01`** (Fire, mobile `001`), and **`02`** (Police, mobile `002`) — plus a unified `123` pilot in Arkadag city.
    - Secondary international emergency aggregators list **`101`**, **`102`**, **`103`** as modern 3-digit equivalents; **`112` is not reliably integrated** in Turkmenistan and must be omitted.
    - Recommend wiring `03` (`also: '003'`), `01` (`also: '001'`), `02` (`also: '002'`) citing UK FCDO and `saglykhm.gov.tm`, with `101`/`102`/`103` mentioned in a note — or owner confirms exact short-code format.
  - **Poison (`poison: []`):** Confirmed absent from WHO directory; acute poisonings route via ambulance `03` (`003`) to hospitals (`saglykhm.gov.tm`).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): **Türkmenistanyň Saglygy goraýyş we derman senagaty ministrligi** (`https://saglykhm.gov.tm/`).
  - Workplace (`omitted`): Labor Code mandates risk assessments and PPE, and **Türkmenstandartlary** (`https://tds.gov.tm/`) administers national TDS / adapted GOST standards, but no publicly readable crystalline silica `mg/m³` OEL table was verified -> hold `omitted`.
  - Food (`omitted`): `Türkmenstandartlary` (`tds.gov.tm`) requires conformity certification for ceramic food-contact ware, but TDS Pb/Cd tables are not publicly readable -> hold `omitted`.
  - Suppliers: `[]`.

---

## 7. Mongolia (`MN`)

- **Picker & defaults:** `code: 'MN'`, `name: 'Mongolia'`, `languages: ['mn']`, `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library`: **owner decision (`'EU'` vs `'US'`)** — Mongolia sits between Russia (`EU`) and East Asia (`US`/`JP`), and studios import materials from China (Jingdezhen), Russia, and South Korea. `currency: 'MNT'` (2 decimals; Node `mn-MN`: `₮ 1,234.50`), group `'asia'`. `FORMAT_LOCALES`: `'mn-MN'`.
- **Emergency & poison:**
  - **`103`** (`tel: '103'`) — Ambulance / Medical emergency (UK FCDO `https://www.gov.uk/foreign-travel-advice/mongolia`, US Embassy Ulaanbaatar, `verified`).
  - **`101`** (`tel: '101'`) — Fire Department (UK FCDO, US Embassy, `verified`).
  - **`102`** (`tel: '102'`) — Police (UK FCDO, US Embassy, `verified`).
  - **`105`** (`tel: '105'`) — National Emergency Management Agency (`NEMA`, `https://nema.gov.mn/`, disaster & rescue, `verified`).
  - **Poison (`poison: []` recommended / `extract`):** WHO lists _Poison Emergency Center – Central Military Hospital_ (`Хордлогын яаралтай тусламжийн үндэсний төв`, Bayanzurkh District, Ulaanbaatar, emergency `+976 11 458 091`, hospital `+976 11 453 279`). On the hospital's own portal (`https://cmh.gov.mn/`), reception is `11-453279` (`88283183`, duty `88283180`) and `11-458091` is not published as a standalone 24/7 public poison hotline; acute poisonings route via **`103`**. Recommend `poison: []` (or `extract` hidden from `shownFor`).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): **Эрүүл мэндийн яам** (Ministry of Health, `https://moh.gov.mn/`).
  - Workplace: Agency **Гэр бүл, хөдөлмөр, нийгмийн хамгааллын яам** (Ministry of Family, Labour and Social Protection, `https://mflsp.gov.mn/`, `verified`). Peer-reviewed occupational health studies (`nih.gov` / `scirp.org`) cite **MNS 4990:2015** (`estandard.gov.mn`) setting **`0.1 mg/m³`** (8-hour TWA) for respirable crystalline silica (quartz), but the MASM standard PDF is catalog-gated and was not read verbatim -> hold `silica` omitted (or `secondary` on owner sign-off).
  - Food (`omitted`): MASM (`https://estandard.gov.mn/`) catalogues `MNS ISO 4531-1/2:2002` (vitreous/porcelain enamels) and `MNS ISO 7086-1/2:2000` (glass hollowware), but no publicly readable ceramic tableware `MNS` Pb/Cd migration table was confirmed -> hold `omitted`.
  - Suppliers: `[]`.

---

## 8. Kyrgyzstan (`KG`)

- **Picker & defaults:** `code: 'KG'`, `name: 'Kyrgyzstan'`, `languages: ['ky', 'ru']` (Kyrgyz state language, Russian official language; `RU` precedes `KG` so `ru` stays written for Russia while `ky` resolves to `KG` — owner confirm vs `['ky']`), `eu: false`, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`, `library: 'EU'` (matching `KZ`, `UZ`, `TJ`, `RU`), `currency: 'KGS'` (2 decimals; Node `ky-KG`: `1 234,50 сом`), group `'asia'`. `FORMAT_LOCALES`: `'ky-KG'`.
- **Emergency & poison:**
  - **`112`** (`tel: '112'`) — Unified emergency rescue service (MChS `https://mchs.gov.kg/`, `verified`).
  - **`103`** (`tel: '103'`) — Medical Ambulance (UK FCDO `https://www.gov.uk/foreign-travel-advice/kyrgyzstan`, `verified`).
  - **`101`** (`tel: '101'`) — Fire and Rescue, **`102`** (`tel: '102'`) — Police (UK FCDO, `verified`).
  - **Poison (`poison: []`, `verified` absent):** Confirmed absent from WHO directory; acute poisonings route via **`103`** / **`112`** to hospital toxicology departments (e.g., Bishkek Trauma and Orthopedic Center toxicology unit).
- **Ministry, workplace, food, suppliers:**
  - Ministry (`verified`): **Кыргыз Республикасынын Саламаттык сактоо министрлиги** (`https://med.kg/`).
  - Workplace: Agency **Кыргыз Республикасынын Эмгек, социалдык камсыздоо жана миграция министрлиги** (`MLSP`, `https://mlsp.gov.kg/`, `verified`). CIS/EAEU free-SiO₂ limits (`1/2/4 mg/m³`) are referenced regionally, but the exact current Kyrgyz national SanPiN decree and annex table were not read verbatim -> hold `silica` omitted (matching `KZ` and `TJ` in `lib/regions/workplace.js`).
  - Food (`secondary` / `extract`): As an EAEU member state, Kyrgyzstan applies **EAEU Customs Union Commission Decision No. 299** (Chapter II Section 11 Table 3) and **TR CU 005/2011** (same Pb/Cd ceramic limits as `RU`, `KZ`, and `BY`).
  - Suppliers: `[]`.

---

## 9. Verification Status Check on Already-Wired `MY` (Malaysia) & `SG` (Singapore)

Both home regions for Malay (`ms`) are already wired in `lib/regions/{index,groups,safety,workplace,food,suppliers}.js` and all verification dates (`2026-10-12` / `2026-10-16`) are current (< 2 months old):

- **`MY` (Malaysia):** `languages: ['ms', 'en']`, `currency: 'MYR'` (2 decimals), `cones: 'temperature'`, `library: 'US'`, `group: 'asia'`. Verified `999` (MERS 999), National Poison Centre / Pusat Racun Negara `04-6536 999` (`+6046536999`, USM), MoH `https://hq.moh.gov.my/fsq/`, JKKP/DOSH silica (`0.1` quartz / `0.05` cristobalite `mg/m³`) + NIOSH/EN149 respirators, Food Regulations 1985 (`P.U. (A) 48/2026`, in force `2026-08-01`), `shops: []`.
- **`SG` (Singapore):** `languages: ['en', 'zh-Hans', 'ms', 'ta']`, `currency: 'SGD'` (2 decimals), `cones: 'temperature'`, `library: 'US'`, `group: 'asia'`. Verified `995` (SCDF), `poison: []`, MoH `https://www.moh.gov.sg/`, MOM silica (`0.1` quartz / `0.05` cristobalite `mg/m³`), Food Regulations reg. 37(3) lead limits, 2 verified shops (`Sam Mui Kuang Pottery`, `The Potters' Guilt`).
- **One Phase 0 gap to include when wiring `lib/regions/index.js`:** `FORMAT_LOCALES` currently includes `'en-MY'`, `'zh-Hans-MY'`, `'en-SG'`, and `'zh-Hans-SG'`, but **not `'ms-MY'` or `'ms-SG'`**. Add `'ms-MY'` and `'ms-SG'` alongside the 8 new Round 19 format locales (`'nb-NO'`, `'ka-GE'`, `'be-BY'`, `'bs-BA'`, `'mk-MK'`, `'tk-TM'`, `'mn-MN'`, `'ky-KG'`) after owner sign-off.

---

## 10. Owner Decisions Needed Before Wiring `lib/regions/*`

1. **Default Material Library for Mongolia (`MN`):**
   - Clear defaults: `'EU'` for `NO`, `GE`, `BY`, `BA`, `MK`, `TM`, and `KG`.
   - Confirm **`MN`**: **`'EU'`** (matching Russia and Central Asia) vs **`'US'`** (matching East Asia `CN`/`KR`/`TW` and `MY`/`SG`).
2. **Region Group for Georgia (`GE`) & Language Lists for Multilingual Regions (`BY`, `BA`, `MK`, `KG`):**
   - Confirm **`REGION_GROUP_OF.GE`**: **`'asia'`** (matching `AM`, `AZ`, `TR` in `lib/regions/groups.js`) vs **`'europe'`**.
   - Confirm co-official languages: **`BY`** `['be', 'ru']` vs `['be']`; **`BA`** `['bs', 'hr', 'sr', 'sr-Latn']` vs `['bs']`; **`MK`** `['mk', 'sq']` vs `['mk']`; **`KG`** `['ky', 'ru']` vs `['ky']`. (`RU`, `HR`, `RS`, and `AL` all precede the Round 19 regions, so none of the existing languages change their prerendered home region either way.)
3. **Norway (`NO`) Food-Contact Limits & Suppliers:**
   - **Food (`FOR-1993-12-21-1381`, Matkontaktforskriften):** Do **not** assume bare EU `84/500/EEC` limits until `lovdata.no/dokument/SF/forskrift/1993-12-21-1381` Kapittel VI / Vedlegg III is read verbatim (stricter Norwegian national Pb/Cd/Ba limits are cited in VKM/USDA summaries). Confirm holding `NO` food rules `omitted` in Phase 0 until read verbatim (or approve a quick direct browser check).
   - **Silica:** Confirm wiring Norway's verified **`0.05 mg/m³`** (`FOR-2011-12-06-1358`, `quartz: 0.05` with note that cristobalite and tridymite share `0.05 mg/m³`) + EN 149 `FFP2`/`FFP3` respirators.
   - **Shops:** Confirm whether to wire **`Waldm. Ellefsen AS` (`we.no`)**, **`Scan-Form AS` (`scan-form.no`)**, and **`Cerama NO A/S` (`cerama.no`)** after a direct pack-size/URL spot-check, or start Phase 0 with `shops: []`.
4. **Regulatory Shipping Tier (`secondary` vs `omitted`) for `GE`, `BY`, `BA`, `MN`, `KG`:**
   - **EAEU Food (`BY`, `KG`):** Mirror `RU` and `KZ` (`lib/regions/food.js` wires EAEU Decision No. 299 as `status: 'secondary'`) or hold `omitted`?
   - **EU-aligned Ceramic Food (`GE` Resolution No. 446/2023 in force `2026-01-01`; `BA` `Sl. glasnik BiH 42/10`):** Wire as `secondary` or hold `omitted` pending verbatim `matsne.gov.ge` / `fsa.gov.ba` annex reads?
   - **Workplace Silica (`BY` Res. No. 37 `1/2/4 mg/m³`, `MN` `MNS 4990:2015` `0.1 mg/m³`):** Wire as `secondary` (like `RU`/`UZ`) or hold `omitted` (like `KZ`/`TJ`/`AZ`)?
5. **Emergency & Poison Edge Cases (`TM`, `BY`, `MN`, `NO` `116 117`):**
   - **`TM` emergency:** Confirm wiring **`03`** (`also: '003'`), **`01`** (`also: '001'`), **`02`** (`also: '002'`) per UK FCDO & `saglykhm.gov.tm` (noting `101`/`102`/`103` in `note`, omitting `112`).
   - **`BY` (`+375 17 287 00 92`, BSMP 1st-floor ward post) & `MN` (`+976 11 458 091`, not published on `cmh.gov.mn`):** Confirm keeping `poison: []` (or storing as `status: 'extract'` hidden from `shownFor`, matching `RU` and `AM`), while shipping verified 24/7 public poison hotlines for **`NO` (`22 59 13 00`)** and **`BA` (`033 762 606`)**.
   - **`NO` `116 117` (_Legevakt_):** Confirm whether to include `116 117` in `advice` (matching `JP` `#8000` / `GB` `111`).
6. **`plainNotice` Confirmation (`tk`, `ky`, `ka`, `mn`):**
   - Phase 0 currently registers `plainNotice: true` for **`tk`** and **`ky`**, and standard notice (`plainNotice: false`) for **`ms`, `nb`, `ka`, `be`, `bs`, `mk`, `mn`** (matching `docs/round-19-plan.md`). Confirm whether `ka` and `mn` stay on standard notice after Wave 19a/19c blind back-translation checks.

---

## 11. Decisions as Wired (Phase 0, 2026-12-05)

| #   | Question                          | Wired                                                                                                                                                                                                                                                                              |
| :-- | :-------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Default library                   | `EU` for `NO`, `GE`, `BY`, `BA`, `MK`, `TM`, `KG`; **`US` for `MN`**.                                                                                                                                                                                                              |
| 2   | `GE` group; co-official languages | `GE` → `'asia'` (beside `AM`, `AZ`). `BY` `['be', 'ru']`, `BA` `['bs', 'hr', 'sr', 'sr-Latn']`, `MK` `['mk', 'sq']`, `KG` `['ky', 'ru']`.                                                                                                                                          |
| 3   | `NO` food, silica, shops          | Food **omitted** (no `NO` entry in `food.js`) until Matkontaktforskriften Vedlegg III is read verbatim. Silica `0.05 mg/m³` (`quartz`, note covers cristobalite and tridymite) + EN 149 respirators, `verified`. `shops: []`.                                                      |
| 4   | Shipping tier                     | EAEU food `secondary` for `BY` and `KG` (mirroring `RU`/`KZ`). `GE` and `BA` food **omitted** pending verbatim annex reads. `BY` and `MN` silica **omitted** (agency only for `MN`; `BY` workplace `{}`).                                                                          |
| 5   | Emergency & poison edge cases     | `TM`: `03`/`01`/`02` with `also: '003'`/`'001'`/`'002'`, no `112`. `BY`, `MN` (and `GE`, `MK`, `TM`, `KG`): `poison: []`. Shipped hotlines: `NO` Giftinformasjonen `22 59 13 00`, `BA` CKT `033 762 606`. `NO` Legevakt `116 117` in `advice`. `MN` NEMA line wired with its note. |
| 6   | `plainNotice`                     | `true` for `tk`, `ky`; standard for `ms`, `nb`, `ka`, `be`, `bs`, `mk`, `mn` — revisit `ka` and `mn` after Wave 19a/19c Tier 3 back-translation.                                                                                                                                   |

Other Phase 0 checks (2026-12-05):

- **Format locales:** `ms-MY`, `ms-SG` and the 8 new locales are in `FORMAT_LOCALES`; `ka`, `be`, `bs`, `mk`, `tk`, `mn`, `ky` have `FALLBACK_LOCALES` entries and `node scripts/locale-fallback.mjs --check` passes.
- **Fonts:** `ka` is in `$gc-script-fonts` and `NotoSerifGeorgian|NotoSansGeorgian` are kept in `scripts/test-e2e-linux.Dockerfile`. Lora's `.woff2` cmaps (read with fontTools) cover every special letter of `tk`, `mn`, `ky`, `be`, `bs`, `mk`, `nb` in upright and italic, and its `@font-face` ranges load them (`latin-ext` U+20AD–20C0 includes `₮`; `cyrillic-ext` U+0460–052F includes `ң ө ү`). No `Noto Serif Fill` additions needed; Linux `og-images` still to confirm in CI.
- **Dictionaries:** `npm run proof:dicts` cached `nb`, `ka`, `be`, `bs`, `mk`, `tk`, `mn`. `ms` and `ky` are registered as Tier 1C (`hunspell: null`) in `scripts/proof/dictionaries.json`, so Tier 1 is not applicable to them — they lean on Tier 2 contamination checks (`ms`↔`id`) and Tier 3.
