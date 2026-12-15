# Malagasy (`mg`): torolalana momba ny fomba fanoratra sy voambolana (style sheet and glossary)

The rules and terms for translating Glazecalc into Malagasy (`mg`), standard literary Malagasy (Malagasy of Madagascar, Latin script, LTR, Unicode NFC), for potters in Madagascar (`MG`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `mg` message and guide follows this page: one Malagasy term for one concept.

**Notice: `plainNotice: true`.** Sourcing tier is **partial / traditional craft only**. Madagascar has a rich traditional pottery craft (_fanefena tanimanga_, _vilany tany_, _tanimanga_, _bakoly_, _lafaoro_), while modern ceramic glaze chemistry, oxides, Seger/UMF stoichiometry, pyrometric cones, and GHS safety sheets are taught and sold in French or English. Technical terms not attested in Malagasy craft dictionaries are bridged cleanly via French/English (`émail`/`glaçure`, `feldspath`, `fritte`, `silice`) with `<en>...</en>` or `{{en: ...}}` where English guides bridge terms, and unverified choices are tagged **Native check** or **No source**.

Main sources and verification:

- **Traditional Malagasy craft & general lexicon:** standard attested Malagasy terms (_tanimanga_ / _taniditra_ clay, _tanimanga fotsy_ white clay / kaolin, _vilany tany_ earthenware pot, _bakoly_ porcelain / ceramic ware, _taila_ clay tile, _lafaoro_ kiln, _mpanefy tanimanga_ potter, _afovato_ flint / silica, _firaka_ lead, _vovoka_ dust, _poizina_ poison, _mizana_ weighing scale, _sivana_ sieve). **Never use _bakolinify_** (dental tooth enamel).
- **French/English technical bridging:** French ceramics/chemistry terms (_émail_, _glaçure_, _feldspath_, _fritte_, _silice_, _alumine_, _kaolin_, _ôksida_, _kôna pyrométrique_, _formule de Seger_), matching Madagascar's technical education and French-language documentation (`docs/translations/fr.md`).
- **CLDR (`mg-MG`, Node `v24.22.0`):** verified `decimalPoint('mg') === true` (`1,234,567.89`), currency `MGA` (`Ar 1,235`, **0** decimal digits), `5%`, `2026 Okt 14`, `20:00`. Plural categories: `one` (**selects both `0` and `1`**) and `other` (`2+`, `1.5`).
- **Region data (`docs/round-17-regions.md`, Section 2 `MG`):** Madagascar (`MG`, `['mg', 'fr']`, `MGA` 0 decimals, `temperature: 'C'`, `cones: 'temperature'`, `density: 'sg'`). Pending `.gov.mg` emergency/workplace verification, translations only state what the English and region data provide.

## 1. Style sheet

**Script and NFC.** Standard Malagasy Latin orthography (`a–z`, `à`, `è`, `ì`, `ò`, `ô`, `é` in French loans), LTR, **Unicode NFC**. Never use `bakolinify` for ceramic glaze. Avoid stray zero-width joiners/spaces.

**Register.** Respectful, clear, direct second-person singular (_ianao_ / _-nao_ / imperative verbs: "Safidio ny akora.", "Sivano indroa ny émail.", "Manaova saron-tava fiarovana."). Keep sentences short and plain, matching the English. Use _Azafady_ only where the English says "please". Use inclusive, gender-neutral phrasing (_mpanefy tanimanga_, _olona_).

**Buttons, menu items, headings, labels and tabs.**

- **Buttons and menu commands:** direct imperative verb, no full stop: "Tehirizo", "Tehirizo ho dika mitovy", "Atonta", "Ampitahao", "Hanampy akora", "Fafao", "Eny, esory".
- **Headings, page titles, tabs and menus:** noun phrase ("Recette émail", "Fandrindrana", "Firaketana fandoroana").
- **Field labels:** noun phrase, keeping the colon where the English has one ("Anaran’ny akora:").
- **Ongoing actions:** "Manala…", "Mampiditra…".
- **Errors:** "Tsy voafafa…", "Tsy afaka nanala ilay fitsapana. Andramo indray azafady."

**Capitalisation.** Sentence case everywhere: capitalise only the first word and proper names (Orton, Seger, Glazecalc, SK, ISO, GHS, John Britt). Keep `Glazecalc` unchanged.

**Punctuation and spacing.**

- **Apostrophe:** use the typographic **’ (U+2019)** everywhere (_amin’ny_, _ho an’ny_, _an’ny_, _n’inona_) to prevent ICU MessageFormat quoting errors before `{`, `}` or `#` and keep `safety`, `regions`, and `records` consistent.
- Standard Latin punctuation: `.` `?` `!` `;` `:` without a space before them.
- **Quotation marks:** `"…"` for quotes as in English. Do not put UI button names in extra quotes unless the English does.
- **Ranges:** en dash without spaces, unit once at the end as in English: `1222–1240 °C`, `kôna 06–04`.

**Numbers and units (`decimalPoint('mg') === true`).**

- **ASCII digits `0–9` only.**
- **Decimal point `.`** (`1.5`, `0.01 g`), **comma for thousands** (`12,500 g`), **4-digit numbers ungrouped** (`1222 °C`, `2232 °F`, `1000 g`).
- Space before unit symbols (`100 g`, `1222 °C`, `60 °C/h`), no space before `%` (`5%`, `15%`).
- Keep `{{SG 1.45}}` and `{{2232 °F; 1222 °C}}` verbatim in guides; write `"SG 1.45"` as `SG 1.45` (or `hakitroka manokana SG 1.45`).
- Keep all international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `%`, `ppm`, `kWh`) untouched.
- **Currency (`MGA`):** Malagasy Ariary formats with **0** decimals (`Ar 1,235`). Keep foreign amounts in English safety/supplier data verbatim.
- **24-hour clock:** `20:00` (never Malagasy 12-hour colloquialisms when a number is checked).
- **Inches and feet:** keep `inch`/`inches` and `foot`/`feet` (`Native check` — `pouce`/`pied` in French, or `inch`/`foot` alongside metric in brackets as English writes them). Let us use `inch` and `foot` (or `pouce`/`pied`? Wait: keeping `inch` and `foot` avoids ambiguity with `tongotra` human foot and stays clear alongside the metric figure in brackets).
- Never invent extra figures (`1 kg` when English says `per kg` → `isaky ny kg`).

