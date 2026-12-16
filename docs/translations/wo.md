# Wolof: tëraliin ak téere baati xam-xam (style sheet and glossary)

The rules and terms for translating Glazecalc into Wolof (`wo`, standard **Senegalese Wolof Latin orthography**), for potters in Senegal (`SN`) and the diaspora. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `wo` message and guide follows this page: one Wolof word or bridged term for one thing. Senegal (`SN`) fires by temperature (°C), uses the European standard material library (`'EU'`), and uses `XOF` (`1.235 F CFA`, **0 decimals**).

**Notice: `plainNotice: true`.** Wolof is a `plainNotice` language (`lib/regions/languages.js`): machine translation of Wolof is weaker than for major European languages, so its notice says so plainly, points to the English, and a brief line stays at the top of every page once closed. Keep the notice text clear and never shorten or hide it.

**What the sources could and could not give** (research 2026-11-30). Senegal has a living traditional pottery craft (_ban_ potter's clay, _kew_ kaolin, _ndaa_ clay water jar, _cin_/_pañ_ clay pot, _safara_ fire, _lakk_ firing, _tami_/_seg_ sieving, _dòom_ ash). However, studio glaze chemistry (UMF/Seger calculations), pyrometric cones, and occupational SDS/GHS hazard nomenclature are not standardized online in Wolof; technical instruction and regulatory materials in Senegal are published in French (_simi_ chemistry, _emay_ glaze, _fuur_ kiln). Technical glaze chemistry, oxide, cone, respirator, and GHS terms are therefore bridged via French/English (`{{en: ...}}` in guides at first use per section, `<en>...</en>` in tagged messages where helpful, or parentheticals), using attested Wolof craft and everyday words for surrounding prose. Every unverified technical choice is marked **Native check** or **No source** below; native checks wait for readers' corrections and do not block the wave.

Main sources and baselines:

- **Standard Senegalese Wolof orthography** (Decree 2005-980 / CLAD): Latin script, NFC Unicode, using `é`, `è`, `ë`, `ñ`, `ŋ`, `à`, `ó`, geminate consonants (`bb`, `cc`, `dd`, `gg`, `jj`, `kk`, `ll`, `mm`, `nn`, `pp`, `qq`, `rr`, `tt`, `ww`, `yy`, `ññ`, `ŋŋ`), and long vowels (`aa`, `ee`, `éé`, `ii`, `oo`, `óó`, `uu`).
- **Attested Wolof craft & everyday vocabulary**: _ban_ (potter's clay, distinct from _suuf_ soil), _kew_ (kaolin/white clay), _ndaa_ (clay water jar), _cin_ / _pañ_ (clay vessel/pot), _safara_ (fire), _lakk_ (to fire/burn), _pënd_ (dust), _tooke_ (poison), _ndox_ (water), _dòomu matt_ (wood ash), _balans_ (weighing scale), _tami_ / _seg_ (sieve), _simi_ (chemistry).
- **CLDR & Node `v24.22.0` (`wo-SN`, ICU 48)**: numbers `1.234.567,89` (**decimal comma `,`**, dot `.` thousands, `decimalPoint('wo') === false`), percent `5%` (suffix), currency `XOF` (`1.235 F CFA`, **0 decimals**), dates `14 Okt, 2026`, 24-hour times `20:00`; plural category **`other` only** (`0`, `1`, `1.5`, `2+` all map to `other`).
- **Region data (`docs/round-18-regions.md`, Senegal `SN`)**: emergency numbers `17` (Police), `18` (Fire / Sapeurs-pompiers), `15 15` / `15` (SAMU, `https://samu.sn/`); poison line `+221 818 00 15 15` (Centre Anti Poison du Sénégal (CAPS), CHNU de Fann, verified via WHO World Directory of Poisons Centres); health ministry `https://www.sante.gouv.sn/`; workplace agency `DGTSS` (`https://dgtss.gouv.sn/`); silica OEL, food-contact Pb/Cd tables, and local shops omitted (`[]`).

## 1. Style sheet

### Script and orthography

- **Latin script (`dir: 'ltr'`)**, strictly Unicode **NFC** (`U+00E9` `é`, `U+00E8` `è`, `U+00EB` `ë`, `U+00F1` `ñ`, `U+014B` `ŋ`, `U+00E0` `à`, `U+00F3` `ó`, plus uppercase `É È Ë Ñ Ŋ À Ó`).
- Write `c` for [c], `j` for [ɟ], `x` for [x], `q` for [qː], `ñ` for [ɲ], `ŋ` for [ŋ]. Never use French spellings (`ch`, `gn`, `kh`, `qu`, `ph`, `th`) in Wolof words: write _simi_ (not _chimie_), _emay_ (not _émail_), _karange_ (not _carangue_), _balans_ (not _balance_).
- Proper names of foreign institutions and trade names (_Centre Anti Poison du Sénégal_, _Police Nationale d’Haïti_, _Orton_, _Seger_, _Ferro 3134_, _Glazecalc_) stay in their official spelling.
- **Apostrophes**: Wolof prose rarely needs apostrophes. Use typographic `’` (`U+2019`) inside foreign proper names (_John Britt’s_, _Orton’s_, _d’Haïti_), and straight `'` only for ICU `''` escaping or `'{ material, amount }'` in `chemistry`.

### Register and address

- **Direct, gender-neutral second person (`yaa` / `nga` / `sa`)**: Wolof has no grammatical gender. Address the reader with **`nga`** / **`sa`** ("you" / "your"), which is natural and respectful in instructional and safety prose. Use **`nu`** / **`sunu`** ("we" / "our") when speaking as the guide authors (`nu ngi digal`, `sunu xalaat`).
- **Buttons and menu commands**: bare verb stem (imperative/infinitive): `"Denc"` (Save), `"Far"` (Delete), `"Dindi"` (Remove), `"Neenal"` (Cancel), `"Delloo"` (Undo), `"Dugg"` (Sign in), `"Génn"` (Sign out), `"Tëj"` (Close), `"Ubbi"` (Open), `"Móol"` (Print), `"Méngale"` (Compare), `"Kopi"` (Copy), `"Yokk"` (Add), `"Séddoo"` (Share). No full stop. **Native check**.
- **Headings, page titles, tabs**: noun phrases (`"Rëset yi"`, `"Tëraliin"`, `"Karmatu lakk"`).
- **Field labels**: noun phrase, keeping the trailing `:` where English has one (`"Turu jumtukaay bi:"`).

### Capitalisation and punctuation

- Sentence case for headings, buttons, labels, and sentences. Capitalise proper nouns, place names, language names (`Wolof`, `Angale`), and trade names (`Orton`, `Seger`, `SK`, `Glazecalc`, `Ferro 3134`).
- Standard Latin punctuation: `.`, `,`, `:`, `;`, `?`, `!`, quotation marks `“…”` or `"…"`. Ranges use an en dash with the unit once: `"1222–1240 °C"`, `"cone 06–04"`.

### Numbers, units, dates, and times

- **Digits**: ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal comma and thousands**: **decimal comma `,`** (`1,5`, `0,025 mg/m³`, `12,5`) and **dot `.` thousands** (`1.234`, `12.500 g`, `1.800`). Four-digit temperatures stay ungrouped (`1222 °C`), `SG 1,45` in prose (keeping `{{SG 1.45}}` verbatim inside guide marks!), `5%` with no space before `%`, space before unit symbols (`100 g`, `10 mL`, `200 mesh`).
- **Units**: keep international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `µg/m³`, `µg/dL`, `%`, `ppm`, `kWh`, `lb`, `oz`, `mm`, `cm`, `µm`) untouched. Keep `"inch"` / `"pouce"` (`pus`) and `"foot"` / `"pied"` (`piye`) with the metric value in brackets as in English (`18 pus (46 cm)`, `3 piye (0,9 m)`). **Native check**.
- **Never invent extra figures**: when English writes `"per kg"` or `"two coats"`, write `"ci kilogram bu nekk"` (not `"ci 1 kg"`) and `"ñaari kuss"` (not `"2 kuss"`) so the numbers check matches English exactly.
- **Dates and times**: Gregorian dates and 24-hour clock (`20:00`, `8:00 ba 20:00`).

### Plural forms

CLDR `wo` has **only `other`** (`0`, `1`, `1.5`, `2+` all resolve to `other`). Never write `one {...}` in `wo` plurals; keep `=0 {...}` where English has `=0`:

```
{count, plural, other {# jumtukaay yokku na}}
```

### Placeholders

Wolof uses prepositions (`ci`, `ngir`, `ak`) and postposed determiners (`bi`, `gi`, `yi`). **Never attach a determiner or suffix directly to a placeholder** without a space or generic noun:

- `in {region}` → **`ci {region}`** or **`ci diiwaanu {region}`**
- `for {name}` → **`ngir {name}`**

### Cones and the unity formula

- **Cones**: keep **`cone`** with its digits (`"cone 6"`, `"cone 06"`, `"Orton cone 6"`, `"SK cone"`). Never drop leading zeros or convert between Orton and Seger/SK.
- **Unity molecular formula (UMF)**: **`"formil molekiléer bu benn (UMF)"`** or **`"formil Seger (UMF)"`** at first use, then **`"UMF"`** / **`"formilu benn"`**. Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/wo.json`, `wo.json`, and all links)

| English                                   | wo                                               | Status       |
| ----------------------------------------- | ------------------------------------------------ | ------------ |
| Glazing from first principles             | Njëlbéeni emay                                   | Native check |
| How to make a glaze                       | Naka lañuy defaree ab emay                       | Native check |
| Safe mixing and ventilation               | Jaxase bu wóor ak génnekaayu ngelaw              | Native check |
| Don't poison your family                  | **Bul tooke sa njaboot**                         | Native check |
| Firing a basic kiln                       | Lakk ci ab fuur bu njëkk                         | Native check |
| Teaching glaze calculation                | Jàngale xaymaay emay                             | Native check |
| Learn with John Britt's free glaze course | Jàng ak njàngalem emay mu amul fay mu John Britt | Native check |

### Safety strength and pitfalls

- **Never soften safety warnings**:
  - `must` → **`war na`** / **`fàww`**
  - `should` → **`war nañu`** / **`dafa baax nga`** / **`digal nañu`**
  - `may` / `might` → **`mën na`** / **`xéyna mën na`**
  - `at most` / `no more than` → **`ci biir gën jëgg`** / **`bul weesu`** / **`bu ëppul`** (never "less than")
  - `at least` → **`bu néewul`** / **`ci lu gëna néew`**
- **Clay vs soil**: `suuf` alone is soil/earth; potter's clay is **`ban`**.
- **Glaze vs paint**: `pentiir` is paint; glaze is **`emay`** (bridged `{{en: glaze}}` at first use per section).
- **Kiln vs cooking stove**: never use kitchen stove words (`furno`) for a kiln; write **`fuuru seramik`** (glossed `fuur bi ñuy lakkee ban`) at first use, then **`fuur`**.
- **Lead (Pb)**: write **`plomb (Pb)`** / **`pëlom (Pb)`** — use **`plon (Pb)`** in safety warnings and oxide contexts so it is unambiguous. **Native check**.
- **Silica vs silicon/silicone**: write **`silis`** (oxide SiO₂), never _silisiyòm_ (element Si) or _silikon_ (silicone rubber).
- **Recipe vs formula**: **`rëset`** (`rësetu emay`) = recipe; **`formil`** = chemical / unity formula.
- **Toxic vs harmful**: keep **`toksik`** / **`ame tooke`** (`toxic`) stronger than **`mën na gaañ`** / **`am njàqare`** (`harmful`).

## 2. Glossary

Rows marked **show English** carry `{{en: ...}}` in guides (at first use per section) and `<en>...</en>` in tagged messages where helpful. Technical rows without an attested Wolof source are marked **Native check** / **No source**.

### 2.1 Glaze and chemistry

| English                                        | wo                                      | Notes                               |
| ---------------------------------------------- | --------------------------------------- | ----------------------------------- |
| glaze **show English**                         | emay                                    | French-contact loan. Native check.  |
| glass former **show English**                  | soskatu weer                            | No source / Native check.           |
| flux **show English**                          | yombalkatu seey (flux)                  | No source / Native check.           |
| stabilizer **show English**                    | dëgërlukatu seey (stabilizer)           | No source / Native check.           |
| oxide                                          | oksid                                   | School science loan. Native check.  |
| unity molecular formula (UMF) **show English** | formil molekiléer bu benn (UMF) / Seger | UMF kept. No source / Native check. |
| unity                                          | benn (unity)                            | Scaling sense. No source.           |
| limit formula **show English**                 | formilu dig                             | No source / Native check.           |
| silica to alumina ratio **show English**       | dayoob silis ci alimin                  | No source / Native check.           |
| flux balance                                   | yemoo bu flux                           | No source / Native check.           |
| oxide analysis                                 | xooltu oksid yi                         | No source / Native check.           |
| loss on ignition (LOI) **show English**        | ñàkk ci lakk gi (LOI)                   | LOI kept. No source / Native check. |
| mole                                           | mol                                     | School science loan. Native check.  |
| melt (noun)                                    | seey bi                                 | Native check.                       |
| thermal expansion **show English**             | yaatuwaay ci tàngoor                    | No source / Native check.           |
| gloss, satin, matte                            | melax, satin, mat (melaxul)             | No source / Native check.           |
| opaque, transparent, translucent, clear        | lëndëm (opak), leer, jaaru leer, set    | Native check.                       |
| alkali, alkaline                               | alkali, alkalen                         | Not pH sense. No source.            |

### 2.2 Materials and oxides

| English                                    | wo                                   | Notes                                      |
| ------------------------------------------ | ------------------------------------ | ------------------------------------------ |
| raw materials                              | matiyer yu ñu soppiwul (raw)         | French-contact loan + Wolof. Native check. |
| silica (SiO₂) **show English**             | silis (SiO₂)                         | Never silicon/silicone. Native check.      |
| alumina (Al₂O₃)                            | alimin (Al₂O₃)                       | Native check.                              |
| boron (B₂O₃)                               | bor (B₂O₃)                           | Native check.                              |
| potash (K₂O), soda (Na₂O) **show English** | potas (K₂O), soda (Na₂O)             | Native check.                              |
| lithium, calcium, magnesium                | litiyòm, kalsiyòm, mañesiyòm         | Keep Li₂O/CaO/MgO. Native check.           |
| barium, strontium, zinc                    | bariyòm, estoronsiyòm, senk          | Native check.                              |
| lead (Pb)                                  | plon (Pb)                            | Keep `(Pb)` in warnings.                   |
| iron, titanium                             | weñ (oksidu weñ), titan              | Keep Fe₂O₃, TiO₂. Native check.            |
| feldspar **show English**                  | feldspar                             | No source.                                 |
| nepheline syenite **show English**         | nefelin siyenit                      | No source / Native check.                  |
| kaolin **show English**                    | kew (kaolin)                         | Attested (`kew`).                          |
| ball clay **show English**                 | ban bu mëna jël melokaan (ball clay) | No source / Native check.                  |
| whiting **show English**                   | kalsiyòm karbonat (whiting)          | No source / Native check.                  |
| flint **show English**                     | sileks (flint)                       | No source / Native check.                  |
| frit **show English**                      | frit                                 | No source.                                 |
| colorant **show English**                  | koloran (joxkatu melo)               | French loan. Native check.                 |
| stain **show English**                     | pigman seramik (stain)               | No source / Native check.                  |
| opacifier                                  | lëndëmalkat (opacifier)              | No source / Native check.                  |
| suspender                                  | téyekat ci ndox (suspender)          | No source / Native check.                  |
| wood ash                                   | dòomu matt                           | Attested (`dòom`, `matt`).                 |
| rice-straw ash                             | dòomu ñaxu ceeb                      | Native check.                              |
| caustic                                    | lakk der (caustic)                   | Keep `(caustic)` in safety text.           |

### 2.3 Clay, ware, kilns, and firing

| English                                                | wo                            | Notes                                  |
| ------------------------------------------------------ | ----------------------------- | -------------------------------------- |
| clay                                                   | ban                           | Attested traditional craft term.       |
| clay body **show English**                             | pàttu ban (clay body)         | Native check.                          |
| pot, ware                                              | ndaa; cin; pañ; këf yu ban    | Attested (`ndaa`, `cin`, `pañ`).       |
| potter                                                 | liggéeykatu ban               | Gender-neutral. Native check.          |
| earthenware, stoneware **show English**                | ban bu tàngoor bu suufe, grè  | No source / Native check.              |
| porcelain                                              | porselen                      | French loan. Native check.             |
| greenware **show English**                             | këf yu ban yu ñu lakkagul     | Native check.                          |
| bisque **show English**                                | biskwi (lakk bu njëkk)        | No source / Native check.              |
| glaze firing **show English**                          | lakk emay                     | Native check.                          |
| once-firing **show English**                           | lakk ci benn yoon             | Native check.                          |
| kiln                                                   | fuuru seramik / fuur          | Distinct from kitchen stove (`furno`). |
| firing, to fire                                        | lakk gi; lakk                 | Attested (`lakk`).                     |
| cone **show English**                                  | cone                          | Kept; `cone 6`. No source.             |
| witness cone **show English**                          | cone seede                    | No source / Native check.              |
| cone pack **show English**                             | mbooloo cone                  | No source / Native check.              |
| heatwork **show English**                              | liggéeyu tàngoor (heatwork)   | No source / Native check.              |
| ramp **show English**, hold **show English**           | gaawaayu tàngal, téye tàngoor | No source / Native check.              |
| kiln sitter **show English**                           | kiln sitter                   | Trademark/term kept. No source.        |
| candling **show English**                              | tàngal bu ndànk               | No source / Native check.              |
| quartz inversion **show English**                      | soppiku kwarts                | No source / Native check.              |
| oxidation **show English**, reduction **show English** | oksidasiyoŋ, reduksiyoŋ       | Native check.                          |
| drop-and-hold **show English**                         | wàcce te téye                 | No source / Native check.              |

### 2.4 Defects and making glaze

| English                                   | wo                        | Notes                     |
| ----------------------------------------- | ------------------------- | ------------------------- |
| glaze fit **show English**                | méngoo emay ak ban        | No source / Native check. |
| crazing **show English**                  | xar yu sew                | No source / Native check. |
| shivering **show English**                | tàqali ci wet yi          | No source / Native check. |
| crawling **show English**                 | dajale ci ban bu feeñ     | No source / Native check. |
| pinholing **show English**                | bënn yu sew               | No source / Native check. |
| devitrification **show English**          | devitrifikasiyoŋ          | No source / Native check. |
| dunting **show English**                  | xar ci sedd ak tàngoor    | No source / Native check. |
| leaching **show English**                 | génn metal ci ndox        | No source / Native check. |
| batch                                     | lo / njaxase              | Native check.             |
| scale (weighing)                          | balans                    | Attested everyday word.   |
| sieve                                     | tami; tami / seg          | Attested everyday word.   |
| slurry **show English**                   | njaxase bu ndox ak poodar | No source / Native check. |
| specific gravity (SG) **show English**    | dànsite (SG)              | SG kept. Native check.    |
| thixotropy **show English**               | tiksotropi                | No source / Native check. |
| flocculant, deflocculant **show English** | flokilan, deflokilan      | No source / Native check. |
| wax resist **show English**               | siir bu aar emay          | No source / Native check. |
| test tile **show English**                | kaaro nattu (test tile)   | No source / Native check. |
| line blend **show English**               | njaxase ci rëdd           | No source / Native check. |

### 2.5 Health, safety, and app terms

| English                                          | wo                                          | Notes                     |
| ------------------------------------------------ | ------------------------------------------- | ------------------------- |
| dust                                             | pënd                                        | Attested everyday word.   |
| respirable crystalline silica **show English**   | silis bu kiristaal bu mëna dugg ci xëtër yi | No source / Native check. |
| silicosis                                        | silikosis (feebaru xëtër)                   | Native check.             |
| respirator                                       | masku noyyi (respirator)                    | Native check.             |
| local exhaust ventilation (LEV) **show English** | génnekaayu ngelaw ci bérabu liggéey (LEV)   | No source / Native check. |
| poison, toxic                                    | tooke; toksik / ame tooke                   | Attested (`tooke`).       |
| food safe **show English**                       | wóor ngir lekk (food safe)                  | Native check.             |
| liner glaze **show English**                     | emay biir ndaa (liner glaze)                | No source / Native check. |
| safety data sheet (SDS)                          | Kayitu Xibaaru Karange (SDS)                | Native check.             |
| recipe                                           | rëset                                       | Native check.             |
| library (of materials)                           | dencukaayu jumtukaay yi                     | Native check.             |
| materials on hand (shelf)                        | jumtukaay yi nga yor                        | Native check.             |
| firing logs                                      | karmatu lakk                                | Native check.             |
| notes                                            | karmat                                      | Attested everyday word.   |
| advice                                           | ndigal                                      | Attested everyday word.   |
| guides                                           | tërëliin yi / gidd yi                       | Native check.             |
| Settings                                         | Tëraliin                                    | Native check.             |
| account, password, passkey                       | kont, baatu jàll, caabi jàll (passkey)      | Native check.             |
| Trash                                            | Mbalit                                      | Attested everyday word.   |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, etc.), cone numbers (`022` to `42`), mesh numbers (`80 mesh`, `200 mesh`, `-325 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `mg/m³`, `%`, `ppm`, `kWh`, `lb`, `oz`), codes (`GHS`, `H350`, `H360FD`, `CAS`, `CLP`, `JIS R 8101`, `ISO 6486`), respirator classes (`N95`, `P100`, `FFP2`, `FFP3`, `HEPA`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`, `Gerstley Borate`, `Kiln-Sitter`, `Glazecalc`), placeholders (`{name}`), tags (`<b>`, `<settings>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `{#id}`, `:::orton`, `::poison-lines`, etc.).

