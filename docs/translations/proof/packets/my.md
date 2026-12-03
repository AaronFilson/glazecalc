# Native-Reading Review Packet: Burmese (`my`)

- **Script / Direction:** `ltr` | **Notice:** Plain (`plainNotice: true`) | **Maturity Grade:** L3
- **Style Sheet:** [`docs/translations/my.md`](../my.md) (`60` `Native check` hits, `52` `No source` hits)
- **Mail Coverage:** 59 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `2` minor; model `gemini-4-neon-xhigh`, audited `2026-12-03`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/my-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-03`
- **Counts:** 0 critical, 0 major, 2 minor (2 total open)
- **[MINOR]** `i18n-json:records:not-classified-etimine-sds-the-natural-2x4c8l#278` (`modal_strength`) — EN: "Not classified (Etimine SDS); the natural ore contains 8–12% calcite and 6–8% clay, and CTM''s SDS notes traces of arsenic sulphides; avoid breathing the dust." — Back-translation: "Not classified (Etimine SDS); the natural ore contains 8–12% calcite and 6–8% clay, and CTM's SDS states it may contain small amounts of arsenic sulphides; avoid breathing the dust." — Note: Adds modal hedge -နိုင် ('may contain') to 'CTM's SDS notes traces of arsenic sulphides', softening an observed toxic-impurity note to mere possibility. — Suggested fix: `အန္တရာယ်အဆင့် သတ်မှတ်ထားခြင်းမရှိ (Etimine SDS)၊ သဘာဝသတ္တုရိုင်းတွင် calcite 8–12% နှင့် ရွှံ့စေး 6–8% ပါဝင်ပြီး CTM ၏ SDS တွင် arsenic sulphides သဲလွန်စပမာဏ ပါဝင်ကြောင်း ဖော်ပြထားသည်၊ အမှုန့်ကို ရှူရှိုက်ခြင်းမှ ရှောင်ကြဉ်ပါ။`
- **[MINOR]** `i18n-json:records:contains-crystalline-silica-quartz-do-not-1td5id6#331` (`terminology`) — EN: "Contains crystalline silica (quartz); do not breathe the dust. Contains some sulfur." — Back-translation: "Contains crystalline silica (quartz); do not breathe the dust. Contains a little sulfur." — Note: Renders 'some sulfur' as 'အနည်းငယ်' ('a little') instead of 'အချို့' per docs/translations/my.md line 24; minor because sulfur is not the primary inhalation hazard in this record. — Suggested fix: `ပုံဆောင်ခဲ ဆီလီကာ (ကွော့ဇ်) ပါဝင်သည်၊ အမှုန့်ကို မရှူရှိုက်ပါနှင့်။ ဆာလဖာ အချို့ ပါဝင်သည်။`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L85** (`2.1 Glaze and chemistry`): **silica to alumina ratio show English** → `ဆီလီကာနှင့် အလူမီနာ အချိုး` _(No source, Native check. {{en: silica to alumina ratio}}.)_
- **L159** (`2.4 Defects, mixing, and safety`): **glaze fit show English** → `စဉ့်နှင့်ရွှံ့စေး ကိုက်ညီမှု` _(No source, Native check. {{en: glaze fit}}.)_
- **L160** (`2.4 Defects, mixing, and safety`): **crazing show English** → `အက်ကွဲကြောင်းငယ်များဖြစ်ခြင်း (crazing)` _(No source, Native check. {{en: crazing}}.)_
- **L161** (`2.4 Defects, mixing, and safety`): **shivering show English** → `အဖတ်လိုက်ကွာခြင်း (shivering)` _(No source, Native check. {{en: shivering}}.)_
- **L162** (`2.4 Defects, mixing, and safety`): **crawling show English** → `စဉ့်ကျုံ့ကွာခြင်း (crawling)` _(No source, Native check. {{en: crawling}}.)_
- **L163** (`2.4 Defects, mixing, and safety`): **pinholing show English** → `အပ်ပေါက်ငယ်များဖြစ်ခြင်း (pinholing)` _(No source, Native check. {{en: pinholing}}.)_
- **L164** (`2.4 Defects, mixing, and safety`): **devitrification show English** → `ပုံဆောင်ခဲဖြစ်ခြင်း (devitrification)` _(No source, Native check. {{en: devitrification}}.)_
- **L165** (`2.4 Defects, mixing, and safety`): **dunting show English** → `အပူအအေးကြောင့်ကွဲခြင်း (dunting)` _(No source, Native check. {{en: dunting}}.)_
- **L166** (`2.4 Defects, mixing, and safety`): **leaching show English** → `သတ္တုဓာတ်စိမ့်ထွက်ခြင်း (leaching)` _(No source, Native check. {{en: leaching}}.)_
- **L169** (`2.4 Defects, mixing, and safety`): **thixotropy show English** → `သစ်ဆိုထရိုပီ (thixotropy)` _(No source, Native check. {{en: thixotropy}}.)_
- **L170** (`2.4 Defects, mixing, and safety`): **flocculant / deflocculant show English** → `ပျစ်စေသည့်ပစ္စည်း / ကျဲစေသည့်ပစ္စည်း` _(No source, Native check.)_
- **L171** (`2.4 Defects, mixing, and safety`): **wax resist show English** → `ဖယောင်းကာ` _(No source, Native check. {{en: wax resist}}.)_
- **L172** (`2.4 Defects, mixing, and safety`): **test tile show English** → `စမ်းသပ်အုတ်ချပ်` _(No source, Native check. {{en: test tile}}.)_
- **L173** (`2.4 Defects, mixing, and safety`): **line blend show English** → `လိုင်းရောစပ်စမ်းသပ်မှု` _(No source, Native check. {{en: line blend}}.)_
- **L174** (`2.4 Defects, mixing, and safety`): **respirable crystalline silica show English** → `ရှူရှိုက်မိနိုင်သော ပုံဆောင်ခဲ ဆီလီကာ (RCS)` _(No source, Native check. {{en: respirable crystalline silica}}.)_
- **L176** (`2.4 Defects, mixing, and safety`): **local exhaust ventilation show English** → `ဒေသအလိုက် လေစုပ်ထုတ်စနစ် (LEV)` _(No source, Native check. {{en: local exhaust ventilation}}.)_
- **L177** (`2.4 Defects, mixing, and safety`): **food safe show English** → `အစားအစာအတွက် ဘေးကင်းသော` _(Native check. {{en: food safe}}.)_
- **L178** (`2.4 Defects, mixing, and safety`): **liner glaze show English** → `အတွင်းခံစဉ့်` _(No source, Native check. {{en: liner glaze}}.)_

