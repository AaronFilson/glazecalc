# Kreyòl ayisyen: règ estil ak glosè (style sheet and glossary)

The rules and terms for translating Glazecalc into Haitian Creole (`ht`, **Kreyòl ayisyen**), standard **1979 Refòm Bèna / Akademi Kreyòl Ayisyen (AKA)** phonemic orthography, for potters in Haiti (`HT`) and the diaspora. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `ht` message and guide follows this page: one Haitian Creole word or bridged term for one thing. Haiti (`HT`) fires by temperature (°C), uses the US standard material library (`'US'`), and uses `HTG` (`HTG 1,234.50`, 2 decimals).

**Notice: `plainNotice: true`.** Haitian Creole is a `plainNotice` language (`lib/regions/languages.js`): machine translation of Kreyòl Ayisyen is weaker than for major European languages, so its notice says so plainly, points to the English, and a brief line stays at the top of every page once closed. Keep the notice text clear and never shorten or hide it.

**What the sources could and could not give** (research 2026-11-30). Haiti has a living traditional pottery craft (_potri_, _atizana_, _tè glèz_, _ajil_, _chodyè tè_, _fou_) in centers such as Croix-des-Bouquets, Jacmel, and rural kilns. However, studio glaze chemistry (UMF/Seger calculations), pyrometric cones, and occupational SDS/GHS hazard nomenclature are not standardized online in Haitian Creole; technical instruction and regulatory materials in Haiti are typically published in French or English. Technical glaze chemistry, oxide, cone, respirator, and GHS terms are therefore bridged via English (`{{en: ...}}` in guides at first use per section, `<en>...</en>` in tagged messages where helpful), using attested Kreyòl craft and everyday words for all surrounding prose. Every unverified technical choice is marked **Native check** or **No source** below; native checks wait for readers' corrections and do not block the wave.

Main sources and baselines:

- **1979 Refòm Bèna / Akademi Kreyòl Ayisyen (AKA) orthography**: strict phonemic spelling; only grave accents `è`/`È` (`U+00E8`/`U+00C8`) and `ò`/`Ò` (`U+00F2`/`U+00D2`), and nasal vowel digraphs `an`, `en`, `on` (`oun` in words like `moun`).
- **Traditional Haitian Creole craft vocabulary**: attested everyday and pottery terms (_ajil_, _tè glèz_, _chodyè tè_, _fou_, _potri_, _atizana_, _pousyè_, _pwazon_, _dlo_, _tami_, _balans_, _sann bwa_, _kwit_).
- **CLDR & Node `v24.22.0` (`ht-HT`, ICU)**: numbers `1,234,567.89` (decimal point `.`, comma thousands, `decimalPoint('ht') === true`), percent `5%` (suffix), currency `HTG` (`HTG 1,234.50`, 2 decimals); plural categories **`one`** (`1` only) and **`other`** (`0`, `1.5`, `2+`). **Node 24 falls back 100% to English** for `ht` dates, lists, and `DisplayNames` (`docs/round-18-prep.md`).
- **Region data (`docs/round-18-regions.md`, Haiti `HT`)**: emergency numbers `114` (`122` also connects to Police Nationale d’Haïti), `115` (Fire), `116` (Centre Ambulancier National, `118` for Haitian Red Cross); no standalone national public poison hotline (`poison: []`); health ministry _Ministère de la Santé Publique et de la Population_ (`https://www.mspp.gouv.ht/`); workplace agency _Ministère des Affaires Sociales et du Travail_ (`MAST`, `https://mast.gouv.ht/`); workplace silica OEL and food-contact Pb/Cd tables omitted (`[]`).

## 1. Style sheet

### Script and orthography