## Clay labels (2026-12)

| English                               | Wolof                                                              | Note                                                                                                                             |
| ------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone (data sheet)            | cone bi ñu ko lakkee                                               | Data-sheet heading. Native check.                                                                                                |
| water of plasticity                   | ndoxu plastikite                                                   | As `materialSheet` and `workspace.waterHeading`. Native check.                                                                   |
| particle size, finer than 1 µm        | rëyaayu pàcc yi; pàcc yu gëna sew 1 µm                             | As the records. Native check.                                                                                                    |
| dry strength                          | doole bu wow                                                       | _wow_ (dry) as the clay file. No source / Native check.                                                                          |
| density of the solids                 | diisaayu mbir yu dëgër                                             | _diisaay_ (density) and _mbir yu dëgër_ (solids) as the records. Native check.                                                   |
| terra cotta                           | terakota                                                           | As the clay guide.                                                                                                               |
| red earthenware, white earthenware    | ban bu xonq bu tàngoor bu suufe, ban bu weex bu tàngoor bu suufe   | Matches 2.3 earthenware and the clay guide's table. Native check.                                                                |
| red clay                              | ban bu xonq                                                        | Material class. Native check.                                                                                                    |
| flameware                             | këfi safara                                                        | As the records. No source / Native check.                                                                                        |
| sculpture                             | estati; defar estati (forming)                                     | As the records. Native check.                                                                                                    |
| paper clay                            | ban ak kayit                                                       | No source / Native check.                                                                                                        |
| throwing, handbuilding                | tabax ci tour, tabax ak loxo                                       | _tabax_ as the clay file and the clay guide. Native check.                                                                       |
| slip casting, pressing, extruding     | tuur slip ci muul, bës ban ci muul, bës ban ci masiŋ (ekstrusiyoŋ) | _tuur ci muul_ as the chemistry, _bës_ (press) as the records, _bës ban ci masiŋ (ekstrusiyoŋ)_ as the clay guide. Native check. |
| casting slip                          | slip bu ñuy tuur ci muul                                           | As the clay file, chemistry, records and guides (2026-12). Native check.                                                         |
| slip, engobe                          | slip, aŋgob                                                        | As `kinds.*`; the records and glazing-basics follow (2026-12). Native check.                                                     |
| jiggering, jollying, terra sigillata  | jiggering, jollying, terra sigillata                               | Kept. No source.                                                                                                                 |
| fire clay                             | ban bu àttan tàngoor (fire clay)                                   | _àttan tàngoor_ (refractory) as the records. No source / Native check.                                                           |
| plasticizer                           | plastifiyan                                                        | As the chemistry and the records. Native check.                                                                                  |
| refractory, kyanite, pyrophyllite     | lu àttan tàngoor; kiyanit, pirofilit                               | As the records. Native check.                                                                                                    |
| grog, molochite                       | samot, molochite                                                   | Samot as `fields.grog`; molochite is a trade name.                                                                               |
| ice water, boiling water              | ndoxu galaas, ndox muy bax                                         | As the clay guide. Native check.                                                                                                 |
| pressure cooker                       | kokot minit (pressure cooker)                                      | No source / Native check.                                                                                                        |
| autoclave                             | otoklaaw                                                           | As the clay guide.                                                                                                               |
| bend test                             | nattu dëng                                                         | _dëng_ (bow) as `vitrification.bowMm`. No source / Native check.                                                                 |
| passed, crazed, shivered (fit result) | jàll na, am na xar yu sew, tàqali na                               | As the clay guide and `recipeFit.warnFoodCrazed`. Native check.                                                                  |
