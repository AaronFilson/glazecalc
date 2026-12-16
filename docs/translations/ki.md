# Gĩkũyũ: mũtaratara wa mwandĩkĩre na ndũmĩrĩri cia ũũmbi (style sheet and glossary)

The rules and terms for translating Glazecalc into Kikuyu / Gĩkũyũ (`ki`, standard Gĩkũyũ orthography as taught and written in Kenya), for potters in Kenya (`KE`) and the diaspora. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `ki` message and guide follows this page: one Kikuyu word or bridged term for one thing. Kenya (`KE`) is set to fire by temperature (°C), uses the US standard material library (`'US'`), and uses `KES` (`Ksh 1,234.50`, **2 decimals**).

**Notice: `plainNotice: true`.** Kikuyu is a `plainNotice` language (`lib/regions/languages.js`): machine translation of Kikuyu is weaker than for major European languages, so its notice says so plainly, points to the English, and a brief line stays at the top of every page once closed. Keep the notice text clear and never shorten or hide it.

**What the sources could and could not give** (research 2026-11-30). Kikuyu has rich, attested vocabulary for traditional pottery and everyday life (_rĩũmba_ potter's clay, distinct from _tĩĩri_ soil; _nyũngũ_ clay pot; _mũũmbi_ potter; _ũũmbi_ pottery; _mũhu_ wood ash; _gĩcungi_ / _gũcunga_ sieve / to sieve; _rũkũngũ_ dust; _thumu_ poison; _mahũri_ lungs; _maaĩ_ water; _mwaki_ fire). However, no Kenyan ceramics-supply catalogue, studio glaze chemistry manual (UMF/Seger calculations, pyrometric cones), or GHS/SDS chemical classification list exists in Kikuyu: ceramics instruction at Kenyan universities and supply shops in Nairobi operate in English (and everyday studio Swahili). Technical glaze chemistry, oxide, cone, respirator, and GHS terms are therefore kept in English or bridged (`{{en: ...}}` in guides at first use per section, `<en>...</en>` in tagged messages where helpful, or parentheticals), surrounded by natural Kikuyu prose. Every unverified technical choice is marked **Native check** or **No source** below; native checks wait for readers' corrections and do not block the wave.

Main sources and baselines:

- **Standard Gĩkũyũ orthography** (7-vowel Latin script): `a, e, i, ĩ, o, u, ũ` and uppercase `A, E, I, Ĩ, O, U, Ũ`, plus `ng'` for the velar nasal `[ŋ]`.
- **Attested Kikuyu pottery & everyday vocabulary** (Benson _Kikuyu–English Dictionary_ and standard Kikuyu usage): _rĩũmba_ (potter's clay, class 5), _tĩĩri_ (soil/earth — never used for potter's clay where garden soil could be meant), _nyũngũ_ (clay pot, class 9/10), _mũũmbi_ / _oombi_ (potter / potters, class 1/2, from _-ũmba_ to mould clay), _ũũmbi_ (pottery), _mũhu_ (wood ash), _gĩcungi_ / _gũcunga_ (sieve / to sieve), _ratiri_ (weighing scale), _rũkũngũ_ (dust), _thumu_ (poison), _mahũri_ (lungs), _maaĩ_ (water), _mwaki_ (fire), _gũcina_ / _kũhĩhia_ (to fire/burn in heat), _ũtaaro_ (advice).
- **CLDR & Node `v24.22.0` (`ki-KE`, ICU 48)**: numbers `1,234,567.89` (**decimal point `.`**, **thousands comma `,`**, `decimalPoint('ki') === true`), percent `5%` (suffix, no space), currency `KES` (`Ksh 1,234.50`, **2 decimals**), dates `14 WIK 2026` (CLDR medium; Gregorian dates in prose), 24-hour times `20:00`; plural categories **`one`** (`1` only) and **`other`** (`0`, `1.5`, `2+` all map to `other` — no `=1` required).
- **Region data (`lib/regions/index.js`, `lib/regions/safety.js`, Kenya `KE`)**: `cones: 'temperature'`, `library: 'US'`, `currency: 'KES'`; emergency number `922` (national ambulance dispatch, free on every network, verified `2026-10-30`), no confirmed public poison line (`poison: []`), Ministry of Health `https://www.health.go.ke/`; workplace silica limit (`KE: {}`) and local shops omitted (`[]`). Translations copy only the numbers the English and region data print.

## 1. Style sheet

### Script, diacritics, and strict NFC normalization

- **Latin script (`dir: 'ltr'`)**, strictly **Unicode NFC precomposed characters**:
  - Lowercase: **`ĩ`** (`U+0129`), **`ũ`** (`U+0169`)
  - Uppercase: **`Ĩ`** (`U+0128`), **`Ũ`** (`U+0168`)
  - **NEVER** use decomposed NFD sequences (`i + U+0303`, `u + U+0303`, `I + U+0303`, `U + U+0303`). Every file must satisfy `content === content.normalize('NFC')`.
- Write **`ng'`** for the velar nasal `[ŋ]`. In ICU messages, never place a straight apostrophe `'` immediately before `{`, `}`, or `#` (use typographic `’` `U+2019` for foreign possessives like _John Britt’s_, _Orton’s_, _Digitalfire’s_, or `''` where ICU requires escaping in plain-text scopes).
- Trade names, proper institutions, chemical formulas, and standard codes keep their exact form (_Orton_, _Seger_, _SK_, _Ferro 3134_, _Glazecalc_, `SiO₂`, `PbO`, `BaCO₃`, `HEPA`, `N95`, `FFP2`).

### Register and address

- **Direct, respectful second person singular (`we` / `ũ-` / `-aku`)**: address one potter directly with singular subject prefixes (`ũ-`, `w-`) and imperatives (`Thũũra`, `Iga`, `Hũthĩra`, `Ndũka-`). Use **`ithuĩ`** / **`tũ-`** ("we" / "our") where the English speaks as the app or guide authors (`Tũgũtaara atĩrĩ…`). Kikuyu has no grammatical gender (`we` / `ake` covers all genders).
- **Buttons and menu commands**: imperative verb stem or concise verb phrase, no full stop: `"Iga"` (Save), `"Iga ta kopi"` (Save as a copy), `"Eheria"` (Remove), `"Huura"` (Delete), `"Tiga"` (Cancel), `"Cokia"` (Undo), `"Tonya"` (Sign in), `"Uma"` (Sign out), `"Hinga"` (Close), `"Hingũra"` (Open), `"Caba"` (Print), `"Ringithania"` (Compare), `"Ongeza"` / `"Ongerera"` (Add), `"Gaya"` (Share). **Native check**.
- **Headings, page titles, tabs**: noun phrases (`"Recipe"`, `"Mĩbango"`, `"Rekodi cia gũcina"`).
- **Field labels**: noun phrase, keeping trailing `:` where English has one (`"Rĩĩtwa:"`).
- **Ongoing actions**: `"Nĩĩrahura…"`, `"Nĩĩraiga…"`, `"Nĩĩretĩkĩria…"`.

### Capitalisation and punctuation

- Sentence case for headings, buttons, labels, and sentences. Capitalise proper nouns, place names, language names (`Gĩkũyũ`, `Kĩngeretha`), and trade names (`Orton`, `Seger`, `SK`, `Glazecalc`).
- Standard Latin punctuation: `.`, `,`, `:`, `;`, `?`, `!`, quotation marks `“…”` or `"…"`. Ranges use an en dash with the unit once: `"1222–1240 °C"`, `"cone 06–04"`.

### Numbers, units, dates, and times

- **Digits**: ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal point and thousands comma**: **decimal point `.`** (`1.5`, `0.025 mg/m³`, `12.5`) and **comma `,` thousands** (`1,234`, `12,500 g`). Four-digit temperatures stay ungrouped (`1222 °C`), `SG 1.45` in prose (keeping `{{SG 1.45}}` verbatim inside guide marks), `5%` with no space before `%`, space before unit symbols (`100 g`, `10 mL`, `200 mesh`).
- **Units**: keep international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `µg/m³`, `µg/dL`, `%`, `ppm`, `kWh`, `lb`, `oz`, `mm`, `cm`, `µm`) untouched. Keep `"inch"` (`in` / `inch`) and `"foot"` (`ft` / `foot`) with the metric figure in brackets as in English (`18 in (46 cm)`, `3 ft (0.9 m)`). **Native check**.
- **Never invent extra figures**: when English writes `"per kg"` or `"two coats"`, write `"o kilo"` / `"kwa o kilogram"` (never `"1 kg"`) and `"makonia merĩ"` / `"mĩhĩrĩgo ĩĩrĩ"` (never `"2"`), so the automated figures check matches English exactly.
- **Dates and times**: Gregorian dates and **24-hour clock** (`20:00`, `8:00 nginya 20:00`). **Never East African 6-hour-offset clock time** (`thaa igĩrĩ cia ũtukũ` for `20:00`), which shifts numbers by 6 hours and fails parity checks.

