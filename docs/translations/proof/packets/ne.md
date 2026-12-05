# Native-Reading Review Packet: Nepali (`ne`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/ne.md`](../ne.md) (`67` `Native check` hits, `170` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `2` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ne-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 2 minor (2 total open)
- **[MINOR]** `famous-glaze:longquan-celadon:safety#849` (`terminology`) — EN: "Traditional Longquan celadon is a lead-free, high-fired lime-alkali silicate glaze. Dry porcelain stone, zijin clay, and whiting contain crystalline silica or fine alkaline dust; mix wet and wear an appropriate dust mask or respirator when handling dry powders." — Back-translation: "Traditional Longquan celadon is a lead-free, high-temperature lime-alkali silicate glaze. Dry porcelain stone, Zijin clay, and whiting contain crystalline silica or fine alkaline dust; mix wet and wear an appropriate dust mask or respirator when handling dry dust." — Note: Uses transliterated डस्ट मास्क alongside रेस्पिरेटर matching English "dust mask or respirator"; safety meaning is preserved, optional alignment to धुलोको मास्क in a future polish pass.
- **[MINOR]** `i18n-json:regions:this-limit-is-for-the-free-9amjv4#515` (`terminology`) — EN: "This limit is for the free silica in the respirable dust: to compare a measurement with it, multiply the dust''s concentration by the share of free silica in the dust. The free silica in all the dust breathed in is limited to 0.3 mg/m³. Read in a legal database''s copy of the regulation, as the government''s own page could not be read." — Back-translation: "This limit is for the free silica in respirable dust: to compare a measurement to it, multiply the dust concentration by the fraction of free silica in the dust. The limit for free silica in all inhalable dust is 0.3 mg/m³. Read in a copy of the regulation on a legal database, because the government's own page could not be read." — Note: Accurately distinguishes respirable dust (श्वासमार्फत फोक्सोसम्म पुग्ने धुलो) from total dust breathed in (सासमार्फत भित्र लिइने सबै धुलो), which back-translated concisely as "inhalable dust". Meaning matches the regulation.

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L619** (`2.2 Materials and oxides`): **lead (PbO)** → `सिसा (लेड) (PbO); its compounds लेड अक्साइड, सिसायुक्त फ्रिट` _(Tier 3 and 4. newiki ("टिन र सिसा बाट फ्युज"; title सीसा); Bhoomi "Frit 1009 Lead Based". Setting "सिसा". Glass is never सिसा: always काँच (Choices). Native check, first of all.)_
- **L799** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `श्वासमार्फत फोक्सोसम्म पुग्ने क्रिस्टलीय सिलिका (RCS)` _(show English. Tier 4. No Nepali legal text found (Nepal has no silica limit: Regions). Native check.)_
- **L800** (`2.7 Health and safety`): **crystalline silica, amorphous silica, cristobalite** → `क्रिस्टलीय सिलिका, अक्रिस्टलीय (एमर्फस) सिलिका, क्रिस्टोबलाइट` _(Tier 3. newiki काँच ("मणिभ नबनी एमर्फस ठोस"). No source for अक्रिस्टलीय; Native check.)_
- **L801** (`2.7 Health and safety`): **silicosis, COPD** → `सिलिकोसिस; COPD (फोक्सोको दीर्घकालीन अवरोधक रोग)` _(Tier 4. Google suggest ("सिलिकोसिस", Hindi pages). "फोक्सोको गम्भीर, कहिल्यै निको नहुने रोग". COPD kept with a Nepali gloss once; Native check on the gloss.)_
- **L802** (`2.7 Health and safety`): **exposure limit, action level** → `सम्पर्क सीमा; एक्सन लेभल (कदम चाल्नुपर्ने तह)` _(Tier 4. No source (Law in Nepal). Native check.)_
- **L815** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `सुरक्षा डाटा सिट (SDS; पुरानो नाम MSDS)` _(Tier 4. No source. Native check.)_
- **L816** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; चित्रसङ्केत; सङ्केत शब्द; खतरा कथन` _(Tier 4. No Nepali GHS text read; Native check. Signal words "खतरा" (Danger) and "चेतावनी" (Warning); H-codes kept. H302 निलेमा हानिकारक; H301 निलेमा विषालु; H360 प्रजनन क्षमता वा गर्भको बच्चालाई हानि गर्न सक्छ; H361 "suspected of damaging" → "…हानि गर्ने शङ्का छ" (शङ्का, never सक्छ); H350 क्यान्सर गराउन सक्छ; H351 क्यान्सर गराउने शङ्का छ; H372 लामो सम्पर्कले अङ्गहरूलाई हानि गर्छ.)_
- **L823** (`2.7 Health and safety`): **poison centre (poison line, poison control)** → `विष सूचना केन्द्र` _(Tier 4. Nepal shows none (Regions); India's: National Poisons Information Centre (NPIC), AIIMS New Delhi, 1800 116 117. A poison line is विष हेल्पलाइन (see "poison line" below). Native check on the description.)_
- **L825** (`2.7 Health and safety`): **lead-free (leadless)** → `सिसारहित` _(Tier 4. No source (Native check with सिसा). Not the same as खानाका लागि सुरक्षित. Both English words → सिसारहित.)_
- **L838** (`2.7 Health and safety`): **caustic** → `दाहक (कस्टिक)` _(Tier 4. No source. The bracket at first use. Never कोतर्ने (scratching), which the round 9 review removed; दाहक burns the skin. Native check.)_

### Ceramics, Kiln & UI Terms (44 rows; showing top 40)

- **L574** (`2.1 Glaze and its chemistry`): **glaze** → `ग्लेज; to glaze ग्लेज लगाउनु; glazed ग्लेज लगाइएको (काँचको पातलो लेप)` _(show English. Tier 1. ekantipur ("ग्लेज(कलर)"); Thimi Ceramics' "सेरामिक ग्लेजिङ". The bracket is No source. Unglazed: ग्लेज नलगाइएको. Not इनामेल, वार्निस or रङ (Pitfalls). Native check on the bracket.)_
- **L576** (`2.1 Glaze and its chemistry`): **flux** → `फ्लक्स (पग्लने बिन्दु घटाउने अक्साइड)` _(show English. Tier 1. No source; Native check. Also a category ("फ्लक्स") and "फ्लक्स गर्ने क्षमता" (fluxing power). Not soldering or magnetic flux.)_
- **L577** (`2.1 Glaze and its chemistry`): **stabilizer** → `स्टेबिलाइजर (ग्लेजलाई बग्न नदिने अक्साइड)` _(show English. Tier 1. No source; Native check. A स्टेबिलाइजर at home is a voltage stabiliser: say "स्टेबिलाइजर अक्साइड" at first use. UI "स्टेबिलाइजर - R₂O₃".)_
- **L580** (`2.1 Glaze and its chemistry`): **alkali, alkaline** → `क्षार; alkaline क्षारीय` _(Tier 3. newiki (अमोनिया: "क्षारीय प्रकृतिको"). "क्षारीय फ्रिट", "क्षारीय कपर ब्लु". The R₂O oxides, not the pH sense; Native check.)_
- **L581** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `सेगर सूत्र (UMF)` _(show English. Tier 3. No Nepali name found; Native check. "सेगर सूत्र (UMF)" at first use, then "सेगर सूत्र". "Unity formula" → "सेगर सूत्र", "Unity:" → "सेगर:".)_
- **L582** (`2.1 Glaze and its chemistry`): **unity** → `युनिटी (फ्लक्सहरूको जम्मा एक मानेर)` _(Tier 1. No source; Native check. "in unity" → "युनिटीमा"; एक as a word. Not एकता.)_
- **L588** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `तताउँदा हुने तौल घटी (LOI)` _(show English. Tier 3. No source; Native check. "तताउँदा हुने तौल घटी (LOI)" at first use; the UI's bare "LOI" stays LOI. Not पोल्दा (Choices: पोल्नु is kept for burns).)_
- **L590** (`2.1 Glaze and its chemistry`): **molecular weight** → `अणुभार` _(Tier 3. newiki's अणु (molecule); never परमाणु भार (atomic weight). UI "सूत्रको काँचो अणुभार". Native check.)_
- **L591** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `समतुल्य भार; पकाएपछिको तौल` _(Tier 3. No source; Native check. UI columns "समतुल्य भार", "पकाएपछिको तौल".)_
- **L593** (`2.1 Glaze and its chemistry`): **thermal expansion (expansion)** → `तापीय प्रसार (प्रसार)` _(show English. Tier 3. No source; Native check. Never प्रसारण (a broadcast). UI "प्रसार, ×10⁻⁶/°C"; "CTE" and "x 10^-7/K" kept.)_
- **L594** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `कडा, तरल, बग्ने (श्यानता)` _(Tier 3 and 4. No source for श्यानता (Native check). "बग्ने" also describes a thin slurry: context decides.)_
- **L602** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `टेन्मोकु` _(Tier 1. No source; Native check on the spelling. Palette "टेन्मोकु खिया" (खिया, rust).)_
- **L622** (`2.2 Materials and oxides`): **raw materials (materials)** → `सामग्री; a shop's raw materials कच्चा पदार्थ` _(Tier 4. Usage (Nepali cooking recipes head their ingredients "सामग्री"); newiki काँच ("कच्चा पदार्थ"); Indian shops' menu "Raw Materials". UI page "सामग्री". Native check (Choices).)_
- **L627** (`2.2 Materials and oxides`): **kaolin (UK: china clay)** → `काओलिन (चाइना क्ले)` _(show English. Tier 2. Bhoomi ("China Clay Kaolin Calcined"); Google suggest ("काओलिन क्ले"). चाइना क्ले at first use per section. Never चिनियाँ माटो (Pitfalls). Native check.)_
- **L646** (`2.2 Materials and oxides`): **suspender** → `सस्पेन्डर (ग्लेजलाई पानीमा तैरिरहन दिने सामग्री)` _(Tier 1. No source; Native check. सस्पेन्डर alone is braces: the bracket at first use. Category "सस्पेन्डर".)_
- **L655** (`2.2 Materials and oxides`): **synthetic stand-in (synthetic ash 合成土灰, 合成藁灰)** → `कृत्रिम विकल्प; synthetic ash कृत्रिम खरानी` _(Tier 4. No source (round 14 records). "土灰 को कृत्रिम विकल्प": the CJK name kept as the English gives it, the Nepali described after it. Not नक्कली (fake). Native check.)_
- **L668** (`2.3 Clay, ware and firing stages`): **earthenware** → `अर्थनवेयर` _(show English. Tier 1. No source (-वेयर as ekantipur writes "स्टोनवेयर"). Described once as "कम तापक्रममा पकाइएका छिद्रयुक्त भाँडा". Not टेराकोटा or माटाका भाँडा (Pitfalls). Native check.)_
- **L671** (`2.3 Clay, ware and firing stages`): **vitreous, vitrification** → `काँचजस्तो (भिट्रियस); भिट्रिफिकेसन` _(Tier 1 and 3. No source; Native check.)_
- **L673** (`2.3 Clay, ware and firing stages`): **mature, maturity** → `पूर्ण रूपमा पाक्नु (म्याच्योर हुनु); पूर्ण पाकाइ` _(Tier 1 and 4. No source; Native check. Not age.)_
- **L674** (`2.3 Clay, ware and firing stages`): **plastic, plasticity** → `लचिलो (आकार धरिराख्ने); लचिलोपन` _(Tier 4, an exception to tier 1: प्लास्टिक is the polymer. No source; Native check.)_
- **L676** (`2.3 Clay, ware and firing stages`): **leather-hard** → `लेदर-हार्ड (आधा सुकेको)` _(Tier 1. No source; Native check.)_
- **L678** (`2.3 Clay, ware and firing stages`): **bisque (UK: biscuit)** → `बिस्की (पहिलो पकाइ)` _(show English. Tier 1. ekantipur ("बिस्की फायरिङ"). "बिस्की फायरिङ", "बिस्की गरिएको", "सफ्ट/हार्ड बिस्की". Not बिस्कुट; not काँचो. Native check (Choices).)_
- **L684** (`2.3 Clay, ware and firing stages`): **foot** → `पिँध` _(Tier 4. No source; Nepali पिँध is the bottom of a pot. "पिँधमा ग्लेज नलगाउनुहोस्" (dry-footing); "पिँध अझ फराकिलो छोड्नुहोस्" = a wider unglazed band. Not खुट्टा. Native check.)_
- **L692** (`2.4 Kilns, cones and firing`): **electric kiln, gas kiln, manual kiln** → `इलेक्ट्रिक किल्न, ग्यास किल्न, हातले चलाउने किल्न` _(Tier 1. Indian shops' menu "Kilns"; भट्टी (Bizmandu) at first use per section (Choices). Never म्यानुअल किल्न. Native check.)_
- **L693** (`2.4 Kilns, cones and firing`): **firing, fire (verb), load** → `फायरिङ; पकाउनु; लोड` _(Tier 1 and 4. ekantipur ("फायरिङ"), Bizmandu ("भट्टीमा पकाउने"): "कोन 6 सम्म पकाउनुहोस्". "एक फायरिङ" = one load fired; loading, unloading → किल्न भर्नु, किल्न खाली गर्नु. Native check.)_
- **L712** (`2.4 Kilns, cones and firing`): **infinite switch (Off, Low, Medium, High)** → `इन्फिनिट स्विच (Off, Low, Medium, High)` _(Tier 1. No source. The positions are the labels printed on the switch, kept in Latin; Native check.)_
- **L721** (`2.4 Kilns, cones and firing`): **reduction** → `रिडक्सन (अपचयन)` _(show English. Tier 1. No Nepali source for अपचयन (Google suggest shows only Hindi pages); Native check. Never घटाउ or छुट (Pitfalls).)_
- **L744** (`2.5 Defects and glaze fit`): **crazing (craze)** → `क्रेजिङ (मसिना चिराहरूको जाल)` _(show English. Tier 1. No source; Native check. Not "crazy".)_
- **L746** (`2.5 Defects and glaze fit`): **shivering** → `शिभरिङ (किनाराबाट ग्लेजका पत्र उप्किनु)` _(show English. Tier 1. No source; Native check. Not shivering with cold (काम्नु). The flakes are sharp.)_
- **L747** (`2.5 Defects and glaze fit`): **crawling (crawl)** → `क्रलिङ (ग्लेज खुम्चिनु)` _(show English. Tier 1. No source; Native check. The home-safety guide's crawling babies → "बामे सर्ने बच्चा".)_
- **L748** (`2.5 Defects and glaze fit`): **pinholing (pinholes)** → `पिनहोल (सियोजत्रा प्वाल)` _(show English. Tier 1. No source; Native check.)_
- **L752** (`2.5 Defects and glaze fit`): **dunting** → `डन्टिङ (चिरा)` _(show English. Tier 1. No source; Native check. A crack through the pot from heating or cooling.)_
- **L753** (`2.5 Defects and glaze fit`): **leaching (leach, leachable)** → `लिचिङ (धातु निस्कनु)` _(show English. Tier 1. No source; Native check. Metals dissolving out of a fired glaze into food or drink.)_
- **L775** (`2.6 Making and applying glaze`): **specific gravity (SG)** → `विशिष्ट गुरुत्व` _(show English. Tier 3. newiki ("विशिष्ट गुरुत्व ०.८३५"; हाइड्रोमिटर: "सापेक्षिक घनत्व"). Relative density, a ratio with no unit (1.45), never घनत्व (g/cm³) or a litre weight. guides.density.sg: "विशिष्ट गुरुत्व {value}". Native check.)_
- **L778** (`2.6 Making and applying glaze`): **density (glaze density)** → `गाढापन (ग्लेजको गाढापन)` _(Tier 4. No source; Native check. Never घनत्व for a glaze. Setting "ग्लेजको गाढापन".)_
- **L851** (`2.8 The app's own words`): **material (Materials)** → `सामग्री (सामग्री)` _("सामग्रीको नाम:", "सामग्री थप्नुहोस्", "सामग्री पेज". Native check (Choices, Plural forms).)_
- **L863** (`2.8 The app's own words`): **Save, Save and add next recipe, Save as a copy, Print** → `सेभ गर्नुहोस्; सेभ गरेर अर्को रेसिपी थप्नुहोस्; प्रतिलिपिका रूपमा सेभ गर्नुहोस्; प्रिन्ट गर्नुहोस्` _(Never बचत गर्नुहोस् (Choices). Native check.)_
- **L889** (`2.8 The app's own words`): **guide (Guides)** → `मार्गदर्शिका (मार्गदर्शिकाहरू)` _(Native check. Every link, page title and list. A kiln's manual is "म्यानुअल"; a maker's or school's guide पुस्तिका, लेख or कागजात (Pitfalls).)_
- **L890** (`2.8 The app's own words`): **the five guides' titles** → `साधारण किल्नमा फायरिङ; आधारभूत सिद्धान्तदेखि ग्लेज; सुरक्षित मिसाइ र हावाको आवतजावत; आफ्नो परिवारलाई विष नखुवाउनुहोस्; ग्लेज कसरी बनाउने` _(Firing a basic kiln; Glazing from first principles; Safe mixing and ventilation; Don't poison your family; How to make a glaze. No source; Native check. The same in the front matter, titles, list and every link text.)_
- **L891** (`2.8 The app's own words`): **revoke (Revoke, revoked)** → `रद्द गर्नुहोस् (रद्द गरियो) for a token` _(Never मेटाउनुहोस् for a revoke. Cancel is also रद्द गर्नुहोस्; where both appear on one screen, revoke is "पहुँच रद्द गर्नुहोस्". Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 0 probable typos, 2452 frequent unknown tokens.
