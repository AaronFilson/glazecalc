# Igbo: ntụzịaka ụdị ide na nchịkọta okwu (style sheet and glossary)

The rules and terms for translating Glazecalc into Igbo (`ig`), standard Igbo (Igbo Izugbe) in the Ọnwụ orthography, as
Nigerian schools and the Society for Promoting Igbo Language and Culture (SPILC) write it, for potters in Nigeria. Read
[README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every ig message and guide
follows this page. Nigeria has no region in the app yet; it fires by temperature (°C) by default.

**Notice.** Igbo is a `plainNotice` language (`lib/regions/languages.js`): machine translation of Igbo is weak
(docs/i18n-plan.md, "After the EU").

**What the sources could and could not give** (research 2026-11-01). Igbo pottery (Ishiagu, Inyi, Afikpo; women potters,
open firing) gives everyday words: _ụrọ_ (clay), _ite_ (pot), _ọkpụ ite_ (potter). The University of Nigeria, Nsukka's
ceramics teaching is in English, so most technical terms are **English loans**, written as English spells them with a
short Igbo gloss. Rows with no source read today are **Native check**; the owner's ruling of 2026-11-01 holds.

Main sources, cited below by short name:

- **Echeruo**: Michael J. C. Echeruo, _Igbo–English Dictionary_ (1998), and Kay Williamson's _Igbo–English Dictionary_:
  everyday words (_ụrọ_, _ite_, _ájá_, _nsí_). Known works; not re-read online today.
- **SPILC / Nkọwa**: the standard Igbo orthography (Ọnwụ, 1961) and SPILC's _Igbo Metalanguage_ (Ọkọwa Okwu) for school
  terms.
- **Google / MS**: Google's and Microsoft's Igbo interfaces (_Chekwaa_ Save, _Hichapụ_ Delete, _Kagbuo_ Cancel,
  _Ntọala_ Settings, _Banye_ / _Pụọ_). **Native check**.
- **CLDR**: Node 24 `Intl` for ig (scratch/round10/c-l34/intl-and-fonts.mjs): "12,345.5", dates "14 Ọktoba 2026",
  times "20:05"; plural category `other` **only**. Chrome lacks Igbo's data; the app writes it from Node's
  (`scripts/locale-fallback.mjs`, ig-NG).

Not reached: an Igbo ceramics course page, an SDS in Igbo, Nigerian law in Igbo.

## 1. Style sheet

**Letters and NFC.** The dotted vowels and ṅ are letters of their own, never plain i o u n: **ị** (U+1ECB), **ọ**
(U+1ECD), **ụ** (U+1EE5), **ṅ** (U+1E45), and their capitals Ị Ọ Ụ Ṅ, precomposed (NFC). Digraphs _ch gb gh gw kp kw
nw ny sh_ as written. Tone marks are **not** written in running text (standard practice), only where two words would
otherwise be confused in a warning; then high tone acute, low tone grave, on the precomposed letter, NFC
(_ọ́_ = ọ + U+0301).

**Register.** Respectful and plain: one reader addressed as _gị_ / the imperative singular ("Họrọ ihe eji arụ ọrụ.",
"Fụchaa glaze ugboro abụọ."). The plural _unu_ for one reader sounds formal-distant in software; **Native check**.

**Buttons, menu items, headings, field labels and tab names.**

- Buttons and menu commands: the imperative: "Chekwaa", "Chekwaa dịka mbipụta", "Bipụta", "Tụlee", "Tinye ihe",
  "Hichapụ", "Ee, wepụ". No full stop.
- Headings and tabs: a noun phrase ("Usoro glaze", "Ntọala", "Ndekọ ọkụ").
- Field labels: a noun, with the colon where the English has one.
- Ongoing actions: "Na-ewepụ…", "Na-ebugo…".

**Capitalisation.** Sentence case; capital dotted letters precomposed (Ọ, not O + combining dot).

**Punctuation and spacing.** Latin, as English. Ranges: en dash, unit once.

**Numbers.** Digits 0–9 always. Decimal **point** (1.5), thousands with a comma (12,500 g); four-digit temperatures as
the English writes them (1222 °C). Dates as the app prints them. The 24-hour clock (20:00).

**Plural forms.** CLDR ig has only `other`: every plural message has a single `other` form with `#` (as Japanese).
Igbo nouns do not change for the plural; the number says it:

```
{count, plural, other {Agbakwunyela ihe #}}
```

**Cones.** The loan **cone** ("cone 6", "gbaa ọkụ ruo cone 6"). Seger and SK cones never converted. **Native check**.

**The unity formula.** "UMF (unity molecular formula)" at first use. English kept: UMF, LOI, SG.

**Feature names and the guides' titles.** **Native check** on all.

| English                                   | ig                                              |
| ----------------------------------------- | ----------------------------------------------- |
| Compare                                   | Tụlee                                           |
| Settings                                  | Ntọala                                          |
| Library                                   | Ọbá akwụkwọ                                     |
| My materials                              | Ihe m                                           |
| Glazing basics                            | Ntọala glaze                                    |
| How to make a glaze                       | Otu esi eme glaze                               |
| Safe mixing and ventilation               | Ịgwakọta n'enweghị ihe ize ndụ na ikuku dị ọcha |
| Firing a basic kiln                       | Ịgba ọkụ na kiln dị mfe                         |
| Don't poison your family                  | **Enyela ezinụlọ gị nsí**                       |
| Learn with John Britt's free glaze course | Mụta na nkuzi glaze n'efu nke John Britt        |

**Pitfalls.**

- _agba_ / _ụcha_ is colour or paint: never "glaze".
- A kiln is not _ekwu_ (the cooking hearth) or an oven: keep **kiln** with a gloss (_ebe a na-agba ite ọkụ_) at first
  use. **Native check**.
- _ala_ is soil and land; clay is **ụrọ**.
- No settled Igbo word for the metal lead was found (dictionaries vary; the English "lead" also means "to lead"):
  write **lead (Pb)** as a loan, with the symbol in every warning. **Native check**.

## 2. Glossary

**show English** marks terms whose English a reader can ask to see.

### 2.1 Glaze, materials and chemistry

| English                        | ig                                                                 | Notes                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| glaze **show English**         | glaze                                                              | Loan. **Native check**                                                                                       |
| UMF, LOI, SG                   | UMF, LOI, SG                                                       | Kept.                                                                                                        |
| oxide                          | oxide                                                              | Loan.                                                                                                        |
| gloss, matte                   | na-egbuke egbuke, anaghị egbuke (matte)                            | **Native check**                                                                                             |
| raw materials                  | ihe eji arụ ọrụ; ihe                                               | **Native check**                                                                                             |
| feldspar, kaolin, silica, frit | feldspar, kaolin, silica, frit                                     | Loans.                                                                                                       |
| colorant                       | ihe na-enye agba                                                   | **Native check**                                                                                             |
| lead, barium, cadmium          | lead (Pb), barium, cadmium                                         | Loans; symbols kept.                                                                                         |
| lead compounds                 | ihe ndị nwere lead (Pb)                                            | Never _ogige_ (a yard). **Native check**                                                                     |
| opaque, opacifier              | ghara ikwe ka ìhè gafee; opacifier (ihe na-eme ka ìhè ghara ịgafe) | Stops light passing through (usually white); never _ọchịchịrị_ (dark), not _ghara ịhụ ụzọ_. **Native check** |
| clear (glaze)                  | doro anya (transparent)                                            | Lets light through; never _ọcha_ (white). **Native check**                                                   |
| soluble, dissolves             | na-agbaze na mmiri                                                 | In water or the body; the kiln's melting is _ịgbaze n'ọkụ_. **Native check**                                 |
| additive                       | ihe mgbakwunye                                                     | **Native check**                                                                                             |

### 2.2 Clay, ware, kilns and firing

| English                           | ig                                | Notes                     |
| --------------------------------- | --------------------------------- | ------------------------- |
| pottery, potter                   | ịkpụ ite; ọkpụ ite                | Echeruo. **Native check** |
| clay                              | ụrọ                               | Echeruo.                  |
| pot                               | ite                               | Echeruo.                  |
| earthenware, stoneware, porcelain | earthenware, stoneware, porcelain | Loans.                    |
| bisque                            | bisque (ọkụ mbụ)                  | **Native check**          |
| kiln                              | kiln                              | Loan. **Native check**    |
| firing, to fire                   | ịgba ọkụ; gbaa ọkụ                | **Native check**          |
| cooling                           | ịjụ oyi                           | **Native check**          |

### 2.3 Defects and making

| English              | ig                                                         | Notes                                                                                               |
| -------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| crazing              | crazing (obere mgbawa)                                     | **Native check**                                                                                    |
| leaching, leach test | leaching (ịhapụ metal); nnwale metal na-apụta (leach test) | Metals in general (lead, cadmium, barium…), never lead alone; _metal_, not _igwe_. **Native check** |
| blister(ing)         | afụ (blister)                                              | Not _ọkpụ_. **Native check**                                                                        |
| clouding             | nke na-adịghị doro anya (clouding)                         | Never "dark". **Native check**                                                                      |
| kiln wash            | kiln wash (ihe mkpuchi shelf na-eguzogide ọkụ)             | The shelf coating. **Native check**                                                                 |
| witness cone         | cone akaebe (witness cone)                                 | Not _cone onye akaebe_; the firing guide keeps the loan after its gloss. **Native check**           |
| early, too soon      | tupu oge eruo                                              | Never _n'ụtụtụ_ (in the morning) for "early". **Native check**                                      |
| less, fewer, reduce  | belata; obere karịa                                        | Never "a little more". **Native check**                                                             |
| inch, foot           | inch, ft (loans as the English writes them)                | **Native check**                                                                                    |
| batch                | batch                                                      | Loan.                                                                                               |
| scale                | ihe ọtụtụ                                                  | **Native check**                                                                                    |
| sieve                | nyọ (verb); ihe nyọ                                        | **Native check**                                                                                    |
| test tile            | test tile                                                  | Loan.                                                                                               |

### 2.4 Health and safety

Never softened: a lead, barium or silica warning reads as strongly as the English. Chemical names and figures in
English and digits.

| English                       | ig                                    | Notes                                                                                                                                            |
| ----------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| dust                          | ájá; uzuzu                            | Echeruo. **Native check**                                                                                                                        |
| respirable crystalline silica | uzuzu crystalline silica a na-eku ume | Keep "crystalline". **Native check**                                                                                                             |
| safety data sheet (SDS)       | mpempe data nchekwa (SDS)             | One form everywhere; not _akwụkwọ data nchekwa_, _mpempe akwụkwọ data nchekwa_ or English. Bare "SDS" where the English has it. **Native check** |
| combustible                   | na-ere ọkụ                            | **Native check**                                                                                                                                 |
| silicosis                     | silicosis (ọrịa ngụgụ)                | **Native check**                                                                                                                                 |
| respirator                    | respirator                            | Loan.                                                                                                                                            |
| poison, toxic                 | nsí; nwere nsí                        | Echeruo.                                                                                                                                         |
| food safe                     | dị mma maka nri                       | **Native check**                                                                                                                                 |
| lead-free                     | enweghị lead (lead-free)              | **Native check**                                                                                                                                 |
| at most / no more than        | agaghị karịa                          | "less than" is _erughị_: never for "at most".                                                                                                    |
| at least                      | opekata mpe                           |                                                                                                                                                  |

**Who to call.** Nigeria is not in the region data: no number is named. Nigeria 112 is **not verified** on an official
page; no poison line confirmed.

### 2.5 The app's own words

| English              | ig                                                           |
| -------------------- | ------------------------------------------------------------ |
| recipe               | usoro glaze (bare _usoro_ only after it in the same passage) |
| notes                | ndetu; notebook: akwụkwọ ndetu                               |
| access token         | token nnweta                                                 |
| Save, Save as a copy | Chekwaa, Chekwaa dịka mbipụta                                |
| Delete, Remove       | Hichapụ, Wepụ                                                |
| Cancel               | Kagbuo                                                       |
| Sign in, Sign out    | Banye, Pụọ                                                   |
| account, password    | akaụntụ, okwuntughe                                          |
| Translation notice   | "AI sụgharịrị ibe a site n'asụsụ Bekee."                     |

**Native check** on the whole table.

### 2.6 Round 14 terms (2026-11-04)

No Igbo ceramics source read; built from Echeruo's everyday words (_ntụ_ ash, _ahịhịa_ straw, _osikapa_ rice, _nkume_
stone, _apịtị_ mud). **Native check** on all.