### Plural forms

CLDR `ki` has **`one`** (`n = 1` only) and **`other`** (`0`, `1.5`, `2+`). Write both `one` and `other` in full, keeping `=0 {...}` where English has `=0`:

```
{count, plural, one {Kĩndũ # nĩkĩongerereirwo} other {Indo # nĩciongerereirwo}}
```

### Placeholders and noun-class agreement

Kikuyu uses Bantu noun classes (`1/2 mũ-/a-`, `3/4 mũ-/mĩ-`, `5/6 rĩ-/ma-`, `7/8 kĩ-/i-`, `9/10 -/ci-`, `11 rũ-`, etc.). Never attach a suffix directly to a placeholder. Place a generic head noun before the placeholder to fix agreement:

- `in {region}` → **`thĩinĩ wa gĩcigo kĩa {region}`** or **`bũrũri-inĩ kana gĩcigo-inĩ kĩa {region}`** (never calling Hong Kong a country `bũrũri`!)
- `for {name}` → **`kwa {name}`** / **`cia {name}`** / **`kĩndũ gĩĩtagwo {name}`**

### Cones and the unity formula

- **Cones**: keep **`cone`** with its digits (`"cone 6"`, `"cone 06"`, `"Orton cone 6"`, `"SK cone"`). Never drop leading zeros or convert between Orton and Seger/SK.
- **Unity molecular formula (UMF)**: **`"fomula ya molekiũli ya ũmwe (UMF)"`** or **`"fomula ya Seger (UMF)"`** at first use, then **`"UMF"`** / **`"fomula ya ũmwe"`**. Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/ki.json`, `ki.json`, and all links)

| English                                   | ki                                            | Status       |
| ----------------------------------------- | --------------------------------------------- | ------------ |
| Glazing from first principles             | Mĩthingi ya glaze                             | Native check |
| How to make a glaze                       | Ũrĩa glaze ĩthondekagwo                       | Native check |
| Safe mixing and ventilation               | Kũtukanĩria na ũgitĩri na rĩera rĩega         | Native check |
| Don't poison your family                  | **Ndũkahe famĩrĩ yaku thumu**                 | Native check |
| Firing a basic kiln                       | Gũcina kiln ya mũthingi                       | Native check |
| Teaching glaze calculation                | Kũrutana ũtari wa glaze                       | Native check |
| Learn with John Britt's free glaze course | Wĩrute na kozi ya tũhũ ya glaze ya John Britt | Native check |

Note: `Ndũkahe famĩrĩ yaku thumu` keeps the blunt direct warning of `"Don't poison your family"`. The guides' word is **`ũtongoria`** (distinct from **`ĩbũku rĩa kiln`** for a kiln's printed manual), without adding a prefix to guide titles.

### Safety strength and pitfalls

- **Never soften safety warnings or invert negatives**:
  - `must` → **`no mũhaka`** (mandatory requirement)
  - `should` → **`nĩ wega`** / **`wagĩrĩirwo`** (advice — never weaken `no mũhaka` to `nĩ wega`)
  - `may` / `might` → **`no kũhoteke`** / **`no`**
  - `never` → **`ndũkaneke`** / **`gũtirĩ hĩndĩ`** / **`o na hanini ndũka-`**
  - `do not` → **`ndũka-`**
  - `at most` / `no more than` → **`ĩtakĩrĩtie`** / **`gũtakĩrĩtie`** (not exceeding — never `"less than"` `ĩnyiihĩte gũkĩra`)
  - `at least` → **`… kana makĩria`** / **`gũtanyiihĩte gũkĩra`** (never `o na haniini`, which means "even a little")
- **Clay vs soil**: `tĩĩri` is soil/dirt; potter's clay is **`rĩũmba`**.
- **Glaze vs paint**: `rangi` alone is paint or colour; glaze is **`glaze`** (bridged `{{en: glaze}}` at first use per section, glossed _ũkabi wa gĩcicio igũrũ rĩa rĩũmba_).
- **Kiln vs cooking stove**: never use kitchen stove words (`riiko rĩa kũruga`) alone for a kiln; write **`kiln`** (glossed _riiko rĩa gũcina rĩũmba_ at first use).
- **Lead (Pb)**: write **`lead (Pb)`** in safety warnings and oxide contexts; never `rĩthathi` (bullet).
- **Silica vs silicon/silicone**: write **`silica (SiO₂)`**, never silicon or silicone.
- **Toxic vs harmful**: keep **`nĩ thumu`** / **`ĩrĩ na thumu`** (`toxic`) stronger than **`no ĩrehe ũgwati`** / **`no ĩhĩngĩce`** (`harmful`).

## 2. Glossary

Rows marked **show English** carry `{{en: ...}}` in guides (at first use per section) and `<en>...</en>` in tagged messages where helpful. Technical rows without an attested Kikuyu source are marked **Native check** / **No source**.

### 2.1 Glaze and chemistry

| English                                        | ki                                                               | Notes                               |
| ---------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------- |
| glaze **show English**                         | glaze                                                            | Loan; gloss _gĩcicio kĩa rĩũmba_.   |
| glass former **show English**                  | kĩũmbĩri gĩa gĩcicio                                             | No source / Native check.           |
| flux **show English**                          | flux (kĩhoreria gĩa kũnũha)                                      | No source / Native check.           |
| stabilizer **show English**                    | kĩrũgamia (stabilizer)                                           | No source / Native check.           |
| oxide                                          | oxide                                                            | School science loan. Native check.  |
| unity molecular formula (UMF) **show English** | fomula ya molekiũli ya ũmwe (UMF)                                | UMF kept. No source / Native check. |
| unity                                          | ũmwe (unity)                                                     | Scaling sense. No source.           |
| limit formula **show English**                 | fomula ya mũhaka                                                 | No source / Native check.           |
| silica to alumina ratio **show English**       | ũigananĩria wa silica na alumina                                 | No source / Native check.           |
| flux balance                                   | ũigananĩria wa flux                                              | No source / Native check.           |
| oxide analysis                                 | ũthuthuria wa oxide                                              | No source / Native check.           |
| loss on ignition (LOI) **show English**        | kũraũka kwa ũritũ mwaki-inĩ (LOI)                                | LOI kept. No source / Native check. |
| mole                                           | mole                                                             | Chemistry unit. No source.          |
| melt (noun)                                    | glaze ĩnũhĩte                                                    | Native check.                       |
| thermal expansion **show English**             | gũtambũrũka kwa ũrugarĩ                                          | No source / Native check.           |
| gloss, satin, matte                            | ĩkũmũka, satin, ĩtarĩ na rũheni                                  | Native check.                       |
| opaque, transparent, translucent, clear        | ĩtahĩtũkagia ũtheri, ĩhĩtũkagia ũtheri, ĩhĩtũkagia hanini, therũ | Native check.                       |
| alkali, alkaline                               | alkali, ya alkali                                                | Not pH sense. No source.            |

### 2.2 Materials and oxides

| English                                    | ki                                | Notes                            |
| ------------------------------------------ | --------------------------------- | -------------------------------- |
| raw materials                              | indo cia mũthingi (raw materials) | _indo_ attested. Native check.   |
| silica (SiO₂) **show English**             | silica (SiO₂)                     | Never silicon/silicone.          |
| alumina (Al₂O₃)                            | alumina (Al₂O₃)                   | Loan. No source.                 |
| boron (B₂O₃)                               | boron (B₂O₃)                      | Loan. No source.                 |
| potash (K₂O), soda (Na₂O) **show English** | potash (K₂O), soda (Na₂O)         | Loans. No source.                |
| lithium, calcium, magnesium                | lithium, calcium, magnesium       | Keep Li₂O/CaO/MgO. No source.    |
| barium, strontium, zinc                    | barium, strontium, zinc           | Loans. No source.                |
| lead (Pb)                                  | lead (Pb)                         | Keep `(Pb)` in warnings.         |
| iron, titanium                             | kĩgera (iron oxide), titanium     | _kĩgera_ attested. Native check. |
| feldspar **show English**                  | feldspar                          | No source.                       |
| nepheline syenite **show English**         | nepheline syenite                 | No source.                       |
| kaolin **show English**                    | kaolin                            | No source.                       |
| ball clay **show English**                 | ball clay                         | No source.                       |
| whiting **show English**                   | whiting (calcium carbonate)       | No source.                       |
| flint **show English**                     | flint                             | No source.                       |
| frit **show English**                      | frit                              | No source.                       |
| colorant **show English**                  | kĩheani rangi (colorant)          | _rangi_ attested. Native check.  |
| stain **show English**                     | stain (rangi wa kũgũra)           | No source / Native check.        |
| opacifier                                  | kĩhingĩri ũtheri (opacifier)      | No source / Native check.        |
| suspender                                  | kĩrũgamia maaĩ-inĩ (suspender)    | No source / Native check.        |
| wood ash                                   | mũhu wa ngũ                       | _mũhu_, _ngũ_ attested.          |
| rice-straw ash                             | mũhu wa mahũa ma mũcere           | Native check.                    |
| caustic                                    | ĩhĩagia rũũa (caustic)            | Keep `(caustic)` in safety text. |

### 2.3 Clay, ware, kilns, and firing

| English                                                | ki                                       | Notes                            |
| ------------------------------------------------------ | ---------------------------------------- | -------------------------------- |
| clay                                                   | rĩũmba                                   | Attested traditional craft term. |
| clay body **show English**                             | rĩũmba rĩa gũthondeka nyũngũ (clay body) | Native check.                    |
| pot, ware                                              | nyũngũ; indo cia rĩũmba                  | _nyũngũ_ attested.               |
| potter                                                 | mũũmbi (pl. oombi)                       | Attested (`-ũmba`).              |
| earthenware, stoneware **show English**                | earthenware, stoneware                   | No source.                       |
| porcelain                                              | porcelain                                | No source.                       |
| greenware **show English**                             | nyũngũ itarĩ njĩnu (greenware)           | Native check.                    |
| bisque **show English**                                | bisque (gũcina kwa mbere)                | No source / Native check.        |
| glaze firing **show English**                          | gũcina glaze                             | Native check.                    |
| once-firing **show English**                           | gũcina rita rĩmwe                        | Native check.                    |
| kiln                                                   | kiln (riiko rĩa gũcina rĩũmba)           | Distinct from kitchen stove.     |
| firing, to fire                                        | gũcina; kũhĩhia                          | Attested.                        |
| cone **show English**                                  | cone                                     | Kept; `cone 6`. No source.       |
| witness cone **show English**                          | cone ya ũira                             | No source / Native check.        |
| cone pack **show English**                             | gĩkundi gĩa cone                         | No source / Native check.        |
| heatwork **show English**                              | wĩra wa ũrugarĩ (heatwork)               | No source / Native check.        |
| ramp **show English**, hold **show English**           | ihenya rĩa ũrugarĩ, kũrũgamia ũrugarĩ    | No source / Native check.        |
| kiln sitter **show English**                           | kiln sitter                              | Trademark/term kept. No source.  |
| candling **show English**                              | kũhĩhia kahora (candling)                | No source / Native check.        |
| quartz inversion **show English**                      | kũgarũrũka kwa quartz                    | No source / Native check.        |
| oxidation **show English**, reduction **show English** | oxidation, reduction                     | No source / Native check.        |
| drop-and-hold **show English**                         | kũhoria hanini na kũrũgamia              | No source / Native check.        |

### 2.4 Defects and making glaze

| English                                   | ki                                       | Notes                     |
| ----------------------------------------- | ---------------------------------------- | ------------------------- |
| glaze fit **show English**                | kũringana kwa glaze na rĩũmba            | No source / Native check. |
| crazing **show English**                  | mĩatũka mĩnini (crazing)                 | No source / Native check. |
| shivering **show English**                | gũtemũka mĩthia-inĩ (shivering)          | No source / Native check. |
| crawling **show English**                 | kũcokanĩrĩra (crawling)                  | No source / Native check. |
| pinholing **show English**                | marima manini (pinholing)                | No source / Native check. |
| devitrification **show English**          | devitrification                          | No source / Native check. |
| dunting **show English**                  | gũtatũka nĩ kũhora (dunting)             | No source / Native check. |
| leaching **show English**                 | kũruta cuma maaĩ-inĩ (leaching)          | No source / Native check. |
| batch                                     | gĩthimi gĩa gũtukanĩria (batch)          | Native check.             |
| scale (weighing)                          | ratiri                                   | Attested everyday word.   |
| sieve                                     | gĩcungi; gũcunga                         | Attested (`-cunga`).      |
| slurry **show English**                   | mũtukanio wa maaĩ na mũtũ (slurry)       | No source / Native check. |
| specific gravity (SG) **show English**    | ũritũ wa kũringithania (SG)              | SG kept. Native check.    |
| thixotropy **show English**               | thixotropy                               | No source / Native check. |
| flocculant, deflocculant **show English** | flocculant, deflocculant                 | No source / Native check. |
| wax resist **show English**               | wax resist (mũhũra wa kũgirĩrĩria glaze) | No source / Native check. |
| test tile **show English**                | kĩgeria kĩa rĩũmba (test tile)           | No source / Native check. |
| line blend **show English**               | mũtukanio wa mũhari (line blend)         | No source / Native check. |

### 2.5 Health, safety, and app terms

| English                                          | ki                                          | Notes                        |
| ------------------------------------------------ | ------------------------------------------- | ---------------------------- |
| dust                                             | rũkũngũ                                     | Attested everyday word.      |
| respirable crystalline silica **show English**   | silica ya kristali ĩrĩa ĩtonyaga mahũri-inĩ | No source / Native check.    |
| silicosis                                        | silicosis (mũrimũ wa mahũri)                | Native check.                |
| respirator                                       | mask ya kũhũhia (respirator)                | Distinct from hospital vent. |
| local exhaust ventilation (LEV) **show English** | kĩrutĩri kĩa rũkũngũ harĩa rũraruta (LEV)   | No source / Native check.    |
| poison, toxic                                    | thumu; nĩ thumu / ĩrĩ na thumu              | Attested (`thumu`).          |
| food safe **show English**                       | ĩtarĩ na ũgwati harĩ irio (food safe)       | Native check.                |
| liner glaze **show English**                     | glaze ya thĩinĩ (liner glaze)               | No source / Native check.    |
| safety data sheet (SDS)                          | Karatacĩ ka Ũhoro wa Ũgitĩri (SDS)          | Native check.                |
| recipe                                           | recipe                                      | Loan; clear for KE potters.  |
| library (of materials)                           | kĩgĩna kĩa indo                             | Native check.                |
| materials on hand (shelf)                        | indo iria ũrĩ nacio                         | Native check.                |
| firing logs                                      | rekodi cia gũcina                           | Native check.                |
| notes                                            | mandĩko                                     | Attested (`-andĩka`).        |
| advice                                           | ũtaaro                                      | Attested everyday word.      |
| guides                                           | ũtongoria                                   | Distinct from kiln manual.   |
| Settings                                         | Mĩbango                                     | Native check.                |
| account, password, passkey                       | akaunti, kiugo gĩa thiri, passkey           | Native check.                |
| Trash                                            | Gĩtara kĩa gĩko                             | Native check.                |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, etc.), cone numbers (`022` to `42`), mesh numbers (`80 mesh`, `200 mesh`, `-325 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `mg/m³`, `%`, `ppm`, `kWh`, `lb`, `oz`), codes (`GHS`, `H350`, `H360FD`, `CAS`, `CLP`, `JIS R 8101`, `ISO 6486`), respirator classes (`N95`, `P100`, `FFP2`, `FFP3`, `HEPA`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`, `Gerstley Borate`, `Kiln-Sitter`, `Glazecalc`), placeholders (`{name}`), tags (`<b>`, `<settings>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `{#id}`, `:::orton`, `::poison-lines`, etc.).

