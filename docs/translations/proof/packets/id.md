# Native-Reading Review Packet: Indonesian (`id`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/id.md`](../id.md) (`19` `Native check` hits, `39` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `2` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/id-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 2 minor (2 total open)
- **[MINOR]** `material-names:material-names:Litharge.name#934` (`terminology`) — EN: "Litharge" — Back-translation: "Litharge" — Note: Uses adapted spelling "Litarge" (also paired with aliases "Timbal monoksida; Timbal oksida"); clear to potters and chemists. — Suggested fix: `Litarge (timbal monoksida)`
- **[MINOR]** `famous-glaze:abuja-stoneware-celadon:safety#839` (`terminology`) — EN: "Feldspar, silica, and raw clay contain respirable crystalline silica" — Back-translation: "Raw feldspar, silica, and clay contain respirable crystalline silica" — Note: Uses descriptive "yang dapat terhirup" rather than Permenaker loanword "respirabel"; id.md §2.7 explicitly marks "respirabel vs dapat terhirup" as a native-check preference and Stage A back-translated it accurately as respirable. — Suggested fix: `Feldspar, silika, dan lempung mentah mengandung silika kristalin respirabel`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L586** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `silika kristalin respirabel (RCS)` _(show English. Permenaker 5/2018 (silika kristalin, "(R)" respirable). Native check on "respirabel" vs "dapat terhirup".)_
- **L603** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; piktogram; kata sinyal; pernyataan bahaya` _(Kata sinyal "Bahaya" or "Peringatan". Native check.)_

### Ceramics, Kiln & UI Terms (13 rows; showing top 40)

- **L361** (`2.1 Glaze and its chemistry`): **glass former** → `pembentuk kaca` _(show English. Native check. The sources say "penggelas" for silica's role (via Kompas); pembentuk kaca is the plain description of the RO₂ column. UI "Pembentuk Kaca - RO₂".)_
- **L363** (`2.1 Glaze and its chemistry`): **stabilizer** → `penstabil` _(show English. No source. KBBI form of "stabilizer". UI "Penstabil - R₂O₃". Native check.)_
- **L367** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `formula Seger (UMF)` _(show English. Native check. LIPI and journal articles: "formula Seger" ("pendekatan empiris dari kimiawan Jerman"), via Jurnal UGM, LIPI, Google. KBBI's rumus is the plain word for a chemical formula, but potters and papers say formula Seger. Write "formula Seger (UMF)" once, then either. The English "unity formula" is not searched in Indonesian.)_
- **L374** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `susut pijar (LOI)` _(show English. Native check. Indonesian geology and ceramics labs write "LOI (loss on ignition)" and "susut pijar"; the UI also writes "LOI".)_
- **L397** (`2.2 Materials and oxides`): **potash (K₂O)** → `kalium (K₂O)` _(show English. Native check. Potters' "potash" is the oxide: kalium oksida. "Potas" is the fertiliser (kalium karbonat). In the safety guide "potash" is the material: kalium karbonat (check which).)_
- **L452** (`2.3 Clay, ware and firing stages`): **stoneware** → `stoneware` _(show English. Keramik88, Wikipedia ("tembikar batu" is the translation); potters write stoneware. Native check.)_
- **L460** (`2.3 Clay, ware and firing stages`): **bone dry** → `kering total` _(No source. Native check.)_
- **L475** (`2.4 Kilns, cones and firing`): **electric kiln, gas kiln, manual kiln** → `tungku listrik, tungku gas, tungku manual` _(Wikipedia ("tungku pembakaran"). Studio potters also say kiln; the Keramik88 glossary keeps "kiln sitter". Native check.)_
- **L529** (`2.5 Defects and glaze fit`): **crackle** → `retak seribu (crackle)` _(Usage; crazing made on purpose. Native check.)_
- **L531** (`2.5 Defects and glaze fit`): **crawling (crawl)** → `menggumpal (crawling)` _(show English. Native check. Keramik88: "pemisahan" or "kalis"; menggumpal reads more clearly.)_
- **L537** (`2.5 Defects and glaze fit`): **leaching (leach, leachable)** → `pelindian (leaching)` _(show English. Usage; the BPOM text speaks of extraction in acetic acid. Native check.)_
- **L559** (`2.6 Making and applying glaze`): **specific gravity (SG)** → `berat jenis` _(show English. Native check. Relative density, a ratio without units (1,45), not massa jenis (kg/m³). Kompas and ceramics notes write "berat jenis glasir". guides.density.sg: "berat jenis {value}".)_
- **L725** (`2.10 Signing in`): **two-step sign-in (2-step verification)** → `autentikasi dua langkah` _(Apple "autentikasi dua faktor"; Google "Verifikasi 2 Langkah" (a digit 2 here is a figure the English lacks: write "dua"). Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 0 probable typos, 1166 frequent unknown tokens.
