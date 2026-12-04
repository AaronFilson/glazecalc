# Native-Reading Review Packet: Oromo (`om`)

- **Script / Direction:** `ltr` | **Notice:** Plain (`plainNotice: true`) | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/om.md`](../om.md) (`66` `Native check` hits, `66` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/om-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:guides:silica.limitIn#35` (`naturalness`) — EN: "Limit in" — Back-translation: "Limit in" — Note: Literal "Daangaa keessa jiru" ("limit that is inside") is slightly awkward as a prefix before a region selector, though clear in UI context. — Suggested fix: `Daangaa naannoo`
- **[MINOR]** `i18n-json:recipe:checks.boronLowFireTends#168` (`naturalness`) — EN: "It tends to melt early and run, so leave a wider foot." — Back-translation: "It tends [lit. wants] to melt early and run, so leave a wide foot." — Note: Uses the idiom "barbaada" (lit. "wants to") for "tends to"; understood in context, though "amala qaba" is slightly more natural. — Suggested fix: `Dafee baqee yaa’uu amala qaba, kanaaf miila (foot) bal’aa dhiisaa.`
- **[MINOR]** `i18n-json:recipe:checks.lowExpansionFrit#220` (`naturalness`) — EN: "Low-expansion frits are craze cures, used at about 5-10%. As the main frit the glaze may not melt fully at cone 06-02 and can look dull; where it does melt, it may shiver, throwing sharp flakes off rims." — Back-translation: "Low-expansion frits are a remedy [lit. medicine] for crazing, used at around 5-10%. As the main frit, the glaze may fail to melt completely at cone 06-02 and look cloudy; where it does melt, it can shiver, throwing sharp flakes off the rim." — Note: Renders "can look dull" as "duumessa fakkaachuu danda’a" ("can look cloudy"), a minor cosmetic nuance. — Suggested fix: `Frits babal’ina gadi aanaa qoricha crazing ti, gara 5-10% irratti fayyadamamu. Akka frit ijooti glaziin cone 06-02 irratti guutuutti baquu dhiisuu fi hin calaqqisne fakkaachuu danda’a; bakka inni itti baqutti immoo shiver gochuu, qarqara irraa qola qara qabu darbachuu danda’a.`
- **[MINOR]** `i18n-json:recipe:checks.alkaliFrit#221` (`naturalness`) — EN: "A high-alkaline frit as the main flux gives bright colour but a soft, fluid glaze that crazes on almost any clay: good for crackle and raku, not for food surfaces." — Back-translation: "A high-alkali frit as the main flux gives bright color, but gives a soft, runny glaze that crazes on any clay: good for crackle and raku, not for food surfaces." — Note: Renders "crazes on almost any clay" as "suphee kamiyyuu irratti craze godhu" ("on any clay"), slightly omitting "almost". — Suggested fix: `Frit alkali ol’aanaan akka flux ijooti halluu ifaa kenna garuu glaze laafaa fi yaa’u kan suphee kamiyyuu jechuun danda’amu irratti craze godhu kenna: crackle fi raku tiif gaariidha malee fuula nyaataatiif miti.`
- **[MINOR]** `i18n-json:recipe:checks.expansionFallsProbably#227` (`naturalness`) — EN: "Much lower will probably shiver, with sharp flakes off rims and edges." — Back-translation: "Much lower will probably shiver, with sharp flakes off the rim." — Note: Concisely renders "off rims and edges" as "qarqara irraa" ("off rims"); preserves shivering hazard. — Suggested fix: `Baay’ee gadi aanaan shiver gochuu hin oolu, qarqara fi fiixee irraa qola qara qabu waliin.`
- **[MINOR]** `i18n-json:safety:when-it-is-acute-call-112-6qjt2h#652` (`naturalness`) — EN: "When it is acute, call 112 and ask for Giftinformation; this number is for less urgent questions." — Back-translation: "When it is urgent, call 112 and ask for Giftinformation; this number is for non-urgent questions." — Note: Renders "less urgent questions" as "gaaffii ariifachiisaa hin taaneefi" ("non-urgent questions"); safe direction, slight phrasing nuance. — Suggested fix: `Yeroo ariifachiisaa ta’etti, 112 bilbilaatii Giftinformation gaafadhaa; lakkoofsi kun gaaffii baay’ee ariifachiisaa hin taaneefi.`
- **[MINOR]** `mail:mail:RESET_STOPPED.stopped#903` (`naturalness`) — EN: "In case someone else had the old password, the reset also stopped these:" — Back-translation: "In case someone else may have had the old password, the reset also stopped these:" — Note: Slightly literal "Akkaataa ... malutti" phrasing for "In case someone else had the old password", preserving exact security meaning. — Suggested fix: `Yoo namni biraan jecha darbii moofaa qabaatee ture jedhamee, haaromsichi kanneenis dhaabeera:`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L105** (`2.1 Glaze and chemistry`): **silica to alumina ratio show English** → `reeshoo silica gara alumina` _(No source / Native check.)_
- **L200** (`2.5 Health, safety, and app terms`): **respirable crystalline silica show English** → `silica kiristaalaa hafuuraan seenu (respirable crystalline silica)` _(No source / Native check.)_
- **L201** (`2.5 Health, safety, and app terms`): **silicosis** → `silicosis (dhukkuba sombaa)` _(Native check.)_
- **L202** (`2.5 Health, safety, and app terms`): **respirator** → `haguuggii fuulaa hafuuraa (respirator)` _(Native check.)_
- **L203** (`2.5 Health, safety, and app terms`): **local exhaust ventilation (LEV) show English** → `qilleensa baasaa bakka hojii (LEV)` _(No source / Native check.)_
- **L205** (`2.5 Health, safety, and app terms`): **food safe show English** → `nyaataaf nageenya qabu (food safe)` _(Native check.)_
- **L207** (`2.5 Health, safety, and app terms`): **safety data sheet (SDS)** → `Waraqaa Odeeffannoo Nageenyaa (SDS)` _(Native check.)_
- **L208** (`2.5 Health, safety, and app terms`): **recipe** → `qophii (qophii glaze)` _(Native check.)_
- **L209** (`2.5 Health, safety, and app terms`): **library (of materials)** → `kuusaa meeshaalee` _(Native check.)_
- **L210** (`2.5 Health, safety, and app terms`): **materials on hand (shelf)** → `meeshaalee harka keessan jiran` _(Native check.)_
- **L211** (`2.5 Health, safety, and app terms`): **firing logs** → `galmee gubinsaa` _(Native check.)_
- **L215** (`2.5 Health, safety, and app terms`): **Settings** → `Qindaa’inoota` _(Native check.)_
- **L216** (`2.5 Health, safety, and app terms`): **account, password, passkey** → `herrega, jecha darbii, furtuu darbii (passkey)` _(Native check.)_
- **L217** (`2.5 Health, safety, and app terms`): **Trash** → `Kuusaa kosii` _(Native check.)_