- **Latin script (`dir: 'ltr'`)**, strictly Unicode **NFC**.
- **Strict phonemic spelling (1979 Refòm Bèna / AKA)**:
  - Use **only** grave accents **`è`/`È`** (`U+00E8`/`U+00C8`) and **`ò`/`Ò`** (`U+00F2`/`U+00D2`) on Creole words.
  - Use nasal digraphs **`an`**, **`en`**, **`on`** (`oun` in _moun_, _poukisa_ / _kouman_).
  - **NEVER leak French spellings** (`é`, `ç`, `à`, `qu`, `ph`, `th`, `x`, silent final consonants like `-t`, `-d`, `-s`, `-ent`) into Haitian Creole words. Write _emay_ (not _émail_), _chimi_ (not _chimie_), _pwazon_ (not _poison_), _silis_ (not _silice_), _alimin_ (not _alumine_), _pigman_ (not _pigment_), _kòrèk_ (not _correct_), _kalite_ (not _qualité_), _ekstraksyon_ (not _extraction_), _toksik_ (not _toxique_), _franse_ (not _français_), _deja_ (not _déjà_).
  - French or foreign proper names (_Ministère de la Santé Publique et de la Population_, _Ministère des Affaires Sociales et du Travail_, _Police Nationale d’Haïti_, _Centre Ambulancier National_, _Centre antipoison_, _Île-de-France_) stay in their official spelling only when cited as proper names or inside `{{en: ...}}` / quoted names.
- **Contractions and apostrophes**: Prefer full AKA forms without apostrophes (`k ap`, `y ap`, `n ap`, `pou ou`, `pa t`, `yon`) so Creole prose stays clean and avoids ICU `'` escaping traps in plain-text scopes (`safety`, `regions`, `records`, `server`, `chemistry`). Use typographic `’` (`U+2019`) inside verbatim proper names (_Police Nationale d’Haïti_, _John Britt’s_) or English quotes, and `''` only if a straight ASCII `'` ever appears in a plain-text ICU file.

### Register and address

- **Direct, gender-neutral second person (`ou`)**: address the reader as **`ou`** ("you" / "your"), which is completely gender-neutral in Haitian Creole and standard in public health, safety, and software writing. Use **`nou`** ("we") when speaking as the guide authors (`nou rekòmande`, `nou sijere`).
- **Buttons and menu commands**: bare verb stem (Creole's invariant verb serves as both imperative and infinitive): `"Anrejistre"` (Save), `"Efase"` (Delete), `"Retire"` (Remove), `"Anile"` (Cancel), `"Defèt"` (Undo), `"Konekte"` (Sign in), `"Dekonekte"` (Sign out), `"Fèmen"` (Close), `"Enprime"` (Print), `"Konpare"` (Compare), `"Kopye"` (Copy), `"Ajoute"` (Add). No full stop. **Native check**.
- **Headings, page titles, tabs**: noun phrases (`"Resèt"`, `"Paramèt"`, `"Rejis kwison"`).
- **Field labels**: noun phrase, keeping the trailing `:` where English has one (`"Non materyèl la:"`).

### Capitalisation and punctuation

- Sentence case for headings, buttons, labels, and sentences. Capitalise proper nouns, place names, language names (`Kreyòl ayisyen`, `Anglè`), and trade names (`Orton`, `Seger`, `SK`, `Glazecalc`, `Ferro 3134`).
- Standard Latin punctuation: `.`, `,`, `:`, `;`, `?`, `!`, quotation marks `“…”` or `"…"`. Ranges use an en dash with the unit once: `"1222–1240 °C"`, `"kòn 06–04"`.

### Numbers, units, dates, and times

- **Digits**: ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal point and thousands**: decimal point `.` (`1.5`, `0.025 mg/m³`), comma thousands (`12,500 g`), four-digit temperatures ungrouped (`1222 °C`), `SG 1.45` verbatim, `5%` with no space before `%`, space before unit symbols (`100 g`, `10 mL`, `200 mesh`).
- **Units**: keep international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `µg/m³`, `µg/dL`, `%`, `ppm`, `kWh`, `lb`, `oz`, `mm`, `cm`, `µm`) untouched. For `inch`/`foot`, use **`pous`** (`inch`) and **`pye`** (`foot`) with the metric value in brackets as in English (`18 pous (46 cm)`, `3 pye (0.9 m)`).
- **Never invent extra figures**: when English writes `"per kg"` or `"two coats"`, write `"pa kilogram"` (not `"pa 1 kg"`) and `"de kouch"` (not `"2 kouch"`) so the numbers check matches English exactly.
- **Dates and times**: Gregorian dates and 24-hour clock (`20:00`, `8:00 rive 20:00`). Note that Node 24's ICU data falls back 100% to English for `ht` dates, lists, and `DisplayNames`.

