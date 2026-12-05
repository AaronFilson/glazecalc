# Native-Reading Review Packet: Sinhala (`si`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/si.md`](../si.md) (`53` `Native check` hits, `137` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `2` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/si-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 2 minor (2 total open)
- **[MINOR]** `i18n-json:records:lead-frit-about-65-lead-oxide-1r8qgke#426` (`naturalness`) — EN: "LEAD FRIT: about 65% lead oxide, held in glass. Lead compounds are toxic if swallowed or inhaled, can harm fertility and the unborn child, and damage organs with repeated exposure. Avoid all dust, wear a P2/P3 respirator, wash after use, and keep it away from food areas and children. Glazes made with it must be correctly formulated and fired, and lead release from functional ware should be tested by a laboratory." — Back-translation: "Be careful: lead frit, about 65% lead oxide, held in glass. Lead compounds are toxic if swallowed or inhaled, can damage fertility and the unborn child, and cause damage to organs through repeated exposure. Avoid all dust, wear a P2/P3 respirator, wash after use, and keep it away from food areas and children. Glazes made with it should be properly formulated and fired, and it is advisable to have lead release from food ware tested by a laboratory." — Note: Sinhala යුතු is the standard deontic modal covering both "must" and "should", paired with සුදුසුය ("advisable/should") in the second clause so the relative modal hierarchy ("must be formulated/fired ... should be lab-tested") is preserved cleanly.
- **[MINOR]** `famous-glaze:longquan-celadon:safety#849` (`terminology`) — EN: "Traditional Longquan celadon is a lead-free, high-fired lime-alkali silicate glaze. Dry porcelain stone, zijin clay, and whiting contain crystalline silica or fine alkaline dust; mix wet and wear an appropriate dust mask or respirator when handling dry powders." — Back-translation: "Traditional Longquan celadon is a lead-free, high-temperature lime-alkali silicate glaze. Dry porcelain stone, Zijin clay, and whiting contain crystalline silica or fine alkaline dust; mix wet and wear a suitable dust mask or respiratory protector when handling dry powders." — Note: Uses ශ්වසන ආරක්ෂකයක් ("respiratory protector") alongside දූවිලි ආවරණයක් matching English "dust mask or respirator"; safety meaning is clear, optional alignment to රෙස්පිරේටරයක් in a future polish pass.

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L825** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `ආශ්වාස කළ හැකි ස්ඵටිකරූපී සිලිකා (RCS)` _(show English. Tier 4. Wikipedia (si) (ආශ්වාස; "ස්ඵටික රූපි"). No regulator's Sinhala term found; Native check.)_
- **L829** (`2.7 Health and safety`): **respirator** → `රෙස්පිරේටරය (දූවිලි පෙරන ශ්වසන ආවරණය)` _(Tier 1 and 4. No source; Native check. Not a hospital ventilator (කෘත්‍රිම ශ්වසන යන්ත්‍රය); not a surgical, cloth or "nuisance dust" mask (මුහුණු ආවරණය).)_
- **L842** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS, අනතුරු සංකේතය, අනතුරු සංඥා වචනය, අනතුරු ප්‍රකාශය` _(Tier 4. No Sinhala GHS text found; Native check. "Danger" → අන්තරාය, "Warning" → අවවාදය. Codes (H360FD) kept.)_
- **L846** (`2.7 Health and safety`): **soluble, insoluble, slightly soluble** → `ද්‍රාව්‍ය, අද්‍රාව්‍ය, මඳ වශයෙන් ද්‍රාව්‍ය` _(Tier 3. Wikipedia (si) (ද්‍රාව්‍යතාවය: "ජලයේ මඳ වශයෙන් ද්‍රාව්‍ය"; "අද්‍රාව්‍ය ලවණ"). Solubility ද්‍රාව්‍යතාව; dissolve ද්‍රාවණය වේ. Never උණු වීම (melting) or දිය වීම (Choices, Pitfalls). Native check.)_

### Ceramics, Kiln & UI Terms (32 rows; showing top 40)

- **L608** (`2.1 Glaze and its chemistry`): **glaze** → `ග්ලේස් (ඔපය); to glaze ග්ලේස් දැමීම (ඔප දැමීම); glazed ග්ලේස් දැමූ` _(show English. Tier 1. Wikipedia (si) (බිම් ගඩොල්: "එක්වරක් ග්ලේස් දැමූ ටයිල්", "ඔප දැමීම් අංශය"; සෙරමික්: "ඔප දමන ලද හෝ ඔප නොදමන ලද"). Unglazed: ග්ලේස් නොදැමූ. Not window glazing, varnish or a cake glaze. Native check (Choices).)_
- **L609** (`2.1 Glaze and its chemistry`): **glass former** → `ග්ලාස් ෆෝමර් (වීදුරු සාදකය)` _(show English. Tier 1. No source. The RO₂ column, silica (the Wikipedia: "සිලිකා යනු … ඔක්සයිඩය"). UI "ග්ලාස් ෆෝමර් - RO₂". Native check.)_
- **L610** (`2.1 Glaze and its chemistry`): **flux** → `ෆ්ලක්ස් (උණු කාරකය)` _(show English. Tier 1. No source for the bracket (a plain coinage: "what makes it melt"). Never ද්‍රාවකය (solvent). Also a category ("ෆ්ලක්ස්"), "ෆ්ලක්ස් කිරීමේ හැකියාව" (fluxing power), "ප්‍රබල ෆ්ලක්ස් එකක්". Native check.)_
- **L615** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `Seger සූත්‍රය (UMF)` _(show English. Tier 3. No Sinhala name found; Native check. Seger in Latin letters (Choices); සූත්‍රය as Wikipedia (si) ("රසායනික සූත්‍ර"). "Seger සූත්‍රය (UMF)" at first use, then "Seger සූත්‍රය". The app's "Unity formula" → "Seger සූත්‍රය", "Unity:" → "Seger:".)_
- **L616** (`2.1 Glaze and its chemistry`): **unity** → `යුනිටි (ෆ්ලක්ස්වල එකතුව එකක් ලෙස ගෙන)` _(Tier 1. No source; Native check. "in unity" → "යුනිටි ලෙස"; එකක් as a word, never the digit. Not එකමුතුව (togetherness).)_
- **L622** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `දහන හානිය (LOI)` _(show English. Tier 3. No source; Native check. "දහන හානිය (LOI)" at first use; the UI's bare "LOI" stays LOI.)_
- **L625** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `සමක ස්කන්ධය; පිළිස්සූ පසු බර` _(Tier 3. No source read for සමක ස්කන්ධය; Native check. UI columns "සමක ස්කන්ධය", "පිළිස්සූ පසු බර".)_
- **L636** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `ටෙන්මොකු` _(Tier 1. No source; Native check on the spelling. Palette "ටෙන්මොකු මලකඩ".)_
- **L654** (`2.2 Materials and oxides`): **iron (red iron oxide, black iron oxide)** → `යකඩ (රතු යකඩ ඔක්සයිඩ්, කළු යකඩ ඔක්සයිඩ්)` _(Tier 2. Wikipedia (si) ("යකඩ ඔක්සයිඩ්" 20 pages, "ෆෙරික් ඔක්සයිඩ්"); the bag's "Iron Oxide Red". Fe₂O₃ red, Fe₃O₄ black. "Crocus martis" kept. Native check: a potter may say රෙඩ් අයන් ඔක්සයිඩ්.)_
- **L663** (`2.2 Materials and oxides`): **ball clay** → `බෝල මැටි` _(show English. Tier 2. Wikipedia (si) (බිම් ගඩොල්: "බෝල මැටි", Sri Lanka's tile makers' word). Native check.)_
- **L666** (`2.2 Materials and oxides`): **whiting** → `වයිටින් (කැල්සියම් කාබනේට්)` _(show English. Tier 2. The bag's "Whiting"; Wikipedia (si) (කැල්සියම් කාබනේට්). Not හුණු (lime), හුණුගල් (limestone) or හුණු කූරු (chalk). Native check.)_
- **L680** (`2.2 Materials and oxides`): **suspender** → `සස්පෙන්ඩර් (අවලම්බන කාරකය)` _(Tier 1. No source; Native check; අවලම්බනය (suspension) is the science word. සස්පෙන්ඩර් alone is braces: the bracket at first use. Category "සස්පෙන්ඩර්".)_
- **L691** (`2.3 Clay, ware and firing stages`): **clay body (body)** → `මැටි මිශ්‍රණය (ක්ලේ බොඩි)` _(show English. Tier 4 and 1. No source. මැටි මිශ්‍රණය (the clay mix) reads plainly; ක්ලේ බොඩි in brackets at first use. Not a human body (ශරීරය); "the glaze melts into the body" → "ග්ලේස් එක මැටි මිශ්‍රණය සමඟ උණු වී එක් වේ"; "body stain" → "මැටි ස්ටේන්". Native check.)_
- **L695** (`2.3 Clay, ware and firing stages`): **earthenware** → `අර්තන්වෙයාර් (මැටිබඳුන්)` _(show English. Tier 1. Wikipedia (si) (කුඹල් කර්මාන්තය: "මැටිබඳුන්"). See Pitfalls. Native check.)_
- **L696** (`2.3 Clay, ware and firing stages`): **stoneware** → `ස්ටෝන්වෙයාර් (අර්ධ වීදුරුමය භාණ්ඩ)` _(show English. Tier 1. Wikipedia (si) ("අර්ධ-වීදුරුමය (stoneware)"; "දැඩි මෘත්තිනා භාණ්ඩ", not used). Native check.)_
- **L703** (`2.3 Clay, ware and firing stages`): **leather-hard** → `ලෙදර්-හාඩ් (අර්ධ වියළි)` _(Tier 1. No source. Native check.)_
- **L705** (`2.3 Clay, ware and firing stages`): **bisque (UK: biscuit)** → `බිස්ක් (පළමු පිළිස්සීම)` _(show English. Tier 1. No source; Native check. "බිස්ක් පිළිස්සීම", "බිස්ක් කළ", "මෘදු/දැඩි බිස්ක්". Never බිස්කට් (a biscuit).)_
- **L719** (`2.4 Kilns, cones and firing`): **electric kiln, gas kiln, manual kiln** → `විදුලි කිල්න්, ගෑස් කිල්න්, අතින් පාලනය කරන කිල්න්` _(Tier 1. Google suggest ("විදුලි පෝරණුව"). The bracket (විදුලි පෝරණුව) at first use. Native check (Choices: පෝරණුව throughout).)_
- **L726** (`2.4 Kilns, cones and firing`): **witness cone** → `සාක්ෂි කෝන් (විට්නස් කෝන්)` _(show English. Tier 4 and 1. No source. Native check.)_
- **L801** (`2.6 Making and applying glaze`): **specific gravity (SG)** → `විශිෂ්ට ගුරුත්වය (SG)` _(show English. Tier 3. Wikipedia (si) (ඝනත්වය: "විශිෂ්ට ගුරුත්වය හෝ සාපේක්ෂ ඝනත්වය … ඒකක රහිත රාශියක්"; ගාර්නට්: "විශිෂ්ට ගුරුත්වය 3.1–4.3"), Google suggest ("විශිෂ්ට ගුරුත්වය යනු"). The app's key guides.density.sg writes "විශිෂ්ට ගුරුත්වය {value}" (the figure after it, a ratio). Never ඝනත්වය, never g/cm³. Native check.)_
- **L863** (`2.8 The app's own words`): **recipe (Recipes)** → `වට්ටෝරුව (වට්ටෝරු)` _(Tier 4. No source for a glaze recipe; the everyday word. "නව වට්ටෝරුව", "සුරැකි වට්ටෝරුව", "මා සුරැකි වට්ටෝරු", "වට්ටෝරු ගණකය". Never සූත්‍රය. Native check (Choices).)_
- **L868** (`2.8 The app's own words`): **library** → `සංග්‍රහය (ද්‍රව්‍ය සංග්‍රහය)` _(No source; Native check. "ඔබේ ප්‍රදේශයේ විකිණෙන ඊයම් රහිත ෆ්‍රිට් කිසිවක් සංග්‍රහයේ නැත." Not a book library (පුස්තකාලය). The About page's "shared library" is code.)_
- **L901** (`2.8 The app's own words`): **Trash** → `කුණු කූඩය` _(Usage (Google's Sinhala interface, not read today); Native check.)_
- **L903** (`2.8 The app's own words`): **guide (Guides)** → `මාර්ගෝපදේශය (මාර්ගෝපදේශ)` _(No source; Native check. Every link, page title and list. A kiln's manual is "අත්පොත"; a maker's or school's guide ලිපිය, පොත් පිංචය or ලේඛනය (Pitfalls).)_
- **L904** (`2.8 The app's own words`): **the five guides' titles** → `සරල කිල්න් එකක් පිළිස්සීම; මූලධර්මවල සිට ග්ලේස් දැමීම; ආරක්ෂිතව මිශ්‍ර කිරීම සහ වාතාශ්‍රය; ඔබේ පවුලට විෂ නොකවන්න; ග්ලේස් සාදන ආකාරය` _(Firing a basic kiln; Glazing from first principles; Safe mixing and ventilation; Don't poison your family; How to make a glaze. Identical in each front matter, si.json titles, guides/si.json list and every link text. No source; Native check.)_
- **L905** (`2.8 The app's own words`): **manual (a kiln's, controller's or sitter's)** → `අත්පොත` _(No source; Native check. Never මාර්ගෝපදේශය.)_
- **L932** (`2.9 Where the potter works`): **Directive 84/500/EEC (its official name)** → `යුරෝපා සංගමයේ (EU) විධානය 84/500/EEC` _(regions: no Sinhala text binds; the number kept. Native check on විධානය.)_
- **L944** (`2.10 Signing in`): **two-step sign-in (2-step verification)** → `දෙපියවර පුරනය` _(Google ("දෙපියවර සත්‍යාපනය", 185839; "ආරක්ෂාව සහ පුරනය වීම"). දෙපියවර is a word, so no digit: the English writes "two-step" as a word, and a 2 is a figure the check rejects. Native check.)_
- **L949** (`2.10 Signing in`): **recovery code (backup code)** → `ප්‍රතිසාධන කේතය` _(Google writes "උපස්ථ කේත" for backup codes (1187538); the app's "Recovery code" is "ප්‍රතිසාධන කේතය" every time, never උපස්ථ කේතය. No source; Native check.)_
- **L952** (`2.10 Signing in`): **sign in, sign out** → `පුරන්න, වරන්න` _(Google ("පුරන්න", "Google සමග පුරන්න"; the noun පුරනය). වරන්න as remembered from Google's interface; no Sinhala page read says it: Native check. Never ඇතුල් වන්න / ඉවත් වන්න beside them.)_
- **L973** (`2.11 Settled after the review (round 9, wave I4)`): **browser cookie (Cookie, cookie banner)** → `කුකී (cookie); කුකී බැනරය` _(No Sinhala software or privacy page could be read (Google's privacy policy was served in English, Choices), so the loanword stays, with "(cookie)" in Latin letters at its first use on the privacy page (storedSignIn, storageIntro). Not the kiln cookie, කුකී (බිස්ක් තැටිය) (2.4). Native check.)_
- **L979** (`2.11 Settled after the review (round 9, wave I4)`): **sign out, signed out** → `වරන්න; වරනය (වරනය කෙරේ, වරනය වූ)` _(As පුරන්න / පුරනය; the same in the app, the server messages and the emails. Native check (2.10).)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 0 probable typos, 2058 frequent unknown tokens.
