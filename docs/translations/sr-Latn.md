# Srpski (latinica): stilski priručnik i pojmovnik (style sheet and glossary)

The rules and terms for translating Glazecalc into **Serbian (Latin, `sr-Latn`)**, written in standard Belgrade **Ekavian** Serbian in clean Serbian Latin (`Srpski (latinica)`, home region `RS`), for potters in Serbia, Kosovo (`XK`), Montenegro, and the wider region. Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term. Every `sr-Latn` message and guide follows this page: one Serbian word for one thing.

**Notice: `plainNotice: false` (standard notice).** Serbian (`sr-Latn`) uses the standard AI-translation notice, not the plain notice.

**Lexical separation from Croatian (`hr.md`).** Serbian (`sr-Latn`) is strictly **Ekavian** (`mera`, `vrednost`, `belo`, `mešanje`, `reč`, `uslov`, `uticaj`, `sledeći`, `deo`/`delovi`, `vreme`, `provera`, `savet`, `rešenje`, `greška`, `bezbednost`) and uses standard Serbian chemical, ceramic, legal, and software terminology (`kiseonik`, `vodonik`, `azot`, `kalaj`, `gvožđe`, `natrijum`, `kalijum`, `kalcijum`, `aluminijum`, `silicijum`, `hemijski`, `hemikalije`, `jedinjenje`, `rastvor`, `smeša`, `sirćetna kiselina`, `kupa`/`konus`, `procenat`/`posto`, `bezbednost na radu`, `uputstvo`, `podešavanja`, `imejl`/`e-pošta`, `veza`, `nalog`, `sačuvaj`, `štampaj`, `obriši`, `otkaži`, `uporedi`, `dugme`, `sveska`, `vazduh`, `fabrika`, `tačka`, `hronično`, `grnčar`), and statutory Serbian GHS signal words **`Opasnost`** (Danger) and **`Pažnja`** (Warning — never Croatian `Upozorenje`). Never include Cyrillic text except if quoting a literal proper name from English.

**Region data and baselines (verified 2026-11-30, [round-18-prep.md](../round-18-prep.md) & [round-18-regions.md](../round-18-regions.md)):**

- **CLDR (`sr-Latn-RS`, Node 24 / ICU 48):** numbers `1.234.567,89` (decimal comma `,`, dot `.` thousands separator), percent `5%`, currency `RSD` (`1.234,50 RSD`, 2 decimals), dates `14. 10. 2026.`, 24-hour times `20:00`, plural categories `one`, `few`, `other` (`0` -> `other`, `1` -> `one`, `1.5` -> `other`).
- **Serbia (`RS`):** Emergency numbers `112` (Unified), `194` (Ambulance — _Hitna medicinska pomoć_), `192` (Police), `193` (Fire). Poison Control Centre: **Nacionalni centar za kontrolu trovanja, Vojnomedicinska akademija (VMA)** `011 360 84 40` (24/7, `+381113608440`). Workplace safety agency: **Uprava za bezbednost i zdravlje na radu** (`Uprava za BZR`, `https://www.minrzs.gov.rs/`). Silica OEL, food-contact Pb/Cd migration table, and local raw-material shops remain omitted in Phase 0 until read verbatim from primary Serbian gazette/vendor sources.
- **Kosovo (`XK`):** `sr-Latn` is also offered in `XK` (`EUR` 2 decimals, emergency `112`, `192`, `193`, `194`, `poison: []`, `IP`).
- **Serbian chemical & GHS baseline:** _Pravilnik o klasifikaciji, pakovanju, obeležavanju i oglašavanju hemikalije i određenog proizvoda_ (GHS/CLP Serbian alignment): signal words _reč upozorenja_ = **`Opasnost`** (Danger) and **`Pažnja`** (Warning); hazard statement = _obaveštenje o opasnosti_ (H-oznaka); safety data sheet = _bezbednosni list (BL)_.

---

## 1. Style sheet

### Script and orthography

