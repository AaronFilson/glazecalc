# Native-Reading Review Packet: Akan (`ak`)

- **Script / Direction:** `ltr` | **Notice:** Plain (`plainNotice: true`) | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/ak.md`](../ak.md) (`93` `Native check` hits, `3` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `12` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ak-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 12 minor (12 total open)
- **[MINOR]** `i18n-json:guides:silica.recommended#59` (`terminology`) — EN: "Recommended by {abbr}" — Back-translation: "What {abbr} specifies/recommends" — Note: 'kyerɛ' means 'shows/specifies'; 'kamfo' ('recommends') matches English 'Recommended by' and neighboring silica.recommendedBy ('kamfo'). — Suggested fix: `Deɛ {abbr} kamfo`
- **[MINOR]** `i18n-json:guides:food.category.cooking#92` (`terminology`) — EN: "Cooking ware of any size, and packaging and storage vessels over 3 L" — Back-translation: "Cooking ware of any size, and boxes/packaging [lit. 'adaka'] and storage vessels exceeding 3 L [> 3 L]" — Note: 'adaka' means 'box', slightly narrow for ceramic food 'packaging' vessels; threshold '> 3 L' is preserved accurately. — Suggested fix: `Anoa nkukuo kɛseɛ biara, ne nneɛma-hyɛ (packaging) ne kora nkukuo a ɛboro 3 L`
- **[MINOR]** `i18n-json:records:low-hazard-nuisance-dust-avoid-breathing-kaq1hg#341` (`terminology`) — EN: "Low hazard nuisance dust; avoid breathing it." — Back-translation: "Low-hazard nuisance dust [lit. dust that troubles/bothers the mind, 'ɛhaw adwene']; avoid breathing it." — Note: 'Mfuturo a ɛhaw adwene' ('dust that troubles the mind') is a literal calque of English 'nuisance dust'; the inhalation precaution ('kwati ne home') remains intact. — Suggested fix: `Mfuturo kwa (nuisance dust) a asiane sua; kwati ne home.`
- **[MINOR]** `i18n-json:records:a-light-firing-kaolinitic-westerwald-clay-145wnzk#384` (`terminology`) — EN: "A light-firing, kaolinitic Westerwald clay (46% kaolinite, 18% mica, 25% quartz) from one of the main German clay miners, sold as milled clay powder. Its analysis and fineness are close to an English ball clay such as TWVA (about 28% alumina, 11.6% LOI), so it can stand in for one in glazes and engobes." — Back-translation: "A light-firing [lit. fires to light/brightness, 'ɛhye ma hann' — calque of 'light' as brightness rather than pale colour] kaolinitic Westerwald clay..." — Note: 'ɛhye ma hann' ('fires to brightness') is a mild calque of English 'light-firing' (pale-coloured clay body); non-safety material description. — Suggested fix: `Kaolinitic Westerwald dɔteɛ a ɛhye ma ahosuo fitaa-kusuu (light-firing) (46% kaolinite, 18% mica, 25% quartz) firi Germany dɔteɛ-tufoɔ atitire no mu baako, a wɔtɔn sɛ dɔteɛ mfuturo a wɔayam. Ne nhwehwɛmu ne ne ketewa-yɛ bɛn English ball clay te sɛ TWVA (bɛyɛ 28% alumina, 11.6% LOI), enti ɛbɛtumi asi baako ananmu wɔ glaze ne engobes mu.`
- **[MINOR]** `i18n-json:records:a-calcium-borate-frit-with-very-cmvn8f#393` (`terminology`) — EN: "A calcium borate frit with very little silica, used as a concentrated source of boron and calcium. German suppliers sell it as a replacement for colemanite and Portabor that avoids their thickening of the slurry and their spitting in the kiln. Expansion is 76.2 x 10^-7/K, with softening at 670 °C. Sold by keramikbedarf-online.de and Rantzauer Töpferbedarf." — Back-translation: "...avoids the slurry's becoming-much [lit. 'pii-yɛ'] and its tearing-out/popping-out [lit. 'te-pue'] in the kiln..." — Note: 'slurry no pii-yɛ' ('becoming many/much') is awkward for slurry thickening/gelling; non-safety technical description. — Suggested fix: `Calcium borate frit a silica ketewa paa wɔ mu, a wɔde di dwuma sɛ boron ne calcium nneɛma a ɛbɔ mu. Germany adwuma-tɔn-bea tɔn no sɛ ananmusifoɔ ma colemanite ne Portabor a ɛkwati slurry no kyen-yɛ (thickening) ne ne pete-pue (spitting) wɔ kiln no mu. Trɛw yɛ 76.2 x 10^-7/K, a ɛyɛ mmerɛ wɔ 670 °C. keramikbedarf-online.de ne Rantzauer Töpferbedarf na ɛtɔn.`
- **[MINOR]** `i18n-json:records:kaolin-group-clay-with-fine-tubular-1t3740v#408` (`terminology`) — EN: "Kaolin-group clay with fine tubular particles; the parent rock is quartz and cristobalite and traces may remain (the brochure''s XRD shows both). Avoid breathing the dust." — Back-translation: "Kaolin-group clay with fine particles like water-ways/pipes; its parent rock [lit. childbirth rock, 'awoɔ boɔ'] is quartz and cristobalite..." — Note: 'n’awoɔ boɔ' ('childbirth rock') is a literal calque of geological 'parent rock'; quartz/cristobalite identity and dust precaution are intact. — Suggested fix: `Kaolin-kuw dɔteɛ a ɛwɔ nketewa a ɛte sɛ dorobɛn (tubular); boɔ a ɛfiri mu (parent rock) yɛ quartz ne cristobalite na kakraa bi bɛtumi aka (nhoma no XRD kyerɛ mmienu no nyinaa). Kwati mfuturo no home.`
- **[MINOR]** `i18n-json:records:high-iron-volcanic-basalt-quarry-powder-xtnndc#449` (`terminology`) — EN: "High-iron volcanic basalt quarry powder from Ababi, Karangasem Regency, Bali, Indonesia, used raw as the primary colorant, flux, and silica-alumina source in Indonesian Cone 8–10 basalt stoneware glazes. XRF oxide analysis and ignition loss are from Sundari et al. (2024), Table 3." — Back-translation: "High-iron volcanic basalt quarry powder [Twi: 'muhumuhu' — unusual for stone powder] from Ababi..." — Note: 'muhumuhu' is unusual for ground stone powder; standard 'mfuturo' is clearer in Asante Twi. — Suggested fix: `Ogya-bepɔ basalt aboɔ-twa mfuturo a dadeɛ (iron) dɔɔso wɔ mu a ɛfiri Ababi, Karangasem Regency, Bali, Indonesia, a wɔde di dwuma mono sɛ ahosuo-mafoɔ titire, flux, ne silica-alumina fibea wɔ Indonesia Cone 8–10 basalt stoneware glaze ahodoɔ mu. XRF oxide nhwehwɛmu ne ignition loss no firi Sundari et al. (2024), Table 3.`
- **[MINOR]** `i18n-json:records:not-classified-as-hazardous-lanxess-bayferrox-1qg631v#489` (`terminology`) — EN: "Not classified as hazardous (Lanxess Bayferrox 180 M data; red iron oxide pigment). Nuisance dust; older Laguna SDS notes about 4% amorphous silica." — Back-translation: "Not classified as hazardous (Lanxess Bayferrox 180 M data; red iron oxide pigment). Nuisance dust [lit. dust that troubles the mind, 'ɛhaw adwene']; older Laguna SDS also notes about 4% amorphous silica." — Note: Same literal calque 'Mfuturo a ɛhaw adwene' ('dust that troubles the mind') for 'Nuisance dust' as in #341. — Suggested fix: `Wɔnkyekyɛɛ mu sɛ asiane (Lanxess Bayferrox 180 M data; red iron oxide pigment). Mfuturo kwa (nuisance dust); Laguna SDS dedeɛ hyɛ bɛyɛ 4% amorphous silica nso.`
- **[MINOR]** `i18n-json:regions:harmonized-with-eu-directive-84-500-1d9as69#540` (`terminology`) — EN: "Harmonized with EU Directive 84/500/EEC; takes effect with the Law of Ukraine on Materials and Articles Intended to Come into Contact with Food." — Back-translation: "Harmonized with EU Directive 84/500/EEC; enters into force with Ukraine's Law on Materials and Articles Intended to Come into Contact with Food." — Note: 'Akadeɛ' normally means 'tools/weapons/implements' rather than regulatory 'articles'; minor wording issue inside a law title. — Suggested fix: `Wɔahyia no ne EU Directive 84/500/EEC; ɛhyɛ aseɛ yɛ adwuma ne Ukraine Mmara wɔ Nneɛma ne Nneɛma a Wɔayɛ (Articles) a Wɔyɛɛ sɛ Ɛbɛka Aduane ho.`
- **[MINOR]** `i18n-json:safety:police-emergency-line-112-is-also-1pg1qum#815` (`terminology`) — EN: "Police emergency line (112 is also primary)." — Back-translation: "Police emergency helpline (112 also comes first / leads [lit. '112 nso di kan'])." — Note: 'di kan' means 'comes first/leads', slightly idiomatic for 'is also primary', though the caller still understands 112 is a primary emergency number. — Suggested fix: `Polisifoɔ ntɛmpɛ frɛ-bea (112 nso yɛ nɔma titire).`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`terminology`) — EN: "...and a school kiln guide reports metal bands at up to 460 °F (about 240 °C)." — Back-translation: "...and a school kiln guide reports metal plates/sheets [lit. 'dadeɛ ntaabo' = metal boards] up to 460 °F (about 240 °C)." — Note: 'dadeɛ ntaabo' ('metal boards/plates') slightly shifts 'metal bands', while preserving the burn hazard and exact temperatures (460 °F / 240 °C). — Suggested fix: `...na sukuu kiln akwankyerɛ bi bɔ amanneɛ wɔ dadeɛ nhama/bands a ɛkyekyere ho kɔsi 460 °F (bɛyɛ 240 °C).`
- **[MINOR]** `guide:safe-mixing:cleaning#830` (`terminology`) — EN: "As Digitalfire puts it, "one should not confuse barium carbonate with table sugar when preparing coffee"." — Back-translation: "As Digitalfire puts it, “nobody should mix up barium carbonate and sugar while making coffee”." — Note: 'fra' means 'mix' rather than 'confuse/mistake for', though the safety takeaway (label containers and do not eat/drink in the studio) is unchanged. — Suggested fix: `Sɛdeɛ Digitalfire ka no, “ɛnsɛ sɛ obi fa barium carbonate sɛ asikre (confuse) bere a ɔreyɛ kɔfe”.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L115** (`2.1 Glaze and its chemistry`): **silica to alumina ratio show English** → `silica ne alumina nkitahodie (ratio)` _(English bridge; {ratio}:1. Native check.)_
- **L247** (`2.7 Health and safety`): **respirable crystalline silica (RCS) show English** → `respirable crystalline silica (RCS)` _(English OSH term. Native check.)_
- **L248** (`2.7 Health and safety`): **silicosis, COPD** → `silicosis (ahrawa mu yareɛ), COPD` _(Native check.)_
- **L251** (`2.7 Health and safety`): **food safe show English, lead-free** → `ɛyɛ ma aduane (food safe), sumbui (Pb) nni mu (lead-free)` _(Distinct concepts! Native check.)_
- **L252** (`2.7 Health and safety`): **liner glaze show English** → `liner glaze (glaze a ɛwɔ kukuo mu)` _(Native check.)_
- **L253** (`2.7 Health and safety`): **local exhaust ventilation (LEV) show English** → `local exhaust ventilation (LEV, afidie a ɛtwe mfuturo wɔ baabi)` _(Native check.)_
- **L254** (`2.7 Health and safety`): **safety data sheet (SDS)** → `safety data sheet (SDS)` _(Keep SDS clear. Native check.)_

### Ceramics, Kiln & UI Terms (74 rows; showing top 40)

- **L105** (`2.1 Glaze and its chemistry`): **glaze show English** → `glaze (ahwehwɛ a wɔde dura kukuo ho); fa glaze gu so` _(English bridge; never ahosuo/aduru. Native check.)_
- **L106** (`2.1 Glaze and its chemistry`): **glass former show English** → `glass former (ahwehwɛ-yɛ adeɛ)` _(No source, Native check.)_
- **L107** (`2.1 Glaze and its chemistry`): **flux show English** → `flux (adeɛ a ɛma nneɛma nane)` _(English bridge; Native check.)_
- **L108** (`2.1 Glaze and its chemistry`): **stabilizer show English** → `stabilizer (adeɛ a ɛma glaze akyen)` _(English bridge; Native check.)_
- **L112** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF) show English** → `unity molecular formula (UMF) / Seger nhyehyɛeɛ` _(Short UI: Unity formula, Unity:. Native check.)_
- **L113** (`2.1 Glaze and its chemistry`): **unity** → `unity (ma fluxes nyinaa nka bɔ mu nyɛ 1)` _(Native check.)_
- **L114** (`2.1 Glaze and its chemistry`): **limit formula (target formula) show English** → `limit formula / target formula` _(Keep distinct from legal exposure limits. Native check.)_
- **L116** (`2.1 Glaze and its chemistry`): **flux balance** → `flux nkyekyɛmu (balance)` _(Native check.)_
- **L118** (`2.1 Glaze and its chemistry`): **formula (raw, fired)** → `formula (mono / ansa na wɔahye; deɛ wɔahye awie)` _(Native check.)_
- **L119** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI) show English** → `loss on ignition (LOI, mu duru a ɛyera wɔ ogya mu)` _(Keep LOI abbreviation. Native check.)_
- **L121** (`2.1 Glaze and its chemistry`): **molecular weight** → `molecular weight (mole mu duru)` _(Native check.)_
- **L122** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `equivalent weight, fired weight (mu duru wɔ ogya akyi)` _(Native check.)_
- **L123** (`2.1 Glaze and its chemistry`): **melt (noun)** → `glaze a anane (melt)` _(Never nsuo (the slurry). Native check.)_
- **L124** (`2.1 Glaze and its chemistry`): **thermal expansion show English** → `thermal expansion (ɔhyew mu trɛw)` _(Native check.)_
- **L125** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `ɛyɛ den, ɛtene yie (fluid), ɛsene dodo (runny)` _(Native check.)_
- **L126** (`2.1 Glaze and its chemistry`): **raw, fired** → `mono (raw, ɛnhyeeɛ), wɔahye (fired)` _(Not uncooked food; Native check.)_
- **L127** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `ɛhyerɛn (gloss), satin, ɛnhyerɛn (matte)` _(Native check.)_
- **L128** (`2.1 Glaze and its chemistry`): **opaque, transparent, translucent, clear** → `opaque (ɛnsɛn hann mu), transparent (ɛda mu), translucent, clear (ɛda hɔ pefee)` _(Native check.)_
- **L129** (`2.1 Glaze and its chemistry`): **stable, durable** → `gyina pintinn (stable), ɛkyɛ (durable)` _(Native check.)_
- **L131** (`2.1 Glaze and its chemistry`): **boron blue** → `“boron blue”` _(Keep quotation marks. Native check.)_
- **L153** (`2.2 Materials and oxides`): **raw materials (materials)** → `nneɛma (glaze nneɛma)` _(UI tab/column Nneɛma. Native check.)_
- **L158** (`2.2 Materials and oxides`): **calcined** → `calcined (deɛ wɔahye no ansa)` _(Native check.)_
- **L159** (`2.2 Materials and oxides`): **ball clay show English** → `ball clay (dɔteɛ a ɛyɛ mmerɛ)` _(Loan + gloss. Native check.)_
- **L161** (`2.2 Materials and oxides`): **slip clay** → `slip clay (dɔteɛ a ɛnane bɛyɛ glaze)` _(Native check.)_
- **L162** (`2.2 Materials and oxides`): **whiting show English** → `whiting (calcium carbonate)` _(Native check.)_
- **L168** (`2.2 Materials and oxides`): **raw borates (borax, colemanite, ulexite)** → `raw borates (borax, colemanite, ulexite)` _(Native check.)_
- **L170** (`2.2 Materials and oxides`): **colorant show English** → `colorant (ahosuo-ma adeɛ)` _(Native check.)_
- **L171** (`2.2 Materials and oxides`): **stain show English** → `stain (ahosuo a wɔahye awie)` _(Never nkae (dirt/spot). Native check.)_
- **L173** (`2.2 Materials and oxides`): **rutile, opacifier, zircon, suspender** → `rutile, opacifier, zircon, suspender` _(Native check.)_
- **L174** (`2.2 Materials and oxides`): **refractory** → `refractory (ɛgyina ogya kɛseɛ ano)` _(Native check.)_
- **L182** (`2.3 Clay, ware and firing stages`): **functional ware** → `nkukuo a wɔde di aduane ne nsuo` _(Native check.)_
- **L183** (`2.3 Clay, ware and firing stages`): **earthenware show English** → `earthenware (kukuo a wɔnhyee no kɛseɛ)` _(Native check.)_
- **L184** (`2.3 Clay, ware and firing stages`): **stoneware show English** → `stoneware (kukuo a wɔahye no yie ama ayɛ den)` _(Native check.)_
- **L186** (`2.3 Clay, ware and firing stages`): **vitreous, porous** → `vitreous (ayɛ sɛ ahwehwɛ), porous (ɛwɔ ntokuru a ɛtwe nsuo)` _(Native check.)_
- **L188** (`2.3 Clay, ware and firing stages`): **leather-hard, bone dry** → `ɛyɛ den kakra (leather-hard), awo koraa (bone dry)` _(Native check.)_
- **L189** (`2.3 Clay, ware and firing stages`): **bisque (UK: biscuit) show English** → `bisque (ogya-hye a ɛdi kan)` _(Never cookie/biscuit. Native check.)_
- **L190** (`2.3 Clay, ware and firing stages`): **glaze firing show English** → `glaze hye` _(NEVER ɔhyɛ. Native check.)_
- **L191** (`2.3 Clay, ware and firing stages`): **once-firing show English** → `hye prɛko pɛ` _(Native check.)_
- **L192** (`2.3 Clay, ware and firing stages`): **slip, engobe, underglaze** → `slip (dɔteɛ nsuo), engobe, underglaze` _(Native check.)_
- **L193** (`2.3 Clay, ware and firing stages`): **foot, low/mid/high fire, raku** → `aseɛ (foot), ogya ketewa / mfimfini / kɛseɛ, raku` _(Never human foot (nan). Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language ak` to populate).
