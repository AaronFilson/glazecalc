# Native-Reading Review Packet: Marathi (`mr`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/mr.md`](../mr.md) (`63` `Native check` hits, `177` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `5` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/mr-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 5 minor (5 total open)
- **[MINOR]** `i18n-json:account:settings.lead.warning#9` (`naturalness`) — EN: "Use lead only as a frit, never as raw red, white or yellow lead or litharge. Mix it wet, never spray it, wear a respirator and clean up wet. Keep lead-glazed ware away from food and drink unless a laboratory leach test of the fired piece has passed." — Back-translation: "Use lead only as a frit, never as raw red, white, or yellow lead or litharge. Mix it wet, never spray, wear a respirator mask, and clean wet. Keep vessels coated with a glaze containing lead away from food and drinks, unless the fired vessel has passed a laboratory leaching test." — Note: Trailing "उत्तीर्ण झाल्याशिवाय" follows English end-placed "unless..."; fronting the condition reads more naturally in Marathi while keeping identical safety meaning. — Suggested fix: `फक्त फ्रिट म्हणून शिसे वापरा, कच्चे लाल, पांढरे किंवा पिवळे शिसे किंवा लिथार्ज म्हणून कधीही नाही. ते ओले मिसळा, कधीही स्प्रे करू नका, रेस्पिरेटर मास्क घाला आणि ओल्या पद्धतीने साफ करा. भाजलेल्या भांड्याची प्रयोगशाळेतील लीचिंग चाचणी उत्तीर्ण झाल्याशिवाय शिसे असलेला ग्लेझ लावलेली भांडी अन्न आणि पेयांपासून दूर ठेवा.`
- **[MINOR]** `i18n-json:records:thai-kaolin-from-lampang-province-used-ed6bx5#445` (`terminology`) — EN: "Thai kaolin from Lampang Province used in northern Thai stoneware bodies and wood-ash celadon glazes. Higher in free quartz and potash than washed European china clay." — Back-translation: "Thai kaolin from Lampang province used in stoneware bodies and wood-ash celadon glazes in northern Thailand. Compared to washed European china clay, it contains more free quartz and potash." — Note: Uses "केओलिन" whereas nearby Marathi records spell kaolin as "काओलिन"; minor orthographic inconsistency. — Suggested fix: `उत्तर थायलंडमधील स्टोनवेअर बॉडी आणि लाकडाच्या राखेच्या सेलाडॉन ग्लेझमध्ये वापरले जाणारे लांपांग प्रांतातील थाई काओलिन. धुतलेल्या युरोपियन चायना क्लेपेक्षा यात मुक्त क्वार्ट्झ आणि पोटॅश अधिक असते.`
- **[MINOR]** `i18n-json:regions:eurasian-economic-union-eaeu-migration-limits-1hf95zd#541` (`terminology`) — EN: "Eurasian Economic Union (EAEU) migration limits for ceramic ware tested in 4% acetic acid (GOST 25185-93)." — Back-translation: "Eurasian Economic Union (EAEU) migration limits for ceramic vessels tested in 4% acetic acid (GOST 25185-93)." — Note: Transliterates "migration limits" as "मायग्रेशन मर्यादा" without a Marathi gloss; clear in regulatory context. — Suggested fix: `4% ॲसेटिक आम्लात (GOST 25185-93) चाचणी केलेल्या सिरॅमिक भांड्यांसाठी युरेशियन इकॉनॉमिक युनियनच्या (EAEU) धातू-झिरप (मायग्रेशन) मर्यादा.`
- **[MINOR]** `famous-glaze:longquan-celadon:safety#849` (`terminology`) — EN: "Traditional Longquan celadon is a lead-free, high-fired lime-alkali silicate glaze. Dry porcelain stone, zijin clay, and whiting contain crystalline silica or fine alkaline dust; mix wet and wear an appropriate dust mask or respirator when handling dry powders." — Back-translation: "Traditional Longquan celadon is a lead-free, high-temperature lime-alkali silicate glaze. Dry porcelain stone, zijin clay, and whiting contain crystalline silica or fine alkaline dust; mix wet and use an appropriate dust mask or respirator when handling dry powders." — Note: Uses feminine agreement ("ही ... ग्लेझ") and loanword "डस्ट मास्क" where most Marathi entries use masculine "हा ग्लेझ" and "धुळीचा मास्क". — Suggested fix: `पारंपरिक लाँगक्वान सेलाडॉन हा शिसे-मुक्त, उच्च-तापमान चुना-अल्कली सिलिकेट ग्लेझ आहे. कोरड्या पोर्सिलेन दगडात, झिजिन मातीत आणि व्हाइटिंगमध्ये स्फटिकी सिलिका किंवा सूक्ष्म अल्कलीयुक्त धूळ असते; ओलसर मिसळा आणि कोरड्या पावडर हाताळताना योग्य धुळीचा मास्क किंवा रेस्पिरेटर वापरा.`
- **[MINOR]** `famous-glaze:gzhel-porcelain:firing.note` (`terminology`) — EN: "High-temperature porcelain glost firing in reduction (about 1250–1380 °C); Neklyudova (2017) notes that reducing kiln conditions and trace Fe2O3 shift glaze tint toward greenish (-a*)." — Back-translation: "High-temperature porcelain glaze firing in a reduction atmosphere (about 1250–1380 °C); Neklyudova (2017) notes that kiln reduction conditions and trace Fe2O3 tilt the glaze hue slightly toward green (-a*)." — Note: Uses textbook Sanskritic "क्षपण" for "reduction" instead of studio loanword "रिडक्शन" favored elsewhere; chemically accurate. — Suggested fix: `रिडक्शन वातावरणात उच्च तापमानावर पोर्सिलीन ग्लेझ भाजणी (सुमारे 1250–1380 °C); नेकल्युडोवा (2017) नमूद करतात की भट्टीतील रिडक्शन परिस्थिती आणि सूक्ष्म Fe2O3 मुळे ग्लेझची छटा हिरवट (-a*) दिशेने झुकते.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L579** (`2.2 Materials and oxides`): **silica (SiO₂)** → `सिलिका (SiO₂)` _(show English. Tier 2. f. mrwiki ("सिलिका तथा सिलिकॉन डायऑक्साइड (SiO2)"), Google suggest ("सिलिका वाळू"). Not सिलिकॉन (the element), सिलिकॉन रबर or सिलिका जेल. Category "सिलिका". Native check on the gender.)_
- **L769** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `श्वसनयोग्य स्फटिकी सिलिका (RCS)` _(show English. Tier 4. f. No Marathi legal text read; explained once as "फुप्फुसांच्या आतपर्यंत पोहोचणारी बारीक स्फटिकी सिलिका". Native check.)_
- **L770** (`2.7 Health and safety`): **crystalline silica, amorphous silica, cristobalite** → `स्फटिकी सिलिका, अस्फटिकी सिलिका, क्रिस्टोबलाइट` _(Tier 3. mrwiki ("स्फटिक नसलेले घनरूप" for glass). No source for अस्फटिकी; Native check.)_
- **L771** (`2.7 Health and safety`): **silicosis, COPD** → `सिलिकोसिस; COPD (फुप्फुसांचा दीर्घकालीन अडथळ्याचा आजार)` _(Tier 4. m. Google suggest ("सिलिकोसिस रोग"). "फुप्फुसांचा गंभीर, कधीही बरा न होणारा आजार". COPD kept with a Marathi gloss once; Native check on the gloss.)_
- **L772** (`2.7 Health and safety`): **exposure limit, action level** → `संपर्क मर्यादा; ॲक्शन लेव्हल (कारवाईची पातळी)` _(Tier 4. f.; f. No source (Law in India). Native check.)_
- **L785** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `सेफ्टी डेटा शीट (SDS; जुने नाव MSDS)` _(Tier 4. f. No source; India's chemical rules say "Material Safety Data Sheet" in English. Native check.)_
- **L786** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; चित्रचिन्ह; संकेत शब्द; धोका विधान` _(Tier 4. No Marathi GHS text read; Native check. Signal words "धोका" (Danger) and "इशारा" (Warning); H-codes kept. H302 गिळल्यास हानिकारक; H301 गिळल्यास विषारी; H360 प्रजननक्षमतेला किंवा गर्भातील बाळाला हानी पोहोचवू शकते; H361 "suspected of damaging" → "…हानी पोहोचवत असल्याचा संशय" (संशय, never शकते); H350 कर्करोग होऊ शकतो; H351 कर्करोग होत असल्याचा संशय; H372 दीर्घ संपर्काने अवयवांना हानी पोहोचवते.)_
- **L793** (`2.7 Health and safety`): **poison centre (poison control)** → `विष माहिती केंद्र` _(Tier 4. n. India's: National Poisons Information Centre (NPIC), AIIMS New Delhi, 1800 116 117 (Regions; no Marathi name found). A poison line is विष हेल्पलाइन, glossed once as "(विषबाधेबद्दल सल्ला देणारी हेल्पलाइन)" (see "poison line" below). Native check on the description.)_

### Ceramics, Kiln & UI Terms (44 rows; showing top 40)

- **L545** (`2.1 Glaze and its chemistry`): **glaze** → `ग्लेझ; to glaze ग्लेझ लावणे; glazed ग्लेझ लावलेले (काचेसारखा लेप)` _(show English. Tier 1. m. ("ग्लेझ वितळतो"). Usage: mrwiki ("ओवरग्लेझ", "अंडरग्लेज"), Google suggest ("ग्लेझिंग चा अर्थ मराठीत"). The bracket is No source: mrwiki's चकाकी is shine (Pitfalls). Unglazed: ग्लेझ न लावलेले. Native check on the gender and the bracket. Hindi ग्लेज़ is not Marathi.)_
- **L547** (`2.1 Glaze and its chemistry`): **flux** → `फ्लक्स (द्रावक)` _(show English. Tier 1. m. No source for द्रावक in pottery (Marathi chemistry's word for a solvent-like agent); Native check. Also a category ("फ्लक्स") and "फ्लक्स करण्याची क्षमता" (fluxing power). Not soldering or magnetic flux.)_
- **L548** (`2.1 Glaze and its chemistry`): **stabilizer** → `स्टॅबिलायझर (स्थिरक)` _(show English. Tier 1. m. No source; Native check. A स्टॅबिलायझर at home is a voltage stabiliser: say "ग्लेझचा स्टॅबिलायझर" or "स्टॅबिलायझर ऑक्साइड" at first use. UI "स्टॅबिलायझर - R₂O₃".)_
- **L551** (`2.1 Glaze and its chemistry`): **alkali, alkaline** → `अल्कली; alkaline अल्कलीयुक्त` _(Tier 3. f. No source read (school science writes आम्लारी for a base and अल्कली for the alkalis; not checked). "अल्कलीयुक्त फ्रिट", "अल्कलीयुक्त कॉपर ब्लू". The R₂O oxides, not the pH sense. Native check.)_
- **L552** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `सेगर सूत्र (UMF)` _(show English. Tier 3. n. No Marathi name found; Native check. सूत्र as Marathi chemistry. "सेगर सूत्र (UMF)" at first use, then "सेगर सूत्र". "Unity formula" → "सेगर सूत्र", "Unity:" → "सेगर:".)_
- **L553** (`2.1 Glaze and its chemistry`): **unity** → `युनिटी (फ्लक्सची एकूण बेरीज एक धरून)` _(Tier 1. f. No source; Native check. "in unity" → "युनिटीमध्ये"; एक as a word. Not एकता.)_
- **L559** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `ज्वलन-घट (LOI)` _(show English. Tier 3. f. No source; Native check. Indian shops and labs write "LOI". "ज्वलन-घट (LOI)" at first use; the UI's bare "LOI" stays LOI.)_
- **L561** (`2.1 Glaze and its chemistry`): **molecular weight** → `रेणुभार (रेणुवस्तुमान)` _(Tier 3. m. mrwiki's रेणू (molecule); never अणुभार (अणु is an atom in Marathi). UI "सूत्राचा कच्चा रेणुभार". Native check.)_
- **L562** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `समतुल्य भार; भाजल्यानंतरचे वजन` _(Tier 3. m.; n. No source; Native check. UI columns "समतुल्य भार", "भाजल्यानंतरचे वजन".)_
- **L565** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `घट्ट, प्रवाही, वाहणारा (श्यानता)` _(Tier 3 and 4. No source for श्यानता (Native check). "वाहणारा" also describes a thin slurry: context decides.)_
- **L573** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `टेनमोकू` _(Tier 1. m. No source; Native check on the spelling. Palette "टेनमोकू गंज".)_
- **L593** (`2.2 Materials and oxides`): **raw materials (materials)** → `साहित्य; a shop's raw materials कच्चा माल` _(Tier 4. n. Usage (Marathi cooking recipes head their ingredients "साहित्य"); Bhoomi's and Clay Station's menu "Raw Materials" → कच्चा माल. UI page "साहित्य". Native check (Choices).)_
- **L598** (`2.2 Materials and oxides`): **kaolin (UK: china clay)** → `काओलिन (चायना क्ले)` _(show English. Tier 2. f. Bhoomi ("China Clay Kaolin Calcined"); mrwiki ("काओलिनाइट"). चायना क्ले at first use per section. Never चिनी माती (Pitfalls). Native check.)_
- **L603** (`2.2 Materials and oxides`): **whiting** → `व्हायटिंग (कॅल्शियम कार्बोनेट)` _(show English. Tier 2. n. Clay Station ("CS Whiting (G-200)"). Not चुना (lime), खडू (chalk) or चुनखडी (limestone). Native check on the gender.)_
- **L608** (`2.2 Materials and oxides`): **frit** → `फ्रिट` _(show English. Tier 1. m. Bhoomi ("Frit 1003", "Frit 1005 Alkaline"), Clay Station ("Ferro Frit 3134"). Native check on the gender. "फ्रिट केलेले" (fritted); "बेस फ्रिट", "बोरॉन फ्रिट", "कॅल्शियम बोरेट फ्रिट" (calcium and boron, not a borosilicate; Bhoomi "Calcium Borate"), "हाय-अल्कलाइन फ्रिट" (Bhoomi "High Alkaline"), "शिसे-मुक्त फ्रिट", "लेड बायसिलिकेट".)_
- **L611** (`2.2 Materials and oxides`): **synthetic ash; 土灰, 合成土灰; 藁灰, 合成藁灰; 柞灰 (isu ash)** → `कृत्रिम पर्याय (कृत्रिम राख); tsuchibai (土灰, मिश्र लाकडाची राख), gōsei tsuchibai (合成土灰); warabai (藁灰, भाताच्या पेंढ्याची राख), gōsei warabai (合成藁灰); isubai (柞灰, isu राख)` _(Round 14 records. f. (राख). No source: Hepburn with the kanji, as the Japanese names rule says, plus plain Marathi (पेंढा, straw; भात, rice plant). Native check.)_
- **L612** (`2.2 Materials and oxides`): **porcelain stone (瓷石); 紫金土** → `पोर्सिलेन स्टोन (瓷石); आयर्नयुक्त स्थानिक माती (紫金土)` _(Round 14 records. m.; f. No source: the English's own words, with the Chinese kept as the English gives it (no pinyin, since the English gives none). Native check.)_
- **L620** (`2.2 Materials and oxides`): **suspender** → `सस्पेंडर (ग्लेझ पाण्यात तरंगत ठेवणारे साहित्य)` _(Tier 1. m. No source; Native check. सस्पेंडर alone is braces: the bracket at first use. Category "सस्पेंडर".)_
- **L638** (`2.3 Clay, ware and firing stages`): **earthenware** → `अर्दनवेअर` _(show English. Tier 1. n. No source (-वेअर as mrwiki writes "इमारी वेअर"). Described once as "कमी तापमानाला भाजलेली सच्छिद्र भांडी". Not टेराकोटा (Pitfalls). Native check.)_
- **L641** (`2.3 Clay, ware and firing stages`): **vitreous, vitrification** → `काचसदृश (व्हिट्रिफाइड); व्हिट्रिफिकेशन` _(Tier 1 and 3. Google suggest's Hindi "विट्रिफाइड टाइल्स" shows the loanword. No source for vitrification; Native check.)_
- **L643** (`2.3 Clay, ware and firing stages`): **mature, maturity** → `मॅच्युअर होणे (पूर्ण भाजणे); मॅच्युरिटी` _(Tier 1. No source; Native check. Not age.)_
- **L644** (`2.3 Clay, ware and firing stages`): **plastic, plasticity** → `सुघट्य (आकार धरणारी); सुघट्यता` _(Tier 3, an exception to tier 1: प्लास्टिक is the polymer. No source; Native check.)_
- **L646** (`2.3 Clay, ware and firing stages`): **leather-hard** → `लेदर-हार्ड (अर्धवट सुकलेले)` _(Tier 1. No source; Native check.)_
- **L651** (`2.3 Clay, ware and firing stages`): **slip** → `स्लिप (पाण्यात कालवलेली माती)` _(Tier 1. f. No source. Not slipping or स्लिप डिस्क (Google suggest's top hit). Native check on the gender.)_
- **L654** (`2.3 Clay, ware and firing stages`): **foot** → `बूड` _(Tier 4. n. No source; Marathi बूड is the bottom of a pot. "बुडाला ग्लेझ लावू नका" (dry-footing); "बूड जास्त रुंद सोडा" = a wider unglazed band. Not पाय. Native check.)_
- **L662** (`2.4 Kilns, cones and firing`): **electric kiln, gas kiln, manual kiln** → `इलेक्ट्रिक किल्न, गॅस किल्न, हाताने चालवायचा किल्न` _(Tier 1. m. Bhoomi's menu "Kilns"; mrwiki's भट्टी at first use per section (Choices). Never मॅन्युअल किल्न. Native check.)_
- **L663** (`2.4 Kilns, cones and firing`): **firing, fire (verb), load** → `फायरिंग; भाजणे; लोड` _(Tier 1 and 4. फायरिंग f.; भाजणे as mrwiki writes it ("भट्टीत भाजलेला"): "कोन 6 पर्यंत भाजा". "एक फायरिंग" = one load fired; loading, unloading → किल्न भरणे, किल्न रिकामा करणे. Native check.)_
- **L664** (`2.4 Kilns, cones and firing`): **kiln shelf (shelf)** → `किल्न शेल्फ (शेल्फ)` _(Tier 1. n. No source; Native check on the gender. "शेल्फ" also means the materials on hand (2.8).)_
- **L682** (`2.4 Kilns, cones and firing`): **infinite switch (Off, Low, Medium, High)** → `इन्फिनिट स्विच (Off, Low, Medium, High)` _(Tier 1. m. No source. The positions are the labels printed on the switch, kept in Latin; Native check.)_
- **L714** (`2.5 Defects and glaze fit`): **crazing (craze)** → `क्रेझिंग (केसासारख्या बारीक भेगांचे जाळे)` _(show English. Tier 1. n. No source; Native check. Not "crazy".)_
- **L716** (`2.5 Defects and glaze fit`): **shivering** → `शिव्हरिंग (कडांवरून ग्लेझचे पापुद्रे उडणे)` _(show English. Tier 1. n. No source; Native check. Not shivering with cold (थरथरणे). The flakes are sharp.)_
- **L717** (`2.5 Defects and glaze fit`): **crawling (crawl)** → `क्रॉलिंग (ग्लेझ आकसणे)` _(show English. Tier 1. n. No source; Native check. The home-safety guide's crawling babies → "रांगणारी बाळे".)_
- **L718** (`2.5 Defects and glaze fit`): **pinholing (pinholes)** → `पिनहोल (टाचणीएवढी छिद्रे)` _(show English. Tier 1. n. No source; Native check.)_
- **L722** (`2.5 Defects and glaze fit`): **dunting** → `डंटिंग (तडा)` _(show English. Tier 1. n. No source; Native check. A crack through the pot from heating or cooling.)_
- **L723** (`2.5 Defects and glaze fit`): **leaching (leach, leachable)** → `लीचिंग (धातू झिरपणे)` _(show English. Tier 1. n. No source; Native check. Metals dissolving out of a fired glaze into food or drink.)_
- **L745** (`2.6 Making and applying glaze`): **specific gravity (SG)** → `विशिष्ट गुरुत्व` _(show English. Tier 3. n. mrwiki ("सरासरी विशिष्ट गुरुत्व ०.६९"), Google suggest ("विशिष्ट गुरुत्व म्हणजे काय", "विशिष्ट गुरुत्व 1.025"). Relative density, a ratio with no unit (1.45), never घनता (g/cm³) or a litre weight. guides.density.sg: "विशिष्ट गुरुत्व {value}". Native check (Choices).)_
- **L748** (`2.6 Making and applying glaze`): **density (glaze density)** → `दाटपणा (ग्लेझचा दाटपणा)` _(Tier 4. m. No source; Native check. Never घनता for a glaze. Setting "ग्लेझचा दाटपणा".)_
- **L820** (`2.8 The app's own words`): **material (Materials)** → `साहित्य (साहित्य)` _(n. "साहित्याचे नाव:", "साहित्य जोडा", "साहित्य पान". Native check (Choices, Plural forms).)_
- **L858** (`2.8 The app's own words`): **guide (Guides)** → `मार्गदर्शिका (मार्गदर्शिका)` _(f. Native check. Every link, page title and list. A kiln's manual is "मॅन्युअल"; a maker's or school's guide पुस्तिका, लेख or दस्तऐवज (Pitfalls).)_
- **L859** (`2.8 The app's own words`): **the five guides' titles** → `साध्या किल्नची फायरिंग; मूलतत्त्वांपासून ग्लेझ; सुरक्षित मिश्रण आणि वायुवीजन; तुमच्या कुटुंबाला विषबाधा होऊ देऊ नका; ग्लेझ कसा बनवायचा` _(Firing a basic kiln; Glazing from first principles; Safe mixing and ventilation; Don't poison your family; How to make a glaze. No source; Native check. The same in the front matter, titles, list and every link text.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 868 probable typos, 3894 frequent unknown tokens.
  - `Ali` (3×, e.g. `famous-glazes/egyptian-faience mr summary`) → suggestions: Al
  - `आकारात` (3×, e.g. `records mr silica-deficient-sodium-potassium-aluminosilicate-albite-14uingc`) → suggestions: आकारत, आकारता, आकारतात
  - `आजपर्यंत` (3×, e.g. `famous-glazes/bangladesh-porcelain-clear mr period`) → suggestions: आईपर्यंत, आठपर्यंत, आरपर्यंत
  - `आधारावर` (3×, e.g. `records mr low-iron-vietnamese-white-ball-clay-19oseyy`) → suggestions: आधारवर, आधारावा
  - `उघडण्यापूर्वी` (3×, e.g. `guides/firing/mr.md manual-kilns`) → suggestions: उघड्यापूर्वी
  - `ऑनलाइन` (3×, e.g. `app mr offline.recordsBackOnline`) → suggestions: ऑनलाईन
  - `कडेला` (3×, e.g. `regions mr read-in-a-copy-of-the-3d46x0`) → suggestions: ईकडेला, केला
  - `कणांची` (3×, e.g. `records mr needle-shaped-acicular-mineral-dust-avoid-1yan496`) → suggestions: आणांची, कशांची
  - `कायद्यात` (3×, e.g. `site mr privacy.who`) → suggestions: कायद्या
  - `कालगणनेत` (3×, e.g. `account mr settings.calendar.buddhist.saved`) → suggestions: कालगणने
  - `काळापासून` (3×, e.g. `records mr a-fluorine-bearing-lithium-potassium-mica-1yd1ldh`) → suggestions: काकापासून
  - `कूल` (3×, e.g. `guides/firing/mr.md glaze`) → suggestions: खूल, झूल, फूल
  - `केसासारख्या` (3×, e.g. `guides/home-safety/mr.md handmade-ware`) → suggestions: केससारख्या
  - `कोनला` (3×, e.g. `recipe mr coneFit.guide`) → suggestions: झोनला, फोनला, कोला
  - `कोमट` (3×, e.g. `guides/making-a-glaze/mr.md mixing`) → suggestions: कोट
  - `क्वचितच` (3×, e.g. `recipe mr limits.bothBands`) → suggestions: क्वचित
  - `गटातील` (3×, e.g. `records mr very-white-low-iron-low-titania-1uwzzja`) → suggestions: गातील, गटतील
  - `चार्टवर` (3×, e.g. `guides/glazing-basics/mr.md stull-chart`) → suggestions: चार्टर
  - `जाण्याचा` (3×, e.g. `chemistry mr body-drying-shrinkage-high`) → suggestions: खाण्याचा, ढाण्याचा, काण्याचा
  - `जाण्यापूर्वी` (3×, e.g. `account mr import.text`) → suggestions: खाण्यापूर्वी, काण्यापूर्वी