**Plural forms (CRITICAL — `one` covers BOTH `0` AND `1`).**

CLDR `Intl.PluralRules('mg')` has categories `one` (`0`, `1`) and `other` (`2+`, `1.5`):

- Because Malagasy nouns do not inflect by number, `one` with `#` reads naturally for both `0` and `1` (e.g., `# fanovana`).
- **Mandatory `=1` rule:** Whenever an English ICU plural's `one {...}` branch **omits `#`** (meaning strictly 1, e.g., `"your passkey"`, `"the material"`), you **MUST write explicit `=1 {...}`** before `one {...}`, and ensure `one {...}` includes `#` so it reads cleanly for `0`! Keep `=0 {...}` where English already has `=0`.

Example:

```
{count, plural, =1 {ny passkey-nao} one {passkey #} other {passkey #}}
```

**Cones.** **kôna Orton** (`Orton cone`), `kôna 6`, `kôna 06` (never drop the leading zero; `06` is cooler than `6`), `kôna SK` (`SK cones`), `kôna Seger` (`Seger cones`). Never convert between cone series.

**The unity formula.** `raikipohy Seger (UMF)` (`unity molecular formula (UMF)`) at first use, then `UMF` (`Raikipohy UMF` for `Unity formula`, `UMF:` for `Unity:`).

**Guide title unity (exact match across front matter, `guides/mg.json`, `mg.json`, and all cross-references):**

| Guide Key                  | English Title                             | Malagasy Title (`mg`)                                             | Status       |
| -------------------------- | ----------------------------------------- | ----------------------------------------------------------------- | ------------ |
| `glazingBasics`            | Glazing from first principles             | Fototry ny fanaovana émail                                        | Native check |
| `makingAGlaze`             | How to make a glaze                       | Fomba fanamboarana émail                                          | Native check |
| `safeMixing`               | Safe mixing and ventilation               | Fampifangaroana azo antoka sy fampidirana rivotra                 | Native check |
| `homeSafety`               | Don't poison your family                  | Aza manome poizina ny fianakavianao                               | Native check |
| `firing`                   | Firing a basic kiln                       | Fandoroana lafaoro tsotra                                         | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | Fampianarana kajy émail                                           | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | Mianara amin’ny fiofanana émail maimaim-poana nataon’i John Britt | Native check |