## Clay labels (2026-12)

| English                                                                           | Gĩkũyũ                                                                            | Note                                                                                                              |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| water of plasticity                                                               | maaĩ ma plasticity                                                                | Data-sheet heading, and `materialSheet.waterOfPlasticity` and `workspace.waterHeading`. No source / Native check. |
| particle size                                                                     | ũnene wa tũcunjĩ                                                                  | As the records. Native check.                                                                                     |
| finer than 1 µm                                                                   | tũcunjĩ tũnini gũkĩra 1 µm                                                        | Data-sheet heading; the records write "nini gũkĩra micron 2". Native check.                                       |
| dry strength                                                                      | hinya thutha wa kũũma                                                             | Data-sheet heading. No source / Native check.                                                                     |
| density of the solids                                                             | ũritũ wa indo njũmũ                                                               | _ũritũ_ for density and _indo njũmũ_ for solids, as the records. Native check.                                    |
| red earthenware, white earthenware                                                | earthenware ndune, earthenware njerũ                                              | Body classes; terra cotta stays English, as the clay guide's table. Native check.                                 |
| red clay                                                                          | rĩũmba rĩtune                                                                     | Material class. Native check.                                                                                     |
| flameware                                                                         | flameware                                                                         | Kept, as stoneware and porcelain: "indo cia mwaki" also reads as any fired ware. No source.                       |
| sculpture                                                                         | mĩhianano; gũthondeka mĩhianano (forming)                                         | As the records. Native check.                                                                                     |
| paper clay                                                                        | rĩũmba rĩa karatacĩ                                                               | No source / Native check.                                                                                         |
| throwing, handbuilding                                                            | kũũmba harĩ gĩtĩ gĩa kũthiũrũrũka; kũũmba na moko                                 | Throwing as the clay guide. Native check.                                                                         |
| slip casting, pressing                                                            | gũita slip mĩũmbĩre-inĩ; kũhihinya mũũmbĩre-inĩ                                   | _gũita_ and _mũũmbĩre_ (mould) as the records and the clay guide. Native check.                                   |
| jiggering, jollying                                                               | jiggering, jollying                                                               | Kept. No source.                                                                                                  |
| extruding                                                                         | gũtindĩkĩria na extruder                                                          | Extruded: _gũtindĩkĩrio na extruder_ (the clay guide, the records). No source / Native check.                     |
| slip, engobe, casting slip, terra sigillata                                       | slip, engobe, casting slip, terra sigillata                                       | Kept, as the clay file, the chemistry and the records.                                                            |
| fire clay, molochite, kyanite, pyrophyllite, refractory, talc, wollastonite, grog | fire clay, molochite, kyanite, pyrophyllite, refractory, talc, wollastonite, grog | Kept; fire clay is two words in every file. No source.                                                            |
| plasticizer                                                                       | kĩũmbĩkia (plasticizer)                                                           | From `-ũmba` (mold), as the chemistry and the records. Native check.                                              |
| ice water                                                                         | maaĩ ma barafu                                                                    | As the clay guide. Native check.                                                                                  |
| pressure cooker                                                                   | pressure cooker                                                                   | Kept, as Kenyan kitchens say it. No source.                                                                       |
| bend test                                                                         | kĩgeria gĩa kũinama                                                               | _kũinama_ (bow) as `vitrification.bowMm`. No source / Native check.                                               |
| passed, crazed, shivered (fit result)                                             | nĩyahĩtũkire; nĩyatũkire (crazed); nĩyatemũkire (shivered)                        | The glaze as subject, as the clay guide and `recipeFit.warnFoodCrazed`. Native check.                             |