- Clean **Serbian Latin** (`dir: 'ltr'`), strictly Unicode **NFC** (`č ć đ š ž Č Ć Đ Š Ž`). Never write `dj` instead of `đ` (`gvožđe`, `podešavanja`, `uređaj`).
- Standard Belgrade **Ekavian** throughout; never Ijekavian forms (`vrijednost`, `bijelo`, `miješanje`, `riječ`, `uvjet`, `utjecaj`, `sljedeći`, `dijelovi`).
- Never include Cyrillic characters unless quoting a literal proper name from English.

### Register and UI conventions

- **Formal address:** Second person plural **`vi`** in lower case (`vi`, `vaš`, `vama`) throughout the UI and guides. Instructions use the imperative plural: _„Odaberite…”_, _„Prosejte glazuru dvaput.”_, _„Nosite zaštitnu masku.”_ Past tenses use the masculine plural participle as the standard polite form: _„Da li ste sačuvali recept?”_, _„Prijavljeni ste.”_ Use _„molimo”_ only where English insists (_„Pokušajte ponovo.”_ for _"Please try again."_).
- **Buttons and commands that act at once:** Imperative singular (standard Serbian Windows/UI convention): _Sačuvaj_, _Sačuvaj kao kopiju_, _Štampaj_, _Uporedi_, _Dodaj sirovine_, _Otkaži_, _Odbaci probno korišćenje_, _Obriši_.
- **Commands opening a further step (`…`):** Verbal noun: _Čuvanje…_, _Štampanje…_.
- **Self-directed user options:** First person / imperative singular: _„Složi od onoga što imam”_, _„Prikaži engleski naziv iza ključnih pojmova”_, _„Zadrži me prijavljenog na ovom uređaju”_ (or _„Zadrži prijavu na ovom uređaju”_).
- **Headings, tabs, menus, page titles:** Noun or noun phrase: _Recepti_, _Podešavanja_, _Zapisnici pečenja_, _Kupe i toplotni rad_. Questions stay questions: _„Na šta obratiti pažnju”_.
- **Field labels:** Noun phrase with colon where English has one: _Naziv sirovine:_.
- **Confirmations:** Past passive participle first: _„Sačuvano: …”_.
- **Error messages:** Full Serbian sentences, never clipped fragments.

### Capitalisation and punctuation

- **Sentence case** everywhere; English Title Case is wrong in Serbian. _"Fired Weight"_ → _„Masa nakon pečenja”_. Language names, days, months, and adjectives from country names are lower case (_engleski_, _srpski_). Possessive adjectives from personal names keep the capital (_Ortonova kupa_, _Segerova formula_). Product and brand names keep their own form (_Orton_, _Kiln-Sitter_, _Glazecalc_).
- **Quotation marks:** `„...”` (U+201E, U+201D); inside them `’...’` (U+2019).
- **Apostrophes:** Avoid apostrophes on foreign names; use Serbian possessive adjectives (_Ortonova_, _Segerovi_) or place a common noun before uninflected names (_u aplikaciji Glazecalc_). Use `''` only where ICU MessageFormat requires escaping before `{`, `}`, or `#`.
- **No space before `; : ! ?`**.
- **Ranges:** En dash with spaces on both sides, unit once at the end: _„1222 – 1240 °C”_, _„kupa 06 – 04”_, _„1 – 3 %”_. In prose, _„od 1222 do 1240 °C”_ is also natural; never mix (_„od 1222 – 1240 °C”_).
- **Ratios:** Colon with a space on each side: _„8,5 : 1”_, _„SiO₂ : Al₂O₃”_.
- **Ordinals and dates:** A digit with a dot is an ordinal (_„1. pečenje”_ = first firing), so write _„kupa 6”_, never _„6. kupa”_. Dates take dots: _„15. oktobar 1984.”_ / _„14. 10. 2026.”_.

### Numbers, units, and plurals

