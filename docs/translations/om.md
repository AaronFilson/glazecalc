# Afaan Oromoo: qajeelfama barreeffamaa fi galmee jechootaa (style sheet and glossary)

The rules and terms for translating Glazecalc into Oromo (`om`), standard **Qubee Afaan Oromoo** Latin orthography as written in Ethiopia (`ET`), for potters in Ethiopia and the diaspora. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `om` message and guide follows this page: one Oromo word or bridged term for one thing. Ethiopia (`ET`) fires by temperature (°C) and uses `ETB` (`Br 1,234.50`, 2 decimals).

**Notice: `plainNotice: true`.** Oromo is a `plainNotice` language (`lib/regions/languages.js`): machine translation of Afaan Oromoo is weak, so its notice says so plainly, points to the English, and a brief line stays at the top of every page once closed. Keep the notice text clear and never shorten or hide it.

**What the sources could and could not give** (research 2026-11-29). Ethiopia has a rich traditional pottery craft in Oromia and across Ethiopia (`suphee` / `biyyee suphee` clay, `okkotee` clay pot, `dhaanuu` shaping clay, `gubuu` firing, `ibidda` fire), largely practiced by traditional potters with open firing. Studio glaze chemistry, pyrometric cones, and occupational SDS/GHS terminology in Ethiopia are taught in English; no online Afaan Oromoo glaze-chemistry glossary or SDS standard was found. Technical chemistry, oxide, cone, respirator, and GHS terms are therefore bridged via English (`{{en: ...}}` in guides where needed), using attested Oromo everyday and craft words for surrounding prose. Every unverified technical choice is marked **Native check** or **No source** below; native checks wait for readers' corrections and do not block the wave.

Main sources and baselines:

- **Traditional Oromo craft vocabulary**: attested everyday and pottery terms (`suphee`, `biyyee suphee`, `okkotee`, `gubuu`, `ibidda`, `dhaanuu`, `dhukkee` / `awwaara`, `summaa`, `bishaan`, `gingilchaa`, `miizaana`).
- **CLDR (`om-ET`, Node 24 / ICU 48)**: numbers `1,234,567.89` (decimal point `.`, comma thousands), percent `5%` (suffix), currency `ETB` (`Br 1,234.50`, 2 decimals), dates `Onk 14, 2026`, 24-hour times `20:00`; plural categories `one` (`1` only) and `other` (`0`, `1.5`, `2+`).
- **Region data (`docs/round-17-regions.md`, Section 1 Ethiopia `ET`)**: emergency numbers `991` (Federal Police), `939` (Fire & Disaster Risk Management), `907` (Ethiopian Red Cross Ambulance); no standalone national public poison hotline (`poison: []`); workplace silica OEL and food-contact Pb/Cd tables omitted pending statutory text.

## 1. Style sheet

### Script and orthography

- **Qubee Afaan Oromoo** Latin script (`dir: 'ltr'`), strictly Unicode **NFC**.
- Use standard Qubee digraphs (`ch`, `dh`, `ny`, `ph`, `sh`), ejectives/implosives (`c`, `q`, `x`), and doubled long vowels (`aa`, `ee`, `ii`, `oo`, `uu`) and geminated consonants (`bb`, `dd`, `gg`, `ll`, `mm`, `nn`, `rr`, `ss`, `tt`, etc.).
- **Glottal stop (_hudhaa_)**: use the typographic apostrophe **`’` (`U+2019`)** consistently in Oromo words (`ta’uu`, `ba’uu`, `danda’a`, `olkaa’aa`, `bu’aa`, `har’a`). Use straight `'` only for ICU `''` escaping in plain-text files (`safety`, `regions`, `records`, `server`, `chemistry`) or verbatim English quotes/trade names.

### Register and address

