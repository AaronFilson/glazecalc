# Native-Reading Review Packet: Georgian (`ka`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/ka.md`](../ka.md) (`100` `Native check` hits, `66` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `10` minor; model `gemini-4`, audited `2026-12-07`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ka-p0.json` | **Model:** `gemini-4` | **Audited:** `2026-12-07`
- **Counts:** 0 critical, 0 major, 10 minor (10 total open)
- **[MINOR]** `i18n-json:guides:food.category.vnFlat#129` (`terminology`) — EN: "Shallow pieces, for holding or cooking food" — Back-translation: "Shallow pieces, for storing or cooking food" — Note: საკვების შესანახად ('for storing food') narrows 'for holding food', which covers serving plates and dishes as well as storage containers; საკვების მოსათავსებლად accurately renders 'holding food'. — Suggested fix: `არაღრმა ნაკეთობები, საკვების მოსათავსებლად ან მოსამზადებლად`
- **[MINOR]** `i18n-json:guides:food.category.vnSmall#130` (`terminology`) — EN: "Deep pieces for holding food, under 1100 mL" — Back-translation: "Deep pieces for storing food, less than 1100 mL" — Note: საკვების შესანახად ('for storing food') narrows 'for holding food' (which covers bowls and serving dishes under 1100 mL); საკვების მოსათავსებლად matches the English scope. — Suggested fix: `ღრმა ნაკეთობები საკვების მოსათავსებლად, 1100 mL-ზე ნაკლები`
- **[MINOR]** `i18n-json:guides:food.category.vnMedium#131` (`terminology`) — EN: "Deep pieces for holding food, from 1100 mL to under 3000 mL" — Back-translation: "Deep pieces for storing food, from 1100 mL to less than 3000 mL" — Note: საკვების შესანახად ('for storing food') narrows 'for holding food'; საკვების მოსათავსებლად matches the broader English scope. — Suggested fix: `ღრმა ნაკეთობები საკვების მოსათავსებლად, 1100 mL-დან 3000 mL-ზე ნაკლებამდე`
- **[MINOR]** `i18n-json:guides:food.category.vnStorage#132` (`terminology`) — EN: "Deep pieces for holding food, 3000 mL or more" — Back-translation: "Deep pieces for storing food, 3000 mL or more" — Note: Use საკვების მოსათავსებლად ('for holding food') for consistency with the other Vietnam categories and exact match with English. — Suggested fix: `ღრმა ნაკეთობები საკვების მოსათავსებლად, 3000 mL ან მეტი`
- **[MINOR]** `i18n-json:guides:food.none#153` (`modal_strength`) — EN: "There is no law in {region} that sets limits for the lead and cadmium a fired piece may release (checked {date})." — Back-translation: "{region}: there is no law that sets limits on lead and cadmium that a fired piece can release (checked {date})." — Note: Aligns legal-permission 'may release' with დასაშვებია per docs/translations/ka.md §1 and food.caption. — Suggested fix: `{region}: არ არსებობს კანონი, რომელიც ადგენს ზღვრებს ტყვიასა და კადმიუმზე, რომელთა გამოყოფაც გამომწვარი ნაკეთობიდან დასაშვებია (შემოწმებულია {date}).`
- **[MINOR]** `i18n-json:records:synthetic-grade-not-classified-as-hazardous-1rn9n05#475` (`grammar`) — EN: "Synthetic grade: not classified as hazardous (Potterycrafts SDS P3441, rev 2025-10). Natural ore grades are labelled Warning, H373 (lung damage from prolonged inhalation) because they contain respirable quartz." — Back-translation: "Synthetic grade: not classified as hazardous (Potterycrafts SDS P3441, rev 2025-10). Natural ore grades are marked with the signal word “Warning”, H373 (lung damage through prolonged inhalation), because they contain respirable quartz." — Note: Remove stray comma between the verb აღნიშნულია and its instrumental modifier სასიგნალო სიტყვით. — Suggested fix: `სინთეზური ხარისხი: საშიშად არ არის კლასიფიცირებული (Potterycrafts-ის SDS P3441, rev 2025-10). ბუნებრივი მადნის ხარისხები აღნიშნულია სასიგნალო სიტყვით „გაფრთხილება“, H373 (ფილტვების დაზიანება ხანგრძლივი შესუნთქვისას), რადგან შეიცავს შესუნთქვად კვარცს.`
- **[MINOR]** `i18n-json:safety:karnataka-5esnsz#697` (`naturalness`) — EN: "Karnataka" — Back-translation: "Karnataka" — Note: Indian state name left in Latin script, inconsistent with adjacent Georgian transliteration გუჯარათი (charotar-region-gujarat-1e1j6vd). — Suggested fix: `კარნატაკა`
- **[MINOR]** `guide:home-safety:keeping-dust-in-the-studio#832` (`grammar`) — EN: "- Clean the studio wet. A university ceramics safety page says to avoid dry sweeping, vacuum only with a HEPA filter and wet-mop daily. Wet-wipe surfaces after each session too." — Back-translation: "- Clean the studio wet. One university ceramics safety page says you should avoid dry sweeping, use a vacuum only with a HEPA filter, and wet-mop every day. Wipe down surfaces with a damp cloth after every session as well." — Note: Syncope error in Georgian declension: `ჩვარი` syncopates in the instrumental case to `ჩვრით` (as already written in `safe-mixing/ka.md`), not `ჩვარით`. — Suggested fix: `- სახელოსნო სველი წესით დაალაგეთ. უნივერსიტეტის კერამიკის უსაფრთხოების ერთ-ერთი გვერდი ამბობს, რომ თავი უნდა აარიდოთ მშრალ დაგვას, მტვერსასრუტი მხოლოდ HEPA ფილტრით გამოიყენოთ და ყოველდღე სველი ჩვრით მოწმინდოთ. ყოველი სამუშაოს შემდეგ ზედაპირებიც სველი ტილოთი გაწმინდეთ.`
- **[MINOR]** `guide:safe-mixing:habits#840` (`naturalness`) — EN: "- **Buy ready-mixed glaze** when it suits your work. HSE's first suggestion is "Buy in glaze ready for use, when possible", or a granular or slurry form." — Back-translation: "- **Buy ready-mixed wet glaze**{{en: glaze}} when it suits your work. HSE's first piece of advice is: "buy ready-to-use glaze where possible", or in granular or slurry [lit. suspension] form." — Note: Adding `სველი` (wet) to `ready-mixed glaze` slightly narrows the bold lead-in before the next sentence mentions granular or slurry forms. — Suggested fix: `- **იყიდეთ მზა, უკვე შერეული ჭიქური**{{en: glaze}}, როცა ეს თქვენს სამუშაოს შეესაბამება. HSE-ის პირველი რჩევაა: „შეძლებისდაგვარად შეიძინეთ გამოსაყენებლად მზა ჭიქური“, ან გრანულირებული ან სუსპენზიის სახით.`
- **[MINOR]** `mail:mail:MFA_REMOVED.text#902` (`naturalness`) — EN: "This was just removed from the Glazecalc account {account} as a second step for signing in: {method}. If it was the last one, signing in now needs only the password. If this was you, there is nothing else to do. If not, reset your password right away at {forgot} -- Glazecalc, {app}" — Back-translation: "Removed from Glazecalc account {account} as a second sign-in step [lit. in adverbial case 'as a second sign-in step']: {method}. If this was the last one, now only a password is needed to sign in. If you did this, nothing else needs to be done. If not, reset your password immediately here: {forgot} -- Glazecalc, {app}" — Note: The adverbial `ნაბიჯად` ('as a step') fits `დაემატა` ('was added') in `MFA_ADDED.text`, but reads awkwardly with `წაიშალა` ('was removed'); nominative `შესვლის მეორე ნაბიჯი` is natural Georgian while preserving exact meaning and placeholders. — Suggested fix: `Glazecalc-ის ანგარიშიდან {account} ახლახან წაიშალა შესვლის მეორე ნაბიჯი: {method}. თუ ეს უკანასკნელი იყო, ახლა შესვლისთვის მხოლოდ პაროლია საჭირო. თუ ეს თქვენ გააკეთეთ, მეტი არაფერია გასაკეთებელი. თუ არა, დაუყოვნებლივ აღადგინეთ პაროლი აქ: {forgot} -- Glazecalc, {app}`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L145** (`2.1 Glaze and its chemistry`): **silica to alumina ratio** → `სილიციუმის დიოქსიდისა და ალუმინის ოქსიდის თანაფარდობა` _(show English. No source. Native check.)_
- **L369** (`2.7 Health and safety`): **exposure limit, action level** → `დასაშვები ზემოქმედების ზღვარი; მოქმედების ზღვარი` _(Native check.)_
- **L371** (`2.7 Health and safety`): **dust mask** → `მტვრის ნიღაბი` _(Regions (JP, KR, TW, CN, IN). Native check.)_
- **L373** (`2.7 Health and safety`): **kiln manual; school kiln guide** → `ღუმელის ექსპლუატაციის ინსტრუქცია; ღუმელის მართვის ცნობარი` _(Kept apart from the app's guides (სახელმძღვანელო). No source. Native check.)_
- **L379** (`2.7 Health and safety`): **local exhaust ventilation (LEV)** → `ადგილობრივი გამწოვი ვენტილაცია (LEV)` _(show English. Native check.)_
- **L386** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS; საფრთხის პიქტოგრამა; სასიგნალო სიტყვა; საფრთხის განაცხადი` _(Native check.)_
- **L387** (`2.7 Health and safety`): **signal words: Danger, Warning** → `საშიშროება; გაფრთხილება` _(Never საშიშია, ყურადღება or საფრთხე as a signal word. Georgian Government Decree No. 117 of 2021 (GHS/CLP), matsne.gov.ge document 5129168. Native check.)_
- **L400** (`2.7 Health and safety`): **liner glaze** → `შიდა დამცავი ჭიქური` _(show English. Native check.)_

### Ceramics, Kiln & UI Terms (88 rows; showing top 40)

- **L136** (`2.1 Glaze and its chemistry`): **glass former** → `მინის წარმომქმნელი` _(show English. RO₂ column. No source. Native check.)_
- **L138** (`2.1 Glaze and its chemistry`): **stabilizer** → `სტაბილიზატორი` _(show English. R₂O₃ column. No source. Native check.)_
- **L142** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `ზეგერის ფორმულა (UMF)` _(show English. No source. Native check.)_
- **L143** (`2.1 Glaze and its chemistry`): **unity** → `ერთეულოვანი (ზეგერის ფორმულაში)` _(Fluxes scaled to 1. No source. Native check.)_
- **L144** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `ზღვრული ფორმულა (სამიზნე ფორმულა)` _(show English. Distinct from legal limit. No source. Native check.)_
- **L146** (`2.1 Glaze and its chemistry`): **flux balance** → `ფლუსების ბალანსი` _(No source. Native check.)_
- **L149** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `დანაკარგი გამოწვისას (LOI)` _(show English. Standard lab term. Native check.)_
- **L152** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `ეკვივალენტური წონა; წონა გამოწვის შემდეგ` _(UI columns. No source. Native check.)_
- **L153** (`2.1 Glaze and its chemistry`): **melt (noun)** → `ნალღობი` _(Molten glaze in kiln. Native check.)_
- **L157** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `პრიალა, სატინისებრი, მქრქალი` _(ka.wikipedia (პრიალა ან მქრქალი). Native check.)_
- **L161** (`2.1 Glaze and its chemistry`): **boron blue** → `„ბორის ცისფერი“` _(Keep quotes. No source. Native check.)_
- **L162** (`2.1 Glaze and its chemistry`): **celadon** → `სელადონი` _(Palette: "სელადონის მწვანე". Native check.)_
- **L186** (`2.2 Materials and oxides`): **nepheline syenite** → `ნეფელინის სიენიტი` _(show English. Standard geology. Native check.)_
- **L187** (`2.2 Materials and oxides`): **Cornish stone (Cornwall stone); China stone** → `კორნუოლის ქვა; China stone` _("China stone" stays in English (glazing-basics). No source. Native check.)_
- **L189** (`2.2 Materials and oxides`): **calcined** → `კალცინირებული (გამომწვარი)` _(Native check.)_
- **L190** (`2.2 Materials and oxides`): **ball clay** → `პლასტიკური თიხა (ball clay)` _(show English. No source. Native check.)_
- **L192** (`2.2 Materials and oxides`): **slip clay** → `თვითდნობადი თიხა (შლიკერული თიხა)` _(No source. Native check.)_
- **L193** (`2.2 Materials and oxides`): **whiting** → `ცარცი (კალციუმის კარბონატი)` _(show English. Not კირი. Native check.)_
- **L196** (`2.2 Materials and oxides`): **flint** → `კაჟი (flint)` _(show English. Native check.)_
- **L201** (`2.2 Materials and oxides`): **colorant** → `საღებარი ოქსიდი (საღებავი)` _(show English. Native check.)_
- **L202** (`2.2 Materials and oxides`): **stain** → `კერამიკული პიგმენტი (stain)` _(show English. Factory-made stain. No source. Native check.)_
- **L205** (`2.2 Materials and oxides`): **opacifier** → `გამაბუნდოვნებელი (გაუმჭვირვალობის დანამატი)` _(No source. Native check.)_
- **L209** (`2.2 Materials and oxides`): **rice-husk ash** → `ბრინჯის ფუჩეჩის ნაცარი` _(Distinct from rice-straw ash (ბრინჯის ჩალის ნაცარი). No source. Native check.)_
- **L210** (`2.2 Materials and oxides`): **stonepaste (fritware)** → `კვარცის მასა (ფრიტის კერამიკა)` _(Famous glazes (Kashan, Multan). No source. Native check.)_
- **L211** (`2.2 Materials and oxides`): **suspender** → `სუსპენზიის სტაბილიზატორი` _(No source. Native check.)_
- **L213** (`2.2 Materials and oxides`): **softening point, half-sphere point (fusion, flow)** → `დარბილების წერტილი; ნახევარსფეროს წერტილი (დნობა, დენადობა)` _(No source. Native check.)_
- **L223** (`2.3 Clay, ware and firing stages`): **hollowware, flatware** → `ღრმა ჭურჭელი; ბრტყელი ჭურჭელი` _(Legal categories. Native check.)_
- **L224** (`2.3 Clay, ware and firing stages`): **earthenware** → `დაბალი გამოწვის კერამიკა (თიხის ჭურჭელი / ფაიანსი)` _(show English. Native check.)_
- **L227** (`2.3 Clay, ware and firing stages`): **porcelain stoneware (grês porcelanato)** → `ფაიფურისებრი ქვის კერამიკა` _(Famous glazes. No source. Native check.)_
- **L228** (`2.3 Clay, ware and firing stages`): **water absorption** → `წყალშთანთქმა` _(Teaching guide. No source. Native check.)_
- **L229** (`2.3 Clay, ware and firing stages`): **shrinkage (drying, firing); shrink** → `ჯდენა (შრობისას, გამოწვისას); მოცულობაში მცირდება` _(Kept apart from crawling (შეკუმშვა და გაშიშვლება). Thermal contraction stays იკუმშება. No source. Native check.)_
- **L230** (`2.3 Clay, ware and firing stages`): **test bars** → `საცდელი ღეროები` _(Clay bars for shrinkage (teaching guide). No source. Native check.)_
- **L231** (`2.3 Clay, ware and firing stages`): **vitreous, vitrification** → `მინისებრი (შედუღაბებული); სპეკვა (ვიტრიფიკაცია)` _(Native check.)_
- **L233** (`2.3 Clay, ware and firing stages`): **mature, maturity** → `მომწიფებული (სრულად გამომწვარი); მომწიფება` _(Native check.)_
- **L235** (`2.3 Clay, ware and firing stages`): **greenware** → `გამოუწვავი ნაკეთობა (უმი ნაკეთობა)` _(show English. Native check.)_
- **L236** (`2.3 Clay, ware and firing stages`): **leather-hard** → `ტყავისებრ გამშრალი (ნახევრად მშრალი)` _(No source. Native check.)_
- **L240** (`2.3 Clay, ware and firing stages`): **once-firing (single firing)** → `ერთჯერადი გამოწვა` _(show English. No source. Native check.)_
- **L243** (`2.3 Clay, ware and firing stages`): **underglaze** → `ქვეჭიქურის საღებავი` _(No source. Native check.)_
- **L258** (`2.4 Kilns, cones and firing`): **self-supporting, large and small (junior) cones, bars** → `თვითმდგარი კონუსები; დიდი და პატარა კონუსები; ღეროები` _(No source. Native check.)_
- **L259** (`2.4 Kilns, cones and firing`): **firing band (low, mid, high fire)** → `გამოწვის ზონა` _(Limits check. No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1B):** 0 probable typos, 2118 frequent unknown tokens.