| English                    | ig                                           | Notes                             |
| -------------------------- | -------------------------------------------- | --------------------------------- |
| wood ash                   | ntụ osisi                                    |                                   |
| synthetic ash (合成土灰)   | ihe nnọchi e mepụtara (synthetic) maka 土灰  | Japanese name kept.               |
| rice-straw ash (藁灰)      | ntụ ahịhịa osikapa                           |                                   |
| isu ash (柞灰)             | ntụ isu                                      |                                   |
| porcelain stone (瓷石)     | nkume porcelain                              |                                   |
| caustic                    | na-ere akpụkpọ ahụ (caustic)                 | English kept for the safety text. |
| powder; sludge             | ntụ; apịtị                                   |                                   |
| drop-and-hold; hold        | ibelata na ichere; nchere                    |                                   |
| glass former; stabilizer   | onye na-ewu iko; onye na-eme ka ọ kwụsie ike |                                   |
| line blend, triaxial blend | line blend, triaxial blend                   | Loans.                            |

## 3. Never translated

Formulas, cone numbers, units, codes, kiln makers, trade names, placeholders and tags; **UMF, LOI, SG, Orton, Seger,
HEPA, FFP2/FFP3, N95, GHS codes**; Glazecalc.

## 4. Choices for the owner and a native potter