- **Respectful, gender-neutral second person**: address the reader in the polite/plural **`isin`** form (`-aa` / `-tan` / `keessan`, e.g., `"Filadhaa"`, `"Haguuggii fuulaa uffadhaa"`), which is standard polite address in Ethiopian Oromo public writing and is completely gender-neutral. Never assume the reader's gender.
- **Buttons and menu commands**: consistent polite imperative (`-aa`): `"Olkaa’aa"` (Save), `"Haqaa"` (Delete), `"Balleessaa"` (Remove), `"Dhiisaa"` (Cancel), `"Seenaa"` (Sign in), `"Ba’aa"` (Sign out), `"Cufaa"` (Close), `"Maxxansaa"` (Print), `"Walbira qabaa"` (Compare). No full stop. **Native check**.
- **Headings, page titles, tabs**: noun phrases or infinitive phrases (`"Qophiiwwan glaze"`, `"Qindaa’inoota"`, `"Galmee gubinsaa"`).
- **Field labels**: noun phrase, keeping the trailing `:` where English has one.

### Capitalisation and punctuation

- Sentence case for headings, buttons, labels, and sentences. Capitalise proper nouns, place names, language names (`Afaan Oromoo`, `Ingiliffa`), and trade names (`Orton`, `Seger`, `SK`, `Glazecalc`, `Ferro 3134`).
- Standard Latin punctuation: `.`, `,`, `:`, `;`, `?`, `!`, quotation marks `“…”` or `"…"`. Ranges use an en dash with the unit once: `"1222–1240 °C"`, `"cone 06–04"`.

### Numbers, units, dates, and times

- **Digits**: ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal point and thousands**: decimal point `.` (`1.5`, `0.025 mg/m³`), comma thousands (`12,500 g`), four-digit temperatures ungrouped (`1222 °C`), `SG 1.45` verbatim, `5%` with no space before `%`, space before unit symbols (`100 g`, `10 mL`, `200 mesh`).
- **Units**: keep international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `µg/m³`, `µg/dL`, `%`, `ppm`, `kWh`, `lb`, `oz`, `mm`, `cm`, `µm`) untouched. For `inch`/`foot`, keep `"inch"` and `"foot"` in English with the metric value in brackets as in English. **Native check**.
- **Never invent extra figures**: when English writes `"per kg"` or `"two coats"`, write `"kg tokkotti"` (using words, not `"1 kg"`) and `"haguuggii lama"` so the numbers check matches English exactly.
- **Dates and times**: Gregorian dates and 24-hour clock (`20:00`), never Ethiopian calendar years or 12-hour East African clock offsets.

### Plural forms

CLDR `om` has **`one`** (`1` only) and **`other`** (`0`, `1.5`, `2+`), matching English. Keep `=0 {...}` where English has it; no extra `=1` is needed.

```
{count, plural, one {Meeshaa # dabalameera} other {Meeshaaleen # dabalamaniiru}}
```

### Placeholders

Oromo marks case by postpositions and suffixes (`keessatti`, `irraa`, `tiif`, `waliin`). **Never attach a suffix directly to a placeholder** (`{region}tti` breaks or looks awkward on arbitrary names). Always place a generic noun or space before/around placeholders:

- `in {region}` → **`naannoo {region} keessatti`** (never `"biyya {region}"`, since `{region}` may be a territory or sub-region).
- `for {name}` → **`meeshaa {name} tiif`** or **`kan {name}`** (according to context).

### Cones and the unity formula