In `mg.json` `titles.<key>`, each title is `"<Malagasy Title> - Glazecalc"`.

**Pitfalls.**

- **NEVER use `bakolinify`**: `bakolinify` means dental tooth enamel. Always use `émail` (glossed `émail (glaçure)` where helpful) for ceramic glaze.
- `tanimanga` / `taniditra` = potter's clay (vs `tany` = soil/land/earth).
- `lafaoro` = kiln/furnace (distinguish from `fatana` kitchen stove).
- `firaka` = lead (metal), also historically tin/pewter: always clarify `firaka (plomb, Pb)` at first use and keep `(Pb)` in every safety warning.
- `silice` (`SiO₂`) ≠ `silicium` (element) ≠ `silicone` (rubber). `afovato` is attested for flint/quartz spark-stone.
- `recette` = glaze recipe vs `raikipohy` = chemical/unity formula (never mix them).
- `fitaovana` = equipment/tools vs `akora` / `akora fototra` = raw materials.

## 2. Glossary

Terms marked **show English** carry `<en>…</en>` in rich messages (when English has tags) and `{{en: …}}` in guides at first use per section.

### 2.1 Glaze and its chemistry

| English                                        | Malagasy (`mg`)                                                      | Notes / Source                                              |
| ---------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------- |
| glaze **show English**                         | émail (glaçure); manisy émail; vita émail                            | French bridge. Never `bakolinify`. **Native check**         |
| glass former **show English**                  | mpamorona fitaratra (vitrifiant)                                     | Column `Mpamorona fitaratra - RO₂`. **Native check**        |
| flux **show English**                          | mpampiempo (fondant)                                                 | Column `Mpampiempo - R₂O sy RO`. **Native check**           |
| stabilizer **show English**                    | mpampiorina (stabilisant)                                            | Column `Mpampiorina - R₂O₃`. **Native check**               |
| oxide                                          | ôksida                                                               | Standard science loan. **Native check**                     |
| R₂O and RO                                     | R₂O sy RO                                                            | Alkali / alkaline-earth fluxes.                             |
| alkali, alkaline                               | alkalina                                                             | `fritte alkalina`, `manga varahina alkalina`. **No source** |
| unity molecular formula (UMF) **show English** | raikipohy Seger (UMF); raikipohy UMF                                 | **Native check**                                            |
| unity                                          | raikitra ho 1 (unity)                                                | `amin’ny unity`. **No source**                              |
| limit formula **show English**                 | raikipohy fetra                                                      | **Native check**                                            |
| silica to alumina ratio **show English**       | tahan’ny silice amin’ny alumine                                      | `{ratio}:1`. **Native check**                               |
| flux balance                                   | fifandanjan’ny mpampiempo                                            | **Native check**                                            |
| oxide analysis                                 | famakafakana ôksida                                                  | **Native check**                                            |
| raw formula, fired formula                     | raikipohy manta, raikipohy aorian’ny fandoroana                      | **Native check**                                            |
| loss on ignition (LOI) **show English**        | fahaverezana amin’ny fandoroana (LOI)                                | Short UI label `LOI`. **Native check**                      |
| mole, molecular weight                         | môly; lanjan’ny môly                                                 | Science term. **Native check**                              |
| equivalent weight, fired weight                | lanja mitovy (equivalent weight); lanja aorian’ny fandoroana         | **No source**                                               |
| melt (noun)                                    | émail mitsonika                                                      | Molten glaze in the kiln. **Native check**                  |
| thermal expansion **show English**             | fitomboana ara-kafanana                                              | `×10⁻⁶/°C`, `x 10^-7/K` kept. **Native check**              |
| stiff, fluid, runny (viscosity)                | marihitra, mikoriana tsara, matsora loatra                           | **Native check**                                            |
| raw, fired                                     | manta (tsy nodorana), nodorana                                       | **Native check**                                            |
| gloss, satin, matte                            | mangirana, satiné, mat                                               | French surface terms. **Native check**                      |
| opaque, transparent, translucent, clear        | tsy tantera-pahazavana, tantera-pahazavana, manjavozavo, mangarahara | **Native check**                                            |
| stable, durable                                | marin-toerana, mateza                                                | **Native check**                                            |
| crystals, crystalline                          | kristaly, kristalinina                                               | **Native check**                                            |
| boron blue                                     | "manga bôra"                                                         | Keep quotes. **No source**                                  |
| celadon, tenmoku                               | céladon, tenmoku                                                     | Kept.                                                       |

