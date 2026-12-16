# Filipino: style sheet and glossary

For translating Glazecalc into Filipino (`fil`), the national language of the Philippines, based on Tagalog, for potters in the Philippines (region `PH`, which lists Filipino and English: `lib/regions/index.js`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. The language is **not live** (`live: false` in `lib/regions/languages.js`): the owner's decision 9 (docs/asia-plan.md) keeps the Philippines in English, with Filipino only on request. This page is step 1 of the translation process (docs/translations/process/README.md) and is written so that a translation can start if the owner asks for it.

**What the sources could and could not give.** The research was short, and this page says so row by row. Filipino ceramics vocabulary is thin in the sources read: the Tagalog Wikipedia's Seramika article and a learner's English-Filipino word list gave the words for ceramics, clay, firing, the kiln and the pot, and nothing for glaze as a noun. Filipino technical writing often keeps English terms (glaze, frit, kiln, cone), so the default for every row without a Filipino source is **show English**: the English word stays, and a reader can see it in brackets. Rows marked **Usage** are words seen in one or two places but in no authoritative source; rows marked **Native check** are the ones a Filipino potter or a KWF editor should check first: pagpapaputok (firing), the focus-verb button forms, the wording of "one number hotter/cooler", the law's words for "at most", "less than" and "at least", and the register.

Main sources, cited below by short name (all read 27 November 2026 unless said):

- **Tagalog Wikipedia, Seramika**: [tl.wikipedia.org/wiki/Seramika](https://tl.wikipedia.org/wiki/Seramika): seramika (ceramics), luwad (clay), pagpapaputok (firing), pagpapalayok (pottery making), inihurno (baked), and pahid (a coat; not used for glaze here).
- **Wikipedia, Palayok**: [en.wikipedia.org/wiki/Palayok](https://en.wikipedia.org/wiki/Palayok): palayok, the clay cooking pot, and kulon (Visayas) and anglit (smaller pots), with the note that palayok is a Tagalog word.
- **Vera Files**: [verafiles.org/articles/palayok-glimpse-philippine-prehistory](https://verafiles.org/articles/palayok-glimpse-philippine-prehistory): palayok (Tagalog), kolun (Bisaya), banga and tayab (Ilokano) for the earthenware pot; open firing in prehistory.
- **LanGeek**: [langeek.co, English-Filipino word list](https://langeek.co/en-FIL/vocab/subcategory/4015/word-list): hurno and pugon (kiln), luwad and putik (clay), "mag-glaze" (to glaze), seramika (ceramics). A learner's list: rows that rest on it are **Usage**.
- **Tatler Asia**, ["Shaping Hands"](https://www.tatlerasia.com/culture/arts/shaping-hands-philippine-pottery-in-the-modern-age) (read as a search snippet): tabo (a dipper), tapayan (a storage jar).
- **GMA News**, [DOST's Bacolod pottery kiln grant](https://www.gmanetwork.com/news/money/economy/963993/dost-grants-p2-9m-for-pottery-kilns-in-bacolod-city/story): the kiln fires above 1000 °C (the DOST's own figure, as reported); no Filipino glaze term.
- **Region data**: lib/regions/safety.js (911 emergency; the National Poison Management and Control Center, (02) 8524 1078, from the UP-PGH Citizen's Charter), lib/regions/workplace.js (DOLE's Rule 1070, Table 8a, silica limit read in the Internet Archive's copy of DOLE's file), lib/regions/suppliers.js (Tahanan Pottery, Odangputik Pottery).

Not reached in this pass, so no row rests on them: the Komisyon sa Wikang Filipino's dictionary and term lists; DepEd and DOST science texts and their Filipino chemistry terms; the Philippine Bureau of Product Standards' catalogue; Google's and Microsoft's Filipino help and style pages (the sign-in table rests on show English); and any Filipino-language ceramics textbook or studio page on glaze, frit or cone. Search of the web turned up no Filipino glaze term.

## Choices for the owner and a native potter

1. **Whether Filipino goes live at all.** Decision 9 (docs/asia-plan.md) keeps the Philippines in English. Filipino stays off until the owner asks for it; this page is ready if so.
2. **The glaze word.** No Filipino noun for glaze was found; "glaze" stays in English (show English), with mag-glaze as the verb in lists. A potter may know a word in use in studios.
3. **Firing.** pagpapaputok (Tagalog Wikipedia) is the word for firing a ceramic, but the same verb covers firing a gun. The glossary gives it for firing and keeps "load" in English. Native check.
4. **Register.** The page uses the impersonal form and the focus verb with I- for buttons (I-save, I-print), with Burahin (delete) and Kanselahin (cancel) as Filipino software often writes them. This is not read from Google's or Microsoft's Filipino style guide. Native check.
5. **Specific gravity.** No Filipino term was read, so "specific gravity (SG)" stays in English, with the English's figure.
6. **The law's words.** Filipino legal wording for "at most", "less than" and "at least" is not read from the official texts; the page's choice (hindi hihigit sa, mas mababa sa, hindi bababa sa) is a best choice. Native check, and a lawyer's or DOLE's wording should replace it if the owner goes ahead.

## 1. Style sheet

### Register

Impersonal wording or the focus verb for buttons and menus, not a pronoun. Where a sentence must address the reader, use "ikaw" only in a guide, never in a button, error or label. Filipino software from Google and Microsoft is not read here: Native check. Examples (best choices):

- Button: "I-save" (save), "I-print" (print), "Burahin" (delete), "Kanselahin" (cancel).
- Error: "Hindi maa-save ang resipe. Subukan ulit." (The recipe could not be saved. Try again.)
- Guide sentence: "Pakitingnan ang mga kulay sa ibaba." (Look at the colours below.)

### Buttons, menus, headings, labels and tabs

Buttons are the focus verb with I- (or the bare verb where the English has a noun), in sentence case. Headings are noun phrases in sentence case. Tabs and menu items are nouns as the English has them. Same word for same thing across the app.

### Capitalisation

Sentence case for every heading and label, as in English. Proper nouns and trade names keep their own capitals. Filipino months and days are capitalised as the names are (Oktubre, Nobyembre), and the rest is lower case.

### Spaces, hyphens and affixes

Filipino spelling follows the KWF's Ortograpiyang Pambansa. The hyphen joins the focus verb to its base (I-save, mag-glaze) and is written where the spelling needs it. The linker "na" or "ng" follows a word by the sound of its ending (resipe na may, materyal ng glasya); write it as the grammar gives it.

### Punctuation

Full stop at the end of a sentence, as in English. Quotation marks as the English uses them, with the Filipino punctuation the reader expects; no spaces inside. Dashes and ranges (10–60%) as the English writes them.

### Numbers and units

- Decimal point and thousands comma, as English: 1.5 and 1,000 (Intl gives fil the same marks, and the numbers check reads them so).
- No space between a figure and % (5%), a space before a unit (10 g), and no space before °C (1222 °C). Ranges keep the English's form (10–60%).
- Dates: the month named, as Intl writes it: Oktubre 14, 2026.
- Times: as the English writes them. Where the English says 20:00, write 20:00; where it writes 8pm, write 8:00 PM. The numbers check keeps every figure; a 12-hour form that the English lacks is a figure the English does not have.
- Inches and feet take the Filipino word where the English gives a word; the units themselves stay as the English writes them.

### Plural forms

CLDR gives Filipino two forms: `one` and `other`. Intl.PluralRules gives `one` for 1, 2, 3, 5, 7, 8, 10 to 13, 15, 20, 21 and fractions, and `other` for 4, 6, 9, 14, 16 and 19. Every plural message is written `{count, plural, one {…} other {…}}` with the counted noun inside it, singular. No "mga" stands before a counted noun ("2 materyal", not "2 mga materyal"), since a number takes no plural marker. `=0` stays where the English has it.

### Cones

- Orton cones are named Orton wherever the English says Orton.
- SK cones are SK with the number as printed where the English has them.
- Seger only where the English says Seger (the firing guide's older European cones); the Seger formula (UMF) never names a cone.
- Never give an SK number for an Orton number, or the reverse, nor an equivalence.
- "One number hotter" and "one number cooler": the best wording is "isang numero na mas mainit" and "isang numero na mas malamig"; no source read. Native check.

### The unity formula

The unity molecular formula (UMF) is kept as "UMF" (show English), with the Filipino name only in brackets where a guide first uses it. Its oxides keep their symbols. "Unity" is not togetherness.

### Gender-neutral wording

Filipino has no grammatical gender and no gendered pronoun for a potter: "siya" (he or she) and "sila" (they) are neutral. Use "siya" or the impersonal form, never "ikaw" and "kayo" for a potter's sex. Native check on the rest.

### The reader in the guides

The guides address the reader as the impersonal form or with "ikaw" only where the English uses "you" and no other form is natural. Short sentences. The guides' sections, tables, lists and callouts keep the English's structure.

### The app's feature names

Feature names are the glossary's Filipino words where a row gives one; otherwise show English. Settings labels follow the glossary's row exactly. Trade names and preset names (Slow Bisque, Fast Glaze) stay as the controller prints them.

### Law in the Philippines

The English's EU names have no Filipino text. Name the Philippine rule where a source gives it (DOLE's Occupational Safety and Health Standards, Rule 1070, Table 8a for silica; the DOH for the poison services; the 911 emergency number, DILG) and describe any other rule plainly with its number kept. The food-contact text names Directive 84/500/EEC: write the EU categories plainly, so that 3 L still applies only to packaging and storage vessels. The region data holds no Philippine food-contact limit, so the English says none is confirmed; keep that wording.

The law's words, as a best choice (Native check): "at most" is "hindi hihigit sa" or "hindi lalampas sa", never "mas mababa sa"; "less than" is "mas mababa sa"; "at least" is "hindi bababa sa", never "mas marami sa". The silica limit's word "binding" is not read in Filipino: show English.

### Pitfalls

- **glaze** vs coating, paint, enamel: show English; pahid (a coat in Tagalog Wikipedia) is not used for glaze.
- **frit** vs flux: show English both.
- **kiln** vs oven: hurno (LanGeek), with pugon as the alternate; oven is oben, a different thing.
- **bisque** vs raw (unfired): show English for both.
- **earthenware, stoneware, porcelain**: show English. palayok is the traditional earthenware cooking pot, not the class.
- **the material vs the oxide**: silica (SiO₂) vs silicon (the element) vs silicone (the rubber): show English.
- **whiting vs lime**: show English.
- **boron vs boric acid vs borax**: show English.
- **respirator** vs ventilator: respirador (the mask) and bentilador (a ventilator); make the mask sense clear.
- **the app's guides vs a kiln's manual**: two different words, gabay (a guide) and manwal (a manual; Usage). The guide title's word is used in every link, page title and list.
- **china** is porcelain, not the country (china clay: show English).

### Script, spelling and spaces

Latin letters only, with the Filipino spelling of the KWF. No Tagalog-only or Baybayin letters. Spaces as English, with no space before a full stop or a comma. Filipino and Tagalog words are not hyphenated across a line break in a button.

### Placeholders and names

Placeholders ({name}, {region}, {library}) and trade names take no affix: no mag- or -in on a placeholder. Put a generic noun beside it: "resipe ng {name}" (the recipe of {name}), "sa {region}" (in {region}). {region} is the country or region's name in the page's language from the browser's own names; the Philippines is a country: say "bansa" for PH. Filipino and English names of the regions are shown as the browser gives them.

### Choices for the owner

See the list at the top of this page: the owner's decision 9, the glaze term, firing, the register, specific gravity, and the law's words.

## 2. Glossary

The nine tables follow terms.md's sections (2.1 to 2.8) and the sign-in table (2.9). Each row gives one Filipino term or the English kept. Rows marked show English are the key terms whose English a reader can ask to see in brackets.

### 2.1 Glaze and its chemistry

| English                                      | Filipino                      | Notes                                                                                |
| -------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------ |
| glaze                                        | show English; verb: mag-glaze | LanGeek English-Filipino list ("mag-glaze"); no Filipino noun for glaze found. Usage |
| glass former                                 | show English                  | No Filipino source read; the English term is kept.                                   |
| flux                                         | show English                  | No Filipino source read; the English term is kept.                                   |
| stabilizer                                   | show English                  | No Filipino source read; the English term is kept.                                   |
| oxide                                        | show English                  | No Filipino source read; the English term is kept.                                   |
| R₂O and RO                                   | show English                  | No Filipino source read; the English term is kept.                                   |
| alkali, alkaline                             | show English                  | No Filipino source read; the English term is kept.                                   |
| unity molecular formula (UMF)                | show English                  | No Filipino source read; the English term is kept.                                   |
| unity                                        | show English                  | No Filipino source read; the English term is kept.                                   |
| limit formula (target formula)               | show English                  | No Filipino source read; the English term is kept.                                   |
| silica to alumina ratio                      | show English                  | No Filipino source read; the English term is kept.                                   |
| flux balance                                 | show English                  | No Filipino source read; the English term is kept.                                   |
| oxide analysis (analysis, chemical analysis) | show English                  | No Filipino source read; the English term is kept.                                   |
| formula (raw formula, fired)                 | show English                  | No Filipino source read; the English term is kept.                                   |
| loss on ignition (LOI)                       | show English                  | No Filipino source read; the English term is kept.                                   |
| mole                                         | show English                  | No Filipino source read; the English term is kept.                                   |
| molecular weight                             | show English                  | No Filipino source read; the English term is kept.                                   |
| equivalent weight, fired weight              | show English                  | No Filipino source read; the English term is kept.                                   |
| melt (noun)                                  | show English                  | No Filipino source read; the English term is kept.                                   |
| thermal expansion (expansion)                | show English                  | No Filipino source read; the English term is kept.                                   |
| stiff, fluid, runny (viscosity)              | show English                  | No Filipino source read; the English term is kept.                                   |
| raw, fired                                   | show English                  | No Filipino source read; the English term is kept.                                   |
| gloss, satin, matte                          | show English                  | No Filipino source read; the English term is kept.                                   |
| opaque, transparent, translucent, clear      | show English                  | No Filipino source read; the English term is kept.                                   |
| stable, durable                              | show English                  | No Filipino source read; the English term is kept.                                   |
| crystals, crystalline                        | show English                  | No Filipino source read; the English term is kept.                                   |
| boron blue                                   | show English                  | No Filipino source read; the English term is kept.                                   |
| celadon                                      | show English                  | No Filipino source read; the English term is kept.                                   |
| tenmoku (temmoku)                            | show English                  | No Filipino source read; the English term is kept.                                   |

### 2.2 Materials and oxides

| English                                           | Filipino                    | Notes                                                                                  |
| ------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------- |
| silica (SiO₂)                                     | show English                | No Filipino source read; the English term is kept.                                     |
| alumina (Al₂O₃)                                   | show English                | No Filipino source read; the English term is kept.                                     |
| boron (B₂O₃)                                      | show English                | No Filipino source read; the English term is kept.                                     |
| potash (K₂O)                                      | show English                | No Filipino source read; the English term is kept.                                     |
| soda (Na₂O)                                       | show English                | No Filipino source read; the English term is kept.                                     |
| lithium (Li₂O)                                    | show English                | No Filipino source read; the English term is kept.                                     |
| calcium, lime (CaO)                               | show English                | No Filipino source read; the English term is kept.                                     |
| magnesium, magnesia (MgO)                         | show English                | No Filipino source read; the English term is kept.                                     |
| barium (BaO), barium carbonate                    | show English                | No Filipino source read; the English term is kept.                                     |
| strontium (SrO)                                   | show English                | No Filipino source read; the English term is kept.                                     |
| zinc (ZnO), zinc oxide                            | show English                | No Filipino source read; the English term is kept.                                     |
| lead (PbO)                                        | show English                | No Filipino source read; the English term is kept.                                     |
| iron (red iron oxide, black iron oxide)           | show English                | No Filipino source read; the English term is kept.                                     |
| titanium, titania (TiO₂)                          | show English                | No Filipino source read; the English term is kept.                                     |
| raw materials (materials)                         | show English                | No Filipino source read; the English term is kept.                                     |
| feldspar (spar)                                   | show English                | No Filipino source read; the English term is kept.                                     |
| potash feldspar, soda feldspar                    | show English                | No Filipino source read; the English term is kept.                                     |
| nepheline syenite                                 | show English                | No Filipino source read; the English term is kept.                                     |
| Cornish stone (Cornwall stone, china stone)       | show English                | No Filipino source read; the English term is kept.                                     |
| kaolin (UK: china clay)                           | show English                | No Filipino source read; the English term is kept.                                     |
| calcined                                          | show English                | No Filipino source read; the English term is kept.                                     |
| ball clay                                         | show English                | No Filipino source read; the English term is kept.                                     |
| bentonite                                         | show English                | No Filipino source read; the English term is kept.                                     |
| slip clay                                         | luwad (clay) + show English | luwad from Tagalog Wikipedia's Seramika and LanGeek; the slip sense is not read. Usage |
| whiting                                           | show English                | No Filipino source read; the English term is kept.                                     |
| dolomite, talc                                    | show English                | No Filipino source read; the English term is kept.                                     |
| wollastonite                                      | show English                | No Filipino source read; the English term is kept.                                     |
| flint                                             | show English                | No Filipino source read; the English term is kept.                                     |
| quartz (free quartz, free silica)                 | show English                | No Filipino source read; the English term is kept.                                     |
| frit                                              | show English                | No Filipino source read; the English term is kept.                                     |
| raw borates (borax, colemanite, ulexite)          | show English                | No Filipino source read; the English term is kept.                                     |
| soda ash, bone ash, wood ash                      | show English                | No Filipino source read; the English term is kept.                                     |
| colorant                                          | show English                | No Filipino source read; the English term is kept.                                     |
| stain                                             | show English                | No Filipino source read; the English term is kept.                                     |
| cobalt, copper, chrome, manganese, nickel         | show English                | No Filipino source read; the English term is kept.                                     |
| rutile                                            | show English                | No Filipino source read; the English term is kept.                                     |
| opacifier                                         | show English                | No Filipino source read; the English term is kept.                                     |
| zircon                                            | show English                | No Filipino source read; the English term is kept.                                     |
| suspender                                         | show English                | No Filipino source read; the English term is kept.                                     |
| refractory                                        | show English                | No Filipino source read; the English term is kept.                                     |
| softening point, half-sphere point (fusion, flow) | show English                | No Filipino source read; the English term is kept.                                     |
| substitute (stand-in, replacement)                | show English                | No Filipino source read; the English term is kept.                                     |

### 2.3 Clay, ware and firing stages

| English                         | Filipino                                          | Notes                                                                                                              |
| ------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| clay body (body)                | katawan ng luwad; records: body (show English)    | As the clay pages, the clay guide and the site.                                                                    |
| ware (pot, piece)               | palayok (the traditional pot); ware: show English | palayok from Tagalog Wikipedia (Palayok) and Vera Files: the earthenware cooking pot. Not a general word for ware. |
| functional ware                 | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| hollowware, flatware            | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| earthenware                     | show English                                      | palayok is a pot, not the ceramic class; see ware. The English names the class.                                    |
| stoneware                       | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| porcelain                       | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| vitreous, vitrification         | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| porous, porosity                | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| mature, maturity                | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| plastic, plasticity             | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| greenware                       | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| leather-hard                    | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| bone dry                        | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| bisque (UK: biscuit)            | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| glaze firing (UK: glost firing) | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| once-firing (single firing)     | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| slip                            | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| engobe                          | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| underglaze                      | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| foot                            | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| low fire, mid fire, high fire   | show English                                      | No Filipino source read; the English term is kept.                                                                 |
| raku                            | show English                                      | No Filipino source read; the English term is kept.                                                                 |

### 2.4 Kilns, cones and firing

| English                                                                     | Filipino                                                                                                   | Notes                                                                                                                                 |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | hurno (kiln) + show English                                                                                | hurno from LanGeek ("multiple kilns"); pugon as the alternate. Usage, not a kiln-maker's term                                         |
| firing, fire (verb), load                                                   | pagluluto (sa hurno); fired: niluto / pagkatapos lutuin; fire (verb): magluto / lutuin; load: show English | Pagluluto (sa hurno) for kiln firing; pagpapaputok is avoided as a false friend (shooting/detonating). Load, loading as show English. |
| kiln shelf (shelf)                                                          | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| element                                                                     | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| cone (pyrometric cone)                                                      | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| cone number, cone chart                                                     | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| self-supporting, large and small (junior) cones, bars                       | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| witness cone                                                                | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| cone pack                                                                   | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| guide cone, firing cone, guard cone                                         | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| heatwork                                                                    | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| heating rate (rate, climb), peak                                            | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| ramp                                                                        | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| hold (soak)                                                                 | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| schedule (firing schedule, program, preset, segment)                        | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| controller                                                                  | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| cone offset (offset)                                                        | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| kiln sitter (Kiln-Sitter, sitter)                                           | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| limit timer                                                                 | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| infinite switch (Off, Low, Medium, High)                                    | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| pyrometer, thermocouple                                                     | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| peephole (spy hole)                                                         | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| vent, downdraft vent, hood vent                                             | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| candling (preheat)                                                          | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| burnout                                                                     | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| red heat, dull red                                                          | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| quartz inversion                                                            | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| oxidation                                                                   | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| reduction                                                                   | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| atmosphere                                                                  | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| drop-and-hold                                                               | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| slow cooling (slow cool)                                                    | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| underfired, overfired                                                       | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| kiln wash                                                                   | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| stilt                                                                       | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| cookie                                                                      | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Ox Probe                                                                    | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Draw Tile                                                                   | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Salt, Soda, Sawdust                                                         | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |
| Ring {n}                                                                    | show English                                                                                               | No Filipino source read; the English term is kept.                                                                                    |

### 2.5 Defects and glaze fit

| English                     | Filipino     | Notes                                              |
| --------------------------- | ------------ | -------------------------------------------------- |
| glaze fit (fit)             | show English | No Filipino source read; the English term is kept. |
| defect                      | show English | No Filipino source read; the English term is kept. |
| crazing (craze)             | show English | No Filipino source read; the English term is kept. |
| crackle                     | show English | No Filipino source read; the English term is kept. |
| shivering                   | show English | No Filipino source read; the English term is kept. |
| crawling (crawl)            | show English | No Filipino source read; the English term is kept. |
| pinholing (pinholes)        | show English | No Filipino source read; the English term is kept. |
| blistering (blisters)       | show English | No Filipino source read; the English term is kept. |
| running (run, runny)        | show English | No Filipino source read; the English term is kept. |
| devitrification             | show English | No Filipino source read; the English term is kept. |
| dunting                     | show English | No Filipino source read; the English term is kept. |
| leaching (leach, leachable) | show English | No Filipino source read; the English term is kept. |
| specks                      | show English | No Filipino source read; the English term is kept. |
| milky, clouding             | show English | No Filipino source read; the English term is kept. |
| dry, chalky                 | show English | No Filipino source read; the English term is kept. |
| breaks (over edges)         | show English | No Filipino source read; the English term is kept. |
| flashing (flash)            | show English | No Filipino source read; the English term is kept. |
| thermal shock               | show English | No Filipino source read; the English term is kept. |

### 2.6 Making and applying glaze

| English                                | Filipino     | Notes                                              |
| -------------------------------------- | ------------ | -------------------------------------------------- |
| batch                                  | show English | No Filipino source read; the English term is kept. |
| batch recipe                           | show English | No Filipino source read; the English term is kept. |
| base (base glaze), on top              | show English | No Filipino source read; the English term is kept. |
| percent, parts (parts by weight)       | show English | No Filipino source read; the English term is kept. |
| scale (weighing)                       | show English | No Filipino source read; the English term is kept. |
| tare                                   | show English | No Filipino source read; the English term is kept. |
| slurry                                 | show English | No Filipino source read; the English term is kept. |
| slake                                  | show English | No Filipino source read; the English term is kept. |
| sieve (UK also: lawn)                  | show English | No Filipino source read; the English term is kept. |
| mesh                                   | show English | No Filipino source read; the English term is kept. |
| specific gravity (SG)                  | show English | No Filipino source read; the English term is kept. |
| pint weight                            | show English | No Filipino source read; the English term is kept. |
| degrees Baumé (°Bé), hydrometer        | show English | No Filipino source read; the English term is kept. |
| density (glaze density)                | show English | No Filipino source read; the English term is kept. |
| thixotropy (thixotropic, gelled)       | show English | No Filipino source read; the English term is kept. |
| flocculant (flocculate)                | show English | No Filipino source read; the English term is kept. |
| deflocculant                           | show English | No Filipino source read; the English term is kept. |
| Epsom salts                            | show English | No Filipino source read; the English term is kept. |
| CMC gum (gum, binder, brushing medium) | show English | No Filipino source read; the English term is kept. |
| suspension, settle, hard-panning       | show English | No Filipino source read; the English term is kept. |
| dipping, pouring, brushing, spraying   | show English | No Filipino source read; the English term is kept. |
| coat (coating)                         | show English | No Filipino source read; the English term is kept. |
| wax resist                             | show English | No Filipino source read; the English term is kept. |
| test tile                              | show English | No Filipino source read; the English term is kept. |
| line blend                             | show English | No Filipino source read; the English term is kept. |
| triaxial blend                         | show English | No Filipino source read; the English term is kept. |
| lot number                             | show English | No Filipino source read; the English term is kept. |
| technical data sheet (TDS)             | show English | No Filipino source read; the English term is kept. |

### 2.7 Health and safety

| English                                                | Filipino           | Notes                                                                                                                             |
| ------------------------------------------------------ | ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| dust                                                   | show English       | No Filipino source read; the English term is kept.                                                                                |
| respirable crystalline silica (RCS)                    | show English       | DOLE's Rule 1070 is read in English; no Filipino term was read. Native check                                                      |
| crystalline silica, amorphous silica, cristobalite     | show English       | No Filipino source read; the English term is kept.                                                                                |
| silicosis, COPD                                        | show English       | No Filipino source read; the English term is kept.                                                                                |
| exposure limit, action level                           | show English       | No Filipino source read; the English term is kept.                                                                                |
| respirator                                             | show English       | No Filipino source read; the English term is kept.                                                                                |
| N95, P100, FFP2, FFP3, P2, P3                          | show English       | No Filipino source read; the English term is kept.                                                                                |
| half mask, powered respirator (PAPR)                   | show English       | No Filipino source read; the English term is kept.                                                                                |
| fit test                                               | show English       | No Filipino source read; the English term is kept.                                                                                |
| HEPA vacuum (dust Class M)                             | show English       | No Filipino source read; the English term is kept.                                                                                |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | show English       | No Filipino source read; the English term is kept.                                                                                |
| local exhaust ventilation (LEV)                        | show English       | No Filipino source read; the English term is kept.                                                                                |
| make-up air                                            | show English       | No Filipino source read; the English term is kept.                                                                                |
| spray booth (water-backed booth), overspray            | show English       | No Filipino source read; the English term is kept.                                                                                |
| fumes (kiln fumes)                                     | show English       | No Filipino source read; the English term is kept.                                                                                |
| carbon monoxide (CO), CO alarm                         | show English       | No Filipino source read; the English term is kept.                                                                                |
| metal fume fever, manganism                            | show English       | No Filipino source read; the English term is kept.                                                                                |
| safety data sheet (SDS; older: MSDS)                   | show English (SDS) | The safety data sheet rules as DOLE prints them, in English; no Filipino text read.                                               |
| GHS, pictogram, signal word, hazard statement          | show English       | No Filipino source read; the English term is kept.                                                                                |
| Not classified                                         | show English       | No Filipino source read; the English term is kept.                                                                                |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | show English       | No Filipino source read; the English term is kept.                                                                                |
| toxic, harmful                                         | show English       | No Filipino source read; the English term is kept.                                                                                |
| soluble, insoluble, slightly soluble                   | show English       | No Filipino source read; the English term is kept.                                                                                |
| swallow (ingestion), breathe in (inhalation)           | show English       | No Filipino source read; the English term is kept.                                                                                |
| acute, chronic                                         | show English       | No Filipino source read; the English term is kept.                                                                                |
| poison centre (poison line, poison control)            | show English       | Poison service named as published: National Poison Management and Control Center (UP-PGH), (02) 8524 1078 (PGH Citizen's Charter) |
| blood lead test, blood lead reference value            | show English       | No Filipino source read; the English term is kept.                                                                                |
| lead-free (leadless)                                   | show English       | No Filipino source read; the English term is kept.                                                                                |
| food safe (food-safe)                                  | show English       | No Filipino source read; the English term is kept.                                                                                |
| leach test (laboratory leach test, metal release test) | show English       | No Filipino source read; the English term is kept.                                                                                |
| liner glaze                                            | show English       | No Filipino source read; the English term is kept.                                                                                |
| contact dermatitis, barrier cream                      | show English       | No Filipino source read; the English term is kept.                                                                                |
| infrared (IR), IR-rated welding glasses, shade 3       | show English       | No Filipino source read; the English term is kept.                                                                                |
| combustible, clearance, dedicated circuit              | show English       | No Filipino source read; the English term is kept.                                                                                |

### 2.8 The app's own words

| English                                                                                | Filipino     | Notes                                              |
| -------------------------------------------------------------------------------------- | ------------ | -------------------------------------------------- |
| recipe (Recipes)                                                                       | show English | No Filipino source read; the English term is kept. |
| studio notebook (notebook)                                                             | show English | No Filipino source read; the English term is kept. |
| material (Materials)                                                                   | show English | No Filipino source read; the English term is kept. |
| My materials                                                                           | show English | No Filipino source read; the English term is kept. |
| Standard (standard materials)                                                          | show English | Standard clays on the clay pages: karaniwan.       |
| library                                                                                | show English | No Filipino source read; the English term is kept. |
| additive (Additives)                                                                   | show English | No Filipino source read; the English term is kept. |
| amount (Amount)                                                                        | show English | No Filipino source read; the English term is kept. |
| Share                                                                                  | show English | No Filipino source read; the English term is kept. |
| To percent, To parts, Scale to a batch, Scale                                          | show English | No Filipino source read; the English term is kept. |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | show English | No Filipino source read; the English term is kept. |
| Unity formula (Unity)                                                                  | show English | No Filipino source read; the English term is kept. |
| Wildcards                                                                              | show English | No Filipino source read; the English term is kept. |
| Compare                                                                                | show English | No Filipino source read; the English term is kept. |
| Save, Save and add next recipe, Save as a copy, Print                                  | show English | No Filipino source read; the English term is kept. |
| swap (Try modern materials and compare, Undo the swap)                                 | show English | No Filipino source read; the English term is kept. |
| like for like, gram for gram, one for one, pound for pound                             | show English | No Filipino source read; the English term is kept. |
| Suggest amounts and compare                                                            | show English | No Filipino source read; the English term is kept. |
| Replace lead (Replace lead and compare)                                                | show English | No Filipino source read; the English term is kept. |
| Match with what I have (Match and compare)                                             | show English | No Filipino source read; the English term is kept. |
| materials on hand (the shelf)                                                          | show English | No Filipino source read; the English term is kept. |
| Materials to try, Must use                                                             | show English | No Filipino source read; the English term is kept. |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | show English | No Filipino source read; the English term is kept. |
| Discontinued, Hard to get, Historical                                                  | show English | No Filipino source read; the English term is kept. |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | show English | No Filipino source read; the English term is kept. |
| Kind (All kinds)                                                                       | show English | No Filipino source read; the English term is kept. |
| Sold in, Where you work                                                                | show English | No Filipino source read; the English term is kept. |
| Firing logs (firing record)                                                            | show English | No Filipino source read; the English term is kept. |
| field, row                                                                             | show English | No Filipino source read; the English term is kept. |
| trial (Your trial, Try it now, Discard trial)                                          | show English | No Filipino source read; the English term is kept. |
| Typing amounts                                                                         | show English | No Filipino source read; the English term is kept. |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | show English | No Filipino source read; the English term is kept. |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | show English | No Filipino source read; the English term is kept. |
| Light or dark, Colors                                                                  | show English | No Filipino source read; the English term is kept. |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | show English | No Filipino source read; the English term is kept. |
| Lead (Off, On, Turn lead on, Keep it off)                                              | show English | No Filipino source read; the English term is kept. |
| English terms (Show the English after key terms)                                       | show English | No Filipino source read; the English term is kept. |
| Translation notice (About this translation, Suggest a correction, Read the English)    | show English | No Filipino source read; the English term is kept. |
| Trash                                                                                  | show English | No Filipino source read; the English term is kept. |
| Remove (Yes, remove), Delete my account                                                | show English | No Filipino source read; the English term is kept. |

### 2.9 Signing in

No Filipino help page from Google or Apple was read, so every row is show English. A translator keeps the English word for each of these and says so in the flags. Native check before any go-live.

| English               | Filipino     | Notes                                                                |
| --------------------- | ------------ | -------------------------------------------------------------------- |
| two-step sign-in      | show English | No Filipino help page read. The English writes "two-step" as a word. |
| authenticator app     | show English | No Filipino help page read.                                          |
| setup key             | show English | No Filipino help page read.                                          |
| QR code               | show English | Commonly kept in English.                                            |
| passkey               | show English | No Filipino help page read.                                          |
| recovery code         | show English | No Filipino help page read.                                          |
| the code from the app | show English | No Filipino help page read.                                          |
| security key          | show English | No Filipino help page read.                                          |
| sign in               | show English | No Filipino help page read.                                          |
| sign out              | show English | No Filipino help page read.                                          |
| account               | show English | No Filipino source read.                                             |
| password              | password     | Native check: kept as the English spelling.                          |
| trusted device        | show English | No Filipino help page read.                                          |

## 3. Never translated

From terms.md, unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), SK numbers as printed (SK 022, SK 015a, SK 6a, SK 20), and the "o'clock" bend positions (the words around them change; the clock figure stays).
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µg/cm², µm (inches and feet take the language's word: see Numbers and units).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, KF94, KF80, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, JIS R 8101, the numbers of Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" as an abbreviation; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics and the other suppliers named; the poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}` and the rest, and `<b>`, `<settings>` and other tags.

Added for Filipino:

- **Philippine product names** as on the bag or list (Tahanan Pottery's and Odangputik's product names), never "corrected" to this page's spelling.
- **Philippine bodies and services:** DOLE, DOH, DOST, DTI, DILG, UP-PGH and the National Poison Management and Control Center; the 911 emergency number.
- **The law's names:** the Occupational Safety and Health Standards, Rule 1070, Table 8a, with its dates as the region data gives them.
- **Japanese names** in the firing guide and region notes: Hepburn romanization with the English gloss, never Japanese script.

## Words that look alike across languages but are traps

- **glaze**: Polish _glazura_ is wall tile; in Filipino, pahid is a coat, not a glaze; show English.
- **kiln**: Filipino hurno and Spanish horno are an oven or a kiln; make the kiln sense clear.
- **respirator**: Filipino respirador and Spanish respirador can mean a hospital ventilator; make the mask sense clear.
- **china clay**: "china" is porcelain, not the country.
- **soda**: potters' "soda" is the oxide Na₂O; soda ash is Na₂CO₃.
- **silica**: the oxide SiO₂, not silicon (the element) or silicone (the rubber).

## Clay labels (2026-12)

| English                                                        | Filipino                                                                 | Note                                                                                                            |
| -------------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| shrinkage (drying, firing, total)                              | pagliit (pagliit sa pagpapatuyo, pagliit sa pagluluto, kabuuang pagliit) | As the clay pages and the clay guide write it. Summary line "shrinkage 12%" → "pagliit 12%".                    |
| water absorption (absorption)                                  | pagsipsip ng tubig (pagsipsip)                                           | As the clay pages; summary line "absorption 1%" → "pagsipsip 1%".                                               |
| water of plasticity                                            | tubig para sa plastisidad                                                | Data-sheet heading, as the clay file's other labels.                                                            |
| particle size                                                  | laki ng butil                                                            | Data-sheet heading, as the root file and the records write it.                                                  |
| dry strength                                                   | tuyong tibay                                                             | Data-sheet heading, as the records write it.                                                                    |
| terra cotta, red earthenware, white earthenware                | show English: terra cotta; pulang earthenware; puting earthenware        | Body classes, as the clay guide's table. "Terra cotta or red earthenware" → "Terra cotta o pulang earthenware". |
| flameware, paper clay                                          | show English                                                             | No Filipino source read.                                                                                        |
| sculpture                                                      | eskultura                                                                | Body class "Sculpture or raku" → "Eskultura o raku"; forming method "Eskultura". Usage.                         |
| throwing, handbuilding                                         | paghubog sa gulong; paghubog gamit ang kamay                             | Forming methods; throwing as the clay guide writes it. Native check.                                            |
| slip casting, pressing                                         | pagbuhos ng slip sa molde; pagdiin sa molde                              | Forming methods, after the clay guide's "binuhos sa molde". Native check.                                       |
| extruding                                                      | pag-extrude                                                              | Forming method, as the records' "i-extrude".                                                                    |
| jiggering, jollying                                            | show English                                                             | "Jiggering or jollying" → "Jiggering o jollying".                                                               |
| casting slip, terra sigillata                                  | show English                                                             | As the clay file.                                                                                               |
| fire clay, plasticizer, grog, molochite, kyanite, pyrophyllite | show English                                                             | Material classes, as the records. "Kyanite, pyrophyllite or refractory" → "Kyanite, pyrophyllite o refractory". |
| boiling water, ice water                                       | kumukulong tubig; tubig na may yelo                                      | Glaze-fit tests BWIW and IWCT, as the clay guide; IWCT, BWIW and GBBT keep their names.                         |
| pressure cooker, autoclave                                     | show English                                                             | Glaze-fit test.                                                                                                 |
| glaze-body bend test (GBBT)                                    | pagsubok sa pagbaluktot ng glaze at katawan (GBBT)                       | No source. Native check.                                                                                        |
| fit result: passed, crazed, shivered                           | pumasa; nagka-crazing; nagka-shivering                                   | As the clay guide and the clay file's fit notes.                                                                |