### Plural forms

CLDR `ht` has **`one`** (`1` only) and **`other`** (`0`, `1.5`, `2+`), matching English. Keep `=0 {...}` where English has it; no extra `=1` is needed.

```
{count, plural, one {# atik ajoute} other {# atik ajoute}}
```

### Placeholders

Haitian Creole relies on prepositions (`nan`, `pou`, `ak`, `sou`, `nan men`) and postposed definite articles (`la`, `a`, `yo`). **Never attach an article or suffix directly to a placeholder** (`{name} a`). Always keep spaces and generic nouns around placeholders:

- `in {region}` → **`nan {region}`** or **`nan rejyon {region}`**
- `for {name}` → **`pou {name}`**

### Cones and the unity formula

- **Cones**: write **`kòn`** with its digits (`"kòn 6"`, `"kòn 06"`, `"kòn Orton 6"`, `"kòn SK"`). Never drop leading zeros or convert between Orton and Seger/SK.
- **Unity molecular formula (UMF)**: **`"fòmil molekilè inite (UMF)"`** or **`"fòmil Seger (UMF)"`** at first use, then **`"UMF"`** / **`"fòmil inite"`**. Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/ht.json`, `ht.json`, and all links)

| English                                   | ht                                      | Status       |
| ----------------------------------------- | --------------------------------------- | ------------ |
| Glazing from first principles             | Prensip debaz emay seramik              | Native check |
| How to make a glaze                       | Kijan pou fè yon emay                   | Native check |
| Safe mixing and ventilation               | Melanje ak sekirite epi vantilasyon     | Native check |
| Don't poison your family                  | **Pa anpwazonnen fanmi ou**             | Native check |
| Firing a basic kiln                       | Kwit yon fou seramik debaz              | Native check |
| Teaching glaze calculation                | Anseye kalkil emay                      | Native check |
| Learn with John Britt's free glaze course | Aprann ak kou emay gratis John Britt la | Native check |

### Safety strength and pitfalls

- **Never soften safety warnings**:
  - `must` → **`dwe`** / **`fòk ou`** / **`obligatwa`**
  - `should` → **`ta dwe`** / **`li rekòmande pou`**
  - `may` / `might` → **`kapab`** / **`ka`**
  - `at most` / `no more than` → **`nan maksimòm`** / **`pa plis pase`** (never `mwens pase`, which means "less than")
  - `at least` → **`omwen`**
- **Clay vs soil**: `tè` alone is soil/earth; potter's clay is **`ajil`** or **`tè glèz`**.
- **Glaze vs paint**: `penti` is paint; glaze is **`emay`** (bridged `{{en: glaze}}` at first use per section).
- **Kiln vs cooking stove**: never use kitchen stove words (`recho`) for a kiln; write **`fou seramik`** at first use, then **`fou`**.
- **Lead (Pb)**: write **`plon (Pb)`** in safety warnings and oxide contexts so it is unambiguous.
- **Silica vs silicon/silicone**: write **`silis`** (oxide SiO₂), never _silisyòm_ (element Si) or _silikòn_ (silicone rubber).
- **Recipe vs formula**: **`resèt`** (`resèt emay`) = recipe; **`fòmil`** = chemical / unity formula.
- **Toxic vs harmful**: keep **`toksik`** (`toxic`) stronger than **`danjere`** / **`ki ka fè mal`** (`harmful`).

## 2. Glossary

Rows marked **show English** carry `{{en: ...}}` in guides (at first use per section) and `<en>...</en>` in tagged messages where helpful. Technical rows without an attested Haitian Creole source are marked **Native check** / **No source**.

### 2.1 Glaze and chemistry

| English                                        | ht                                             | Notes                                |
| ---------------------------------------------- | ---------------------------------------------- | ------------------------------------ |
| glaze **show English**                         | emay                                           | Standard ceramic loan. Native check. |
| glass former **show English**                  | fòmatè vè                                      | No source / Native check.            |
| flux **show English**                          | fondan                                         | No source / Native check.            |
| stabilizer **show English**                    | estabilizatè                                   | No source / Native check.            |
| oxide                                          | oksid                                          | School chemistry loan. Native check. |
| unity molecular formula (UMF) **show English** | fòmil molekilè inite (UMF) / fòmil Seger (UMF) | UMF kept. No source / Native check.  |
| unity                                          | inite                                          | Scaling sense. No source.            |
| limit formula **show English**                 | fòmil limit                                    | No source / Native check.            |
| silica to alumina ratio **show English**       | rapò silis sou alimin                          | No source / Native check.            |
| flux balance                                   | ekilib fondan                                  | No source / Native check.            |
| oxide analysis                                 | analiz oksid                                   | No source / Native check.            |
| loss on ignition (LOI) **show English**        | pèt nan dife (LOI)                             | LOI kept. No source / Native check.  |
| mole                                           | mòl                                            | School chemistry loan. Native check. |
| melt (noun)                                    | emay fonn / mas fonn                           | No source / Native check.            |
| thermal expansion **show English**             | ekspansyon tèmik                               | No source / Native check.            |
| gloss, satin, matte                            | briyan, saten, mat                             | No source / Native check.            |
| opaque, transparent, translucent, clear        | opak, transparan, translousid, klè             | Native check.                        |
| alkali, alkaline                               | alkali, alkalen                                | Not pH sense. No source.             |

### 2.2 Materials and oxides

| English                                    | ht                         | Notes                                  |
| ------------------------------------------ | -------------------------- | -------------------------------------- |
| raw materials                              | matyè premyè               | Everyday/technical loan. Native check. |
| silica (SiO₂) **show English**             | silis (SiO₂)               | Never silisyòm/silikòn. Native check.  |
| alumina (Al₂O₃)                            | alimin (Al₂O₃)             | Native check.                          |
| boron (B₂O₃)                               | bò (B₂O₃)                  | Native check.                          |
| potash (K₂O), soda (Na₂O) **show English** | potas (K₂O), soud (Na₂O)   | Native check.                          |
| lithium, calcium, magnesium                | lityòm, kalsyòm, manyezyòm | Keep Li₂O/CaO/MgO. Native check.       |
| barium, strontium, zinc                    | baryòm, estwonsyòm, zenk   | Native check.                          |
| lead (Pb)                                  | plon (Pb)                  | Keep `(Pb)` in warnings.               |
| iron, titanium                             | fè (oksid fè), titan       | Keep Fe₂O₃, TiO₂. Native check.        |
| feldspar **show English**                  | feldspat                   | No source / Native check.              |
| nepheline syenite **show English**         | siyenit nefelin            | No source / Native check.              |
| kaolin **show English**                    | kaolen                     | No source / Native check.              |
| ball clay **show English**                 | ajil plastik               | No source / Native check.              |
| whiting **show English**                   | kalsyòm kabonat            | No source / Native check.              |
| flint **show English**                     | sileks                     | No source / Native check.              |
| frit **show English**                      | frit                       | No source / Native check.              |
| colorant **show English**                  | koloran                    | Everyday loan. Native check.           |
| stain **show English**                     | pigman seramik             | No source / Native check.              |
| opacifier                                  | opasifyan                  | No source / Native check.              |
| suspender                                  | ajan sispansyon            | No source / Native check.              |
| wood ash                                   | sann bwa                   | Attested (`sann`, `bwa`).              |
| rice-straw ash                             | sann pay diri              | Everyday words. Native check.          |
| caustic                                    | kowozif                    | Keep `(caustic)` where helpful.        |

### 2.3 Clay, ware, kilns, and firing

| English                                                | ht                        | Notes                                    |
| ------------------------------------------------------ | ------------------------- | ---------------------------------------- |
| clay                                                   | ajil / tè glèz            | Attested traditional craft terms.        |
| clay body **show English**                             | kò ajil                   | Native check.                            |
| pot, ware                                              | chodyè tè; pyès seramik   | Attested (`chodyè tè`).                  |
| potter                                                 | potye / atizan potri      | Gender-neutral. Attested.                |
| earthenware, stoneware **show English**                | tè kuit ba tanperati, grè | No source / Native check.                |
| porcelain                                              | pòslèn                    | Everyday loan. Native check.             |
| greenware **show English**                             | pyès kri                  | No source / Native check.                |
| bisque **show English**                                | biskwit                   | No source / Native check.                |
| glaze firing **show English**                          | kwison emay               | Native check.                            |
| once-firing **show English**                           | kwison an yon sèl fwa     | Native check.                            |
| kiln                                                   | fou seramik / fou         | Distinguish from kitchen oven.           |
| firing, to fire                                        | kwison; kwit              | Attested (`kwit`).                       |
| cone **show English**                                  | kòn                       | Keep `kòn 6`, `kòn 06`. Native check.    |
| witness cone **show English**                          | kòn temwen                | No source / Native check.                |
| cone pack **show English**                             | gwoup kòn                 | No source / Native check.                |
| heatwork **show English**                              | travay chalè              | No source / Native check.                |
| ramp **show English**, hold **show English**           | vitès chofaj, tan poz     | No source / Native check.                |
| kiln sitter **show English**                           | kontwòl mekanik fou       | Trademark `Kiln-Sitter` kept. No source. |
| candling **show English**                              | prechofaj dousman         | No source / Native check.                |
| quartz inversion **show English**                      | envèsyon kwatz            | No source / Native check.                |
| oxidation **show English**, reduction **show English** | oksidasyon, rediksyon     | Native check.                            |
| drop-and-hold **show English**                         | bese epi kenbe tanperati  | No source / Native check.                |

### 2.4 Defects and making glaze

| English                                   | ht                     | Notes                     |
| ----------------------------------------- | ---------------------- | ------------------------- |
| glaze fit **show English**                | adaptasyon emay        | No source / Native check. |
| crazing **show English**                  | fann fen               | No source / Native check. |
| shivering **show English**                | ekale sou bò           | No source / Native check. |
| crawling **show English**                 | retresi an boul        | No source / Native check. |
| pinholing **show English**                | ti twou zegwi          | No source / Native check. |
| devitrification **show English**          | devitrifikasyon        | No source / Native check. |
| dunting **show English**                  | fann akòz chòk tèmik   | No source / Native check. |
| leaching **show English**                 | degaje metal           | No source / Native check. |
| batch                                     | lo / melanj            | Native check.             |
| scale (weighing)                          | balans                 | Attested everyday word.   |
| sieve                                     | tami; tamize           | Attested everyday word.   |
| slurry **show English**                   | melanj likid           | No source / Native check. |
| specific gravity (SG) **show English**    | dansite espesifik (SG) | SG kept. Native check.    |
| thixotropy **show English**               | tiksotropi             | No source / Native check. |
| flocculant, deflocculant **show English** | flokilan, deflokilan   | No source / Native check. |
| wax resist **show English**               | sir pwoteksyon         | No source / Native check. |
| test tile **show English**                | echantiyon tès         | No source / Native check. |
| line blend **show English**               | melanj an liy          | No source / Native check. |

### 2.5 Health, safety, and app terms

| English                                          | ht                                     | Notes                     |
| ------------------------------------------------ | -------------------------------------- | ------------------------- |
| dust                                             | pousyè                                 | Attested everyday word.   |
| respirable crystalline silica **show English**   | silis kristalin ki ka antre nan poumon | No source / Native check. |
| silicosis                                        | silikòz                                | Native check.             |
| respirator                                       | respiratè (mask pousyè sètifye)        | Native check.             |
| local exhaust ventilation (LEV) **show English** | vantilasyon ekstraksyon lokal (LEV)    | No source / Native check. |
| poison, toxic                                    | pwazon; toksik                         | Attested everyday words.  |
| food safe **show English**                       | san danje pou manje                    | Native check.             |
| liner glaze **show English**                     | emay enteryè                           | Native check.             |
| safety data sheet (SDS)                          | Fich Done Sekirite (SDS)               | Native check.             |
| recipe                                           | resèt                                  | Attested everyday word.   |
| library (of materials)                           | bibliyotèk materyèl                    | Native check.             |
| materials on hand (shelf)                        | materyèl ou genyen sou lamen           | Native check.             |
| firing logs                                      | rejis kwison                           | Native check.             |
| notes                                            | nòt                                    | Attested everyday word.   |
| advice                                           | konsèy                                 | Attested everyday word.   |
| guides                                           | gid                                    | Attested everyday word.   |
| Settings                                         | Paramèt                                | Native check.             |
| account, password, passkey                       | kont, modpas, kle aksè                 | Native check.             |
| Trash                                            | Kòbèy                                  | Native check.             |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, etc.), cone numbers (`022` to `42`), mesh numbers (`80 mesh`, `200 mesh`, `-325 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `mg/m³`, `%`, `ppm`, `kWh`, `lb`, `oz`), codes (`GHS`, `H350`, `H360FD`, `CAS`, `CLP`, `JIS R 8101`, `ISO 6486`), respirator classes (`N95`, `P100`, `FFP2`, `FFP3`, `HEPA`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`, `Gerstley Borate`, `Kiln-Sitter`, `Glazecalc`), placeholders (`{name}`), tags (`<b>`, `<settings>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `{#id}`, `:::orton`, `::poison-lines`, etc.).