- **Digits:** ASCII `0–9` only (`checkDigits` rejects non-ASCII digits).
- **Decimal comma `,`:** Always convert English `.` decimals cleanly to `,` (_1,5 %_, _0,01 g_, _1,45_), NEVER adding extra digits absent from English (e.g., if English says _"per kg"_, write _„po kilogramu”_ or _„na kg”_, never _„na 1 kg”_). (`{{SG 1.45}}` inside guide curly braces stays untouched for the renderer.)
- **Thousands separator:** Four-digit numbers (temperatures, years, grams like _1240 °C_, _1000 g_) are ungrouped; five digits and more use the dot `.` (_12.500_, _1.234,5_).
- **Spacing with units:** Space before `°C`, `°F`, `%`, `g`, `kg`, `mg`, `µm`, `mesh`: _„1240 °C”_, _„15 %”_, _„100 °C/h”_, _„80 mesh”_.
- **Inches and feet:** _„inč”_ and _„stopa”_ with the metric figure in brackets as in English: _„1/4 inča”_, _„2 inča (51 mm)”_, _„18 inča (46 cm)”_, _„3 stope (91 cm)”_.
- **CLDR Plurals (`one`, `few`, `other`):** Include all three Slavic forms in every ICU plural message:
  - `one`: 1, 21, 31… (not 11); decimals ending in `,1` → singular (_1 recept_, _1 sirovina_, _1 pečenje_)
  - `few`: 2–4, 22–24… (not 12–14); decimals ending in `,2–,4` → paucal (_2 recepta_, _2 sirovine_, _2 pečenja_)
  - `other`: 0, 5–20, 25–30…; most decimals → genitive plural (_5 recepata_, _5 sirovina_, _5 pečenja_)
  - Put agreeing adjectives and verbs inside each branch: `{count, plural, one {# recept je sačuvan} few {# recepta su sačuvana} other {# recepata je sačuvano}}`.

### Cones and the unity formula

- **Cones:** **„kupa”** (f; G _kupe_, pl. _kupe_, G pl. _kupa_; at first technical mention on a page also glossable as _kupa (konus)_ or _pirometrijska kupa_). _"Orton cone"_ → _„Ortonova kupa”_ (_„Ortonova kupa 6”_, then _„kupa 6”_). _"cone 06"_ → _„kupa 06”_ (never drop the leading zero). Hotter/cooler cones: _„za jedan broj toplija”_ / _„za jedan broj hladnija”_, _„hladnije od kupe 03”_ (never _viša_/_niža_). _"SK cones"_ → _„kupe SK”_, _„kupa SK 8”_ (never converted to Orton and never called Seger). _"Seger cones"_ → _„Segerove kupe”_ (only where English says Seger cones).
- **Unity molecular formula (UMF):** _„Segerova formula (UMF)”_ / _„jedinična molekulska formula (Segerova formula, UMF)”_ at first use, then _„Segerova formula”_ or _„jedinična formula”_. Keep `UMF`, `LOI`, `SG` in Latin.

### Guide titles (identical across `.md` front matter, `guides/sr-Latn.json`, `sr-Latn.json`, and all links)

| English                                   | sr-Latn                                     |
| ----------------------------------------- | ------------------------------------------- |
| Glazing from first principles             | Glaziranje od samih osnova                  |
| How to make a glaze                       | Kako napraviti glazuru                      |
| Safe mixing and ventilation               | Bezbedno mešanje i ventilacija              |
| Don't poison your family                  | Ne otrujte svoju porodicu                   |
| Firing a basic kiln                       | Pečenje u jednostavnoj peći                 |
| Teaching glaze calculation                | Podučavanje proračuna glazura               |
| Learn with John Britt's free glaze course | Učite uz besplatni kurs glazura Džona Brita |

### Feature names (uninflected after a common noun)

| English                       | Button / Label                | In running text                         |
| ----------------------------- | ----------------------------- | --------------------------------------- |
| Compare                       | Uporedi                       | dugme Uporedi; poređenje                |
| Suggest amounts (and compare) | Predloži količine (i uporedi) | dugme Predloži količine                 |
| Match with what I have        | Složi od onoga što imam       | dugme Složi od onoga što imam           |
| Replace lead                  | Zameni olovo                  | dugme Zameni olovo                      |
| Settings                      | Podešavanja                   | podešavanja (_„u podešavanjima”_)       |
| Notebook                      | Sveska                        | radionička sveska; sveska               |
| Library                       | Biblioteka                    | biblioteka                              |
| Standard                      | Standardne                    | standardne sirovine; kartica Standardne |
| My materials                  | Moje sirovine                 | vaše sirovine; kartica Moje sirovine    |
| Trial                         | Probno korišćenje             | probno korišćenje                       |