- **Cones**: keep `"cone"` with its digits (`"cone 6"`, `"cone 06"`, `"Orton cone 6"`, `"SK cone"`). Never drop leading zeros or convert between Orton and Seger/SK.
- **Unity molecular formula (UMF)**: `"unity molecular formula (UMF)"` or `"foormulaa Seger (UMF)"` at first use, then `"UMF"` / `"foormulaa unity"`. Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/om.json`, `om.json`, and all links)

| English                                   | om                                               | Status       |
| ----------------------------------------- | ------------------------------------------------ | ------------ |
| Glazing from first principles             | Bu’uuraawwan glaze                               | Native check |
| How to make a glaze                       | Akkaataa glaze itti qopheessan                   | Native check |
| Safe mixing and ventilation               | Makuu nageenya qabuu fi qilleensa naannessuu     | Native check |
| Don't poison your family                  | **Maatii keessan hin summessinaa**               | Native check |
| Firing a basic kiln                       | Kiln bu’uuraa gubuu                              | Native check |
| Teaching glaze calculation                | Herrega glaze barsiisuu                          | Native check |
| Learn with John Britt's free glaze course | Koorsii glaze bilisaa John Britt waliin baradhaa | Native check |

### Safety strength and pitfalls

- **Never soften safety warnings**:
  - `must` → **`dirqama ... qabdu`** / **`dirqama ... qaba`**
  - `should` → **`... gochuun barbaachisaadha`** / **`... gochuu qabdu`** / **`ni gorfama`**
  - `may` / `might` → **`... danda’a`** / **`... ta’uu mala`**
  - `at most` / `no more than` → **`yoo baay’ate`** / **`caalaa miti`** (never `gadi`, which means "less than")
  - `at least` → **`yoo xiqqaate`**
- **Clay vs soil**: `biyyee` alone is soil; potter's clay is **`suphee`** or **`biyyee suphee`**.
- **Glaze vs paint**: `halluu` is colour/paint; glaze is **`glaze`** (glossed `uwwisa fuullee` at first use).
- **Kiln vs cooking stove**: never use kitchen stove words for a kiln; keep **`kiln`** (glossed `iddoo/mana suphee itti guban` at first use).
- **Lead (Pb)**: write **`lead (Pb)`** in safety warnings and oxide contexts so it is never confused with a pencil or bullet.
- **Recipe vs formula**: **`qophii`** (`qophii glaze`) = recipe; **`foormulaa`** = chemical / unity formula.

## 2. Glossary

Rows marked **show English** carry `{{en: ...}}` in guides (at first use per section) and `<en>...</en>` in tagged messages where helpful. Technical rows without an attested Oromo source are marked **Native check** / **No source**.

### 2.1 Glaze and chemistry

| English                                        | om                                                                             | Notes                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------- |
| glaze **show English**                         | glaze (uwwisa fuullee)                                                         | Loan + gloss at first use. Native check. |
| glass former **show English**                  | glass former (uumaa fuullee)                                                   | No source / Native check.                |
| flux **show English**                          | flux (baqsituu)                                                                | No source / Native check.                |
| stabilizer **show English**                    | stabilizer (tasgabbeessaa)                                                     | No source / Native check.                |
| oxide                                          | oksaayidii                                                                     | School chemistry loan. Native check.     |
| unity molecular formula (UMF) **show English** | unity molecular formula (UMF) / foormulaa Seger (UMF)                          | UMF kept. No source / Native check.      |
| unity                                          | unity                                                                          | Scaling sense. No source.                |
| limit formula **show English**                 | foormulaa daangaa (limit formula)                                              | No source / Native check.                |
| silica to alumina ratio **show English**       | reeshoo silica gara alumina                                                    | No source / Native check.                |
| flux balance                                   | madaallii flux                                                                 | No source / Native check.                |
| oxide analysis                                 | qorannoo oksaayidii                                                            | No source / Native check.                |
| loss on ignition (LOI) **show English**        | hir’ina ulfaatinaa gubinsaan (LOI)                                             | LOI kept. No source / Native check.      |
| mole                                           | moolii                                                                         | School chemistry loan. Native check.     |
| melt (noun)                                    | baqaa glaze (melt)                                                             | No source / Native check.                |
| thermal expansion **show English**             | babal’ina hoo’aa (thermal expansion)                                           | No source / Native check.                |
| gloss, satin, matte                            | calaqqisaa (gloss), satin, hin calaqqisne (matte)                              | No source / Native check.                |
| opaque, transparent, translucent, clear        | ifa dhorku (opaque), ifa dabarsu (transparent), translucent, qulqulluu (clear) | Native check.                            |
| alkali, alkaline                               | alkali, alkaline                                                               | Kept; not pH sense. No source.           |

### 2.2 Materials and oxides

| English                                    | om                                    | Notes                               |
| ------------------------------------------ | ------------------------------------- | ----------------------------------- |
| raw materials                              | meeshaalee dheedhii                   | Everyday Oromo. Native check.       |
| silica (SiO₂) **show English**             | silica (SiO₂)                         | Never silicon/silicone. No source.  |
| alumina (Al₂O₃)                            | alumina (Al₂O₃)                       | No source.                          |
| boron (B₂O₃)                               | boron (B₂O₃)                          | No source.                          |
| potash (K₂O), soda (Na₂O) **show English** | potash (K₂O), soda (Na₂O)             | No source.                          |
| lithium, calcium, magnesium                | lithium, calcium, magnesium           | Or CaO/MgO/Li₂O. No source.         |
| barium, strontium, zinc                    | barium, strontium, zinc               | No source.                          |
| lead (Pb)                                  | lead (Pb)                             | Keep `(Pb)` in warnings. No source. |
| iron, titanium                             | iron (sibiiila diimaa/iron), titanium | Keep Fe₂O₃, TiO₂. Native check.     |
| feldspar **show English**                  | feldspar                              | No source.                          |
| nepheline syenite **show English**         | nepheline syenite                     | No source.                          |
| kaolin **show English**                    | kaolin (suphee adii qulqulluu)        | No source / Native check.           |
| ball clay **show English**                 | ball clay                             | No source.                          |
| whiting **show English**                   | whiting (calcium carbonate)           | No source.                          |
| flint **show English**                     | flint                                 | No source.                          |
| frit **show English**                      | frit                                  | No source.                          |
| colorant **show English**                  | colorant (halluu kennituu)            | No source / Native check.           |
| stain **show English**                     | stain (halluu qophaa’aa)              | No source / Native check.           |
| opacifier                                  | opacifier (ifa dhorkituu)             | No source / Native check.           |
| suspender                                  | suspender (daakuu ol qabduu)          | No source / Native check.           |
| wood ash                                   | daaraa mukaa                          | Everyday Oromo (`daaraa` ash).      |
| rice-straw ash                             | daaraa galabaa ruuzii                 | Native check.                       |
| caustic                                    | gogaa gubuu danda’u (caustic)         | Keep `(caustic)` in safety text.    |

### 2.3 Clay, ware, kilns, and firing

| English                                                | om                                   | Notes                                    |
| ------------------------------------------------------ | ------------------------------------ | ---------------------------------------- |
| clay                                                   | suphee / biyyee suphee               | Attested traditional craft term.         |
| clay body **show English**                             | qaama suphee (clay body)             | Native check.                            |
| pot, ware                                              | okkotee; mi’a suphee                 | Attested (`okkotee`).                    |
| potter                                                 | oogeessa suphee                      | Gender-neutral. Native check.            |
| shaping / beating clay                                 | dhaanuu                              | Attested traditional craft term.         |
| earthenware, stoneware **show English**                | earthenware, stoneware               | Loans. No source.                        |
| porcelain                                              | porcelain                            | Loan. No source.                         |
| greenware **show English**                             | greenware (mi’a suphee hin gubamin)  | Native check.                            |
| bisque **show English**                                | bisque (gubinsa jalqabaa)            | No source / Native check.                |
| glaze firing **show English**                          | gubinsa glaze                        | Native check.                            |
| once-firing **show English**                           | gubinsa al tokkoo (once-firing)      | Native check.                            |
| kiln                                                   | kiln (iddoo suphee itti guban)       | Loan + gloss at first use. Native check. |
| firing, to fire                                        | gubinsa; gubuu                       | Attested (`gubuu`).                      |
| cone **show English**                                  | cone                                 | Kept; `cone 6`. No source.               |
| witness cone **show English**                          | witness cone                         | No source.                               |
| cone pack **show English**                             | cone pack                            | No source.                               |
| heatwork **show English**                              | hojii hoo’aa (heatwork)              | No source / Native check.                |
| ramp **show English**, hold **show English**           | ramp, hold (tursiisuu)               | No source / Native check.                |
| kiln sitter **show English**                           | kiln sitter                          | Trademark/term kept. No source.          |
| candling **show English**                              | candling (hoo’isa suutaa)            | No source / Native check.                |
| quartz inversion **show English**                      | jijjiirama quartz (quartz inversion) | No source / Native check.                |
| oxidation **show English**, reduction **show English** | oxidation, reduction                 | Kept. No source.                         |
| drop-and-hold **show English**                         | drop-and-hold (buusuu fi tursiisuu)  | No source / Native check.                |

### 2.4 Defects and making glaze

| English                                   | om                                       | Notes                     |
| ----------------------------------------- | ---------------------------------------- | ------------------------- |
| glaze fit **show English**                | walsimannaa glaze (glaze fit)            | No source / Native check. |
| crazing **show English**                  | crazing (dhoohinsa xixiqqaa)             | No source / Native check. |
| shivering **show English**                | shivering                                | No source.                |
| crawling **show English**                 | crawling (walitti sassaabamuu glaze)     | No source / Native check. |
| pinholing **show English**                | pinholing (qaawwa xixiqqaa)              | No source / Native check. |
| devitrification **show English**          | devitrification                          | No source.                |
| dunting **show English**                  | dunting                                  | No source.                |
| leaching **show English**                 | ba’uu albuudotaa (leaching)              | No source / Native check. |
| batch                                     | batch                                    | No source.                |
| scale (weighing)                          | miizaana                                 | Attested everyday word.   |
| sieve                                     | gingilchaa; gingilchuu                   | Attested everyday word.   |
| slurry **show English**                   | slurry (makaa bishaanii fi daakuu glaze) | No source / Native check. |
| specific gravity (SG) **show English**    | specific gravity (SG)                    | SG kept. No source.       |
| thixotropy **show English**               | thixotropy                               | No source.                |
| flocculant, deflocculant **show English** | flocculant, deflocculant                 | No source.                |
| wax resist **show English**               | wax resist                               | No source.                |
| test tile **show English**                | test tile                                | No source.                |
| line blend **show English**               | line blend                               | No source.                |

### 2.5 Health, safety, and app terms

| English                                          | om                                                                 | Notes                     |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------------- |
| dust                                             | awwaara                                                            | Attested everyday word.   |
| respirable crystalline silica **show English**   | silica kiristaalaa hafuuraan seenu (respirable crystalline silica) | No source / Native check. |
| silicosis                                        | silicosis (dhukkuba sombaa)                                        | Native check.             |
| respirator                                       | haguuggii fuulaa hafuuraa (respirator)                             | Native check.             |
| local exhaust ventilation (LEV) **show English** | qilleensa baasaa bakka hojii (LEV)                                 | No source / Native check. |
| poison, toxic                                    | summaa; summaa’aa                                                  | Attested everyday word.   |
| food safe **show English**                       | nyaataaf nageenya qabu (food safe)                                 | Native check.             |
| liner glaze **show English**                     | liner glaze                                                        | No source.                |
| safety data sheet (SDS)                          | Waraqaa Odeeffannoo Nageenyaa (SDS)                                | Native check.             |
| recipe                                           | qophii (qophii glaze)                                              | Native check.             |
| library (of materials)                           | kuusaa meeshaalee                                                  | Native check.             |
| materials on hand (shelf)                        | meeshaalee harka keessan jiran                                     | Native check.             |
| firing logs                                      | galmee gubinsaa                                                    | Native check.             |
| notes                                            | yaadannoo                                                          | Attested everyday word.   |
| advice                                           | gorsa                                                              | Attested everyday word.   |
| guides                                           | qajeelfamoota                                                      | Attested everyday word.   |
| Settings                                         | Qindaa’inoota                                                      | Native check.             |
| account, password, passkey                       | herrega, jecha darbii, furtuu darbii (passkey)                     | Native check.             |
| Trash                                            | Kuusaa kosii                                                       | Native check.             |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, etc.), cone numbers (`022` to `42`), mesh numbers (`80 mesh`, `200 mesh`, `-325 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `mg/m³`, `%`, `ppm`, `kWh`, `lb`, `oz`), codes (`GHS`, `H350`, `H360FD`, `CAS`, `CLP`, `JIS R 8101`, `ISO 6486`), respirator classes (`N95`, `P100`, `FFP2`, `FFP3`, `HEPA`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`, `Gerstley Borate`, `Kiln-Sitter`, `Glazecalc`), placeholders (`{name}`), tags (`<b>`, `<settings>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `{#id}`, `:::orton`, `::poison-lines`, etc.).

