# Native-Reading Review Packet: Armenian (`hy`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/hy.md`](../hy.md) (`133` `Native check` hits, `113` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `6` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/hy-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 6 minor (6 total open)
- **[MINOR]** `i18n-json:recipe:limits.bands.top#243` (`terminology`) — EN: "Very high fire, cone 12 and up" — Back-translation: "Very high firing, cone 12 and higher" — Note: Inclusive boundary (>= 12) is preserved, but hy.md specifies 'ավելի տաք' rather than 'բարձր' for cone direction. — Suggested fix: `Շատ բարձր թրծում, կոնուս 12 և ավելի տաք`
- **[MINOR]** `i18n-json:records:natural-hydrous-aluminum-silicate-ore-vanderbilt-ccnuwy#443` (`terminology`) — EN: "Natural hydrous aluminum silicate ore (Vanderbilt PYRAX RG: 60–70% pyrophyllite, 20–30% quartz, minor kaolin and muscovite). Non-plastic; shows slight permanent expansion during dehydroxylation at 650–870 °C and low reversible thermal expansion below cone 13, reducing firing shrinkage,moisture expansion and thermal shock in tile, stoneware and refractory bodies." — Back-translation: "...and below the 13th cone, low reversible thermal expansion..." — Note: hy.md cone style requires cardinal 'կոնուս 13' (not ordinal '13-րդ կոնուս') and 'ավելի սառը'/'սառը' rather than 'ցածր'. — Suggested fix: `Ալյումինի հիդրատացված սիլիկատի բնական հանքաքար (Vanderbilt PYRAX RG․ 60–70 % պիրոֆիլիտ, 20–30 % քվարց, քիչ քանակությամբ կաոլին և մուսկովիտ)։ Ոչ պլաստիկ է․ 650–870 °C-ում դեհիդրօքսիլացման ժամանակ ցուցաբերում է թեթև մշտական ընդարձակում և կոնուս 13-ից սառը՝ ցածր դարձելի ջերմային ընդարձակում, ինչը նվազեցնում է թրծման կծկումը, խոնավությունից ընդարձակումը և ջերմային հարվածը սալիկների, քարախեցու և հրակայուն զանգվածներում։`
- **[MINOR]** `i18n-json:records:high-iron-volcanic-basalt-quarry-powder-xtnndc#449` (`terminology`) — EN: "High-iron volcanic basalt quarry powder from Ababi, Karangasem Regency, Bali, Indonesia, used raw as the primary colorant, flux, and silica-alumina source in Indonesian Cone 8–10 basalt stoneware glazes. XRF oxide analysis and ignition loss are from Sundari et al. (2024), Table 3." — Back-translation: "...in Indonesian Cone 8–10 [untranslated English 'Cone'] basalt stoneware glazes..." — Note: Untranslated English 'Cone 8–10' instead of glossary 'կոնուս 8–10'. — Suggested fix: `Երկաթով հարուստ հրաբխային բազալտի քարհանքի փոշի Ինդոնեզիայի Բալի կղզու Կարանգասեմ շրջանի Աբաբիից, որն օգտագործվում է հում վիճակում՝ որպես հիմնական գունանյութ, հալանյութ և սիլիկահող-ալյումինի օքսիդի աղբյուր ինդոնեզական կոնուս 8–10 բազալտային քարախեցի ջնարակներում։ XRF օքսիդային վերլուծությունը և շիկացման կորուստը Sundari et al. (2024)-ի Աղյուսակ 3-ից են։`
- **[MINOR]** `guide:home-safety:handmade-ware#824` (`grammar`) — EN: "Regulators such as the US FDA and the EU limit how much lead and cadmium a finished piece releases in a standard acid test, not what the glaze contains." — Back-translation: "...not not what the glaze contains." — Note: Accidental duplicated word 'թե թե'. — Suggested fix: `Replace 'այլ ոչ թե թե ինչ է պարունակում ջնարակը։' with 'այլ ոչ թե ինչ է պարունակում ջնարակը։'.`
- **[MINOR]** `mail:mail:CONFIRM_LOOSENED.text#868` (`naturalness`) — EN: "Confirm before changes, on the Glazecalc account {account}, was just set to: {choice}. If this was you, there is nothing else to do. You can see and change it on Connected apps at {page} If not, set it back there, revoke any app or token you do not know, and reset your password right away at {forgot} -- Glazecalc, {app}" — Back-translation: "...was just set to: {choice}. ... If not, return it on the spot [idiom mismatch for 'set it back there'], revoke any app or token you do not know, and reset your password right away at {forgot}" — Note: 'վերադարձրեք այն տեղում' ('return it on the spot') is an unnatural calque for 'set it back there' (referring to {page}); also uses ASCII ':' instead of Armenian '՝' before '{choice}'. — Suggested fix: `Glazecalc հաշվում ({account}) «Հաստատել փոփոխություններից առաջ» կարգավորումը հենց նոր սահմանվեց՝ {choice}։ Եթե դա դուք էիք, այլևս ոչինչ անել պետք չէ։ Կարող եք տեսնել և փոխել այն «Միացված հավելվածներ» էջում՝ {page} Եթե ոչ, այնտեղ վերադարձրեք այն նախկին վիճակին, չեղարկեք ձեզ անծանոթ ցանկացած հավելված կամ թոքեն և անմիջապես վերականգնեք ձեր գաղտնաբառը այստեղ՝ {forgot} -- Glazecalc, {app}`
- **[MINOR]** `mail:mail:SECOND_STEP_UNFINISHED.text#909` (`naturalness`) — EN: "Someone entered the right password for the Glazecalc account {account}, but did not finish the second step of signing in. Your second step kept them out. If this was you, there is nothing else to do. If not, someone knows your password: change it right away. You can reset it at {forgot} After 10 wrong codes from an authenticator app, codes are refused for an hour; after 10 more, for a day; and then for a week each time. A passkey or a recovery code still works while codes are refused. Resetting your password by email shuts that person out: any sign-in they started ends, the password they know stops working, and codes work again. -- Glazecalc, {app}" — Back-translation: "...Resetting your password by email shuts that person out: any sign-in they started finishes/ends [ambiguous with 'finish signing in'], the password they know stops working, and codes work again." — Note: 'նրա սկսած ցանկացած մուտք ավարտվում է' reuses 'ավարտել' ('finish/complete', used earlier in the same email for 'finish the second step of signing in'); 'դադարեցվում է' ('is terminated') removes any ambiguity. — Suggested fix: `Ինչ-որ մեկը մուտքագրել է Glazecalc հաշվի ({account}) ճիշտ գաղտնաբառը, բայց չի ավարտել մուտքի երկրորդ փուլը։ Ձեր երկրորդ փուլը թույլ չի տվել նրան մուտք գործել։ Եթե դա դուք էիք, այլևս ոչինչ անել պետք չէ։ Եթե ոչ, ինչ-որ մեկը գիտի ձեր գաղտնաբառը․ անմիջապես փոխեք այն։ Կարող եք վերականգնել այն այստեղ՝ {forgot} Նույնականացման հավելվածից 10 սխալ կոդ մուտքագրելուց հետո կոդերը մերժվում են մեկ ժամով․ ևս 10 սխալից հետո՝ մեկ օրով․ իսկ հետո՝ ամեն անգամ մեկ շաբաթով։ Մուտքի բանալին (passkey) կամ վերականգնման կոդը շարունակում են գործել, մինչ կոդերը մերժվում են։ Էլփոստով գաղտնաբառը վերականգնելը փակում է այդ անձի մուտքը․ նրա սկսած ցանկացած մուտք դադարեցվում է, նրա իմացած գաղտնաբառը դադարում է գործել, և կոդերը կրկին գործում են։ -- Glazecalc, {app}`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L133** (`2.1 Glaze and its chemistry`): **silica to alumina ratio** → `սիլիցիումի երկօքսիդի և ալյումինի օքսիդի հարաբերակցություն` _(show English. No source. Native check.)_
- **L339** (`2.7 Health and safety`): **crystalline silica, amorphous silica, cristobalite** → `բյուրեղային սիլիկահող; ամորֆ սիլիկահող; կրիստոբալիտ` _(Standard mineralogy. Native check.)_
- **L341** (`2.7 Health and safety`): **exposure limit, action level** → `սահմանային թույլատրելի կոնցենտրացիա (ՍԹԿ); գործողության շեմ` _(Standard occupational health. Native check.)_
- **L344** (`2.7 Health and safety`): **half mask, powered respirator (PAPR)** → `կիսադիմակ; օդամղիչով շնչառական դիմակ (PAPR)` _(No source. Native check.)_
- **L345** (`2.7 Health and safety`): **fit test** → `դիմակի հարմարեցման (հերմետիկության) ստուգում` _(No source. Native check.)_
- **L348** (`2.7 Health and safety`): **local exhaust ventilation (LEV)** → `տեղային արտածծող օդափոխություն` _(show English. No source. Native check.)_
- **L350** (`2.7 Health and safety`): **spray booth (water-backed booth), overspray** → `փոշեցրման խցիկ (ջրային վարագույրով); ավելորդ փոշեցրում` _(No source. Native check.)_
- **L353** (`2.7 Health and safety`): **metal fume fever, manganism** → `մետաղական գոլորշիների տենդ; մանգանիզմ` _(Standard medical terms. Native check.)_
- **L354** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `անվտանգության տվյալների թերթիկ (անվտանգության անձնագիր, SDS)` _(Standard term. Native check.)_
- **L355** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; վտանգի նշան; ազդանշանային բառ; վտանգի հայտարարություն` _(No source. Native check.)_
- **L363** (`2.7 Health and safety`): **blood lead test, blood lead reference value** → `արյան մեջ կապարի ստուգում; արյան մեջ կապարի հղումային արժեք` _(No source. Native check.)_
- **L367** (`2.7 Health and safety`): **liner glaze** → `ներքին պաշտպանիչ ջնարակ` _(show English. No source. Native check.)_
- **L369** (`2.7 Health and safety`): **infrared (IR), IR-rated welding glasses, shade 3** → `ինֆրակարմիր ճառագայթում (IR); IR զտիչով եռակցման ակնոց, աստիճան 3` _(Standard safety terms. Native check.)_

### Ceramics, Kiln & UI Terms (111 rows; showing top 40)

- **L126** (`2.1 Glaze and its chemistry`): **stabilizer** → `կայունացուցիչ` _(show English. No source. Native check.)_
- **L130** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `Զեգերի բանաձև (UMF)` _(show English. No source. Native check.)_
- **L131** (`2.1 Glaze and its chemistry`): **unity** → `միավորային բանաձև (միավոր)` _(No source. Native check.)_
- **L132** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `սահմանային բանաձև (նպատակային բանաձև)` _(show English. No source; not a legal limit. Native check.)_
- **L134** (`2.1 Glaze and its chemistry`): **flux balance** → `հալանյութերի հավասարակշռություն` _(No source. Native check.)_
- **L135** (`2.1 Glaze and its chemistry`): **oxide analysis (analysis, chemical analysis)** → `օքսիդային վերլուծություն (քիմիական վերլուծություն)` _(No source. Native check.)_
- **L136** (`2.1 Glaze and its chemistry`): **formula (raw formula, fired)** → `բանաձև (հում բանաձև, թրծված բանաձև)` _(No source. Native check.)_
- **L137** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `կորուստ շիկացման ժամանակ (LOI)` _(show English. No source. Native check.)_
- **L140** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `համարժեք զանգված; զանգված թրծումից հետո` _(No source. Native check.)_
- **L141** (`2.1 Glaze and its chemistry`): **melt (noun)** → `հալույթ` _(No source. Native check.)_
- **L143** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `թանձր; հոսուն; ջրիկ (մածուցիկություն)` _(No source. Native check.)_
- **L145** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `փայլուն; սատինային; անփայլ (մատ)` _(No source. Native check.)_
- **L149** (`2.1 Glaze and its chemistry`): **boron blue** → `«բորային երկնագույն»` _(Keep quotes. No source. Native check.)_
- **L150** (`2.1 Glaze and its chemistry`): **celadon** → `սելադոն` _(Established pottery term. Native check.)_
- **L151** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `տենմոկու` _(Japanese loanword. Native check.)_
- **L158** (`2.2 Materials and oxides`): **alumina (Al₂O₃)** → `ալյումինի օքսիդ (կավահող, Al₂O₃)` _(No source. Native check.)_
- **L160** (`2.2 Materials and oxides`): **potash (K₂O)** → `կալիումի օքսիդ (պոտաշ, K₂O)` _(show English. Distinguish K₂O from K₂CO₃. Native check.)_
- **L161** (`2.2 Materials and oxides`): **soda (Na₂O)** → `նատրիումի օքսիդ (սոդա, Na₂O)` _(show English. Distinguish Na₂O from Na₂CO₃. Native check.)_
- **L173** (`2.2 Materials and oxides`): **potash feldspar, soda feldspar** → `կալիումական դաշտային սպաթ; նատրիումական դաշտային սպաթ` _(No source. Native check.)_
- **L174** (`2.2 Materials and oxides`): **nepheline syenite** → `նեֆելինային սիենիտ` _(show English. No source. Native check.)_
- **L175** (`2.2 Materials and oxides`): **Cornish stone (Cornwall stone, china stone)** → `կոռնուոլյան քար` _(No source. Native check.)_
- **L177** (`2.2 Materials and oxides`): **calcined** → `կալցինացված (շիկացված)` _(No source. Native check.)_
- **L178** (`2.2 Materials and oxides`): **ball clay** → `գնդակավոր կավ (ball clay)` _(show English. No source. Native check.)_
- **L180** (`2.2 Materials and oxides`): **slip clay** → `ինքնահալվող կավ (շլիքերային կավ)` _(No source. Native check.)_
- **L184** (`2.2 Materials and oxides`): **flint** → `կայծքար (flint)` _(show English. No source. Native check.)_
- **L186** (`2.2 Materials and oxides`): **frit** → `ֆրիտա` _(show English. No source. Native check.)_
- **L187** (`2.2 Materials and oxides`): **raw borates (borax, colemanite, ulexite)** → `հում բորատներ (բորաքս, կոլեմանիտ, ուլեքսիտ)` _(No source. Native check.)_
- **L188** (`2.2 Materials and oxides`): **soda ash, bone ash, wood ash** → `կալցինացված սոդա; ոսկրամոխիր; փայտամոխիր` _(No source. Native check.)_
- **L190** (`2.2 Materials and oxides`): **stain** → `կերամիկական պիգմենտ (stain)` _(show English. No source. Native check.)_
- **L193** (`2.2 Materials and oxides`): **opacifier** → `պղտորիչ (անթափանցեցնող հավելանյութ)` _(No source. Native check.)_
- **L195** (`2.2 Materials and oxides`): **suspender** → `կախույթ պահող հավելանյութ` _(No source. Native check.)_
- **L197** (`2.2 Materials and oxides`): **softening point, half-sphere point (fusion, flow)** → `փափկեցման կետ; կիսագնդի կետ (հալում, հոսում)` _(No source. Native check.)_
- **L207** (`2.3 Clay, ware and firing stages`): **hollowware, flatware** → `խոր սպասք; հարթ սպասք` _(No source. Native check.)_
- **L209** (`2.3 Clay, ware and firing stages`): **stoneware** → `քարախեցի (stoneware)` _(show English. No source. Native check.)_
- **L213** (`2.3 Clay, ware and firing stages`): **mature, maturity** → `հասունացում (թրծման պատրաստի վիճակ)` _(No source. Native check.)_
- **L215** (`2.3 Clay, ware and firing stages`): **greenware** → `չթրծված իր (հում իր)` _(show English. No source. Native check.)_
- **L216** (`2.3 Clay, ware and firing stages`): **leather-hard** → `կաշվեպինդ (կիսաչոր)` _(No source. Native check.)_
- **L217** (`2.3 Clay, ware and firing stages`): **bone dry** → `լիովին չոր` _(No source. Native check.)_
- **L220** (`2.3 Clay, ware and firing stages`): **once-firing (single firing)** → `միանվագ թրծում` _(show English. No source. Native check.)_
- **L221** (`2.3 Clay, ware and firing stages`): **slip** → `շլիքեր (կավաջուր)` _(No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** missing-cache (run `npm run proof:dicts -- --language hy` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (4):**
  - famous-glazes/bat-trang-men-ran hy firing.note: figures differ (0.2, 0.4 mm, 1200, 1300 °C vs 0.2, 0.4, 1200, 1300 °C)
  - famous-glazes/jaipur-blue-pottery hy recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
  - famous-glazes/longquan-celadon hy recipe.note: figures differ (1511.07825, 20, 5, 80 vs 07825, 1511, 20, 5, 80)
  - famous-glazes/sawankhalok-celadon hy recipe.note: figures differ (1, 1250 °C, 20, 20, 2025, 25, 30, 50 vs 1, 1, 1250 °C, 20, 2025, 25, 30, 50)