### Safety strength and pitfalls

- **Never soften modal strength:** _must_ → _morate_ / _mora_, _never_ → _nikada_, _do not_ → _nemojte_, _should_ → _trebalo bi_, _may_ → _može_. Keep every _at least_ (_najmanje_), _at most_ (_najviše_), and _unless_ (_osim ako_).
- **Respirator:** In Serbian, _respirator_ often means a hospital ventilator; use **zaštitna maska** or **filtrirajuća polumaska (FFP2, FFP3)**.
- **GHS signal words:** **Opasnost** (Danger) and **Pažnja** (Warning). Never Croatian _Upozorenje_.
- **SDS vs TDS:** Safety data sheet = **bezbednosni list (BL)**; technical data sheet = **tehnički list**.
- **Shelf:** Kiln shelf = **ploča za peć** (_šamotna ploča_); materials on hand ("the shelf") = **zaliha**.
- **Logs:** Firing log = **zapisnik pečenja**; server log = **dnevnik servera** (_zapisi servera_).
- **United Kingdom:** **Ujedinjeno Kraljevstvo** (matches CLDR `Intl.DisplayNames('sr-Latn')`).

---

## 2. Glossary

Rows marked **show English** carry `{{en: ...}}` in guides (at first use per section) and `<en>...</en>` in tagged messages where helpful. Technical ceramics terms lacking a single uniform Serbian supplier standard are marked **Native check** / **No source** for potter review.

### 2.1 Glaze and its chemistry

| English                                 | sr-Latn                                                          | Notes                                                      |
| --------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------- |
| glaze                                   | glazura (f); glazirati; glazirani predmeti                       | **show English**. Not _gleđ_ or _lak_.                     |
| glass former                            | stvaralac stakla (m); oksid koji gradi staklo                    | **show English**. UI: _Stvaraoci stakla – RO₂_. No source. |
| flux                                    | topitelj (m; pl. topitelji)                                      | **show English**. UI: _Topitelji – R₂O i RO_.              |
| stabilizer                              | stabilizator (m; pl. stabilizatori)                              | **show English**. UI: _Stabilizatori – R₂O₃_.              |
| oxide                                   | oksid (m)                                                        | Serbian names: _kalcijum-oksid_, _kalcijum_, etc.          |
| unity molecular formula (UMF)           | Segerova formula (UMF); jedinična molekulska formula (UMF)       | **show English**. _Segerova formula (UMF)_ at first use.   |
| limit formula                           | granična formula (f)                                             | **show English**. Keep distinct from _granična vrednost_.  |
| silica to alumina ratio                 | odnos silicijum-dioksida i glinice (SiO₂ : Al₂O₃)                | **show English**. UI: _Odnos SiO₂ i Al₂O₃: {ratio}_.       |
| flux balance                            | odnos topitelja (R₂O : RO)                                       | UI: _Odnos topitelja_.                                     |
| loss on ignition (LOI)                  | gubitak žarenjem (LOI)                                           | **show English**. Standard Serbian chemistry term.         |
| molecular weight                        | molekulska masa (f)                                              | Always _masa_, not _težina_.                               |
| equivalent weight, fired weight         | ekvivalentna masa; masa nakon pečenja                            |                                                            |
| melt (noun)                             | rastop (m)                                                       | Standard Serbian (not Croatian _talina_).                  |
| thermal expansion (CTE)                 | toplotno širenje (n); koeficijent toplotnog širenja              | **show English**. Not Croatian _toplinsko rastezanje_.     |
| stiff, fluid, runny                     | viskozna (gusta), tečna, sklona curenju                          |                                                            |
| raw, fired                              | sirov, nepečen; pečen                                            |                                                            |
| gloss, satin, matte                     | sjajna, satenska (svilenkasta), mat                              | _mat_ does not decline.                                    |
| opaque, transparent, translucent, clear | neprozirna (pokrivna), prozirna, poluprozirna; bezbojna prozirna |                                                            |
| celadon, tenmoku                        | seladon (m); tenmoku (m)                                         | _Seladonska zelena_, _Tenmoku rđa_.                        |