### Ceramics, Kiln & UI Terms (41 rows; showing top 40)

- **L97** (`2.1 Glaze and chemistry`): **glaze show English** → `glaze (uwwisa fuullee)` _(Loan + gloss at first use. Native check.)_
- **L98** (`2.1 Glaze and chemistry`): **glass former show English** → `glass former (uumaa fuullee)` _(No source / Native check.)_
- **L99** (`2.1 Glaze and chemistry`): **flux show English** → `flux (baqsituu)` _(No source / Native check.)_
- **L100** (`2.1 Glaze and chemistry`): **stabilizer show English** → `stabilizer (tasgabbeessaa)` _(No source / Native check.)_
- **L101** (`2.1 Glaze and chemistry`): **oxide** → `oksaayidii` _(School chemistry loan. Native check.)_
- **L102** (`2.1 Glaze and chemistry`): **unity molecular formula (UMF) show English** → `unity molecular formula (UMF) / foormulaa Seger (UMF)` _(UMF kept. No source / Native check.)_
- **L104** (`2.1 Glaze and chemistry`): **limit formula show English** → `foormulaa daangaa (limit formula)` _(No source / Native check.)_
- **L106** (`2.1 Glaze and chemistry`): **flux balance** → `madaallii flux` _(No source / Native check.)_
- **L107** (`2.1 Glaze and chemistry`): **oxide analysis** → `qorannoo oksaayidii` _(No source / Native check.)_
- **L108** (`2.1 Glaze and chemistry`): **loss on ignition (LOI) show English** → `hir’ina ulfaatinaa gubinsaan (LOI)` _(LOI kept. No source / Native check.)_
- **L109** (`2.1 Glaze and chemistry`): **mole** → `moolii` _(School chemistry loan. Native check.)_
- **L110** (`2.1 Glaze and chemistry`): **melt (noun)** → `baqaa glaze (melt)` _(No source / Native check.)_
- **L111** (`2.1 Glaze and chemistry`): **thermal expansion show English** → `babal’ina hoo’aa (thermal expansion)` _(No source / Native check.)_
- **L112** (`2.1 Glaze and chemistry`): **gloss, satin, matte** → `calaqqisaa (gloss), satin, hin calaqqisne (matte)` _(No source / Native check.)_
- **L113** (`2.1 Glaze and chemistry`): **opaque, transparent, translucent, clear** → `ifa dhorku (opaque), ifa dabarsu (transparent), translucent, qulqulluu (clear)` _(Native check.)_
- **L120** (`2.2 Materials and oxides`): **raw materials** → `meeshaalee dheedhii` _(Everyday Oromo. Native check.)_
- **L128** (`2.2 Materials and oxides`): **iron, titanium** → `iron (sibiiila diimaa/iron), titanium` _(Keep Fe₂O₃, TiO₂. Native check.)_
- **L131** (`2.2 Materials and oxides`): **kaolin show English** → `kaolin (suphee adii qulqulluu)` _(No source / Native check.)_
- **L136** (`2.2 Materials and oxides`): **colorant show English** → `colorant (halluu kennituu)` _(No source / Native check.)_
- **L137** (`2.2 Materials and oxides`): **stain show English** → `stain (halluu qophaa’aa)` _(No source / Native check.)_
- **L138** (`2.2 Materials and oxides`): **opacifier** → `opacifier (ifa dhorkituu)` _(No source / Native check.)_
- **L139** (`2.2 Materials and oxides`): **suspender** → `suspender (daakuu ol qabduu)` _(No source / Native check.)_
- **L141** (`2.2 Materials and oxides`): **rice-straw ash** → `daaraa galabaa ruuzii` _(Native check.)_
- **L149** (`2.3 Clay, ware, kilns, and firing`): **clay body show English** → `qaama suphee (clay body)` _(Native check.)_
- **L151** (`2.3 Clay, ware, kilns, and firing`): **potter** → `oogeessa suphee` _(Gender-neutral. Native check.)_
- **L155** (`2.3 Clay, ware, kilns, and firing`): **greenware show English** → `greenware (mi’a suphee hin gubamin)` _(Native check.)_
- **L156** (`2.3 Clay, ware, kilns, and firing`): **bisque show English** → `bisque (gubinsa jalqabaa)` _(No source / Native check.)_
- **L157** (`2.3 Clay, ware, kilns, and firing`): **glaze firing show English** → `gubinsa glaze` _(Native check.)_
- **L158** (`2.3 Clay, ware, kilns, and firing`): **once-firing show English** → `gubinsa al tokkoo (once-firing)` _(Native check.)_
- **L159** (`2.3 Clay, ware, kilns, and firing`): **kiln** → `kiln (iddoo suphee itti guban)` _(Loan + gloss at first use. Native check.)_
- **L164** (`2.3 Clay, ware, kilns, and firing`): **heatwork show English** → `hojii hoo’aa (heatwork)` _(No source / Native check.)_
- **L165** (`2.3 Clay, ware, kilns, and firing`): **ramp show English, hold show English** → `ramp, hold (tursiisuu)` _(No source / Native check.)_
- **L167** (`2.3 Clay, ware, kilns, and firing`): **candling show English** → `candling (hoo’isa suutaa)` _(No source / Native check.)_
- **L168** (`2.3 Clay, ware, kilns, and firing`): **quartz inversion show English** → `jijjiirama quartz (quartz inversion)` _(No source / Native check.)_
- **L170** (`2.3 Clay, ware, kilns, and firing`): **drop-and-hold show English** → `drop-and-hold (buusuu fi tursiisuu)` _(No source / Native check.)_
- **L176** (`2.4 Defects and making glaze`): **glaze fit show English** → `walsimannaa glaze (glaze fit)` _(No source / Native check.)_
- **L177** (`2.4 Defects and making glaze`): **crazing show English** → `crazing (dhoohinsa xixiqqaa)` _(No source / Native check.)_
- **L179** (`2.4 Defects and making glaze`): **crawling show English** → `crawling (walitti sassaabamuu glaze)` _(No source / Native check.)_
- **L180** (`2.4 Defects and making glaze`): **pinholing show English** → `pinholing (qaawwa xixiqqaa)` _(No source / Native check.)_
- **L183** (`2.4 Defects and making glaze`): **leaching show English** → `ba’uu albuudotaa (leaching)` _(No source / Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language om` to populate).
