# Cebuano: style sheet and glossary

For translating Glazecalc into Cebuano (`ceb`, Sugbuanon, Latin script), for potters in the Philippines (region `PH`, `lib/regions/index.js`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Cebuano message and guide follows this page: one Cebuano word for one thing. The research was thin, and this page says so row by row. No Cebuano glaze, kiln or cone vocabulary was found in any shop, textbook or dictionary read. The default for every technical row is therefore **show English**: the English word stays, and a reader can see it in brackets. Rows with a Cebuano word give a best choice, marked **Native check** where no Cebuano source was read. The rows a Cebuano potter should check first are listed at the end of section 2.

The language is **not live** (`live: false` in `lib/regions/languages.js`). The owner's decision 9 (docs/asia-plan.md) keeps the Philippines in English, with Filipino only on request. This page is written so that a translation can start if the owner asks for it, and it sits beside [fil.md](fil.md): the Philippine law and shops are the same; Cebuano's own words are kept apart from Filipino's.

Main sources, cited below by short name (all read 28 November 2026 unless said):

- **Odangputik**: Odangputik Pottery (Quezon City), [pottery-clay-supplies-ph](https://odangputik.com/pottery-clay-supplies-ph/). Read on the day: its categories and products are in English only ("Pottery Clay", "Glazes", "Pottery Kits"; "Stoneware: CNX Clay (25 kg)", "Glaze A01 (500g)"). No Cebuano or Filipino word on the page.
- **Tahanan**: Tahanan Pottery (Quezon City), [raw-materials](https://tahananpottery.ph/collections/raw-materials-1). **Not reached**: the server answered HTTP 429 (too many requests) and asked for a retry after 60 seconds. The shop's printed names (3110 Ferro Frit; Minspar 200 Soda Feldspar; EPK Kaolin) are taken from `lib/regions/suppliers.js` and were not re-read.
- **Kaikki (Cebuano Wiktionary)**: [kaikki.org, Cebuano "kulon"](https://kaikki.org/dictionary/Cebuano/meaning/k/ku/kulon.html), a mirror of the Wiktionary entry. Gives kulon as a clay pot and pottery. The entry carries a "Cebuano entries with incorrect language header" flag, so it is used for one row only, and as a Native check.
- **ceb.wikipedia**: [Cebuano Wikipedia](https://www.wikipedia.org/wiki/Cebuano_Wikipedia), searched for a Seramika (ceramics) article. **No article found** in the search; no Cebuano ceramics page was read.
- **Wiktionary guide**: the Cebuano Wiktionary's "About Cebuano" page, [wiktionary.com](https://www.wiktionary.com/wiki/Wiktionary:About_Cebuano), for spelling conventions. Draft and unofficial; used only for the spelling of loan words.
- **DOLE**: the Occupational Safety and Health Standards, Rule 1070, Table 8a, read in the Internet Archive's copy of DOLE's file (`lib/regions/workplace.js`, checked 2026-10-19). The English names only; the figure is kept, the law's name is written as DOLE prints it.
- **UP-PGH**: the National Poison Management and Control Center, (02) 8524 1078, from the UP-PGH Citizen's Charter (`lib/regions/safety.js`, checked 2026-10-16); and **911**, the national emergency number, from [DILG](https://calabarzon.dilg.gov.ph/one-number-for-all-emergencies-unified-911-to-launch-nationwide/).
- **fil.md**: this repo's Filipino page, used only as a fallback where a Cebuano writer would use the Filipino word (its sources are the Tagalog Wikipedia's Seramika article and a learner's word list; read again for this page, not re-searched).

Not reached or not searched, so no row rests on them: Tahanan's product pages (HTTP 429, above); any Cebuano-language textbook, TESDA or DOST text on ceramics; the Cebuano dictionaries (Binisaya, a Cebuano-English dictionary) as a site, only the Wiktionary mirror; the Komisyon sa Wikang Filipino; Microsoft's and Google's Cebuano style pages (not searched in this pass); the Philippine Bureau of Product Standards' catalogues; and any Cebuano studio or guild page on glaze, frit or cones. Web search found no Cebuano word for glaze, frit, kiln or cone.

## 1. Style sheet

### Register

Formal in the sense the README asks for: the reader is not named, and the page keeps to the impersonal form. Cebuano has second-person forms (_ikaw_ for one reader, _kamo_ for several) and this page avoids both. The choice is not read from Microsoft's or Google's Cebuano style guide (not searched; Native check). The forms:

- **Commands** (buttons, menu items, links that do something): the focus verb, verb first, no pronoun: "I-save" (save), "I-print" (print), "Kanselahon" (cancel), "Papason" (remove). Native check for every button form.
- **Instructions** in guides and help: the imperative with no pronoun, as in the English: "Salaa ang glaze kaduha." (Sift the glaze twice), "Gamita ang respirator." (Use a respirator.), "Ayaw pagginhawa sa abog." (Do not breathe the dust.) Native check.
- **Statements about the reader** ("if you fire to cone 6", "your clay"): no second-person pronoun. Use the passive or name the thing: "Kung gipaputok ngadto sa cone 6, ...", "ang gamit nga luwad" (the clay in use). Native check.
- **Questions and confirmations**: "Gusto ba nimo ..." is avoided; write the passive question: "Papason ba ang resipe?" (Remove the recipe?). Native check.
- **Errors and warnings**: a noun phrase or passive: "Wala makit-i ang resipe." (The recipe was not found.) A warning to act takes the imperative with "ayaw": "Ayaw ...".
- "please": leave out. "we": only for the app's own advice.

### Buttons, menus, headings, labels and tabs

- Buttons and menu commands: the focus-verb form above, one word where possible.
- Headings, tab names, menu names and page titles: a noun or noun phrase: "Mga resipe", "Mga setting", "Mga log sa pagpaputok". A heading that names an activity takes the noun form ("pagsagol" for mixing). Native check.
- Field labels: a noun, with the colon where the English has one.
- Confirmations: the past participle first, as the English: "Saved: ..." becomes "Na-save: ...". Native check.

### Capitalisation

Sentence case, as Cebuano writing does: the first word and proper names capitalised, everything else lower case, in headings, buttons, labels and tabs too. No English Title Case: "Fired Weight" is "Bug-at sa pagpaputok" (Native check). Trade and product names keep their printed form (Orton, Seger, Kiln-Sitter, Glazecalc, "Tahanan Pottery"). Languages, months and days are lower case.

### Punctuation

- Quotation marks: “…” (U+201C and U+201D). Quotation marks for real quotations only; a button or page name is not put in quotes. Native check.
- Apostrophe: the ASCII apostrophe for the glottal stop in Cebuano spelling where the source uses it (for example "ni'a"), otherwise none. Write `''` only where the README asks.
- No space before ; : ! ?.
- Ranges: the en dash with no spaces, the unit once at the end: "1222–1240 °C", "cone 5–6".
- Dash in a sentence: the en dash with a space on both sides.

### Numbers and units

- Decimal point and thousands comma as English: 1.5, 1,000. The check keeps every figure, so these are kept exactly.
- Four-digit temperatures ungrouped: 1222 °C. Five digits and more: 12,500 g (comma, as the English).
- Percent with no space: 15%, 0.5%. Degrees: a space before °C and °F: 1240 °C.
- Dates: the month name is kept as the English writes it ("November 28, 2026"); no Cebuano month names, so the check finds the same figures. Native check.
- Clock: "8pm" and "8 to 5" are kept as the English writes them ("8pm", "8 to 5"); "to" in a range becomes "hangtod" only where the English uses words: "8 hangtod 5".
- No rule may ask for figures the English lacks: no added SK or Orton equivalents, no converted units. The numbers check rejects every one.

### Plural forms

CLDR gives Cebuano two categories:
`node -e "console.log(new Intl.PluralRules('ceb').resolvedOptions().pluralCategories)"` prints `[ 'one', 'other' ]`.
Node's table for 0 to 30 is: `one` for 0, 1, 2, 3, 5, 7, 8, 10, 11, 12, 13, 15, 17, 18, 20, 21, 22, 23, 25, 27, 28, 30; `other` for 4, 6, 9, 14, 16, 19, 24, 26, 29 (the rule is the Filipino-style one in ICU, so the split is not by ones and tens).

| Category | Numbers                          | Example                            |
| -------- | -------------------------------- | ---------------------------------- |
| `one`    | 0, 1, 2, 3, 5, 7, 8, 10, 11, 1.5 | 1 materyal, 2 materyal, 5 materyal |
| `other`  | 4, 6, 9, 14, 16, 19, 24, 26, 29  | 4 materyal, 6 materyal, 9 materyal |

Cebuano nouns do not change for number, and the plural marker "mga" is not needed after a numeral. So the two forms read alike in the same words: "1 materyal" and "6 materyal" differ only by the number, and both forms are written in full. A numeral takes no article or linker the English lacks: "2 resipe", not "2 ka resipe" (Native check; a Cebuano writer may add "ka" where the English does not). Where the English says "0 is fine", keep the figure: "0 ang gamiton" (Native check). `{count}` cannot take an ending and needs no particle: "Mga resipe: {count}".

### Cones

The app's cones are **Orton cones** (American). No Cebuano source gives a name for cones, so the English is kept:

- "cone 6" → "cone 6"; "cone 06" → "cone 06" (the leading zero stays: cone 06 is far cooler than cone 6).
- "Orton cone" → "Orton cone" (Orton is never translated); at the first mention on a page, and wherever systems are compared.
- **SK cones** (the app's third firing choice) are the Japanese cones to JIS R 8101: "SK cone", numbers always with "SK" before them and the printed "a" kept ("SK 6a", "SK 8"). Never converted to an Orton number and never called "Seger". Native check.
- "one number hotter" and "one number cooler": "usa ka numero nga mas init" and "usa ka numero nga mas bugnaw" (the cone guard cone is the hotter one; the guide cone the cooler). No source read for this wording: Native check.
- "cone series" → "cone series" (show English); "cone pack" → "cone pack" (show English).

### The unity formula

"Unity molecular formula (UMF)" is written as the English: "unity molecular formula (UMF)", with "Seger formula" beside it where the English says so, as the Seger name is kept. The app's short forms "unity formula", "Unity formula" and "Unity:" are kept in English. Native check; no Cebuano name for the formula was found.

### Gender-neutral wording

Cebuano has one third-person pronoun, _siya_, for everyone, and no grammatical gender, so most sentences need nothing. Avoid compounds with _-lalaki_ or _-babae_ where a neutral noun reads well, and give generalisations in the plural ("mga magbalobalay", "mga nagsugod"). A potter is "magbalobalay" or "tagbuhat sa palayok" (Native check).

### The reader in the guides

The imperative for every step, in short plain sentences as the English: "Salaa ang glaze kaduha sa usa ka 80 mesh nga salaan." For explanations where the English says "you", the zero person or the passive: "Kung ang glaze kaayo ka baga, moagas kini." No second-person pronoun in guides. Quotations from sources are translated into “…”, and keep their figures as the English writes them.

### The app's feature names

Written exactly as on the button or tab, first letter capital, without quotation marks. Where the English wraps the name in `<b>` or another tag, keep the tag. A name cannot take a case ending, and Cebuano has none to add: the particle "sa" or "ang" goes beside it: "ang Compare", "sa Settings". Settings in running text: "mga setting"; inside `<settings>…</settings>` write the word the sentence needs. Native check for every name.

| English                       | Cebuano (button, label) | In running text             |
| ----------------------------- | ----------------------- | --------------------------- |
| Compare                       | Compare                 | ang Compare                 |
| Suggest amounts (and compare) | show English            | ang Suggest amounts         |
| Match with what I have        | show English            | ang Match with what I have  |
| Replace lead                  | Replace lead            | ang Replace lead            |
| Settings                      | Mga setting             | sa mga setting              |
| Notebook                      | Notebook                | ang notebook                |
| Library                       | Library                 | ang library                 |
| Standard                      | Standard                | ang standard nga materyales |
| My materials                  | Akong materyales        | ang akong materyales        |
| Trial                         | Trial                   | ang trial                   |

Native check for the whole table; the button forms are the English kept, since no Cebuano software label was read.

### EU law

The EU's Directives and Regulations have no Cebuano text. Keep the number and the English name as written: "Directive 84/500/EEC" and "Directive (EU) 2017/2398" stay in English with the number kept, and the text describes the rule plainly. The Philippine law is named as DOLE and the DOH print it: "Occupational Safety and Health Standards, Rule 1070, Table 8a" for silica. Native check.

### Pitfalls

- **Glaze** has no Cebuano source: show English. A "glaze" is not "pintura" (paint) or "enamel". Glaze is not a varnish or coating either.
- **Frit** and **flux**: show English both. No Cebuano word separates them in any source read; "flux" must not be written as "sulat" (melt), which only means melting.
- **Kiln** and **oven**: show English for kiln. "Hurno" (oven) is the Filipino word and is not sourced as Cebuano; use it only where the English says oven.
- **Bisque** and **raw**: show English for bisque; "raw" as not fired is "wala pa paputoka" (Native check). "Raw" in "raw materials" is "mga hilaw nga materyales" (Native check).
- **Earthenware**, **stoneware**, **porcelain**: show English. "Palayok" is the unglazed clay pot in Tagalog and Visayan; kulon (Cebuano Wiktionary, Kaikki) is a clay pot. Neither is the name for an earthenware body (Native check).
- **Material** and **oxide**: "materyales" (material) and "oksido" (oxide) are kept distinct; a fired glaze is described by its oxides, not its materials.
- **Whiting** and **lime**: show English for whiting; "lime" for calcium oxide is kept English. Do not translate "lime" as the fruit.
- **Respirator** and **ventilator**: "respirator" is the mask (show English); a "ventilator" is a hospital machine and has its own word in no source read. Do not use one for the other.
- **The app's guides** and **a kiln's manual**: two different words. The app's five guides are "Giya" (Cebuano for a guide, no source read: Native check), and a kiln's own instruction book is "manwal" (manual, borrowed; no source read). The guide word is used in every link, page title and list, and "manwal" only for a kiln's manual.
- **Soda** and **potash**: show English; no Cebuano words for the oxides were found.
- **Placeholders and trade names** cannot take case endings, and Cebuano does not inflect nouns for case: build the sentence with "sa" or "ang" beside the placeholder: "sa {region}", "ang {name}", "Ferro 3110 Frit". {region} is the region's name from the browser (Hong Kong is a region, not a country): never call it a country.
- **Decimal and thousand marks** are as the English (1.5, 1,000); the check reads them.
- **Quotation marks**: “…” only; no straight quotes in running text.

## 2. Glossary

Cebuano has no grammatical gender and no case endings for nouns. "show English" marks the terms whose English a reader can ask to see after them (`<en>…</en>`, `{{en: …}}`). Rows marked **Native check** have a Cebuano word from a weak or no source. Rows marked **No source** have no Cebuano source read and the English is kept or a best term is given.

### 2.1 Glaze and its chemistry

| English                                      | Cebuano                                      | Notes                                                                                                                           |
| -------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| glaze                                        | show English                                 | **show English**. No Cebuano source read. Not "pintura" (paint), not "enamel", not varnish. Native check.                       |
| glass former                                 | show English                                 | **show English**. UI column "Glass Formers - RO₂". No source.                                                                   |
| flux                                         | show English                                 | **show English**. Also "Fluxes" (category). No source; "sulat" means only melting.                                              |
| stabilizer                                   | show English                                 | **show English**. UI column "Stabilizers - R₂O₃". No source.                                                                    |
| oxide                                        | oksido                                       | Borrowed; No source. Native check. Formulas are never translated.                                                               |
| R₂O and RO                                   | R₂O and RO                                   | Keep the symbols. No source.                                                                                                    |
| alkali, alkaline                             | show English                                 | Not the pH sense. The alkalis are the R₂O oxides. No source.                                                                    |
| unity molecular formula (UMF)                | unity molecular formula (UMF)                | **show English**. No Cebuano name read. The app's "unity formula" kept in English.                                              |
| unity                                        | show English                                 | Not agreement. No source.                                                                                                       |
| limit formula (target formula)               | show English                                 | **show English**. "Limit" is not a legal limit. No source.                                                                      |
| silica to alumina ratio                      | show English                                 | **show English**. UI: "Ratio of Silica to Alumina : {ratio}". No source.                                                        |
| flux balance                                 | show English                                 | UI: "Flux balance", "Balance", "balance of fluxes". No source.                                                                  |
| oxide analysis (analysis, chemical analysis) | oxide analysis (analysis, chemical analysis) | UI: "Analysis", "Oxide analysis, fired, by weight". No source; the English kept.                                                |
| formula (raw formula, fired)                 | formula                                      | UI: "Raw formula:", "Enter the formula (fired):". "Formula" is borrowed; No source. Native check.                               |
| loss on ignition (LOI)                       | loss on ignition (LOI)                       | **show English**. The abbreviation LOI kept. No source.                                                                         |
| mole                                         | mole                                         | Not the animal or a skin mark. No source.                                                                                       |
| molecular weight                             | molecular weight                             | UI: "Raw molecular weight of the formula". No source.                                                                           |
| equivalent weight, fired weight              | equivalent weight, fired weight              | UI columns "Equivalent Weight", "Fired Weight". No source.                                                                      |
| equivalents                                  | katumbas                                     | No source. Native check.                                                                                                        |
| melt (noun)                                  | tunaw nga glaze                              | The molten glaze in the kiln. "tunaw" is "melted". No source. Native check.                                                     |
| thermal expansion (expansion)                | show English                                 | **show English**. UI "Expansion, ×10⁻⁶/°C" keeps the figures and units. No source.                                              |
| stiff, fluid, runny (viscosity)              | show English                                 | "runny" also describes a thin slurry. No source.                                                                                |
| raw, fired                                   | hilaw; napaputok                             | Raw: not fired. Fired: after firing. No source; "hilaw" is a Cebuano word for unripe or uncooked. Native check. Not "uncooked". |
| gloss, satin, matte                          | gloss; satin; matte                          | Surfaces: reflective; a subdued sheen; dull. "matte" is the sources' spelling. No source.                                       |
| opaque, transparent, translucent, clear      | show English                                 | "clear" is a glaze type. No source.                                                                                             |
| stable, durable                              | show English                                 | "stable" is not "steady". No source.                                                                                            |
| crystals, crystalline                        | show English                                 | "Crystalline silica" is the dust hazard (section 7). No source.                                                                 |
| boron blue                                   | boron blue                                   | In quotes in the UI; keep the quotes and the English name. No source.                                                           |
| celadon                                      | celadon                                      | Also a palette name ("Celadon green"). No source.                                                                               |
| tenmoku (temmoku)                            | tenmoku (temmoku)                            | A Japanese loanword; both spellings occur. Palette "Tenmoku rust". No source.                                                   |

### 2.2 Materials and oxides

| English                                           | Cebuano                                   | Notes                                                                                                                                             |
| ------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| silica (SiO₂)                                     | silica (SiO₂)                             | **show English**. Not "silicon" or silicone. Category "Silica". No source.                                                                        |
| alumina (Al₂O₃)                                   | alumina (Al₂O₃)                           | Category "Alumina". The formal oxide list says "Aluminum oxide". No source.                                                                       |
| boron (B₂O₃)                                      | boron (B₂O₃)                              | Potters say "boron" for the oxide. Category "Boron sources"; formal name "Boric oxide". No source.                                                |
| potash (K₂O)                                      | show English                              | **show English**. In the safety guide "potash" is the material potassium carbonate; check which. No source.                                       |
| soda (Na₂O)                                       | show English                              | **show English**. Not soda water or soda ash. No source.                                                                                          |
| lithium (Li₂O)                                    | lithium (Li₂O)                            | Records also write "lithia". No source.                                                                                                           |
| calcium, lime (CaO)                               | calcium; lime (CaO)                       | The UI says "calcium"; frit notes say "lime". Not the fruit. No source; Native check.                                                             |
| magnesium, magnesia (MgO)                         | magnesium; magnesia (MgO)                 | The app writes "magnesium", "magnesia" and "Magnesium oxide". No source.                                                                          |
| barium (BaO), barium carbonate                    | barium (BaO), barium carbonate            | Barium oxide; its raw source barium carbonate is toxic. No source.                                                                                |
| strontium (SrO)                                   | strontium (SrO)                           | No source.                                                                                                                                        |
| zinc (ZnO), zinc oxide                            | zinc oxide (ZnO)                          | A flux grouped with RO, and the raw material that supplies it. "Calcined zinc" crawls less. No source; Native check.                              |
| lead (PbO)                                        | lead (PbO)                                | The metal, never the verb "to lead". Also the setting "Lead". No source.                                                                          |
| iron (red iron oxide, black iron oxide)           | iron (red iron oxide, black iron oxide)   | Colorant and flux: red (Fe₂O₃) and black (Fe₃O₄, older books FeO). "Crocus martis" is a red iron oxide. No source.                                |
| titanium, titania (TiO₂)                          | titanium (TiO₂)                           | Opacity, variegation, crystals. No source.                                                                                                        |
| raw materials (materials)                         | hilaw nga materyales                      | The powders a glaze is weighed from. "Materials" is also an app page and a recipe column. No source; Native check.                                |
| feldspar (spar)                                   | feldspar                                  | **show English**. "spar" is the short form in names ("Custer Spar", "potash spar"). Category "Feldspars and stones". No source.                   |
| potash feldspar, soda feldspar                    | potash feldspar; soda feldspar            | Feldspar with K₂O or Na₂O. No source.                                                                                                             |
| nepheline syenite                                 | nepheline syenite                         | **show English**. No source.                                                                                                                      |
| Cornish stone (Cornwall stone, china stone)       | Cornish stone                             | Three names for one material. "stone" is a material, not a pebble. No source.                                                                     |
| kaolin (UK: china clay)                           | kaolin                                    | **show English** for the trade term. "china" means porcelain. No source.                                                                          |
| calcined                                          | calcined                                  | Heated beforehand to drive off water or gas. No source.                                                                                           |
| ball clay                                         | ball clay                                 | **show English**. "ball" is part of the name. No source.                                                                                          |
| bentonite                                         | bentonite                                 | A very fine, swelling clay used at 1–3% to keep glaze from settling. No source.                                                                   |
| slip clay                                         | slip clay                                 | Not slip (clay in water). No source.                                                                                                              |
| whiting                                           | whiting                                   | **show English**. Calcium carbonate. Not the fish. No source.                                                                                     |
| dolomite, talc                                    | dolomite; talc                            | Both supply MgO. No source.                                                                                                                       |
| wollastonite                                      | wollastonite                              | Calcium silicate. No source.                                                                                                                      |
| flint                                             | flint                                     | **show English**. UK calcined flint pebble; US recipes: ground quartz. No source.                                                                 |
| quartz (free quartz, free silica)                 | kuwarts                                   | Crystalline silica, the mineral; "free" quartz is loose in a material. Free silica matters for dust (section 7). Native check.                    |
| frit                                              | show English                              | **show English**. Also "fritted". Kinds: base frit, boron frit, leadless frit, lead frit. No source.                                              |
| raw borates (borax, colemanite, ulexite)          | raw borates (borax, colemanite, ulexite)  | Natural or simple boron compounds. Gerstley Borate and Gillespie Borate are trade names. Borax and boric acid are reproductive toxins. No source. |
| soda ash, bone ash, wood ash                      | soda ash; bone ash; abo (wood ash)        | "abo" is ash, a Cebuano word; wood ash only is ash. No source; Native check.                                                                      |
| colorant                                          | show English                              | **show English**. Category "Colorants"; UI "Colorants and additives". No source.                                                                  |
| stain                                             | show English                              | **show English**. A factory-made, pre-fired colorant. Not a mark or dirt. No source.                                                              |
| cobalt, copper, chrome, manganese, nickel         | cobalt, copper, chrome, manganese, nickel | Colorant metals, named by the metal. "chrome" is chromium oxide, not chrome plating. No source.                                                   |
| rutile                                            | rutile                                    | Natural titanium ore, about 95% TiO₂. No source.                                                                                                  |
| opacifier                                         | show English                              | **show English**. Category "Opacifiers". No source.                                                                                               |
| zircon                                            | zircon                                    | Zirconium silicate (ZrSiO₄). Not zirconia. No source.                                                                                             |
| suspender                                         | show English                              | **show English**. Category "Suspenders". Not braces or garters. No source.                                                                        |
| refractory                                        | refractory                                | Resisting heat. No source.                                                                                                                        |
| softening point, half-sphere point (fusion, flow) | show English                              | Temperatures on frit data sheets. Use the terms frit makers' sheets use. No source.                                                               |
| substitute (stand-in, replacement)                | pulli (substitute)                        | A current material used in place of one no longer sold. Native check.                                                                             |

### 2.3 Clay, ware and firing stages

| English                         | Cebuano                       | Notes                                                                                                                          |
| ------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| clay body (body)                | luwad                         | The clay a pot is made of. "luwad" is the Filipino word for clay; Cebuano clay word not read. Native check. Not a human body.  |
| ware (pot, piece)               | palayok (pot); piyesa (piece) | Pots in general. "palayok" is the Cebuano/Visayan clay pot (kulon in Kaikki; Native check). "piyesa" is a piece. Not software. |
| functional ware                 | show English                  | Pots used for food and drink. No source.                                                                                       |
| hollowware, flatware            | show English                  | Cups, bowls, jugs; plates and saucers (FDA lead-limit classes). No source.                                                     |
| earthenware                     | show English                  | **show English**. A low-fire body that stays porous. No source. See Pitfalls.                                                  |
| stoneware                       | show English                  | **show English**. A mid- to high-fire body. No source. See Pitfalls.                                                           |
| porcelain                       | show English                  | White, kaolin-rich, high-fire body. **show English**. No source.                                                               |
| vitreous, vitrification         | show English                  | Glassy and non-porous. No source.                                                                                              |
| porous, porosity                | show English                  | Having open pores. Bisque should stay porous. No source.                                                                       |
| mature, maturity                | show English                  | A body or glaze reaching its state; not age. No source.                                                                        |
| plastic, plasticity             | show English                  | How well clay can be shaped. Not the polymer. No source.                                                                       |
| greenware                       | show English                  | **show English**. Unfired ware. Not green in colour. No source.                                                                |
| leather-hard                    | show English                  | Stiff but slightly damp. No source.                                                                                            |
| bone dry                        | show English                  | No free water left. No source.                                                                                                 |
| bisque (UK: biscuit)            | show English                  | **show English**. The first, lower firing and the strong, porous ware it makes. Not a cookie. No source.                       |
| glaze firing (UK: glost firing) | show English                  | **show English**. The firing that melts the glaze. No source.                                                                  |
| once-firing (single firing)     | show English                  | **show English**. Glazing unfired ware and firing it once. No source.                                                          |
| slip                            | slip                          | Clay suspended in water. Not underwear. No source.                                                                             |
| engobe                          | show English                  | A slip-like coating, often coloured. No source.                                                                                |
| underglaze                      | show English                  | Coloured slip or oxide decoration under a clear glaze. No source.                                                              |
| foot                            | tiil (foot of a pot)          | The base a pot stands on; kept free of glaze ("dry-footing"). Not the body part. Native check.                                 |
| low fire, mid fire, high fire   | low fire; mid fire; high fire | Firing ranges. Nouns and adjectives. No source.                                                                                |
| raku                            | raku                          | A Japanese loanword; firing with ware taken from the kiln red-hot. No source.                                                  |

### 2.4 Kilns, cones and firing

| English                                                                     | Cebuano                                            | Notes                                                                                                                                                   |
| --------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | show English                                       | Kilns by fuel. No Cebuano kiln word was found; "hurno" is Filipino and not sourced as Cebuano. Native check.                                            |
| firing, fire (verb), load                                                   | pagpaputok (firing); paputoka (fire); karga (load) | "firing" is the act of heating ware in a kiln. Not dismissing someone. No source for the Cebuano; Filipino pagpapaputok is not used here. Native check. |
| kiln shelf (shelf)                                                          | show English                                       | A refractory slab the ware stands on. No source.                                                                                                        |
| element                                                                     | show English                                       | A heating coil in an electric kiln. The Materials form uses "Elements" for chemical elements. No source.                                                |
| cone (pyrometric cone)                                                      | cone                                               | **show English** for the instrument's name. Not an ice-cream or traffic cone. Native check.                                                             |
| cone kinds                                                                  | Mga klase sa cone                                  | No source. Native check.                                                                                                                                |
| cone number, cone chart                                                     | cone number; cone chart                            | 022 to 42; a leading zero marks the cooler series, read "oh": cone 06 is cooler than cone 6. Never change the digits or the zero.                       |
| self-supporting, large and small (junior) cones, bars                       | show English                                       | Cone kinds. "junior" is the old name for small. No source.                                                                                              |
| witness cone                                                                | witness cone                                       | **show English**. No source.                                                                                                                            |
| cone pack                                                                   | cone pack                                          | **show English**. Three witness cones set together. No source.                                                                                          |
| guide cone, firing cone, guard cone                                         | show English                                       | In a cone pack: one number cooler than the target; the target; one hotter. No source. See Cones in section 1.                                           |
| heatwork                                                                    | show English                                       | **show English**. The combined effect of temperature and time. No source.                                                                               |
| heating rate (rate, climb), peak                                            | rate; peak                                         | Degrees per hour. Cone chart columns "Slow", "Medium", "Fast". Native check.                                                                            |
| ramp                                                                        | show English                                       | **show English**. Firing-log field "Ramp". No source.                                                                                                   |
| hold (soak)                                                                 | show English                                       | **show English**. "soak" is the same thing, not soaking in water. No source.                                                                            |
| schedule (firing schedule, program, preset, segment)                        | iskedyul (schedule)                                | The plan of a firing. Preset names ("Slow Bisque", "Fast Glaze") stay as on the controller. Native check.                                               |
| controller                                                                  | controller                                         | An electronic unit that fires the kiln through a schedule. No source.                                                                                   |
| cone offset (offset)                                                        | show English                                       | A controller setting. No source.                                                                                                                        |
| kiln sitter (Kiln-Sitter, sitter)                                           | show English                                       | **show English**. "Kiln-Sitter" is Dawson's trademark. Not a babysitter. No source.                                                                     |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | show English                                       | The parts of a kiln sitter. Follow a local kiln-sitter manual where one exists.                                                                         |
| limit timer                                                                 | show English                                       | A clock on a kiln sitter. No source.                                                                                                                    |
| infinite switch (Off, Low, Medium, High)                                    | show English                                       | Switch positions are labels. No source.                                                                                                                 |
| pyrometer, thermocouple                                                     | show English                                       | A temperature gauge; the heat probe (type K). No source.                                                                                                |
| peephole (spy hole)                                                         | show English                                       | A small hole through the kiln wall. No source.                                                                                                          |
| vent, downdraft vent, hood vent                                             | vent                                               | A fan unit that draws fumes out of the kiln. Also the verb. Native check.                                                                               |
| candling (preheat)                                                          | show English                                       | **show English**. Holding the kiln at a low temperature until the last moisture leaves the ware. No source.                                             |
| burnout                                                                     | show English                                       | Burning off carbon and organic matter early in the firing. No source.                                                                                   |
| red heat, dull red                                                          | show English                                       | The kiln's visible glow. No source.                                                                                                                     |
| quartz inversion                                                            | show English                                       | **show English**. The sudden change in size of silica at 573 °C. No source.                                                                             |
| oxidation                                                                   | show English                                       | **show English**. Firing with plenty of oxygen. No source.                                                                                              |
| reduction                                                                   | show English                                       | **show English**. Firing with the oxygen restricted. Not a decrease. No source.                                                                         |
| atmosphere                                                                  | atmosphere                                         | The gases in the kiln. Firing-log field "Atmosphere". Native check.                                                                                     |
| drop-and-hold                                                               | show English                                       | **show English**. Firing to the top, cooling by about 56 °C and holding. No source.                                                                     |
| slow cooling (slow cool)                                                    | show English                                       | Cooling at a set rate under the controller. No source.                                                                                                  |
| underfired, overfired                                                       | underfired; overfired                              | Given less, or more, heatwork than intended. No source.                                                                                                 |
| kiln wash                                                                   | kiln wash                                          | A heat-resisting coating for shelves. Not washing. No source.                                                                                           |
| stilt                                                                       | show English                                       | A small stand with points. No source.                                                                                                                   |
| cookie                                                                      | show English                                       | A disc of bisque set under a pot to catch drips. Not a biscuit. No source.                                                                              |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | show English                                       | Other heatwork indicators; names are not translated; "rings" and "bars" are. No source.                                                                 |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | show English                                       | Firing-log fields for fuel kilns. Short column labels. No source.                                                                                       |
| Ox Probe                                                                    | show English                                       | Firing-log field: an oxygen probe. No source.                                                                                                           |
| Draw Tile                                                                   | show English                                       | Firing-log field: a test piece pulled from the kiln. No source.                                                                                         |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | show English                                       | Firing-log fields. No source.                                                                                                                           |
| Salt, Soda, Sawdust                                                         | show English                                       | Firing-log fields. "Soda" here is not Na₂O. No source.                                                                                                  |
| Ring {n}                                                                    | show English                                       | Firing-log field; the sources do not say what it is. Ask before translating. Keep the English.                                                          |

### 2.5 Defects and glaze fit

| English                     | Cebuano                  | Notes                                                                                                         |
| --------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| glaze fit (fit)             | show English             | **show English**. How well glaze and body expansion match. No source.                                         |
| defect                      | depekto                  | A fault in the fired glaze. Native check.                                                                     |
| crazing (craze)             | show English             | **show English**. A network of fine cracks. No source.                                                        |
| crackle                     | show English             | Crazing made on purpose, as in raku. No source.                                                               |
| shivering                   | show English             | **show English**. Glaze flaking off rims because it is over-compressed. No source.                            |
| crawling (crawl)            | show English             | **show English**. Glaze pulling back into beads. The home-safety guide uses "crawling" for babies. No source. |
| pinholing (pinholes)        | show English             | **show English**. Small holes where gas escaped. No source.                                                   |
| blistering (blisters)       | show English             | Sharp-edged craters from bursting bubbles. No source.                                                         |
| running (run, runny)        | show English             | Glaze flowing down the pot in the firing. No source.                                                          |
| devitrification             | show English             | **show English**. Crystals growing out of the glass. No source.                                               |
| dunting                     | show English             | **show English**. Cracks from cooling or heating stress. No source.                                           |
| leaching (leach, leachable) | show English             | **show English**. Metals dissolving out of a fired glaze. Not the leech. No source.                           |
| specks                      | show English             | Dark spots from coarse particles. No source.                                                                  |
| milky, clouding             | show English             | A glaze turning cloudy. No source.                                                                            |
| dry, chalky                 | show English             | A rough, dull surface. No source.                                                                             |
| breaks (over edges)         | show English             | A glaze changing colour where it thins over edges. Not breaking apart. No source.                             |
| flashing (flash)            | show English             | Volatile copper or chrome depositing colour on nearby ware. Not a camera flash. No source.                    |
| thermal shock               | show English             | Cracking from a sudden change of temperature. No source.                                                      |
| glaze fit and defects       | Glaze fit ug mga depekto | Heading. No source. Native check.                                                                             |

### 2.6 Making and applying glaze

| English                                | Cebuano                      | Notes                                                                                                                                       |
| -------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| batch                                  | batch                        | An amount of glaze mixed at one time; also a supplier's production run. App labels: "Scale to a batch", "Batch weight". No source.          |
| batch recipe                           | batch recipe                 | A glaze's raw materials by weight, usually adding up to 100. No source.                                                                     |
| base (base glaze), on top              | show English                 | The recipe without colorants and additives. UI "on top of the base", "% of base". No source.                                                |
| percent, parts (parts by weight)       | porsiyento; bahin            | Ways to give amounts; only the proportions matter. UI units "% of base", "parts", "grams". Native check.                                    |
| scale (weighing)                       | timbangan                    | A weighing instrument. A different word from scaling a recipe. Native check.                                                                |
| tare                                   | show English                 | Setting the scale to zero. No source.                                                                                                       |
| slurry                                 | show English                 | **show English**. Glaze powder mixed with water. No source.                                                                                 |
| slake                                  | show English                 | Letting powder soak in water without stirring. Not quenching thirst. No source.                                                             |
| sieve (UK also: lawn)                  | salaan                       | A mesh screen in a frame. Native check.                                                                                                     |
| mesh                                   | mesh                         | The fineness of a sieve or powder. Mesh numbers are never translated.                                                                       |
| specific gravity (SG)                  | show English                 | **show English**. No Cebuano word for specific gravity read. Setting option "Specific gravity"; shown as "SG 1.45". Never density in kg/m³. |
| pint weight                            | show English                 | The ounces in an imperial pint of slurry. No source.                                                                                        |
| degrees Baumé (°Bé), hydrometer        | show English                 | A density scale; the float that reads it. No source.                                                                                        |
| density (glaze density)                | show English                 | How much powder is in the slurry, given as SG, Baumé or pint weight. No source.                                                             |
| thixotropy (thixotropic, gelled)       | show English                 | **show English**. Flowing when stirred, setting when still. No source.                                                                      |
| flocculant (flocculate)                | show English                 | **show English**. An additive that gels a slurry slightly. No source.                                                                       |
| deflocculant                           | show English                 | **show English**. An additive that thins a slurry. No source.                                                                               |
| Epsom salts                            | Epsom salts                  | Magnesium sulfate, the usual flocculant. No source.                                                                                         |
| CMC gum (gum, binder, brushing medium) | CMC gum                      | Carboxymethyl cellulose. "CMC" is kept. No source.                                                                                          |
| suspension, settle, hard-panning       | show English                 | Particles held up in the water; sinking; a hard layer at the bottom. No source.                                                             |
| dipping, pouring, brushing, spraying   | show English                 | Ways to put glaze on. "dip time", "single dip", "double dip". No source.                                                                    |
| coat (coating)                         | coat                         | A layer of glaze on the pot. Not a garment. Native check.                                                                                   |
| wax resist                             | show English                 | **show English**. Wax painted where glaze must not go. No source.                                                                           |
| test tile                              | show English                 | **show English**. A small piece of the clay you use. No source.                                                                             |
| plaque                                 | **show English**. No source. | Kept in English. No source.                                                                                                                 |
| pat of clay                            | **show English**. No source. | Kept in English. No source.                                                                                                                 |
| line blend                             | show English                 | **show English**. A row of tests stepping one ingredient. No source.                                                                        |
| triaxial blend                         | triaxial blend               | Tests mixing three ends, on a triangle. No source.                                                                                          |
| lot number                             | lot number                   | A sack's batch code from the supplier. No source.                                                                                           |
| technical data sheet (TDS)             | technical data sheet (TDS)   | The supplier's sheet giving a material's chemical analysis. Not the safety data sheet. No source.                                           |

### 2.7 Health and safety

| English                                                | Cebuano                                                                | Notes                                                                                                                                       |
| ------------------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| dust                                                   | abog                                                                   | Fine powder in the air. "abog" is the Cebuano word for dust (Native check; not in a source read). The main long-term hazard.                |
| respirable crystalline silica (RCS)                    | show English                                                           | **show English**. Use the term of the local regulator (DOLE's Rule 1070 is read in English). Native check.                                  |
| crystalline silica, amorphous silica, cristobalite     | show English                                                           | Silica in crystal form (the hazard), in glassy form, and cristobalite. No source.                                                           |
| silicosis, COPD                                        | show English                                                           | A serious lung disease from silica dust. No source.                                                                                         |
| exposure limit, action level                           | show English                                                           | The most of a substance a worker may breathe, averaged over 8 hours. Legal terms: use the regulator's wording (DOLE). No Cebuano text read. |
| respirator                                             | show English                                                           | **show English**. A mask certified to filter fine particles. Not a hospital ventilator. No source.                                          |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                          | Respirator classes. Never translated.                                                                                                       |
| half mask, powered respirator (PAPR)                   | show English                                                           | A reusable mask, or a hood with a fan. No source.                                                                                           |
| fit test                                               | show English                                                           | A check that a mask seals on a face. No source.                                                                                             |
| HEPA vacuum (dust Class M)                             | HEPA vacuum (dust Class M)                                             | "HEPA" and "Class M" are kept. No source.                                                                                                   |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | show English                                                           | Cleaning with water so dust stays down; sweeping dry raises it. No source.                                                                  |
| local exhaust ventilation (LEV)                        | show English                                                           | **show English**. A hood with a fan that catches dust where it is made. No source.                                                          |
| make-up air                                            | show English                                                           | Fresh air that replaces what a fan removes. No source.                                                                                      |
| spray booth (water-backed booth), overspray            | show English                                                           | A ventilated enclosure for spraying glaze. No source.                                                                                       |
| fumes (kiln fumes)                                     | show English                                                           | Gases and vapours a firing gives off. No source.                                                                                            |
| carbon monoxide (CO), CO alarm                         | carbon monoxide (CO); CO alarm                                         | A poisonous gas you cannot see or smell. No source.                                                                                         |
| metal fume fever, manganism                            | show English                                                           | A flu-like illness from metal fumes; an illness from manganese. No source.                                                                  |
| safety data sheet (SDS; older: MSDS)                   | safety data sheet (SDS)                                                | Use the legal local name and abbreviation: the DOLE rules, read in English. Native check.                                                   |
| GHS, pictogram, signal word, hazard statement          | show English                                                           | The labelling scheme. Codes are kept. No Cebuano text read.                                                                                 |
| Not classified                                         | show English                                                           | An SDS saying no hazard class applies. Not "harmless". No source.                                                                           |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | show English                                                           | The cancer agency's classes. No source.                                                                                                     |
| toxic, harmful                                         | show English                                                           | Two different hazard levels. Keep them distinct. No source.                                                                                 |
| soluble, insoluble, slightly soluble                   | show English                                                           | Dissolving in water, or not. No source.                                                                                                     |
| swallow (ingestion), breathe in (inhalation)           | lunok (swallow); ginhawaan (breathe in)                                | How a material gets into the body. The guides prefer the plain words. Native check.                                                         |
| acute, chronic                                         | show English                                                           | Harm from one dose; from many small doses over time. No source.                                                                             |
| poison centre (poison line, poison control)            | National Poison Management and Control Center (UP-PGH), (02) 8524 1078 | Service named as published (UP-PGH Citizen's Charter). Emergency: 911. US spelling "poison center" in the guides.                           |
| blood lead test, blood lead reference value            | show English                                                           | A blood test for lead. No source.                                                                                                           |
| lead-free (leadless)                                   | show English                                                           | Containing no lead. Not the same as food safe. No source.                                                                                   |
| food safe (food-safe)                                  | show English                                                           | In law: releasing less lead and cadmium than the limits. No Philippine food-contact rule confirmed (`lib/regions/food.js`). No source.      |
| food safety                                            | Kaluwasan sa pagkaon                                                   | No source. Native check.                                                                                                                    |
| leach test (laboratory leach test, metal release test) | show English                                                           | A laboratory acid soak of the fired piece. Standard codes are kept. No source.                                                              |
| liner glaze                                            | show English                                                           | **show English**. A stable glaze for surfaces that touch food. No source.                                                                   |
| contact dermatitis, barrier cream                      | show English                                                           | Red, sore, cracked skin; a cream that is not a glove. No source.                                                                            |
| infrared (IR), IR-rated welding glasses, shade 3       | show English                                                           | Heat radiation you cannot see; glasses rated to block it. No source.                                                                        |
| combustible, clearance, dedicated circuit              | show English                                                           | Anything that can burn; the distance to keep from it; a circuit that powers nothing else. No source.                                        |

### 2.8 The app's own words

| English                                                                                | Cebuano                                          | Notes                                                                                                                       |
| -------------------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| recipe (Recipes)                                                                       | resipe (Mga resipe)                              | A glaze's materials and amounts; the app's main record. Native check.                                                       |
| studio notebook (notebook)                                                             | notebook                                         | The app as one place for recipes, materials, notes and firing logs. Native check.                                           |
| material (Materials)                                                                   | materyales (Mga materyales)                      | A raw material in a recipe; the page for entering your own. Native check.                                                   |
| My materials                                                                           | Akong materyales                                 | Materials you entered yourself. Native check.                                                                               |
| Standard (standard materials)                                                          | Standard                                         | The built-in list of materials and additives. Tab "Standard ({count})". Native check.                                       |
| library                                                                                | library                                          | The built-in list of standard materials. Not a book library. Native check.                                                  |
| additive (Additives)                                                                   | additive (Mga additive)                          | A colorant, opacifier or suspender added on top of a recipe's base. Native check.                                           |
| amount (Amount)                                                                        | gidaghanon (Amount)                              | The number entered for a material, in any unit. Column "Amount"; "Enter an amount (0 is fine)." Native check.               |
| Share                                                                                  | Share                                            | Column: each material's percent of the batch. Not sharing with others. Native check.                                        |
| To percent, To parts, Scale to a batch, Scale                                          | To percent; To parts; Scale to a batch; Scale    | Buttons that rescale every amount. "Scale" here is resizing, not the weighing scale. Native check.                          |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | show English                                     | The print page's batch labels. "Just a batch list: what to weigh, with boxes to tick." Native check.                        |
| Unity formula (Unity)                                                                  | Unity formula (Unity)                            | The recipe's unity molecular formula panel. Native check.                                                                   |
| Wildcards                                                                              | Wildcards                                        | The unity-formula column for oxides outside fluxes, stabilizers and glass formers. Not jokers.                              |
| Compare                                                                                | Compare                                          | Lines up two recipes' unity formulas oxide by oxide. "Compare two recipes", "First recipe", "Second recipe".                |
| Save, Save and add next recipe, Save as a copy, Print                                  | I-save; I-print                                  | Saving and printing a recipe. Focus-verb buttons. Native check.                                                             |
| swap (Try modern materials and compare, Undo the swap)                                 | swap                                             | Replacing materials no longer made with what is sold now, one for one, as a new recipe. Native check.                       |
| like for like, gram for gram, one for one, pound for pound                             | show English                                     | A swap that needs no change of amount. Idioms: translate the sense. Native check.                                           |
| Suggest amounts and compare                                                            | show English                                     | Works the amounts out again to bring the unity formula back. No source.                                                     |
| Replace lead (Replace lead and compare)                                                | Replace lead                                     | Rebuilds a lead recipe without lead. Native check.                                                                          |
| Match with what I have (Match and compare)                                             | show English                                     | Makes the recipe again from your materials on hand. No source.                                                              |
| materials on hand (the shelf)                                                          | show English                                     | Your saved list of the materials you have. "shelf" is a figure of speech here. No source.                                   |
| Materials to try, Must use                                                             | Materials to try; Must use                       | Extra materials offered to a match; the tick that keeps one in. Native check.                                               |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | show English                                     | Buttons and heading in the report on a new recipe. No source.                                                               |
| Discontinued, Hard to get, Historical                                                  | show English                                     | Material status labels. "Discontinued {year}", "Hard to get since {year}". No source.                                       |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | show English                                     | Labels in a material's details. No source.                                                                                  |
| Kind (All kinds)                                                                       | Kind (All kinds)                                 | The material category filter. Native check.                                                                                 |
| Sold in, Where you work                                                                | show English                                     | Where a material is sold; the region setting. See 2.9.                                                                      |
| Firing logs (firing record)                                                            | mga log sa pagpaputok                            | Records of each firing, with columns you choose. "Title of Firing:", "Record the Firing". Native check.                     |
| field, row                                                                             | field; row                                       | A column added to the firing table; one line of readings. A data field, not a meadow. Native check.                         |
| trial (Your trial, Try it now, Discard trial)                                          | trial                                            | Using the app without an account for 14 days. The app says "trial", never "guest". Native check.                            |
| Typing amounts                                                                         | show English                                     | Setting for the decimal mark: "A comma or a point for decimals", "A comma for decimals", "A point for decimals". No source. |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | show English                                     | Setting: whether guides and tools speak in cones or temperatures. No source.                                                |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | show English                                     | Setting: how the guides give glaze thickness. No source.                                                                    |
| Light or dark, Colors                                                                  | show English                                     | Theme setting; button colours named for glazes: Tenmoku rust, Celadon green, Cobalt blue. No source.                        |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | show English                                     | Settings for printed batches. No source.                                                                                    |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Lead (Off, On, Turn lead on, Keep it off)        | Setting: whether materials with lead can be added or suggested. The metal. Native check.                                    |
| English terms (Show the English after key terms)                                       | English terms (Show the English after key terms) | Setting that shows the English in brackets after the terms marked "show English" here. Native check.                        |
| Translation notice (About this translation, Suggest a correction, Read the English)    | show English                                     | The note at the top of translated pages. Native check.                                                                      |
| Trash                                                                                  | Trash                                            | A page for removed records, not built yet.                                                                                  |
| Remove (Yes, remove), Delete my account                                                | Remove (Yes, remove); Delete my account          | Taking a record out; deleting the whole account. "This can't be undone." Native check.                                      |
| Sources                                                                                | Mga tinubdan                                     | Heading. No source. Native check.                                                                                           |
| permanent labels                                                                       | Permanenteng label                               | No source. Native check.                                                                                                    |
| advice                                                                                 | tambag                                           | No source. Native check.                                                                                                    |
| passkey                                                                                | **show English**. No source.                     | Kept in English. No source.                                                                                                 |
| two-step sign-in                                                                       | **show English**. No source.                     | Kept in English. No source.                                                                                                 |

### 2.9 Where the potter works

Terms of the region parts of the guides (shops, the silica limit, food-contact rules, materials sold nearby). Names of shops, laws and agencies stay as they are written there. Cebuano has no case endings, so a country or region name in a list takes the label before it with "sa": "Mga shop sa {region}" (never call {region} a country: Hong Kong is a region). No Cebuano source read for any of these labels: Native check throughout.

| English                                                    | Cebuano                                                                       | Where                           |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------- |
| Shops in (the label before a list of countries)            | Mga shop sa: (never "sa {region}" as a country name)                          | guides: shops.shopsIn           |
| raw glaze materials (what a shop sells)                    | hilaw nga materyales sa glaze                                                 | guides: shops.what.materials    |
| ready-made glazes                                          | andam nga glaze                                                               | guides: shops.what.glazes       |
| Packs seen                                                 | Mga pakete nga nakita                                                         | guides: shops.packs             |
| A binding limit.                                           | Gipugos nga limitasyon.                                                       | guides: silica.kind.binding     |
| An indicative limit: a guide value, not a legal ceiling.   | Giya nga limitasyon: usa ka bili sa giya, dili legal nga taas nga limitasyon. | guides: silica.kind.indicative  |
| An assessment criterion, not a binding limit. (Germany)    | show English (no Philippine equivalent)                                       | guides: silica.kind.assessment  |
| action level (US)                                          | action level                                                                  | guides: silica.actionLevel      |
| quartz and cristobalite                                    | kuwarts ug cristobalite                                                       | guides: silica.both             |
| The national body for safety at work: <link>{name}</link>. | Nasudnong ahensya sa kaluwasan sa trabaho: <link>{name}</link>.               | guides: silica.agency           |
| Kind of piece (food-contact rules)                         | show English (no Philippine food-contact rule confirmed)                      | guides: food.article            |
| pieces that cannot be filled, or no deeper than 25 mm      | show English                                                                  | guides: food.category.flat      |
| other pieces that can be filled                            | show English                                                                  | guides: food.category.fillable  |
| cooking ware                                               | show English                                                                  | guides: food.category.auCooking |

Note on the Philippine rows: the silica figure and the DOLE rule are in `lib/regions/workplace.js` (checked 2026-10-19); the word "binding" is not read in Cebuano and is kept as a Native check row.

Rows a Cebuano potter should check first: **glaze** (show English kept, or a word from studios); **kiln**; **cone** wording ("usa ka numero nga mas init"); **pagpaputok** and **karga**; the button forms (I-save, I-print, Kanselahon, Papason); **the guide word "Giya" against "manwal"**; **abog** for dust; the wording of the legal limits (section 2.9); and the register itself.

## 3. Never translated

From terms.md, unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#". "mesh" itself stays too.
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm. Inches and feet take the language's word where one is read; none was read for Cebuano, so the English is kept.
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, the numbers of Directives 84/500 and (EU) 2017/2398 (their names kept in English, as no Cebuano text exists), CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" as an abbreviation, beside the local name; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics and the other suppliers named; Tahanan Pottery and Odangputik Pottery (shop names as printed); the poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}` and the rest, and `<b>`, `<settings>` and other tags.

Added for Cebuano:

- **Glazecalc** keeps its spelling and takes no endings; put a generic noun beside it ("ang Glazecalc", "sa Glazecalc").
- **Philippine agencies and services:** DOLE (Rule 1070, Table 8a), the Department of Health, the National Poison Management and Control Center (UP-PGH), the 911 emergency number, DILG.
- **Shops:** Tahanan Pottery and Odangputik Pottery, as printed.

## Words that look alike across languages but are traps

- **clay**: Filipino and Cebuano "luwad" means clay, but "lapok" and "lunok" are mud and swallow; keep the clay word for the body only.
- **palayok**: a clay pot in Tagalog and Visayan, not an earthenware body or a glaze.
- **hurno**: an oven in Filipino; not sourced as a Cebuano kiln word here.
- **glaze**: Polish _glazura_ is wall tile; a glaze is _szkliwo_. In Cebuano, keep the English glaze.
- **biscuit**: once-fired, unglazed ware, not a sweet biscuit.
- **soda**: in German and Polish _Soda_ is sodium carbonate; potters' "soda" is the oxide Na₂O.
- **silica**: the oxide SiO₂, not the element silicon and not silicone, the rubber.
- **respirator**: Spanish and Portuguese _respirador_ also means a hospital ventilator; make the mask sense clear.
- **china clay**: "china" is porcelain, not the country.
