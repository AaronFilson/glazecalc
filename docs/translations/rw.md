# Kinyarwanda (rw): style sheet and glossary

For translating Glazecalc into Kinyarwanda (`rw`), for potters in Rwanda. Read [README.md](README.md) first;
[terms.md](terms.md) gives the meaning of every English term below. Every Kinyarwanda message and guide follows this
page: one Kinyarwanda word for one thing. **This page rests on thin sources.** Kinyarwanda pottery and glaze
vocabulary is almost unwritten: most rows keep the English and are marked "No source", and the rows marked "NC" are
best guesses for a native potter (Native check). Nothing here is a Rwandan regulation.

Notice: the translation is machine-made from the English, and a Kinyarwanda potter should check it before relying on it.

Main sources, cited below by short name (all read 28 November 2026 unless stated):

- **Africa Museum**: the Comparative Bantu Pottery Vocabulary, [Kinyarwanda entries](https://www.africamuseum.be/nl/research/discover/human_sciences/culture_society/cb-pottery/comparative/556/vocabulary)
  (read through a search summary, page text not fetched): ibumba = pottery clay (Rurangwa 1979; Pauwels 1955); kubumba = to shape clay.
- **Kaikki**: [ibumba, Rwanda-Rundi](https://kaikki.org/dictionary/Rwanda-Rundi/meaning/i/ib/ibumba.html) (Wiktionary-derived; less firm than Africa Museum).
- **NYU**: [High School Chemistry Glossary, Kinyarwanda](https://docs.steinhardt.nyu.edu/pdfs/metrocenter/atn293/chemistry/hs_chemistry_kinyarwanda.pdf):
  chemistry = ubutabire (a general school glossary; not confirmed as Urwego or REB).
- **Maine DOE**: [Bilingual Science Glossary, Kinyarwanda](https://www.maine.gov/doe/sites/maine.gov.doe/files/inline-files/Assessment%20-%20High%20School%20Science%20Bilingual%20Word%20Glossary%20Kinyarwanda%20-%202.25.2025.pdf)
  (US state resource, read through a search summary): ibirahure = glass.
- **RCHA**: Rwanda Cultural Heritage Academy pottery story on [Google Arts and Culture](https://artsandculture.google.com/story/xwXRtO5r59aXzw)
  (read through a search summary): traditional potters' clay and shaping; no glaze terms.
- **Indego**: [Behind the Craft: Gatagara Ceramics](https://indegoafrica.org/blogs/blog/behind-the-craft-ceramics)
  (search summary): Gatagara's glaze materials (feldspar, talc, iron oxide, ash) and firing at about 950–1000 °C then 1300 °C;
  no Kinyarwanda terms.
- **Multitran**: [Microsoft-credited Kinyarwanda interface entries](https://www.multitran.com/m/a=3&l1=1&l2=107&s=Interface)
  (search summary): a third-party dictionary, used only for software sense.
- **Region data**: `lib/regions/safety.js` (RW emergency: 112; ambulance 912; poison: none), `workplace.js` (RW: {},
  no silica limit), `food.js` (RW: no food-contact rule confirmed), `suppliers.js` (RW: no shop).

Not reached: the Microsoft Kinyarwanda style guide (2017; its host did not resolve, so register rests on the search
summary alone); Urwego rw’Ururimi term lists; Rwanda Education Board science textbooks on glass or chemistry; Kinyarwanda
Wikipedia ceramics pages (none found); Rwanda Standards Board catalogue; the Ministry of Labour's full OSH text (only
the 2022 mining regulations, not read in full); any Kigali glaze or kiln supplier (none found: Umutako, Azizi Life Studio
and Pottery Café Kigali sell or teach but are not confirmed as suppliers). Where a row rests on one search summary,
the note says so.

## 1. Style sheet

### Register

Kinyarwanda has no formal pronoun for software in common use that could be confirmed. The plural `mwe` (you, polite)
is the formal form, and the singular `wowe` is familiar. This page takes the impersonal side: commands in the
imperative, statements about the reader without a pronoun, and errors in the passive or as noun phrases. **NC**
(the Microsoft guide could not be read to confirm this).

- **Buttons and menu commands**: the imperative singular, verb first: "Bika" (Save), "Capa" (Print), "Gereranya"
  (Compare). Not the noun form.
- **Instructions in guides**: the imperative singular, short sentences as the English. Example: "Siga ibirahure
  inshuro ebyiri." Do not use `wowe` or `mwe`. **NC**.
- **Statements about the reader** ("if you fire to cone 6"): no pronoun; name the thing or use the impersonal ("Iyo
  itanura ryatwitswe keni 6, …"). **NC**.
- **Errors and warnings**: a noun phrase or the impersonal: "Ntibyashobotse kubika." **NC**.

### Buttons, menus, headings, labels and tabs

- Buttons: the imperative, no full stop.
- Headings, tabs and page titles: a noun or noun phrase.
- Field labels: a noun, with the colon where the English has one.
- The guides' titles use the word "ubuyobozi" (guide) in every link, page title and list. A kiln maker's booklet is
  "igitabo cy’amabwiriza" (manual). Two different words, so no reader confuses them. **NC**.

### Capitalisation

Sentence case: the first word and proper names capitalised, the rest lower case, in headings and buttons too. No
English Title Case. Trade names and placeholders keep their form. **NC**.

### Punctuation

- Quotation marks: “…” for real quotations and for a note's quoted text; never a button name in quotes.
- Apostrophe: the typographic ’ (U+2019), as in "ibirahure ry’itanura". Write `''` only where the README asks (just
  before `{`, `}` or `#`, and in the `safety`, `regions` and `records` files).
- Ranges: the en dash with no spaces, the unit once at the end.
- Dashes in a sentence: spaced en dash. Never the em dash.

### Numbers and units

- Figures keep their value and are written the Kinyarwanda way (CLDR): the decimal mark is a comma, so 1.5 is 1,5 and 0.176 is 0,176; a thousand is 1800 with no separator (1.800 with a dot is also CLDR's form); 15% stays 15%, 1222 °C stays 1222 °C. The numbers check reads these as the English's figures.
  (four-digit temperatures ungrouped). The numbers check keeps every figure, and the app's own formatter prints
  decimals and grouping in the reader's style. **NC** (Kinyarwanda's CLDR decimal mark is a comma; the check takes the
  figure as the English writes it).
- A space before °C, °F and every unit: "1222 °C". No space before %: "15%".
- A number in the English is a number in the translation. Never a word.
- Dates: the month named as the English writes it. Kinyarwanda month names: Mutarama, Gashyantare, Werurwe, Mata,
  Gicurasi, Kamena, Nyakanga, Kanama, Nzeri, Ukwakira, Ugushyingo, Ukuboza. **NC**.
- 24-hour clock: "20:00" for "8pm". "8 to 5" stays as the English gives it. **NC**.
- Inches and feet: "inishi" (inch) and "futi" (foot), with the metric figure in brackets as the English gives it.
  **NC**.

### Plural forms

CLDR gives Kinyarwanda two categories (checked with Node: `new Intl.PluralRules('rw').resolvedOptions().pluralCategories`
prints `[ 'one', 'other' ]`; `one` is 1 only, `other` is 0 and 2 and up).

| Category | Numbers               | Example                          |
| -------- | --------------------- | -------------------------------- |
| `one`    | 1                     | 1 ikintu cy’ibumba (1 clay item) |
| `other`  | 0, 2–20, 1,5, 1800, … | 2 ibintu, 0 ibintu               |

Write both forms in full. The noun takes its class prefix in each; the prefix changes between singular and plural by
class (ikintu / ibintu, ibumba / amabumba). The `=0` form is not needed. **NC**: every plural example.

### Cones

- The app's cones are **Orton cones**: "Orton" kept as printed; "cone" kept in English with the number, "cone 6",
  "cone 06". The leading zero is never changed; cone 06 is cooler than cone 6.
- "one number hotter" → "umubare umwe ushyushye kurushaho"; "one number cooler" → "umubare umwe utashyushye". **NC**
  (no source read: Native check).
- SK cones are "SK" as printed (SK 6a, SK 8). Seger only where the English says Seger; Bullers rings and Holdcroft bars
  are not converted. **NC**.

### The unity formula

"unity molecular formula (UMF)" at first use, then "UMF" with the Kinyarwanda gloss "unity formula" (English kept
in brackets for the app's short forms "unity formula", "Unity formula", "Unity:"). **NC**.

### Gender-neutral wording

Kinyarwanda has no grammatical gender. Noun classes are the grammar to watch, not gender. Use `umuntu` (person)
and plural forms for groups. Nothing to avoid as gendered.

### The reader in the guides

The imperative singular for steps, the impersonal or zero person for explanations where the English says "you". No
`wowe`, no `mwe`. Quotations from sources are translated and keep their figures as the English writes them.

### Placeholders, prefixes and trade names

- Placeholders (`{name}`, `{count}`, `{region}`) and trade names cannot take a case or class prefix. Build the
  sentence around them with a generic noun in the needed class beside them: "ikintu {name}", "resiperi {name}",
  "ibumba Ferro 3134". **NC**.
- `{region}` is the name of an area in the browser's own names (Rwanda, or a region's name). Never call it a
  country: use "agace {region}", not "igihugu {region}". **NC**.

### The app's feature names

Written exactly as on the button or tab, first letter capital, without quotation marks. The app's words for Compare,
Settings and the rest are in section 2.9. **NC** on all.

### EU law

Rwanda's law does not take EU directives. Keep the number as the English gives it and describe it plainly:
"Directive 84/500/EEC (an EU directive on ceramic ware)". No Kinyarwanda text was found. **NC**.

### Rwanda's rules in the app

- Occupational silica and dust limits: Rwanda has none in the app's region data (`workplace.js`, RW: {}), so the English
  says so. Do not invent a figure.
- Emergency numbers: 112 (emergency) and 912 (ambulance), as `safety.js` prints them. No poison centre is listed for
  Rwanda, so the English says so.
- Food-contact rules: none confirmed for Rwanda (`food.js`); the English says so.

### Pitfalls

- **Itanura** is a furnace or oven; a kitchen oven is also itanura. Write "itanura ry’amashanyarazi" (electric kiln)
  where the context does not settle it. **NC**.
- **Ibumba** is clay (Africa Museum). Use it for the clay body as well. **NC**.
- **Ibirahure** is glass (Maine glossary). It is not the glaze itself: the glaze is "ikoti y’ibirahure". Never "ibirahure"
  alone for glaze. **NC**.
- **Chemistry** is ubutabire (NYU). Do not use it for the glaze.
- **Umukungugu** is dust. Silica, crystalline silica and cristobalite are kept as English in this page.
- **Lead** is "isasu"; keep "PbO" with it. The metal, never the verb or a cable. **NC**.
- **Should** and **must** in safety text: "bikwiye" (should) and "bigomba" (must). "must be tested" → "bigomba gupimwa"
  (the test must be done), not "bigomba kuba byarapimwe" (must have been passed). **NC**.
- **Some** (some fine quartz) is "zimwe" (some), not "gato" (a little). **NC**.
- **Cone**: a kiln cone is kept as "cone" in English; a traffic or ice-cream cone is a different word. **NC**.

## 2. Glossary

"show English" marks the terms whose English a reader can ask to see after them (`<en>…</en>`, `{{en: …}}`). Rows
follow [terms.md](terms.md) in the same sections and order. The Kinyarwanda column is the English kept wherever the
note says "No source; English kept". Most rows are that.

### 2.1 Glaze and its chemistry

| English                                      | Kinyarwanda                                  | Notes                                                                                     |
| -------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------- |
| glaze                                        | ikoti y’ibirahure (glaze)                    | No source; best term, a glass coat (ibirahure = glass, Maine glossary). NC. Show English. |
| glass former                                 | glass former                                 | No source; English kept. Show English.                                                    |
| flux                                         | flux                                         | No source; English kept. Show English.                                                    |
| stabilizer                                   | stabilizer                                   | No source; English kept. Show English.                                                    |
| oxide                                        | okisidi (oxide)                              | No source; best term. NC.                                                                 |
| R₂O and RO                                   | R₂O and RO                                   | No source; English kept.                                                                  |
| alkali, alkaline                             | alkali, alkaline                             | No source; English kept.                                                                  |
| unity molecular formula (UMF)                | unity molecular formula (UMF)                | No source; English kept. Show English.                                                    |
| unity                                        | unity                                        | No source; English kept.                                                                  |
| limit formula (target formula)               | limit formula (target formula)               | No source; English kept. Show English.                                                    |
| silica to alumina ratio                      | silica to alumina ratio                      | No source; English kept. Show English.                                                    |
| flux balance                                 | flux balance                                 | No source; English kept.                                                                  |
| oxide analysis (analysis, chemical analysis) | oxide analysis (analysis, chemical analysis) | No source; English kept.                                                                  |
| formula (raw formula, fired)                 | formula (raw formula, fired)                 | No source; English kept.                                                                  |
| loss on ignition (LOI)                       | loss on ignition (LOI)                       | No source; English kept. Show English.                                                    |
| mole                                         | mole                                         | No source; English kept.                                                                  |
| molecular weight                             | molecular weight                             | No source; English kept.                                                                  |
| equivalent weight, fired weight              | equivalent weight, fired weight              | No source; English kept.                                                                  |
| equivalents                                  | ibisimbura                                   | No source; translator’s choice. NC.                                                       |
| melt (noun)                                  | melt (noun)                                  | No source; English kept.                                                                  |
| thermal expansion (expansion)                | thermal expansion (expansion)                | No source; English kept. Show English.                                                    |
| stiff, fluid, runny (viscosity)              | stiff, fluid, runny (viscosity)              | No source; English kept.                                                                  |
| raw, fired                                   | raw, fired                                   | No source; English kept.                                                                  |
| gloss, satin, matte                          | gloss, satin, matte                          | No source; English kept.                                                                  |
| opaque, transparent, translucent, clear      | opaque, transparent, translucent, clear      | No source; English kept.                                                                  |
| stable, durable                              | stable, durable                              | No source; English kept.                                                                  |
| crystals, crystalline                        | crystals, crystalline                        | No source; English kept.                                                                  |
| boron blue                                   | boron blue                                   | No source; English kept.                                                                  |
| celadon                                      | celadon                                      | No source; English kept.                                                                  |
| tenmoku (temmoku)                            | tenmoku (temmoku)                            | No source; English kept.                                                                  |

### 2.2 Materials and oxides

| English                                           | Kinyarwanda                                       | Notes                                               |
| ------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------- |
| silica (SiO₂)                                     | silica (SiO₂)                                     | No source; English kept. Show English.              |
| alumina (Al₂O₃)                                   | alumina (Al₂O₃)                                   | No source; English kept.                            |
| boron (B₂O₃)                                      | boron (B₂O₃)                                      | No source; English kept.                            |
| potash (K₂O)                                      | potash (K₂O)                                      | No source; English kept. Show English.              |
| soda (Na₂O)                                       | soda (Na₂O)                                       | No source; English kept. Show English.              |
| lithium (Li₂O)                                    | lithium (Li₂O)                                    | No source; English kept.                            |
| calcium, lime (CaO)                               | calcium, lime (CaO)                               | No source; English kept.                            |
| magnesium, magnesia (MgO)                         | magnesium, magnesia (MgO)                         | No source; English kept.                            |
| barium (BaO), barium carbonate                    | barium (BaO), barium carbonate                    | No source; English kept.                            |
| strontium (SrO)                                   | strontium (SrO)                                   | No source; English kept.                            |
| zinc (ZnO), zinc oxide                            | zinc (ZnO), zinc oxide                            | No source; English kept.                            |
| lead (PbO)                                        | isasu (lead, PbO)                                 | No source; PbO kept. Never the verb or a cable. NC. |
| iron (red iron oxide, black iron oxide)           | iron (red iron oxide, black iron oxide)           | No source; English kept.                            |
| titanium, titania (TiO₂)                          | titanium, titania (TiO₂)                          | No source; English kept.                            |
| raw materials (materials)                         | ibikoresho fatizo (raw materials)                 | No source; best term. NC.                           |
| glaze materials                                   | ibikoresho fatizo by’ikoti                        | No source; translator’s choice. NC.                 |
| feldspar (spar)                                   | feldspar (spar)                                   | No source; English kept. Show English.              |
| potash feldspar, soda feldspar                    | potash feldspar, soda feldspar                    | No source; English kept.                            |
| nepheline syenite                                 | nepheline syenite                                 | No source; English kept. Show English.              |
| Cornish stone (Cornwall stone, china stone)       | Cornish stone (Cornwall stone, china stone)       | No source; English kept.                            |
| kaolin (UK: china clay)                           | kaolin (UK: china clay)                           | No source; English kept. Show English.              |
| calcined                                          | calcined                                          | No source; English kept.                            |
| ball clay                                         | ball clay                                         | No source; English kept. Show English.              |
| bentonite                                         | bentonite                                         | No source; English kept.                            |
| slip clay                                         | slip clay                                         | No source; English kept.                            |
| whiting                                           | whiting                                           | No source; English kept. Show English.              |
| dolomite, talc                                    | dolomite, talc                                    | No source; English kept.                            |
| wollastonite                                      | wollastonite                                      | No source; English kept.                            |
| flint                                             | flint                                             | No source; English kept. Show English.              |
| quartz (free quartz, free silica)                 | quartz (free quartz, free silica)                 | No source; English kept.                            |
| frit                                              | frit                                              | No source; English kept. Show English.              |
| raw borates (borax, colemanite, ulexite)          | raw borates (borax, colemanite, ulexite)          | No source; English kept.                            |
| soda ash, bone ash, wood ash                      | soda ash, bone ash, wood ash                      | No source; English kept.                            |
| colorant                                          | colorant                                          | No source; English kept. Show English.              |
| stain                                             | stain                                             | No source; English kept. Show English.              |
| cobalt, copper, chrome, manganese, nickel         | cobalt, copper, chrome, manganese, nickel         | No source; English kept.                            |
| rutile                                            | rutile                                            | No source; English kept.                            |
| opacifier                                         | opacifier                                         | No source; English kept.                            |
| zircon                                            | zircon                                            | No source; English kept.                            |
| suspender                                         | suspender                                         | No source; English kept.                            |
| refractory                                        | refractory                                        | No source; English kept.                            |
| softening point, half-sphere point (fusion, flow) | softening point, half-sphere point (fusion, flow) | No source; English kept.                            |
| substitute (stand-in, replacement)                | substitute (stand-in, replacement)                | No source; English kept.                            |

### 2.3 Clay, ware and firing stages

| English                         | Kinyarwanda                     | Notes                                                                                 |
| ------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------- |
| clay body (body)                | ibumba (clay body)              | Africa Museum, Kaikki: ibumba = pottery clay. "Body" not confirmed. NC. Show English. |
| ware (pot, piece)               | ware (pot, piece)               | No source; English kept.                                                              |
| functional ware                 | functional ware                 | No source; English kept.                                                              |
| hollowware, flatware            | hollowware, flatware            | No source; English kept.                                                              |
| earthenware                     | earthenware                     | No source; English kept. Show English.                                                |
| stoneware                       | stoneware                       | No source; English kept. Show English.                                                |
| porcelain                       | porcelain                       | No source; English kept.                                                              |
| vitreous, vitrification         | vitreous, vitrification         | No source; English kept.                                                              |
| porous, porosity                | porous, porosity                | No source; English kept.                                                              |
| mature, maturity                | mature, maturity                | No source; English kept.                                                              |
| plastic, plasticity             | plastic, plasticity             | No source; English kept.                                                              |
| greenware                       | greenware                       | No source; English kept. Show English.                                                |
| leather-hard                    | leather-hard                    | No source; English kept.                                                              |
| bone dry                        | bone dry                        | No source; English kept.                                                              |
| bisque (UK: biscuit)            | bisque (UK: biscuit)            | No source; English kept. Show English.                                                |
| glaze firing (UK: glost firing) | glaze firing (UK: glost firing) | No source; English kept. Show English.                                                |
| once-firing (single firing)     | once-firing (single firing)     | No source; English kept. Show English.                                                |
| slip                            | slip                            | No source; English kept.                                                              |
| engobe                          | engobe                          | No source; English kept.                                                              |
| underglaze                      | underglaze                      | No source; English kept.                                                              |
| foot                            | foot                            | No source; English kept.                                                              |
| low fire, mid fire, high fire   | low fire, mid fire, high fire   | No source; English kept.                                                              |
| raku                            | raku                            | No source; English kept.                                                              |

### 2.4 Kilns and equipment

| English                              | Kinyarwanda                                                                                           | Notes                                                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln | itanura ry’amashanyarazi (electric kiln), itanura rya gaze (gas kiln), itanura y’intoki (manual kiln) | No source; itanura is a furnace or oven, kiln sense not confirmed. Kitchen oven is a different word. NC. |
| firing, fire (verb), load            | gutwika (firing; to fire); umutwaro (load)                                                            | No source; NC.                                                                                           |
| kiln shelf (shelf)                   | ikibaho cy’itanura (kiln shelf)                                                                       | No source. "Shelf" for materials on hand is a different word (section 2.9). NC.                          |
| element                              | element                                                                                               | No source; English kept.                                                                                 |

### 2.5 Cones and firing

| English                                                                     | Kinyarwanda                                                                 | Notes                                  |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| cone (pyrometric cone)                                                      | cone (pyrometric cone)                                                      | No source; English kept. Show English. |
| cone number, cone chart                                                     | cone number, cone chart                                                     | No source; English kept.               |
| self-supporting, large and small (junior) cones, bars                       | self-supporting, large and small (junior) cones, bars                       | No source; English kept.               |
| witness cone                                                                | witness cone                                                                | No source; English kept. Show English. |
| cone pack                                                                   | cone pack                                                                   | No source; English kept. Show English. |
| guide cone, firing cone, guard cone                                         | guide cone, firing cone, guard cone                                         | No source; English kept.               |
| heatwork                                                                    | heatwork                                                                    | No source; English kept. Show English. |
| heating rate (rate, climb), peak                                            | heating rate (rate, climb), peak                                            | No source; English kept.               |
| ramp                                                                        | ramp                                                                        | No source; English kept. Show English. |
| hold (soak)                                                                 | hold (soak)                                                                 | No source; English kept. Show English. |
| schedule (firing schedule, program, preset, segment)                        | schedule (firing schedule, program, preset, segment)                        | No source; English kept.               |
| controller                                                                  | controller                                                                  | No source; English kept.               |
| cone offset (offset)                                                        | cone offset (offset)                                                        | No source; English kept.               |
| kiln sitter (Kiln-Sitter, sitter)                                           | kiln sitter (Kiln-Sitter, sitter)                                           | No source; English kept. Show English. |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | No source; English kept.               |
| limit timer                                                                 | limit timer                                                                 | No source; English kept.               |
| infinite switch (Off, Low, Medium, High)                                    | infinite switch (Off, Low, Medium, High)                                    | No source; English kept.               |
| pyrometer, thermocouple                                                     | pyrometer, thermocouple                                                     | No source; English kept.               |
| peephole (spy hole)                                                         | peephole (spy hole)                                                         | No source; English kept.               |
| vent, downdraft vent, hood vent                                             | vent, downdraft vent, hood vent                                             | No source; English kept.               |
| candling (preheat)                                                          | candling (preheat)                                                          | No source; English kept. Show English. |
| burnout                                                                     | burnout                                                                     | No source; English kept.               |
| red heat, dull red                                                          | red heat, dull red                                                          | No source; English kept.               |
| quartz inversion                                                            | quartz inversion                                                            | No source; English kept. Show English. |
| oxidation                                                                   | oxidation                                                                   | No source; English kept. Show English. |
| reduction                                                                   | reduction                                                                   | No source; English kept. Show English. |
| atmosphere                                                                  | atmosphere                                                                  | No source; English kept.               |
| drop-and-hold                                                               | drop-and-hold                                                               | No source; English kept. Show English. |
| slow cooling (slow cool)                                                    | slow cooling (slow cool)                                                    | No source; English kept.               |
| underfired, overfired                                                       | underfired, overfired                                                       | No source; English kept.               |
| kiln wash                                                                   | kiln wash                                                                   | No source; English kept.               |
| stilt                                                                       | stilt                                                                       | No source; English kept.               |
| cookie                                                                      | cookie                                                                      | No source; English kept.               |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | No source; English kept.               |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | No source; English kept.               |
| Ox Probe                                                                    | Ox Probe                                                                    | No source; English kept.               |
| Draw Tile                                                                   | Draw Tile                                                                   | No source; English kept.               |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta, Temp Diff, Cones Top, Cones Bottom                                   | No source; English kept.               |
| Salt, Soda, Sawdust                                                         | Salt, Soda, Sawdust                                                         | No source; English kept.               |
| Ring {n}                                                                    | Ring {n}                                                                    | No source; English kept.               |

### 2.6 Defects and glaze fit

| English                     | Kinyarwanda                 | Notes                                  |
| --------------------------- | --------------------------- | -------------------------------------- |
| glaze fit (fit)             | glaze fit (fit)             | No source; English kept. Show English. |
| defect                      | defect                      | No source; English kept.               |
| crazing (craze)             | crazing (craze)             | No source; English kept. Show English. |
| crackle                     | crackle                     | No source; English kept.               |
| shivering                   | shivering                   | No source; English kept. Show English. |
| crawling (crawl)            | crawling (crawl)            | No source; English kept. Show English. |
| pinholing (pinholes)        | pinholing (pinholes)        | No source; English kept. Show English. |
| blistering (blisters)       | blistering (blisters)       | No source; English kept.               |
| running (run, runny)        | running (run, runny)        | No source; English kept.               |
| devitrification             | devitrification             | No source; English kept. Show English. |
| dunting                     | dunting                     | No source; English kept. Show English. |
| leaching (leach, leachable) | leaching (leach, leachable) | No source; English kept. Show English. |
| specks                      | specks                      | No source; English kept.               |
| milky, clouding             | milky, clouding             | No source; English kept.               |
| dry, chalky                 | dry, chalky                 | No source; English kept.               |
| breaks (over edges)         | breaks (over edges)         | No source; English kept.               |
| flashing (flash)            | flashing (flash)            | No source; English kept.               |
| thermal shock               | thermal shock               | No source; English kept.               |

### 2.7 Making and applying glaze

| English                                | Kinyarwanda                            | Notes                                  |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| batch                                  | batch                                  | No source; English kept.               |
| batch recipe                           | batch recipe                           | No source; English kept.               |
| base (base glaze), on top              | base (base glaze), on top              | No source; English kept.               |
| percent, parts (parts by weight)       | percent, parts (parts by weight)       | No source; English kept.               |
| scale (weighing)                       | scale (weighing)                       | No source; English kept.               |
| tare                                   | tare                                   | No source; English kept.               |
| slurry                                 | slurry                                 | No source; English kept. Show English. |
| slake                                  | slake                                  | No source; English kept.               |
| sieve (UK also: lawn)                  | sieve (UK also: lawn)                  | No source; English kept.               |
| mesh                                   | mesh                                   | No source; English kept.               |
| specific gravity (SG)                  | specific gravity (SG)                  | No source; English kept. Show English. |
| pint weight                            | pint weight                            | No source; English kept.               |
| degrees Baumé (°Bé), hydrometer        | degrees Baumé (°Bé), hydrometer        | No source; English kept.               |
| density (glaze density)                | density (glaze density)                | No source; English kept.               |
| thixotropy (thixotropic, gelled)       | thixotropy (thixotropic, gelled)       | No source; English kept. Show English. |
| flocculant (flocculate)                | flocculant (flocculate)                | No source; English kept. Show English. |
| deflocculant                           | deflocculant                           | No source; English kept. Show English. |
| Epsom salts                            | Epsom salts                            | No source; English kept.               |
| CMC gum (gum, binder, brushing medium) | CMC gum (gum, binder, brushing medium) | No source; English kept.               |
| suspension, settle, hard-panning       | suspension, settle, hard-panning       | No source; English kept.               |
| dipping, pouring, brushing, spraying   | dipping, pouring, brushing, spraying   | No source; English kept.               |
| coat (coating)                         | coat (coating)                         | No source; English kept.               |
| wax resist                             | wax resist                             | No source; English kept. Show English. |
| test tile                              | test tile                              | No source; English kept. Show English. |
| line blend                             | line blend                             | No source; English kept. Show English. |
| triaxial blend                         | triaxial blend                         | No source; English kept.               |
| lot number                             | lot number                             | No source; English kept.               |
| technical data sheet (TDS)             | technical data sheet (TDS)             | No source; English kept.               |

### 2.8 Health and safety

| English                                                | Kinyarwanda                                            | Notes                                                                                                 |
| ------------------------------------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| dust                                                   | umukungugu (dust)                                      | No source for the hazard sense; no Kinyarwanda OSH text read. NC.                                     |
| respirable crystalline silica (RCS)                    | respirable crystalline silica (RCS)                    | No source; English kept. Show English.                                                                |
| crystalline silica, amorphous silica, cristobalite     | crystalline silica, amorphous silica, cristobalite     | No source; English kept.                                                                              |
| silicosis, COPD                                        | silicosis, COPD                                        | No source; English kept.                                                                              |
| exposure limit, action level                           | exposure limit, action level                           | No source; English kept.                                                                              |
| respirator                                             | masike yo guhumeka (respirator)                        | No source. Not a hospital ventilator (ibikoresho byo guhumeka abarwayi). NC.                          |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                          | No source; English kept.                                                                              |
| half mask, powered respirator (PAPR)                   | half mask, powered respirator (PAPR)                   | No source; English kept.                                                                              |
| fit test                                               | fit test                                               | No source; English kept.                                                                              |
| HEPA vacuum (dust Class M)                             | HEPA vacuum (dust Class M)                             | No source; English kept.                                                                              |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | wet cleaning (wet mop, wet-wipe), dry sweeping         | No source; English kept.                                                                              |
| local exhaust ventilation (LEV)                        | local exhaust ventilation (LEV)                        | No source; English kept. Show English.                                                                |
| make-up air                                            | make-up air                                            | No source; English kept.                                                                              |
| spray booth (water-backed booth), overspray            | spray booth (water-backed booth), overspray            | No source; English kept.                                                                              |
| fumes (kiln fumes)                                     | imyuka (fumes)                                         | No source. NC.                                                                                        |
| carbon monoxide (CO), CO alarm                         | carbon monoxide (CO), CO alarm                         | No source; English kept.                                                                              |
| metal fume fever, manganism                            | metal fume fever, manganism                            | No source; English kept.                                                                              |
| safety data sheet (SDS; older: MSDS)                   | safety data sheet (SDS; older: MSDS)                   | No source; English kept.                                                                              |
| GHS, pictogram, signal word, hazard statement          | GHS, pictogram, signal word, hazard statement          | No source; English kept.                                                                              |
| Not classified                                         | Not classified                                         | No source; English kept.                                                                              |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | No source; English kept.                                                                              |
| toxic, harmful                                         | toxic, harmful                                         | No source; English kept.                                                                              |
| soluble, insoluble, slightly soluble                   | soluble, insoluble, slightly soluble                   | No source; English kept.                                                                              |
| swallow (ingestion), breathe in (inhalation)           | swallow (ingestion), breathe in (inhalation)           | No source; English kept.                                                                              |
| acute, chronic                                         | acute, chronic                                         | No source; English kept.                                                                              |
| poison centre (poison line, poison control)            | ikigo cy’uburozi (poison centre)                       | No source. region data lists no RW poison service (safety.js poison: []), so the English says so. NC. |
| blood lead test, blood lead reference value            | blood lead test, blood lead reference value            | No source; English kept.                                                                              |
| lead-free (leadless)                                   | udafite isasu (lead-free)                              | No source. NC.                                                                                        |
| food safe (food-safe)                                  | food safe (food-safe)                                  | No source; English kept. Show English.                                                                |
| leach test (laboratory leach test, metal release test) | leach test (laboratory leach test, metal release test) | No source; English kept.                                                                              |
| liner glaze                                            | liner glaze                                            | No source; English kept. Show English.                                                                |
| contact dermatitis, barrier cream                      | contact dermatitis, barrier cream                      | No source; English kept.                                                                              |
| infrared (IR), IR-rated welding glasses, shade 3       | infrared (IR), IR-rated welding glasses, shade 3       | No source; English kept.                                                                              |
| combustible, clearance, dedicated circuit              | combustible, clearance, dedicated circuit              | No source; English kept.                                                                              |

### 2.9 The app’s own words

| English                                                                                | Kinyarwanda                                                                            | Notes                                       |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------- |
| recipe (Recipes)                                                                       | resiperi (recipe)                                                                      | No source; best term. NC.                   |
| studio notebook (notebook)                                                             | studio notebook (notebook)                                                             | No source; English kept.                    |
| material (Materials)                                                                   | material (Materials)                                                                   | No source; English kept.                    |
| My materials                                                                           | My materials                                                                           | No source; English kept.                    |
| Standard (standard materials)                                                          | Standard (standard materials)                                                          | No source; English kept.                    |
| library                                                                                | library                                                                                | No source; English kept.                    |
| additive (Additives)                                                                   | additive (Additives)                                                                   | No source; English kept.                    |
| amount (Amount)                                                                        | amount (Amount)                                                                        | No source; English kept.                    |
| Share                                                                                  | Share                                                                                  | No source; English kept.                    |
| To percent, To parts, Scale to a batch, Scale                                          | To percent, To parts, Scale to a batch, Scale                                          | No source; English kept.                    |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | No source; English kept.                    |
| Unity formula (Unity)                                                                  | Unity formula (Unity)                                                                  | No source; English kept.                    |
| Wildcards                                                                              | Wildcards                                                                              | No source; English kept.                    |
| Compare                                                                                | Gereranya                                                                              | No source. NC.                              |
| Save, Save and add next recipe, Save as a copy, Print                                  | Bika; Bika ukongereho resiperi ikurikira; Bika nk’indi kopi; Capa                      | Buttons in the imperative. No source. NC.   |
| swap (Try modern materials and compare, Undo the swap)                                 | swap (Try modern materials and compare, Undo the swap)                                 | No source; English kept.                    |
| like for like, gram for gram, one for one, pound for pound                             | like for like, gram for gram, one for one, pound for pound                             | No source; English kept.                    |
| Suggest amounts and compare                                                            | Suggest amounts and compare                                                            | No source; English kept.                    |
| Replace lead (Replace lead and compare)                                                | Replace lead (Replace lead and compare)                                                | No source; English kept.                    |
| Match with what I have (Match and compare)                                             | Match with what I have (Match and compare)                                             | No source; English kept.                    |
| materials on hand (the shelf)                                                          | materials on hand (the shelf)                                                          | No source; English kept.                    |
| Materials to try, Must use                                                             | Materials to try, Must use                                                             | No source; English kept.                    |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | No source; English kept.                    |
| Discontinued, Hard to get, Historical                                                  | Discontinued, Hard to get, Historical                                                  | No source; English kept.                    |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Use instead, Similar, Replaces, Also called, Made by, Hazards                          | No source; English kept.                    |
| Kind (All kinds)                                                                       | Kind (All kinds)                                                                       | No source; English kept.                    |
| Sold in, Where you work                                                                | Sold in, Where you work                                                                | No source; English kept.                    |
| Firing logs (firing record)                                                            | Firing logs (firing record)                                                            | No source; English kept.                    |
| field, row                                                                             | field, row                                                                             | No source; English kept.                    |
| trial (Your trial, Try it now, Discard trial)                                          | trial (Your trial, Try it now, Discard trial)                                          | No source; English kept.                    |
| Typing amounts                                                                         | Typing amounts                                                                         | No source; English kept.                    |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Firing (To Orton cones, By temperature, as a kiln controller's program)                | No source; English kept.                    |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | No source; English kept.                    |
| Light or dark, Colors                                                                  | Light or dark, Colors                                                                  | No source; English kept.                    |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | No source; English kept.                    |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Lead (Off, On, Turn lead on, Keep it off)                                              | No source; English kept.                    |
| English terms (Show the English after key terms)                                       | English terms (Show the English after key terms)                                       | No source; English kept.                    |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Translation notice (About this translation, Suggest a correction, Read the English)    | No source; English kept.                    |
| Trash                                                                                  | Trash                                                                                  | No source; English kept.                    |
| Remove (Yes, remove), Delete my account                                                | Kuraho (Yego, kuraho); Siba konti yanjye                                               | Buttons. No source. NC.                     |
| Settings                                                                               | Igenamiterere                                                                          | App word for the settings page and tab. NC. |
| account                                                                                | konti                                                                                  | No source; translator’s choice. NC.         |
| notes                                                                                  | ibyanditswe                                                                            | No source; translator’s choice. NC.         |
| studio                                                                                 | icyumba cy’ububumbyi                                                                   | No source; translator’s choice. NC.         |
| access token                                                                           | tokeni y’uburenganzira                                                                 | No source; translator’s choice. NC.         |
| Sign in                                                                                | Injira                                                                                 | Button. No source. NC.                      |
| Sign out                                                                               | Sohoka                                                                                 | Button. No source. NC.                      |
| Create account                                                                         | Fungura konti                                                                          | Button. No source. NC.                      |
| Cancel                                                                                 | Hagarika                                                                               | Button. No source. NC.                      |
| Delete                                                                                 | Siba                                                                                   | Button. No source. NC.                      |
| title                                                                                  | Umutwe                                                                                 | Headings and page titles. No source. NC.    |
| total                                                                                  | Igiteranyo                                                                             | No source; translator’s choice. NC.         |
| version                                                                                | verisiyo                                                                               | No source; translator’s choice. NC.         |
| add materials                                                                          | Ongeramo materials                                                                     | Button. No source. NC.                      |

## 3. Never translated

- **Formulas and symbols**: SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂,
  ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO;
  "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers**: 022 to 42 with their leading zeros, and the "o’clock" bend positions.
- **Mesh numbers**: 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units**: °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL,
  µg/mL, µm. Inches and feet take the Kinyarwanda word (section 1).
- **Codes and standards**: N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738,
  ASTM D-4236, EN 1388, ISO 6486, AS 4371, the numbers of Directives 84/500 and (EU) 2017/2398, CPG Sec. 545.450,
  29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names**: Glazecalc; "UMF" as an abbreviation; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers,
  Holdcroft.
- **Kiln and equipment makers and products**: Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson
  (Kiln-Sitter, LT-3), Bracker’s; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6");
  Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name**: Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits, Potterycrafts
  P3124 and P3195, Custer feldspar, G-200, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie
  Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox,
  Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers**: as published in English.
- **Placeholders and tags**: `{name}`, `{count}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

| English                                 | Kinyarwanda                                                          | Note                                                                                                             |
| --------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| shrinkage; water absorption             | kwiyegeranya; kunywa amazi                                           | As the clay file and the clay guide. Summary line: "kwiyegeranya 12%", "kunywa amazi 1%".                        |
| fired at cone                           | cyatwitswe kuri cone                                                 | Data-sheet heading, as the clay file's "Cyatwitswe (mm)" and "Kuri cone". NC.                                    |
| water of plasticity                     | amazi yo koroha                                                      | As the clay file's materialSheet.                                                                                |
| particle size                           | ingano y’uduce                                                       | _uduce_ (particles) as the clay guide. NC.                                                                       |
| finer than 1 µm                         | munsi ya 1 µm                                                        | Data-sheet heading. NC.                                                                                          |
| dry strength                            | imbaraga z’ibumba ryumye                                             | Data-sheet heading. No source. NC.                                                                               |
| density of the solids                   | density y’ibintu byumye                                              | As the clay file's "SG y’ibumba ryumye" for the solids. Density is _density_ in every file, not _ubucucike_. NC. |
| terra cotta, red earthenware            | terra cotta; earthenware itukura                                     | Class names in English, as the clay guide's table.                                                               |
| white earthenware                       | earthenware yera                                                     | As the clay guide's table since 2026-12.                                                                         |
| flameware                               | flameware                                                            | English kept, as the records.                                                                                    |
| sculpture                               | sculpture                                                            | English kept, as the records.                                                                                    |
| paper clay                              | paper clay                                                           | English kept.                                                                                                    |
| throwing                                | kubumba ku ruziga                                                    | As the clay guide.                                                                                               |
| handbuilding                            | kubumba n’intoki                                                     | NC.                                                                                                              |
| slip casting                            | gusuka slip                                                          | The clay guide's _byasutswe_ (cast). NC.                                                                         |
| pressing                                | gukanda                                                              | Forming method. NC.                                                                                              |
| jiggering, jollying                     | jiggering, jollying                                                  | English kept.                                                                                                    |
| extruding                               | gusohora mu mashini                                                  | As the records and the clay guide (_byasohowe mu mashini_). NC.                                                  |
| casting slip                            | casting slip                                                         | English kept, as the clay file.                                                                                  |
| terra sigillata                         | terra sigillata                                                      | English kept.                                                                                                    |
| fire clay                               | fire clay                                                            | English kept, two words, in every file.                                                                          |
| stoneware clay; earthenware or red clay | ibumba rya stoneware; ibumba rya earthenware cyangwa ibumba ritukura | Material classes. NC.                                                                                            |
| plasticizer                             | plasticizer                                                          | As the chemistry file and the records.                                                                           |
| grog, molochite                         | grog; molochite                                                      | Grog as the clay file; Molochite a trade name.                                                                   |
| kyanite, pyrophyllite                   | kyanite; pyrophyllite                                                | English kept, as the records.                                                                                    |
| ice water; boiling water                | amazi y’urubura; amazi abira                                         | As the clay guide.                                                                                               |
| pressure cooker; autoclave              | pressure cooker; autoclave                                           | English kept.                                                                                                    |
| bend test                               | igerageza ryo guheta                                                 | _guheta_ as the clay file's "Guheta hejuru (mm)". NC.                                                            |
| fit result: passed, crazed, shivered    | ryatsinze; ryagize crazing; ryagize shivering                        | The glaze (ikoti) is the subject, as recipeFit.                                                                  |
