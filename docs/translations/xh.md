# isiXhosa: umhlahlandlela wesitayela nohlu lwamagama (style sheet and glossary)

The rules and terms for translating Glazecalc into Xhosa (`xh`), standard isiXhosa as the Pan South African Language Board
(PanSALB) and South African schools write it, for potters in South Africa. Read [README.md](README.md) first;
[terms.md](terms.md) gives the meaning of every English term. Every xh message and guide follows this page. South
Africa's region (ZA) fires by Orton cones and °C.

**Notice.** Xhosa is a `plainNotice` language (`lib/regions/languages.js`), as Zulu is: machine translation of Xhosa is
weak to middling, and most South African potters online choose English. The owner's decision for Round 15a.

**What the sources could and could not give** (research 2026-11-27). Xhosa pottery has few written sources. Two Xhosa
pot words are sourced (_imbiza_, _ukwenza iimbiza_), and so is the word for clay (_udongo_), though its spelling is
garbled in the database and must be checked. The chemistry terms are **English loans** with a Xhosa noun prefix (_ibhoron_,
_ikhalsiyam_), and the Wiktionary headword list is the only source for them. The PanSALB and National Lexicography Unit
term lists have no ceramics or glaze chemistry list that could be read today. Every row with no source read is
**show English**: the English word stays in the Xhosa text, with its gloss, until a native potter gives the term. This
is the rule for Glazecalc's Xhosa pages (the owner's rule for unsourced terms, as Zulu's Native check).

Main sources, cited below by short name:

- **Africa Museum**: the Comparative Bantu Pottery Vocabulary (Royal Museum for Central Africa, Tervuren), entry for
  Xhosa _udongo_ "clay" (Westphal, Notshweleka & Tindleni 1967, noun class 11; the spelling is garbled in the database,
  "ud"ongw½e", so check it), and the excerpts for _imbiza_ (an earthen cooking pot, a very large barrel-shaped pot with
  cut rims, Mpondo variety) and _ukwenza iimbiza_ (to make pots). Read 2026-11-27 (search excerpts and the entry page).
- **Franco Frescura**: the Franco Frescura Archive's "Glossary: Xhosa terms" (on SAHO's partner site, published 2025-01-01),
  read 2026-11-27: _iziko_ (hearth), _udonga_ (wall), _ukukhanda_ (clay wall plaster, a building term, not a pottery one).
- **SAWIS**: the South African Wine Industry Information and Systems dictionary, entries for _i-amoniya_ (ammonia),
  _iayodini_ (iodine) and _imbiza yokuvubela ibranti_ (pot still). Read 2026-11-27 (search excerpts).
- **Wiktionary**: the English Wiktionary's Xhosa category page (`Category:Xhosa_terms_derived_from_English`), read
  2026-11-27: the element headwords _ibhoron_, _ikhalsiyam_, _imagneziyam_, _ipotaziyam_, _ilithium_ and _isilivere_, with
  _ikhemesti_ (chemist, chemistry) and _isitovu_ (stove). The category gives headwords; the glosses are inferred from the
  forms and are **Native check**.
- **Wikipedia**: isiXhosa (en.wikipedia.org/wiki/Xhosa_language), read 2026-11-27: the noun-class prefixes (u-, um-,
  i-/ili-, ama-, is(i)-, iN-, ubu-, uku-), the two tones and the clicks.
- **Region data**: South Africa's 10177, 10111, 112 and the Poisons Information Helpline 0861 555 777, verified
  2026-10-30 (`lib/regions/safety.js`).
- **CLDR**: Node's `Intl` for xh (Node 22 here, the same data as Node 24 for this): plural categories `one` and `other`,
  where **`one` is 1 alone** (0 is `other`); "12 345.5", "Okthobha 14, 2026", "20:05".

Not reached: PanSALB's National Lexicography Unit term lists for chemistry or health (none found); the DBE Natural Sciences
and Technology English–isiXhosa term list (a PDF on lwimilinks.sadilar.org, fetched but unreadable as text today; it
should be read with a PDF text tool before the native check); the Greater Dictionary of isiXhosa; any Xhosa safety data
sheet; Microsoft's or Google's isiXhosa interface.

## 1. Style sheet

**Register.** Respectful and direct, one reader addressed in the singular (_wena_, verb prefix _u-_), as Zulu does. No
Xhosa software string or guide sentence was sourced, so the imperative and the singular forms are **Native check**: a
native reader gives an example of a button, an error and a guide sentence. The plural _nina_ is for public notices to
many; this app speaks to one.

