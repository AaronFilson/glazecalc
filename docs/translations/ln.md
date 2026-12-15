# Lingála: mibeko ya bokomi mpe dikisionɛlɛ (style sheet and glossary)

For translating Glazecalc into **Lingala (`ln`, Latin script with `ɛ`/`ɔ`)** in standard 1976 Kinshasa/Brazzaville Lingala orthography (`Lingála`, `dir: 'ltr'`, Unicode **NFC**), written for potters in the Democratic Republic of the Congo (`CD`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `ln` message, email, and guide follows this page so that a potter meets one consistent term for one concept across the entire app.

**Notice: `plainNotice: true`.** Lingala (`ln`) is a `plainNotice` language (`docs/round-17-prep.md`). Machine and AI translation of Lingala ceramic chemistry and regulatory text has very thin published verification compared with European or East Asian languages, so the notice stays plain, links directly to the English page, and keeps a short reminder visible at the top of every page once dismissed. Keep every technical prose bridge clear and never shorten the notice strings.

**What the sources could and could not give.** Lingala has well-attested traditional pottery and everyday element terms (**mabele ya lima** / **mabele ya pɔtɔpɔtɔ** potter's clay, **mbɛki** pot/vessel, **mɔtɔ** fire, **lituka** hearth/kiln, **putulu** ash/dust, **mbódi** lead, **siliki** silicon, **ebende** iron, **motako** copper, **mayi** / **mai** water). However, no online Lingala ceramics-supply catalogue, glaze-chemistry textbook, pyrometric cone chart, or GHS/SDS terminology was found during Round 17 scoping (`docs/round-17-prep.md`, `docs/round-17-regions.md`). In DR Congo, secondary/university chemistry and ceramic instruction use **Congolese (DRC) French**. Accordingly:

- Attested Lingala craft and element words are used directly (without combining tone marks in everyday UI/prose).
- Modern ceramic chemistry, oxide names, UMF/Seger stoichiometry, kiln controllers, pyrometric cones, and GHS/respirator terms are bridged cleanly via **DRC French** (`silice`, `kaolin`, `feldspath`, `fritte`, `émail`, `oxyde`, `cône pyrométrique`, `masque respiratoire`) together with `{{en: ...}}` in guides and `<en>...</en>` in tagged UI messages where `terms.md` marks **show English**.
- Unverified technical terms, UI software conventions, and choices are marked **`Native check`** / **`No source`** below for review by Lingala-speaking potters.
- **Region (`CD`):** `docs/round-17-regions.md` (Section 3) verifies DR Congo emergency numbers **`112`** (Police Nationale Congolaise, Kinshasa) and **`118`** (Fire / Sapeurs-Pompiers, Kinshasa), noting limited coverage outside Kinshasa and no general emergency medical/ambulance number, no confirmed national public poison hotline (`poison: []`), no statutory numeric silica OEL (`workplace` omitted), and no confirmed ceramic Pb/Cd migration table (`food` omitted, `shops: []`). Currency is Congolese Franc (`CDF`, 2 decimal digits: `1.234,50 FC`).

## 1. Style sheet

### Script, orthography, and normalization

- **Orthography:** Standard 1976 Kinshasa/Brazzaville Lingala Latin orthography (`a b c d e ɛ f g gb h i k kp l m mb mp n nd ng nk ns nt ny nz o ɔ p r s t u v w y z`). Write **`ɛ` (`U+025B`), `Ɛ` (`U+0190`), `ɔ` (`U+0254`), `Ɔ` (`U+0186`)** cleanly; never substitute `e` or `o` for `ɛ` or `ɔ` in Lingala words (`mbɛki`, `mɔtɔ`, `pɔtɔpɔtɔ`, `pɛtɛɛ`, `bokɛngi`, `kɔtisa`, `zɔngisa`, `bɔngisa`, `mɔkɔ`).
- **Tone marks:** Omit combining tone marks in everyday UI and prose (since `ɛ`/`ɔ` lack precomposed tone codepoints and standard Kinshasa digital UI omits tone marks), keeping only the precomposed acute accent in **`Lingála`** where standard and standard precomposed accents in French loanwords (`é`, `è`, `ê`, `à`, `ô`, `ç`).
- **Normalization:** Unicode **NFC** everywhere (`text.normalize('NFC') === text`). No stray zero-width characters (`U+200B`, `U+200C`, `U+200D`).
- **Apostrophe:** Use the typographic apostrophe **`’` (`U+2019`)** wherever a French loanword or quoted English term uses an apostrophe (`d’émail`, `l’alumine`), avoiding straight `'` in ICU messages so it never interacts with `{`, `}`, or `#`. Prefer Lingala `ya` (`ya Orton`, `ya Digitalfire`) over possessive `'s`.

### Register, buttons, and syntax

- **Register:** Clear, respectful, plain everyday Kinshasa Lingala, addressing one reader with **`yo` / `ya yo` / `o-`** (`Pona`, `Kɔtisa`, `Lata`, `soki otumbi...`). Use **`biso` / `to-`** where the English says "we" (Glazecalc: `Tolakisi`, `Tokoki`). Avoid slang or overly literary archaic forms. **Native check**.
- **Buttons and menu commands:** Bare imperative verb stem without trailing period (`Bomba` Save, `Bomba lokola kopi` Save as a copy, `Bakisa` Add, `Longola` Remove, `Tika` / `Boya` Cancel, `Kokanisa` Compare, `Nyata` Print, `Kota` Sign in, `Bima` Sign out). **Native check**.
- **Headings, tabs, and field labels:** Noun phrases in sentence case (`Paramètres`, `Mikanda ya recette`, `Biloko ya émail`, `Kombo ya eloko:`). Keep colons on field labels where the English has one, without adding a space before `:` (`Kombo:` / `Nkombo:`).
- **Ongoing actions:** `Ezali kobomba…`, `Ezali kolongola…`, `Ezali kotinda…`.
- **Errors:** Clear, direct statements ending with `.` (`Ekoki kobomba te.`, `Likambo mɔkɔ ezali malamu te.`).
- **Safety modal verbs (never soften or strengthen):**
  - "must" -> **esengeli** / **osengeli mpenza**
  - "must not" / "never" -> **esengeli te** / **osengeli ata mɔkɔ te** / **ata mbala mɔkɔ te**
  - "should" -> **esengeli** / **ekoki kozala malamu** (keep "should" distinct from "must" where both appear: **ekoki kozala malamu / esengeli** vs **esengeli mpenza**)
  - "may" (hazard/possibility) -> **ekoki**
  - "some" (e.g., "may contain some fine quartz") -> **ndambo ya** / **mwa ndambo ya** (never soften to "a little" where English distinguishes them).

### Capitalization and punctuation

- **Capitalization:** Sentence case everywhere (no English Title Case). Languages (`Lingála`, `Falanse`, `Angelezɛ`), days, and months stay lowercase in Lingala prose except at the start of a sentence (or `Lingála` proper name). Trade names, codes, and abbreviations (`Orton`, `Seger`, `Glazecalc`, `UMF`, `LOI`, `SG`, `GHS`, `SDS`) keep their standard casing.
- **Punctuation:** Standard Latin punctuation (`.`, `,`, `:`, `;`, `?`, `!`) with no space before punctuation marks. Quotations use `“…”` or `"..."` matching the English. Ranges use an en dash `–` without spaces, unit once at the end (`1222–1240 °C`, `cônes 06–04`). Ratios keep unspaced colons (`{ratio}:1`, `0,2:0,8`).

### Numbers, digits, units, and dates (`decimalPoint('ln') === false`)

- **Digits:** ASCII digits **`0–9`** always.
- **Decimals and grouping (CLDR `ln-CD`):**
  - **Decimal comma `,`**: `1,5`, `0,01 g`, `100,086 g`, `3,5 µg/dL`, `SG 1,45` (except inside guide marks `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}`, which MUST remain verbatim with `.`).
  - **Thousands:** 4-digit numbers are **ungrouped** (`1222 °C`, `2232 °F`, `1000 g`, `5000 g`); 5-digit and larger numbers use a **period `.`** (`12.500 g`, `20.000`).
- **Units:** Keep ALL international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `lb`, `oz`, `mm`, `cm`, `m³`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `µg/dL`, `µg/mL`, `mg/m³`, `µm`) untouched. Put a space before every unit (`100 g`, `1222 °C`), and **no space before `%`** (`5%`, `15%`, matching CLDR `ln-CD`).
- **Inches and feet:** Use DRC French measurement words **`pouce`** / **`pouces`** (inch/inches) and **`pied`** / **`pieds`** (foot/feet), keeping the metric equivalent in brackets (`18 pouces (46 cm)`, `3 pieds (0,9 m)`).
- **Dates & clock times:** Gregorian dates with Lingala month names (without combining tone marks: `sanza ya yambo`, `sanza ya mibale`, `sanza ya misato`, `sanza ya minei`, `sanza ya mitano`, `sanza ya motoba`, `sanza ya nsambo`, `sanza ya mwambe`, `sanza ya libwa`, `sanza ya zomi`, `sanza ya zomi na moko`, `sanza ya zomi na mibale`), e.g. `14 sanza ya zomi 2026`. Always use the **24-hour clock** (`20:00`, `08:00 tee na 20:00`). Never turn a written-out number ("two coats") into a digit, and never insert a digit not present in the English.

### Plural forms (CRITICAL: `0 -> one` and `1 -> one`)

CLDR `Intl.PluralRules('ln')` has two categories: **`one`** and **`other`**, where **`one` selects BOTH `0` AND `1`** (`0 -> one`, `1 -> one`, `2 -> other`, `1.5 -> other`).

- Every ICU `{arg, plural, ...}` MUST provide both `one {...}` and `other {...}`.
- Keep `=0 {...}` and `=1 {...}` wherever the English already has them.
- **CRITICAL (`plural_one_tests.ts` / `i18n-check.mjs`):** Whenever the English `one {...}` branch omits `#` (meaning strictly `1`, e.g., `"your passkey"`, `"the material"`, `"A number"`) and has no `=0`, you **MUST add explicit `=1 {...}`** before `one {...}` and ensure `one {...}` uses `#` (or plural-safe wording for `0`). Example:

```text
{count, plural, =1 {Lelo, longola passkey na yo na nse ya Ba-passkey, awa na likolo.} one {Lelo, longola ba-passkey # na yo na nse ya Ba-passkey, awa na likolo.} other {Lelo, longola ba-passkey # na yo na nse ya Ba-passkey, awa na likolo.}}
```

Lingala nouns normally take the plural prefix `ba-` or `bi-`/`ma-` (e.g., `eloko` / `biloko`, `recette` / `ba-recette`, `mokolo` / `mikolo`, `likomi` / `makomi`), while after a numeral the noun may also remain invariant in spoken Kinshasa Lingala; in ICU `other`, using the clear plural (`biloko #`, `mikolo #`, `ba-recette #`) is clearest.

### Cones and the unity formula

- **Orton cones:** `cône Orton` (`cône 6`, `cône 06`, always keeping the leading zero: "cone 06" -> `cône 06`). "fire to cone 6" -> `kotumba tee na cône 6`. **SK cones:** `cône SK` (`SK 6a`, `SK 8`). Never convert Seger/SK numbers to Orton numbers.
- **Unity formula:** `formule de Seger (UMF)` or `formule unitaire (UMF)` at first use, then `UMF` / `formule unitaire`. Short UI labels: `Formule unitaire` / `UMF:`. Keep `UMF`, `LOI`, `SG` as Latin abbreviations.

### Guide titles (exact match across all 22 files)

| Key                        | English                                   | Lingala (`ln`)                                   | Status       |
| -------------------------- | ----------------------------------------- | ------------------------------------------------ | ------------ |
| `glazingBasics`            | Glazing from first principles             | Makambo ya ebandeli ya émail                     | Native check |
| `makingAGlaze`             | How to make a glaze                       | Ndenge ya kosala émail                           | Native check |
| `safeMixing`               | Safe mixing and ventilation               | Kosangisa na bokɛngi mpe mopepe ya malamu        | Native check |
| `homeSafety`               | Don't poison your family                  | Kopesa libota na yo ngɛngɛ te                    | Native check |
| `firing`                   | Firing a basic kiln                       | Kotumba na four ya pɛtɛɛ                         | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | Koteya kotanga mituya ya émail                   | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | Yekola na mateya ya ofele ya émail ya John Britt | Native check |

The `homeSafety` title keeps the English's direct imperative warning, never softened.

### Pitfalls

- **mabele**: means earth/soil in general. Always say **mabele ya lima** (or **mabele ya pɔtɔpɔtɔ**) for potter's clay, never bare `mabele` where garden soil could be meant.
- **mbodi (`mbódi`)**: lead (Pb). Always clarify with `(lead, Pb)` or `(Pb)` on first use in safety/chemistry contexts so it is unmistakably the toxic metal.
- **silice** vs **siliki** vs **silicone**: `silice` is silicon dioxide (SiO₂); `siliki` is the chemical element silicon (Si); `silicone` is the synthetic rubber. Never mix them.
- **lituka** vs **four**: `lituka` is a cooking hearth/stove; use **four** (or **four ya mbɛki**) for a ceramic kiln so no reader confuses it with a kitchen stove.
- **langi** vs **émail**: `langi` is paint or colour, never glaze. Glaze is **émail** (with gloss `molato ya verre` at first use).
- **putulu**: means both "dust" and "ash" in Lingala. Write **putulu ya mabele / poussière** for airborne dust and **putulu ya mabaya** (wood ash) / **putulu ya matiti** (straw ash) for ash.
- **masque respiratoire** vs **respirateur**: never write `respirateur` alone (which means a hospital ventilator in French); write **masque respiratoire (respirator)**.
- **eloko** / **biloko**: used for raw materials (`biloko ya émail`). Keep **bisaleli** for tools/equipment.

## 2. Glossary

Rows marked **show English** take `<en>...</en>` in tagged UI messages and `{{en: ...}}` in guides at first use in each section. Every unverified technical term is marked **No source / Native check**.

### 2.1 Glaze and its chemistry

| English                                         | Lingala (`ln`)                                                                        | Notes                                                        |
| ----------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| glaze **show English**                          | émail (molato ya verre); kotya émail                                                  | DRC French bridge; never `langi`/`vernis`. **Native check**. |
| glass former **show English**                   | vitrifiant (mokeli ya verre)                                                          | No source, **Native check**.                                 |
| flux **show English**                           | fondant (monyangwisi)                                                                 | DRC French bridge; **Native check**.                         |
| stabilizer **show English**                     | stabilisant (molendisi)                                                               | DRC French bridge; **Native check**.                         |
| oxide                                           | oxyde                                                                                 | DRC French chemistry; formulas kept verbatim.                |
| R₂O and RO                                      | R₂O mpe RO                                                                            | Symbols kept verbatim.                                       |
| alkali, alkaline                                | alcali, alcalin                                                                       | DRC French chemistry.                                        |
| unity molecular formula (UMF) **show English**  | formule unitaire (UMF) / formule de Seger                                             | Short UI: `Formule unitaire`, `UMF:`. **Native check**.      |
| unity                                           | na bomɔkɔ (unité, etali 1)                                                            | `en unité` -> `ebongisami na 1`. **Native check**.           |
| limit formula (target formula) **show English** | formule limite / formule cible                                                        | Keep distinct from legal exposure limits. **Native check**.  |
| silica to alumina ratio **show English**        | rapport silice/alumine                                                                | DRC French bridge; `{ratio}:1`. **Native check**.            |
| flux balance                                    | bokokani ya ba-fondants                                                               | **Native check**.                                            |
| oxide analysis (chemical analysis)              | analyse ya ba-oxydes / analyse chimique                                               | DRC French chemistry.                                        |
| formula (raw, fired)                            | formule (ya mibeso / ya liboso ya kotumba; ya nsima ya kotumba)                       | **Native check**.                                            |
| loss on ignition (LOI) **show English**         | perte au feu (LOI)                                                                    | Keep `LOI` abbreviation. **Native check**.                   |
| mole                                            | mole                                                                                  | DRC French chemistry (`mol`).                                |
| molecular weight                                | kilo ya mole (masse molaire)                                                          | DRC French chemistry. **Native check**.                      |
| equivalent weight, fired weight                 | kilo ya équivalent, kilo nsima ya kotumba                                             | **Native check**.                                            |
| melt (noun)                                     | émail oyo enyangwi (bain en fusion)                                                   | Never `bain` (the slurry). **Native check**.                 |
| thermal expansion **show English**              | dilatation thermique                                                                  | DRC French physics/chemistry.                                |
| stiff, fluid, runny (viscosity)                 | makasi (visqueux), pɛtɛɛ (fluide), ekoki kotiyola (coulant)                           | **Native check**.                                            |
| raw, fired                                      | ya mibeso (cru), etumbami (cuit)                                                      | Not uncooked food; **Native check**.                         |
| gloss, satin, matte                             | engɛngi (brillant), satiné, mat (engɛngi te)                                          | **Native check**.                                            |
| opaque, transparent, translucent, clear         | opaque (ekangaka miso), transparente (emonisaka na kati), translucide, polele (clear) | **Native check**.                                            |
| stable, durable                                 | stable (ebongwani te), ekoumela (résistant)                                           | **Native check**.                                            |
| crystals, crystalline                           | ba-cristaux, cristalline                                                              | Keep `silice cristalline` distinct for dust hazard.          |
| boron blue                                      | « bleu de bore »                                                                      | Keep quotation marks. **Native check**.                      |
| celadon                                         | céladon                                                                               | Loanword.                                                    |
| tenmoku (temmoku)                               | tenmoku (temmoku)                                                                     | Loanword.                                                    |

### 2.2 Materials and oxides

| English                                   | Lingala (`ln`)                                                                         | Notes                                                     |
| ----------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| silica (SiO₂) **show English**            | silice (SiO₂)                                                                          | DRC French; never `siliki` (Si) or `silicone`.            |
| alumina (Al₂O₃)                           | alumine (Al₂O₃)                                                                        | Formal: `oxyde d’aluminium`.                              |
| boron (B₂O₃)                              | bore (B₂O₃)                                                                            | Formal: `oxyde borique`.                                  |
| potash (K₂O) **show English**             | potasse (K₂O)                                                                          | Distinct from `carbonate de potassium`.                   |
| soda (Na₂O) **show English**              | soude (Na₂O)                                                                           | Distinct from `carbonate de soude` (soda ash).            |
| lithium (Li₂O)                            | lithium (Li₂O)                                                                         | DRC French chemistry.                                     |
| calcium, lime (CaO)                       | calcium, chaux (CaO)                                                                   | Not the fruit (`citron vert`).                            |
| magnesium, magnesia (MgO)                 | magnésium, magnésie (MgO)                                                              | DRC French chemistry.                                     |
| barium (BaO), barium carbonate            | baryum (BaO), carbonate de baryum                                                      | Toxic in raw carbonate form.                              |
| strontium (SrO)                           | strontium (SrO)                                                                        | Less toxic stand-in for barium.                           |
| zinc (ZnO), zinc oxide                    | zinc (ZnO), oxyde de zinc                                                              | DRC French chemistry.                                     |
| lead (PbO)                                | mbodi (lead, PbO) / oxyde de plomb                                                     | Attested `mbódi` (Wikipedia); keep `(Pb)`/`(lead)` clear. |
| iron (red, black iron oxide)              | ebende (fer), oxyde ya ebende ya motane / ya moindo                                    | Attested `ebende` (iron).                                 |
| titanium, titania (TiO₂)                  | titane, dioxyde de titane (TiO₂)                                                       | DRC French chemistry.                                     |
| raw materials (materials)                 | biloko ya ebandeli / biloko ya émail                                                   | UI tab/column `Biloko`. **Native check**.                 |
| feldspar (spar) **show English**          | feldspath                                                                              | DRC French geology.                                       |
| nepheline syenite **show English**        | néphéline syénite                                                                      | DRC French geology.                                       |
| Cornish stone                             | Cornish stone                                                                          | Trade/mineral name kept.                                  |
| kaolin **show English**                   | kaolin                                                                                 | DRC French geology/ceramics.                              |
| calcined                                  | calciné (etumbami liboso)                                                              | **Native check**.                                         |
| ball clay **show English**                | ball clay (mabele ya lima ya pɛtɛɛ)                                                    | Loan + gloss. **Native check**.                           |
| bentonite                                 | bentonite                                                                              | Mineral name.                                             |
| slip clay                                 | mabele ya lima oyo enyangwaka (argile fusible)                                         | **Native check**.                                         |
| whiting **show English**                  | blanc de Meudon / carbonate de calcium (whiting)                                       | **Native check**.                                         |
| dolomite, talc                            | dolomite, talc                                                                         | Mineral names.                                            |
| wollastonite                              | wollastonite                                                                           | Mineral name.                                             |
| flint **show English**                    | silex (flint)                                                                          | DRC French + English bridge.                              |
| quartz                                    | quartz                                                                                 | Mineral name.                                             |
| frit **show English**                     | fritte                                                                                 | DRC French ceramics.                                      |
| raw borates (borax, colemanite, ulexite)  | borates ya mibeso (borax, colémanite, ulexite)                                         | **Native check**.                                         |
| soda ash, bone ash, wood ash              | carbonate de soude (soda ash), putulu ya mikwa (bone ash), putulu ya mabaya (wood ash) | Attested `putulu` (ash).                                  |
| colorant **show English**                 | colorant (mopesi-langi)                                                                | DRC French + Lingala gloss. **Native check**.             |
| stain **show English**                    | stain (colorant pré-cuit)                                                              | Never `litɔnɔ` (spot/dirt). **Native check**.             |
| cobalt, copper, chrome, manganese, nickel | cobalt, motako (cuivre), chrome, manganèse, nickel                                     | Attested `motako` (copper).                               |
| rutile, opacifier, zircon, suspender      | rutile, opacifiant, zircon, agent de suspension                                        | DRC French ceramics. **Native check**.                    |
| refractory                                | réfractaire (ebatelaka mɔtɔ)                                                           | **Native check**.                                         |

### 2.3 Clay, ware and firing stages

| English                               | Lingala (`ln`)                                               | Notes                                        |
| ------------------------------------- | ------------------------------------------------------------ | -------------------------------------------- |
| clay body (body) **show English**     | mabele ya lima (pâte céramique)                              | Attested `mabele ya lima`. **Native check**. |
| ware (pot, piece)                     | mbɛki (biloko ya mabele ya lima), eloko                      | Attested `mbɛki`.                            |
| functional ware                       | mbɛki ya kolya mpe komela                                    | **Native check**.                            |
| earthenware **show English**          | faïence (mbɛki ya mɔtɔ moke)                                 | DRC French ceramics. **Native check**.       |
| stoneware **show English**            | grès (mbɛki ya mɔtɔ makasi)                                  | DRC French ceramics. **Native check**.       |
| porcelain                             | porcelaine                                                   | DRC French ceramics.                         |
| vitreous, porous                      | vitrifié (lokola verre), ya mabulu (poreux)                  | **Native check**.                            |
| greenware **show English**            | mbɛki ya mibeso (etumbami naino te)                          | Not green in colour. **Native check**.       |
| leather-hard, bone dry                | makasi kasi ya mwa mai (cuir), ekauki nyɔnsɔ                 | **Native check**.                            |
| bisque (UK: biscuit) **show English** | biscuit (kotumba ya liboso)                                  | DRC French ceramics. **Native check**.       |
| glaze firing **show English**         | kotumba ya émail                                             | **Native check**.                            |
| once-firing **show English**          | kotumba mbala mɔkɔ                                           | **Native check**.                            |
| slip, engobe, underglaze              | barbotine (slip), engobe, sous-émail                         | DRC French ceramics. **Native check**.       |
| foot, low/mid/high fire, raku         | likolo ya nse (pied), mɔtɔ moke / ya katikati / makasi, raku | **Native check**.                            |

### 2.4 Kilns, cones and firing

| English                                                                                | Lingala (`ln`)                                                             | Notes                                                                      |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| electric / gas / manual kiln                                                           | four ya kura / ya gaze / ya mabɔkɔ                                         | `four` is standard in Kinshasa; distinguish from `lituka` (kitchen stove). |
| firing, to fire, load                                                                  | kotumba; bokɔtisi na four (charge)                                         | Attested `kotumba` (to fire/bake).                                         |
| kiln shelf, element                                                                    | plateau ya four, résistance ya four                                        | Never `étagère` or `élément` (chemical). **Native check**.                 |
| cone (pyrometric cone) **show English**                                                | cône pyrométrique (cône)                                                   | Keep leading zero (`cône 06`).                                             |
| witness cone **show English**                                                          | cône témoin                                                                | DRC French bridge. **Native check**.                                       |
| cone pack **show English**                                                             | trio de cônes (cone pack)                                                  | **Native check**.                                                          |
| heatwork **show English**                                                              | mosala ya mɔtɔ (heatwork)                                                  | **Native check**.                                                          |
| heating rate, peak, ramp **show English**, hold **show English**                       | mbangu ya mɔlunge, nsɔngɛ (pic), rampe, palier (hold)                      | **Native check**.                                                          |
| controller, cone offset                                                                | programmateur, décalage ya cône (offset)                                   | **Native check**.                                                          |
| kiln sitter **show English**, limit timer                                              | kiln sitter, minuterie limite                                              | Keep `kiln sitter` as loan. **Native check**.                              |
| pyrometer, thermocouple, peephole                                                      | pyromètre, thermocouple, libulu ya kotala                                  | **Native check**.                                                          |
| vent, downdraft vent, hood vent                                                        | ventilateur ya four, aspiration na nse, hotte                              | **Native check**.                                                          |
| candling **show English**, quartz inversion **show English**                           | préchauffage (candling), inversion du quartz                               | **Native check**.                                                          |
| oxidation **show English**, reduction **show English**, drop-and-hold **show English** | oxydation, réduction, kokita mpe kokanga (drop-and-hold)                   | **Native check**.                                                          |
| kiln wash, stilt, cookie                                                               | enduit ya plateau (kiln wash), trépied (stilt), disque ya biscuit (cookie) | **Native check**.                                                          |

### 2.5 Defects and glaze fit

| English                                                             | Lingala (`ln`)                                                          | Notes                                                           |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| glaze fit **show English**                                          | bokokani ya émail mpe mabele                                            | **Native check**.                                               |
| crazing **show English**, crackle                                   | tressaillage (mikɔlɔtɔ mikɛmikɛ), craquelure                            | Not "crazy". **Native check**.                                  |
| shivering **show English**                                          | écaillage (kopanzana ya biteni ya mpia)                                 | Not shivering with cold. **Native check**.                      |
| crawling **show English**                                           | retrait (émail ekangami esika mɔkɔ)                                     | Keep baby crawling distinct in `home-safety`. **Native check**. |
| pinholing **show English**, blistering                              | ba-trous mikɛmikɛ (pinholing), cloques / cratères                       | **Native check**.                                               |
| running, devitrification **show English**, dunting **show English** | kotiyola (running), dévitrification, fêlure de choc thermique (dunting) | **Native check**.                                               |
| leaching **show English**                                           | lixiviation (kobima ya bibende na bilei)                                | **Native check**.                                               |

### 2.6 Making and applying glaze

| English                                                                                              | Lingala (`ln`)                                                                                   | Notes                                                        |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| batch, batch recipe                                                                                  | lot / quantité ya kosangisa (batch), recette ya batch                                            | **Native check**.                                            |
| scale (weighing), tare                                                                               | kilo / balance, tare (kozongisa na zero)                                                         | Distinct from rescaling a recipe (`kobongola bonene`).       |
| slurry **show English**, slake                                                                       | bain d’émail (slurry), kotika epɔla na mai (slake)                                               | **Native check**.                                            |
| sieve, mesh                                                                                          | kiyungulu / tamis, mesh                                                                          | Attested `kiyungulu` / DRC French `tamis`. **Native check**. |
| specific gravity (SG) **show English**, °Bé                                                          | densité spécifique (SG), degrés Baumé (°Bé)                                                      | Keep `SG`. **Native check**.                                 |
| thixotropy **show English**, flocculant **show English**, deflocculant **show English**              | thixotropie, floculant, défloculant                                                              | DRC French chemistry. **Native check**.                      |
| dipping, pouring, brushing, spraying                                                                 | kozindisa, kosopa, kopakola na pinceau, kopupola (spraying)                                      | **Native check**.                                            |
| wax resist **show English**, test tile **show English**, line blend **show English**, triaxial blend | cire ya kobatela (wax resist), tuile ya momekano (test tile), mélange en ligne, mélange triaxial | **Native check**.                                            |

### 2.7 Health and safety

Never soften warnings or change modal verbs (`must` / `should` / `may` / `never`). Keep chemical formulas and GHS codes (`H302`, `H350`, `H360FD`, `GHS08`) verbatim.

| English                                              | Lingala (`ln`)                                                        | Notes                                       |
| ---------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------- |
| dust                                                 | putulu / poussière                                                    | Clarify airborne powder vs ash.             |
| respirable crystalline silica (RCS) **show English** | silice cristalline respirable (RCS)                                   | DRC French OSH term. **Native check**.      |
| silicosis, COPD                                      | silicose (maladi ya mpema), BPCO (COPD)                               | DRC French medical. **Native check**.       |
| respirator                                           | masque respiratoire (respirator)                                      | Never bare `respirateur`. **Native check**. |
| poison, toxic, harmful                               | ngɛngɛ (poison); ezali na ngɛngɛ (toxic); ekoki kosala mabe (harmful) | Attested `ngɛngɛ`. Keep toxic > harmful.    |
| food safe **show English**, lead-free                | malamu mpo na bilei (food safe), ezangi mbodi (lead-free)             | Distinct concepts! **Native check**.        |
| liner glaze **show English**                         | émail ya kati (liner glaze)                                           | **Native check**.                           |
| local exhaust ventilation (LEV) **show English**     | aspiration na esika ya mosala (LEV)                                   | **Native check**.                           |
| safety data sheet (SDS)                              | mokanda ya bobateli (FDS / SDS)                                       | Keep `SDS` clear. **Native check**.         |
| at most / no more than                               | eleka ... te / koleka te                                              | Distinct from "less than" (`na nse ya`).    |
| at least                                             | ata / moke koleka ... te                                              |                                             |

### 2.8 The app's own words

| English                   | Lingala (`ln`)                                                       | Notes                                               |
| ------------------------- | -------------------------------------------------------------------- | --------------------------------------------------- |
| recipe, Recipes           | recette; Ba-recette                                                  | **Native check**                                    |
| studio notebook           | kaye ya atelie (carnet d’atelier)                                    | **Native check**                                    |
| Materials, Additives      | Biloko ya émail (Biloko); Babakisi mpe ba-colorant                   | **Native check**                                    |
| Compare, Settings         | Kokanisa; Paramètres                                                 | **Native check**                                    |
| Library, Standard         | Bibliotɛkɛ; Standard                                                 | **Native check**                                    |
| My materials              | Biloko na ngai                                                       | **Native check**                                    |
| Save, Save as a copy      | Bomba; Bomba lokola kopi                                             | **Native check**                                    |
| Remove, Delete            | Longola; Boma / Limwisa                                              | **Native check**                                    |
| Cancel, Sign in, Sign out | Tika; Kota; Bima                                                     | **Native check**                                    |
| Trial, Trash              | Momekano (Trial); Corbeille                                          | Never "guest".                                      |
| Translation notice        | "Lokasa oyo ebongolami uta na Angelezɛ na AI..." (plainNotice: true) | Keep full English-bridge notice verbatim in intent. |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `R₂O`, `RO`), cone numbers (`022` to `42`), mesh numbers (`80`, `325 mesh`), unit symbols (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `lb`, `oz`, `%`, `ppm`, `mg/m³`, `kWh`), codes and standards (`N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`, `EN 149`, `HEPA`, `Class M`, `ASTM C738`, `ISO 6486`, `84/500/EEC` / `84/500/CEE`, `(EU) 2017/2398`, `H360FD`, `GHS08`), trade names (`Ferro 3134`, `Custer Spar`, `Gerstley Borate`, `Orton`, `Seger`, `Skutt`, `Dawson`, `Glazecalc`), placeholders (`{name}`, `{count}`), tags (`<settings>`, `<en>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `:::orton`, `::poison-lines`).

## Clay labels (2026-12)

| English                                         | Lingala (`ln`)                                    | Note                                                                                 |
| ----------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------ |
| water of plasticity                             | mai ya plasticité                                 | As `workspace.waterHeading` and `materialSheet.waterOfPlasticity`. **Native check**. |
| particle size                                   | bonene ya biteni                                  | As the records. **Native check**.                                                    |
| finer than 1 µm                                 | biteni mike koleka 1 µm                           | Data-sheet heading. **Native check**.                                                |
| dry strength                                    | makasi nsima ya kokauka                           | Data-sheet heading. No source, **Native check**.                                     |
| density of the solids                           | densité ya biloko ya makasi                       | _biloko ya makasi_ (solids) as the records. **Native check**.                        |
| terra cotta, red earthenware, white earthenware | terre cuite, faïence ya motane, faïence ya mpɛmbɛ | Terre cuite and faïence ya mpɛmbɛ as the clay guide. **Native check**.               |
| flameware                                       | banzungu ya mɔtɔ                                  | As the records. No source, **Native check**.                                         |
| sculpture                                       | bikeko; kosala bikeko (forming)                   | As the records. **Native check**.                                                    |
| paper clay                                      | mabele ya lima ya papye                           | No source, **Native check**.                                                         |
| throwing, handbuilding                          | kosala na tour, kosala na mabɔkɔ                  | Throwing as the clay guide. **Native check**.                                        |
| slip casting, pressing                          | kosopa barbotine na moule, kofina na moule        | _moule_ as the clay guide, _kofina_ (press) as the records. **Native check**.        |
| jiggering, jollying                             | calibrage                                         | DRC French bridge; covers both. **Native check**.                                    |
| extruding                                       | extrusion                                         | DRC French; the clay guide and the records say "extrusion" too. **Native check**.    |
| terra sigillata                                 | terre sigillée                                    | DRC French bridge. **Native check**.                                                 |
| fire clay                                       | argile réfractaire                                | As the records.                                                                      |
| plasticizer                                     | plastifiant                                       | As the chemistry and the records.                                                    |
| grog                                            | chamotte                                          | As `fields.grog` ("Chamotte (grog)").                                                |
| kyanite, molochite, pyrophyllite                | kyanite, molochite, pyrophyllite                  | Mineral and trade names, as the records.                                             |
| ice water, boiling water                        | mai ya glace, mai ya kotɔka                       | As the clay guide. **Native check**.                                                 |
| pressure cooker                                 | cocotte-minute                                    | DRC French. **Native check**.                                                        |
| bend test                                       | momekano ya kogumba                               | _kogumba_ (bend) as the clay guide. **Native check**.                                |
| passed, crazed, shivered (fit result)           | elongi, esali tressaillage, esali écaillage       | As the clay guide and `recipeFit.warnFoodCrazed`. **Native check**.                  |
