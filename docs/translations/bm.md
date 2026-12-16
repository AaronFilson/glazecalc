# Bamanankan: sɛbɛnni sariyaw ni daɲɛgafe (style sheet and glossary)

The rules and terms for translating Glazecalc into Bambara (`bm`, **Bamanankan**), standard Malian **DNAFLA / AMALAN** Latin orthography (`ɛ`, `ɔ`, `ɲ`, `ŋ`, `Ɛ`, `Ɔ`, `Ɲ`, `Ŋ`, NFC Unicode, omitting combining tone marks in running UI text), for potters in Mali (`ML`) and neighbouring Bambara-speaking communities. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `bm` message and guide follows this page: one Bambara word or bridged term for one thing. Mali (`ML`) fires by temperature (`°C`), uses the EU standard material library (`'EU'`), and uses `XOF` (`F CFA 1,235`, `0` decimals).

**Notice: `plainNotice: true`.** Bambara is a `plainNotice` language (`lib/regions/languages.js`): machine translation of Bamanankan is weaker than for major European languages, so its notice says so plainly, points to the English, and a brief line stays at the top of every page once closed. Keep the notice text clear and never shorten or hide it.

**What the sources could and could not give** (research 2026-11-30). Mali has a deep traditional pottery heritage (_bɔgɔ_ clay/earth, _daga_ earthenware pot, _tasuma_ fire/hearth, _jɛnili_ firing, _dagadila_ potter), especially hand-built and open-fired earthenware across Bamako, Ségou, Kalabougou, and rural workshops. However, studio glaze chemistry (UMF/Seger calculations), pyrometric cones, and occupational SDS/GHS hazard nomenclature are not standardized online in Bamanankan; formal ceramics instruction and regulatory documentation in Mali use French or English. Technical glaze chemistry, oxide, cone, respirator, and GHS terms are therefore bridged via French/English (`{{en: ...}}` in guides at first use per section, `<en>...</en>` in tagged messages where helpful), using attested Bamanankan craft and everyday words for surrounding prose. Every unverified technical choice is marked **Native check** or **No source** below; native checks wait for readers' corrections and do not block the wave.

Main sources and baselines:

- **Malian DNAFLA / AMALAN Latin orthography**: 27-letter Bambara alphabet (`a b c d e ɛ f g h i j k l m n ɲ ŋ o ɔ p r s t u w y z`), strictly NFC Unicode, no tone diacritics in running UI text.
- **Traditional Bamanankan craft vocabulary**: attested everyday and pottery terms (_bɔgɔ_, _daga_, _tasuma_, _dagadila_, _jɛni_ / _jɛnili_, _buguri_, _yiribuguri_, _ji_, _bɔgɔji_, _tɛmɛsɛn_ / _sɛnsɛn_, _pɛsɛlan_, _baga_).
- **CLDR & Node `v24.22.0` (`bm-ML`, ICU 48)**: numbers `1,234,567.89` (decimal point `.`, comma thousands, `decimalPoint('bm') === true`), percent `5%` (suffix), currency `XOF` (`F CFA 1,235`, `0` decimals), dates `14 ɔku, 2026`, 24-hour times `20:00`; plural category **`other` only** (`0`, `1`, `1.5`, `2+` all resolve to `other`).
- **Region data (`docs/round-18-regions.md`, Mali `ML`)**: emergency numbers `101` (Police Nationale, toll-free `80 00 11 15`, legacy `17`), `122` (Protection Civile, toll-free `80 00 12 01`, legacy `18`/`15`); no national public poison hotline (`poison: []`); Health Ministry _Ministère de la Santé et du Développement Social_ (`https://www.sante.gov.ml/`); workplace agency _Direction Nationale du Travail_ (`DNT`, `https://fonctionpublique.gouv.ml/`); workplace silica OEL and food-contact Pb/Cd tables omitted (`[]`).

## 1. Style sheet

### Script and orthography

