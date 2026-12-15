# Norsk bokmål: stilguide og ordliste (nb)

For translating Glazecalc into Norwegian Bokmål (`nb`), in standard written Bokmål (per Språkrådet / Bokmålsordboka) for potters in Norway (home region `NO`, EEA, wired in Round 19 Phase 0). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Norwegian message, guide, email, and famous-glaze entry follows this page: one Norwegian Bokmål word for one thing, kept strictly distinct from Swedish (`sv.md`) and Danish (`da.md`).

**What the sources gave and did not give.** Norwegian ceramics education (NDLA, Store norske leksikon) and Norwegian/Scandinavian ceramics suppliers (`scan-form.no`, `cerama.no`, `we.no`, `hjertholm.no`) use a well-established Bokmål ceramics vocabulary: **glasur**, **glassdanner**, **flussmiddel**, **stabilisator**, **fritte**, **feltspat**, **kritt** (kalsiumkarbonat), **kvarts**, **kaolin**, **leirgods**, **steingods**, **porselen**, **råbrenning** (råbrann), **glasurbrenning**, **smeltekjegle** (kjegle), **begitning**, **underglasur**, **krakelering**, **egenvekt**, and **Segerformel**. Norwegian regulatory terms are verified from **Arbeidstilsynet** (_respirabelt krystallinsk silika / kvartsstøv_, _grenseverdi_ `0,05 mg/m³`, _silikose_, _åndedrettsvern_), **Mattilsynet** (_matkontaktmaterialer_, _bly_, _kadmium_, _utlekking_), **Miljødirektoratet** (CLP: _sikkerhetsdatablad (SDS)_, varselord **Fare** / **Advarsel**), and **Giftinformasjonen** (`22 59 13 00`). Norwegian software conventions come from Apple and Google `nb-NO` (_Innstillinger_, _Logg inn_, _Passord_, _Passnøkkel_, _Tofaktorautentisering_, _Lagre_, _Slett_). American manual-kiln, Kiln-Sitter, and fuel-firing log labels have no Norwegian supplier equivalent and are marked **No source** and **Native check**.

Main sources, cited below by short name (verified 2026-12-03):