### Ceramics, Kiln & UI Terms (33 rows; showing top 40)

- **L76** (`2.1 Glaze and chemistry`): **glass former show English** → `ဖန်ဖြစ်ပစ္စည်း` _(No source, Native check. {{en: glass former}}.)_
- **L77** (`2.1 Glaze and chemistry`): **flux show English** → `အရည်ပျော်ကူပစ္စည်း` _(No source, Native check. {{en: flux}}.)_
- **L78** (`2.1 Glaze and chemistry`): **stabilizer show English** → `တည်ငြိမ်စေသည့်ပစ္စည်း` _(No source, Native check. {{en: stabilizer}}.)_
- **L82** (`2.1 Glaze and chemistry`): **unity molecular formula (UMF) show English** → `ယူနတီ မော်လီကျူး ဖော်မြူလာ (UMF) / ယူနတီ ဖော်မြူလာ` _(No source, Native check. Keep UMF and Seger ဖော်မြူလာ.)_
- **L83** (`2.1 Glaze and chemistry`): **unity** → `ယူနတီ (Flux စုစုပေါင်း 1 ဖြစ်အောင် ချိန်ညှိခြင်း)` _(No source, Native check.)_
- **L84** (`2.1 Glaze and chemistry`): **limit formula show English** → `ကန့်သတ်ဖော်မြူလာ / ပစ်မှတ်ဖော်မြူလာ` _(No source, Native check. {{en: limit formula}}.)_
- **L86** (`2.1 Glaze and chemistry`): **flux balance** → `အရည်ပျော်ကူ မျှခြေ` _(No source, Native check.)_
- **L87** (`2.1 Glaze and chemistry`): **oxide analysis** → `အောက်ဆိုဒ် ခွဲခြမ်းစိတ်ဖြာချက်` _(Native check.)_
- **L88** (`2.1 Glaze and chemistry`): **loss on ignition (LOI) show English** → `မီးဖုတ်ဆုံးရှုံးမှု (LOI)` _(No source, Native check. {{en: loss on ignition}}.)_
- **L91** (`2.1 Glaze and chemistry`): **equivalent weight, fired weight** → `တူညီအလေးချိန်၊ ဖုတ်ပြီး အလေးချိန်` _(No source, Native check.)_
- **L92** (`2.1 Glaze and chemistry`): **thermal expansion show English** → `အပူကြောင့် ကျယ်ပြန့်မှု` _(Native check. {{en: thermal expansion}}.)_
- **L93** (`2.1 Glaze and chemistry`): **gloss, satin, matte** → `ပြောင်လက်သော၊ စတင် (တစ်ဝက်ပြောင်)၊ မတ် (အရောင်မပြောင်)` _(No source, Native check.)_
- **L94** (`2.1 Glaze and chemistry`): **opaque, transparent, translucent, clear** → `အလင်းပိတ်၊ အလင်းဖောက်၊ အလင်းပေါက်၊ ကြည်လင်သော` _(Native check.)_
- **L118** (`2.2 Materials and oxides`): **ball clay show English** → `ဘောလ်ရွှံ့စေး` _(No source, Native check. {{en: ball clay}}.)_
- **L120** (`2.2 Materials and oxides`): **whiting show English** → `ဝှိုက်တင်း (ကယ်လ်စီယမ် ကာဗွန်နိတ်)` _(No source, Native check. {{en: whiting}}.)_
- **L122** (`2.2 Materials and oxides`): **flint show English** → `ဖလင့် (မီးခတ်ကျောက်မှုန့်)` _(No source, Native check. {{en: flint}}.)_
- **L125** (`2.2 Materials and oxides`): **colorant show English** → `အရောင်ဆိုးပစ္စည်း` _(Native check. {{en: colorant}}.)_
- **L127** (`2.2 Materials and oxides`): **opacifier** → `အလင်းပိတ်ပစ္စည်း` _(No source, Native check.)_
- **L128** (`2.2 Materials and oxides`): **suspender** → `အမှုန်ထိန်းပစ္စည်း` _(No source, Native check.)_
- **L136** (`2.3 Clay, ware, firing, and kilns`): **earthenware show English** → `အတ်သန်ဝဲ (အပူနိမ့်မြေထည်)` _(No source, Native check. {{en: earthenware}}.)_
- **L137** (`2.3 Clay, ware, firing, and kilns`): **stoneware show English** → `စတုန်းဝဲ (ကျောက်သားမြေထည်)` _(No source, Native check. {{en: stoneware}}.)_
- **L139** (`2.3 Clay, ware, firing, and kilns`): **greenware show English** → `မဖုတ်ရသေးသောအိုးထည်` _(No source, Native check. {{en: greenware}}.)_
- **L140** (`2.3 Clay, ware, firing, and kilns`): **bisque show English** → `ပထမအကြိမ်ဖုတ်ခြင်း (bisque)` _(No source, Native check. {{en: bisque}}.)_
- **L141** (`2.3 Clay, ware, firing, and kilns`): **glaze firing show English** → `စဉ့်ဖုတ်ခြင်း` _(Craft term, Native check. {{en: glaze firing}}.)_
- **L142** (`2.3 Clay, ware, firing, and kilns`): **once-firing show English** → `တစ်ကြိမ်တည်းဖုတ်ခြင်း` _(No source, Native check. {{en: once-firing}}.)_
- **L145** (`2.3 Clay, ware, firing, and kilns`): **witness cone show English** → `သက်သေကွန်း` _(No source, Native check. {{en: witness cone}}.)_
- **L146** (`2.3 Clay, ware, firing, and kilns`): **cone pack show English** → `ကွန်းအစု` _(No source, Native check. {{en: cone pack}}.)_
- **L147** (`2.3 Clay, ware, firing, and kilns`): **heatwork show English** → `အပူပမာဏလုပ်ဆောင်ချက်` _(No source, Native check. {{en: heatwork}}.)_
- **L148** (`2.3 Clay, ware, firing, and kilns`): **ramp show English, hold show English** → `အပူတက်နှုန်း (ramp)၊ အပူထိန်းချိန် (hold)` _(No source, Native check.)_
- **L149** (`2.3 Clay, ware, firing, and kilns`): **kiln sitter show English** → `မီးဖိုပိတ်ကိရိယာ (kiln sitter)` _(No source, Native check. Keep Kiln-Sitter for Dawson trademark.)_
- **L150** (`2.3 Clay, ware, firing, and kilns`): **candling show English** → `အစိုဓာတ်ခြောက်အောင် အပူနိမ့်ဖြင့် ဖုတ်ခြင်း` _(No source, Native check. {{en: candling}}.)_
- **L151** (`2.3 Clay, ware, firing, and kilns`): **quartz inversion show English** → `ကွော့ဇ် ပြောင်းလဲမှု` _(No source, Native check. {{en: quartz inversion}}.)_
- **L153** (`2.3 Clay, ware, firing, and kilns`): **drop-and-hold show English** → `အပူချပြီး ထိန်းခြင်း` _(No source, Native check. {{en: drop-and-hold}}.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** not-applicable (run `npm run proof:dicts -- --language my` to populate).
- **UI Length Warnings (1):**
  - app my unity.wildcards: UI label length 31 > 2.8x English (9)