- **DNAFLA / AMALAN Latin script (`dir: 'ltr'`)**, strictly Unicode **NFC**.
- Use precomposed Bambara special letters consistently: **`ɛ` / `Ɛ`** (`U+025B`/`U+0190`), **`ɔ` / `Ɔ`** (`U+0254`/`U+0186`), **`ɲ` / `Ɲ`** (`U+0272`/`U+019D`, never `ny` or `ñ`), **`ŋ` / `Ŋ`** (`U+014B`/`U+014A`, never `ng` for `/ŋ/`).
- Nasal vowels are written with trailing `n`: `an`, `en`, `ɛn`, `in`, `on`, `ɔn`, `un`.
- Omit combining tone marks in running UI and guide text.
- **Elision apostrophe**: use the typographic apostrophe **`’` (`U+2019`)** consistently in Bambara contractions (`k’a`, `b’a`, `t’a`, `y’a`, `m’a`, `k’i`, `k’u`, `i n’a fɔ`) and proper names (_Police Nationale d’Haïti_, _John Britt’s_). Never leave an unescaped straight `'` in ICU plain-text files (`safety`, `regions`, `records`, `server`, `chemistry`), where `''` is required if straight `'` ever appears.
- No zero-width spaces (`U+200B`) or joiners (`U+200C`, `U+200D`).

### Register and address

- **Direct, gender-neutral second person (`i` / `i ka`)**: address the individual potter/user as **`i`** ("you") and **`i ka`** ("your"), or **`aw`** / **`aw ka`** when addressing a household or class, both completely gender-neutral in Bamanankan. Use **`an`** ("we") when speaking as the guide authors.
- **Buttons and menu commands**: direct imperative with object `a` or bare verb phrase: `"A mara"` (Save), `"A jɔsi"` (Delete), `"A bɔ"` (Remove), `"A dabila"` (Cancel), `"A kɔsegi"` (Undo), `"I don"` (Sign in), `"I bɔ"` (Sign out), `"A datugu"` (Close), `"A bɔ sɛbɛn kan"` (Print), `"U suma ɲɔgɔn na"` (Compare), `"A kɔpi"` (Copy), `"A fara a kan"` (Add). No full stop. **Native check**.
- **Headings, page titles, tabs**: noun phrases (`"Glaze kɛcogow"`, `"Labɛncogow"`, `"Jɛnili sɛbɛnw"`).
- **Field labels**: noun phrase, keeping the trailing `:` where English has one (`"Minɛn tɔgɔ:"`).

### Capitalisation and punctuation

- Sentence case for headings, buttons, labels, and sentences. Capitalise proper nouns, place names, language names (`Bamanankan`, `Angilɛkan`, `Faransɛkan`), and trade names (`Orton`, `Seger`, `SK`, `Glazecalc`, `Ferro 3134`).
- Standard Latin punctuation: `.`, `,`, `:`, `;`, `?`, `!`, quotation marks `“…”` or `"…"`. Ranges use an en dash with the unit once: `"1222–1240 °C"`, `"cone 06–04"`.

### Numbers, units, dates, and times

- **Digits**: ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal point and thousands**: decimal point `.` (`1.5`, `0.025 mg/m³`), comma thousands (`12,500 g`), four-digit temperatures ungrouped (`1222 °C`), `SG 1.45` verbatim, `5%` with no space before `%`, space before unit symbols (`100 g`, `10 mL`, `200 mesh`).
- **Units**: keep international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `°C`, `°F`, `°Bé`, `mg/m³`, `µg/m³`, `µg/dL`, `%`, `ppm`, `kWh`, `lb`, `oz`, `mm`, `cm`, `µm`) untouched. For `inch`/`foot`, keep `"inch"` and `"foot"` (glossed _pouce_ / _pied_) with the metric value in brackets as in English (`18 inch (46 cm)`, `3 foot (0.9 m)`). **Native check**.
- **Never invent extra figures**: when English writes `"per kg"` or `"two coats"`, write `"kilo kelen kɔnɔ"` / `"kg kelen-kelen bɛɛ la"` (in words, never `"1 kg"`) and `"kɔsi fila"` (in words, never `"2 kɔsi"`) so the numbers check matches English exactly.
- **Dates and times**: Gregorian dates and 24-hour clock (`20:00`, `8:00 fo 20:00`).

### Plural forms

CLDR `bm` has **`other` only** (`cardinal: ['other']`, `ordinal: ['other']`). Write only `other {...}` (plus `=0 {...}` where the English has `=0 {...}`). Never write `one {...}` in `bm` ICU plural expressions.

```
{count, plural, other {Minɛn # farala a kan}}
```

### Placeholders

Bambara uses postpositions (`kɔnɔ`, `la`, `na`, `ye`, `fɛ`, `kan`) after nouns. **Never attach a postposition to a placeholder without a space** (`{region}kɔnɔ` fails readability). Always keep a space and, where helpful, a generic noun:

