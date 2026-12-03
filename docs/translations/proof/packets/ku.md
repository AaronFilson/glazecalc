# Native-Reading Review Packet: Kurmanji Kurdish (`ku`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/ku.md`](../ku.md) (`209` `Native check` hits, `200` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `11` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ku-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 11 minor (11 total open)
- **[MINOR]** `i18n-json:account:secondStep.leadRecovery#2` (`grammar`) — EN: "Enter one of the recovery codes you saved when you turned on two-step sign-in. Each code works once." — Back-translation: "Enter one of the recovery codes that by-you were-saved (passive participle mismatch) when you opened two-step sign-in." — Note: Ergative agent 'we' pairs with past-perfect active tomar kiribûn, not stative adjective tomarkirî bûn. — Suggested fix: `Yek ji kodên vegerandinê yên ku we dema têketina du-gavî vekir tomar kiribûn binivîsin. Her kod tenê carekê dixebite.`
- **[MINOR]** `i18n-json:guides:silica.lowerThanEu#68` (`grammar`) — EN: "Lower than the EU's binding limit of {value} mg/m³." — Back-translation: "Lower than the EU's binding limit [fem. ezafe ya] {value} mg/m³." — Note: Ezafe gender mismatch: sînor ('limit') is masculine, so the second ezafe linking '{value} mg/m³' to sînor takes yê, not feminine ya. — Suggested fix: `Ji sînorê mecbûrî yê YE yê {value} mg/m³ kêmtir e.`
- **[MINOR]** `i18n-json:guides:silica.unknown#72` (`grammar`) — EN: "We could not confirm the national limit in {region}. The EU's binding limit of {value} mg/m³ applies in every member state." — Back-translation: "We could not confirm the national limit in {region}. The EU's binding limit [fem. ezafe ya] {value} mg/m³ applies in every member state." — Note: Same masculine ezafe mismatch (ya -> yê) as #68. — Suggested fix: `Me nikarî sînorê neteweyî li herêma {region} piştrast bikin. Sînorê mecbûrî yê YE yê {value} mg/m³ li her dewleta endam derbasdar e.`
- **[MINOR]** `i18n-json:guides:food.category.auSmall#100` (`terminology`) — EN: "Cups, mugs, jugs, bowls, teapots and other tableware under 1100 mL" — Back-translation: "Cups, mugs, WATERCRESS/CRESS (tûzik), bowls, teapots and other tableware under 1100 mL" — Note: Single-letter typo tûzik ('watercress/cress' plant) instead of kûzik ('jug/pitcher', cf. kûze in ku.md). — Suggested fix: `Fîncan, kûp, kûzik, kase, çaydank û firaxên din ên sifreya xwarinê yên ji 1100 mL kêmtir`
- **[MINOR]** `i18n-json:records:high-iron-volcanic-basalt-quarry-powder-xtnndc#449` (`terminology`) — EN: "High-iron volcanic basalt quarry powder from Ababi, Karangasem Regency, Bali, Indonesia, used raw as the primary colorant, flux, and silica-alumina source in Indonesian Cone 8–10 basalt stoneware glazes. XRF oxide analysis and ignition loss are from Sundari et al. (2024), Table 3." — Back-translation: "... in Indonesian Cone 8–10 [untranslated English 'Cone'] basalt stoneware glazes..." — Note: Untranslated English 'Cone 8–10' instead of ku.md glossary konî 8–10. — Suggested fix: `Toza kanza bazalta volkanîk a hesin-bilind ji Ababi, Herêma Karangasem, Balî, Endonezya, ku bi xavî wekî rengdêra sereke, helîner û çavkaniya sîlîka-alûmînayê di glazeyên stoneware yên bazaltî yên konî 8–10 yên Endonezyayê de tê bikaranîn. Analîza oksîdên XRF û windabûna şewitandinê (LOI) ji Sundari et al. (2024), Tablo 3 ne.`
- **[MINOR]** `guide:home-safety:if-something-is-swallowed#817` (`register`) — EN: "With a pet, do nothing until the vet or animal poison line tells you what to do." — Back-translation: "With a pet, do nothing (2sg) until the vet or animal poison line tells you (2pl) what to do (2pl)." — Note: Mid-sentence switch from 2sg imperative neke to 2pl we/bikin. — Suggested fix: `Keep register consistent within the same clause (nekin ... we ... bikin).`
- **[MINOR]** `guide:home-safety:keeping-dust-in-the-studio#820` (`grammar`) — EN: "A university ceramics safety page says to avoid dry sweeping" — Back-translation: "A university ceramics safety page [typo Rêpeleke] says to avoid dry sweeping" — Note: Spelling typo Rêpeleke instead of Rûpeleke ('a page', cf. #818 Rûpeleke ewlehiya seramîkê). — Suggested fix: `Fix typo Rêpeleke -> Rûpeleke.`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`grammar`) — EN: "A university kiln safety sheet requires CO alarms with gas kilns." — Back-translation: "A university kiln safety sheet [typo Rêpeleke] requires CO alarms with gas kilns." — Note: Same spelling typo Rêpeleke -> Rûpeleke as #820. — Suggested fix: `Fix typo Rêpeleke -> Rûpeleke (or Peleke).`
- **[MINOR]** `guide:safe-mixing:cleaning#830` (`grammar`) — EN: "Ordinary shop and household vacuums are not rated this way" — Back-translation: "Ordinary shop [typo dikkan] and household vacuums are not rated this way" — Note: Standard Hawar Kurmanji spelling is dikan (single k), not Turkish-influenced dikkan. — Suggested fix: `Fix Turkish-influenced double-k typo dikkan -> dikan (or atolye).`
- **[MINOR]** `guide:safe-mixing:kiln#832` (`contamination`) — EN: "Use a non-combustible floor such as concrete or ceramic tile, never wood, carpet or vinyl." — Back-translation: "Use a non-combustible floor such as concrete or ceramic-of-ceramic (qeramîka seramîkê), never wood, carpet or vinyl." — Note: qeramîka seramîkê is an unidiomatic pleonasm ('ceramic of ceramic') using Arabic-derived qeramîk for 'tile'. — Suggested fix: `Replace redundant Arabic-loan qeramîka seramîkê with kaşiya seramîkê.`
- **[MINOR]** `mail:mail:RESET_STOPPED.stopped#903` (`grammar`) — EN: "In case someone else had the old password, the reset also stopped these:" — Back-translation: "If someone else had had (irrealis conditional) the old password, the reset also stopped these:" — Note: Uses counterfactual conditional Heke ... bûya ('If someone else had had...') rather than precautionary 'In case...' (Ji bo egera ku...), slightly obscuring that these items were stopped unconditionally as a precaution. — Suggested fix: `Ji bo egera ku kesekî din xwediyê şîfreya kevn be, ji nû ve sazkirinê ev jî rawestandin:`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L131** (`2.1 Glaze and its chemistry`): **silica to alumina ratio** → `rêjeya sîlîka û alûmînayê` _(show English. No source. Native check.)_
- **L166** (`2.2 Materials and oxides`): **lead (PbO)** → `risas (qurşûn, PbO)` _(No source. Keep (PbO). Native check.)_
- **L183** (`2.2 Materials and oxides`): **quartz (free quartz, free silica)** → `kwartz (kwartza azad, sîlîkaya azad)` _(No source. Native check.)_
- **L336** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `sîlîkaya krîstalî ya bêhnkêş (RCS)` _(show English. No source. Native check.)_
- **L337** (`2.7 Health and safety`): **crystalline silica, amorphous silica, cristobalite** → `sîlîkaya krîstalî; sîlîkaya amorf; krîstobalît` _(No source. Native check.)_
- **L338** (`2.7 Health and safety`): **silicosis, COPD** → `sîlîkozîs; COPD` _(Keep COPD. No source. Native check.)_
- **L339** (`2.7 Health and safety`): **exposure limit, action level** → `sînorê rûbirûbûnê; asta kiryarê` _(No source. Native check.)_
- **L340** (`2.7 Health and safety`): **respirator** → `maskeya nefesê (respirator)` _(Not amûra bêhnstandinê ya nexweşxaneyê. Native check.)_
- **L342** (`2.7 Health and safety`): **half mask, powered respirator (PAPR)** → `nîvmaske; maskeya bi motor (PAPR)` _(No source. Native check.)_
- **L343** (`2.7 Health and safety`): **fit test** → `ceribandina guncawbûna maskeyê` _(No source. Native check.)_
- **L345** (`2.7 Health and safety`): **wet cleaning (wet mop, wet-wipe), dry sweeping** → `paqijkirina şil; maltina hişk` _(No source. Native check.)_
- **L346** (`2.7 Health and safety`): **local exhaust ventilation (LEV)** → `hewakêşana herêmî (LEV)` _(show English. No source. Native check.)_
- **L347** (`2.7 Health and safety`): **make-up air** → `hewaya teze ya şûngir` _(No source. Native check.)_
- **L348** (`2.7 Health and safety`): **spray booth (water-backed booth), overspray** → `kabîna reşandinê; reşandina zêde` _(No source. Native check.)_
- **L349** (`2.7 Health and safety`): **fumes (kiln fumes)** → `dû û buxarên firinê` _(No source. Native check.)_
- **L351** (`2.7 Health and safety`): **metal fume fever, manganism** → `tayê buxara metalan; manganîzm` _(No source. Native check.)_
- **L352** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `pelê agahiyên ewlehiyê (SDS)` _(No source. Native check.)_
- **L353** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; nîşana xeterê; peyva hişyariyê; daxuyaniya xeterê` _(No source. Native check.)_
- **L354** (`2.7 Health and safety`): **Not classified** → `Nehatiye dabeşkirin` _(No source. Native check.)_
- **L357** (`2.7 Health and safety`): **soluble, insoluble, slightly soluble** → `dihele; nahele; hinekî dihele` _(No source. Native check.)_
- **L358** (`2.7 Health and safety`): **swallow (ingestion), breathe in (inhalation)** → `daqurtandin; bêhnkişandin` _(No source. Native check.)_
- **L359** (`2.7 Health and safety`): **acute, chronic** → `tûj (akût); kronîk` _(No source. Native check.)_
- **L361** (`2.7 Health and safety`): **blood lead test, blood lead reference value** → `ceribandina risasê di xwînê de; nirxa referansê ya risasê` _(No source. Native check.)_
- **L362** (`2.7 Health and safety`): **lead-free (leadless)** → `bê-risas (bê qûrşûn)` _(No source. Native check.)_
- **L363** (`2.7 Health and safety`): **food safe (food-safe)** → `ji bo têkiliya bi xwarinê re ewle ye (food-safe)` _(show English. No source. Native check.)_

### Ceramics, Kiln & UI Terms (170 rows; showing top 40)

- **L121** (`2.1 Glaze and its chemistry`): **glaze** → `glaze (rûpûşa camî)` _(show English. No source. Native check.)_
- **L122** (`2.1 Glaze and its chemistry`): **glass former** → `çêkerê camê (glass former)` _(show English. No source. Native check.)_
- **L123** (`2.1 Glaze and its chemistry`): **flux** → `helîner (flux)` _(show English. No source. Native check.)_
- **L124** (`2.1 Glaze and its chemistry`): **stabilizer** → `sabîtker (stabilizer)` _(show English. No source. Native check.)_
- **L127** (`2.1 Glaze and its chemistry`): **alkali, alkaline** → `alkalî; alkalîn` _(No source. Native check.)_
- **L128** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `formula yekîtiyê (UMF / formula Seger)` _(show English. No source. Native check.)_
- **L129** (`2.1 Glaze and its chemistry`): **unity** → `yekîtî` _(No source. Native check.)_
- **L130** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `formula sînor (formula armanc)` _(show English. No source; not a legal limit. Native check.)_
- **L132** (`2.1 Glaze and its chemistry`): **flux balance** → `hevsengiya helîneran` _(No source. Native check.)_
- **L133** (`2.1 Glaze and its chemistry`): **oxide analysis (analysis, chemical analysis)** → `analîza oksîdan (analîza kîmyewî)` _(No source. Native check.)_
- **L134** (`2.1 Glaze and its chemistry`): **formula (raw formula, fired)** → `formûl (formûla xav, formûla pêjandî)` _(No source. Native check.)_
- **L135** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `windabûna di şewitandinê de (LOI)` _(show English. No source. Native check.)_
- **L137** (`2.1 Glaze and its chemistry`): **molecular weight** → `giraniya molekulî` _(No source. Native check.)_
- **L138** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `giraniya hevber; giraniya piştî pêjandinê` _(No source. Native check.)_
- **L139** (`2.1 Glaze and its chemistry`): **melt (noun)** → `heliyayî (helîn)` _(No source. Native check.)_
- **L140** (`2.1 Glaze and its chemistry`): **thermal expansion (expansion)** → `firehbûna termal (firehbûn)` _(show English. No source. Native check.)_
- **L141** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `hişk; herikbar; ron (vîskozîte)` _(No source. Native check.)_
- **L142** (`2.1 Glaze and its chemistry`): **raw, fired** → `xav; pêjandî` _(No source. Native check.)_
- **L143** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `biriqok; satîn; mat` _(No source. Native check.)_
- **L144** (`2.1 Glaze and its chemistry`): **opaque, transparent, translucent, clear** → `neşefaf; şefaf; nîvşefaf; bêreng û şefaf` _(No source. Native check.)_
- **L146** (`2.1 Glaze and its chemistry`): **crystals, crystalline** → `krîstal; krîstalî` _(No source. Native check.)_
- **L147** (`2.1 Glaze and its chemistry`): **boron blue** → `“şînê boronê”` _(Keep quotes. No source. Native check.)_
- **L148** (`2.1 Glaze and its chemistry`): **celadon** → `seladon (celadon)` _(No source. Native check.)_
- **L156** (`2.2 Materials and oxides`): **alumina (Al₂O₃)** → `alûmîna (Al₂O₃)` _(No source. Native check.)_
- **L157** (`2.2 Materials and oxides`): **boron (B₂O₃)** → `boron (B₂O₃)` _(No source. Native check.)_
- **L158** (`2.2 Materials and oxides`): **potash (K₂O)** → `potas (oksîda potasyûmê, K₂O)` _(show English. No source. Native check.)_
- **L159** (`2.2 Materials and oxides`): **soda (Na₂O)** → `soda (oksîda sodyûmê, Na₂O)` _(show English. No source. Native check.)_
- **L160** (`2.2 Materials and oxides`): **lithium (Li₂O)** → `lîtyûm (Li₂O)` _(No source. Native check.)_
- **L161** (`2.2 Materials and oxides`): **calcium, lime (CaO)** → `kalsiyûm; oksîda kalsiyûmê (CaO)` _(Avoid «kils» alone for CaO. Native check.)_
- **L162** (`2.2 Materials and oxides`): **magnesium, magnesia (MgO)** → `magnezyûm; magnezya (MgO)` _(No source. Native check.)_
- **L163** (`2.2 Materials and oxides`): **barium (BaO), barium carbonate** → `baryûm (BaO); karbonata baryûmê` _(No source. Native check.)_
- **L164** (`2.2 Materials and oxides`): **strontium (SrO)** → `stronsiyûm (SrO)` _(No source. Native check.)_
- **L165** (`2.2 Materials and oxides`): **zinc (ZnO), zinc oxide** → `çînko (ZnO); oksîda çînkoyê` _(No source. Native check.)_
- **L168** (`2.2 Materials and oxides`): **titanium, titania (TiO₂)** → `tîtanyûm; oksîda tîtanyûmê (TiO₂)` _(No source. Native check.)_
- **L169** (`2.2 Materials and oxides`): **raw materials (materials)** → `madeyên xav (made)` _(No source. Native check.)_
- **L170** (`2.2 Materials and oxides`): **feldspar (spar)** → `feldspar` _(show English. No source. Native check.)_
- **L171** (`2.2 Materials and oxides`): **potash feldspar, soda feldspar** → `feldspara potasyûmê; feldspara sodyûmê` _(No source. Native check.)_
- **L172** (`2.2 Materials and oxides`): **nepheline syenite** → `nefelîn siyenît` _(show English. No source. Native check.)_
- **L173** (`2.2 Materials and oxides`): **Cornish stone (Cornwall stone, china stone)** → `kevirê Cornwall (Cornish stone)` _(No source. Native check.)_
- **L174** (`2.2 Materials and oxides`): **kaolin (UK: china clay)** → `kaolîn (herîya spî)` _(show English. No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language ku` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (1):**
  - famous-glazes/longquan-celadon ku recipe.note: figures differ (1511.07825, 20, 5, 80 vs 07825, 1511, 20, 5, 80)
