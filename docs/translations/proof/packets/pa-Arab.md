# Native-Reading Review Packet: Punjabi (Shahmukhi) (`pa-Arab`)

- **Script / Direction:** `rtl` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/pa-Arab.md`](../pa-Arab.md) (`224` `Native check` hits, `210` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `6` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/pa-Arab-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 6 minor (6 total open)
- **[MINOR]** `i18n-json:recipe:limits.bands.top#243` (`terminology`) — EN: "Cone 12 and up" — Back-translation: "Cone 12 and above" — Note: Uses 'اوپر' with a cone number (pa-Arab.md Cones rule prefers 'گرم'). Also note recipe#270 ('ورتے' = 'use' instead of 'ورتاؤ کرے' = 'behave'). — Suggested fix: `مخروط 12 تے اس توں گرم`
- **[MINOR]** `i18n-json:guides:food.category.flat#90` (`grammar`) — EN: "Pieces that cannot be filled, or no deeper than 25 mm" — Back-translation: "...or at most 25 mm [spelling: ḍonge = bowls instead of ḍonghe = deep]" — Note: Missing aspiration 'ھ' in 'ڈونگے' ('bowls') instead of 'ڈونگھے' ('deep', as correctly spelled in #129). Same spelling across guides #95, #104, #108, #109, #114–#116, #121–#126, #130–#133, #135, #142. Also minor Urdu contamination in guides: 'ہے' -> 'اے' (#44, #46, #57, #75) and 'ابھی' -> 'ہجے' (#73, #152). — Suggested fix: `اوہ ٹکڑے جو بھرے نہیں جا سکدے، یا زیادہ توں زیادہ 25 mm ڈونگھے`
- **[MINOR]** `i18n-json:regions:cooking-ware-is-tested-hot-two-1q5qa3v#537` (`safety_meaning`) — EN: "so its limits cannot be compared with the other rows or with other countries'' cooking ware." — Back-translation: "so its limits cannot be compared with the rows below or with other countries' cooking ware." — Note: 'ہیٹھلی قطاراں' means 'rows below' instead of 'the other rows' ('ہور قطاراں'). Also minor polish in regions: #512 ('کسے وی گرد' -> 'کوئی وی گرد'), #515 (Urdu 'ایک' -> 'اک'), #516 ('آدھے فلٹرنگ ماسک' -> 'فلٹرنگ ہاف ماسک'). — Suggested fix: `اس لئی اس دیاں حداں ہور قطاراں یا دوجے ملکاں دے کھانا پکان والے برتناں نال موازنہ نہیں کیتیاں جا سکدیاں۔`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`grammar`) — EN: "shade 3 is a sensible choice, darker if you see spots afterward." — Back-translation: "shade 3 is a sensible [typo: chonaṛ instead of choṇḍ] choice..." — Note: Typo 'چونڑ' -> 'چونڈ' (as in safe-mixing#829). Also minor issues in home-safety: #816 (Urdu 'اگر' -> 'جے'), #818 ('گرد ہے' -> 'گرد اے'), #819 (typo 'شروع کرین' -> 'شروع کریں'), #820 ('ول لے جان والی گرد' -> 'نال لے جان والی گرد'). — Suggested fix: `شیڈ 3 اک سمجھدار چونڈ اے، جے بعد وچ دھبے دکھن تاں ہور گہرا شیڈ۔`
- **[MINOR]** `guide:safe-mixing:habits#828` (`grammar`) — EN: "HSE's advice for potteries starts with avoiding powder and works down from there." — Back-translation: "HSE's weapon ('silāḥ' typo for 'ṣalāḥ' = advice) for potteries starts with avoiding powder..." — Note: Homophone typo 'سلاح' ('weapon') instead of 'صلاح' ('advice'). Also minor issues in safe-mixing: #832 (missing space 'بنداے' -> 'بندا اے'), #834 (extraneous 'ورگے' in 'شیڈ ورگے مختلف نیں'), #835 ('ایہ گائیڈ' -> 'ایہ رہنما' per pa-Arab.md Pitfalls). — Suggested fix: `HSE دی پاٹری لئی صلاح پاؤڈر توں بچن توں شروع ہوندی اے تے اتھوں ہیٹھاں جاندی اے۔`
- **[MINOR]** `i18n-json:records:not-classified-as-hazardous-under-ghs-docghs#498` (`grammar`) — EN: "Not classified as hazardous under GHS; dry powder may form combustible dust in air." — Back-translation: "Not classified as hazardous under GHS; dry powder may form combustible dust in air (Saraiki ݨ in 'بݨا')." — Note: Uses Saraiki letter ݨ (U+0768) in 'بݨا' instead of standard Shahmukhi 'بنا'. Other minor items in records/pa-Arab.json: #275/#276 ('Etimine USA''s' untranslated possessive), #318/#418/#424/#489 (Urdu 'ہے' -> 'اے'), #418/#421 (typo 'بہت سیاں' -> 'بہت ساریاں' & #418 'اب وی' -> 'ہجے وی'), #420 ('چاہ سکدا اے' -> 'دی لوڑ ہو سکدی اے'), #438 (Urdu 'آنکھاں' -> 'اکھاں'), #443 ('کون 13 توں تھلے' -> 'مخروط 13 توں ٹھنڈی پکائی تے'), #449/#474 (Latin 'Cone'/'cone' -> 'مخروط'), #466 (typo 'tan تو بھورے' -> 'tan توں بھورے'), #497 (signal word 'انتباہ' -> 'خبردار'). — Suggested fix: `GHS تحت خطرناک درجہ بند نہیں؛ خشک پاؤڈر ہوا وچ آتش گیر گرد بنا سکدا اے۔`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L201** (`2.1 Glaze and its chemistry`): **silica to alumina ratio** → `سلیکا تے ایلومینا دا تناسب` _(show English. No source. Native check.)_
- **L225** (`2.2 Materials and oxides`): **silica (SiO₂)** → `سلیکا` _(show English. Urdu Wikipedia: سلیکان ڈائی آکسائڈ (the oxide's article); "سلیکا" is the short form. Not silicon, not silicone. Native check.)_
- **L236** (`2.2 Materials and oxides`): **lead (PbO)** → `سیسہ` _(Urdu Wikipedia: سیسہ. The metal, never the verb or a lead (cable). Also the setting "Lead". Native check.)_
- **L350** (`2.4 Kilns, cones and firing`): **Salt, Soda, Sawdust** → `نمک، سوڈا، لکڑی دا برادہ` _("Soda" here is not Na₂O. No source. Native check.)_
- **L418** (`2.7 Health and safety`): **dust** → `گرد` _(The main long-term hazard. No Punjabi source. Native check.)_
- **L419** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `سانس وچ جانے والی کرسٹل سلیکا (RCS)` _(show English. Use the term of the local regulator; none was found. Native check.)_
- **L421** (`2.7 Health and safety`): **silicosis, COPD** → `سلیکوسس، COPD` _(A serious lung disease from silica dust. The Punjab OSH Act was linked after the silicosis deaths (search summary). No Punjabi medical term found. Native check.)_
- **L422** (`2.7 Health and safety`): **exposure limit, action level** → `نمائش دی حد، کارروائی دی سطح` _(Legal terms. Pakistan's figure is not in lib/regions/workplace.js (PK empty). Use the regulator's wording once found. Native check.)_
- **L423** (`2.7 Health and safety`): **respirator** → `ریسپیریٹر (سانس دا ماسک)` _(A mask that seals to the face. Not a ventilator (وینٹیلیٹر). No source. Native check.)_
- **L425** (`2.7 Health and safety`): **half mask, powered respirator (PAPR)** → `آدھا ماسک، پاور والا ریسپیریٹر` _(No source. Native check.)_
- **L426** (`2.7 Health and safety`): **fit test** → `فٹ ٹیسٹ` _(A check that a mask seals on a particular face. No source. Native check.)_
- **L428** (`2.7 Health and safety`): **wet cleaning (wet mop, wet-wipe), dry sweeping** → `گیلی صفائی، خشک جھاڑو` _(Sweeping dry raises dust. No source. Native check.)_
- **L430** (`2.7 Health and safety`): **make-up air** → `تازہ ہوا` _(Fresh air that replaces what a fan removes. No source. Native check.)_
- **L433** (`2.7 Health and safety`): **carbon monoxide (CO), CO alarm** → `کاربن مونو آکسائیڈ (CO)، CO الارم` _(Urdu Wikipedia: کاربن مونو آکسائیڈ. No source for the alarm. Native check.)_
- **L434** (`2.7 Health and safety`): **metal fume fever, manganism** → `دھاتی بخارات دا بخار، مینگنیزم` _(No source. Native check.)_
- **L435** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `حفاظتی ڈیٹا شیٹ (SDS)` _(Use the legal local name; none was found. Native check.)_
- **L436** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS، تصویری نشان، اشارہ لفظ، خطرے دا بیان` _(Codes are kept. The official GHS wording in Punjabi was not found. Native check.)_
- **L437** (`2.7 Health and safety`): **Not classified** → `درجہ بندی نہیں` _(Not "harmless". Native check.)_
- **L439** (`2.7 Health and safety`): **toxic, harmful** → `زہریلا، نقصان دہ` _(Two hazard levels, kept distinct. No source. Native check.)_
- **L441** (`2.7 Health and safety`): **swallow (ingestion), breathe in (inhalation)** → `نگلنا، سانس دے ذریعے اندر جانا` _(The guides prefer the plain words. No source. Native check.)_
- **L443** (`2.7 Health and safety`): **poison centre (poison line, poison control)** → `زہر دا مرکز` _(Native check. No poison line is given for PK in lib/regions/safety.js; the guides must not name one. Keep the service name as published.)_
- **L444** (`2.7 Health and safety`): **blood lead test, blood lead reference value** → `خون وچ سیسے دا ٹیسٹ، حوالہ قدر` _(No source. Native check.)_
- **L445** (`2.7 Health and safety`): **lead-free (leadless)** → `سیسے توں پاک` _(Not the same as food safe. No source. Native check.)_
- **L446** (`2.7 Health and safety`): **food safe (food-safe)** → `کھانے لئی محفوظ (food safe)` _(show English. In law: releasing less lead and cadmium than the limits in an acid test. No Pakistani food-contact rule is confirmed. Native check.)_
- **L448** (`2.7 Health and safety`): **liner glaze** → `لائنر گلیز` _(show English. A stable, usually clear or white glaze for food surfaces. No source. Native check.)_

### Ceramics, Kiln & UI Terms (173 rows; showing top 40)

- **L189** (`2.1 Glaze and its chemistry`): **glaze** → `گلیز (m.)` _(show English. Loanword, as the Urdu page and Hindi take it. TDAP describes glaze as a coloured coat after firing, in English. Native check (gender). Not روغن, not لعاب.)_
- **L190** (`2.1 Glaze and its chemistry`): **glass former** → `شیشہ بنانے والا` _(show English. No source. Native check.)_
- **L191** (`2.1 Glaze and its chemistry`): **flux** → `فلکس` _(show English. No source. Not soldering flux. Native check.)_
- **L192** (`2.1 Glaze and its chemistry`): **stabilizer** → `استحکام دینے والا` _(show English. No source. Native check.)_
- **L195** (`2.1 Glaze and its chemistry`): **alkali, alkaline** → `الکلی، الکلائن` _(No source for ceramics. Not the pH sense. Native check.)_
- **L196** (`2.1 Glaze and its chemistry`): **alkaline earths** → `الکلائن ارتھس` _(No source. Native check.)_
- **L197** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `یونٹی مالیکیولر فارمولا (UMF)` _(show English. No source. Native check.)_
- **L198** (`2.1 Glaze and its chemistry`): **Seger formula** → `Seger فارمولا` _(No source. Native check.)_
- **L199** (`2.1 Glaze and its chemistry`): **unity** → `یونٹی` _(No source. Not agreement or togetherness. Native check.)_
- **L200** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `حد دا فارمولا (ہدف دا فارمولا)` _(show English. No source. "Limit" is not a legal limit. Native check.)_
- **L202** (`2.1 Glaze and its chemistry`): **flux balance** → `فلکس دا توازن` _(No source. Native check.)_
- **L204** (`2.1 Glaze and its chemistry`): **formula (raw formula, fired)** → `فارمولا (خام فارمولا، پکا ہویا فارمولا)` _(Urdu chemistry glossary: کیمیائی صیغہ for chemical formula. No source for the raw and fired forms. Native check.)_
- **L205** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `جلن توں نقصان (LOI)` _(show English. No source. "LOI" kept. Native check.)_
- **L208** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `مساوی وزن، پکا ہویا وزن` _(No source. Native check.)_
- **L209** (`2.1 Glaze and its chemistry`): **melt (noun)** → `پگھلا ہویا گلیز` _(No source. Native check.)_
- **L210** (`2.1 Glaze and its chemistry`): **thermal expansion (expansion)** → `تھرمل پھیلاؤ` _(show English. Urdu Wikipedia: حرارتی پھیلاؤ. Punjabi form "تھرمل پھیلاؤ" is a best term. Native check.)_
- **L211** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `گاڑھا، پتلا، بہنے والا (لیزوسٹی)` _(No source. Native check.)_
- **L213** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `چمکدار، ہلکی چمک، مٹ` _(No source. Native check.)_
- **L214** (`2.1 Glaze and its chemistry`): **opaque, transparent, translucent, clear** → `اپاک، شفاف، نیم شفاف، صاف (کلیئر)` _(No source. "clear" is a glaze type, not "obvious". Native check.)_
- **L217** (`2.1 Glaze and its chemistry`): **boron blue** → `بورون نیلا` _(In quotes in the UI: keep the quotes (“بورون نیلا”). No source. Native check.)_
- **L218** (`2.1 Glaze and its chemistry`): **celadon** → `سیلاڈون` _(Also a palette name. No source. Native check.)_
- **L226** (`2.2 Materials and oxides`): **alumina (Al₂O₃)** → `ایلومینا` _(No source. Formal oxide list: "Aluminum oxide". Native check.)_
- **L227** (`2.2 Materials and oxides`): **boron (B₂O₃)** → `بورون` _(No source. Category "Boron sources". Native check.)_
- **L229** (`2.2 Materials and oxides`): **soda (Na₂O)** → `سوڈا` _(show English. Not soda ash. No source. Native check.)_
- **L231** (`2.2 Materials and oxides`): **calcium, lime (CaO)** → `کیلشیم، چونا` _("چونا" (lime) for the frit notes; "کیلشیم" for the UI. No source. Native check.)_
- **L237** (`2.2 Materials and oxides`): **iron (red iron oxide, black iron oxide)** → `لوہا (سرخ لوہے دا آکسائیڈ، کالا لوہے دا آکسائیڈ)` _("لوہا" (Punjabi for iron). No source for the oxide names. Native check.)_
- **L239** (`2.2 Materials and oxides`): **tin** → `ٹن` _(No source. Native check.)_
- **L240** (`2.2 Materials and oxides`): **sulfur** → `گندھک` _(No source. Native check.)_
- **L241** (`2.2 Materials and oxides`): **cadmium** → `کیڈمیم` _(No source. Native check.)_
- **L242** (`2.2 Materials and oxides`): **raw materials (materials)** → `خام مواد` _(No source. "Materials" is also an app page and a recipe column. Native check.)_
- **L243** (`2.2 Materials and oxides`): **feldspar (spar)** → `فیلڈ اسپار` _(show English. The name on the bag, as the Urdu page gives it. "spar" is the short form. Native check.)_
- **L246** (`2.2 Materials and oxides`): **Cornish stone (Cornwall stone, china stone)** → `کارنش سٹون` _(Three names for one material. No source. Native check.)_
- **L247** (`2.2 Materials and oxides`): **kaolin (UK: china clay)** → `کاؤلن` _(show English. "چینی مٹی" means porcelain, not kaolin. No source. Native check.)_
- **L248** (`2.2 Materials and oxides`): **calcined** → `کیلسائنڈ (پہلاں توں پکایا ہویا)` _(No source. Native check.)_
- **L249** (`2.2 Materials and oxides`): **ball clay** → `بال کلے` _(show English. "ball" is part of the name. No source. Native check.)_
- **L251** (`2.2 Materials and oxides`): **slip clay** → `سلپ کلے` _(Not slip (clay in water). No source. Native check.)_
- **L252** (`2.2 Materials and oxides`): **whiting** → `وائٹنگ` _(show English. Calcium carbonate, not the fish. No source. Native check.)_
- **L257** (`2.2 Materials and oxides`): **frit** → `فرٹ` _(show English. Also "fritted". The Urdu page's loanword; no Punjabi source. Native check.)_
- **L259** (`2.2 Materials and oxides`): **soda ash, bone ash, wood ash** → `سوڈا ایش، بون ایش، لکڑی دی راکھ` _(Only wood ash is ash. No source. Native check.)_
- **L260** (`2.2 Materials and oxides`): **sodium carbonate** → `سوڈیم کاربونیٹ` _(No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language pa-Arab` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (2):**
  - famous-glazes/bat-trang-men-ran pa-Arab firing.note: figures differ (0.2, 0.4 mm, 1200, 1300 °C vs 0.2, 0.4, 1200, 1300 °C)
  - famous-glazes/jaipur-blue-pottery pa-Arab recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