1. **lead** as an English loan with (Pb): no Igbo word confirmed. A native reader to supply one.
2. **Tone marks** left out of running text (standard): confirm.
3. **_gị_ (singular)** for the reader: confirm.

## Clay labels (2026-12)

| English                               | Igbo                                          | Note                                                                                                                                                          |
| ------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shrinkage                             | mbelata nha                                   | As the clay file and the clay guide. **Native check**                                                                                                         |
| water absorption                      | mmịnye mmiri                                  | As the clay file. **Native check**                                                                                                                            |
| water of plasticity                   | mmiri plasticity                              | As `materialSheet.waterOfPlasticity`. **Native check**                                                                                                        |
| particle, particle size               | mkpụrụ; nha mkpụrụ                            | As the records, the root and the clay guide; never _akụkụ_ ("side", "part", "layer"). **Native check**                                                        |
| finer than 1 µm                       | mkpụrụ dị obere karịa 1 µm                    | Particles smaller than. **Native check**                                                                                                                      |
| dry strength                          | ike akọrọ                                     | _akọrọ_ as the clay file's "dry". **Native check**                                                                                                            |
| density of the solids                 | density nke ihe siri ike                      | _density_ in every file (clay `bulkDensity`, root, records, recipe, making-a-glaze; not _njupụta_); _ihe siri ike_ as the records' "solids". **Native check** |
| fired at cone                         | cone a gbara ọkụ                              | Data-sheet heading. **Native check**                                                                                                                          |
| standard (clay)                       | ọkọlọtọ                                       | As _Ụrọ ọkọlọtọ_.                                                                                                                                             |
| clay body (a kind)                    | ụrọ                                           | As the clay file (`newClayHeading`, `import.saveAsClay`).                                                                                                     |
| red, white earthenware                | earthenware uhie; earthenware ọcha            | The clay guide's table: "Earthenware ọcha"; "Terra cotta" stays. Never _ite ụrọ_. **Native check**                                                            |
| flameware                             | flameware                                     | Loan, like stoneware; not _ite ọkụ_.                                                                                                                          |
| sculpture                             | akpụrụakpụ; making one: ịkpụ akpụrụakpụ       | Never _ihe ọkpụkpụ_ (the mould). **Native check**                                                                                                             |
| paper clay                            | ụrọ akwụkwọ                                   | **Native check**                                                                                                                                              |
| throwing; handbuilding                | ịkpụ na wheel; ịkpụ n'aka                     | As the clay guide (`fields.forming` _Ụzọ ịkpụ_). **Native check**                                                                                             |
| slip casting; pressing                | ịwụnye slip n'ihe ọkpụkpụ; ịpịa n'ihe ọkpụkpụ | _ihe ọkpụkpụ_ as the records' plaster moulds. **Native check**                                                                                                |
| extruding                             | ịkpụ n'extruder                               | As the clay guide and the records; never _ịpị-_ (pressing). **Native check**                                                                                  |
| jiggering, jollying                   | jiggering, jollying                           | Loans.                                                                                                                                                        |
| casting slip, engobe, terra sigillata | casting slip, engobe, terra sigillata         | Loans, as the clay file and the records (not _mmiri ụrọ ịwụnye_); joining slip _slip njikọ_.                                                                  |
| fire clay                             | fireclay                                      | Loan, as the records.                                                                                                                                         |
| plasticizer                           | ihe na-enye plasticity                        | As the chemistry file and the records; non-plastic _enweghị plasticity_. **Native check**                                                                     |
| refractory (material)                 | ihe na-eguzogide ọkụ                          | As the records (not _na-anagide oké ọkụ_). **Native check**                                                                                                   |
| ice water; boiling water              | mmiri ice; mmiri na-esi ọkụ                   | As the clay guide.                                                                                                                                            |
| pressure cooker                       | ite nrụgide                                   | _nrụgide_ as the guide's steam pressure. **Native check**                                                                                                     |
| bend test                             | nnwale ịgbagọ                                 | **Native check**                                                                                                                                              |
| fit result: passed, crazed, shivered  | gafere; nwere crazing; nwere shivering        | As the clay file's benchmarks and the guide.                                                                                                                  |