- **SNL / NDLA**: Store norske leksikon ([snl.no](https://snl.no/)) and Nasjonal digital læringsarena ([ndla.no](https://ndla.no/)): _keramikk_, _glasur_, _glassdanner_, _flussmiddel_, _stabilisator_, _leirgods_, _steingods_, _porselen_, _råbrenning_, _glasurbrenning_, _sintring_.
- **Scan-Form / Cerama NO**: Norwegian ceramics suppliers ([scan-form.no](https://scan-form.no/), [cerama.no](https://cerama.no/), [we.no](https://we.no/), [hjertholm.no](https://hjertholm.no/)): _råbrenning_, _rågods_, _glasurbrenning_, _fritte_, _feltspat_, _kritt_, _kvarts_, _kaolin_, _begitning_, _underglasur_, _krakelering_, _smeltekjegle_, _Segerformel_, _egenvekt_.
- **Arbeidstilsynet**: [arbeidstilsynet.no](https://www.arbeidstilsynet.no/): _respirabelt krystallinsk silika_ (_kvartsstøv_), _grenseverdi_ (`0,05 mg/m³`), _silikose_, _åndedrettsvern_ (P3 / FFP3).
- **Mattilsynet**: [mattilsynet.no](https://www.mattilsynet.no/): _matkontaktmaterialer_, _keramikk_, _bly_, _kadmium_, _utlekking_ (_lekke ut_).
- **Miljødirektoratet**: [miljodirektoratet.no](https://www.miljodirektoratet.no/) (CLP-forordningen i Norge / EØS): _sikkerhetsdatablad (SDS)_, _varselord_ (**Fare**, **Advarsel**), _farepiktogram_, _faresetning_.
- **Giftinformasjonen**: Helsedirektoratet / Folkehelseinstituttet: **Giftinformasjonen** (`22 59 13 00`, døgnåpen); nødnummer **113** (medisinsk nødtelefon), **112** (politi), **110** (brann).
- **UI (nb-NO)**: Apple and Google Norwegian Bokmål help pages: _Innstillinger_, _Logg inn_, _Logg ut_, _Passord_, _Passnøkkel_, _Tofaktorautentisering_, _Konto_, _Lagre_, _Slett_, _Avbryt_, _Gjenopprettingskode_, _Klarert enhet_.
- **CLDR**: Node `v24.22.0` (`Intl` / CLDR 48, `docs/round-19-prep.md`): `Intl.PluralRules('nb')` → `['one', 'other']` (`one` for `1` only), decimal comma `,`, thousands NBSP (`1\u00a0234\u00a0567,89`), percent `5 %` (with space), `NOK` (`1\u00a0234,50 kr`), date `13. okt. 2026`, `latn` digits (`0–9`).

Not reached: full product bag labels of every Norwegian ceramics shop, Norsk Standard (NS-EN 1388) full text, and a Norwegian-language kiln-sitter manual. Unattested studio/kiln terms are marked **No source** and **Native check**.

## Choices for the owner and a Norwegian potter

- **Register:** Plain, impersonal Bokmål software register (imperatives without pronoun, definite noun for "your"), using lower-case **du / din / ditt / dine** only where naturalness requires addressing the reader (as Norwegian software and Arbeidstilsynet do; never _De_). Recommended.
- **Bisque — `råbrenning` / `rågods`:** Standard across Norwegian suppliers (`scan-form.no`, `we.no`) and NDLA, distinct from Swedish _skröj_ and Danish _forglødning_. Recommended.
- **Cone — `smeltekjegle` / `kjegle`:** `Orton-kjegle 6`, then `kjegle 6`; never call an Orton cone `Segerkjegle`. Recommended.
- **Unity formula — `Segerformel (UMF)`:** Established in Scandinavian ceramics education. Recommended.

## 1. Style sheet

### Register

Write **plain, direct Norwegian Bokmål** matching Språkrådet and Norwegian software conventions. Avoid stiff bureaucratic nominalisations and formal _De_.

- **Instructions and warnings:** imperative without pronoun ("Sikt glasuren to ganger.", "Bruk åndedrettsvern med P3-filter.", "Vei råvarene på en vekt med 0,01 g nøyaktighet.").
- **Descriptions:** make the material or glaze the subject ("Glasuren smelter sammen med skärven/godset.") or use natural active/s-passive ("Råvarene veies i gram."); generic **man** sparingly.
- **"your" / "my":** definite noun where natural ("kontoen", "egne råvarer", "prøveperioden"), or lower-case **du / din / ditt / dine** in guides and direct prompts. Never capitalised _Du_ or _De_.
- **Should, must, may:** keep strictly distinct:
  - `must` → **må** ("Gjenstanden må testes."); `must not` → **må ikke** / **skal ikke**
  - `should` → **bør** ("Du bør bruke hansker."); `should not` → **bør ikke**
  - `may` (hazard/possibility) → **kan** ("kan forårsake kreft"); `may` (permission) → **kan** / **har lov til**
  - Never translate _should_ as **skal** or **må** (weakens/strengthens safety force). "must be tested" → **må testes** (performed, not passed). "some fine quartz" → **noe fin kvarts** / **en del fin kvarts** (never "svært lite").

### Buttons, menus, headings, labels and tabs

- **Buttons and commands:** **imperative** ("Lagre", "Lagre som kopi", "Skriv ut", "Sammenlign", "Legg til råvarer", "Fjern", "Slett", "Avbryt", "Logg inn", "Logg ut").
- **Headings, tabs, page titles:** noun or noun phrase ("Oppskrifter", "Råvarer", "Brennlogger", "Innstillinger", "Kjegler og varmearbeid"). Action headings use infinitive without _å_ ("Lage en glasur", "Brenne en enkel ovn").
- **Field labels:** noun with colon where English has one, no space before `:` ("Navn på råvare:").
- **Confirmations:** "Lagret: {name}", "Fjernet".
- **Sentence case** everywhere (first word and proper names capitalised; days and months lower case: `oktober`).

### Punctuation, compounds and spacing

- **Quotation marks:** `«…»` (guillemets, Norwegian Språkrådet norm); inside them `‘…’`. Do not quote UI button names in running text (capital initial marks them: "Velg Sammenlign.", "under Innstillinger"); preserve tags like `<b>` or `<settings>`.
- **Compounds:** Norwegian writes compounds solid (_glasurbrenning_, _smeltekjegle_, _råvarebibliotek_), with a hyphen after digits, abbreviations, or proper names (_FFP3-maske_, _P3-filter_, _Orton-kjegle_, _SiO₂-innhold_, _Kiln-Sitter-bryter_).
- **No serial comma** before _og_ or _eller_.
- **Ranges:** en dash `–` without spaces, unit once at end (`1222–1240 °C`, `kjegle 06–04`, `1–3 %`).
- **Space before `%` and every unit:** `5 %`, `1222 °C`, `100 g`, `0,05 mg/m³`.

### Numbers, units, dates and times

- **Digits:** ASCII `0–9` only.
- **Decimal comma `,`** (`1,5 %`, `0,01 g`, `1,45`; keep `{{SG 1.45}}` verbatim in guides).
- **Thousands separator:** four-digit numbers ungrouped (`1222 °C`, `1000 g`); five digits and more grouped with non-breaking space U+00A0 (`12\u00a0500 g`, `1\u00a0234\u00a0567,89`). Never use `.` or `,` for thousands.
- **Percent:** `5 %` (with space, per CLDR `nb`).
- **Units:** keep international symbols (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `mm`, `cm`, `°C`, `°F`, `°Bé`, `%`, `mg/m³`). Inches and feet are **tommer** (`tomme` sg.) and **fot**, with metric figure in brackets (`12 tommer (30 cm)`).
- **Dates:** `13. okt. 2026` / `13. oktober 2026` (ordinal dot after day, lower-case month).
- **Clock times:** 24-hour clock (`08:00`, `20:00`, `08:00–17:00`).

### Plural forms

Node 24 CLDR (`Intl.PluralRules('nb')`) gives Norwegian Bokmål two categories: `one` (for `1` only) and `other` (for `0`, `1,5`, `2`, `5`, `21`, etc.).

| Category | Numbers                     | Example                                        |
| -------- | --------------------------- | ---------------------------------------------- |
| `one`    | `1` only                    | 1 råvare, 1 oppskrift, 1 kjegle                |
| `other`  | `0`, `1,5`, `2`, `5`, `21`… | 0 råvarer, 2 råvarer, 1,5 timer, 5 oppskrifter |

Write both `one` and `other` in every plural message, even for neuter nouns whose indefinite plural equals the singular (`one {# forsøk} other {# forsøk}`). Keep `=0 {…}` and `#` where English has them.

### Cones

- **Orton cones:** `Orton-kjegle 6` at first mention, then `kjegle 6`. Keep leading zeros (`kjegle 06`, `kjegle 04`).
- **SK cones:** `SK-kjegle` (`SK 6a`, JIS R 8101) only where English names SK cones.
- **Seger cones:** `Seger-kjegle` only where English names European Seger cones — never for Orton cones.
- **Direction:** "one number hotter" → **ett nummer varmere**; "one number cooler" → **ett nummer kaldere**. Never _høyere_ / _lavere_.

### The unity formula

**Segerformel (UMF)** at first mention, then **Segerformelen** (UI short: `Segerformel`, toggle `Molar / Segerformel`). "limit formula" is **grenseformel** (distinct from legal **grenseverdi**).

### Gender-neutral wording

Use neutral nouns (`keramiker`, `pottemaker`, `bruker`) and recast instead of _han/hun_. Avoid `-mann` compounds (`fagperson`, not _fagmann_).

### The reader in the guides

Short plain Bokmål sentences, imperatives for steps, material/glaze as subject in explanations. Preserve all `{#id}`, `{{…}}`, `:::`, `::`, callouts, table shapes, and links. Add `{{en: term}}` at first use per section for terms marked **show English**.

### The app's feature names

| English                       | Norwegian Bokmål (button, label) | In running text                     |
| ----------------------------- | -------------------------------- | ----------------------------------- |
| Compare                       | Sammenlign                       | sammenligningen; Sammenlign         |
| Suggest amounts (and compare) | Foreslå mengder (og sammenlign)  | Foreslå mengder                     |
| Match with what I have        | Tilpass til det jeg har          | Tilpass til det jeg har             |
| Replace lead                  | Erstatt bly                      | Erstatt bly                         |
| Settings                      | Innstillinger                    | innstillingene; under Innstillinger |
| Notebook                      | Notatbok                         | notatboken                          |
| Library                       | Bibliotek                        | biblioteket                         |
| Standard                      | Standard                         | standardråvarer                     |
| My materials                  | Egne råvarer                     | egne råvarer; fanen Egne råvarer    |
| Trial                         | Prøveperiode                     | prøveperioden                       |

### Law in Norway (EEA) and EU directives

Norway implements EU/EEA ceramic food-contact, CLP, and workplace safety rules through Norwegian regulations (_forskrifter_):

- **Comparators:** `at most` / `no more than` → **høyst** / **maksimalt** / **ikke over**; `less than` / `under` → **under** / **mindre enn**; `at least` / `or more` → **minst** / **eller mer**; `more than` / `over` → **over** / **mer enn**. Never translate _at most_ as _under_.
- **Silica (Arbeidstilsynet):** **grenseverdi** for **respirabelt krystallinsk silika (kvartsstøv)** (`0,05 mg/m³`, 8-timers gjennomsnitt); **åndedrettsvern** (FFP3 / P3).
- **Food contact (Mattilsynet, Matkontaktforskriften):** implements EU Directive 84/500/EEC (amended by 2005/31/EC) for **matkontaktmaterialer** of **keramikk** (**bly** og **kadmium**).
- **CLP (Miljødirektoratet):** **sikkerhetsdatablad (SDS)**, **varselord** (**Fare**, **Advarsel**), **farepiktogram**, **faresetning**.
- **Emergency & poison:** **113** (medisinsk nødtelefon), **112** (politi), **110** (brann), **Giftinformasjonen** (`22 59 13 00`, døgnåpen).
- **EU directives in Norwegian:** `rådsdirektiv 84/500/EØF` (endret ved direktiv `2005/31/EF`), `direktiv (EU) 2017/2398`, `forordning (EF) nr. 1272/2008` (CLP).

### Pitfalls

- **glasur vs lasur vs emalje vs lakk:** Ceramic glaze is **glasur**; never _lasur_ (wood stain), _emalje_ (enamel on metal), or _lakk_ (varnish).
- **steingods vs leirgods:** Stoneware is **steingods**; earthenware is **leirgods**.
- **kvarts vs kiseldioxid vs silisium vs silikon:** SiO₂ is **silisiumdioksid** (oxide) / **kvarts** (material on the bag); **silisium** is the element Si; **silikon** is silicone rubber. Never _silikon_ for silica.
- **soda vs natrium / pottaske vs kalium:** In Norwegian, **soda** is sodium carbonate (Na₂CO₃) and **pottaske** is potassium carbonate (K₂CO₃). Potters' oxides in UMF are **natrium (Na₂O)** and **kalium (K₂O)**.
- **respirator vs åndedrettsvern:** In Norwegian, **respirator** means a hospital ventilator! Always write **åndedrettsvern** (or **støvmaske** with filter class) for a filtering mask.
- **krakelering vs krakelyr:** Unwanted crazing is **krakelering**; intentional decorative crackle is **krakelyr** (or _tilsiktet krakelering_).
- **råbrenning vs kjeks:** Bisque is **råbrenning** / **rågods** (not Swedish _skröj_, not food _kjeks_).
- **keramikkovn vs stekeovn:** Kiln is **keramikkovn** (or **ovn** in clear ceramics context); kitchen oven is **stekeovn**.
- **brenning vs brann:** Firing is **brenning**; a destructive fire is **brann**.
- **guide vs bruksanvisning:** App guides are **veiledninger** (_veiledning_); a kiln/controller manual is **bruksanvisning**.

## 2. Glossary

Nouns note gender (`en`, `et`) where helpful. Terms marked **show English** take `<en>…</en>` or `{{en: …}}`.

### 2.1 Glaze and its chemistry

| English                                      | Norwegian Bokmål                                           | Notes                                                                                                                        |
| -------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| glaze                                        | glasur (en; -en, -er); glasere; glasert gods               | **show English**. SNL, NDLA, Scan-Form. Not _lasur_, _emalje_, _lakk_.                                                       |
| glass former                                 | glassdanner (en; -e)                                       | **show English**. SNL / NDLA. UI: "Glassdannere – RO₂".                                                                      |
| flux                                         | flussmiddel (et; flussmidler)                              | **show English**. NDLA, Scan-Form. UI: "Flussmidler – R₂O og RO".                                                            |
| stabilizer                                   | stabilisator (en; -er)                                     | **show English**. NDLA. UI: "Stabilisatorer – R₂O₃".                                                                         |
| oxide                                        | oksid (et; -er)                                            | Formulas unchanged.                                                                                                          |
| R₂O and RO                                   | R₂O og RO                                                  | Symbols kept.                                                                                                                |
| alkali, alkaline                             | alkali (et; alkalier); alkalisk, alkalirik                 | R₂O oxides, not pH (_basisk_).                                                                                               |
| unity molecular formula (UMF)                | Segerformel (en; Segerformelen) (UMF)                      | **show English**. Scan-Form / Nordic ceramics.                                                                               |
| unity                                        | normert til 1; i Segerformelen                             | UI toggle "Molar / Segerformel".                                                                                             |
| limit formula (target formula)               | grenseformel (en; grenseformler)                           | **show English**. Distinct from legal _grenseverdi_. Native check.                                                           |
| silica to alumina ratio                      | forholdet silisiumdioksid til aluminiumoksid               | **show English**. UI: "Forholdet silisiumdioksid til aluminiumoksid: {ratio}".                                               |
| flux balance                                 | flussmiddelbalanse (en)                                    | No source. Native check.                                                                                                     |
| oxide analysis (analysis, chemical analysis) | oksidanalyse (en); kjemisk analyse                         | Standard chemistry.                                                                                                          |
| formula (raw formula, fired)                 | formel (en; formler); råformel; brent                      |                                                                                                                              |
| loss on ignition (LOI)                       | glødetap (et) (LOI)                                        | **show English**. Standard Norwegian lab term (_glødetap_). Native check.                                                    |
| mole                                         | mol (et; pl. mol)                                          | SI unit.                                                                                                                     |
| molecular weight                             | molekylvekt (en)                                           | Standard chemistry.                                                                                                          |
| equivalent weight, fired weight              | ekvivalentvekt (en); brent vekt                            | UI columns. No source. Native check.                                                                                         |
| melt (noun)                                  | smelte (en; smelten)                                       | Molten glaze in kiln.                                                                                                        |
| thermal expansion (expansion)                | varmeutvidelse (en); utvidelseskoeffisient (en)            | **show English**. UI: "Utvidelse, ×10⁻⁶/°C".                                                                                 |
| stiff, fluid, runny (viscosity)              | tregtflytende, lettflytende, rennende; viskositet (en)     | Standard rheology.                                                                                                           |
| raw, fired                                   | rå, ubrent; brent                                          | "rå kaolin" → _ukalsinert kaolin_; "raw lead" → _ufrittet bly_.                                                              |
| gloss, satin, matte                          | blank, silkematt, matt                                     | Ceramic surface finishes. Native check.                                                                                      |
| opaque, transparent, translucent, clear      | opak (dekkende), transparent, gjennomskinnelig; klarglasur | Distinguish _transparent_ from translucent _gjennomskinnelig_ (porcelain). Clear glaze is **klarglasur**, never bare _Klar_. |
| stable, durable                              | stabil; slitesterk, holdbar                                | _syrebestandig_ = acid-resistant.                                                                                            |
| crystals, crystalline                        | krystaller (en krystall); krystallinsk                     | _krystallinsk silika_ in safety text.                                                                                        |
| boron blue                                   | «borslør» (et)                                             | Keep quotes. No source. Native check.                                                                                        |
| celadon                                      | celadon (en)                                               | Palette: "Celadongrønn".                                                                                                     |
| tenmoku (temmoku)                            | tenmoku (en)                                               | Palette: "Tenmokurust".                                                                                                      |

### 2.2 Materials and oxides

| English                                           | Norwegian Bokmål                                    | Notes                                                                      |
| ------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------- |
| silica (SiO₂)                                     | silisiumdioksid (et) (SiO₂); råvare: kvarts (en)    | **show English**. Never _silisium_ (element) or _silikon_ (rubber).        |
| alumina (Al₂O₃)                                   | aluminiumoksid (et) (Al₂O₃)                         | Standard chemistry.                                                        |
| boron (B₂O₃)                                      | bor (et) (B₂O₃); bortrioksid                        | Never _borsyre_ (boric acid).                                              |
| potash (K₂O)                                      | kalium (et) (K₂O); kaliumoksid                      | **show English**. Safety guide _potash_ = _pottaske (kaliumkarbonat)_.     |
| soda (Na₂O)                                       | natrium (et) (Na₂O); natriumoksid                   | **show English**. Never _soda_ (Na₂CO₃).                                   |
| lithium (Li₂O)                                    | litium (et) (Li₂O); litiumoksid                     |                                                                            |
| calcium, lime (CaO)                               | kalsium (et) (CaO); kalk (en)                       | _kalsium_ in UMF; _kalk_ in lime frits.                                    |
| magnesium, magnesia (MgO)                         | magnesium (et) (MgO); magnesiumoksid                |                                                                            |
| barium (BaO), barium carbonate                    | barium (et) (BaO); bariumkarbonat                   |                                                                            |
| strontium (SrO)                                   | strontium (et) (SrO); strontiumkarbonat             |                                                                            |
| zinc (ZnO), zinc oxide                            | sink (en/et) (ZnO); sinkoksid                       | Bokmål spelling _sink_.                                                    |
| lead (PbO)                                        | bly (et) (PbO); blyoksid                            | Mattilsynet.                                                               |
| iron (red iron oxide, black iron oxide)           | jern (et); rødt jernoksid, svart jernoksid          |                                                                            |
| titanium, titania (TiO₂)                          | titan (et) (TiO₂); titandioksid                     |                                                                            |
| raw materials (materials)                         | råvarer (en råvare); materialer                     | Scan-Form / Cerama.                                                        |
| feldspar (spar)                                   | feltspat (en)                                       | **show English**. SNL, Scan-Form.                                          |
| potash feldspar, soda feldspar                    | kalifeltspat; natronfeltspat                        | Standard mineralogy.                                                       |
| nepheline syenite                                 | nefelinsyenitt (en)                                 | **show English**. Standard Norwegian geology.                              |
| Cornish stone (Cornwall stone, china stone)       | Cornish stone (Cornwall-stein)                      | Keep trade/geologic name. Native check.                                    |
| kaolin (UK: china clay)                           | kaolin (en/et)                                      | **show English**. Never _Kina_.                                            |
| calcined                                          | kalsinert                                           |                                                                            |
| ball clay                                         | ball clay (plastisk leire)                          | **show English**. Often kept as _ball clay_ in Nordic shops. Native check. |
| bentonite                                         | bentonitt (en)                                      |                                                                            |
| slip clay                                         | glasurleire (selvsmeltende leire)                   | No source. Native check.                                                   |
| whiting                                           | kritt (et) (kalsiumkarbonat)                        | **show English**. Scan-Form / Cerama.                                      |
| dolomite, talc                                    | dolomitt (en); talk (en)                            | Not _talkum_: every nb file says _talk_.                                   |
| wollastonite                                      | wollastonitt (en)                                   |                                                                            |
| flint                                             | flint (en)                                          | **show English**.                                                          |
| quartz (free quartz, free silica)                 | kvarts (en) (fri kvarts, fri silika)                | Arbeidstilsynet.                                                           |
| frit                                              | fritte (en; fritter)                                | **show English**. Scan-Form / Cerama.                                      |
| raw borates (borax, colemanite, ulexite)          | rå borater (boraks, kolemanitt, uleksitt)           |                                                                            |
| soda ash, bone ash, wood ash                      | kalsinert soda (natriumkarbonat); beinaske; treaske |                                                                            |
| colorant                                          | fargestoff (et) (fargeoksid)                        | **show English**. Native check.                                            |
| stain                                             | fargelegeme (et) (keramisk pigment)                 | **show English**. Factory-made stain. No source. Native check.             |
| cobalt, copper, chrome, manganese, nickel         | kobolt; kobber; krom; mangan; nikkel                | Bokmål _kobber_.                                                           |
| rutile                                            | rutil (en)                                          |                                                                            |
| opacifier                                         | blakningsmiddel (et) (opasifiseringsmiddel)         | No source. Native check.                                                   |
| zircon                                            | zirkon (en) (zirkoniumsilikat)                      | Distinct from _zirkoniumoksid_ (ZrO₂).                                     |
| suspender                                         | suspensjonsmiddel (et) (stillemiddel)               | No source. Native check.                                                   |
| refractory                                        | ildfast                                             | Standard Norwegian ceramics term.                                          |
| softening point, half-sphere point (fusion, flow) | mykningspunkt; halvkulepunkt (smelting, flyt)       | No source. Native check.                                                   |
| substitute (stand-in, replacement)                | erstatning (en) (erstatningsråvare)                 |                                                                            |

### 2.3 Clay, ware and firing stages

| English                         | Norwegian Bokmål                           | Notes                                      |
| ------------------------------- | ------------------------------------------ | ------------------------------------------ |
| clay body (body)                | leirmasse (en); gods (et)                  | **show English**. NDLA / SNL.              |
| ware (pot, piece)               | gods (et); gjenstand (en)                  |                                            |
| functional ware                 | bruksgods (et); bruksgjenstander           | Tableware for food and drink.              |
| hollowware, flatware            | hulgods; flatgods                          | Legal categories. Native check.            |
| earthenware                     | leirgods (et)                              | **show English**. SNL, NDLA.               |
| stoneware                       | steingods (et)                             | **show English**. SNL, NDLA.               |
| porcelain                       | porselen (et)                              | SNL, NDLA.                                 |
| vitreous, vitrification         | tettbrent (sintret); sintring (en)         | NDLA (_sintre_, _sintring_).               |
| porous, porosity                | porøs; porøsitet (en)                      | SNL.                                       |
| mature, maturity                | utbrent (moden); modning                   | Reached target firing state. Native check. |
| plastic, plasticity             | plastisk; plastisitet (en)                 |                                            |
| greenware                       | ubrent gods (rågods før brenning)          | **show English**. Native check.            |
| leather-hard                    | lærhard                                    | Cerama / Norwegian pottery.                |
| bone dry                        | knusktørr (beintørr)                       |                                            |
| bisque (UK: biscuit)            | råbrenning (en); rågods (et)               | **show English**. Scan-Form, we.no.        |
| glaze firing (UK: glost firing) | glasurbrenning (en)                        | **show English**. NDLA, we.no.             |
| once-firing (single firing)     | engangsbrenning (en)                       | **show English**. Native check.            |
| slip                            | begitning (en) / leirslam (et)             | Cerama (_begitning_).                      |
| engobe                          | engobe (en) (begitning)                    |                                            |
| underglaze                      | underglasur (en)                           | Scan-Form / Cerama.                        |
| foot                            | fotring (en) / bunn (en)                   | Unglazed foot of pot.                      |
| low fire, mid fire, high fire   | lavbrenning, mellomtemperatur, høybrenning |                                            |
| raku                            | raku (en)                                  | Japanese loanword.                         |

### 2.4 Kilns, cones and firing

| English                                                                     | Norwegian Bokmål                                                       | Notes                                                             |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | elektrisk keramikkovn; gassovn; manuell ovn                            | Not _stekeovn_.                                                   |
| firing, fire (verb), load                                                   | brenning (en); brenne; ovnsfylling (innsetting)                        | Not _brann_.                                                      |
| kiln shelf (shelf)                                                          | ovnsplate (en; ovnsplater)                                             |                                                                   |
| element                                                                     | varmeelement (et; -er)                                                 | Distinct from chemical _grunnstoff_.                              |
| cone (pyrometric cone)                                                      | smeltekjegle (en; -r); kjegle                                          | **show English**. SNL / Scan-Form.                                |
| cone number, cone chart                                                     | kjeglenummer; kjegletabell                                             | Keep leading zeros.                                               |
| self-supporting, large and small (junior) cones, bars                       | selvstående kjegler; store og små kjegler; staver                      | No source. Native check.                                          |
| witness cone                                                                | kontrollkjegle (en)                                                    | **show English**. No source. Native check.                        |
| cone pack                                                                   | kjeglepakke (en) (tre kjegler)                                         | **show English**. No source. Native check.                        |
| guide cone, firing cone, guard cone                                         | varselkjegle; målkjegle; sikkerhetskjegle                              | No source. Native check.                                          |
| heatwork                                                                    | varmearbeid (et)                                                       | **show English**. No source. Native check.                        |
| heating rate (rate, climb), peak                                            | stigningshastighet; topptemperatur                                     |                                                                   |
| ramp                                                                        | rampe (en) (temperaturstigning/-senkning)                              | **show English**. No source. Native check.                        |
| hold (soak)                                                                 | holdetid (en) (utjevning)                                              | **show English**. No source. Native check.                        |
| schedule (firing schedule, program, preset, segment)                        | brennkurve (en) (brennprogram, forhåndsinnstilling, segment)           |                                                                   |
| controller                                                                  | styring (en) (ovnkontroller)                                           |                                                                   |
| cone offset (offset)                                                        | kjeglejustering (en) (forskyvning)                                     | No source. Native check.                                          |
| kiln sitter (Kiln-Sitter, sitter)                                           | Kiln-Sitter (mekanisk bryter)                                          | **show English**. Keep Dawson trademark. No source. Native check. |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | følerpinne; klo; lodd; utløserplate; kjeglestøtter; rør; justeringsmal | No source. Native check.                                          |
| limit timer                                                                 | sikkerhetstidsur (et)                                                  | No source.                                                        |
| infinite switch (Off, Low, Medium, High)                                    | trinnløs bryter (Off, Low, Medium, High)                               | No source. Native check.                                          |
| pyrometer, thermocouple                                                     | pyrometer (et); termoelement (et)                                      | Standard Norwegian physics.                                       |
| peephole (spy hole)                                                         | kikkhull (et)                                                          |                                                                   |
| vent, downdraft vent, hood vent                                             | ovnsavtrekk; bunnavtrekk; avtrekkshette                                |                                                                   |
| candling (preheat)                                                          | forvarming (tørkefase)                                                 | **show English**. No source. Native check.                        |
| burnout                                                                     | utbrenning av organisk materiale                                       |                                                                   |
| red heat, dull red                                                          | rødglød; svak rødglød                                                  |                                                                   |
| quartz inversion                                                            | kvartssprang (et) (kvartsinversjon)                                    | **show English**. Nordic ceramics term. Native check.             |
| oxidation                                                                   | oksidasjon (en) (oksiderende brenning)                                 | **show English**.                                                 |
| reduction                                                                   | reduksjon (en) (reduserende brenning)                                  | **show English**.                                                 |
| atmosphere                                                                  | ovnsatmosfære (en)                                                     |                                                                   |
| drop-and-hold                                                               | senk-og-hold (drop-and-hold)                                           | **show English**. No source. Native check.                        |
| slow cooling (slow cool)                                                    | langsom avkjøling                                                      |                                                                   |
| underfired, overfired                                                       | underbrent; overbrent                                                  |                                                                   |
| kiln wash                                                                   | platebeskyttelse (en) (plateengobe)                                    | No source. Native check.                                          |
| stilt                                                                       | brennstøtte (en) (trefot)                                              | No source. Native check.                                          |
| cookie                                                                      | brennunderlag (et) (beskyttelsesbrikke)                                | Not _kjeks_. No source. Native check.                             |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | Seger-kjegler; Staffordshire-kjegler; Bullers-ringer; Holdcroft-staver | Keep proper names.                                                |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Spjeld; Primærluft; Sekundærluft; Brenner; Pilotflammer; Vifte         | Firing-log fields. Native check.                                  |
| Ox Probe                                                                    | Oksygensonde                                                           | Firing-log field.                                                 |
| Draw Tile                                                                   | Trekkprøve                                                             | Firing-log field. Native check.                                   |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta; Temp.forskjell; Kjegler topp; Kjegler bunn                      | Firing-log fields.                                                |
| Salt, Soda, Sawdust                                                         | Salt; Soda; Sagflis                                                    | Atmosphere firing fields.                                         |
| Ring {n}                                                                    | Ring {n}                                                               | Pyrometric ring.                                                  |

### 2.5 Defects and glaze fit

| English                     | Norwegian Bokmål                           | Notes                                                                         |
| --------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------- |
| glaze fit (fit)             | glasurtilpasning (en)                      | **show English**. Native check.                                               |
| defect                      | glasurfeil (en) (feil)                     |                                                                               |
| crazing (craze)             | krakelering (en)                           | **show English**. Scan-Form / Cerama. Unwanted cracks.                        |
| crackle                     | krakelyr (en) (tilsiktet krakelering)      | Intentional decorative crackle. Native check.                                 |
| shivering                   | avskalling (en)                            | **show English**. Over-compressed flaking. No source. Native check.           |
| crawling (crawl)            | sammenkrymping (en) (glasursammenkrymping) | **show English**. Glaze pulling back into bare clay. No source. Native check. |
| pinholing (pinholes)        | nålestikk (et; pl. nålestikk)              | **show English**. Standard Nordic ceramics term.                              |
| blistering (blisters)       | blæredannelse (en) (blærer)                |                                                                               |
| running (run, runny)        | renning (rennende glasur)                  |                                                                               |
| devitrification             | avglassing (en) (krystallisering)          | **show English**. No source. Native check.                                    |
| dunting                     | avkjølingssprekk (en) (kjølesprekk)        | **show English**. No source. Native check.                                    |
| leaching (leach, leachable) | utlekking (en) (lekke ut)                  | **show English**. Mattilsynet.                                                |
| specks                      | prikker (flekker)                          |                                                                               |
| milky, clouding             | melkeaktig; blakning (sløring)             |                                                                               |
| dry, chalky                 | tørr; krittaktig                           |                                                                               |
| breaks (over edges)         | bryter over kanter                         | Native check.                                                                 |
| flashing (flash)            | dampfarging (flashing)                     | No source. Native check.                                                      |
| thermal shock               | termisk sjokk                              | Standard physics.                                                             |

### 2.6 Making and applying glaze

| English                                | Norwegian Bokmål                                     | Notes                                                         |
| -------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------- |
| batch                                  | sats (en) (blanding, parti)                          |                                                               |
| batch recipe                           | råvareoppskrift (en)                                 |                                                               |
| base (base glaze), on top              | grunnglasur (en) (base); i tillegg til grunnglasuren | Distinct from chemical base.                                  |
| percent, parts (parts by weight)       | prosent; deler (vektdeler)                           |                                                               |
| scale (weighing)                       | vekt (en)                                            | Distinct from _skalere_.                                      |
| tare                                   | tarere (nullstille)                                  |                                                               |
| slurry                                 | glasurslam (et) (glasurblanding)                     | **show English**. Native check.                               |
| slake                                  | bløtlegge (la svelle uten omrøring)                  | Native check.                                                 |
| sieve (UK also: lawn)                  | sikt (en); sikte                                     |                                                               |
| mesh                                   | mesh                                                 | Keep numbers verbatim.                                        |
| specific gravity (SG)                  | egenvekt (en) (SG)                                   | **show English**. Scan-Form / Norwegian ceramics (`SG 1,45`). |
| pint weight                            | pintvekt (en) (britisk pint)                         | 568 mL imperial pint.                                         |
| degrees Baumé (°Bé), hydrometer        | grader Baumé (°Bé); hydrometer (et)                  |                                                               |
| density (glaze density)                | glasurtetthet (en) (tetthet)                         |                                                               |
| thixotropy (thixotropic, gelled)       | tiksotropi (en) (tiksotropisk, geléaktig)            | **show English**.                                             |
| flocculant (flocculate)                | flokkuleringsmiddel (et) (flokkulere)                | **show English**. Native check.                               |
| deflocculant                           | deflokkuleringsmiddel (et)                           | **show English**. Native check.                               |
| Epsom salts                            | bittersalt (magnesiumsulfat, Epsom-salt)             |                                                               |
| CMC gum (gum, binder, brushing medium) | CMC-lim (bindemiddel, penselmedium)                  | Keep CMC.                                                     |
| suspension, settle, hard-panning       | suspensjon; bunnfelle; hardt bunnfall                |                                                               |
| dipping, pouring, brushing, spraying   | dypping; helling; pensling; sprøyting                |                                                               |
| coat (coating)                         | lag (et; pl. lag) (strøk)                            |                                                               |
| wax resist                             | voksreservering (en) (voks)                          | **show English**. Native check.                               |
| test tile                              | prøveflis (en) (glasurprøve)                         | **show English**. Native check.                               |
| line blend                             | linjeblanding (en)                                   | **show English**. No source. Native check.                    |
| triaxial blend                         | trekomponentblanding (en) (triaksial blanding)       | No source. Native check.                                      |
| lot number                             | partinummer (et)                                     |                                                               |
| technical data sheet (TDS)             | teknisk datablad (et) (TDS)                          | Distinct from _sikkerhetsdatablad (SDS)_.                     |

### 2.7 Health and safety

| English                                                | Norwegian Bokmål                                                   | Notes                                                                                                                                                                          |
| ------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| dust                                                   | støv (et)                                                          | Arbeidstilsynet.                                                                                                                                                               |
| respirable crystalline silica (RCS)                    | respirabelt krystallinsk silika (kvartsstøv)                       | **show English**. Arbeidstilsynet.                                                                                                                                             |
| crystalline silica, amorphous silica, cristobalite     | krystallinsk silika; amorf silika; kristobalitt                    |                                                                                                                                                                                |
| silicosis, COPD                                        | silikose (en); kols (kronisk obstruktiv lungesykdom)               | Arbeidstilsynet / Helsenorge.                                                                                                                                                  |
| exposure limit, action level                           | grenseverdi (en); tiltaksverdi (en)                                | Arbeidstilsynet.                                                                                                                                                               |
| respirator                                             | åndedrettsvern (et)                                                | NEVER _respirator_ (means hospital ventilator in Norwegian!).                                                                                                                  |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                      | Never translated.                                                                                                                                                              |
| half mask, powered respirator (PAPR)                   | halvmaske; motorassistert åndedrettsvern (PAPR)                    | Arbeidstilsynet.                                                                                                                                                               |
| fit test                                               | tilpasningstest (tetthetstest)                                     |                                                                                                                                                                                |
| HEPA vacuum (dust Class M)                             | HEPA-støvsuger (støvklasse M)                                      | Keep HEPA and Class M / støvklasse M.                                                                                                                                          |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | våtrengjøring (våtmopping, våttørking); tørrfeiing                 |                                                                                                                                                                                |
| local exhaust ventilation (LEV)                        | punktavsug (et)                                                    | **show English**. Arbeidstilsynet official term.                                                                                                                               |
| make-up air                                            | erstatningsluft (en)                                               |                                                                                                                                                                                |
| spray booth (water-backed booth), overspray            | sprøyteboks (vannveggboks); sprøytetåke                            |                                                                                                                                                                                |
| fumes (kiln fumes)                                     | avgasser (ovnsgasser, damp)                                        |                                                                                                                                                                                |
| carbon monoxide (CO), CO alarm                         | karbonmonoksid (CO); CO-varsler                                    |                                                                                                                                                                                |
| metal fume fever, manganism                            | metallfeber; manganisme                                            |                                                                                                                                                                                |
| safety data sheet (SDS; older: MSDS)                   | sikkerhetsdatablad (et) (SDS)                                      | Miljødirektoratet / CLP.                                                                                                                                                       |
| GHS, pictogram, signal word, hazard statement          | GHS; farepiktogram; varselord; faresetning                         | Miljødirektoratet (**Fare**, **Advarsel**).                                                                                                                                    |
| Not classified                                         | Ikke klassifisert                                                  | Official CLP wording.                                                                                                                                                          |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC gruppe 1, 2A, 2B, 3 (kreftfremkallende)                       |                                                                                                                                                                                |
| toxic, harmful                                         | giftig; farlig (helseskadelig)                                     | Official CLP distinction ("Giftig ved svelging" vs "Farlig ved svelging").                                                                                                     |
| soluble, insoluble, slightly soluble                   | løselig; uløselig; tungtløselig                                    |                                                                                                                                                                                |
| swallow (ingestion), breathe in (inhalation)           | svelge (svelging); puste inn (innånding)                           |                                                                                                                                                                                |
| acute, chronic                                         | akutt; kronisk                                                     |                                                                                                                                                                                |
| poison centre (poison line, poison control)            | giftinformasjon (Giftinformasjonen); giftinformasjonssenter        | Norway: Giftinformasjonen `22 59 13 00`. A poison line is _giftinformasjon(en)_ everywhere (not _giftinformasjonstelefon_); a named centre abroad is _giftinformasjonssenter_. |
| blood lead test, blood lead reference value            | blodprøve for bly; referanseverdi for bly i blod                   |                                                                                                                                                                                |
| lead-free (leadless)                                   | blyfri                                                             | Not equivalent to food-safe.                                                                                                                                                   |
| food safe (food-safe)                                  | godkjent for matkontakt (matsikker)                                | **show English**. Mattilsynet.                                                                                                                                                 |
| leach test (laboratory leach test, metal release test) | utlekkingstest (laboratorietest for metallutlekking)               | Covers all metals.                                                                                                                                                             |
| liner glaze                                            | innerglasur (en)                                                   | **show English**. Native check.                                                                                                                                                |
| contact dermatitis, barrier cream                      | kontakteksem (et); barrierekrem (en)                               |                                                                                                                                                                                |
| infrared (IR), IR-rated welding glasses, shade 3       | infrarød stråling (IR); IR-godkjente sveisebriller, tetthetsgrad 3 |                                                                                                                                                                                |
| combustible, clearance, dedicated circuit              | brennbar; sikkerhetsavstand; egen kurs                             |                                                                                                                                                                                |

### 2.8 The app's own words

| English                                                                                | Norwegian Bokmål                                                                       | Notes                             |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------- |
| recipe (Recipes)                                                                       | oppskrift (en) (Oppskrifter)                                                           |                                   |
| studio notebook (notebook)                                                             | verkstednotatbok (notatbok)                                                            |                                   |
| material (Materials)                                                                   | råvare (en) (Råvarer)                                                                  |                                   |
| My materials                                                                           | Egne råvarer                                                                           |                                   |
| Standard (standard materials)                                                          | Standard (standardråvarer)                                                             |                                   |
| library                                                                                | bibliotek (et)                                                                         |                                   |
| additive (Additives)                                                                   | tilsetning (en) (Tilsetninger)                                                         |                                   |
| amount (Amount)                                                                        | mengde (en) (Mengde)                                                                   |                                   |
| Share                                                                                  | Andel                                                                                  | Batch percentage column.          |
| To percent, To parts, Scale to a batch, Scale                                          | Til prosent; Til deler; Skaler til en sats; Skaler                                     |                                   |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Satsstørrelse; veieliste; Vei i; Vei; Veid; Løpende sum; Totalt                        |                                   |
| Unity formula (Unity)                                                                  | Segerformel (Segerformel)                                                              |                                   |
| Wildcards                                                                              | Øvrige oksider                                                                         | Colorants/opacifiers column.      |
| Compare                                                                                | Sammenlign                                                                             |                                   |
| Save, Save and add next recipe, Save as a copy, Print                                  | Lagre; Lagre og legg til neste oppskrift; Lagre som kopi; Skriv ut                     |                                   |
| swap (Try modern materials and compare, Undo the swap)                                 | bytte (Prøv moderne råvarer og sammenlign; Angre byttet)                               |                                   |
| like for like, gram for gram, one for one, pound for pound                             | én til én; gram for gram; pund for pund                                                |                                   |
| Suggest amounts and compare                                                            | Foreslå mengder og sammenlign                                                          |                                   |
| Replace lead (Replace lead and compare)                                                | Erstatt bly (Erstatt bly og sammenlign)                                                |                                   |
| Match with what I have (Match and compare)                                             | Tilpass til det jeg har (Tilpass og sammenlign)                                        |                                   |
| materials on hand (the shelf)                                                          | råvarer på lager (hyllen)                                                              | Figurative shelf, not kiln shelf. |
| Materials to try, Must use                                                             | Råvarer å prøve; Må brukes                                                             |                                   |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Utelat; Tillat mer; Legg til; Bruk i stedet; Beregn på nytt; Dette bør du følge med på |                                   |
| Discontinued, Hard to get, Historical                                                  | Utgått; Vanskelig å få tak i; Historisk                                                |                                   |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Bruk i stedet; Lignende; Erstatter; Også kalt; Produsert av; Farer                     |                                   |
| Kind (All kinds)                                                                       | Type (Alle typer)                                                                      |                                   |
| Sold in, Where you work                                                                | Selges i; Der du arbeider                                                              |                                   |
| Firing logs (firing record)                                                            | Brennlogger (brennlogg)                                                                |                                   |
| field, row                                                                             | felt; rad                                                                              |                                   |
| trial (Your trial, Try it now, Discard trial)                                          | prøveperiode (Prøveperiode; Prøv nå; Forkast prøveperioden)                            | Never "gjest".                    |
| Typing amounts                                                                         | Skrive inn mengder                                                                     |                                   |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Brenning (Til Orton-kjegler; Etter temperatur, som ovnsprogram)                        |                                   |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Glasurtetthet (Egenvekt; Grader Baumé; Pintvekt)                                       |                                   |
| Light or dark, Colors                                                                  | Lys eller mørk; Farger                                                                 |                                   |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Satsvekter (Gram; Pund og unser); Gram på utskrevne satser                             |                                   |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Bly (Av; På; Slå på bly; Hold det av)                                                  |                                   |
| English terms (Show the English after key terms)                                       | Engelske fagord (Vis engelsk etter nøkkelbegreper)                                     |                                   |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Om denne oversettelsen; Foreslå en rettelse; Les på engelsk                            |                                   |
| Trash                                                                                  | Papirkurv                                                                              |                                   |
| Remove (Yes, remove), Delete my account                                                | Fjern (Ja, fjern); Slett kontoen min                                                   |                                   |

### 2.9 Signing in

| English           | Norwegian Bokmål                            | Notes                   |
| ----------------- | ------------------------------------------- | ----------------------- |
| two-step sign-in  | tofaktorautentisering (totrinnsbekreftelse) | Apple / Google `nb-NO`. |
| authenticator app | autentiseringsapp                           |                         |
| setup key         | oppsettnøkkel                               |                         |
| QR code           | QR-kode                                     |                         |
| passkey           | passnøkkel                                  | Apple / Google `nb-NO`. |
| recovery code     | gjenopprettingskode                         |                         |
| security key      | sikkerhetsnøkkel                            |                         |
| sign in           | logg inn                                    |                         |
| sign out          | logg ut                                     |                         |
| account           | konto                                       |                         |
| password          | passord                                     |                         |
| trusted device    | klarert enhet                               |                         |

### 2.10 Round 14+ technical and UI additions

| English                                                                                                                          | Norwegian Bokmål                                                                                                                                                      | Notes                                                              |
| -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                                                             | Stull-diagram (usmeltet, matt, halvmatt, blank, underbrent, krakelert)                                                                                                | **show English**. Native check.                                    |
| dry SG (SG of the dry materials)                                                                                                 | tørr egenvekt (egenvekten til tørrstoffene)                                                                                                                           | No source. Native check.                                           |
| cristobalite inversion                                                                                                           | kristobalittsprang (kristobalittinversjon)                                                                                                                            | Beside _kvartssprang_.                                             |
| porcelain stone                                                                                                                  | porselensstein                                                                                                                                                        | Keep Chinese 瓷石 where English has it.                            |
| synthetic ash                                                                                                                    | syntetisk askeerstatning                                                                                                                                              | Keep Japanese 土灰, 藁灰, 柞灰 where English has them.             |
| rice-straw ash                                                                                                                   | rishalmaske                                                                                                                                                           |                                                                    |
| sludge (dried glaze sludge)                                                                                                      | slam (tørket glasurslam)                                                                                                                                              |                                                                    |
| Famous glazes                                                                                                                    | Kjente glasurer                                                                                                                                                       | Page & menu title.                                                 |
| Solve for a target                                                                                                               | Beregn mot mål                                                                                                                                                        | Tool name.                                                         |
| Blends for test tiles (Line, Biaxial, Triaxial)                                                                                  | Blandinger til prøvefliser (Linje, Tokomponent, Trekomponent)                                                                                                         | Tool and modes.                                                    |
| Paste in recipes                                                                                                                 | Lim inn oppskrifter                                                                                                                                                   | Import page.                                                       |
| Guide titles (`glazing-basics`, `making-a-glaze`, `safe-mixing`, `home-safety`, `firing`, `teaching-glaze-calculation`)          | Glasering fra grunnen av; Slik lager du en glasur; Trygg blanding og ventilasjon; Ikke forgift familien din; Brenne en enkel keramikkovn; Undervise i glasurberegning | Exact parity across front matter, `guides/nb.json`, and `nb.json`. |
| access token, connected app, revoke                                                                                              | tilgangstoken; tilkoblet app; tilbakekall                                                                                                                             | Account & MCP pages.                                               |
| tridymite, diatomite                                                                                                             | tridymitt; diatomitt                                                                                                                                                  |                                                                    |
| antimony, phosphorus, zirconium, vanadium                                                                                        | antimon; fosfor; zirkonium; vanadium                                                                                                                                  |                                                                    |
| fluorspar, cryolite, lepidolite, mullite, aplite, halloysite, smectite, montmorillonite, hectorite, sericite, limonite, ilmenite | flusspat; kryolitt; lepidolitt; mullitt; aplitt; halloysitt; smektitt; montmorillonitt; hektoritt; serisitt; limonitt; ilmenitt                                       |                                                                    |
| sensitiser, oxidiser, caustic, stannosis, skeletal fluorosis                                                                     | allergifremkallende stoff; oksiderende stoff; etsende; stannose; skjelettfluorose                                                                                     |                                                                    |
| home swab kits, lead-test pens                                                                                                   | hjemmetestpinner; blytestpenner                                                                                                                                       |                                                                    |
| squirrel-cage fan, propeller fan, turntable, nitrile gloves, didymium glasses                                                    | radialvifte; aksialvifte; dreieskive (kavalett); nitrilhansker; didymiumbriller                                                                                       |                                                                    |
| dry-footing, pat, plaque, bending face, plunger, mirror test                                                                     | uglasert bunn; leirklump; kjegleplate; bøyeside; stempel; speiltest                                                                                                   |                                                                    |

### 2.11 Terms settled in the Round 19 review

| English                                            | Norwegian Bokmål                                    | Notes                                                                                                      |
| -------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| casting slip                                       | støpemasse (en)                                     | Never _støpeslam_. records, chemistry. Native check.                                                       |
| joining slip                                       | skjøteslikker (en)                                  | records. No source. Native check.                                                                          |
| whisk; mixing paddle                               | håndvisp (en); blandevisp (en)                      | Never bare _visp_ for either. making-a-glaze, home-safety.                                                 |
| silica flour                                       | kvartsmel (et)                                      | Supplier term for milled quartz. records.                                                                  |
| wadding                                            | avstandsmasse (en)                                  | records. No source. Native check.                                                                          |
| fireclay                                           | ildfast leire                                       | records.                                                                                                   |
| mica                                               | glimmer (en/et)                                     | Standard mineralogy. records.                                                                              |
| limit set                                          | grensesett (et)                                     | recipe (Grenser). No source. Native check.                                                                 |
| cone fit                                           | kjeglesamsvar (et)                                  | recipe. No source. Native check.                                                                           |
| a guide, not a test                                | en rettesnor, ikke en test                          | recipe, comparisons. Not _veiledning_ (that is the app's guides).                                          |
| catch plate                                        | oppsamlingsplate (en)                               | Never _dryppskål_. A bisque disc under a runny piece (cookie) is _brennunderlag_. No source. Native check. |
| mix ticket                                         | blandelapp (en)                                     | Printed batch sheet. No source. Native check.                                                              |
| no upper cone                                      | Ingen sluttkjegle                                   | recipe cone range. No source. Native check.                                                                |
| alkaline earths                                    | jordalkalier (jordalkaliene); jordalkaliflussmidler | RO fluxes. Standard chemistry.                                                                             |
| target formula                                     | målformel (en)                                      | Solve for a target. Distinct from _grenseformel_.                                                          |
| graduated cylinder                                 | målesylinder (en)                                   | making-a-glaze.                                                                                            |
| triple-beam balance                                | trearmsvekt (en)                                    | making-a-glaze. No source. Native check.                                                                   |
| calibration weight                                 | kalibreringslodd (et)                               | making-a-glaze.                                                                                            |
| tare button                                        | tareknapp (en)                                      | making-a-glaze.                                                                                            |
| (scale) resolution                                 | oppløsning (en)                                     | The smallest step a scale shows.                                                                           |
| session (teaching)                                 | økt (en)                                            | teaching-glaze-calculation: "Økt 3: Lese en Segerformel".                                                  |
| worksheet                                          | arbeidsark (et)                                     | teaching-glaze-calculation.                                                                                |
| Seger grid                                         | Segernett (et)                                      | teaching-glaze-calculation tile map. No source. Native check.                                              |
| shrinkage, drying shrinkage, firing shrinkage      | svinn (et); tørkesvinn; brennsvinn                  | chemistry, records, teaching guide.                                                                        |
| water absorption                                   | vannabsorpsjon (en)                                 | teaching guide.                                                                                            |
| stonepaste (fritware)                              | kvartsmasse (en); kvartsmassegods                   | Famous glazes (Iznik, Kashan). No source. Native check.                                                    |
| porcelain stoneware                                | porselenssteingods (et)                             | Famous glazes. Native check.                                                                               |
| tin-opacified, tin glaze                           | tinnopak; tinnglasur                                | Famous glazes (Talavera, faience). Native check.                                                           |
| dragon kiln                                        | drageovn (en)                                       | Famous glazes. No source. Native check.                                                                    |
| bone china                                         | beinporselen (et)                                   | Famous glazes.                                                                                             |
| Kiln-Sitter                                        | Kiln-Sitter (kept); Kiln-Sitteren                   | Dawson trademark, kept in English; see 2.4.                                                                |
| ready-mixed glaze                                  | ferdigblandet våt glasur                            | Where wet vs powder matters. A glaze you mixed yourself is _blandet glasur_.                               |
| record (an entry in the app); a material's record  | post (en); oppføring (en)                           | _post_ in the app; _oppføring_ in reference text (never _register_).                                       |
| access token; share link                           | tilgangstoken (et); delingslenke (en)               | Short form _token_ after first mention.                                                                    |
| cookie (browser)                                   | informasjonskapsel (en)                             | Privacy page.                                                                                              |
| offline                                            | frakoblet                                           | "frakoblede data", "endringer du gjorde frakoblet" (not _uten nett_).                                      |
| Keep me signed in                                  | Hold meg innlogget                                  | Never _pålogget_.                                                                                          |
| pet                                                | kjæledyr (et)                                       | home-safety, recipe.                                                                                       |
| dust mask                                          | støvmaske (en)                                      | Not a respirator (_åndedrettsvern_).                                                                       |
| fire extinguisher                                  | brannslukningsapparat (et)                          | ABC-brannslukningsapparat.                                                                                 |
| kiln manual; the app's guides; a school kiln guide | bruksanvisning; veiledning; skoleveileder           | Keep the three apart.                                                                                      |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **tommer** and **fot**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EØF and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside Segerformel; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.

## Clay labels (2026-12)

Terms of the clay labels (`clay/nb.json`: data-sheet headings, body classes, forming methods, material classes, fit
tests and results). No Norwegian source was checked for these: they follow the clay file's other labels, potters' usage
or plain descriptive Bokmål. Native check.

| English                                     | Norwegian Bokmål                                         | Note                                                                                                                                |
| ------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| water of plasticity                         | plastisitetsvann (et)                                    | Data-sheet heading, as `materialSheet.waterOfPlasticity`.                                                                           |
| particle size                               | kornstørrelse (en)                                       | Data-sheet heading; the sheet's own words beside it stay as printed.                                                                |
| dry strength                                | tørrstyrke (en)                                          | Data-sheet heading: the strength of the dried, unfired clay.                                                                        |
| density of the solids                       | tørrstoffenes egenvekt                                   | Data-sheet heading, in g/cm³; as "dry SG" (2.10).                                                                                   |
| terra cotta or red earthenware (body class) | terrakotta eller rødt leirgods                           |                                                                                                                                     |
| white earthenware                           | hvitt leirgods                                           | Body class.                                                                                                                         |
| flameware                                   | flammebestandig gods                                     | A body for cooking over an open flame. Not _ildfast_ alone, which in the kitchen means ovenproof.                                   |
| paper clay                                  | papirleire (en)                                          |                                                                                                                                     |
| throwing, handbuilding, pressing, extruding | dreiing; håndbygging; pressing; ekstrudering             | Forming methods.                                                                                                                    |
| slip casting                                | støping med støpemasse                                   | Forming method; _støpemasse_ as 2.11.                                                                                               |
| jiggering or jollying                       | sjablongdreiing (en)                                     | Forming with a plaster mould and a profile; one word covers both. A badge: no gloss in brackets.                                    |
| sculpture                                   | skulptur (en)                                            | Body class "Sculpture or raku" → _Skulptur eller raku_; forming method "Sculpture" → _Skulptur_.                                    |
| stoneware clay, earthenware clay            | steingodsleire; leirgodsleire                            | Material classes; "Earthenware or red clay" → _Leirgodsleire eller rød leire_.                                                      |
| plasticizer                                 | plastiseringsmiddel (et)                                 | Material class "Bentonite or other plasticizer" → _Bentonitt eller annet plastiseringsmiddel_.                                      |
| grog                                        | chamotte (en)                                            | As `fields.grog` (_Chamotte / struktur_); "Grog or molochite" → _Chamotte eller Molochite_ (trade name, kept).                      |
| kyanite, pyrophyllite                       | kyanitt; pyrofyllitt                                     | "Kyanite, pyrophyllite or refractory" → _Kyanitt, pyrofyllitt eller ildfast materiale_.                                             |
| IWCT, BWIW, pressure cooker, autoclave      | 300 °F til isvann (IWCT); kokende vann til isvann (BWIW) | Glaze-fit tests, as the clay guide's _Kokende vann til isvann (BWIW)_; "Pressure cooker or autoclave" → _Trykkoker eller autoklav_. |
| glaze-body bend test (GBBT)                 | bøyetest for glasur og leirmasse (GBBT)                  | IWCT, BWIW and GBBT keep their names.                                                                                               |
| fit result: passed, crazed, shivered        | godkjent; krakelert; avskallet                           | Agree with _resultat_ (et); as the clay guide's _godkjente, krakelerte og avskallede_.                                              |
