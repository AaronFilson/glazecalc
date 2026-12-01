# Round 18 Regions Research Dossier (`SN`, `ML`, `GN`, `HT`, `RS`, `AL`, `XK`, `ER`, `LS`, and `GH`/`UG`/`ZA`/`KE`/`ET` Updates)

Researched and verified on **2026-11-30** (`checked: '2026-11-30'`) against official `.gov.*` / `.gouv.*` / `.rks-gov.net` portals, WHO _World Directory of Poisons Centres_, UK FCDO, France Diplomatie, US State Department, and Node `v24.22.0` CLDR 48.

Status tags follow `docs/round-15b-regions.md` – `docs/round-17-regions.md`:

- **`verified`**: confirmed directly from primary national government/ministry/agency portals, WHO, UK FCDO, France Diplomatie, or US State Department retrieved on `2026-11-30`.
- **`secondary` / `extract`**: corroborated via ITU, legal aggregators (`paragraf.rs`, `fao.org`), or indirect summaries without direct primary verbatim read.
- **`omitted` / `unverified`**: unreachable portal (`.gov.er`, `centreantipoison.sn`), conflicting unverified directories, unharmonized/unreadable statutory migration/OEL tables, or unread vendor pack PDFs.

---

## Summary Matrix (Wired Phase 0 Baseline)

| Code | Name    | Languages                 | Group      | Currency (Dec.) | Cones         | Library | Emergency                                                         | Poison Line                                                          | Workplace Agency / Silica OEL                | Food Contact (Pb / Cd)                               | Raw-Material Shops                           |
| ---- | ------- | ------------------------- | ---------- | --------------- | ------------- | ------- | ----------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------- | -------------------------------------------- |
| `SN` | Senegal | `['fr', 'wo', 'ff']`      | `africa`   | `XOF` (**0**)   | `temperature` | `'EU'`  | `17`, `18`, `15 15` (`15`) (`verified`)                           | `+221 818 00 15 15` (CAPS Dakar, `verified` via WHO; HTTP timed out) | `DGTSS` (`verified`); silica `omitted`       | `omitted` (`ASN` ISO standards paywalled)            | `[]`                                         |
| `ML` | Mali    | `['bm', 'fr', 'ff']`      | `africa`   | `XOF` (**0**)   | `temperature` | `'EU'`  | `101`, `122` (`sante.gov.ml` `verified`; legacy `15/17/18` noted) | `[]` (planned 2027–2031 only)                                        | `DNT` (`verified`); silica `omitted`         | `omitted` (no statutory table)                       | `[]`                                         |
| `GN` | Guinea  | `['fr', 'ff']`            | `africa`   | `GNF` (**0**)   | `temperature` | `'EU'`  | `117`, `18`, `122` (`gouvernement.gov.gn` `verified`; no SAMU)    | `[]` (INSP lab only)                                                 | `IGT` (`verified`); silica `omitted`         | `omitted` (no statutory table)                       | `[]`                                         |
| `HT` | Haiti   | `['ht', 'fr']`            | `americas` | `HTG` (2)       | `temperature` | `'US'`  | `114` (`122`), `115`, `116` (`118` noted, `verified`)             | `[]` (absent)                                                        | `MAST` (`verified`); silica `omitted`        | `omitted` (no statutory ceramic Pb/Cd law)           | `[]`                                         |
| `RS` | Serbia  | `['sr', 'sr-Latn']`       | `europe`   | `RSD` (2)       | `temperature` | `'EU'`  | `112`, `194`, `192`, `193` (`verified`)                           | `011 360 84 40` (VMA NPCC 24/7, `verified` `vma.mod.gov.rs`)         | `Uprava za BZR` (`verified`); `92/2025` held | `omitted` (legacy `26/83`, unharmonized w/ `84/500`) | `[]` (`terramezulic.rs` Cenovnik PDF unread) |
| `AL` | Albania | `['sq']`                  | `europe`   | `ALL` (**0**)   | `temperature` | `'EU'`  | `112`, `127`, `128` (`verified`; `129` `secondary` noted)         | `[]` (WHO confirmed absent)                                          | `ISHPSHSH` (`verified`); silica `omitted`    | `omitted` (`Udhëzim 8/2008` unread)                  | `[]`                                         |
| `XK` | Kosovo  | `['sq', 'sr', 'sr-Latn']` | `europe`   | `EUR` (2)       | `temperature` | `'EU'`  | `112`, `192`, `193`, `194` (`verified`)                           | `[]` (absent)                                                        | `IP` (`verified`); silica `omitted`          | `omitted` (`Reg. 20/2016` framework only)            | `[]`                                         |
| `ER` | Eritrea | `['ti']`                  | `africa`   | `ERN` (2)       | `temperature` | `'EU'`  | `113`, `116`, `122244` (UK FCDO `verified`; `114` omitted)        | `[]` (WHO confirmed absent)                                          | `omitted` (`molsw.gov.er` unreachable)       | `omitted` (no published table)                       | `[]`                                         |
| `LS` | Lesotho | `['st', 'en']`            | `africa`   | `LSL` (2)       | `temperature` | `'US'`  | `112`, `121`, `122`, `123` (`verified`)                           | `[]` (WHO confirmed absent)                                          | `MoLE` (`verified`); silica `omitted`        | `omitted` (no published table)                       | `[]`                                         |