- `in {region}` → **`{region} kɔnɔ`** or **`{region} jamana kɔnɔ`** (space before `kɔnɔ`)
- `for {name}` → **`{name} ye`** (space before `ye`)

### Cones and the unity formula

- **Cones**: keep **`cone`** with its digits (`"cone 6"`, `"cone 06"`, `"Orton cone 6"`, `"SK cone"`). Never drop leading zeros or convert between Orton and Seger/SK.
- **Unity molecular formula (UMF)**: **`"unity molecular formula (UMF)"`** or **`"Seger fɔrimili (UMF)"`** at first use, then **`"UMF"`** / **`"unity fɔrimili"`**. Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/bm.json`, `bm.json`, and all links)

| English                                   | bm                                          | Status       |
| ----------------------------------------- | ------------------------------------------- | ------------ |
| Glazing from first principles             | Glaze baarakɛcogo juw                       | Native check |
| How to make a glaze                       | Glaze bɛ dilan cogo di                      | Native check |
| Safe mixing and ventilation               | Ɲagami kɛcogo lafiyalen ni fiɲɛdilali       | Native check |
| Don't poison your family                  | **I kana i ka denbaya baga**                | Native check |
| Firing a basic kiln                       | Kiln jɛnili baara fɔlɔ                      | Native check |
| Teaching glaze calculation                | Glaze jatebɔ kalanni                        | Native check |
| Learn with John Britt's free glaze course | Kalan kɛ ni John Britt ka glaze kalan fu ye | Native check |

### Safety strength and pitfalls

- **Never soften safety warnings**:
  - `must` → **`ka kan ka`** / **`wajibiyalen don`** / **`fo ka`**
  - `should` → **`ka fisa ka`** / **`a ka ɲi i ka`**
  - `may` / `might` → **`bɛ se ka`** / **`a bɛ se ka kɛ`**
  - `at most` / `no more than` → **`a caya ka tɛmɛ ... kan tɛ`** / **`a hakɛ danba ye ... ye`** (never "less than")
  - `at least` → **`a dɔgɔyalenba ye ... ye`**
- **Clay vs soil**: `dugukolo` is soil/ground; potter's clay is **`bɔgɔ`**.
- **Glaze vs paint**: `pɛntiri` is paint; glaze is **`glaze`** (bridged `{{en: glaze}}` at first use per section, French _émail_).
- **Kiln vs cooking stove**: never use cooking stove words (`gwa`, `furuno`) for a kiln; write **`kiln (bɔgɔjɛnilan)`** at first use, then **`kiln`**.
- **Lead (Pb)**: write **`lead (Pb)`** (glossed `plomb` on first mention if helpful) in safety warnings and oxide contexts so it is unambiguous.
- **Silica vs silicon/silicone**: write **`silica (SiO₂)`**, never `silicium` (Si) or `silicone`.
- **Recipe vs formula**: **`glaze kɛcogo`** (`kɛcogo`) = recipe; **`fɔrimili`** = chemical / unity formula.
- **Toxic vs harmful**: keep **`bagama (tokisiki)`** (`toxic`) stronger than **`bɛ tɔɔrɔ lase`** / **`farati b’a la`** (`harmful`).

## 2. Glossary

Rows marked **show English** carry `{{en: ...}}` in guides (at first use per section) and `<en>...</en>` in tagged messages where helpful. Technical rows without an attested Bambara source are marked **Native check** / **No source**.

### 2.1 Glaze and chemistry

| English                                        | bm                                                                                                       | Notes                                    |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| glaze **show English**                         | glaze (verre-nɔrɔlen bɔgɔ kan / émail)                                                                   | Loan + gloss at first use. Native check. |
| glass former **show English**                  | glass former (verre dabɔbaga)                                                                            | No source / Native check.                |
| flux **show English**                          | flux (yelenbaga / fondant)                                                                               | No source / Native check.                |
| stabilizer **show English**                    | stabilizer (sababunɛgɛ / stabilisant)                                                                    | No source / Native check.                |
| oxide                                          | oxide                                                                                                    | French _oxyde_ / English. No source.     |
| unity molecular formula (UMF) **show English** | unity molecular formula (UMF) / Seger fɔrimili (UMF)                                                     | UMF kept. No source / Native check.      |
| unity                                          | unity                                                                                                    | Scaling sense. No source.                |
| limit formula **show English**                 | danfɔrimili (limit formula)                                                                              | No source / Native check.                |
| silica to alumina ratio **show English**       | silica ni alumina hakɛ suma (ratio)                                                                      | No source / Native check.                |
| flux balance                                   | flux bɛnkan (balance)                                                                                    | No source / Native check.                |
| oxide analysis                                 | oxide sɛgɛsɛgɛli (analysis)                                                                              | No source / Native check.                |
| loss on ignition (LOI) **show English**        | girinya bɔlen jɛnili la (LOI)                                                                            | LOI kept. No source / Native check.      |
| mole                                           | mole                                                                                                     | Chemistry loan. No source.               |
| melt (noun)                                    | glaze yelenlen (melt)                                                                                    | No source / Native check.                |
| thermal expansion **show English**             | funteni bonya-dɔgɔya (thermal expansion)                                                                 | No source / Native check.                |
| gloss, satin, matte                            | manamanalen (gloss), satin, manamanabali (matte)                                                         | No source / Native check.                |
| opaque, transparent, translucent, clear        | yeelen bali (opaque), yeelen tɛmɛbaga (transparent), yeelen dɔɔnin tɛmɛbaga (translucent), jɛlen (clear) | Native check.                            |
| alkali, alkaline                               | alkali, alkaline                                                                                         | Kept; not pH sense. No source.           |

### 2.2 Materials and oxides

| English                                    | bm                                 | Notes                               |
| ------------------------------------------ | ---------------------------------- | ----------------------------------- |
| raw materials                              | baarakɛminɛn kɛnɛw (raw materials) | Everyday Bambara. Native check.     |
| silica (SiO₂) **show English**             | silica (SiO₂)                      | Never silicon/silicone. No source.  |
| alumina (Al₂O₃)                            | alumina (Al₂O₃)                    | No source.                          |
| boron (B₂O₃)                               | boron (B₂O₃)                       | No source.                          |
| potash (K₂O), soda (Na₂O) **show English** | potash (K₂O), soda (Na₂O)          | No source.                          |
| lithium, calcium, magnesium                | lithium, calcium, magnesium        | Keep Li₂O/CaO/MgO. No source.       |
| barium, strontium, zinc                    | barium, strontium, zinc            | No source.                          |
| lead (Pb)                                  | lead (Pb)                          | Keep `(Pb)` in warnings. No source. |
| iron, titanium                             | iron (nɛgɛ / Fe₂O₃), titanium      | Keep Fe₂O₃, TiO₂. Native check.     |
| feldspar **show English**                  | feldspar                           | No source.                          |
| nepheline syenite **show English**         | nepheline syenite                  | No source.                          |
| kaolin **show English**                    | kaolin (bɔgɔjɛ saniyalen)          | No source / Native check.           |
| ball clay **show English**                 | ball clay                          | No source.                          |
| whiting **show English**                   | whiting (calcium carbonate)        | No source.                          |
| flint **show English**                     | flint                              | No source.                          |
| frit **show English**                      | frit                               | No source.                          |
| colorant **show English**                  | kulɛridila (colorant)              | No source / Native check.           |
| stain **show English**                     | kulɛri labɛnnen (stain)            | No source / Native check.           |
| opacifier                                  | opacifier (yeelen balibaga)        | No source / Native check.           |
| suspender                                  | suspender (mugu tɔkɛbaga ji kɔnɔ)  | No source / Native check.           |
| wood ash                                   | yiribuguri                         | Attested (`yiri` wood + `buguri`).  |
| rice-straw ash                             | malokala buguri                    | Everyday Bambara. Native check.     |
| caustic                                    | wolo jɛnibaga (caustic)            | Keep `(caustic)` in safety text.    |

### 2.3 Clay, ware, kilns, and firing

| English                                                | bm                                        | Notes                                    |
| ------------------------------------------------------ | ----------------------------------------- | ---------------------------------------- |
| clay                                                   | bɔgɔ                                      | Attested traditional craft term.         |
| clay body **show English**                             | bɔgɔ sɛbɛ (clay body)                     | Native check.                            |
| pot, ware                                              | daga; bɔgɔminɛnw                          | Attested (`daga`).                       |
| potter                                                 | dagadila / bɔgɔbaarakɛla                  | Gender-neutral. Native check.            |
| earthenware, stoneware **show English**                | earthenware, stoneware                    | Loans. No source.                        |
| porcelain                                              | porcelain                                 | Loan. No source.                         |
| greenware **show English**                             | greenware (bɔgɔminɛn jɛnibali)            | Native check.                            |
| bisque **show English**                                | bisque (jɛnili fɔlɔ)                      | No source / Native check.                |
| glaze firing **show English**                          | glaze jɛnili                              | Native check.                            |
| once-firing **show English**                           | jɛnili siɲɛ kelen (once-firing)           | Native check.                            |
| kiln                                                   | kiln (bɔgɔjɛnilan)                        | Loan + gloss at first use. Native check. |
| firing, to fire                                        | jɛnili; k’a jɛni tasuma na                | Attested (`jɛni`, `tasuma`).             |
| cone **show English**                                  | cone                                      | Kept; `cone 6`. No source.               |
| witness cone **show English**                          | witness cone                              | No source.                               |
| cone pack **show English**                             | cone pack                                 | No source.                               |
| heatwork **show English**                              | tasuma baara (heatwork)                   | No source / Native check.                |
| ramp **show English**, hold **show English**           | ramp, hold (funteni mara)                 | No source / Native check.                |
| kiln sitter **show English**                           | kiln sitter                               | Trademark/term kept. No source.          |
| candling **show English**                              | candling (funteni dɔɔnin-dɔɔnin)          | No source / Native check.                |
| quartz inversion **show English**                      | quartz yɛlɛma (quartz inversion)          | No source / Native check.                |
| oxidation **show English**, reduction **show English** | oxidation, reduction                      | Kept. No source.                         |
| drop-and-hold **show English**                         | drop-and-hold (ka funteni jigin k’a mara) | No source / Native check.                |

### 2.4 Defects and making glaze

| English                                   | bm                                  | Notes                     |
| ----------------------------------------- | ----------------------------------- | ------------------------- |
| glaze fit **show English**                | glaze ni bɔgɔ bɛnkan (glaze fit)    | No source / Native check. |
| crazing **show English**                  | crazing (fara misɛnniw)             | No source / Native check. |
| shivering **show English**                | shivering (glaze bɔli da la)        | No source / Native check. |
| crawling **show English**                 | crawling (glaze cɛli kelen kan)     | No source / Native check. |
| pinholing **show English**                | pinholing (wo misɛnniw)             | No source / Native check. |
| devitrification **show English**          | devitrification                     | No source.                |
| dunting **show English**                  | dunting                             | No source.                |
| leaching **show English**                 | nɛgɛ bɔli ji la (leaching)          | No source / Native check. |
| batch                                     | batch                               | No source.                |
| scale (weighing)                          | pɛsɛlan                             | Attested everyday word.   |
| sieve                                     | tɛmɛsɛn / sɛnsɛn; k’a sɛnsɛn        | Attested everyday word.   |
| slurry **show English**                   | slurry (glaze mugu ni ji ɲagamilen) | No source / Native check. |
| specific gravity (SG) **show English**    | specific gravity (SG)               | SG kept. No source.       |
| thixotropy **show English**               | thixotropy                          | No source.                |
| flocculant, deflocculant **show English** | flocculant, deflocculant            | No source.                |
| wax resist **show English**               | wax resist                          | No source.                |
| test tile **show English**                | test tile (kɔrɔbɔli bɔgɔkuru)       | No source / Native check. |
| line blend **show English**               | line blend                          | No source.                |

### 2.5 Health, safety, and app terms

| English                                          | bm                                              | Notes                     |
| ------------------------------------------------ | ----------------------------------------------- | ------------------------- |
| dust                                             | buguri                                          | Attested everyday word.   |
| respirable crystalline silica **show English**   | silica kirisitalɛn min bɛ don fɔgɔfɔgɔ la (RCS) | No source / Native check. |
| silicosis                                        | silicosis (fɔgɔfɔgɔ bana)                       | Native check.             |
| respirator                                       | ninakilimasiki sɛbɛ (respirator)                | Native check.             |
| local exhaust ventilation (LEV) **show English** | baarakɛyɔrɔ fiɲɛbɔlan (LEV)                     | No source / Native check. |
| poison, toxic                                    | baga; bagama (tokisiki)                         | Attested everyday word.   |
| food safe **show English**                       | dumuni lafiyalen (food safe)                    | Native check.             |
| liner glaze **show English**                     | liner glaze (daga kɔnɔ glaze)                   | No source / Native check. |
| safety data sheet (SDS)                          | Lafiya Kunnafonisɛbɛn (SDS)                     | Native check.             |
| recipe                                           | kɛcogo (glaze kɛcogo)                           | Native check.             |
| library (of materials)                           | baarakɛminɛnw marayɔrɔ                          | Native check.             |
| materials on hand (shelf)                        | minɛnw minnu bɛ i bolo                          | Native check.             |
| firing logs                                      | jɛnili sɛbɛnw                                   | Native check.             |
| notes                                            | kɔrɔsili sɛbɛnw                                 | Attested everyday word.   |
| advice                                           | laadilikan                                      | Attested everyday word.   |
| guides                                           | ɲɛminɛsɛbɛnw                                    | Attested everyday word.   |
| Settings                                         | Labɛncogow                                      | Native check.             |
| account, password, passkey                       | kɔnti, tɛmɛsiri, tɛmɛkile (passkey)             | Native check.             |
| Trash                                            | Ɲamanmara                                       | Native check.             |

## 3. Never translated

Formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, etc.), cone numbers (`022` to `42`), mesh numbers (`80 mesh`, `200 mesh`, `-325 mesh`), units (`°C`, `°F`, `°Bé`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `mg/m³`, `%`, `ppm`, `kWh`, `lb`, `oz`), codes (`GHS`, `H350`, `H360FD`, `CAS`, `CLP`, `JIS R 8101`, `ISO 6486`), respirator classes (`N95`, `P100`, `FFP2`, `FFP3`, `HEPA`), trade names (`Orton`, `Seger`, `SK`, `Ferro 3134`, `Gerstley Borate`, `Kiln-Sitter`, `Glazecalc`), placeholders (`{name}`), tags (`<b>`, `<settings>`), and guide marks (`{{SG 1.45}}`, `{{2232 °F; 1222 °C}}`, `{#id}`, `:::orton`, `::poison-lines`, etc.).

## Clay labels (2026-12)

| English                                                        | Bamanankan                                                     | Note                                                                                                                       |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| water of plasticity                                            | nɔgɔya ji                                                      | As `materialSheet` and `workspace.waterHeading`. Native check.                                                             |
| particle size, finer than 1 µm                                 | kisɛ bonya; kisɛw minnu ka misɛn ni 1 µm ye                    | _kisɛ_ (particle) as the clay guide. No source / Native check.                                                             |
| dry strength                                                   | jalen barika                                                   | _jalen_ (dry) as the clay file. No source / Native check.                                                                  |
| density of the solids                                          | fɛn jalenw ka densité                                          | _fɛn jalenw_ (solids) + French _densité_ (avoid _tɛliya_ 'speed'). Native check.                                           |
| red earthenware, white earthenware                             | earthenware bilenman, earthenware jɛman                        | White as the clay guide's table; terra cotta stays English. Native check.                                                  |
| red clay                                                       | bɔgɔ bilenman                                                  | Material class. Native check.                                                                                              |
| flameware                                                      | tasuma-minɛn                                                   | As the records. No source / Native check.                                                                                  |
| sculpture                                                      | ja-dilan                                                       | As the records. Native check.                                                                                              |
| paper clay                                                     | papiye bɔgɔ                                                    | No source / Native check.                                                                                                  |
| throwing, handbuilding                                         | tour kan dilanni (tournage), bolo la dilanni                   | _dilanni_ (forming) + French _tour_/_tournage_ (avoid _muruli_ 'reversing'). Native check.                                 |
| slip casting, pressing, extruding                              | bɔgɔji bɔnni, bɔgɔ digili, bɔgɔ bɔli masini fɛ                 | _bɔgɔji_ (slip), _digi_ (press) and "bɔ masini fɛ" (extruded) as the clay guide and the records. No source / Native check. |
| jiggering, jollying                                            | jiggering, jollying                                            | Kept. No source.                                                                                                           |
| fire clay, plasticizer, grog, molochite, kyanite, pyrophyllite | fire clay, plasticizer, grog, molochite, kyanite, pyrophyllite | Kept, as the records and the chemistry. No source.                                                                         |
| refractory                                                     | tasuma-muɲubaga                                                | As the records. Native check.                                                                                              |
| ice water, boiling water                                       | ji-galasi, ji-wulilen                                          | As the clay guide. Native check.                                                                                           |
| pressure cooker                                                | pressure cooker (cocotte-minute)                               | No source / Native check.                                                                                                  |
| bend test                                                      | kuruli kɔrɔbɔli                                                | _kuru_ (bow) as `vitrification.bowMm`. No source / Native check.                                                           |
| passed, crazed, shivered (fit result)                          | a bɛnna, a ye crazing kɛ, a ye shivering kɛ                    | As the clay guide ("bɛnnen") and `recipeFit.warnFoodCrazed`. Native check.                                                 |