## Clay labels (2026-12)

| English                                    | Kreyòl ayisyen                      | Note                                                                                                       |
| ------------------------------------------ | ----------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| terra cotta, white earthenware             | terakota; tè kuit blan ba tanperati | Body classes, as the clay guide's table. Native check.                                                     |
| flameware                                  | veso flanm                          | Body class, as records/ht.json. Native check.                                                              |
| sculpture                                  | eskilti                             | As records/ht.json.                                                                                        |
| paper clay                                 | ajil papye                          | No source / Native check.                                                                                  |
| throwing, handbuilding                     | tounen sou tou; fòme ak men         | Forming methods; throwing as the clay guide and the clay file's _tounen_. Native check.                    |
| slip, casting slip                         | ajil likid; ajil likid pou koule    | As the clay file; chemistry, records and guides follow (2026-12). Native check.                            |
| slip casting, pressing                     | koule nan moul; peze nan moul       | Forming methods; _moul_ = mould, as records and glazing-basics (2026-12); _mwazi_ is mildew. Native check. |
| jiggering, jollying                        | kalibraj                            | French _calibrage_ (both). No source / Native check.                                                       |
| extruding                                  | ekstrisyon                          | As records; the clay guide writes _ekstride_. Native check.                                                |
| engobe                                     | angòb                               | As the clay file and guides.                                                                               |
| terra sigillata                            | terra sigillata                     | The Latin name.                                                                                            |
| fire clay, refractory                      | ajil refraktè; refraktè             | As records.                                                                                                |
| stoneware clay, earthenware clay, red clay | ajil grè; ajil tè kuit; ajil wouj   | As records and `recipe` (_ajil wouj_).                                                                     |
| plasticizer                                | plastifyan                          | As chemistry and records.                                                                                  |
| grog, molochite                            | chamòt; molochite                   | Chamòt as the clay file's `fields.grog`; molochite a trade name.                                           |
| kyanite, pyrophyllite                      | kyanit; piwofilit                   | As records.                                                                                                |
| water of plasticity                        | dlo plastisite                      | As the clay file's `materialSheet`.                                                                        |
| particle size, finer than                  | gwosè patikil; pi fen pase          | As records and the root file's `meta.materialsCompare`. Native check.                                      |
| dry strength                               | fòs sèk                             | As records.                                                                                                |
| density of the solids                      | dansite matyè solid yo              | Data-sheet heading (g/cm³). Native check.                                                                  |
| boiling water, ice water                   | dlo bouyi; dlo glas                 | Fit tests, as the clay guide. IWCT, BWIW, GBBT kept.                                                       |
| pressure cooker, autoclave                 | chodyè presyon; otoklav             | Otoklav as the clay guide. Native check.                                                                   |
| glaze-body bend test                       | tès koube emay-kò ajil              | _Koube_ as the clay file's "Bow". No source / Native check.                                                |
| fit result: passed, crazed, shivered       | reyisi; fann fen; ekale             | Agree with _Rezilta adaptasyon_; as the clay guide and `recipeFit.benchmark`.                              |
