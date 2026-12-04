# Native-Reading Review Packet: Arabic (`ar`)

- **Script / Direction:** `rtl` | **Notice:** Standard | **Maturity Grade:** L0
- **Style Sheet:** [`docs/translations/ar.md`](../ar.md) (`33` `Native check` hits, `43` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `6` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ar-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 6 minor (6 total open)
- **[MINOR]** `i18n-json:guides:silica.kind.control#64` (`terminology`) — EN: "A control concentration (管理濃度): the yardstick for judging the air of a work area from measurements there, not a limit on what one person breathes." — Back-translation: "Control concentration (in Japanese: kanri noudo): a measure for judging work-area air from measurements in it, not a limit on what one person breathes." — Note: Replaces the Japanese regulatory kanji 管理濃度 with romanized "kanri noudo"; retaining the kanji preserves direct lookup in Japanese industrial hygiene standards. — Suggested fix: `تركيز المراقبة (管理濃度): مقياس للحكم على هواء منطقة العمل من القياسات فيها، وليس حداً لما يستنشقه شخص واحد.`
- **[MINOR]** `i18n-json:records:a-typical-analysis-from-one-supplier-1weoz6p#435` (`naturalness`) — EN: "A typical analysis from one supplier in Arita: check it against your own supplier''s. A synthetic stand-in for 藁灰, the rice-straw ash that makes Japanese glazes milky; it is mostly silica. The supplier''s figures add up to 97.1%, so the 2.9% they leave out is counted here as lost on firing, with its LOI of 1.7%. A 2014 analysis by the Ibaraki industrial technology centre of another 合成藁灰 was much the same: SiO₂ 80.6%, Al₂O₃ 7.7%, CaO 2.9%, LOI 1.5%." — Back-translation: "Typical analysis from one supplier in Arita: compare against your own supplier's analysis. Synthetic substitute for 藁灰, the rice straw ash that makes Japanese glazes milky; mostly silica. The supplier's numbers total 97.1%, so the 2.9% it omits is counted here as loss on ignition, along with its 1.7% loss on ignition. A 2014 analysis by the Ibaraki Industrial Technology Center of another 合成藁灰 was close to it: SiO₂ 80.6%, Al₂O₃ 7.7%, CaO 2.9%, and loss on ignition 1.5%." — Note: "المورّد الخاص" without a possessive suffix can slightly read as "private supplier" rather than "your own supplier", though clear in context. — Suggested fix: `تحليل نموذجي من مورّد واحد في أريتا: يُقارن بتحليل مورّدك الخاص. بديل صناعي لـ 藁灰، رماد قش الأرز الذي يجعل الطلاءات اليابانية حليبية؛ ومعظمه سيليكا. ومجموع أرقام المورّد 97.1%، لذا تُحتسب هنا نسبة 2.9% التي يغفلها فقداً بالحرق، مع فقده بالحرق البالغ 1.7%. وكان تحليل أجراه مركز إيباراكي للتكنولوجيا الصناعية عام 2014 لـ 合成藁灰 آخر قريباً منه: SiO₂ 80.6%، Al₂O₃ 7.7%، CaO 2.9%، والفقد بالحرق 1.5%.`
- **[MINOR]** `i18n-json:records:a-typical-analysis-from-one-supplier-1nqm0fu#440` (`naturalness`) — EN: "A typical analysis from one supplier in Arita: check it against your own supplier''s. A soda feldspar with much free quartz, about 79% SiO₂ and almost no potash, not a pure feldspar. Do not swap it for a soda or potash feldspar weight for weight." — Back-translation: "Typical analysis from one supplier in Arita: compare against your own supplier's analysis. Sodium feldspar with a lot of free quartz, about 79% SiO₂ and almost no potash, not a pure feldspar. Do not substitute weight-for-weight for sodium or potassium feldspar." — Note: "المورّد الخاص" is slightly elliptical for "your own supplier's"; adding a possessive ("مورّدك") or "الخاص بك" makes ownership immediately explicit. — Suggested fix: `تحليل نموذجي من مورّد واحد في أريتا: يُقارن بتحليل مورّدك الخاص. فلسبار صوديوم فيه كثير من الكوارتز الحر، نحو 79% SiO₂ ويكاد يخلو من البوتاس، وليس فلسباراً نقياً. ولا يُستبدل بفلسبار الصوديوم أو البوتاسيوم وزناً بوزن.`
- **[MINOR]** `i18n-json:records:not-classified-as-hazardous-under-ghs-docghs#498` (`register`) — EN: "Not classified as hazardous under GHS; dry powder may form combustible dust in air." — Back-translation: "Not classified as a hazardous substance under the Globally Harmonized System (GHS); dry powder may form combustible dust in air." — Note: Expands the acronym GHS to "النظام العالمي المنسق (GHS)" whereas neighboring material cards keep "GHS" concise; accurate and harmless style variation. — Suggested fix: `غير مصنَّف كمادة خطرة بموجب GHS؛ قد يكوِّن المسحوق الجاف غباراً قابلاً للاحتراق في الهواء.`
- **[MINOR]** `i18n-json:regions:dust-masks-in-japan-pass-a-1yvkm6r#503` (`terminology`) — EN: "Dust masks in Japan pass a national test (国家検定). DS masks are disposable and RS masks take replaceable filters; class 2 filters at least 95.0% of the test particles, class 3 at least 99.9%." — Back-translation: "Dust masks in Japan pass a national test (in Japanese: kokka kentei). DS masks are single-use, and RS masks fit replaceable filters; Class 2 filters at least 95.0% of test particles, and Class 3 at least 99.9%." — Note: Replaces the Japanese standard kanji 国家検定 with romanized "kokka kentei"; keeping the kanji aids verification on Japanese respirator packaging. — Suggested fix: `تجتاز كمامات الغبار في اليابان اختباراً وطنياً (国家検定). كمامات DS ذات استعمال واحد، وكمامات RS تُركَّب فيها مرشحات قابلة للاستبدال؛ وترشّح الفئة 2 ما لا يقل عن 95.0% من جسيمات الاختبار، والفئة 3 ما لا يقل عن 99.9%.`
- **[MINOR]** `famous-glaze:iznik:safety#846` (`terminology`) — EN: "The historic glaze holds 25–50% lead oxide. Glazecalc shows its analysis as history only and offers no lead material or recipe for it. Lead glazes can leach lead into food and drink, and raw lead compounds are poisonous to handle, breathe or fire." — Back-translation: "The historical glaze contains 25–50% lead oxide. Glazecalc displays its analysis as history only, and offers no lead material and no recipe/mix for it. Lead glazes can release lead into food and drink, and raw lead compounds are toxic when handled, inhaled, or fired." — Note: Uses "تُطلق" ("release") instead of the glossary's preferred "تتسرب" ("leach"); safety meaning is fully preserved. — Suggested fix: `يحتوي الطلاء التاريخي على 25–50% من أكسيد الرصاص. ولا يعرض Glazecalc تحليله إلا تاريخاً، ولا يقدّم له أي مادة رصاصية ولا أي خلطة. ويمكن أن يتسرب الرصاص من طلاءات الرصاص إلى الطعام والشراب، ومركّبات الرصاص الخام سامّة عند تداولها أو استنشاقها أو حرقها.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L845** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `السيليكا البلورية القابلة للاستنشاق (RCS)` _(show English. Native check. SafeWork NSW's Arabic ("السيليكا المتبلورة القابلة للاستنشاق", "غبار السيليكا"); no Arab law read for the term.)_
- **L849** (`2.7 Health and safety`): **respirator** → `الكمامة التنفسية (قناع التنفس)` _(Wikipedia ("قناع التنفس أو الكِمامة"). Native check. SafeWork NSW says "معدات وقاية الجهاز التنفسي" for RPE in general. A ventilator is "جهاز التنفس الصناعي", never meant here.)_
- **L873** (`2.7 Health and safety`): **leach test (laboratory leach test, metal release test)** → `اختبار تسرُّب المعادن (في المختبر)` _(show English. Native check, with leaching (2.5). Not narrowed to lead and cadmium.)_
- **L878** (`2.7 Health and safety`): **manual (a kiln's, controller's or sitter's)** → `كتيّب التعليمات (للفرن أو وحدة التحكم أو الـ sitter)` _(Native check. The app's guides are "الأدلة": another word. Clay Supply lists "دليل" in a kiln's box.)_

### Ceramics, Kiln & UI Terms (22 rows; showing top 40)

- **L612** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `صيغة سيجر (UMF); formally الصيغة الجزيئية` _(show English. Native check (the spelling). Changed in round 7 from سيغر. Damietta ("صيغة سجر", via search summary), Baghdad 2024 ("نظرية سيكر", "الصيغة الجزيئية (Molecular Formula)", "وحدة الصيغة"), Naboo 2024 and Babylon ("قاعدة سيكر", "Seger Formula"). صيغة, not معادلة (an equation). Write "صيغة سيجر (Seger, UMF)" once, then "صيغة سيجر".)_
- **L613** (`2.1 Glaze and its chemistry`): **unity** → `التوحيد إلى الواحد` _(Native check. No source. "الواحد" as a word: the English has no digit in "unity". Not "الوحدة" (unity, oneness).)_
- **L619** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `الفقد بالحرق (LOI)` _(show English. Usage (the laboratories' usual term); native check. The UI also writes "LOI".)_
- **L627** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `لامع، نصف مطفأ (ساتان)، مطفأ` _(Baghdad 2024 ("البريق والانطفاء"), Tripoli 2017 ("الملمس المطفئ المعتم"); native check for "نصف مطفأ". "غير لامع" in running text.)_
- **L633** (`2.1 Glaze and its chemistry`): **tenmoku (temmoku)** → `التينموكو (tenmoku)` _(No source; native check on the spelling. Palette "صدأ التينموكو".)_
- **L642** (`2.2 Materials and oxides`): **potash (K₂O)** → `البوتاس (K₂O)` _(show English. Native check. Potters' "potash" is the oxide, أكسيد البوتاسيوم; in the safety guide it is the material, كربونات البوتاسيوم (check which).)_
- **L661** (`2.2 Materials and oxides`): **ball clay** → `طين البول كلاي (ball clay)` _(show English. Native check. No source; "الطين الكروي" would be a literal shape: not used.)_
- **L688** (`2.2 Materials and oxides`): **porcelain stone (瓷石)** → `حجر الخزف (瓷石)` _(Added in round 14 (records). UNESCO World Heritage, Jingdezhen, Arabic page (whc.unesco.org/ar/list/1765, via search summary, 4 November 2026): "الصيغة الثنائية … مزج الكاولين بحجر الخزف". Not حجر كورنوال (Cornish stone). Native check.)_
- **L689** (`2.2 Materials and oxides`): **synthetic ash; 土灰, 藁灰 (rice-straw ash), 柞灰 (isu ash)** → `رماد صناعي (بديل صناعي)؛ 土灰 رماد الخشب المختلط؛ 藁灰 رماد قش الأرز؛ 柞灰 رماد الإيسو (isu ash)` _(Added in round 14 (records). No source; the CJK names kept as the English gives them. Native check.)_
- **L709** (`2.3 Clay, ware and firing stages`): **leather-hard** → `جلدي القوام (الطين الجلدي)` _(Usage; native check. Tripoli 2017 calls the stage "مرحلة التجليد" (the piece "المجلَّد").)_
- **L729** (`2.4 Kilns, cones and firing`): **cone (pyrometric cone)** → `المخروط الحراري (المخروط)` _(show English. Native check. Carrefour UAE ("مخاريط … الحرارية لمراقبة حرق أفران السيراميك", retail wording); "مخاريط" also on the UAE shop's machine-translated pages; no teaching text on cones read, and Arabic Wikipedia has no article. Not a traffic or ice-cream cone.)_
- **L768** (`2.4 Kilns, cones and firing`): **stilt** → `الركيزة ذات الرؤوس (stilt)` _(Amazon's listings, via search summary ("ركائز سيراميكية (Kiln Stilts)"); native check.)_
- **L785** (`2.5 Defects and glaze fit`): **crackle** → `التشقق الزخرفي (crackle)` _(Native check. Crazing made on purpose.)_
- **L786** (`2.5 Defects and glaze fit`): **shivering** → `التقشر (shivering)` _(show English. Native check. Naboo 2024 ("التقشر (PEEL)"); Tripoli 2017, after the Egyptian textbooks, writes "التشظي (shivering)"; Tlemcen "تقشر السطح" for flaking. At rims and edges.)_
- **L787** (`2.5 Defects and glaze fit`): **crawling (crawl)** → `انحسار الطلاء` _(show English. Native check. Changed in round 7 from التكتل. Tripoli 2017 ("انحسار الطلاء «التجمع» (Crawling)", footnoting علام، "علم الخزف"، القاهرة 1964); Iraq writes "التكتل" (Babylon's title) and "الانسحاب (Crowling)" (Babylon's body).)_
- **L788** (`2.5 Defects and glaze fit`): **pinholing (pinholes)** → `الثقوب الإبرية` _(show English. Native check (one source). Changed in round 7 from الثقوب الدبوسية (no source). Tripoli 2017 ("الثقوب الإبرية (pin holes)").)_
- **L792** (`2.5 Defects and glaze fit`): **dunting** → `التصدع الحراري (dunting)` _(show English. Native check.)_
- **L793** (`2.5 Defects and glaze fit`): **leaching (leach, leachable)** → `تسرُّب المعادن (leaching)` _(show English. Native check. Changed in round 7 from رشح المعادن. Masrawy ("الرصاص يتسرب"), Zawia ("تسربه"; formally "الرصاص الذائب", "المترشحة"), Wikipedia ("رشح (كيمياء)"); the law: "انتقال" (Algeria commerce 2019, JO Algeria). Always with its noun.)_
- **L815** (`2.6 Making and applying glaze`): **specific gravity (SG)** → `الكثافة النسبية` _(show English. Wikipedia ("الكثافة النسبية وتعرف أيضاً بالوزن النوعي أو الثقل النوعي"; its "كثافة نوعية" article: "غالباً ما يفضل مصطلح الكثافة النسبية في الكتابات العلمية الحديثة"). Native check: no ceramics source read. Relative density, a ratio with no unit (1.45), not الكثافة (kg/m³). guides.density.sg: "الكثافة النسبية {value}".)_
- **L896** (`2.8 The app's own words`): **Standard (standard materials)** → `القياسية (المواد القياسية)` _("Standard" here means the built-in list; native check. Tab "القياسية ({count})".)_
- **L933** (`2.8 The app's own words`): **guide (Guides)** → `الدليل (الأدلة)` _(Native check. Every link, page title and list. The kiln's manual is "كتيّب التعليمات".)_
- **L941** (`2.8 The app's own words`): **calculator (glaze calculator)** → `الحاسبة (حاسبة الطلاء الزجاجي)` _(Native check. "الآلة الحاسبة" is the pocket calculator.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck (1A):** 2680 probable typos, 3482 frequent unknown tokens.
  - `أُبلغ` (3×, e.g. `records ar low-iron-vietnamese-white-ball-clay-19oseyy`) → suggestions: أبلغ, أنبلغ, أتبلغ
  - `أُرسل` (3×, e.g. `site ar privacy.storedResets`) → suggestions: أرسل, أنرسل, أترسل
  - `أسيتيك` (3×, e.g. `regions ar the-same-piece-is-tested-three-17q3ghz`) → suggestions: أستيك, أسيغيك, أسيتك
  - `أُلغي` (3×, e.g. `account ar passkey.cancelled`) → suggestions: ألغي, أنلغي, أتلغي
  - `أماكنها` (3×, e.g. `guides/firing/ar.md manual-kilns`) → suggestions: أحاكنها, أساكنها, أشاكنها
  - `إبطالها` (3×, e.g. `account ar tokens.keptText`) → suggestions: إبطالا, إبطالًا, إبطاليا
  - `إحداهما` (3×, e.g. `guides/making-a-glaze/ar.md buying-materials`) → suggestions: حداهما, فحداهما, جحداهما
  - `إدخالها` (3×, e.g. `recipe ar slurry.drySgEmpty`) → suggestions: إدخالا, إدخالًا, إدخاليا
  - `إصبعك` (3×, e.g. `account ar auth.passkeyHint`) → suggestions: صبعك, فصبعك, نصبعك
  - `ابتُلعت` (3×, e.g. `records ar lead-frit-about-65-lead-oxide-1r8qgke`) → suggestions: ابتلعت
  - `اختيارك` (3×, e.g. `account ar apps.confirm.saveFailed`) → suggestions: اختارك, اختيار, اختياره
  - `استُخرج` (3×, e.g. `records ar historical-a-porcelain-stone-of-the-8xaacd`) → suggestions: استخرج
  - `الأبواب` (3×, e.g. `guides/safe-mixing/ar.md habits`) → suggestions: الأكواب
  - `الأثرية` (3×, e.g. `famous-glazes/egyptian-faience ar firing.note`) → suggestions: لأثرية, فلأثرية, ولأثرية
  - `الأرض` (3×, e.g. `guides/making-a-glaze/ar.md storing`) → suggestions: لأرض, فلأرض, ولأرض
  - `الأرضيات` (3×, e.g. `guides/home-safety/ar.md lead-and-children`) → suggestions: لأرضيات, فلأرضيات, ولأرضيات
  - `الأسرع` (3×, e.g. `recipe ar checks.boronBlueFixPink`) → suggestions: لأسرع, فلأسرع, ولأسرع
  - `الأسمك` (3×, e.g. `guides/firing/ar.md kiln-sitter`) → suggestions: لأسمك, فلأسمك, ولأسمك
  - `الأصلي` (3×, e.g. `famous ar glaze.nativeName`) → suggestions: لأصلي, فلأصلي, ولأصلي
  - `الأكل` (3×, e.g. `guides/home-safety/ar.md keeping-dust-in-the-studio`) → suggestions: لأكل, فلأكل, ولأكل