**Existing regions updated:** `ZA` (`+ 'st'`), `KE` (`+ 'ki'`), `GH` (`+ 'ak'`), `UG` (`+ 'lg'`), `ET` (`+ 'ti'`). `NG` and `CM` remain unchanged (`ff` uses Senegalese Pulaar `ñ` anchored on `SN`/`ML`/`GN`). `COUNTRY_OF.set('st', 'ZA')` in `client/app/core/first-render.ts` keeps Sesotho pages prerendered for `ZA` (matching South African Sesotho `st-ZA` and CLDR `st`).

---

## Owner Decisions Recorded (2026-11-30)

1. **Both Serbian scripts (`sr` Cyrillic + `sr-Latn` Latin):** Ship both alongside each other under `RS` and `XK`, anchored at `RS`.
2. **All evaluated regions included:** Include `ER` (`ET` also adds `'ti'`), `XK`, `GN`, and `LS` (with `COUNTRY_OF.st = 'ZA'`, `LS` `cones: 'temperature'`).
3. **Material libraries:** `'EU'` for `RS`, `AL`, `XK`, `SN`, `ML`, `GN`, and `ER`; `'US'` for `HT` and `LS`.
4. **Regulatory & safety line calls:**
   - **`ML` emergency:** Use `.gov.ml` short codes `101` (Police) and `122` (Protection Civile), noting legacy `15`/`17`/`18` and toll-free `80 00 12 01` / `80 00 11 15`.
   - **`SN` poison (`+221 818 00 15 15`, CAPS Dakar Fann):** `http://www.centreantipoison.sn` timed out on `2026-11-30` (`curl`), so wire as `verified` citing the official WHO World Directory of Poisons Centres (`https://www.who.int/tools/world-directory-of-poisons-centres`).
   - **`RS` silica/food/shops:** Ship verified VMA NPCC poison line (`011 360 84 40`) and `Uprava za bezbednost i zdravlje na radu`, keeping `silica` (`92/2025`), legacy `26/83` food rules, and `terramezulic.rs` omitted in Phase 0 until read verbatim.
   - **`AL` / `HT` / `ER`:** Keep `AL` (`112`, `127`, `128`, noting `129`), `HT` (`114` also `122`, `115`, `116`, noting `118`), and `ER` (`113`, `116`, `122244` via UK FCDO; MoH `status: 'unverified'` since `moh.gov.er` is unreachable).
5. **`plainNotice`:** `false` (standard notice) for `sr` and `sr-Latn`; `true` for `sq`, `ht`, `ff`, `wo`, `bm`, `ak`, `ti`, `lg`, `st`, `ki`.

---

## Region Notes & Sources

- **`SN` (Senegal):** Emergency `17` (Police, FCDO/Diplomatie), `18` (Fire, FCDO/Diplomatie), `15 15` (`tel: '1515'`, `also: '15'`, `alsoTel: '15'`, SAMU `https://samu.sn/`). Poison CAPS CHNU Fann `+221 818 00 15 15` (`who.int`). Ministry `https://www.sante.gouv.sn/`. Labor `DGTSS` (`https://dgtss.gouv.sn/`).
- **`ML` (Mali):** Emergency `101` (Police), `122` (Protection Civile, `https://www.sante.gov.ml/`). Ministry `https://www.sante.gov.ml/`. Labor `DNT` (`https://fonctionpublique.gouv.ml/`).
- **`GN` (Guinea):** Emergency `117` (Police), `18` (Fire), `122` (Gendarmerie, `https://www.gov.uk/foreign-travel-advice/guinea` / `gouvernement.gov.gn`). Ministry `https://sante.gov.gn/`. Labor `IGT` (`https://igt.gov.gn/`).
- **`HT` (Haiti):** Emergency `114` (`also: '122'`, US State Dept / UK FCDO), `115` (Fire, UK FCDO), `116` (CAN Ambulance, US State Dept / UK FCDO). Ministry `https://www.mspp.gouv.ht/`. Labor `MAST` (`https://mast.gouv.ht/`).
- **`RS` (Serbia):** Emergency `112`, `194` (Ambulance), `192` (Police), `193` (Fire) (`https://www.srbija.gov.rs/`). Poison `011 360 84 40` (`https://vma.mod.gov.rs/`). Ministry `https://www.zdravlje.gov.rs/`. Labor `Uprava za bezbednost i zdravlje na radu` (`https://www.minrzs.gov.rs/`).
- **`AL` (Albania):** Emergency `112`, `127` (Ambulance), `128` (Fire) (`https://www.gov.uk/foreign-travel-advice/albania/getting-help`, `akmc.gov.al`, `urgjenca.gov.al`). Ministry `https://shendetesia.gov.al/`. Labor `ISHPSHSH` (`https://inspektoriatipunes.gov.al/`).
- **`XK` (Kosovo):** Emergency `112`, `192`, `193`, `194` (`https://www.gov.uk/foreign-travel-advice/kosovo/getting-help`, `rks-gov.net`). Ministry `https://msh.rks-gov.net/`. Labor `IP` (`https://ip.rks-gov.net/`).
- **`ER` (Eritrea):** Emergency `113` (Police), `116` (Fire), `122244` (Ambulance, `https://www.gov.uk/foreign-travel-advice/eritrea`). Ministry `https://moh.gov.er/` (`status: 'unverified'`).
- **`LS` (Lesotho):** Emergency `112`, `121` (Ambulance, `https://www.gov.ls/`), `122` (Fire), `123` (Police, `https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/lesotho`). Ministry `https://health.gov.ls/`. Labor `MoLE` (`https://www.gov.ls/`).