### 2.2 Materials and oxides

| English                                           | Malagasy (`mg`)                             | Notes / Source                                           |
| ------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------- |
| silica (SiO₂) **show English**                    | silice (SiO₂)                               | Never `silicium` / `silicone`. **Native check**          |
| alumina (Al₂O₃)                                   | alumine (Al₂O₃); ôksidan’ny alominiôma      | French bridge. **Native check**                          |
| boron (B₂O₃)                                      | bôra (B₂O₃); ôksidan’ny bôra                | **Native check**                                         |
| potash (K₂O) **show English**                     | potasse (K₂O)                               | **Native check**                                         |
| soda (Na₂O) **show English**                      | soude (Na₂O)                                | **Native check**                                         |
| lithium (Li₂O)                                    | litiôma (Li₂O)                              | **Native check**                                         |
| calcium, lime (CaO)                               | kalsiôma; sokay (lime)                      | **Native check**                                         |
| magnesium, magnesia (MgO)                         | maneziôma; manezia                          | **Native check**                                         |
| barium (BaO), barium carbonate                    | bariôma; karibônetran’ny bariôma            | **Native check**                                         |
| strontium (SrO)                                   | strôntiôma                                  | **Native check**                                         |
| zinc (ZnO), zinc oxide                            | fanitso (Zn); ôksidan’ny fanitso (ZnO)      | Attested `fanitso` = zinc. **Native check**              |
| lead (PbO)                                        | firaka (plomb, Pb); ôksidan’ny firaka (PbO) | Attested `firaka`; always add `(Pb)` in safety text.     |
| iron, titanium, tin, copper, cobalt               | vy, titana, firapotsy, varahina, kôbalta    | Attested `vy`, `varahina`, `firapotsy`. **Native check** |
| raw materials (materials)                         | akora fototra; akora                        | **Native check**                                         |
| feldspar **show English**                         | feldspath                                   | French bridge. **Native check**                          |
| nepheline syenite **show English**                | néphéline syénite                           | French bridge. **No source**                             |
| kaolin **show English**                           | kaolin (tanimanga fotsy)                    | Attested `tanimanga fotsy`.                              |
| ball clay **show English**                        | ball clay                                   | Loan. **No source**                                      |
| bentonite, dolomite, talc, wollastonite           | bentonite, dolomite, talc, wollastonite     | Loans. **No source**                                     |
| whiting **show English**                          | whiting (karibônetran’ny kalsiôma)          | **No source**                                            |
| flint **show English**                            | afovato (flint)                             | Attested `afovato`.                                      |
| quartz                                            | quartz                                      | Loan.                                                    |
| frit **show English**                             | fritte                                      | French bridge. **No source**                             |
| colorant **show English**, stain **show English** | mpandoko; stain (pigment seramika)          | **Native check**                                         |
| opacifier, suspender                              | mpanamaizina (opacifiant); mpampihantona    | **No source**                                            |
| wood ash, rice-straw ash                          | lavenon-kazo, lavenona mololo vary          | Attested `lavenona` ash, `mololo` straw, `vary` rice.    |

### 2.3 Clay, ware and firing stages