**Buttons, menu items, headings, field labels and tab names.** No Xhosa interface word was sourced, so each is
**show English** until a native check: "Save", "Delete", "Cancel", "Settings". Where a Xhosa word is given in the table,
it is sourced as a word, not as a UI string.

- Buttons and menu commands: the imperative, no full stop.
- Headings and tabs: a noun phrase.
- Field labels: a noun, with the colon where the English has one.
- Ongoing actions: the present continuous form, with the native check.

**Loanwords and prefixes.** Xhosa nouns take a class prefix. An English loan takes the prefix and keeps its spelling:
element names as the Wiktionary headwords write them, joined (_ibhoron_, _ikhalsiyam_, _imagneziyam_, _ipotaziyam_,
_ilithium_); other loans and abbreviations with a hyphen after the prefix, as SAWIS writes _i-amoniya_ (_i-glaze_,
_i-UMF_, _i-kiln_). The agreement follows the class. **Native check** on each class and on joined or hyphenated spelling.

**Capitalisation.** Sentence case. Proper nouns keep their capital; the name of South Africa is **show English** until a
native check. "isiXhosa" is written with its own capital.

**Punctuation and spacing.** Latin, as English. Ranges: en dash, unit once.

**Numbers.** Keep every figure the English has, exactly: 1.5, 12,500 g, 1222 °C, 20:00. The decimal separator is a
point. Thousands are written as the English writes them, with a comma, in the text; the app prints its own numbers in
the reader's view (Node's xh-ZA gives "12 345.5"). A figure after a noun is joined by a hyphen where the English
has one. **Native check**. Dates as the app prints them. The 24-hour clock (20:00).

**Plural forms.** CLDR xh has two categories for a cardinal number: `one` is **1 alone**; `other` covers 0 and 2 and up.
Unlike Zulu, 0 is `other`, so a message that shows 0 falls into `other`. Keep `#` in the `one` branch; where the English
`one` has no `#`, add `=1` and keep `one` with `#` as the English has it:

```
{count, plural, =1 {… (the English one, no #)} one {… #} other {… #}}
```

The words in each branch, and the numeral's concord with the noun's class, are **Native check**: no Xhosa sentence with
a count was sourced. Do not add `=0` unless a native reader says the English needs it.

**Cones.** The loan **i-cone** with Orton's name ("i-cone 6"), **Native check**. Seger and SK cones never converted. The
words for "one number hotter" and "one number cooler" are **show English** (a cone's number is not a size, and 05 is
cooler than 04).

**The unity formula.** "i-UMF (unity molecular formula)" at first use. English kept: UMF, LOI, SG.

**Specific gravity.** The density of a glaze relative to water (SG). No Xhosa word for it was sourced: **show English**
("specific gravity (SG)"), with the figure as the English gives it. Never "density in kg/m³".

**Feature names and the guides' titles.** **show English** until a native check, as the table below gives them.

| English                                   | xh               |
| ----------------------------------------- | ---------------- |
| Compare                                   | **show English** |
| Settings                                  | **show English** |
| Library                                   | **show English** |
| My materials                              | **show English** |
| Glazing basics                            | **show English** |
| How to make a glaze                       | **show English** |
| Safe mixing and ventilation               | **show English** |
| Firing a basic kiln                       | **show English** |
| Don't poison your family                  | **show English** |
| Learn with John Britt's free glaze course | **show English** |

**Pitfalls.**