### 2.2 Materials and oxides

| English                                   | sr-Latn                                                                   | Notes                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------ |
| silica (SiO₂)                             | silicijum-dioksid (SiO₂); kvarc, kvarcno brašno                           | **show English**. Category: _Kvarc_.                   |
| alumina (Al₂O₃)                           | glinica (f) (Al₂O₃); aluminijum-oksid                                     | Category: _Glinica_.                                   |
| boron (B₂O₃)                              | bor (m) (B₂O₃); borni oksid                                               | Category: _Izvori bora_.                               |
| potash (K₂O), soda (Na₂O), lithia (Li₂O)  | kalijum (K₂O), natrijum (Na₂O), litijum (Li₂O)                            | **show English** for potash/soda.                      |
| calcium, lime (CaO)                       | kalcijum (CaO); kreč                                                      | _kalcijum-oksid_; _kreč_ in frit descriptions.         |
| magnesium (MgO), barium (BaO), strontium  | magnezijum (MgO), barijum (BaO), stroncijum (SrO)                         | _barijum-karbonat_, _magnezijum-karbonat_.             |
| zinc (ZnO), lead (PbO), tin (SnO₂)        | cink (ZnO), olovo (PbO), kalaj (SnO₂)                                     | _kalaj-dioksid_, _olovo-oksid_.                        |
| iron (Fe₂O₃ / FeO), titanium (TiO₂)       | gvožđe; crveni oksid gvožđa (Fe₂O₃), crni oksid gvožđa; titanijum-dioksid |                                                        |
| raw materials                             | sirovine (f pl.)                                                          |                                                        |
| feldspar                                  | feldspat (m)                                                              | **show English**. Category: _Feldspati i stene_.       |
| nepheline syenite, Cornish stone          | nefelinski sijenit; Cornish stone                                         | **show English** for nepheline syenite.                |
| kaolin (china clay), ball clay            | kaolin (m); China clay; ball clay                                         | **show English** for kaolin and ball clay.             |
| whiting                                   | kreda (kalcijum-karbonat)                                                 | **show English**.                                      |
| flint, quartz                             | flint; kvarc (slobodni kvarc)                                             | **show English** for flint.                            |
| frit                                      | frita (f); fritiran; bezolovna frita                                      | **show English**.                                      |
| colorant, stain                           | bojilo (n); keramički pigment (m)                                         | **show English**.                                      |
| opacifier, suspender                      | sredstvo za zamućenje; sredstvo protiv taloženja                          | Categories: _Zamućivači_, _Sredstva protiv taloženja_. |
| cobalt, copper, chrome, manganese, nickel | kobalt, bakar, hrom, mangan, nikl                                         | _hrom-oksid_ (not _krom_).                             |

### 2.3 Clay, ware, firing stages, and kilns

| English                            | sr-Latn                                                  | Notes                                        |
| ---------------------------------- | -------------------------------------------------------- | -------------------------------------------- |
| clay body (body)                   | keramička masa (f); podloga                              | **show English**.                            |
| ware, functional ware              | predmeti; posuđe; upotrebni predmeti                     |                                              |
| earthenware, stoneware, porcelain  | zemljana keramika; kamenina; porcelan                    | **show English** for earthenware, stoneware. |
| vitreous, porous                   | sinterovan, staklast; porozan                            |                                              |
| greenware, leather-hard, bone dry  | nepečeni predmeti; kožno tvrd; potpuno suv               | **show English** for greenware.              |
| bisque (biscuit), glaze firing     | biskvit; biskvitno pečenje; glazurno pečenje             | **show English**.                            |
| once-firing                        | jednokratno pečenje (monopaljenje)                       | **show English**.                            |
| slip, engobe, underglaze           | šliker; engoba; podglazurna boja                         |                                              |
| electric kiln, gas kiln            | električna peć (za keramiku); plinska peć                |                                              |
| cone, witness cone, cone pack      | kupa (konus); kontrolna kupa; skup od tri kontrolne kupe | **show English**.                            |
| heatwork, heating rate, ramp, hold | toplotni rad; brzina zagrevanja; rampa; zadržavanje      | **show English** for heatwork, ramp, hold.   |
| controller, kiln sitter            | regulator temperature; Kiln-Sitter                       | **show English** for Kiln-Sitter.            |
| switch, thermocouple, peephole     | prekidač; termoelement (termopar); kontrolni otvor       |                                              |
| vent, downdraft vent, hood vent    | odsis; donji odsis; aspirator (napa)                     |                                              |
| candling, quartz inversion         | sušenje u peći (predgrevanje); kvarcni prelaz            | **show English**.                            |
| oxidation, reduction               | oksidacijsko pečenje; redukcijsko pečenje                | **show English**.                            |
| kiln wash, stilt, cookie           | premaz za zaštitu ploča; tronožac; podložna pločica      |                                              |

