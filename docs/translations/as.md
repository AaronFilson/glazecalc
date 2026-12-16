# অসমীয়া: style sheet and glossary

For translating Glazecalc into Assamese (`as`), standard written Assamese for potters in Assam and elsewhere in India. Read
[README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Assamese message
and guide follows this page: one Assamese word for one thing. **This page is a first draft with few sourced terms.** The
sources available when it was written (2026-11-27) were thin: the Assamese pages of the pottery trade, the Assamese-medium
textbooks and the Assamese Wikipedia were not read in full, and no Assamese glaze, kiln or chemistry glossary was found
in print or online. So the Assamese column is "show English" wherever no Assamese source was found (the English term is
shown in brackets, as Settings allows), rather than a guessed Assamese word. Those rows are for an Assamese potter to
check, and the owner should decide whether to translate them at all before the language goes live (see "Choices for the
owner and a native potter").

Main sources, cited below by short name:

- **Assam Gov**: the Government of Assam's industries pages on the state's crafts, [industriescom.assam.gov.in/node/90752](https://industriescom.assam.gov.in/node/90752),
  which describe pottery as an age-old craft of the plain districts, carried on by the Kumar and Hira communities. Read as a
  search result on 2026-11-27, not opened in full.
- **ATPPC**: the Assam Textbook Production and Publication Corporation, [textbookcorporation.assam.gov.in](https://textbookcorporation.assam.gov.in/),
  publisher of the Assamese-medium school textbooks (Ka-sreni to class VIII, and the higher classes). Read as a search result on
  2026-11-27; no chemistry glossary was found on it.
- **CSTT**: the Commission for Scientific and Technical Terminology, [English-Assamese Learner's Glossary (Maths and CSc)](https://www.cstt.education.gov.in/sites/default/files/chemistry-learners-glossary-ped-920.pdf),
  listed in a search result on 2026-11-27. Its status is unconfirmed and it was not opened: a lead, not a source for any row yet.
- **Hemkosh**: Hemchandra Barua's Assamese Dictionary (Hemkosh), named as a source; not read for this draft.
- **as.wikipedia**: the Assamese Wikipedia, [as.wikipedia.org](https://as.wikipedia.org/), whose pottery-related article was not found; the domain
  was listed in a search result on 2026-11-27.
- **Arts of Assam**: the English Wikipedia's [Arts of Assam](https://en.wikipedia.org/wiki/Arts_of_Assam), read as a search result on
  2026-11-27, which describes the Kumar and Hira potters' tradition (no Assamese terms).
- **Shops**: Bhoomi Pottery, Clay Station and Sara, as lib/regions lists them (2026-10-19, read from the repository, not
  re-read for this draft): the names printed on their bags are in English, so the glossary's shop column is English.
- **OSH Code**: the Occupational Safety, Health and Working Conditions Code, 2020, [PRS India's copy](https://prsindia.org/files/bills_acts/acts_parliament/2020/Occupational%20Safety,%20Health%20And%20Working%20Conditions%20Code,%202020.pdf)
  (s.88, as lib/regions/safety.js cites it). Its Assamese text was not found.
- **NPIC** and **112**: AIIMS's National Poisons Information Centre and the national emergency number, as lib/regions/safety.js has them.

Not reached: IATE (no Assamese); the Microsoft, Google and Apple Assamese style guides (none found for this draft); Hemkosh
(named, not read); the Assamese Wikipedia's chemistry articles (not found). Each row's Notes say which source, if any, it
rests on.

## 1. Style sheet

### Register

Formal, met by leaving the reader unnamed, as Hindi, Odia and Bengali do. Assamese writes the second person in three
forms: তুমি (familiar), আপুনি (polite) and তই (intimate, never used here). Glazecalc uses the impersonal side of that practice:

- **Commands** (buttons, menu items, links that do something): the **imperative**, verb first, no pronoun, in the polite
  form, not the familiar form and not a noun. The polite imperative of the verb is the form the translators use (for
  example, for Save, Print and Compare); the exact verbs are **Native check**, since no Assamese software style guide was
  read for this draft.
- **Instructions** in guides and help: the polite imperative, no pronoun, never the familiar তুমি. A "never" in the English
  stays a "never" in the Assamese, and a warning keeps its force.
- **Error messages**: impersonal where Assamese software writes them so, and the English's "cannot" kept as a negative.

No example sentence is given here: an example of a button, an error, a notice and a guide sentence is written by the
translator and checked by a native potter, since none was sourced for this draft.

### Buttons, menus, headings, labels and tabs

Buttons and menus are the polite imperative (above). Headings are noun phrases, as in English, not sentences. Tabs are
nouns. Labels that are field names are nouns with no verb. The app's own feature names (section 1.9) are not translated
unless the glossary gives a word.

### Capitalisation

Assamese has no letter case: no capitals in Assamese text. Latin words inside Assamese text are written as the English
writes them: the trade names, the units (g, kg, °C), the formulas (SiO₂, Al₂O₃), the cone names (Orton, SK, Seger), and
the Latin letters of the cone numbers themselves. Headings take no capitals of their own, since the script has none.

### Script and spelling

Assamese is written in Bengali-Assamese script with two letters Bengali lacks: **ৰ** (ra, U+09F0) and **ৱ** (wa, U+09F1).
Where Bengali writes র or ও/ব in an Assamese word, Assamese writes ৰ or ৱ: the Assamese forms are kept, never Bengali
spellings copied from docs/translations/bn.md, where the two scripts' words differ.

- Letters in the NFC form (composed), as the other scripts: ড় (U+09DC) and ঢ় (U+09DD) written as the base letter and
  a nukta (U+09BC), which is their NFC form.
- The virama (্) and the conjuncts as Assamese writes them.
- No ZWJ or ZWNJ (the check asks).
- Never text pasted from an old non-Unicode Assamese font: it looks like Assamese and is not.
- Latin units, formulas and trade names kept as the English writes them.

### Punctuation

The Latin full stop "." ends a sentence, as the owner chose for the Indian languages (Hindi, Odia and the others), not
the danda ।. The comma, question mark and colon are as in English. **Native check and owner's choice:** Bengali's danda is the
Assamese reader's expectation too; the owner may decide the sentence end for Assamese (see "The owner's choices and a native potter's check").
Quotation marks are the English's own, as the other Indian languages do. Dashes and spaces: as English.

### Numbers in the translation files

- The digits 0 to 9 only, never Assamese digits (০১২), which the numbers check does not read: the app shows the Assamese digits itself (see "Text digits" under the owner's choices).
- The decimal point (1.5) and the English's figures as it writes them (12,500; 1222 °C ungrouped). The app groups numbers the
  Indian way (12,34,567.5), as CLDR writes Assamese (checked with Intl in Node: ১২,৩৪,৫৬৭.৫ in Assamese digits).
- 5% with no space; units as the English's symbols (10 g, 1222 °C). Inches and feet as the words with the metric figure in
  brackets as the English gives it.
- লাখ or কোটি are never written for a figure the English lacks.
- A number the English writes as a word stays a word.
- Dates: the Gregorian calendar only (the app writes Gregorian dates). Times on the 24-hour clock (20:00), or with the
  Assamese words পুৱা, দুপৰীয়া, সন্ধিয়া or ৰাতি with a 12-hour figure (ৰাতি ৮ বজাত). The Assamese (Bohag) calendar and
  the Shaka year are never written.

### Plural forms

CLDR gives Assamese two forms: `one` and `other`. **`one` covers 0 as well as 1** (checked with Intl.PluralRules('as') in
Node: 0 and 1 both select `one`), as in Hindi and Bengali, so the `one` form must read right for 0 and keeps `#` where the
English has it. Every plural message has the forms the check asks for, and `=0` stays where the English has it. Give each
form with a glaze word: the count with the noun, and how a loanword takes a count. **Native check** for each plural.

### Placeholders and names

Assamese joins its case endings to the word (-ত, -লৈ, -ৰ, -ৰ পৰা), and a placeholder ({name}, {region}, {library}) takes no
ending: say how to build a sentence around it so it reads with any value (a generic noun in the needed case beside it, or
a label form). {region} is a country's or region's name in the page's language, from the browser's own names: never call it
a country. Trade names cannot take case endings.

### Cones

Orton cones are named Orton wherever the English says Orton (the trade name in Latin letters, beside the potters' word for a
cone). SK cones are SK with the number as printed. Seger only where the English says Seger (the firing guide's older
European cones), and the Seger formula (the unity molecular formula, UMF) never names a cone. Never give an SK number for an
Orton number or the reverse, nor any equivalence. "One number hotter" and "one number cooler" are never "higher" or
"lower"; **no source for the Assamese wording**, so it is a native-check row.

### The unity formula

The unity molecular formula (UMF) is named by its English initials, with the Assamese explanation after it at its first use
in each part. Its formula is never translated. "Unity" in the formula sense is the English word shown in brackets.

### Gender-neutral wording

Assamese does not mark gender on the second person in the forms used here, so the imperative and the polite form need no
gender choice. Where a noun or adjective of the potter's own gender would show, use the neutral form.

### The reader in the guides

The guides address the reader in the polite imperative, as the buttons do. The guides' sections are headed as noun phrases.
Where a guide writes "you" for the reader's own action, the Assamese keeps the imperative and drops the pronoun, as Hindi and
Odia do.

### The app's feature names

Feature names of the app are shown in English, in brackets at first use, unless the glossary gives an Assamese word with a
source. The names of the app's five guides are the guide titles' word, which is used in every link, page title and list. The
word for a kiln's own manual is a different word from the one for a guide, so a reader never confuses them. **No source:**
both words are native-check rows.

### Law in India

Name the Indian law in its own Assamese text where one exists (the Official Languages Wing's Assamese versions of Union
Acts; the Assam Gazette's Assamese texts), with the English's number kept. Where the English names EU law (Directive 84/500/EEC,
CLP) there is no official Assamese text: describe it plainly with the number kept. The Occupational Safety, Health and Working
Conditions Code, 2020 leaves the exposure limit to each state (its s.88); the app says no national limit is confirmed (lib/regions/safety.js),
and the Assamese text says the same. Respirable dust, crystalline silica and silicosis in the words the Indian texts use.

### Pitfalls

Each is settled here, with the choice:

- **glaze vs enamel, varnish and paint**: glaze (the glass coat on a pot) has its own row; enamel and varnish are different
  rows; never one for the other.
- **frit vs flux**: a frit is a fused, ground glass; a flux is the oxide that lowers the melting point. Two words, never one.
- **kiln vs oven or furnace**: a kiln fires ceramics; an oven is for food; a furnace is industrial. Different words.
- **bisque firing vs raw (unfired) ware**: the first firing vs the unfired clay.
- **earthenware, terracotta, stoneware and porcelain**, and "china clay", which may mean porcelain or kaolin: keep apart.
- **the material vs the oxide**: silica (the material) vs silicon vs silicone; the oxide SiO₂ is never a word for silicon.
- **whiting (calcium carbonate) vs lime and chalk**: three words.
- **boron vs borax vs boric acid**: three materials.
- **soda and potash as oxides vs soda ash and potassium carbonate**: the oxide is the symbol form; the material is the trade name.
- **a respirator vs a ventilator vs ventilation**: three words.
- **the app's guides vs a kiln's manual**: two different words (above).
- **soluble vs melting**: "soluble" is not "melting"; a lead frit's low solubility must never read as a low melting point.
  **No source** for either Assamese word: both are native-check rows, shown in English until checked.
- **turn off** is a verb that cannot read as "choose".
- **should, must and may**: keep them apart in safety text; "must be tested" means the test must be done, not passed; "some"
  is not "a little".
- **specific gravity**: relative density (a ratio with no units), never density in g/cm³ or a litre weight (section 2.4).
- **Ring {n}** in a firing log is the reading of a pyrometric ring, not a jewellery ring.
- **calcium borate frit** is a frit of calcium and boron, not a calcium borosilicate. **Fusion** on a data sheet is a melting
  point, not nuclear fusion.

### Search terms

The app's search terms are the Assamese words of the glossary that a potter would type. Where a row is "show English", the
search term is the English word; the search box takes both.

### The owner's choices and a native potter's check

- **Sentence end**: the Latin full stop (as the other Indian languages) or the danda (।) as Bengali writes it. **Owner's choice.**
- **Text digits**: CLDR's default digits for Assamese are the Bengali-Assamese ones (০–৯). The app therefore shows Assamese readers those digits, and sets `textDigits` in lib/regions/languages.js and `as` in lib/regions/index.js, as Bengali does, so that no page mixes the two; the translations still write 0–9. Whether to keep this is **the owner's choice**, to decide before the language goes live.
- **Loanwords**: the potters' English loanwords first (গ্লেজ, ফ্ৰিট, কিল্ন, বিস্ক), with the Assamese term in brackets where
  one is found, as for the other Indian languages. Most Assamese rows have no source, so the English shows: the owner
  decides whether an Assamese potter should check each row before the language goes live.
- **Whether to go live**: the language is `live: false` in lib/regions/languages.js. It goes live only after a full translation,
  review and back-translation, and the owner's decision.

## 2. Glossary

Each row gives the Assamese word, or "show English" where no Assamese source was found. The Notes say what each row rests
on. Rows that are the app's own words are in 2.8 and 2.9; "show English" is the choice for an unsourced term, never a guess.

### 2.1 Glaze and its chemistry

| English                                      | Assamese     | Notes                                                                                |
| -------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| glaze                                        | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| glass former                                 | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| flux                                         | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| stabilizer                                   | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| oxide                                        | show English | No Assamese source found; a native potter to check                                   |
| R₂O and RO                                   | show English | No Assamese source found; a native potter to check                                   |
| alkali, alkaline                             | show English | No Assamese source found; a native potter to check                                   |
| unity molecular formula (UMF)                | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| unity                                        | show English | No Assamese source found; a native potter to check                                   |
| limit formula (target formula)               | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| silica to alumina ratio                      | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| flux balance                                 | show English | No Assamese source found; a native potter to check                                   |
| oxide analysis (analysis, chemical analysis) | show English | No Assamese source found; a native potter to check                                   |
| formula (raw formula, fired)                 | show English | No Assamese source found; a native potter to check                                   |
| loss on ignition (LOI)                       | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| mole                                         | show English | No Assamese source found; a native potter to check                                   |
| molecular weight                             | show English | No Assamese source found; a native potter to check                                   |
| equivalent weight, fired weight              | show English | No Assamese source found; a native potter to check                                   |
| melt (noun)                                  | show English | No Assamese source found; a native potter to check                                   |
| thermal expansion (expansion)                | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| stiff, fluid, runny (viscosity)              | show English | No Assamese source found; a native potter to check                                   |
| raw, fired                                   | show English | No Assamese source found; a native potter to check                                   |
| gloss, satin, matte                          | show English | No Assamese source found; a native potter to check                                   |
| opaque, transparent, translucent, clear      | show English | No Assamese source found; a native potter to check                                   |
| stable, durable                              | show English | No Assamese source found; a native potter to check                                   |
| crystals, crystalline                        | show English | No Assamese source found; a native potter to check                                   |
| boron blue                                   | show English | No Assamese source found; a native potter to check                                   |
| celadon                                      | show English | No Assamese source found; a native potter to check                                   |
| tenmoku (temmoku)                            | show English | No Assamese source found; a native potter to check                                   |

### 2.2 Materials and oxides

| English                                           | Assamese     | Notes                                                                                |
| ------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| silica (SiO₂)                                     | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| alumina (Al₂O₃)                                   | show English | No Assamese source found; a native potter to check                                   |
| boron (B₂O₃)                                      | show English | No Assamese source found; a native potter to check                                   |
| potash (K₂O)                                      | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| soda (Na₂O)                                       | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| lithium (Li₂O)                                    | show English | No Assamese source found; a native potter to check                                   |
| calcium, lime (CaO)                               | show English | No Assamese source found; a native potter to check                                   |
| magnesium, magnesia (MgO)                         | show English | No Assamese source found; a native potter to check                                   |
| barium (BaO), barium carbonate                    | show English | No Assamese source found; a native potter to check                                   |
| strontium (SrO)                                   | show English | No Assamese source found; a native potter to check                                   |
| zinc (ZnO), zinc oxide                            | show English | No Assamese source found; a native potter to check                                   |
| lead (PbO)                                        | show English | No Assamese source found; a native potter to check                                   |
| iron (red iron oxide, black iron oxide)           | show English | No Assamese source found; a native potter to check                                   |
| titanium, titania (TiO₂)                          | show English | No Assamese source found; a native potter to check                                   |
| raw materials (materials)                         | show English | No Assamese source found; a native potter to check                                   |
| feldspar (spar)                                   | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| potash feldspar, soda feldspar                    | show English | No Assamese source found; a native potter to check                                   |
| nepheline syenite                                 | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| Cornish stone (Cornwall stone, china stone)       | show English | No Assamese source found; a native potter to check                                   |
| kaolin (UK: china clay)                           | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| calcined                                          | show English | No Assamese source found; a native potter to check                                   |
| ball clay                                         | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| bentonite                                         | show English | No Assamese source found; a native potter to check                                   |
| slip clay                                         | show English | No Assamese source found; a native potter to check                                   |
| whiting                                           | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| dolomite, talc                                    | show English | No Assamese source found; a native potter to check                                   |
| wollastonite                                      | show English | No Assamese source found; a native potter to check                                   |
| flint                                             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| quartz (free quartz, free silica)                 | show English | No Assamese source found; a native potter to check                                   |
| frit                                              | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| raw borates (borax, colemanite, ulexite)          | show English | No Assamese source found; a native potter to check                                   |
| soda ash, bone ash, wood ash                      | show English | No Assamese source found; a native potter to check                                   |
| colorant                                          | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| stain                                             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| cobalt, copper, chrome, manganese, nickel         | show English | No Assamese source found; a native potter to check                                   |
| rutile                                            | show English | No Assamese source found; a native potter to check                                   |
| opacifier                                         | show English | No Assamese source found; a native potter to check                                   |
| zircon                                            | show English | No Assamese source found; a native potter to check                                   |
| suspender                                         | show English | No Assamese source found; a native potter to check                                   |
| refractory                                        | show English | No Assamese source found; a native potter to check                                   |
| softening point, half-sphere point (fusion, flow) | show English | No Assamese source found; a native potter to check                                   |
| substitute (stand-in, replacement)                | show English | No Assamese source found; a native potter to check                                   |

### 2.3 Clay, ware and firing stages

| English                         | Assamese     | Notes                                                                                |
| ------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| clay body (body)                | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| ware (pot, piece)               | show English | No Assamese source found; a native potter to check                                   |
| functional ware                 | show English | No Assamese source found; a native potter to check                                   |
| hollowware, flatware            | show English | No Assamese source found; a native potter to check                                   |
| earthenware                     | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| stoneware                       | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| porcelain                       | show English | No Assamese source found; a native potter to check                                   |
| vitreous, vitrification         | show English | No Assamese source found; a native potter to check                                   |
| porous, porosity                | show English | No Assamese source found; a native potter to check                                   |
| mature, maturity                | show English | No Assamese source found; a native potter to check                                   |
| plastic, plasticity             | show English | No Assamese source found; a native potter to check                                   |
| greenware                       | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| leather-hard                    | show English | No Assamese source found; a native potter to check                                   |
| bone dry                        | show English | No Assamese source found; a native potter to check                                   |
| bisque (UK: biscuit)            | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| glaze firing (UK: glost firing) | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| once-firing (single firing)     | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| slip                            | show English | No Assamese source found; a native potter to check                                   |
| engobe                          | show English | No Assamese source found; a native potter to check                                   |
| underglaze                      | show English | No Assamese source found; a native potter to check                                   |
| foot                            | show English | No Assamese source found; a native potter to check                                   |
| low fire, mid fire, high fire   | show English | No Assamese source found; a native potter to check                                   |
| raku                            | show English | No Assamese source found; a native potter to check                                   |

### 2.4 Kilns, cones and firing

| English                                                                     | Assamese     | Notes                                                                                |
| --------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| electric kiln, gas kiln, manual kiln                                        | show English | No Assamese source found; a native potter to check                                   |
| firing, fire (verb), load                                                   | show English | No Assamese source found; a native potter to check                                   |
| kiln shelf (shelf)                                                          | show English | No Assamese source found; a native potter to check                                   |
| element                                                                     | show English | No Assamese source found; a native potter to check                                   |
| cone (pyrometric cone)                                                      | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| cone number, cone chart                                                     | show English | No Assamese source found; a native potter to check                                   |
| self-supporting, large and small (junior) cones, bars                       | show English | No Assamese source found; a native potter to check                                   |
| witness cone                                                                | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| cone pack                                                                   | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| guide cone, firing cone, guard cone                                         | show English | No Assamese source found; a native potter to check                                   |
| heatwork                                                                    | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| heating rate (rate, climb), peak                                            | show English | No Assamese source found; a native potter to check                                   |
| ramp                                                                        | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| hold (soak)                                                                 | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| schedule (firing schedule, program, preset, segment)                        | show English | No Assamese source found; a native potter to check                                   |
| controller                                                                  | show English | No Assamese source found; a native potter to check                                   |
| cone offset (offset)                                                        | show English | No Assamese source found; a native potter to check                                   |
| kiln sitter (Kiln-Sitter, sitter)                                           | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | show English | No Assamese source found; a native potter to check                                   |
| limit timer                                                                 | show English | No Assamese source found; a native potter to check                                   |
| infinite switch (Off, Low, Medium, High)                                    | show English | No Assamese source found; a native potter to check                                   |
| pyrometer, thermocouple                                                     | show English | No Assamese source found; a native potter to check                                   |
| peephole (spy hole)                                                         | show English | No Assamese source found; a native potter to check                                   |
| vent, downdraft vent, hood vent                                             | show English | No Assamese source found; a native potter to check                                   |
| candling (preheat)                                                          | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| burnout                                                                     | show English | No Assamese source found; a native potter to check                                   |
| red heat, dull red                                                          | show English | No Assamese source found; a native potter to check                                   |
| quartz inversion                                                            | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| oxidation                                                                   | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| reduction                                                                   | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| atmosphere                                                                  | show English | No Assamese source found; a native potter to check                                   |
| drop-and-hold                                                               | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| slow cooling (slow cool)                                                    | show English | No Assamese source found; a native potter to check                                   |
| underfired, overfired                                                       | show English | No Assamese source found; a native potter to check                                   |
| kiln wash                                                                   | show English | No Assamese source found; a native potter to check                                   |
| stilt                                                                       | show English | No Assamese source found; a native potter to check                                   |
| cookie                                                                      | show English | No Assamese source found; a native potter to check                                   |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | show English | No Assamese source found; a native potter to check                                   |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | show English | No Assamese source found; a native potter to check                                   |
| Ox Probe                                                                    | show English | No Assamese source found; a native potter to check                                   |
| Draw Tile                                                                   | show English | No Assamese source found; a native potter to check                                   |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | show English | No Assamese source found; a native potter to check                                   |
| Salt, Soda, Sawdust                                                         | show English | No Assamese source found; a native potter to check                                   |
| Ring {n}                                                                    | show English | No Assamese source found; a native potter to check                                   |

### 2.5 Defects and glaze fit

| English                     | Assamese     | Notes                                                                                |
| --------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| glaze fit (fit)             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| defect                      | show English | No Assamese source found; a native potter to check                                   |
| crazing (craze)             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| crackle                     | show English | No Assamese source found; a native potter to check                                   |
| shivering                   | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| crawling (crawl)            | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| pinholing (pinholes)        | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| blistering (blisters)       | show English | No Assamese source found; a native potter to check                                   |
| running (run, runny)        | show English | No Assamese source found; a native potter to check                                   |
| devitrification             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| dunting                     | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| leaching (leach, leachable) | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| specks                      | show English | No Assamese source found; a native potter to check                                   |
| milky, clouding             | show English | No Assamese source found; a native potter to check                                   |
| dry, chalky                 | show English | No Assamese source found; a native potter to check                                   |
| breaks (over edges)         | show English | No Assamese source found; a native potter to check                                   |
| flashing (flash)            | show English | No Assamese source found; a native potter to check                                   |
| thermal shock               | show English | No Assamese source found; a native potter to check                                   |

### 2.6 Making and applying glaze

| English                                | Assamese     | Notes                                                                                |
| -------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| batch                                  | show English | No Assamese source found; a native potter to check                                   |
| batch recipe                           | show English | No Assamese source found; a native potter to check                                   |
| base (base glaze), on top              | show English | No Assamese source found; a native potter to check                                   |
| percent, parts (parts by weight)       | show English | No Assamese source found; a native potter to check                                   |
| scale (weighing)                       | show English | No Assamese source found; a native potter to check                                   |
| tare                                   | show English | No Assamese source found; a native potter to check                                   |
| slurry                                 | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| slake                                  | show English | No Assamese source found; a native potter to check                                   |
| sieve (UK also: lawn)                  | show English | No Assamese source found; a native potter to check                                   |
| mesh                                   | show English | No Assamese source found; a native potter to check                                   |
| specific gravity (SG)                  | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| pint weight                            | show English | No Assamese source found; a native potter to check                                   |
| degrees Baumé (°Bé), hydrometer        | show English | No Assamese source found; a native potter to check                                   |
| density (glaze density)                | show English | No Assamese source found; a native potter to check                                   |
| thixotropy (thixotropic, gelled)       | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| flocculant (flocculate)                | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| deflocculant                           | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| Epsom salts                            | show English | No Assamese source found; a native potter to check                                   |
| CMC gum (gum, binder, brushing medium) | show English | No Assamese source found; a native potter to check                                   |
| suspension, settle, hard-panning       | show English | No Assamese source found; a native potter to check                                   |
| dipping, pouring, brushing, spraying   | show English | No Assamese source found; a native potter to check                                   |
| coat (coating)                         | show English | No Assamese source found; a native potter to check                                   |
| wax resist                             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| test tile                              | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| line blend                             | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| triaxial blend                         | show English | No Assamese source found; a native potter to check                                   |
| lot number                             | show English | No Assamese source found; a native potter to check                                   |
| technical data sheet (TDS)             | show English | No Assamese source found; a native potter to check                                   |

### 2.7 Health and safety

| English                                                | Assamese     | Notes                                                                                |
| ------------------------------------------------------ | ------------ | ------------------------------------------------------------------------------------ |
| dust                                                   | show English | No Assamese source found; a native potter to check                                   |
| respirable crystalline silica (RCS)                    | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| crystalline silica, amorphous silica, cristobalite     | show English | No Assamese source found; a native potter to check                                   |
| silicosis, COPD                                        | show English | No Assamese source found; a native potter to check                                   |
| exposure limit, action level                           | show English | No Assamese source found; a native potter to check                                   |
| respirator                                             | show English | No Assamese source found; a native potter to check                                   |
| N95, P100, FFP2, FFP3, P2, P3                          | show English | No Assamese source found; a native potter to check                                   |
| half mask, powered respirator (PAPR)                   | show English | No Assamese source found; a native potter to check                                   |
| fit test                                               | show English | No Assamese source found; a native potter to check                                   |
| HEPA vacuum (dust Class M)                             | show English | No Assamese source found; a native potter to check                                   |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | show English | No Assamese source found; a native potter to check                                   |
| local exhaust ventilation (LEV)                        | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| make-up air                                            | show English | No Assamese source found; a native potter to check                                   |
| spray booth (water-backed booth), overspray            | show English | No Assamese source found; a native potter to check                                   |
| fumes (kiln fumes)                                     | show English | No Assamese source found; a native potter to check                                   |
| carbon monoxide (CO), CO alarm                         | show English | No Assamese source found; a native potter to check                                   |
| metal fume fever, manganism                            | show English | No Assamese source found; a native potter to check                                   |
| safety data sheet (SDS; older: MSDS)                   | show English | No Assamese source found; a native potter to check                                   |
| GHS, pictogram, signal word, hazard statement          | show English | No Assamese source found; a native potter to check                                   |
| Not classified                                         | show English | No Assamese source found; a native potter to check                                   |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | show English | No Assamese source found; a native potter to check                                   |
| toxic, harmful                                         | show English | No Assamese source found; a native potter to check                                   |
| soluble, insoluble, slightly soluble                   | show English | No Assamese source found; a native potter to check                                   |
| swallow (ingestion), breathe in (inhalation)           | show English | No Assamese source found; a native potter to check                                   |
| acute, chronic                                         | show English | No Assamese source found; a native potter to check                                   |
| poison centre (poison line, poison control)            | show English | No Assamese source found; a native potter to check                                   |
| blood lead test, blood lead reference value            | show English | No Assamese source found; a native potter to check                                   |
| lead-free (leadless)                                   | show English | No Assamese source found; a native potter to check                                   |
| food safe (food-safe)                                  | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| leach test (laboratory leach test, metal release test) | show English | No Assamese source found; a native potter to check                                   |
| liner glaze                                            | show English | No Assamese source found; a native potter to check; the English is shown in brackets |
| contact dermatitis, barrier cream                      | show English | No Assamese source found; a native potter to check                                   |
| infrared (IR), IR-rated welding glasses, shade 3       | show English | No Assamese source found; a native potter to check                                   |
| combustible, clearance, dedicated circuit              | show English | No Assamese source found; a native potter to check                                   |

### 2.8 The app's own words

| English                                                                                | Assamese     | Notes                                              |
| -------------------------------------------------------------------------------------- | ------------ | -------------------------------------------------- |
| recipe (Recipes)                                                                       | show English | No Assamese source found; a native potter to check |
| studio notebook (notebook)                                                             | show English | No Assamese source found; a native potter to check |
| material (Materials)                                                                   | show English | No Assamese source found; a native potter to check |
| My materials                                                                           | show English | No Assamese source found; a native potter to check |
| Standard (standard materials)                                                          | show English | No Assamese source found; a native potter to check |
| library                                                                                | show English | No Assamese source found; a native potter to check |
| additive (Additives)                                                                   | show English | No Assamese source found; a native potter to check |
| amount (Amount)                                                                        | show English | No Assamese source found; a native potter to check |
| Share                                                                                  | show English | No Assamese source found; a native potter to check |
| To percent, To parts, Scale to a batch, Scale                                          | show English | No Assamese source found; a native potter to check |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | show English | No Assamese source found; a native potter to check |
| Unity formula (Unity)                                                                  | show English | No Assamese source found; a native potter to check |
| Wildcards                                                                              | show English | No Assamese source found; a native potter to check |
| Compare                                                                                | show English | No Assamese source found; a native potter to check |
| Save, Save and add next recipe, Save as a copy, Print                                  | show English | No Assamese source found; a native potter to check |
| swap (Try modern materials and compare, Undo the swap)                                 | show English | No Assamese source found; a native potter to check |
| like for like, gram for gram, one for one, pound for pound                             | show English | No Assamese source found; a native potter to check |
| Suggest amounts and compare                                                            | show English | No Assamese source found; a native potter to check |
| Replace lead (Replace lead and compare)                                                | show English | No Assamese source found; a native potter to check |
| Match with what I have (Match and compare)                                             | show English | No Assamese source found; a native potter to check |
| materials on hand (the shelf)                                                          | show English | No Assamese source found; a native potter to check |
| Materials to try, Must use                                                             | show English | No Assamese source found; a native potter to check |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | show English | No Assamese source found; a native potter to check |
| Discontinued, Hard to get, Historical                                                  | show English | No Assamese source found; a native potter to check |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | show English | No Assamese source found; a native potter to check |
| Kind (All kinds)                                                                       | show English | No Assamese source found; a native potter to check |
| Sold in, Where you work                                                                | show English | No Assamese source found; a native potter to check |
| Firing logs (firing record)                                                            | show English | No Assamese source found; a native potter to check |
| field, row                                                                             | show English | No Assamese source found; a native potter to check |
| trial (Your trial, Try it now, Discard trial)                                          | show English | No Assamese source found; a native potter to check |
| Typing amounts                                                                         | show English | No Assamese source found; a native potter to check |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | show English | No Assamese source found; a native potter to check |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | show English | No Assamese source found; a native potter to check |
| Light or dark, Colors                                                                  | show English | No Assamese source found; a native potter to check |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | show English | No Assamese source found; a native potter to check |
| Lead (Off, On, Turn lead on, Keep it off)                                              | show English | No Assamese source found; a native potter to check |
| English terms (Show the English after key terms)                                       | show English | No Assamese source found; a native potter to check |
| Translation notice (About this translation, Suggest a correction, Read the English)    | show English | No Assamese source found; a native potter to check |
| Trash                                                                                  | show English | No Assamese source found; a native potter to check |
| Remove (Yes, remove), Delete my account                                                | show English | No Assamese source found; a native potter to check |

### 2.9 Signing in

The words of the two-step sign-in, as the English writes them. No Assamese help page of Google, Apple or Microsoft was read for this draft.

| English               | Assamese     | Notes                                     |
| --------------------- | ------------ | ----------------------------------------- |
| two-step sign-in      | show English | No source found; a native potter to check |
| authenticator app     | show English | No source found; a native potter to check |
| setup key             | show English | No source found; a native potter to check |
| QR code               | show English | No source found; a native potter to check |
| passkey               | show English | No source found; a native potter to check |
| recovery code         | show English | No source found; a native potter to check |
| the code from the app | show English | No source found; a native potter to check |
| security key          | show English | No source found; a native potter to check |
| sign in               | show English | No source found; a native potter to check |
| sign out              | show English | No source found; a native potter to check |
| account               | show English | No source found; a native potter to check |
| password              | show English | No source found; a native potter to check |
| trusted device        | show English | No source found; a native potter to check |

## 3. Never translated

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂,
  ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO;
  "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend
  positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³,
  µg/dL, µg/mL, µm (Inches and feet take the language’s word: see the README.)
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738,
  ASTM D-4236, EN 1388, ISO 6486, AS 4371, the numbers of Directives 84/500 and (EU) 2017/2398 (their names take the language’s official form, 84/500/CEE or 84/500/EWG: see the README), , CPG Sec. 545.450,
  29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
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

## 4. Words that look alike across languages

- **stoneware**: German _Steingut_ is earthenware (porous, low-fired); stoneware is _Steinzeug_.
- **glaze**: Polish _glazura_ is wall tile; a glaze is _szkliwo_.
- **biscuit**: once-fired, unglazed ware, not a sweet biscuit. In the firing guide "cookie" is also kiln furniture,
  not food.
- **soda**: in German and Polish _Soda_ (_soda_) is sodium carbonate, which English potters call soda ash; potters'
  "soda" is the oxide Na₂O.
- **potash**: German _Pottasche_ is potassium carbonate; potters' "potash" is the oxide K₂O.
- **silica**: the oxide SiO₂ (_silice_, _sílice_, _sílica_), not the element silicon (_Silizium_, _silicium_,
  _silicio_, _silício_, _krzem_) and not silicone, the rubber (_Silikon_, _silicone_, _silicona_).
- **respirator**: Spanish and Portuguese _respirador_ also means a hospital ventilator; make the mask sense clear.
- **china clay**: "china" is porcelain, not the country.

## Clay labels (2026-12)

| English                                                 | Assamese                                              | Note                                                                                                                                  |
| ------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone (data-sheet heading)                      | ক’নত পোৰা                                             | The cone a maker's sheet was fired at; ক’নত as the clay file's `recipeFit.coneLabel`. No source.                                      |
| water of plasticity                                     | নমনীয়তাৰ পানী                                         | As the clay file's `materialSheet.waterOfPlasticity`.                                                                                 |
| particle size                                           | কণাৰ আকাৰ                                             | As `meta.materialsCompare` and the records.                                                                                           |
| finer than (1 µm, 2 µm)                                 | … তকৈ সূক্ষ্ম                                            | "1 µm তকৈ সূক্ষ্ম"; সূক্ষ্ম as the records ("অধিক সূক্ষ্ম").                                                                                   |
| dry strength                                            | শুকান অৱস্থাৰ শক্তি                                      | No source.                                                                                                                            |
| density of the solids                                   | কঠিন পদাৰ্থৰ ঘনত্ব                                      | Density in g/cm³ (ঘনত্ব), not SG; কঠিন পদাৰ্থ as `vitrification.solidsSg`.                                                              |
| shrinkage, absorption                                   | সংকোচন; শোষণ (পানী শোষণ)                              | As the clay file.                                                                                                                     |
| terracotta, earthenware (white, red)                    | টেৰাকোটা; আৰ্থেনৱেৰ (বগা আৰ্থেনৱেৰ, ৰঙা আৰ্থেনৱেৰ)       | As the clay guide's table; the other files write earthenware in English. Native check.                                                |
| stoneware, porcelain                                    | ষ্ট’নৱেৰ; পৰ্চেলিন                                      | As the clay guide.                                                                                                                    |
| flameware                                               | ফ্লেমৱেৰ                                               | Body class. No source; Native check.                                                                                                  |
| sculpture, raku                                         | ভাস্কৰ্য; ৰাকু                                           | Body class ("ভাস্কৰ্য বা ৰাকু") and forming method; the recipe file writes raku in English.                                              |
| paper clay                                              | পেপাৰ ক্লে                                             | Body class. No source.                                                                                                                |
| throwing                                                | চাকত গঢ় দিয়া                                          | Forming method, as `workspace.sizingHeading` and the clay guide.                                                                      |
| handbuilding                                            | হাতেৰে গঢ় দিয়া                                        | Forming method. No source.                                                                                                            |
| slip casting, casting slip                              | স্লিপ কাষ্টিং; কাষ্টিং স্লিপ                              | কাষ্টিং স্লিপ as the clay file; the chemistry file writes casting slip in English.                                                      |
| pressing (press moulding)                               | ছাঁচত হেঁচি গঢ় দিয়া                                     | Forming method. No source; Native check.                                                                                              |
| jiggering, jollying                                     | জিগাৰিং; জলিইং                                        | Forming method. No source; Native check.                                                                                              |
| extruding                                               | এক্সট্ৰুড কৰা                                            | As the clay guide ("এক্সট্ৰুড").                                                                                                         |
| clay body, slip, engobe                                 | মাটিৰ বডি; স্লিপ; এংগ’ব                                | As the clay file.                                                                                                                     |
| terra sigillata                                         | টেৰা চিগিলাটা                                         | No source.                                                                                                                            |
| ball clay, kaolin, fire clay                            | বল ক্লে; কেওলিন; ফায়াৰ ক্লে                             | Loanwords in Assamese script, as the clay file writes its terms; the records and the recipe file write them in English. Native check. |
| stoneware clay, earthenware clay, red clay              | ষ্ট’নৱেৰ মাটি; আৰ্থেনৱেৰ মাটি; ৰঙা মাটি                 | ৰঙা মাটি as the recipe file.                                                                                                          |
| bentonite, plasticizer                                  | বেণ্টোনাইট; প্লাষ্টিচাইজাৰ                               | The chemistry file writes plasticizer in English. No source.                                                                          |
| feldspar, nepheline syenite, silica, talc, wollastonite | ফেল্ডস্পাৰ; নেফেলিন চায়েনাইট; চিলিকা; টেল্ক; ৱোলাষ্টোনাইট | চিলিকা as `workspace.makeupLine`; the root file and the records write these in English (Feldspar, Silica).                            |
| grog, molochite                                         | গ্ৰগ; Molochite                                        | গ্ৰগ as `fields.grog`; Molochite is Imerys' trade name, in Latin letters.                                                              |
| kyanite, pyrophyllite, refractory                       | কায়ানাইট; পাইৰোফিলাইট; তাপ-সহনশীল উপকৰণ               | Not তাপসহ, which reads "with heat" in Assamese. No source.                                                                            |
| deflocculant, flocculant                                | ডিফ্লকুলেণ্ট; ফ্লকুলেণ্ট                                    | As `workspace.stepDefloc`.                                                                                                            |
| ice water, boiling water (fit tests)                    | বৰফ পানী; উতলা পানী                                   | As the clay guide ("উতলা পানীৰ পৰা বৰফ পানীলৈ (BWIW)"). IWCT, BWIW and GBBT kept.                                                     |
| pressure cooker, autoclave                              | প্ৰেছাৰ কুকাৰ; অট’ক্লেভ                                  | অট’ক্লেভ as the clay guide.                                                                                                            |
| bend test (GBBT)                                        | বেঁকা হোৱাৰ পৰীক্ষা                                     | "গ্লেজ-বডি বেঁকা হোৱাৰ পৰীক্ষা (GBBT)". No source.                                                                                       |
| fit result: passed, crazed, shivered                    | উত্তীৰ্ণ; ক্ৰেজিং হোৱা; ছিভাৰিং হোৱা                     | Agree with ফলাফল, as the clay guide and `recipeFit.benchmark.*`.                                                                      |
| other (class)                                           | আন                                                    | As the root file's `categories.other`.                                                                                                |