- _isitofu_ is a stove (Wiktionary's Xhosa headword) and _iziko_ is a hearth (Franco Frescura): neither is a kiln. Keep
  **i-kiln** with "kiln" in English at first use, until a native check gives a gloss.
- _udongo_ is the Xhosa word for clay (Africa Museum). Do not use _ubumba_ for clay: the database lists _ibumba_ as a
  **Zulu** word, not a Xhosa one.
- _udonga_ is a wall and _ukukhanda_ is a building's clay plaster (Franco Frescura): neither is a clay body or a
  pottery word.
- _imbiza_ is a pot (Africa Museum), used for a cooking pot and, in SAWIS, for a still; in a ceramics message write
  it as the pot only, and keep "pot still" as the distillery sense.
- Lead: no Xhosa word for lead was sourced, so write **lead (Pb)** in English at first use on each page and keep **(Pb)**
  in every warning. The warning is never softened. **Native check**.

## 2. Glossary

**show English** marks every term with no Xhosa source read today: the English word stays, with its gloss. The rows
sourced today carry their source in the Notes. The tables follow the sections of
[terms.md](terms.md).

### 2.1 Glaze and its chemistry

| English                                      | isiXhosa                                     | Notes            |
| -------------------------------------------- | -------------------------------------------- | ---------------- |
| glaze                                        | glaze                                        | **show English** |
| glass former                                 | glass former                                 | **show English** |
| flux                                         | flux                                         | **show English** |
| stabilizer                                   | stabilizer                                   | **show English** |
| oxide                                        | oxide                                        | **show English** |
| R₂O and RO                                   | R₂O and RO                                   | **show English** |
| alkali, alkaline                             | alkali, alkaline                             | **show English** |
| unity molecular formula (UMF)                | unity molecular formula (UMF)                | **show English** |
| unity                                        | unity                                        | **show English** |
| limit formula (target formula)               | limit formula (target formula)               | **show English** |
| silica to alumina ratio                      | silica to alumina ratio                      | **show English** |
| flux balance                                 | flux balance                                 | **show English** |
| oxide analysis (analysis, chemical analysis) | oxide analysis (analysis, chemical analysis) | **show English** |
| formula (raw formula, fired)                 | formula (raw formula, fired)                 | **show English** |
| loss on ignition (LOI)                       | loss on ignition (LOI)                       | **show English** |
| mole                                         | mole                                         | **show English** |
| molecular weight                             | molecular weight                             | **show English** |
| equivalent weight, fired weight              | equivalent weight, fired weight              | **show English** |
| melt (noun)                                  | melt (noun)                                  | **show English** |
| thermal expansion (expansion)                | thermal expansion (expansion)                | **show English** |
| stiff, fluid, runny (viscosity)              | stiff, fluid, runny (viscosity)              | **show English** |
| raw, fired                                   | raw, fired                                   | **show English** |
| gloss, satin, matte                          | gloss, satin, matte                          | **show English** |
| opaque, transparent, translucent, clear      | opaque, transparent, translucent, clear      | **show English** |
| stable, durable                              | stable, durable                              | **show English** |
| crystals, crystalline                        | crystals, crystalline                        | **show English** |
| boron blue                                   | boron blue                                   | **show English** |
| celadon                                      | celadon                                      | **show English** |
| tenmoku (temmoku)                            | tenmoku (temmoku)                            | **show English** |

### 2.2 Materials and oxides

| English                                           | isiXhosa                                          | Notes                                                                                            |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| silica (SiO₂)                                     | silica (SiO₂)                                     | **show English**                                                                                 |
| alumina (Al₂O₃)                                   | alumina (Al₂O₃)                                   | **show English**                                                                                 |
| boron (B₂O₃)                                      | ibhoron (boron)                                   | Wiktionary Xhosa headword. Formula kept. **Native check**.                                       |
| potash (K₂O)                                      | ipotaziyam (potassium); potash **show English**   | Potash is the oxide K₂O, kept as the formula. Wiktionary headword (potassium). **Native check**. |
| soda (Na₂O)                                       | soda (Na₂O)                                       | **show English**                                                                                 |
| lithium (Li₂O)                                    | ilithium (lithium)                                | Wiktionary Xhosa headword. **Native check**.                                                     |
| calcium, lime (CaO)                               | ikhalsiyam (calcium)                              | Wiktionary Xhosa headword (calcium). Lime: **show English**. **Native check**.                   |
| magnesium, magnesia (MgO)                         | imagneziyam (magnesium)                           | Wiktionary Xhosa headword. **Native check**.                                                     |
| barium (BaO), barium carbonate                    | barium (BaO), barium carbonate                    | **show English**                                                                                 |
| strontium (SrO)                                   | strontium (SrO)                                   | **show English**                                                                                 |
| zinc (ZnO), zinc oxide                            | zinc (ZnO), zinc oxide                            | **show English**                                                                                 |
| lead (PbO)                                        | lead (PbO)                                        | **show English**                                                                                 |
| iron (red iron oxide, black iron oxide)           | iron (red iron oxide, black iron oxide)           | **show English**                                                                                 |
| titanium, titania (TiO₂)                          | titanium, titania (TiO₂)                          | **show English**                                                                                 |
| raw materials (materials)                         | raw materials (materials)                         | **show English**                                                                                 |
| feldspar (spar)                                   | feldspar (spar)                                   | **show English**                                                                                 |
| potash feldspar, soda feldspar                    | potash feldspar, soda feldspar                    | **show English**                                                                                 |
| nepheline syenite                                 | nepheline syenite                                 | **show English**                                                                                 |
| Cornish stone (Cornwall stone, china stone)       | Cornish stone (Cornwall stone, china stone)       | **show English**                                                                                 |
| kaolin (UK: china clay)                           | kaolin (UK: china clay)                           | **show English**                                                                                 |
| calcined                                          | calcined                                          | **show English**                                                                                 |
| ball clay                                         | ball clay                                         | **show English**                                                                                 |
| bentonite                                         | bentonite                                         | **show English**                                                                                 |
| slip clay                                         | slip clay                                         | **show English**                                                                                 |
| whiting                                           | whiting                                           | **show English**                                                                                 |
| dolomite, talc                                    | dolomite, talc                                    | **show English**                                                                                 |
| wollastonite                                      | wollastonite                                      | **show English**                                                                                 |
| flint                                             | flint                                             | **show English**                                                                                 |
| quartz (free quartz, free silica)                 | quartz (free quartz, free silica)                 | **show English**                                                                                 |
| frit                                              | frit                                              | **show English**                                                                                 |
| raw borates (borax, colemanite, ulexite)          | raw borates (borax, colemanite, ulexite)          | **show English**                                                                                 |
| soda ash, bone ash, wood ash                      | soda ash, bone ash, wood ash                      | **show English**                                                                                 |
| colorant                                          | colorant                                          | **show English**                                                                                 |
| stain                                             | stain                                             | **show English**                                                                                 |
| cobalt, copper, chrome, manganese, nickel         | cobalt, copper, chrome, manganese, nickel         | **show English**                                                                                 |
| rutile                                            | rutile                                            | **show English**                                                                                 |
| opacifier                                         | opacifier                                         | **show English**                                                                                 |
| zircon                                            | zircon                                            | **show English**                                                                                 |
| suspender                                         | suspender                                         | **show English**                                                                                 |
| refractory                                        | refractory                                        | **show English**                                                                                 |
| softening point, half-sphere point (fusion, flow) | softening point, half-sphere point (fusion, flow) | **show English**                                                                                 |
| substitute (stand-in, replacement)                | substitute (stand-in, replacement)                | **show English**                                                                                 |

### 2.3 Clay, ware and firing stages

| English                         | isiXhosa                                      | Notes                                                                                                   |
| ------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| clay body (body)                | udongo (clay and clay body); **show English** | Clay: _udongo_ (Africa Museum, Xhosa, class 11; spelling garbled, check it). Not _ubumba_, a Zulu word. |
| ware (pot, piece)               | imbiza (pot); ware **show English**           | Pot: _imbiza_, an earthen cooking pot (Africa Museum, Xhosa). Plural _iimbiza_. **Native check**.       |
| functional ware                 | functional ware                               | **show English**                                                                                        |
| hollowware, flatware            | hollowware, flatware                          | **show English**                                                                                        |
| earthenware                     | earthenware                                   | **show English**                                                                                        |
| stoneware                       | stoneware                                     | **show English**                                                                                        |
| porcelain                       | porcelain                                     | **show English**                                                                                        |
| vitreous, vitrification         | vitreous, vitrification                       | **show English**                                                                                        |
| porous, porosity                | porous, porosity                              | **show English**                                                                                        |
| mature, maturity                | mature, maturity                              | **show English**                                                                                        |
| plastic, plasticity             | plastic, plasticity                           | **show English**                                                                                        |
| greenware                       | greenware                                     | **show English**                                                                                        |
| leather-hard                    | leather-hard                                  | **show English**                                                                                        |
| bone dry                        | bone dry                                      | **show English**                                                                                        |
| bisque (UK: biscuit)            | bisque (UK: biscuit)                          | **show English**                                                                                        |
| glaze firing (UK: glost firing) | glaze firing (UK: glost firing)               | **show English**                                                                                        |
| once-firing (single firing)     | once-firing (single firing)                   | **show English**                                                                                        |
| slip                            | slip                                          | **show English**                                                                                        |
| engobe                          | engobe                                        | **show English**                                                                                        |
| underglaze                      | underglaze                                    | **show English**                                                                                        |
| foot                            | foot                                          | **show English**                                                                                        |
| low fire, mid fire, high fire   | low fire, mid fire, high fire                 | **show English**                                                                                        |
| raku                            | raku                                          | **show English**                                                                                        |

### 2.4 Kilns, cones and firing

| English                                                                     | isiXhosa                                                                    | Notes            |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------- |
| electric kiln, gas kiln, manual kiln                                        | electric kiln, gas kiln, manual kiln                                        | **show English** |
| firing, fire (verb), load                                                   | firing, fire (verb), load                                                   | **show English** |
| kiln shelf (shelf)                                                          | kiln shelf (shelf)                                                          | **show English** |
| element                                                                     | element                                                                     | **show English** |
| cone (pyrometric cone)                                                      | cone (pyrometric cone)                                                      | **show English** |
| cone number, cone chart                                                     | cone number, cone chart                                                     | **show English** |
| self-supporting, large and small (junior) cones, bars                       | self-supporting, large and small (junior) cones, bars                       | **show English** |
| witness cone                                                                | witness cone                                                                | **show English** |
| cone pack                                                                   | cone pack                                                                   | **show English** |
| guide cone, firing cone, guard cone                                         | guide cone, firing cone, guard cone                                         | **show English** |
| heatwork                                                                    | heatwork                                                                    | **show English** |
| heating rate (rate, climb), peak                                            | heating rate (rate, climb), peak                                            | **show English** |
| ramp                                                                        | ramp                                                                        | **show English** |
| hold (soak)                                                                 | hold (soak)                                                                 | **show English** |
| schedule (firing schedule, program, preset, segment)                        | schedule (firing schedule, program, preset, segment)                        | **show English** |
| controller                                                                  | controller                                                                  | **show English** |
| cone offset (offset)                                                        | cone offset (offset)                                                        | **show English** |
| kiln sitter (Kiln-Sitter, sitter)                                           | kiln sitter (Kiln-Sitter, sitter)                                           | **show English** |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | **show English** |
| limit timer                                                                 | limit timer                                                                 | **show English** |
| infinite switch (Off, Low, Medium, High)                                    | infinite switch (Off, Low, Medium, High)                                    | **show English** |
| pyrometer, thermocouple                                                     | pyrometer, thermocouple                                                     | **show English** |
| peephole (spy hole)                                                         | peephole (spy hole)                                                         | **show English** |
| vent, downdraft vent, hood vent                                             | vent, downdraft vent, hood vent                                             | **show English** |
| candling (preheat)                                                          | candling (preheat)                                                          | **show English** |
| burnout                                                                     | burnout                                                                     | **show English** |
| red heat, dull red                                                          | red heat, dull red                                                          | **show English** |
| quartz inversion                                                            | quartz inversion                                                            | **show English** |
| oxidation                                                                   | oxidation                                                                   | **show English** |
| reduction                                                                   | reduction                                                                   | **show English** |
| atmosphere                                                                  | atmosphere                                                                  | **show English** |
| drop-and-hold                                                               | drop-and-hold                                                               | **show English** |
| slow cooling (slow cool)                                                    | slow cooling (slow cool)                                                    | **show English** |
| underfired, overfired                                                       | underfired, overfired                                                       | **show English** |
| kiln wash                                                                   | kiln wash                                                                   | **show English** |
| stilt                                                                       | stilt                                                                       | **show English** |
| cookie                                                                      | cookie                                                                      | **show English** |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | **show English** |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | **show English** |
| Ox Probe                                                                    | Ox Probe                                                                    | **show English** |
| Draw Tile                                                                   | Draw Tile                                                                   | **show English** |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta, Temp Diff, Cones Top, Cones Bottom                                   | **show English** |
| Salt, Soda, Sawdust                                                         | Salt, Soda, Sawdust                                                         | **show English** |
| Ring {n}                                                                    | Ring {n}                                                                    | **show English** |

### 2.5 Defects and glaze fit

| English                     | isiXhosa                    | Notes            |
| --------------------------- | --------------------------- | ---------------- |
| glaze fit (fit)             | glaze fit (fit)             | **show English** |
| defect                      | defect                      | **show English** |
| crazing (craze)             | crazing (craze)             | **show English** |
| crackle                     | crackle                     | **show English** |
| shivering                   | shivering                   | **show English** |
| crawling (crawl)            | crawling (crawl)            | **show English** |
| pinholing (pinholes)        | pinholing (pinholes)        | **show English** |
| blistering (blisters)       | blistering (blisters)       | **show English** |
| running (run, runny)        | running (run, runny)        | **show English** |
| devitrification             | devitrification             | **show English** |
| dunting                     | dunting                     | **show English** |
| leaching (leach, leachable) | leaching (leach, leachable) | **show English** |
| specks                      | specks                      | **show English** |
| milky, clouding             | milky, clouding             | **show English** |
| dry, chalky                 | dry, chalky                 | **show English** |
| breaks (over edges)         | breaks (over edges)         | **show English** |
| flashing (flash)            | flashing (flash)            | **show English** |
| thermal shock               | thermal shock               | **show English** |

### 2.6 Making and applying glaze

| English                                | isiXhosa                               | Notes            |
| -------------------------------------- | -------------------------------------- | ---------------- |
| batch                                  | batch                                  | **show English** |
| batch recipe                           | batch recipe                           | **show English** |
| base (base glaze), on top              | base (base glaze), on top              | **show English** |
| percent, parts (parts by weight)       | percent, parts (parts by weight)       | **show English** |
| scale (weighing)                       | scale (weighing)                       | **show English** |
| tare                                   | tare                                   | **show English** |
| slurry                                 | slurry                                 | **show English** |
| slake                                  | slake                                  | **show English** |
| sieve (UK also: lawn)                  | sieve (UK also: lawn)                  | **show English** |
| mesh                                   | mesh                                   | **show English** |
| specific gravity (SG)                  | specific gravity (SG)                  | **show English** |
| pint weight                            | pint weight                            | **show English** |
| degrees Baumé (°Bé), hydrometer        | degrees Baumé (°Bé), hydrometer        | **show English** |
| density (glaze density)                | density (glaze density)                | **show English** |
| thixotropy (thixotropic, gelled)       | thixotropy (thixotropic, gelled)       | **show English** |
| flocculant (flocculate)                | flocculant (flocculate)                | **show English** |
| deflocculant                           | deflocculant                           | **show English** |
| Epsom salts                            | Epsom salts                            | **show English** |
| CMC gum (gum, binder, brushing medium) | CMC gum (gum, binder, brushing medium) | **show English** |
| suspension, settle, hard-panning       | suspension, settle, hard-panning       | **show English** |
| dipping, pouring, brushing, spraying   | dipping, pouring, brushing, spraying   | **show English** |
| coat (coating)                         | coat (coating)                         | **show English** |
| wax resist                             | wax resist                             | **show English** |
| test tile                              | test tile                              | **show English** |
| line blend                             | line blend                             | **show English** |
| triaxial blend                         | triaxial blend                         | **show English** |
| lot number                             | lot number                             | **show English** |
| technical data sheet (TDS)             | technical data sheet (TDS)             | **show English** |

### 2.7 Health and safety

| English                                                | isiXhosa                                               | Notes                                                                                           |
| ------------------------------------------------------ | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| dust                                                   | dust                                                   | **show English**                                                                                |
| respirable crystalline silica (RCS)                    | respirable crystalline silica (RCS)                    | **show English**                                                                                |
| crystalline silica, amorphous silica, cristobalite     | crystalline silica, amorphous silica, cristobalite     | **show English**                                                                                |
| silicosis, COPD                                        | silicosis, COPD                                        | **show English**                                                                                |
| exposure limit, action level                           | exposure limit, action level                           | **show English**                                                                                |
| respirator                                             | respirator                                             | **show English**                                                                                |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                          | **show English**                                                                                |
| half mask, powered respirator (PAPR)                   | half mask, powered respirator (PAPR)                   | **show English**                                                                                |
| fit test                                               | fit test                                               | **show English**                                                                                |
| HEPA vacuum (dust Class M)                             | HEPA vacuum (dust Class M)                             | **show English**                                                                                |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | wet cleaning (wet mop, wet-wipe), dry sweeping         | **show English**                                                                                |
| local exhaust ventilation (LEV)                        | local exhaust ventilation (LEV)                        | **show English**                                                                                |
| make-up air                                            | make-up air                                            | **show English**                                                                                |
| spray booth (water-backed booth), overspray            | spray booth (water-backed booth), overspray            | **show English**                                                                                |
| fumes (kiln fumes)                                     | fumes (kiln fumes)                                     | **show English**                                                                                |
| carbon monoxide (CO), CO alarm                         | carbon monoxide (CO), CO alarm                         | **show English**                                                                                |
| metal fume fever, manganism                            | metal fume fever, manganism                            | **show English**                                                                                |
| safety data sheet (SDS; older: MSDS)                   | safety data sheet (SDS; older: MSDS)                   | **show English**                                                                                |
| GHS, pictogram, signal word, hazard statement          | GHS, pictogram, signal word, hazard statement          | **show English**                                                                                |
| Not classified                                         | Not classified                                         | **show English**                                                                                |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | **show English**                                                                                |
| toxic, harmful                                         | toxic, harmful                                         | **show English**                                                                                |
| soluble, insoluble, slightly soluble                   | soluble, insoluble, slightly soluble                   | **show English**                                                                                |
| swallow (ingestion), breathe in (inhalation)           | swallow (ingestion), breathe in (inhalation)           | **show English**                                                                                |
| acute, chronic                                         | acute, chronic                                         | **show English**                                                                                |
| poison centre (poison line, poison control)            | **show English** (poison centre); 0861 555 777         | The number from the region data (`lib/regions/safety.js`, verified 2026-10-30). Never softened. |
| blood lead test, blood lead reference value            | blood lead test, blood lead reference value            | **show English**                                                                                |
| lead-free (leadless)                                   | lead-free (leadless)                                   | **show English**                                                                                |
| food safe (food-safe)                                  | food safe (food-safe)                                  | **show English**                                                                                |
| leach test (laboratory leach test, metal release test) | leach test (laboratory leach test, metal release test) | **show English**                                                                                |
| liner glaze                                            | liner glaze                                            | **show English**                                                                                |
| contact dermatitis, barrier cream                      | contact dermatitis, barrier cream                      | **show English**                                                                                |
| infrared (IR), IR-rated welding glasses, shade 3       | infrared (IR), IR-rated welding glasses, shade 3       | **show English**                                                                                |
| combustible, clearance, dedicated circuit              | combustible, clearance, dedicated circuit              | **show English**                                                                                |

### 2.8 The app's own words

| English                                                                                | isiXhosa                                                                               | Notes            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------- |
| recipe (Recipes)                                                                       | recipe (Recipes)                                                                       | **show English** |
| studio notebook (notebook)                                                             | studio notebook (notebook)                                                             | **show English** |
| material (Materials)                                                                   | material (Materials)                                                                   | **show English** |
| My materials                                                                           | My materials                                                                           | **show English** |
| Standard (standard materials)                                                          | Standard (standard materials); standard clays: udongo olusemgangathweni                | **show English** |
| library                                                                                | library                                                                                | **show English** |
| additive (Additives)                                                                   | additive (Additives)                                                                   | **show English** |
| amount (Amount)                                                                        | amount (Amount)                                                                        | **show English** |
| Share                                                                                  | Share                                                                                  | **show English** |
| To percent, To parts, Scale to a batch, Scale                                          | To percent, To parts, Scale to a batch, Scale                                          | **show English** |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | **show English** |
| Unity formula (Unity)                                                                  | Unity formula (Unity)                                                                  | **show English** |
| Wildcards                                                                              | Wildcards                                                                              | **show English** |
| Compare                                                                                | Compare                                                                                | **show English** |
| Save, Save and add next recipe, Save as a copy, Print                                  | Save, Save and add next recipe, Save as a copy, Print                                  | **show English** |
| swap (Try modern materials and compare, Undo the swap)                                 | swap (Try modern materials and compare, Undo the swap)                                 | **show English** |
| like for like, gram for gram, one for one, pound for pound                             | like for like, gram for gram, one for one, pound for pound                             | **show English** |
| Suggest amounts and compare                                                            | Suggest amounts and compare                                                            | **show English** |
| Replace lead (Replace lead and compare)                                                | Replace lead (Replace lead and compare)                                                | **show English** |
| Match with what I have (Match and compare)                                             | Match with what I have (Match and compare)                                             | **show English** |
| materials on hand (the shelf)                                                          | materials on hand (the shelf)                                                          | **show English** |
| Materials to try, Must use                                                             | Materials to try, Must use                                                             | **show English** |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | **show English** |
| Discontinued, Hard to get, Historical                                                  | Discontinued, Hard to get, Historical                                                  | **show English** |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Use instead, Similar, Replaces, Also called, Made by, Hazards                          | **show English** |
| Kind (All kinds)                                                                       | Kind (All kinds)                                                                       | **show English** |
| Sold in, Where you work                                                                | Sold in, Where you work                                                                | **show English** |
| Firing logs (firing record)                                                            | Firing logs (firing record)                                                            | **show English** |
| field, row                                                                             | field, row                                                                             | **show English** |
| trial (Your trial, Try it now, Discard trial)                                          | trial (Your trial, Try it now, Discard trial)                                          | **show English** |
| Typing amounts                                                                         | Typing amounts                                                                         | **show English** |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Firing (To Orton cones, By temperature, as a kiln controller's program)                | **show English** |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | **show English** |
| Light or dark, Colors                                                                  | Light or dark, Colors                                                                  | **show English** |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | **show English** |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Lead (Off, On, Turn lead on, Keep it off)                                              | **show English** |
| English terms (Show the English after key terms)                                       | English terms (Show the English after key terms)                                       | **show English** |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Translation notice (About this translation, Suggest a correction, Read the English)    | **show English** |
| Trash                                                                                  | Trash                                                                                  | **show English** |
| Remove (Yes, remove), Delete my account                                                | Remove (Yes, remove), Delete my account                                                | **show English** |

## 3. Never translated

Formulas, cone numbers, units, codes, kiln makers, trade names, placeholders and tags; **UMF, LOI, SG, Orton, Seger,
HEPA, FFP2/FFP3, N95, GHS codes**; Glazecalc (with its prefix: _i-Glazecalc_).

## 4. Choices for the owner and a native potter

1. **Joined element names** (_ibhoron_, _ikhalsiyam_, from Wiktionary's headwords) against **hyphen loans** (_i-glaze_,
   _i-amoniya_ from SAWIS): one rule for the whole page. Confirm.
2. **Singular _u-_** for the reader: confirm.
3. **Udongo** as clay, with its garbled spelling checked against the source. Confirm.
4. Most South African potters read English: Xhosa is offered for those who prefer it, with the plain notice.

## Clay labels (2026-12)

| English                                 | isiXhosa                                                     | Note                                                                                                                                         |
| --------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage; water absorption             | ukucutheka; ukufunxa amanzi                                  | As the clay file and the clay guide write them. The summary line "shrinkage 12%" → "ukucutheka 12%", "absorption 1%" → "ukufunxa amanzi 1%". |
| fired at cone                           | itshiswe kwi-cone                                            | Data-sheet heading, as the notebook's "Itshiswe kwi-kiln".                                                                                   |
| water of plasticity                     | amanzi e-plasticity                                          | As the clay file's materialSheet.                                                                                                            |
| particle size                           | ubukhulu bamasuntswana                                       | _amasuntswana_ (particles) as the safe-mixing guide and the records.                                                                         |
| finer than 1 µm                         | ngaphantsi kwe-1 µm                                          | Data-sheet heading, as a record's "ingaphantsi kwe-2 microns".                                                                               |
| dry strength                            | amandla odongo olomileyo                                     | Data-sheet heading. **Native check**.                                                                                                        |
| density of the solids                   | i-density yezinto eziqinileyo                                | _izinto eziqinileyo_ (solids) as the records.                                                                                                |
| terra cotta, red earthenware            | i-terra cotta; i-earthenware ebomvu                          | **show English** for the class names; the colour words in isiXhosa.                                                                          |
| white earthenware                       | i-earthenware emhlophe                                       | As the clay guide's table.                                                                                                                   |
| flameware                               | i-flameware                                                  | **show English**, as the records.                                                                                                            |
| sculpture                               | imifanekiso eqingqiweyo; ukuqingqa (forming)                 | As the records' _imifanekiso eqingqiweyo_. **Native check**.                                                                                 |
| paper clay                              | i-paper clay                                                 | **show English**.                                                                                                                            |
| throwing                                | ukubumba ngevili                                             | As the clay guide.                                                                                                                           |
| handbuilding                            | ukubumba ngesandla                                           | **Native check**.                                                                                                                            |
| slip casting                            | ukugalela i-slip                                             | The clay guide's _ezigalelwayo_ for cast ware. **Native check**.                                                                             |
| pressing                                | ukucinezela                                                  | Forming method. **Native check**.                                                                                                            |
| jiggering, jollying                     | i-jiggering, i-jollying                                      | **show English**.                                                                                                                            |
| extruding                               | ukukhupha nge-extruder                                       | As the records and the clay guide (_ezikhutshwe nge-extruder_). **Native check**.                                                            |
| casting slip                            | i-casting slip                                               | **show English**, as the clay file.                                                                                                          |
| terra sigillata                         | i-terra sigillata                                            | **show English**.                                                                                                                            |
| fire clay                               | i-fire clay                                                  | **show English**, as the records.                                                                                                            |
| stoneware clay; earthenware or red clay | udongo lwe-stoneware; udongo lwe-earthenware okanye olubomvu | Material classes.                                                                                                                            |
| plasticizer                             | i-plasticizer                                                | **show English**, as the chemistry and the records.                                                                                          |
| grog, molochite                         | i-grog; i-molochite                                          | Grog as the clay file's fields; Molochite is a trade name.                                                                                   |
| kyanite, pyrophyllite                   | i-kyanite; i-pyrophyllite                                    | **show English**.                                                                                                                            |
| ice water; boiling water                | amanzi omkhenkce; amanzi abilayo                             | As the clay guide: "Ukusuka emanzini abilayo ukuya emanzini omkhenkce (BWIW)".                                                               |
| pressure cooker; autoclave              | i-pressure cooker; i-autoclave                               | **show English**.                                                                                                                            |
| bend test                               | uvavanyo lokugoba                                            | "Glaze-body bend test (GBBT)" → "Uvavanyo lokugoba lwe-glaze nodongo (GBBT)".                                                                |
| fit result: passed, crazed, shivered    | iphumelele; ibe ne-crazing; ibe ne-shivering                 | The glaze is the subject (i-glaze), as the recipeFit messages.                                                                               |
