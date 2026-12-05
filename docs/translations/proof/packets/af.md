# Native-Reading Review Packet: Afrikaans (`af`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/af.md`](../af.md) (`33` `Native check` hits, `1` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `2` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/af-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 2 minor (2 total open)
- **[MINOR]** `guide:home-safety:handmade-ware#824` (`terminology`) — EN: "The FDA warns that if pottery "is not manufactured properly, this lead can leach into food and drink", and that "no amount of washing, boiling, or other process can remove lead from pottery."" — Back-translation: "The FDA warns that if earthenware "is not properly made, this lead can leach into food and drink", and that "no amount of washing, boiling or other process can remove lead from earthenware."" — Note: Renders generic "pottery" as "erdewerk" (earthenware) in the FDA quote; clear to Afrikaans readers in context while slightly narrower than ceramic ware generally. — Suggested fix: `Die FDA waarsku dat as pottebakkery "nie behoorlik vervaardig is nie, hierdie lood in kos en drank kan uitloog", en dat "geen hoeveelheid was, kook of ander proses lood uit pottebakkery kan verwyder nie."`
- **[MINOR]** `guide:home-safety:if-something-is-swallowed#817` (`naturalness`) — EN: "If a child or pet may have swallowed, breathed in or spilled a glaze material, call the poison line for your region now, even if they seem fine." — Back-translation: "If a child or pet may have swallowed, inhaled or spilled a glaze raw material, call the poison helpline for your region now, even if it looks like nothing is wrong with them." — Note: Idiomatic Afrikaans phrasing ("selfs as dit lyk of niks met hulle skort nie"); preserves full urgency and double-negation grammar. — Suggested fix: `As 'n kind of troeteldier dalk 'n glasuurgrondstof ingesluk, ingeasem of gemors het, bel nou die gifhulplyn vir jou streek, selfs al lyk hulle gesond.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L196** (`2.7 Health and safety`): **respirable crystalline silica** → `respireerbare kristallyne silika` _(Always keep kristallyne; not inasembare (= inhalable). Native check)_
- **L199** (`2.7 Health and safety`): **opaque, opacifier** → `ondeurskynend / opaak; vertroebelaar` _(Stops light (usually white), never dark. Native check)_
- **L206** (`2.7 Health and safety`): **respirator** → `respirator; asemhalingsmasker` _(Native check)_

### Ceramics, Kiln & UI Terms (23 rows; showing top 40)

- **L121** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `Seger-formule (UMF)` _(Native check)_
- **L122** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `gloeiverlies (LOI)` _(nl gloeiverlies. Native check)_
- **L126** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `blink, satyn, mat` _(Native check)_
- **L127** (`2.1 Glaze and its chemistry`): **flux** → `vloeimiddel` _(Native check)_
- **L135** (`2.2 Materials and oxides`): **kaolin, ball clay** → `kaolien; balklei` _(balklei Native check)_
- **L137** (`2.2 Materials and oxides`): **whiting** → `kalksteen (whiting)` _(Native check)_
- **L139** (`2.2 Materials and oxides`): **colorant, stain** → `kleurstof; stain` _(Native check)_
- **L148** (`2.3 Clay, ware and firing stages`): **clay, clay body** → `klei; kleiliggaam` _(Native check on kleiliggaam)_
- **L150** (`2.3 Clay, ware and firing stages`): **bisque** → `biskwiet; biskwietbak (firing)` _(Native check)_
- **L151** (`2.3 Clay, ware and firing stages`): **glaze firing** → `glasuurbak` _(Native check)_
- **L152** (`2.3 Clay, ware and firing stages`): **slip, engobe** → `glipklei (slip); engobe` _(Native check)_
- **L160** (`2.4 Kilns, cones and firing`): **firing, to fire** → `bak; die bak` _(Native check (brand is also heard))_
- **L161** (`2.4 Kilns, cones and firing`): **cone** → `kegel` _(Native check)_
- **L162** (`2.4 Kilns, cones and firing`): **kiln shelf** → `oondrak` _(Native check)_
- **L163** (`2.4 Kilns, cones and firing`): **kiln wash** → `rakdeklaag` _(Coating on shelves; never oondwas. Native check)_
- **L164** (`2.4 Kilns, cones and firing`): **witness cone** → `getuiekegel` _(Native check)_
- **L173** (`2.5 Defects`): **crazing** → `haarlynbarsies (crazing)` _(Native check)_
- **L174** (`2.5 Defects`): **crawling** → `kruip (crawling)` _(Native check)_
- **L175** (`2.5 Defects`): **pinholing** → `speldeprikgaatjies` _(Native check)_
- **L176** (`2.5 Defects`): **leaching, leach test** → `uitloging; uitlogingstoets` _(Metals in general (lead, cadmium, barium …), never lead alone. Native check)_
- **L182** (`2.6 Making and applying glaze`): **batch** → `mengsel; bondel` _(Native check)_
- **L186** (`2.6 Making and applying glaze`): **test tile** → `toetsteël` _(Native check)_
- **L252** (`2.9 Round 14 terms (2026-11-04)`): **slurry** → `flodder` _(Native check (glasuurbry possible).)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 0 probable typos, 2121 frequent unknown tokens.