| English                          | Malagasy (`mg`)                                   | Notes / Source                                  |
| -------------------------------- | ------------------------------------------------- | ----------------------------------------------- |
| clay, clay body **show English** | tanimanga / taniditra; fangaron-tanimanga         | Attested `tanimanga` / `taniditra`.             |
| pottery, potter                  | fanefena tanimanga; mpanefy tanimanga             | Attested.                                       |
| pot, ware, piece                 | vilany tany; zavatra tanimanga / bakoly; singa    | Attested `vilany tany`, `bakoly`.               |
| earthenware **show English**     | bakoly tanimanga (earthenware)                    | **Native check**                                |
| stoneware **show English**       | grès (stoneware)                                  | French bridge. **Native check**                 |
| porcelain                        | bakoly (porcelaine)                               | Attested `bakoly`. Plain _bakoly_ in labels.    |
| greenware **show English**       | tanimanga mbola tsy nodorana (greenware)          | **No source**                                   |
| leather-hard, bone dry           | mafy toy ny hoditra; maina tanteraka              | **Native check**                                |
| bisque **show English**          | fandoroana voalohany (biscuit / bisque)           | French bridge `biscuit`. **Native check**       |
| glaze firing **show English**    | fandoroana émail                                  | **Native check**                                |
| once-firing **show English**     | fandoroana indray mandeha                         | **Native check**                                |
| slip, engobe, underglaze         | barbotine (slip), engobe, sous-émail (underglaze) | French bridge. **No source**                    |
| foot (of a pot)                  | vodiny (tongotra)                                 | Kept unglazed (`dry-footing`). **Native check** |

### 2.4 Kilns, cones and firing

| English                                      | Malagasy (`mg`)                                                      | Notes / Source                  |
| -------------------------------------------- | -------------------------------------------------------------------- | ------------------------------- |
| kiln                                         | lafaoro                                                              | Attested `lafaoro`.             |
| electric / gas kiln                          | lafaoro herinaratra / lafaoro entona                                 | **Native check**                |
| firing, to fire                              | fandoroana; mandoro                                                  | Attested `mandoro`.             |
| kiln shelf, element, peephole                | talantalana lafaoro; singa mpamokatra hafanana; loaka fijerena       | **Native check**                |
| cone **show English**                        | kôna (kôna pyrométrique)                                             | French bridge. **Native check** |
| witness cone **show English**                | kôna vavolombelona                                                   | **Native check**                |
| cone pack **show English**                   | andiana kôna                                                         | **Native check**                |
| heatwork **show English**                    | asan’ny hafanana                                                     | **Native check**                |
| ramp **show English**, hold **show English** | tahan’ny fiakarana (ramp); fihazonana hafanana (hold)                | **Native check**                |
| schedule, controller                         | fandaharam-potoana fandoroana; mpanara-maso elektronika (controller) | **Native check**                |
| kiln sitter **show English**                 | kiln sitter                                                          | Loan. **No source**             |
| candling **show English**                    | fanamainana miadana (candling)                                       | **No source**                   |
| quartz inversion **show English**            | fiovan’ny quartz                                                     | **Native check**                |
| oxidation, reduction **show English**        | ôksidasiona; fampihenana ôksizenina (réduction)                      | **Native check**                |
| drop-and-hold **show English**               | fidinana sy fihazonana (drop-and-hold)                               | **No source**                   |
| kiln wash                                    | fandokoana fiarovana lafaoro (kiln wash)                             | **No source**                   |

### 2.5 Defects and glaze fit

| English                                | Malagasy (`mg`)                                       | Notes / Source   |
| -------------------------------------- | ----------------------------------------------------- | ---------------- |
| glaze fit **show English**             | fifanarahana émail sy tanimanga                       | **Native check** |
| crazing **show English**, crackle      | vakivaky madinika (crazing); triatra (crackle)        | **Native check** |
| shivering **show English**             | fikepohana sisiny (shivering)                         | **No source**    |
| crawling **show English**              | fikisahan’ny émail (crawling)                         | **No source**    |
| pinholing **show English**, blistering | lavaka madinika (pinholing); fivontosana (blistering) | **No source**    |
| devitrification **show English**       | fivainganan’ny fitaratra (devitrification)            | **No source**    |
| dunting **show English**               | fahavakisana amin’ny hatsiaka (dunting)               | **No source**    |
| leaching **show English**              | fahalefahana metaly (leaching)                        | **No source**    |

### 2.6 Making and applying glaze