## Clay labels (2026-12)

| English                               | Afaan Oromoo                                       | Note                                                                                                                             |
| ------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage                             | shuntuura                                          | As the clay file and the clay guide write it (`shuntuura goginsaa`, `shuntuura gubinsaa`, `shuntuura waliigalaa`). Native check. |
| water absorption                      | xuuxinsa bishaanii; in the summary line `xuuxinsa` | As the clay file. Native check.                                                                                                  |
| water of plasticity                   | bishaan laafinaa                                   | As `materialSheet.waterOfPlasticity`. Native check.                                                                              |
| particle size                         | guddina suudoo                                     | As the root `meta.materialsCompare`. Native check.                                                                               |
| dry strength                          | jabina gogaa                                       | As a record's "dry-strength binder". Native check.                                                                               |
| density of the solids                 | rukkoo jajjaboo                                    | `rukkoo` as `bulkDensity`, `jajjaboo` as `solidsSg`. Native check.                                                               |
| finer than 1 µm                       | 1 µm irraa qallaa                                  | As the records' "finer than 2 microns". Native check.                                                                            |
| fired at cone                         | cone itti gubame                                   | Data-sheet heading. Native check.                                                                                                |
| (standard) clay                       | (idilee)                                           | As `Supheewwan idilee`.                                                                                                          |
| terra cotta, red earthenware          | terra cotta; earthenware diimaa                    | Loans with Oromo adjective. No source.                                                                                           |
| white earthenware                     | earthenware adii                                   | As the clay guide's table. No source.                                                                                            |
| flameware                             | flameware                                          | Loan, like stoneware; records too, never `ibidda dandamatu`. No source.                                                          |
| sculpture                             | fakkii tolchuu                                     | Making figures; body class "Fakkii tolchuu ykn raku". Native check.                                                              |
| paper clay                            | suphee waraqaa                                     | Native check.                                                                                                                    |
| throwing                              | wiilii irratti dhaanuu                             | `dhaanuu` as the clay file and guide; "on the wheel" sets it apart from beating clay. Native check.                              |
| handbuilding                          | harkaan tolchuu                                    | Native check.                                                                                                                    |
| slip casting                          | slip dhangalaasuun tolchuu                         | The guide's "dhangalaafamanii tolfaman". Native check.                                                                           |
| pressing                              | boca keessatti dhiibuu                             | Pressing into a mould. Native check.                                                                                             |
| extruding                             | dhiibanii baasuu                                   | The guide's "dhiibamanii bahan". Native check.                                                                                   |
| jiggering, jollying                   | jiggering, jollying                                | Kept. No source.                                                                                                                 |
| casting slip, engobe, terra sigillata | casting slip, engobe, terra sigillata              | Kept, as the clay file, chemistry and records (not `slip dhangala’aa`).                                                          |
| fire clay                             | suphee ibiddaa                                     | As the records (`Suphee ibiddaa (fireclay)`). Native check.                                                                      |
| plasticizer                           | plasticizer                                        | As the chemistry file and records (not `laaffisaa`). No source.                                                                  |
| grog, molochite                       | grog, molochite                                    | Kept. No source.                                                                                                                 |
| refractory (material)                 | meeshaa hoo’a dandamatu                            | As the records' "hoo’a dandamatu"; never `ibidda dandamatu`. Native check.                                                       |
| ice water; boiling water              | bishaan cabbii; bishaan danfaa                     | As the clay guide. Native check.                                                                                                 |
| pressure cooker                       | disti dhiibbaa                                     | Native check.                                                                                                                    |
| bend test                             | qorannoo jallisuu                                  | `jallina` as the clay file's "bow". Native check.                                                                                |
| fit result: passed, crazed, shivered  | milkaa’e; crazing uume; shivering uume             | Past forms agreeing with `bu’aa walsimannaa`; the clay guide and the Stull chart too. Native check.                              |
