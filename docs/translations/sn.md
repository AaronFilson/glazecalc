# chiShona: tyyliohje ja sanasto (style sheet and glossary)

The rules and terms for translating Glazecalc into Shona (`sn`), for potters in Zimbabwe. Read [README.md](README.md) first;
[terms.md](terms.md) gives the meaning of every English term below. Every sn message and guide follows this page: one
Shona word for one thing. Zimbabwe's region (ZW) is set to fire by temperature, not by cones, so cone wording appears
only where the English names cones.

**Honest summary of the sources.** Shona glaze and kiln vocabulary is almost nowhere in print. Searches of Zimbabwean
glaze shops, kiln dealers, the Shona Wikipedia, the Microsoft Shona style guide and the national term lists found no
ceramics term list. Most rows therefore keep the English (show English), and the Shona words given come from the
everyday and pottery words of the Berlyn vocabulary and from Shona terminology studies that describe how loans are
built. Every row marked **Native check** is for a native potter to confirm; rows marked **No source** are best guesses.
Shona is a plain-notice language (`lib/regions/languages.js`): the notice says so.

Main sources, cited below by short name (all read 2026-11-28, through search results and abstracts, not full texts
unless noted):

- **Berlyn**: the African Museum's [Comparative Bantu Pottery Vocabulary](https://www.africamuseum.be/en/research/discover/human_sciences/culture_society/cb-pottery/comparative/1236/vocabulary)
  (Shona entries: [dongo, clay](https://www.africamuseum.be/en/research/discover/human_sciences/culture_society/cb-pottery/comparative/1236/vocabulary);
  [mbia, clay pot, Zezuru](https://www.africamuseum.be/en/research/discover/human_sciences/culture_society/cb-pottery/comparative/1103/vocabulary);
  [karongo, water pot](https://www.africamuseum.be/nl/research/discover/human_sciences/culture_society/cb-pottery/comparative/1092/vocabulary);
  [dunga, unburnt clay pot](https://www.africamuseum.be/en/research/discover/human_sciences/culture_society/cb-pottery/comparative/5426/vocabulary)).
  The only Shona pottery vocabulary found online; it cites Berlyn (1968) and gives no noun-class plurals.
- **Gumbo**: Lettiah Gumbo's study of term creation in Shona specialised dictionaries, [abstract](https://cris.library.msu.ac.zw/handle/11408/2848?mode=full),
  and the 2021 paper in _Language & Communication_ that finds Shona compounds are less readily accepted by users than
  loanwords. Used for the loan rule (section 1.8).
- **Tendai**: Chirimaunga Tendai on the Shona orthography and techno-scientific terms, [Mjas article](https://ajol.info/index.php/mjas/article/view/250633):
  the orthography struggles with borrowed sounds. Used for the loan spelling in section 1.8.
- **Busari**: Busari, Tatira and Madzudzo on O-level students' Shona for science concepts: few students had local terms.
  Cited only for the finding; no term taken from it.
- **Ubuy ZW**: the Zimbabwe site of [Ubuy](https://www.ubuy.co.zw/en/product/7TXDRIVR6-mayco-stoneware-glaze-capri-blue-sw-109-1-pint),
  which ships ceramics glazes to Zimbabwe. Its product names are English ("stoneware glaze", "matte glaze"); no Shona name
  printed. This is the only online seller of glaze materials that ships to Zimbabwe found.
- **OSH 2026**: an [Afriwise blog post](https://www.afriwise.com/blog/workplace-safety-and-compliance-in-zimbabwe-what-employers-need-to-know-about-the-occupational-safety-and-health-act-2026)
  on the Occupational Safety and Health Act 2026 (Act No. 7 of 2026), which it says took effect on 16 October 2026. A single
  secondary source; **not verified** against the Government Gazette. The page gives no Shona legal text from it.
- **CLDR**: Node's `Intl` for sn and sn-ZW, run 2026-11-28 with Node 22 (the repo's Node 24 was not on this machine):
  plural categories `one` and `other`; `one` is 1 only (0 is `other`); numbers read `12,345.5`; time `20:05`.
  Node prints Shona month names (Gumiguru), which this page does not adopt (section 1.5).
- **Region data**: `lib/regions/index.js` (ZW: cones `temperature`, library `US`), `lib/regions/safety.js` (ZW emergency
  999, no poison line), `lib/regions/workplace.js` (ZW: no limit), `lib/regions/suppliers.js` (ZW: no shops).

Not reached, or nothing found: any Zimbabwean shop that prints Shona names for glaze materials, kilns or cones (none in
Harare or Bulawayo was found); a Shona Wikipedia ceramics or chemistry article; the Shona Dictionary and Mutungamiri
(not online here); the Zimbabwe Language Council or National Language Institute term lists (no text found); the
Government Gazette and any Zimbabwean statutory limit on silica or dust; a Zimbabwean poison centre number (none in the
region data, none found); the Microsoft Shona style guide and Windows Shona interface (none found); the Standards
Association of Zimbabwe's glaze or tile standards (only the sanitaryware title was found, no text).

## 1. Style sheet

### Register

Shona has two second-person forms: singular _iwe_ (informal, to one) and plural _imi_ (respectful, also used for one
adult one does not know). Shona software has no published convention found, so the choice is made here, not taken from a
source. **Native check.**

- **Commands** (buttons, menus, links that do something): the **imperative singular**, verb first, no pronoun:
  "Chengeta" (save), "Bvisa" (delete), "Kanzura" (cancel), "Pinda" (sign in), "Buda" (sign out). Not the infinitive
  ("kuchengeta") and not a noun.
- **Instructions and guide sentences**: the **respectful plural** imperative (the -ai form): "Shandisai mask yekuzvidzivirira
  guruva." ("Use a dust mask.") "Musashandisa mvura yakawanda." ("Do not use much water.") **Native check.**
- **Error messages and state text**: impersonal, no pronoun: "Hazvina kubudirira." ("It did not work.") "Mutsara haungasviki
  nezvakarongwa." (no pronoun needed where the English has none).

The reader is never named by sex: see "Gender-neutral wording".

### Buttons, menus, headings, labels and tabs

- Buttons and menu commands: the imperative singular (see Register): "Chengeta", "Chengeta sekopi", "Bvisa", "Kanzura",
  "Pinda", "Buda". No full stop.
- Headings and tabs: a noun phrase ("Nzira yokugadzira glaze", "Zvigadziriso", "Mareko ekupisa").
- Field labels: a noun, with the colon where the English has one.
- Ongoing actions ("Saving…", "Loading…"): no Shona form found; keep the English word until a native potter gives one.
  **Native check.**

### Capitalisation

Sentence case for buttons, labels and sentences. Proper nouns and the names of places keep their capitals: "Zimbabwe",
"Harare", "Bulawayo", "chiShona" (the language name, lower-case _chi-_ prefix kept, capital S as the language's own
spelling). Shona loanwords keep the English capital only where a proper noun has one: "Orton", "SK", "Glazecalc".

### Punctuation

Latin, as English: full stops, commas, the colon, question marks. Quotation marks: the English double quotes (""), as
the app uses them for terms. Dashes: an en dash with spaces for a range of words ("8 – 5" is written "8–5" with the
figures). No space before a colon or semicolon. The typographic apostrophe ’ is the safe choice; the straight ' is
allowed in text except just before {, } or #, where ICU needs ''.

### Numbers and units

- **Decimal point**: 1.5, 0.01 (as the English writes them). Not a comma.
- **Thousands**: a comma: 1,000, 12,500. Four-digit temperatures are written ungrouped: 1222 °C.
- **Percent**: no space: 50%. Units: a space before them: 100 g, 10 ml, 1 mm, 200 mesh (mesh numbers never translated).
- **Dates**: as the English writes them, the month in English: "October 14, 2026". The Shona month names found by Node
  (Gumiguru for October) are not adopted until a potter confirms them. **Native check.**
- **Time**: the 24-hour clock: 20:05 and 20:00. "8pm" is written "8pm"; "8 to 5" is written "8–5" (kubva kusvika in prose
  if the sentence needs it). **Native check.**
- **Inches and feet**: no Shona word was found for either. Keep "inch" and "foot" in English, with the metric figure in
  brackets as the English gives it. **Native check.**

### Plural forms

CLDR gives Shona two categories: `one` (n = 1 only) and `other` (every other number, including 0). Verified in Node.
Write both in full. `one` takes the numeral "imwe" (class 9) or the noun's own class; `other` takes the plural noun
with a plural adjective and no digit where the English has none. Shona numerals agree with the noun's class, so the
plural form changes with the noun. **Native check** on each class.

```
{count, plural, one {chinhu chimwe chekugadzira glaze} other {zvinhu #}}
```

Examples with the word for material ("chinhu", class 7, plural "zvinhu", class 8):

| Count | Form                     |
| ----- | ------------------------ |
| 0     | `other`: zvinhu zvisina  |
| 1     | `one`: chinhu chimwe     |
| 2     | `other`: zvinhu zviviri  |
| 5     | `other`: zvinhu zvishanu |

The case a noun takes after a number: no separate case. The noun stays in its plural class and the numeral agrees with it
(zvinhu zviviri, 2 materials). Digits are used with the noun only where the English has the digit. **Native check.**

### Cones

Orton cones are named Orton wherever the English says Orton (Orton is never translated); SK cones are SK as printed; Seger
only where the English says Seger. Cone numbers keep their digits and leading zeros. "One number hotter" and "one number
cooler", never higher or lower:

- "one number hotter": **imwe nhamba inopisa kupfuura** (a number that is hotter by one).
- "one number cooler": **imwe nhamba inotonhora kupfuura** (a number that is cooler by one).

Because region ZW is set to temperature, cone wording is shown only in the guides and tools that name cones. **Native
check** on the wording (no source read).

### The unity formula

"UMF (unity molecular formula)" at first use on each page; "UMF" is kept everywhere. The name "unity molecular formula"
has no Shona source: keep it in English at first use, then the English abbreviation: "unity molecular formula (UMF)".
The app's short forms ("unity formula", "Unity:") keep the English word "unity". **Native check.**

### Gender-neutral wording

Shona's third-person pronoun _iye_ covers he and she, so the reader and the potter are never named by sex. Where the
English says "his", "her" or "he or she", use _iye_ or the noun ("munhu", person): "munhu anoshanda…" ("the person
works…"). Shona has no gendered nouns in the pottery vocabulary found. **Native check.**

### The reader in the guides

The guides speak to the reader in the respectful plural (_imi_, the -ai imperative) where a sentence gives an
instruction, and impersonally where it explains. Titles and headings do not address the reader. Shona written
instructions for safety use the same imperative plural and keep "should" and "must" apart (section 1.10). **Native check.**

### The app's feature names

These are the app's own names; each is **Native check**:

| English                                   | sn                                           |
| ----------------------------------------- | -------------------------------------------- |
| Compare                                   | Enzanisa                                     |
| Settings                                  | Zvigadziriso                                 |
| Library                                   | Raibhurari (loan)                            |
| My materials                              | Zvinhu zvangu                                |
| Glazing basics                            | Zvakakosha pamusoro pe glaze                 |
| How to make a glaze                       | Nzira yokugadzira glaze                      |
| Safe mixing and ventilation               | Kusanganisa zvakachengeteka nemhepo          |
| Firing a basic kiln                       | Kupisa kiln yakareruka                       |
| Don't poison your family                  | Usaisa chepfu mumhuri yako                   |
| Learn with John Britt's free glaze course | Dzidza nekosi yemahara ye glaze yaJohn Britt |

**The five guides and the kiln manual are two different words.** The guides' word is **nhungamiro** (guide,
guidance), used across links, page titles and lists without adding a `"Nhungamiro: "` prefix (each guide's title
matches its `.md` front matter and `guides/sn.json` directly, for example "Zvakakosha pamusoro pe glaze"). A kiln's own
printed **manual** is **bhuku rekushandisa** (the user's book), which the guides only quote and never use for
themselves. Never write "bhuku" for a guide. **Native check.**

### EU law

Shona has no text of EU law. Where the English names an EU directive or regulation, keep its number and name in
English, and describe it in one plain sentence in Shona: "Directive 84/500/EEC (an EU rule on ceramic articles that
touch food)" and "Regulation (EC) No 1272/2008 (CLP, the EU labelling rule)". The numbers are kept exactly. No Shona
legal wording is invented. **Native check.**

Food-contact rules for Zimbabwe are not confirmed (region data: none), so the English says so; the Shona says the same:
"Hatina kusimbiswa mutemo wekudya weZimbabwe pano." (no Zimbabwean food-contact rule is confirmed here.) **Native check.**

Silica limits for workplaces in Zimbabwe are not in the region data (none); the English says so. The South African figure
is not used for Zimbabwe. The Occupational Safety and Health Act 2026 is a secondary report only, not verified. **Native
check.**

### Pitfalls

- **glaze, enamel, varnish**: _glaze_ is the glass coat on a pot. Enamel is kept as the English word; varnish is not a glaze.
- **frit and flux**: _frit_ is a factory-made glass (English kept); _flux_ is the oxide that lowers the melt point. Keep them apart.
- **kiln and oven**: a kiln is a furnace for firing clay, **kiln** (show English) with the gloss "chitofu chekupisa dongo"
  (the stove for firing clay). _chitofu_ alone means a cooking stove, and _ovheni_ (oven) is a kitchen oven: never for a
  kiln. **Native check.**
- **earthenware and faience**: earthenware is a low-fired body (English kept); faience is not used.
- **whiting and lime**: whiting is calcium carbonate (English kept); "lime" is the oxide CaO. Not a fruit.
- **the material and the oxide**: a material is a powder weighed into a recipe; an oxide is the element with oxygen in a
  formula. Keep both words.
- **respirator and ventilator**: a respirator is a face mask that filters dust: "mask yekuzvidzivirira guruva". A
  ventilator is a breathing machine in a hospital: "mudziyo wekufema". Never confuse them. **Native check.**
- **should and must** (safety text): "should" is advice: **zvakanaka kuti** (it is good that …). "must" is a requirement:
  **zvinoda kuitwa** (it has to be done). "must be tested" is **zvinoda kuedzwa** (it must be done: the test must be
  carried out, not passed). Do not translate "should" with a requirement word, nor "must" with advice. **Native check.**
- **some**: "some fine quartz" is **dzimwe quartz yakanaka**; "a little" is **zvishoma**. Never write "a little" for "some".
- **specific gravity (SG)**: no Shona source; show English "specific gravity (SG)" and the figure as given (SG 1.45).
  Never write a density in kg/m³ or a litre weight. **Native check.**
- **lead**: "lead" is the metal (show English, with "lead (Pb)" at first use); never the verb "to lead" or a pencil's lead.
- **leach test**: a test of the metals a fired piece releases (show English); not only lead and cadmium: the English names
  those where it means them.

## 2. Glossary

**show English** marks terms whose English a reader can ask to see. "No source" means no Shona source was read for the
term; "Native check" means a native potter should confirm it. Loanwords keep their English spelling with a noun-class
prefix where Shona needs one.

### 2.1 Glaze and its chemistry

| English                                      | sn                                            | Notes                                       |
| -------------------------------------------- | --------------------------------------------- | ------------------------------------------- |
| glaze                                        | glaze (show English)                          | No source. Loan, class 9. Native check.     |
| glass former                                 | glass former (show English)                   | No source; English kept.                    |
| flux                                         | flux (show English)                           | No source; English kept.                    |
| stabilizer                                   | stabilizer (show English)                     | No source; English kept.                    |
| oxide                                        | oxide                                         | No source; loan.                            |
| R₂O and RO                                   | R₂O and RO                                    | Symbols kept.                               |
| alkali, alkaline                             | alkali, alkaline                              | No source; not the pH sense. Native check.  |
| unity molecular formula (UMF)                | unity molecular formula (UMF) (show English)  | No source; UMF kept.                        |
| unity                                        | unity                                         | No source; the scaling sense. Native check. |
| limit formula (target formula)               | limit formula (target formula) (show English) | No source; English kept.                    |
| silica to alumina ratio                      | silica to alumina ratio (show English)        | No source; English kept.                    |
| flux balance                                 | flux balance                                  | No source; English kept.                    |
| oxide analysis (analysis, chemical analysis) | kuongorora kwemakemikari (oxide analysis)     | No source. Native check.                    |
| formula (raw formula, fired)                 | formula (raw formula; fired formula)          | No source; English kept.                    |
| loss on ignition (LOI)                       | loss on ignition (LOI) (show English)         | No source; LOI kept.                        |
| mole                                         | mole (chemistry unit)                         | No source; English kept.                    |
| molecular weight                             | molecular weight                              | No source; English kept.                    |
| equivalent weight, fired weight              | equivalent weight; fired weight               | No source; English kept.                    |
| melt (noun)                                  | glaze yakanyunguduka (the melt)               | No source. Native check.                    |
| thermal expansion (expansion)                | thermal expansion (show English)              | No source; figures and units kept.          |
| stiff, fluid, runny (viscosity)              | viscosity                                     | No source. Native check.                    |
| raw, fired                                   | isina kupiswa (raw); yakapiswa (fired)        | Native check.                               |
| gloss, satin, matte                          | gloss; satin; matte                           | No source; English kept.                    |
| opaque, transparent, translucent, clear      | opaque; transparent; translucent; clear       | No source; English kept.                    |
| stable, durable                              | stable; durable                               | No source; English kept.                    |
| crystals, crystalline                        | makristari (crystals); crystalline            | No source. Native check.                    |
| boron blue                                   | "boron blue"                                  | Kept in quotes, as the UI prints it.        |
| celadon                                      | celadon (show English)                        | No source; a palette name.                  |
| tenmoku (temmoku)                            | tenmoku                                       | Japanese loan, kept.                        |

### 2.2 Materials and oxides

| English                                           | sn                                                | Notes                                                                     |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------- |
| silica (SiO₂)                                     | silica (SiO₂) (show English)                      | No source; the oxide and the material.                                    |
| alumina (Al₂O₃)                                   | alumina (Al₂O₃)                                   | No source; English kept.                                                  |
| boron (B₂O₃)                                      | boron (B₂O₃)                                      | No source; English kept.                                                  |
| potash (K₂O)                                      | potash (K₂O) (show English)                       | No source; the oxide, not the carbonate.                                  |
| soda (Na₂O)                                       | soda (Na₂O) (show English)                        | No source; not soda water or soda ash.                                    |
| lithium (Li₂O)                                    | lithium (Li₂O)                                    | No source; English kept.                                                  |
| calcium, lime (CaO)                               | calcium; lime (CaO)                               | No source; not the fruit.                                                 |
| magnesium, magnesia (MgO)                         | magnesium; magnesia (MgO)                         | No source; English kept.                                                  |
| barium (BaO), barium carbonate                    | barium (BaO); barium carbonate                    | No source; English kept.                                                  |
| strontium (SrO)                                   | strontium (SrO)                                   | No source; English kept.                                                  |
| zinc (ZnO), zinc oxide                            | zinc (ZnO); zinc oxide                            | No source; English kept.                                                  |
| lead (PbO)                                        | lead (PbO) (show English)                         | No source. The metal; Native check.                                       |
| iron (red iron oxide, black iron oxide)           | iron (red iron oxide; black iron oxide)           | No source; English kept.                                                  |
| titanium, titania (TiO₂)                          | titanium (TiO₂)                                   | No source; English kept.                                                  |
| raw materials (materials)                         | zvinhu zvekugadzira glaze (raw materials)         | No source. Native check.                                                  |
| feldspar (spar)                                   | feldspar (show English)                           | No source; English kept.                                                  |
| potash feldspar, soda feldspar                    | potash feldspar; soda feldspar                    | No source; English kept.                                                  |
| nepheline syenite                                 | nepheline syenite (show English)                  | No source.                                                                |
| Cornish stone (Cornwall stone, china stone)       | Cornish stone (Cornwall stone, china stone)       | No source; the three names kept.                                          |
| kaolin (UK: china clay)                           | kaolin (show English)                             | No source; "china" is porcelain.                                          |
| calcined                                          | calcined                                          | No source; English kept.                                                  |
| ball clay                                         | ball clay (show English)                          | No source. "ball" is part of the name.                                    |
| bentonite                                         | bentonite                                         | No source; English kept.                                                  |
| slip clay                                         | slip clay                                         | No source; not slip (clay in water).                                      |
| whiting                                           | whiting (show English)                            | No source; calcium carbonate, not the fish.                               |
| dolomite, talc                                    | dolomite; talc                                    | No source; English kept.                                                  |
| wollastonite                                      | wollastonite                                      | No source; English kept.                                                  |
| flint                                             | flint (show English)                              | No source; which flint the recipe means depends on its origin.            |
| quartz (free quartz, free silica)                 | quartz (free quartz; free silica)                 | No source; English kept.                                                  |
| frit                                              | frit (show English)                               | No source; a factory glass, not a clay.                                   |
| raw borates (borax, colemanite, ulexite)          | raw borates (borax, colemanite, ulexite)          | No source; trade names not translated.                                    |
| soda ash, bone ash, wood ash                      | soda ash; bone ash; wood ash (umhuru hwemiti)     | No source for soda or bone ash; English kept. Native check on "wood ash". |
| colorant                                          | colorant (show English)                           | No source; a colouring oxide.                                             |
| stain                                             | stain (show English)                              | No source; a pre-fired colorant, not a mark.                              |
| cobalt, copper, chrome, manganese, nickel         | cobalt; copper; chrome; manganese; nickel         | No source; English kept.                                                  |
| rutile                                            | rutile                                            | No source; English kept.                                                  |
| opacifier                                         | opacifier (show English)                          | No source; makes a glaze opaque.                                          |
| zircon                                            | zircon                                            | No source; English kept.                                                  |
| suspender                                         | suspender (show English)                          | No source; keeps particles up in the slurry.                              |
| refractory                                        | refractory                                        | No source. Native check.                                                  |
| softening point, half-sphere point (fusion, flow) | softening point; half-sphere point (fusion; flow) | No source. "Fusion" is a melting point, not nuclear fusion.               |
| substitute (stand-in, replacement)                | substitute (chinhu chinotsiva)                    | No source. Native check.                                                  |

### 2.3 Clay, ware and firing stages

| English                         | sn                                    | Notes                                                                        |
| ------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------- |
| clay body (body)                | dongo (clay body) (show English)      | Berlyn: dongo, clay. "body" kept.                                            |
| ware (pot, piece)               | mbiya (pot); chinhu (piece)           | Berlyn: mbia (clay pot). Plural of mbiya: dzimbiya (class 10). Native check. |
| functional ware                 | mbiya dzekushandisa (functional ware) | No source. Native check.                                                     |
| hollowware, flatware            | hollowware; flatware                  | No source; English kept.                                                     |
| earthenware                     | earthenware (show English)            | No source; English kept.                                                     |
| stoneware                       | stoneware (show English)              | No source; English kept.                                                     |
| porcelain                       | porcelain                             | No source; loan.                                                             |
| vitreous, vitrification         | vitreous; vitrification               | No source; English kept.                                                     |
| porous, porosity                | porous; porosity                      | No source. Native check.                                                     |
| mature, maturity                | mature; maturity                      | No source; not age.                                                          |
| plastic, plasticity             | plastic; plasticity                   | No source; not the polymer.                                                  |
| greenware                       | dunga (greenware) (show English)      | Berlyn: dunga, an unburnt clay pot. Native check.                            |
| leather-hard                    | leather-hard                          | No source; English kept.                                                     |
| bone dry                        | bone dry                              | No source; English kept.                                                     |
| bisque (UK: biscuit)            | bisque (show English)                 | No source; not a sweet biscuit.                                              |
| glaze firing (UK: glost firing) | glaze firing (show English)           | No source. Native check.                                                     |
| once-firing (single firing)     | once-firing (show English)            | No source. Native check.                                                     |
| slip                            | slip (show English)                   | No source; clay in water.                                                    |
| engobe                          | engobe                                | No source; English kept.                                                     |
| underglaze                      | underglaze                            | No source; English kept.                                                     |
| foot                            | foot (pasi pembiya)                   | No source. Native check.                                                     |
| low fire, mid fire, high fire   | low fire; mid fire; high fire         | No source; English kept.                                                     |
| raku                            | raku                                  | Japanese loan, kept.                                                         |

### 2.4 Kilns, cones and firing

| English                                                                     | sn                                                                          | Notes                                                                           |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | kiln yemagetsi; kiln yegasi; kiln yekushandisa                              | No source. Native check. "kiln" glossed "chitofu chekupisa dongo" at first use. |
| firing, fire (verb), load                                                   | kupisa (firing; to fire); kuisa, kubvisa (load, unload)                     | Kupisa: Native check. Not dismissing someone.                                   |
| kiln shelf (shelf)                                                          | shelf (show English)                                                        | No source; a kiln shelf, not the shelf of stock.                                |
| element                                                                     | element (show English)                                                      | No source; the heating coil.                                                    |
| cone (pyrometric cone)                                                      | cone (show English)                                                         | No source. Not a traffic cone.                                                  |
| cone number, cone chart                                                     | cone number; cone chart                                                     | Digits and leading zeros kept. Native check.                                    |
| self-supporting, large and small (junior) cones, bars                       | self-supporting; large and small cones; bars                                | No source; English kept.                                                        |
| witness cone                                                                | witness cone (show English)                                                 | No source.                                                                      |
| cone pack                                                                   | cone pack (show English)                                                    | No source.                                                                      |
| guide cone, firing cone, guard cone                                         | guide cone; firing cone; guard cone                                         | No source; English kept.                                                        |
| heatwork                                                                    | heatwork (show English)                                                     | No source.                                                                      |
| heating rate (rate, climb), peak                                            | kupisa zvishoma pamaawa (heating rate); peak                                | No source. Native check.                                                        |
| ramp                                                                        | ramp (show English)                                                         | No source.                                                                      |
| hold (soak)                                                                 | hold (show English)                                                         | No source; not soaking in water.                                                |
| schedule (firing schedule, program, preset, segment)                        | schedule; program; segment                                                  | No source; preset names kept as on the controller.                              |
| controller                                                                  | controller                                                                  | No source; loan.                                                                |
| cone offset (offset)                                                        | cone offset (offset)                                                        | No source. Native check.                                                        |
| kiln sitter (Kiln-Sitter, sitter)                                           | kiln sitter (show English)                                                  | Trademark. A convenience, not a fail-safe.                                      |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | sensing rod; claw; weight; trigger plate; cone supports; tube; firing gauge | No source; English kept. Follow the kiln's own manual.                          |
| limit timer                                                                 | limit timer                                                                 | No source; English kept.                                                        |
| infinite switch (Off, Low, Medium, High)                                    | infinite switch (Off, Low, Medium, High)                                    | Switch labels kept.                                                             |
| pyrometer, thermocouple                                                     | pyrometer; thermocouple                                                     | No source; English kept.                                                        |
| peephole (spy hole)                                                         | peephole (spy hole)                                                         | No source. Native check.                                                        |
| vent, downdraft vent, hood vent                                             | vent; downdraft vent; hood vent                                             | "vent" also the verb: kuburitsa mhepo. Native check.                            |
| candling (preheat)                                                          | candling (show English)                                                     | No source; holding at low heat until moisture leaves.                           |
| burnout                                                                     | burnout                                                                     | No source; English kept.                                                        |
| red heat, dull red                                                          | red heat; dull red                                                          | No source. Native check.                                                        |
| quartz inversion                                                            | quartz inversion (show English)                                             | No source; 573 °C (1063 °F) kept.                                               |
| oxidation                                                                   | oxidation (show English)                                                    | No source.                                                                      |
| reduction                                                                   | reduction (show English)                                                    | No source; not a discount.                                                      |
| atmosphere                                                                  | atmosphere                                                                  | No source; the gases in the kiln.                                               |
| drop-and-hold                                                               | drop-and-hold (show English)                                                | No source; the 56 °C (100 °F) figure kept.                                      |
| slow cooling (slow cool)                                                    | slow cooling                                                                | No source. Native check.                                                        |
| underfired, overfired                                                       | underfired; overfired                                                       | No source; English kept.                                                        |
| kiln wash                                                                   | kiln wash (show English)                                                    | No source; not washing.                                                         |
| stilt                                                                       | stilt                                                                       | No source; English kept.                                                        |
| cookie                                                                      | cookie (kiln furniture)                                                     | No source. Not a biscuit or food.                                               |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger cones; Staffordshire cones; Bullers rings; Holdcroft bars             | Names kept. "rings" and "bars" are translated only in Shona prose.              |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Damper; Primary Air; Secondary Air; Burner; Pilots; Blower                  | Column labels; English kept. No source.                                         |
| Ox Probe                                                                    | Ox Probe                                                                    | Column label; kept.                                                             |
| Draw Tile                                                                   | Draw Tile                                                                   | Column label; kept.                                                             |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta; Temp Diff; Cones Top; Cones Bottom                                   | Column labels; kept.                                                            |
| Salt, Soda, Sawdust                                                         | Salt; Soda; Sawdust                                                         | Column labels; "Soda" is not Na₂O. Kept.                                        |
| Ring {n}                                                                    | Ring {n}                                                                    | Ask before translating. Kept in English.                                        |

### 2.5 Defects and glaze fit

| English                     | sn                             | Notes                                          |
| --------------------------- | ------------------------------ | ---------------------------------------------- |
| glaze fit (fit)             | glaze fit (show English)       | No source. Not fitness.                        |
| defect                      | defect                         | No source; English kept. Native check.         |
| crazing (craze)             | crazing (show English)         | No source; cracks where the glaze shrank more. |
| crackle                     | crackle                        | No source; crazing made on purpose.            |
| shivering                   | shivering (show English)       | No source; flaking, not cold.                  |
| crawling (crawl)            | crawling (show English)        | No source; the glaze pulls into beads.         |
| pinholing (pinholes)        | pinholing (show English)       | No source; tiny pits where gas escaped.        |
| blistering (blisters)       | blistering (show English)      | No source. Native check.                       |
| running (run, runny)        | running (show English)         | No source; glaze flowing down the pot.         |
| devitrification             | devitrification (show English) | No source.                                     |
| dunting                     | dunting (show English)         | No source.                                     |
| leaching (leach, leachable) | leaching (show English)        | No source; metals leaving the fired glaze.     |
| specks                      | specks                         | No source. Native check.                       |
| milky, clouding             | milky; clouding                | No source. Native check.                       |
| dry, chalky                 | dry; chalky                    | No source. Native check.                       |
| breaks (over edges)         | breaks (over edges)            | No source; not breaking apart.                 |
| flashing (flash)            | flashing (show English)        | No source; not a camera flash.                 |
| thermal shock               | thermal shock (show English)   | No source.                                     |

### 2.6 Making and applying glaze

| English                                | sn                                   | Notes                                                 |
| -------------------------------------- | ------------------------------------ | ----------------------------------------------------- |
| batch                                  | batch (show English)                 | No source; a mixed amount, not baking.                |
| batch recipe                           | batch recipe                         | No source; English kept.                              |
| base (base glaze), on top              | base (base glaze); on top            | No source; the recipe without colorants.              |
| percent, parts (parts by weight)       | percent; parts (parts by weight)     | No source; English kept.                              |
| scale (weighing)                       | scale (show English)                 | No source; a weighing instrument.                     |
| tare                                   | tare (show English)                  | No source.                                            |
| slurry                                 | slurry (show English)                | No source; powder in water.                           |
| slake                                  | slake                                | No source; to soak without stirring.                  |
| sieve (UK also: lawn)                  | sieve (kusefa)                       | No source; kusefa = to sift. Native check.            |
| mesh                                   | mesh                                 | No source; mesh numbers kept.                         |
| specific gravity (SG)                  | specific gravity (SG) (show English) | No Shona source. Figures kept (SG 1.45). Never kg/m³. |
| pint weight                            | pint weight (imperial pint)          | No source; an imperial pint, 568 ml.                  |
| degrees Baumé (°Bé), hydrometer        | degrees Baumé (°Bé); hydrometer      | No source; English kept.                              |
| density (glaze density)                | density (show English)               | No source; relative density, not kg/m³.               |
| thixotropy (thixotropic, gelled)       | thixotropy (show English)            | No source.                                            |
| flocculant (flocculate)                | flocculant (show English)            | No source.                                            |
| deflocculant                           | deflocculant (show English)          | No source.                                            |
| Epsom salts                            | Epsom salts                          | No source; English kept.                              |
| CMC gum (gum, binder, brushing medium) | CMC gum (gum; binder)                | No source; "CMC" kept.                                |
| suspension, settle, hard-panning       | suspension; settle; hard-panning     | No source. Native check.                              |
| dipping, pouring, brushing, spraying   | dipping; pouring; brushing; spraying | No source. Native check.                              |
| coat (coating)                         | coat (coating)                       | No source; a layer, not a garment.                    |
| wax resist                             | wax resist (show English)            | No source.                                            |
| test tile                              | test tile (show English)             | No source; a small test of the clay.                  |
| line blend                             | line blend (show English)            | No source.                                            |
| triaxial blend                         | triaxial blend                       | No source; English kept.                              |
| lot number                             | lot number                           | No source; the supplier's batch code.                 |
| technical data sheet (TDS)             | technical data sheet (TDS)           | No source; not the safety data sheet.                 |

### 2.7 Health and safety

Never softened: a lead, barium or silica warning reads as strongly as the English. Chemical names and figures in English
and digits.

| English                                                | sn                                                 | Notes                                                    |
| ------------------------------------------------------ | -------------------------------------------------- | -------------------------------------------------------- |
| dust                                                   | guruva                                             | No source. Native check.                                 |
| respirable crystalline silica (RCS)                    | respirable crystalline silica (RCS) (show English) | No source; the local regulator's name not found.         |
| crystalline silica, amorphous silica, cristobalite     | crystalline silica; amorphous silica; cristobalite | No source; English kept.                                 |
| silicosis, COPD                                        | silicosis; COPD                                    | No source; a lung disease from silica dust.              |
| exposure limit, action level                           | exposure limit; action level                       | No source. Zimbabwe sets none here (section 1.7).        |
| respirator                                             | mask yekuzvidzivirira guruva (respirator)          | Not a ventilator. Native check.                          |
| N95, P100, FFP2, FFP3, P2, P3                          | N95; P100; FFP2; FFP3; P2; P3                      | Never translated.                                        |
| half mask, powered respirator (PAPR)                   | half mask; powered respirator (PAPR)               | No source; English kept.                                 |
| fit test                                               | fit test                                           | No source; English kept.                                 |
| HEPA vacuum (dust Class M)                             | HEPA vacuum (dust Class M)                         | "HEPA" and "Class M" kept.                               |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | wet cleaning; dry sweeping                         | No source. Native check.                                 |
| local exhaust ventilation (LEV)                        | local exhaust ventilation (LEV) (show English)     | No source; a hood with a fan at the source.              |
| make-up air                                            | make-up air                                        | No source; fresh air replacing what a fan removes.       |
| spray booth (water-backed booth), overspray            | spray booth; overspray                             | No source. Native check.                                 |
| fumes (kiln fumes)                                     | fumes (mhute dzekiln)                              | No source. Native check.                                 |
| carbon monoxide (CO), CO alarm                         | carbon monoxide (CO); CO alarm                     | No source; CO kept.                                      |
| metal fume fever, manganism                            | metal fume fever; manganism                        | No source; English kept.                                 |
| safety data sheet (SDS; older: MSDS)                   | safety data sheet (SDS)                            | No source. Use the local legal name.                     |
| GHS, pictogram, signal word, hazard statement          | GHS; pictogram; signal word; hazard statement      | No source; the codes kept.                               |
| Not classified                                         | Not classified                                     | No source; not "harmless".                               |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC Group 1, 2A, 2B, 3 (carcinogenic)             | Group numbers kept.                                      |
| toxic, harmful                                         | chepfu (toxic); kukuvadza (harmful)                | Two levels, kept apart. Native check.                    |
| soluble, insoluble, slightly soluble                   | soluble; insoluble; slightly soluble               | No source. Native check.                                 |
| swallow (ingestion), breathe in (inhalation)           | swallow (kumeza); breathe in (kufema)              | Native check.                                            |
| acute, chronic                                         | acute; chronic                                     | No source; English kept.                                 |
| poison centre (poison line, poison control)            | poison centre (show English)                       | No Zimbabwean poison line in the region data. See below. |
| blood lead test, blood lead reference value            | blood lead test; blood lead reference value        | No source; English kept.                                 |
| lead-free (leadless)                                   | lead-free (show English)                           | No source. Not the same as food safe.                    |
| food safe (food-safe)                                  | food safe (show English)                           | No source. Zimbabwe food-contact rule not confirmed.     |
| leach test (laboratory leach test, metal release test) | leach test (show English)                          | Tests the metals a fired piece releases, not only lead.  |
| liner glaze                                            | liner glaze (show English)                         | No source.                                               |
| contact dermatitis, barrier cream                      | contact dermatitis; barrier cream                  | No source. Native check.                                 |
| infrared (IR), IR-rated welding glasses, shade 3       | infrared (IR); IR-rated welding glasses; shade 3   | No source; shade kept.                                   |
| combustible, clearance, dedicated circuit              | combustible; clearance; dedicated circuit          | No source. Native check.                                 |

**Who to call.** The translation names only what the English and the region data print. For the record,
`lib/regions/safety.js` prints **999** for all emergencies in Zimbabwe and no poison line (the mobile numbers 112 and
114 appear only in a note, not as lines, so they are not used here). Where the English says to call a poison service,
keep the English's figure-free wording (such as _mutsara wechepfu_ / _chikwata chechepfu_), never a hardcoded `999`.
**Native check.**

### 2.8 The app's own words

| English                                                                                | sn                                                                                     | Notes                                                                       |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| recipe (Recipes)                                                                       | recipe (show English); mareko                                                          | No source. "mareko" (recipes) plural. Native check.                         |
| studio notebook (notebook)                                                             | studio notebook                                                                        | No source; English kept.                                                    |
| material (Materials)                                                                   | chinhu (material); zvinhu (materials)                                                  | Class 7 / 8. Native check.                                                  |
| My materials                                                                           | Zvinhu zvangu                                                                          | Native check.                                                               |
| Standard (standard materials)                                                          | Standard (standard materials)                                                          | No source; not "ordinary".                                                  |
| library                                                                                | Raibhurari (library)                                                                   | Loan; not a book library. Native check.                                     |
| additive (Additives)                                                                   | additive (show English)                                                                | No source.                                                                  |
| amount (Amount)                                                                        | kuwanda (amount)                                                                       | No source. Native check.                                                    |
| Firing logs (firing record)                                                            | Mabhuku ekupisa (firing logs)                                                          | No source. Native check.                                                    |
| field, row                                                                             | field; row                                                                             | A data field, not a meadow. No source. Native check.                        |
| Share                                                                                  | Share                                                                                  | Column: each material's percent. Not sharing.                               |
| To percent, To parts, Scale to a batch, Scale                                          | To percent; To parts; Scale to a batch; Scale                                          | No source; English kept as button labels.                                   |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Batch size; batch list; Weigh in; Weigh; Weighed; Running total; All together          | No source; English kept.                                                    |
| Unity formula (Unity)                                                                  | Unity formula (Unity)                                                                  | Kept.                                                                       |
| Wildcards                                                                              | Wildcards                                                                              | Kept; not jokers.                                                           |
| Compare                                                                                | Enzanisa                                                                               | Native check.                                                               |
| Save, Save and add next recipe, Save as a copy, Print                                  | Chengeta; Chengeta uye wedzera imwe recipe; Chengeta sekopi; Dhinda                    | Native check.                                                               |
| swap (Try modern materials and compare, Undo the swap)                                 | swap (Edza zvinhu zvazvino uenzanise; Dzosa swap)                                      | No source. Native check.                                                    |
| like for like, gram for gram, one for one, pound for pound                             | like for like; gram for gram; one for one; pound for pound                             | Idioms: the sense only. Native check.                                       |
| Suggest amounts and compare                                                            | Sarudza kuwanda uye enzanisa                                                           | Native check.                                                               |
| Replace lead (Replace lead and compare)                                                | Tsiva lead (Tsiva lead uye enzanisa)                                                   | Native check.                                                               |
| Match with what I have (Match and compare)                                             | Enzanisa nezvandinazvo                                                                 | Native check.                                                               |
| materials on hand (the shelf)                                                          | materials on hand (the shelf)                                                          | "shelf" is a figure of speech, not a kiln shelf.                            |
| Materials to try, Must use                                                             | Materials to try; Must use                                                             | Kept.                                                                       |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Leave it out; Allow more; Add it; Use it instead; Work it out again; What to watch for | Kept in English. Native check.                                              |
| Discontinued, Hard to get, Historical                                                  | Discontinued; Hard to get; Historical                                                  | No source; status labels.                                                   |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Use instead; Similar; Replaces; Also called; Made by; Hazards                          | No source; kept.                                                            |
| Kind (All kinds)                                                                       | Kind (All kinds)                                                                       | Category filter; kept.                                                      |
| Trash                                                                                  | Trash                                                                                  | A page for removed records, not built yet.                                  |
| Remove (Yes, remove), Delete my account                                                | Bvisa (Bvisa zvechokwadi), Bvisa akaunti yangu                                         | "This can't be undone." Native check.                                       |
| trial (Your trial, Try it now, Discard trial)                                          | trial (Kuedza kwako; Edza zvino; Bvisa kuedza)                                         | Fourteen days without an account. The app never says "guest". Native check. |
| English terms (Show the English after key terms)                                       | English terms (Ratidza chirungu mushure memazwi)                                       | Native check.                                                               |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Translation notice: "Peji iri rakashandurwa neAI kubva muChirungu."                    | Native check.                                                               |
| total                                                                                  | Yose                                                                                   | No source; translator’s choice. Native check.                               |
| price or cost                                                                          | mutengo                                                                                | No source; translator’s choice. Native check.                               |
| filter (as a verb)                                                                     | sefa                                                                                   | No source; translator’s choice. Native check.                               |
| change                                                                                 | shanduko                                                                               | No source; translator’s choice. Native check.                               |

### 2.9 Settings and where the potter works

| English                                                                 | sn                                                                      | Notes                                                                                  |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Sold in, Where you work                                                 | Inotengeswa muti; Pawakashandira                                        | Region names come from the browser's own list. No Zimbabwean shop found. Native check. |
| Typing amounts                                                          | Typing amounts                                                          | "A comma or a point for decimals"; "a point for decimals". Native check.               |
| Firing (To Orton cones, By temperature, as a kiln controller's program) | Firing (To Orton cones; By temperature; as a kiln controller's program) | Zimbabwe defaults to temperature. Native check.                                        |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)            | Glaze density (Specific gravity; Degrees Baumé; Pint weight)            | No Shona source. Native check.                                                         |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches      | Batch weights (Grams; Pounds and ounces); Grams on printed batches      | Native check.                                                                          |
| Lead (Off, On, Turn lead on, Keep it off)                               | Lead (Off; On; Turn lead on; Keep it off)                               | Native check.                                                                          |
| Light or dark, Colors                                                   | Light or dark; Colors                                                   | Theme setting; button colours named for glazes.                                        |
| device                                                                  | chishandiso                                                             | No source; translator’s choice. Native check.                                          |
| offline                                                                 | pasina internet                                                         | No source; translator’s choice. Native check.                                          |

## 3. Never translated

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂,
  ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO;
  "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend
  positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³,
  µg/dL, µg/mL, µm. Inches and feet keep English `inch` and `foot`, with the metric figure in brackets as the English
  gives it (see 1.5).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738,
  ASTM D-4236, EN 1388, ISO 6486, AS 4371, the numbers of Directives 84/500 and (EU) 2017/2398 (kept as the English gives
  them), CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" as an abbreviation, beside the local name; Seger, Orton (Orton Ceramic Foundation),
  Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson
  (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6");
  Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others),
  Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona
  F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas,
  TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip,
  Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH,
  IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays,
  Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics and the other suppliers named; the poison services
  in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}` and the rest, and `<b>`, `<settings>` and other tags.

**Placeholders and trade names take no Shona case ending.** Build the sentence around them with a generic noun in the
needed class beside them: "chinhu chinonzi {name}" ("a material called {name}"), not "{name}-ri". Examples:
"Chinhu {name} chakasviba" ("the material {name} is dense"). The region name {region} is the region's own name in
Shona from the browser's list (Hong Kong is a region, not a country): write "nharaunda {region}" ("the region {region}"),
never "nyika" (country). **Native check.**

## Pitfalls for the guides

- The five guides use **nhungamiro** as the word for guide/Guides (distinct from **bhuku rekushandisa** for a kiln's
  manual) without adding a `"Nhungamiro: "` prefix to guide titles (section 1).
- Quotations from a source keep their figures exactly as the English writes them (for example "40° F").
- The teaching guide's "cookie" is kiln furniture, not food.

## Clay labels (2026-12)

| English                                 | chiShona                                                 | Note                                                                                         |
| --------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| shrinkage; water absorption             | kudzikira; kunwa mvura                                   | As the clay file and the clay guide. Summary line: "kudzikira 12%", "kunwa mvura 1%".        |
| fired at cone                           | yakapiswa pa cone                                        | Data-sheet heading, as recipeFit's "Pa cone".                                                |
| water of plasticity                     | mvura yekupfava                                          | As the clay file's materialSheet.                                                            |
| particle size                           | hukuru hwezvidimbu                                       | _zvidimbu_ (particles) as the clay guide. Native check.                                      |
| finer than 1 µm                         | diki kupfuura 1 µm                                       | Data-sheet heading. Native check.                                                            |
| dry strength                            | simba kana rakaoma                                       | Data-sheet heading. No source. Native check.                                                 |
| density of the solids                   | density yezvinhu zvakaoma                                | As the clay file's "SG yedongo yakaoma" for the solids. Native check.                        |
| terra cotta, red earthenware            | terra cotta; earthenware tsvuku                          | Class names in English, as the clay guide's table.                                           |
| white earthenware                       | earthenware chena                                        | As the clay guide's table since 2026-12.                                                     |
| flameware                               | flameware                                                | English kept, as the records.                                                                |
| sculpture                               | sculpture                                                | English kept, as the records' _masculpture_.                                                 |
| paper clay                              | paper clay                                               | English kept.                                                                                |
| throwing                                | kuumba pavhiri                                           | As the clay guide and the clay file.                                                         |
| handbuilding                            | kuumba nemaoko                                           | Native check.                                                                                |
| slip casting                            | kudira slip                                              | As the clay file's _slip yekudira_. Native check.                                            |
| pressing                                | kudzvanya                                                | Forming method. Extruded ware is _yakaextrudwa_ (the clay guide, the records). Native check. |
| jiggering, jollying                     | jiggering; jollying                                      | English kept.                                                                                |
| extruding                               | kuextrude                                                | As the records' _kuextrude_.                                                                 |
| casting slip                            | slip yekudira                                            | As the clay file; the chemistry and records files too since 2026-12.                         |
| terra sigillata                         | terra sigillata                                          | English kept.                                                                                |
| fire clay                               | fire clay                                                | English kept, two words, in every file.                                                      |
| stoneware clay; earthenware or red clay | dongo restoneware; dongo reearthenware kana dongo dzvuku | Material classes; _dzvuku_ as _dongo dema_ in the clay guide. Native check.                  |
| plasticizer                             | plasticizer                                              | As the chemistry file and the records.                                                       |
| grog, molochite                         | grog; molochite                                          | Grog as the clay file; Molochite a trade name.                                               |
| kyanite, pyrophyllite                   | kyanite; pyrophyllite                                    | English kept, as the records.                                                                |
| ice water; boiling water                | mvura yeaizi; mvura inofashaira                          | As the clay guide.                                                                           |
| pressure cooker; autoclave              | pressure cooker; autoclave                               | English kept.                                                                                |
| bend test                               | muedzo wekukombama                                       | _kukombama_ as the clay file's "Kukombama (mm)".                                             |
| fit result: passed, crazed, shivered    | yakapasa; yakaita crazing; yakaita shivering             | The glaze is the subject, as recipeFit and the clay guide.                                   |