| English                                               | Malagasy (`mg`)                                                      | Notes / Source              |
| ----------------------------------------------------- | -------------------------------------------------------------------- | --------------------------- |
| batch, batch size                                     | andiany (batch); lanjan’ny andiany                                   | **Native check**            |
| scale (weighing), tare                                | mizana; fanafoanana lanja (tare)                                     | Attested `mizana`.          |
| slurry **show English**                               | ranon’émail (slurry)                                                 | **Native check**            |
| sieve                                                 | sivana; misivana                                                     | Attested `sivana`.          |
| specific gravity **show English**                     | hakitroka manokana (SG)                                              | **Native check**            |
| thixotropy, flocculant, deflocculant **show English** | thixotropie; floculant; défloculant                                  | French loans. **No source** |
| wax resist **show English**                           | savoka fiarovana (wax resist)                                        | **Native check**            |
| test tile **show English**                            | taila fitsapana                                                      | Attested `taila`.           |
| line blend **show English**, triaxial blend           | fifangaroana andalana (line blend); fifangaroana telolafy (triaxial) | **No source**               |

### 2.7 Health and safety

Never soften warnings: "is toxic", "never", "unless", "at least", "at most" keep full force. Keep chemical symbols (`Pb`, `BaCO₃`, `0.025 mg/m³`, `H350`, `N95`, `P100`, `FFP2`, `FFP3`) intact.

| English                                          | Malagasy (`mg`)                                  | Notes / Source                                      |
| ------------------------------------------------ | ------------------------------------------------ | --------------------------------------------------- |
| dust                                             | vovoka                                           | Attested `vovoka`.                                  |
| respirable crystalline silica **show English**   | silice kristalinina azo fohina                   | **Native check**                                    |
| silicosis                                        | silikôzy (aretin’ny havokavoka)                  | **Native check**                                    |
| respirator                                       | saron-tava fiarovana rivotra (respirator)        | Never surgical mask or ventilator. **Native check** |
| local exhaust ventilation (LEV) **show English** | fitrohana rivotra eo an-toerana (LEV)            | **No source**                                       |
| safety data sheet (SDS)                          | taratasy fanazavana ara-piarovana (SDS)          | **Native check**                                    |
| poison, toxic, harmful                           | poizina; misy poizina (toxic); manimba (harmful) | Attested `poizina`.                                 |
| food safe **show English**                       | azo antoka ho an’ny sakafo                       | **Native check**                                    |
| lead-free                                        | tsy misy firaka (Pb)                             | **Native check**                                    |
| liner glaze **show English**                     | émail anatiny (liner glaze)                      | **No source**                                       |
| at most / no more than                           | raha be indrindra; tsy mihoatra ny               | Distinct from `latsaky ny` ("less than").           |
| at least                                         | farafahakeliny; raha kely indrindra              |                                                     |

### 2.8 The app's own words

| English              | Malagasy (`mg`)                                                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| recipe               | recette                                                                                                                                                |
| Save, Save as a copy | Tehirizo, Tehirizo ho dika mitovy                                                                                                                      |
| Delete, Remove       | Fafao, Esory                                                                                                                                           |
| Cancel               | Aoka ihany                                                                                                                                             |
| Sign in, Sign out    | Midira, Mivoaha                                                                                                                                        |
| Settings             | Fandrindrana                                                                                                                                           |
| library (materials)  | tahiry                                                                                                                                                 |
| account, password    | kaonty, tenimiafina                                                                                                                                    |
| passkey              | passkey                                                                                                                                                |
| Trash                | Fako                                                                                                                                                   |
| Translation notice   | "Nadika avy amin’ny teny anglisy tamin’ny alalan’ny AI ity pejy ity, izay mbola tsy mahay tsara ity fiteny ity. Mety ho mazava kokoa ny pejy anglisy." |

## 3. Never translated

