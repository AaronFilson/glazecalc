# Native-Reading Review Packet: Sorani Kurdish (`ckb`)

- **Script / Direction:** `rtl` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/ckb.md`](../ckb.md) (`222` `Native check` hits, `195` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `9` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/ckb-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 9 minor (9 total open)
- **[MINOR]** `i18n-json:account:secondStep.leadRecovery#2` (`register`) — EN: "Enter one of the recovery codes you saved when you turned on two-step sign-in. Each code works once." — Back-translation: "Enter (2pl) one of those the-recovery-codes that you (2sg) saved when you (2sg) turned on two-step sign-in. Each code works once." — Note: Mid-sentence shift from polite 2pl (بنووسن) to informal 2sg (پاشەکەوتت ... دوو-هەنگاوت), plus double determination (لەو کۆدەکانی -> لەو کۆدانەی). — Suggested fix: `یەکێک لەو کۆدانەی گەڕاندنەوە بنووسن کە پاشەکەوتتان کرد کاتێک چوونەژوورەوەی دوو-هەنگاوتان کردەوە. هەر کۆدێک یەک جار کار دەکات.`
- **[MINOR]** `i18n-json:guides:food.category.vnFlat#129` (`terminology`) — EN: "Shallow pieces, for holding or cooking food" — Back-translation: "Thin and flat pieces, for holding or cooking food" — Note: تەنک means 'thin(-walled)' rather than 'shallow' (کەمقووڵ); legal tableware categories distinguish pieces by depth, not wall thickness. — Suggested fix: `پارچە کەمقووڵەکان، بۆ هەڵگرتن یان لێنانی خواردن`
- **[MINOR]** `i18n-json:records:warning-ctm-sds-27-h400-h410-1ie0hx7#307` (`register`) — EN: "Warning (CTM SDS 27): H400/H410 very toxic to aquatic life with long-lasting effects; do not wash into drains." — Back-translation: "Warning (CTM SDS 27): H400/H410 very toxic to aquatic life with long-lasting effects; do not pour (2sg) into drains." — Note: Uses informal 2sg imperative مەیڕێژە instead of ckb.md polite 2pl مەیڕێژنە used throughout the rest of records/ckb.json. — Suggested fix: `ئاگادارکردنەوە (CTM SDS 27): H400/H410 زۆر ژەهراوییە بۆ ژیانی ئاوی بە کاریگەریی درێژخایەن؛ مەیڕێژنە ناو ئاوەڕۆکانەوە.`
- **[MINOR]** `i18n-json:records:contains-crystalline-silica-quartz-do-not-1h7pt9w#327` (`register`) — EN: "Contains crystalline silica (quartz); do not breathe the dust." — Back-translation: "Contains crystalline silica (quartz); do not inhale (2sg) its dust." — Note: Informal 2sg imperative هەڵمەمژە instead of polite 2pl هەڵمەمژن. — Suggested fix: `سیلیکای کریستاڵی (کوارتز) تێدایە؛ تۆزەکەی هەڵمەمژن.`
- **[MINOR]** `i18n-json:records:contains-crystalline-silica-quartz-do-not-1td5id6#331` (`register`) — EN: "Contains crystalline silica (quartz); do not breathe the dust. Contains some sulfur." — Back-translation: "Contains crystalline silica (quartz); do not inhale (2sg) its dust. Contains some sulfur." — Note: Informal 2sg imperative هەڵمەمژە instead of polite 2pl هەڵمەمژن. — Suggested fix: `سیلیکای کریستاڵی (کوارتز) تێدایە؛ تۆزەکەی هەڵمەمژن. هەندێک گۆگردی تێدایە.`
- **[MINOR]** `i18n-json:records:a-typical-analysis-from-one-supplier-g2r0r6#432` (`grammar`) — EN: "A typical analysis from one supplier in Arita: check it against your own supplier''s. Amakusa stone is graded by its iron, from 特等 (the least) to 四等, and the low-iron grades are now scarce, so grades differ. It is a rock of quartz and sericite with about 3% alkali, not a feldspar and not Cornwall stone: do not swap it for either." — Back-translation: "A typical analysis from one supplier in Arita: compare it with your own supplier's [typo خۆتاناندا]. ..." — Note: Duplicated plural suffix typo خۆتاناندا -> خۆتاندا. — Suggested fix: `شیکارییەکی ئاسایی لە یەک دابینکەر لە Arita: لەگەڵ هی دابینکەرەکەی خۆتاندا بەراوردی بکەن. بەردی Amakusa بەپێی ئاسنەکەی پۆلێن دەکرێت، لە 特等 (کەمترین) بۆ 四等، و پۆلە کەم-ئاسنەکان ئێستا دەگمەنن، بۆیە پۆلەکان جیاوازن. بەردێکی کوارتز و سێریسایتە بە نزیکەی 3% ئەلکالی، نەک فێلدسپار و نەک بەردی کۆرنواڵ: لە جیاتی هیچیان مەیگۆڕن.`
- **[MINOR]** `i18n-json:records:a-typical-analysis-from-one-supplier-1v4i4xl#433` (`grammar`) — EN: "A typical analysis from one supplier in Arita: check it against your own supplier''s. An aplite: feldspar with much free quartz, about 76% SiO₂ against about 65% in Fukushima feldspar, not a pure feldspar. Do not swap it for a potash or soda feldspar weight for weight." — Back-translation: "A typical analysis from one supplier in Arita: compare it with your own supplier's [typo خۆتاناندا]. ..." — Note: Duplicated plural suffix typo خۆتاناندا -> خۆتاندا. — Suggested fix: `شیکارییەکی ئاسایی لە یەک دابینکەر لە Arita: لەگەڵ هی دابینکەرەکەی خۆتاندا بەراوردی بکەن. ئەپلایتێک: فێلدسپار لەگەڵ کوارتزی ئازادی زۆر، نزیکەی 76% SiO₂ بەرامبەر نزیکەی 65% لە فێلدسپاری Fukushima دا، نەک فێلدسپارێکی پاک. کێش بە کێش لە جیاتی فێلدسپاری پۆتاسیۆم یان سۆدیۆم مەیگۆڕن.`
- **[MINOR]** `i18n-json:records:a-typical-analysis-from-one-supplier-1weoz6p#435` (`grammar`) — EN: "A typical analysis from one supplier in Arita: check it against your own supplier''s. A synthetic stand-in for 藁灰, the rice-straw ash that makes Japanese glazes milky; it is mostly silica. The supplier''s figures add up to 97.1%, so the 2.9% they leave out is counted here as lost on firing, with its LOI of 1.7%. A 2014 analysis by the Ibaraki industrial technology centre of another 合成藁灰 was much the same: SiO₂ 80.6%, Al₂O₃ 7.7%, CaO 2.9%, LOI 1.5%." — Back-translation: "A typical analysis from one supplier in Arita: compare it with your own supplier's [typo خۆتاناندا]. ..." — Note: Duplicated plural suffix typo خۆتاناندا -> خۆتاندا. — Suggested fix: `شیکارییەکی ئاسایی لە یەک دابینکەر لە Arita: لەگەڵ هی دابینکەرەکەی خۆتاندا بەراوردی بکەن. جێگرەوەیەکی دەستکرد بۆ 藁灰، خۆڵەمێشی کای برنج کە گڵەیزە ژاپۆنییەکان شیری دەکات؛ زۆربەی سیلیکایە. ژمارەکانی دابینکەر کۆیان دەبێتە 97.1%، بۆیە ئەو 2.9% ەی بە جێی دەهێڵن لێرەدا وەک ونبوو لە سووتاندندا هەژمار کراوە، لەگەڵ LOI ەکەی کە 1.7% ە. شیکارییەکی ساڵی 2014 لە لایەن سەنتەری تەکنەلۆجیای پیشەسازیی Ibaraki بۆ 合成藁灰 یەکی تر زۆر هاوشێوە بوو: SiO₂ 80.6%، Al₂O₃ 7.7%، CaO 2.9%، LOI 1.5%.`
- **[MINOR]** `i18n-json:records:a-typical-analysis-from-one-supplier-1nqm0fu#440` (`grammar`) — EN: "A typical analysis from one supplier in Arita: check it against your own supplier''s. A soda feldspar with much free quartz, about 79% SiO₂ and almost no potash, not a pure feldspar. Do not swap it for a soda or potash feldspar weight for weight." — Back-translation: "A typical analysis from one supplier in Arita: compare it with your own supplier's [typo خۆتاناندا]. ..." — Note: Duplicated plural suffix typo خۆتاناندا -> خۆتاندا. — Suggested fix: `شیکارییەکی ئاسایی لە یەک دابینکەر لە Arita: لەگەڵ هی دابینکەرەکەی خۆتاندا بەراوردی بکەن. فێلدسپاری سۆدیۆمێک بە کوارتزی ئازادی زۆر، نزیکەی 79% SiO₂ و بە نزیکەیی بێ پۆتاش، نەک فێلدسپارێکی پاک. کێش بە کێش لە جیاتی فێلدسپاری سۆدیۆم یان پۆتاسیۆم مەیگۆڕن.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L136** (`2.1 Glaze and its chemistry`): **silica to alumina ratio** → `ڕێژەی سیلیکا بۆ ئەلومینا` _(show English. No source. Native check.)_
- **L171** (`2.2 Materials and oxides`): **lead (PbO)** → `قوڕقوشم (PbO)` _(Keep (PbO). No source. Native check.)_
- **L188** (`2.2 Materials and oxides`): **quartz (free quartz, free silica)** → `کوارتز (کوارتزی ئازاد، سیلیکای ئازاد)` _(No source. Native check.)_
- **L341** (`2.7 Health and safety`): **respirable crystalline silica (RCS)** → `سیلیکای کریستاڵیی هەڵمژراو (RCS)` _(show English. No source. Native check.)_
- **L342** (`2.7 Health and safety`): **crystalline silica, amorphous silica, cristobalite** → `سیلیکای کریستاڵی؛ سیلیکای نامۆرف؛ کریستۆباڵایت` _(No source. Native check.)_
- **L343** (`2.7 Health and safety`): **silicosis, COPD** → `سیلیکۆزیس؛ COPD` _(Keep COPD. No source. Native check.)_
- **L344** (`2.7 Health and safety`): **exposure limit, action level** → `سنووری بەرکەوتن؛ ئاستی کردار` _(No source. Native check.)_
- **L345** (`2.7 Health and safety`): **respirator** → `دەمامکی هەناسەدان (respirator)` _(Not ئامێری هەناسەدانی نەخۆشخانە. Native check.)_
- **L347** (`2.7 Health and safety`): **half mask, powered respirator (PAPR)** → `نیودەمامک؛ دەمامکی ماتۆڕدار (PAPR)` _(No source. Native check.)_
- **L348** (`2.7 Health and safety`): **fit test** → `تاقیکردنەوەی گونجاویی دەمامک` _(No source. Native check.)_
- **L350** (`2.7 Health and safety`): **wet cleaning (wet mop, wet-wipe), dry sweeping** → `پاککردنەوەی تەڕ؛ گسکدانی وشک` _(No source. Native check.)_
- **L351** (`2.7 Health and safety`): **local exhaust ventilation (LEV)** → `هەواکێشانی ناوخۆیی (LEV)` _(show English. No source. Native check.)_
- **L352** (`2.7 Health and safety`): **make-up air** → `هەوای تازەی جێگرەوە` _(No source. Native check.)_
- **L353** (`2.7 Health and safety`): **spray booth (water-backed booth), overspray** → `ژوورۆچکەی پرژاندن؛ پرژەی زیادە` _(No source. Native check.)_
- **L354** (`2.7 Health and safety`): **fumes (kiln fumes)** → `دووکەڵ و هەڵمی فڕن` _(No source. Native check.)_
- **L355** (`2.7 Health and safety`): **carbon monoxide (CO), CO alarm** → `یەکئۆکسایدی کاربۆن (CO)؛ زەنگی CO` _(No source. Native check.)_
- **L356** (`2.7 Health and safety`): **metal fume fever, manganism** → `تای هەڵمی کانزا؛ ژەهراویبوون بە مەنگەنیز` _(No source. Native check.)_
- **L357** (`2.7 Health and safety`): **safety data sheet (SDS; older: MSDS)** → `پەڕەی زانیاریی سەلامەتی (SDS)` _(No source. Native check.)_
- **L358** (`2.7 Health and safety`): **GHS, pictogram, signal word, hazard statement** → `GHS؛ نیشانەی مەترسی؛ وشەی ئاگادارکردنەوە؛ ڕاگەیاندنی مەترسی` _(No source. Native check.)_
- **L359** (`2.7 Health and safety`): **Not classified** → `پۆلێن نەکراوە` _(No source. Native check.)_
- **L362** (`2.7 Health and safety`): **soluble, insoluble, slightly soluble** → `تواوە؛ نەتواوە؛ کەم تواوە` _(No source. Native check.)_
- **L363** (`2.7 Health and safety`): **swallow (ingestion), breathe in (inhalation)** → `قووتدان؛ هەڵمژین` _(No source. Native check.)_
- **L364** (`2.7 Health and safety`): **acute, chronic** → `توند (کوتوپڕ)؛ درێژخایەن` _(No source. Native check.)_
- **L366** (`2.7 Health and safety`): **blood lead test, blood lead reference value** → `پشکنینی قوڕقوشم لە خوێندا؛ بەهای سەرچاوەی قوڕقوشم` _(No source. Native check.)_
- **L367** (`2.7 Health and safety`): **lead-free (leadless)** → `بێ قوڕقوشم` _(No source. Native check.)_

### Ceramics, Kiln & UI Terms (182 rows; showing top 40)

- **L126** (`2.1 Glaze and its chemistry`): **glaze** → `گڵەیز (شووشەبەند)` _(show English. Sorani craft («گڵەیز»). Native check.)_
- **L127** (`2.1 Glaze and its chemistry`): **glass former** → `دروستکەری شووشە (glass former)` _(show English. No source. Native check.)_
- **L128** (`2.1 Glaze and its chemistry`): **flux** → `توانەوەدەر (flux)` _(show English. No source. Native check.)_
- **L129** (`2.1 Glaze and its chemistry`): **stabilizer** → `جێگیرکەر (stabilizer)` _(show English. No source. Native check.)_
- **L130** (`2.1 Glaze and its chemistry`): **oxide** → `ئۆکساید` _(Standard Kurdish chemistry. Native check.)_
- **L132** (`2.1 Glaze and its chemistry`): **alkali, alkaline** → `ئەلکالی؛ ئەلکالینی` _(No source. Native check.)_
- **L133** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF)** → `فۆرمولای یەکێتی (UMF / سێگەر)` _(show English. No source. Native check.)_
- **L134** (`2.1 Glaze and its chemistry`): **unity** → `یەکێتی` _(No source. Native check.)_
- **L135** (`2.1 Glaze and its chemistry`): **limit formula (target formula)** → `فۆرمولای سنوور (فۆرمولای ئامانج)` _(show English. No source; not a legal limit. Native check.)_
- **L137** (`2.1 Glaze and its chemistry`): **flux balance** → `هاوسەنگیی توانەوەدەرەکان` _(No source. Native check.)_
- **L138** (`2.1 Glaze and its chemistry`): **oxide analysis (analysis, chemical analysis)** → `شیکاریی ئۆکسایدەکان (شیکاریی کیمیایی)` _(No source. Native check.)_
- **L139** (`2.1 Glaze and its chemistry`): **formula (raw formula, fired)** → `فۆرمولا (فۆرمولای خاو، فۆرمولای سووتاو)` _(No source. Native check.)_
- **L140** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI)** → `ونبوون لە سووتاندندا (LOI)` _(show English. No source. Native check.)_
- **L142** (`2.1 Glaze and its chemistry`): **molecular weight** → `کێشی مۆلیکیولی` _(No source. Native check.)_
- **L143** (`2.1 Glaze and its chemistry`): **equivalent weight, fired weight** → `کێشی هاوتا؛ کێشی دوای سووتاندن` _(No source. Native check.)_
- **L144** (`2.1 Glaze and its chemistry`): **melt (noun)** → `تواوە` _(No source. Native check.)_
- **L145** (`2.1 Glaze and its chemistry`): **thermal expansion (expansion)** → `کشانی گەرمی (thermal expansion)` _(show English. No source. Native check.)_
- **L146** (`2.1 Glaze and its chemistry`): **stiff, fluid, runny (viscosity)** → `خەست؛ ڕەوان؛ شل (لێکچوون / ویسکۆزیتی)` _(No source. Native check.)_
- **L148** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `بریقەدار؛ ساتن؛ مات (بێ بریقە)` _(No source. Native check.)_
- **L149** (`2.1 Glaze and its chemistry`): **opaque, transparent, translucent, clear** → `لێڵ (ناڕوون)؛ ڕوون؛ نیمچەڕوون؛ ڕوونی بێ ڕەنگ` _(No source. Native check.)_
- **L150** (`2.1 Glaze and its chemistry`): **stable, durable** → `جێگیر؛ بەردەوام (خۆڕاگر)` _(No source. Native check.)_
- **L151** (`2.1 Glaze and its chemistry`): **crystals, crystalline** → `کریستاڵ؛ کریستاڵی` _(No source. Native check.)_
- **L152** (`2.1 Glaze and its chemistry`): **boron blue** → `«شینی بۆرۆن»` _(Keep quotes. No source. Native check.)_
- **L153** (`2.1 Glaze and its chemistry`): **celadon** → `سێلادۆن (celadon)` _(No source. Native check.)_
- **L161** (`2.2 Materials and oxides`): **alumina (Al₂O₃)** → `ئەلومینا (Al₂O₃)` _(No source. Native check.)_
- **L162** (`2.2 Materials and oxides`): **boron (B₂O₃)** → `بۆرۆن (B₂O₃)` _(No source. Native check.)_
- **L163** (`2.2 Materials and oxides`): **potash (K₂O)** → `پۆتاش (ئۆکسایدی پۆتاسیۆم، K₂O)` _(show English. No source. Native check.)_
- **L164** (`2.2 Materials and oxides`): **soda (Na₂O)** → `سۆدا (ئۆکسایدی سۆدیۆم، Na₂O)` _(show English. No source. Native check.)_
- **L165** (`2.2 Materials and oxides`): **lithium (Li₂O)** → `لیسیۆم (Li₂O)` _(No source. Native check.)_
- **L166** (`2.2 Materials and oxides`): **calcium, lime (CaO)** → `کالیسیۆم؛ ئۆکسایدی کالیسیۆم (CaO)` _(Avoid «قسڵ» alone for CaO. Native check.)_
- **L167** (`2.2 Materials and oxides`): **magnesium, magnesia (MgO)** → `مەگنیسیۆم؛ مەگنیزیا (MgO)` _(No source. Native check.)_
- **L168** (`2.2 Materials and oxides`): **barium (BaO), barium carbonate** → `باریۆم (BaO)؛ باریۆم کاربۆنەیت` _(No source. Native check.)_
- **L169** (`2.2 Materials and oxides`): **strontium (SrO)** → `سترۆنشیۆم (SrO)` _(No source. Native check.)_
- **L170** (`2.2 Materials and oxides`): **zinc (ZnO), zinc oxide** → `زینک (ZnO)؛ ئۆکسایدی زینک` _(No source. Native check.)_
- **L172** (`2.2 Materials and oxides`): **iron (red iron oxide, black iron oxide)** → `ئاسن (ئۆکسایدی ئاسنی سوور، ئۆکسایدی ئاسنی ڕەش)` _(No source. Native check.)_
- **L173** (`2.2 Materials and oxides`): **titanium, titania (TiO₂)** → `تیتانیۆم؛ تیتانیا (TiO₂)` _(No source. Native check.)_
- **L174** (`2.2 Materials and oxides`): **raw materials (materials)** → `ماددە خاوەکان (ماددەکان)` _(No source. Native check.)_
- **L175** (`2.2 Materials and oxides`): **feldspar (spar)** → `فێلدسپار` _(show English. No source. Native check.)_
- **L176** (`2.2 Materials and oxides`): **potash feldspar, soda feldspar** → `فێلدسپاری پۆتاسیۆم؛ فێلدسپاری سۆدیۆم` _(No source. Native check.)_
- **L177** (`2.2 Materials and oxides`): **nepheline syenite** → `نێفێلین سایەنایت` _(show English. No source. Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language ckb` to populate).
- **Famous-Glaze Non-Safety Numeric Warnings (2):**
  - famous-glazes/bat-trang-men-ran ckb firing.note: figures differ (0.2, 0.4 mm, 1200, 1300 °C vs 0.2, 0.4, 1200, 1300 °C)
  - famous-glazes/jaipur-blue-pottery ckb recipe.note: figures differ (1 kg, 17 kg, 2 kg, 21 kg, 7 kg vs 1, 17, 2, 21, 7)