### 2.4 Defects, application, and health/safety

| English                              | sr-Latn                                                                | Notes                                     |
| ------------------------------------ | ---------------------------------------------------------------------- | ----------------------------------------- |
| glaze fit                            | usklađenost glazure i keramičke mase                                   | **show English**.                         |
| crazing, shivering, crawling         | pucanje glazure; ljuštenje glazure; povlačenje glazure                 | **show English**.                         |
| pinholing, blistering, dunting       | rupičavost; mehurići; pucanje pri hlađenju                             | **show English** for pinholing, dunting.  |
| devitrification, leaching            | devitrifikacija; otpuštanje (migracija) metala                         | **show English**.                         |
| batch, slurry, sieve, mesh           | smesa; glazurna suspenzija; sito (prosejati); mesh                     | **show English** for slurry.              |
| specific gravity (SG), hydrometer    | relativna gustoća (SG); areometar                                      | **show English** for SG.                  |
| thixotropy, flocculant, deflocculant | tiksotropija; flokulant; deflokulant                                   | **show English**.                         |
| wax resist, test tile, line blend    | vosak za keramiku; probna pločica; niz proba                           | **show English**.                         |
| respirable crystalline silica (RCS)  | respirabilni kristalni silicijum-dioksid                               | **show English**.                         |
| exposure limit, action level         | granična vrednost izloženosti; akcioni nivo                            |                                           |
| respirator (FFP2, FFP3, P100)        | zaštitna maska; filtrirajuća polumaska (FFP2, FFP3, P100)              | Never _respirator_ (ventilator).          |
| local exhaust ventilation (LEV)      | lokalna odsisna ventilacija (lokalni odsis)                            | **show English**.                         |
| carbon monoxide (CO)                 | ugljen-monoksid (CO)                                                   |                                           |
| safety data sheet (SDS)              | bezbednosni list (BL)                                                  | Serbian Law on Chemicals.                 |
| Danger, Warning (GHS signal words)   | **Opasnost**, **Pažnja**                                               | Statutory Serbian GHS (_reč upozorenja_). |
| poison centre, poison line           | centar za kontrolu trovanja; linija za trovanja (VMA: `011 360 84 40`) |                                           |
| food safe, liner glaze               | bezbedno za dodir s hranom; unutrašnja glazura (za dodir s hranom)     | **show English**.                         |
| leach test                           | ispitivanje otpuštanja (migracije) metala                              |                                           |
| EU Directive 84/500/EEC              | Direktiva Saveta 84/500/EEZ (izmenjena Direktivom Komisije 2005/31/EZ) |                                           |

### 2.5 Unchanged terms

Oxide formulas (`SiO2`, `Al2O3`, `PbO`, `BaCO3`, `Li2CO3`, etc.), cone numbers (`022`–`42`), mesh numbers (`80 mesh`), units (`°C`, `°F`, `g`, `kg`, `mg`, `µg`, `mL`, `L`, `lb`, `oz`, `%`, `ppm`, `mg/m³`, `µg/dL`), standards and mask codes (`N95`, `P100`, `FFP2`, `FFP3`, `EN 149`, `HEPA`, `Class M`, `H315`, `H319`, `GHS08`), brand/material trade names (`Orton`, `Seger`, `Kiln-Sitter`, `Glazecalc`, `Ferro 3134`, `Custer`, `Gerstley Borate`, `EPK`, `Grolleg`, `Zircopax`), placeholders (`{name}`, `{count}`), tags (`<b>`, `<settings>`), and guide directives (`{{...}}`, `{#id}`, `:::orton`, `::poison-lines`, etc.).