Oxide formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `PbO`, `BaCO₃`, etc.), cone numbers (`022` to `42`, `06`, `6`), mesh numbers (`80 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `mg/m³`, `%`, `ppm`, `kWh`), codes and standards (`N95`, `P100`, `FFP2`, `FFP3`, `HEPA`, `Class M`, `GHS08`, `H302`, `H350`, `H360FD`, `ISO 6486`, `ASTM C738`, `84/500/CEE`), trade names (`Orton`, `Seger`, `Skutt`, `Kiln-Sitter`, `Ferro 3134`, `Gerstley Borate`, `Glazecalc`), placeholders (`{name}`, `{count}`), and HTML/ICU tags (`<settings>`, `<b>`, `<em>`, `<code>`, `<en>`).

## 4. Choices for the owner and a native potter

1. **`émail` vs `glaçure`:** Used `émail` (glossed `émail (glaçure)` at first use) as the primary studio term in Madagascar, avoiding `bakolinify` (tooth enamel). Native potter review welcomed.
2. **Chemical/oxide names:** Used Malagasy science-adapted forms (`ôksida`, `kalsiôma`, `pôtasiôma`, `sôdiôma`, `maneziôma`, `bariôma`) paired with French/English mineral names (`feldspath`, `fritte`, `silice`, `kaolin`) and traditional attested Malagasy words (`tanimanga`, `tanimanga fotsy`, `vilany tany`, `bakoly`, `taila`, `lafaoro`, `mpanefy tanimanga`, `afovato`, `firaka`).
3. **`=1` plural forms:** Applied everywhere English `one` omits `#` (e.g., `account`, `recipe`), because `Intl.PluralRules('mg')` assigns `0` and `1` to `one`.

## Clay labels (2026-12)

| English                    | Malagasy                                        | Note                                                                                                              |
| -------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| terra cotta                | tany mena                                       | Body class "Tany mena na bakoly tanimanga mena", as the clay guide's table. **Native check**                      |
| flameware                  | vilany mahazaka afo                             | Body class, as records/mg.json. **Native check**                                                                  |
| sculpture                  | sary sokitra                                    | As records/mg.json; forming method and "Sary sokitra na raku".                                                    |
| paper clay                 | tanimanga misy taratasy                         | Body class. **No source**                                                                                         |
| throwing, handbuilding     | fanefena amin’ny kodia; fanefena amin’ny tanana | Forming methods; throwing as the clay guide ("fanefena eo amin’ny kodia"). **Native check**                       |
| slip casting, casting slip | fandrarahana barbotine; barbotine fandrarahana  | As the clay file, guide, chemistry and records (2026-12). **Native check**                                        |
| pressing                   | fanerena anaty lasitra                          | _lasitra_ = mould, as records' "lasitra platra" (plaster mould). **Native check**                                 |
| jiggering, jollying        | fanefena amin’ny jigger na jolly                | Machine names kept. **No source**                                                                                 |
| extruding                  | fanosehana amin’ny extrudeuse                   | French _extrudeuse_ (extruder); the clay guide and records follow (2026-12). **Native check**                     |
| terra sigillata            | terra sigillata                                 | The Latin name.                                                                                                   |
| fire clay                  | tanimanga mahatanty afo                         | As records/mg.json. **Native check**                                                                              |
| refractory                 | akora mahatanty afo                             | As records' "mahatanty afo". **Native check**                                                                     |
| plasticizer                | mpanamora famolavolana                          | As chemistry and records. **Native check**                                                                        |
| grog, molochite            | chamotte; molochite                             | Chamotte as the clay file's `fields.grog`; molochite a trade name.                                                |
| water of plasticity        | rano fanalefahana                               | As the clay file's `materialSheet`. **Native check**                                                              |
| particle size, finer than  | haben’ny poti; poti madinika noho ny            | As the root file's `meta.materialsCompare`; records also write "haben’ny sombiny". **Native check**               |
| dry strength               | tanjaka rehefa maina                            | As records/mg.json. **Native check**                                                                              |
| density of the solids      | hakitroky ny akora maina                        | Data-sheet heading (g/cm³); _akora maina_ as `vitrification.solidsSg`. **Native check**                           |
| ice water, boiling water   | rano ranomandry; rano mangotraka                | Fit tests, as the clay guide. IWCT, BWIW, GBBT kept.                                                              |
| pressure cooker, autoclave | vilany an-tsindry (cocotte-minute); autoclave   | **No source**                                                                                                     |
| glaze-body bend test       | fitsapana fiolahan’ny émail sy tanimanga        | _Fiolahana_ as the clay file's "Bow". **No source**                                                               |
| fit result: passed         | nandalo                                         | As the clay guide and `recipeFit.benchmark`; crazed, shivered "nisy vakivaky madinika", "nisy fikepohana sisiny". |