## Clay labels (2026-12)

| English                                        | Srpski (latinica)                                        | Note                                                                                   |
| ---------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| shrinkage (drying, firing, total)              | skupljanje (pri sušenju, pri pečenju; ukupno skupljanje) | As the clay pages write it; summary line „skupljanje 12 %”.                            |
| fired at cone                                  | pečeno na kupi                                           | Data-sheet heading.                                                                    |
| water of plasticity                            | voda plastičnosti                                        | As `materialSheet.waterOfPlasticity`.                                                  |
| finer than 1 µm, finer than 2 µm               | čestice manje od 1 µm; čestice manje od 2 µm             | Data-sheet headings: the share of particles, in %.                                     |
| particle size                                  | veličina čestica                                         | Data-sheet heading; the sheet's own words beside it stay as printed.                   |
| dry strength                                   | čvrstoća u suvom stanju                                  | Data-sheet heading.                                                                    |
| density of the solids                          | gustina čvrstih čestica                                  | In g/cm³, as „zapreminska gustina”. Not „relativna gustoća” (SG).                      |
| terra cotta, red earthenware                   | terakota; crvena zemljana keramika                       | As the clay guide's table.                                                             |
| white earthenware                              | bela zemljana keramika                                   |                                                                                        |
| flameware                                      | keramika otporna na plamen                               | A body for cooking over a flame. Not „vatrostalna”, which is refractory.               |
| sculpture or raku (body class)                 | masa za skulpturu ili raku                               |                                                                                        |
| paper clay                                     | papirna glina                                            |                                                                                        |
| throwing                                       | izvlačenje na točku                                      | Forming method, as „izvlačenje” elsewhere in the clay pages.                           |
| handbuilding                                   | ručno oblikovanje                                        |                                                                                        |
| slip casting                                   | livenje u kalupe                                         |                                                                                        |
| pressing                                       | presovanje                                               |                                                                                        |
| jiggering or jollying                          | oblikovanje šablonom                                     | One Serbian term covers both.                                                          |
| extruding                                      | ekstrudiranje                                            |                                                                                        |
| sculpture (forming method)                     | vajanje                                                  |                                                                                        |
| casting slip                                   | šliker za livenje                                        | As the clay pages (`vitrification.*`).                                                 |
| terra sigillata                                | tera sigilata                                            |                                                                                        |
| fire clay                                      | vatrostalna glina                                        | As sr. Not „šamotna glina”, which reads as clay with grog beside „Šamot”.              |
| stoneware clay, earthenware clay               | glina za kameninu; glina za zemljanu keramiku            |                                                                                        |
| plasticizer                                    | plastifikator                                            | As the chemistry messages.                                                             |
| grog                                           | šamot                                                    | As `fields.grog`.                                                                      |
| molochite                                      | Molochite                                                | Trade name, kept.                                                                      |
| kyanite, pyrophyllite                          | kijanit, pirofilit                                       | As the records.                                                                        |
| talc, wollastonite                             | talk; volastonit                                         | As the records.                                                                        |
| refractory (material)                          | vatrostalna sirovina                                     |                                                                                        |
| pressure cooker, autoclave                     | ekspres lonac; autoklav                                  | Fit-test options.                                                                      |
| glaze-body bend test (GBBT)                    | test savijanja glazure i mase (GBBT)                     | GBBT, IWCT and BWIW stay.                                                              |
| fit result: passed, crazed, shivered           | uspešno; pucanje glazure; ljuštenje glazure              | Options under „Rezultat usklađenosti”; nouns for the defects, so nothing has to agree. |
| other (a list's last option, a group of clays) | ostalo                                                   | As `categories.other`.                                                                 |
