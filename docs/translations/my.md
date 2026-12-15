# မြန်မာဘာသာ: style sheet and glossary

For translating Glazecalc into **Burmese (`my`, Myanmar script)** in standard formal written Myanmar (`မြန်မာဘာသာ`, `dir: 'ltr'`, Unicode **NFC**), written for potters in Myanmar (`MM`). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every `my` message, email, and guide follows this page so that a potter meets one Burmese word for one concept across the entire app.

**Notice: `plainNotice: true`.** Burmese (`my`) is a `plainNotice` language (`docs/round-17-prep.md`). Machine and AI translation of Burmese ceramic chemistry and regulatory text has less published verification than European or East Asian languages, so the notice stays plain, links directly to the English page, and keeps a short reminder visible at the top of every page once dismissed. Keep every technical prose bridge clear and never shorten the notice strings.

**What the sources could and could not give.** Myanmar has long-standing traditional glazed-ware and pottery centers (such as Twante, Sagaing, Kyaukmyaung, and Bagan) with established craft and kiln terms (`စဉ့်`, `စဉ့်ရည်`, `စဉ့်ထည်`, `ရွှံ့စေး`, `မီးဖို`, `မြေအိုး`). Modern industrial and university ceramic/chemistry materials provide basic oxide and mineral loanwords (`ကေအိုလင်`, `ဆီလီကာ`, `အလူမီနာ`, `ဖယ်လ်စပါး`, `သတ္တုအောက်ဆိုဒ်များ`). However, online Burmese sources for studio glaze stoichiometry, the unity molecular formula (UMF / Seger formula), pyrometric cone charts, kiln-sitter mechanics, and GHS/respirator nomenclature were not found during Round 17 scoping (`docs/round-17-prep.md`, `docs/round-17-regions.md`). Accordingly:

- Established craft terms and basic oxides are used directly.
- Unverified technical chemistry, defect, kiln-controller, UI, and mail choices are bridged cleanly via English (`{{en: ...}}` in guides and `<en>...</en>` in tagged UI messages where helpful) and marked **`Native check`** / **`No source`** below.
- **Region (`MM`):** `docs/round-17-regions.md` (Section 4) verifies Myanmar emergency numbers **`192`** (Ambulance / Medical), **`191`** (Fire & Rescue), and **`199`** (Police), with no confirmed national public poison hotline (`poison: []`), no numeric silica OEL table, and no published ceramic Pb/Cd food-contact migration table (`shops: []`). Currency is Myanmar Kyat (`MMK`, **0** decimal digits in CLDR: `1,235 K`).

## 1. Style sheet

### Register and address

- **Formal written Burmese** (စာဟန် — standard formal written style using `-သည်`, `-မည်`, `-ပါ`, `-နိုင်သည်`, `-ရမည်`), clear and plain, matching software localization conventions. Avoid colloquial spoken particles (`တယ်`, `မယ်`, `နော်`, `ဗျာ`, `ရှင့်`) and gendered pronouns.
- **Second person:** **သင်** / **သင့်** where needed (dropped naturally when clear from context). Imperatives in buttons and instructions use polite `-ပါ` forms (`သိမ်းဆည်းပါ`, `ရွေးချယ်ပါ`, `ဖယ်ရှားပါ`).
- **Safety modal verbs (never soften or strengthen):**
  - "must" -> **…ရမည်** / **မဖြစ်မနေ …ရမည်**
  - "must not" / "never" -> **…မပြုလုပ်ရ** / **လုံးဝ …မပြုလုပ်ရ** (for "never")
  - "should" -> **…သင့်သည်**; "should not" -> **…မသင့်ပါ**
  - "may" (possibility / hazard) -> **…နိုင်သည်**; "may" (permission) -> **…နိုင်ပါသည်**
  - "some" (e.g. "may contain some fine quartz") -> **အချို့** (never soften to "a little" / `အနည်းငယ်`)

### Script, normalization, and joiners

- **Script:** Myanmar script (`U+1000–U+109F`), Unicode **NFC** (`text.normalize('NFC') === text`).
- **No stray zero-width characters:** NEVER leave **`U+200B`** (ZWSP), **`U+200C`** (ZWNJ), or **`U+200D`** (ZWJ) in any `.json` or `.md` translation file (`scripts/i18n-check.mjs` rejects stray joiners).
- **Spacing:** Burmese does not separate every word with spaces; place spaces between phrases/clauses and around Latin text, numbers, placeholders, and units (`100 g`, `1222 °C`, `{name}`) for clean readability and wrapping.
- **Punctuation:**
  - Sentence end: Myanmar full stop **`။`** (`U+104B`) ends declarative sentences (no space before `။`; one space after if another sentence follows). Question mark `?` and exclamation mark `!` stay Latin where English uses them. Headings, button labels, and list fragment items omit trailing `။` where English omits `.`.
  - Clause separator: Myanmar comma-pause **`၊`** (`U+104A`). ASCII `,` is used ONLY as a thousands separator inside numbers (`12,500`).
  - Colon: `:` (no space before it in field labels, e.g., `အမည်:`).
  - Ranges: en dash `–` (`06–04`, `10–60%`).
  - Quotes: `“…”` or `"..."` matching English.

### Numbers, digits, units, and dates (`textDigits: true`)

- **CRITICAL — ASCII digits only in sources:** In all 21 `.json` and `.md` translation files, ALWAYS write **ASCII digits `0–9`** and **ASCII decimal point `.`** (`1.5`, `12,500 g`, `1222 °C`, `20:00`, `5%`). NEVER write Myanmar digits (`၀–၉`, `U+1040–U+1049`) inside `.json` or `.md` sources — `checkDigits` rejects non-ASCII digits. At runtime, `DIGITS.my` + `textDigits: true` automatically convert numbers and digits in prose to Myanmar script (`၁.၅`, `၁၂,၅၀၀ g`, `၁၂၂၂ °C`, `၂၀:၀၀`, `၅%`) unless the user chooses Western `0–9` in Settings.
- **Only this documentation file (`docs/translations/my.md`)** may show Myanmar script digits (`၀–၉`) as illustrative examples.
- **Units and formulas:** Keep ALL international Latin unit symbols (`g`, `kg`, `mg`, `µg`, `mL`, `ml`, `L`, `mm`, `cm`, `m³`, `°C`, `°F`, `°Bé`, `°C/h`, `°F/h`, `%`, `ppm`, `kWh`, `µg/dL`, `µg/mL`, `mg/m³`, `µm`), oxide formulas (`SiO₂`, `Al₂O₃`, `B₂O₃`, `K₂O`, `Na₂O`, `Li₂O`, `CaO`, `MgO`, `BaO`, `SrO`, `ZnO`, `PbO`, `Fe₂O₃`, `TiO₂`, `CoO`, `CuO`, `MnO₂`, `Cr₂O₃`, `SnO₂`, `ZrO₂`, `ZrSiO₄`, etc.), and `{{SG 1.45}}` / `{{2232 °F; 1222 °C}}` verbatim.
- **Inches and feet:** Translate as **လက်မ** (inch/inches) and **ပေ** (foot/feet), keeping the metric equivalent in brackets as in English: `12 လက်မ (30 cm)`.
- **Dates & clock times:** Gregorian calendar (`2026 အောက်တိုဘာ 14` or `14 အောက်တိုဘာ 2026`; never Burmese Era `ME` years), 24-hour clock (`20:00`, `08:00 မှ 17:00 အထိ`).
- **Numbers written as words in English** ("two coats", "three tiles", "one number hotter") stay words in Burmese (`နှစ်ထပ်`, `အုတ်ချပ်သုံးချပ်`, `တစ်နံပါတ် ပိုပူသော`).

### Plural forms

CLDR `Intl.PluralRules('my')` has **one category only: `other`**.

- Write `{count, plural, other {...}}` ONLY. Do NOT include a `one` branch.
- Keep `=0 {...}` ONLY where English explicitly has `=0 {...}`.
- Burmese classifiers (`ခု`, `မျိုး`, `ချပ်`, `ကြိမ်`, `ထပ်`, `ရက်`, `နာရီ`, `မိနစ်`, `လုံး`) follow `#` where natural.

### Guide titles (exact match across all 22 files)

| Key                        | English                                   | Burmese (`my`)                     | Status       |
| -------------------------- | ----------------------------------------- | ---------------------------------- | ------------ |
| `glazingBasics`            | Glazing from first principles             | အခြေခံမူများမှ စဉ့်သုတ်ခြင်း               | Native check |
| `makingAGlaze`             | How to make a glaze                       | စဉ့်ရည်ပြုလုပ်နည်း                        | Native check |
| `safeMixing`               | Safe mixing and ventilation               | ဘေးကင်းစွာ ရောစပ်ခြင်းနှင့် လေဝင်လေထွက်      | Native check |
| `homeSafety`               | Don't poison your family                  | သင့်မိသားစုကို အဆိပ်မသင့်စေပါနှင့်              | Native check |
| `firing`                   | Firing a basic kiln                       | အခြေခံ မီးဖို ဖုတ်နည်း                    | Native check |
| `teachingGlazeCalculation` | Teaching glaze calculation                | စဉ့်တွက်ချက်မှု သင်ကြားခြင်း                | Native check |
| `learnWithJohnBritt`       | Learn with John Britt's free glaze course | John Britt ၏ အခမဲ့ စဉ့်သင်တန်းဖြင့် လေ့လာပါ | Native check |

## 2. Glossary

All rows marked **No source** / **Native check** should be reviewed by a Myanmar-speaking studio potter.

### 2.1 Glaze and chemistry

| English                                        | `my`                                          | Notes                                                                   |
| ---------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------- |
| glaze **show English**                         | စဉ့် / စဉ့်ရည်                                     | Attested craft term (`စဉ့်` glaze, `စဉ့်ရည်` liquid glaze). `{{en: glaze}}`. |
| glass former **show English**                  | ဖန်ဖြစ်ပစ္စည်း                                    | No source, Native check. `{{en: glass former}}`.                        |
| flux **show English**                          | အရည်ပျော်ကူပစ္စည်း                                 | No source, Native check. `{{en: flux}}`.                                |
| stabilizer **show English**                    | တည်ငြိမ်စေသည့်ပစ္စည်း                                | No source, Native check. `{{en: stabilizer}}`.                          |
| oxide                                          | အောက်ဆိုဒ်                                        | Attested science loanword.                                              |
| R₂O and RO                                     | R₂O နှင့် RO                                     | Symbols kept verbatim.                                                  |
| alkali, alkaline                               | အယ်လ်ကာလီ                                        | Chemistry loanword.                                                     |
| unity molecular formula (UMF) **show English** | ယူနတီ မော်လီကျူး ဖော်မြူလာ (UMF) / ယူနတီ ဖော်မြူလာ       | No source, Native check. Keep `UMF` and `Seger ဖော်မြူလာ`.                |
| unity                                          | ယူနတီ (Flux စုစုပေါင်း 1 ဖြစ်အောင် ချိန်ညှိခြင်း)         | No source, Native check.                                                |
| limit formula **show English**                 | ကန့်သတ်ဖော်မြူလာ / ပစ်မှတ်ဖော်မြူလာ                     | No source, Native check. `{{en: limit formula}}`.                       |
| silica to alumina ratio **show English**       | ဆီလီကာနှင့် အလူမီနာ အချိုး                             | No source, Native check. `{{en: silica to alumina ratio}}`.             |
| flux balance                                   | အရည်ပျော်ကူ မျှခြေ                                | No source, Native check.                                                |
| oxide analysis                                 | အောက်ဆိုဒ် ခွဲခြမ်းစိတ်ဖြာချက်                          | Native check.                                                           |
| loss on ignition (LOI) **show English**        | မီးဖုတ်ဆုံးရှုံးမှု (LOI)                               | No source, Native check. `{{en: loss on ignition}}`.                    |
| mole                                           | မိုးလ်                                           | Science loanword (`mol`).                                               |
| molecular weight                               | မော်လီကျူး အလေးချိန်                               | Science term.                                                           |
| equivalent weight, fired weight                | တူညီအလေးချိန်၊ ဖုတ်ပြီး အလေးချိန်                      | No source, Native check.                                                |
| thermal expansion **show English**             | အပူကြောင့် ကျယ်ပြန့်မှု                               | Native check. `{{en: thermal expansion}}`.                              |
| gloss, satin, matte                            | ပြောင်လက်သော၊ စတင် (တစ်ဝက်ပြောင်)၊ မတ် (အရောင်မပြောင်) | No source, Native check.                                                |
| opaque, transparent, translucent, clear        | အလင်းပိတ်၊ အလင်းဖောက်၊ အလင်းပေါက်၊ ကြည်လင်သော          | Native check.                                                           |
| celadon, tenmoku                               | ဆယ်လာဒွန် (celadon)၊ တန်မိုကု (tenmoku)              | Loanwords.                                                              |

### 2.2 Materials and oxides

| English                            | `my`                  | Notes                                             |
| ---------------------------------- | --------------------- | ------------------------------------------------- |
| silica (SiO₂) **show English**     | ဆီလီကာ                  | Attested. `{{en: silica}}`.                       |
| alumina (Al₂O₃)                    | အလူမီနာ                 | Attested.                                         |
| boron (B₂O₃)                       | ဘိုရွန်                   | Chemistry loanword.                               |
| potash (K₂O) **show English**      | ပိုတက်ရှ်                  | Loanword. `{{en: potash}}`.                       |
| soda (Na₂O) **show English**       | ဆိုဒါ                   | Loanword. `{{en: soda}}`.                         |
| lithium (Li₂O)                     | လီသီယမ်                  | Loanword.                                         |
| calcium (CaO), lime                | ကယ်လ်စီယမ်၊ ထုံး            | Loanword / craft word.                            |
| magnesium, magnesia (MgO)          | မဂ္ဂနီစီယမ်၊ မဂ္ဂနီးရှား     | Loanword.                                         |
| barium (BaO), strontium (SrO)      | ဘေရီယမ်၊ စထရွန်တီယမ်        | Loanwords.                                        |
| zinc (ZnO)                         | ဇင့် (သွပ်)               | Loanword + everyday word.                         |
| lead (PbO)                         | ခဲ (PbO)               | Keep `(PbO)` or `(lead)` clear vs ခဲတံ (pencil).    |
| iron (Fe₂O₃)                       | သံ (သံအောက်ဆိုဒ်)           | Standard.                                         |
| titanium (TiO₂)                    | တိုက်တေနီယမ်               | Loanword.                                         |
| raw materials                      | ကုန်ကြမ်းပစ္စည်းများ       | Standard.                                         |
| feldspar **show English**          | ဖယ်လ်စပါး               | Attested. `{{en: feldspar}}`.                     |
| nepheline syenite **show English** | နက်ဖလင်း ဆိုင်ယာနိုက်         | Loanword, No source. `{{en: nepheline syenite}}`. |
| kaolin **show English**            | ကေအိုလင် (ကြွေစေး)        | Attested. `{{en: kaolin}}`.                       |
| ball clay **show English**         | ဘောလ်ရွှံ့စေး              | No source, Native check. `{{en: ball clay}}`.     |
| bentonite                          | ဘန်တိုနိုက်                 | Loanword.                                         |
| whiting **show English**           | ဝှိုက်တင်း (ကယ်လ်စီယမ် ကာဗွန်နိတ်) | No source, Native check. `{{en: whiting}}`.       |
| dolomite, talc, wollastonite       | ဒိုလိုမိုက်၊ တဲလ်ခ်၊ ဝေါလက်စတိုနိုက်  | Loanwords.                                        |
| flint **show English**             | ဖလင့် (မီးခတ်ကျောက်မှုန့်)     | No source, Native check. `{{en: flint}}`.         |
| quartz                             | ကွော့ဇ် (သလင်းကျောက်)      | Attested mineral term.                            |
| frit **show English**              | ဖရစ်                   | Loanword, No source. `{{en: frit}}`.              |
| colorant **show English**          | အရောင်ဆိုးပစ္စည်း          | Native check. `{{en: colorant}}`.                 |
| stain **show English**             | စတိန်း (စက်ရုံထုတ် အရောင်မှုန့်)  | Loanword, No source. `{{en: stain}}`.             |
| opacifier                          | အလင်းပိတ်ပစ္စည်း           | No source, Native check.                          |
| suspender                          | အမှုန်ထိန်းပစ္စည်း           | No source, Native check.                          |

### 2.3 Clay, ware, firing, and kilns

| English                                                | `my`                            | Notes                                                             |
| ------------------------------------------------------ | ------------------------------- | ----------------------------------------------------------------- |
| clay, clay body **show English**                       | ရွှံ့စေး၊ ရွှံ့စေးကိုယ်ထည်                  | Attested (`ရွှံ့စေး`). `{{en: clay body}}`.                           |
| ware, pot, piece                                       | အိုးထည်၊ အိုး၊ အထည်                   | Attested craft terms.                                             |
| earthenware **show English**                           | အတ်သန်ဝဲ (အပူနိမ့်မြေထည်)               | No source, Native check. `{{en: earthenware}}`.                   |
| stoneware **show English**                             | စတုန်းဝဲ (ကျောက်သားမြေထည်)           | No source, Native check. `{{en: stoneware}}`.                     |
| porcelain                                              | ကြွေထည်                           | Attested.                                                         |
| greenware **show English**                             | မဖုတ်ရသေးသောအိုးထည်                  | No source, Native check. `{{en: greenware}}`.                     |
| bisque **show English**                                | ပထမအကြိမ်ဖုတ်ခြင်း (bisque)          | No source, Native check. `{{en: bisque}}`.                        |
| glaze firing **show English**                          | စဉ့်ဖုတ်ခြင်း                        | Craft term, Native check. `{{en: glaze firing}}`.                 |
| once-firing **show English**                           | တစ်ကြိမ်တည်းဖုတ်ခြင်း                  | No source, Native check. `{{en: once-firing}}`.                   |
| kiln, electric kiln, gas kiln                          | မီးဖို၊ လျှပ်စစ်မီးဖို၊ ဓာတ်ငွေ့မီးဖို         | Attested (`မီးဖို`).                                                 |
| cone **show English**                                  | ကွန်း (အပူတိုင်းကွန်း)                  | Loanword, No source. `{{en: cone}}`.                              |
| witness cone **show English**                          | သက်သေကွန်း                         | No source, Native check. `{{en: witness cone}}`.                  |
| cone pack **show English**                             | ကွန်းအစု                           | No source, Native check. `{{en: cone pack}}`.                     |
| heatwork **show English**                              | အပူပမာဏလုပ်ဆောင်ချက်                 | No source, Native check. `{{en: heatwork}}`.                      |
| ramp **show English**, hold **show English**           | အပူတက်နှုန်း (ramp)၊ အပူထိန်းချိန် (hold) | No source, Native check.                                          |
| kiln sitter **show English**                           | မီးဖိုပိတ်ကိရိယာ (kiln sitter)         | No source, Native check. Keep `Kiln-Sitter` for Dawson trademark. |
| candling **show English**                              | အစိုဓာတ်ခြောက်အောင် အပူနိမ့်ဖြင့် ဖုတ်ခြင်း   | No source, Native check. `{{en: candling}}`.                      |
| quartz inversion **show English**                      | ကွော့ဇ် ပြောင်းလဲမှု                   | No source, Native check. `{{en: quartz inversion}}`.              |
| oxidation **show English**, reduction **show English** | အောက်ဆီဒေးရှင်း၊ ရီဒက်ရှင်း             | Loanwords, No source.                                             |
| drop-and-hold **show English**                         | အပူချပြီး ထိန်းခြင်း                 | No source, Native check. `{{en: drop-and-hold}}`.                 |

### 2.4 Defects, mixing, and safety

| English                                        | `my`                             | Notes                                                             |
| ---------------------------------------------- | -------------------------------- | ----------------------------------------------------------------- |
| glaze fit **show English**                     | စဉ့်နှင့်ရွှံ့စေး ကိုက်ညီမှု                    | No source, Native check. `{{en: glaze fit}}`.                     |
| crazing **show English**                       | အက်ကွဲကြောင်းငယ်များဖြစ်ခြင်း (crazing) | No source, Native check. `{{en: crazing}}`.                       |
| shivering **show English**                     | အဖတ်လိုက်ကွာခြင်း (shivering)          | No source, Native check. `{{en: shivering}}`.                     |
| crawling **show English**                      | စဉ့်ကျုံ့ကွာခြင်း (crawling)            | No source, Native check. `{{en: crawling}}`.                      |
| pinholing **show English**                     | အပ်ပေါက်ငယ်များဖြစ်ခြင်း (pinholing)  | No source, Native check. `{{en: pinholing}}`.                     |
| devitrification **show English**               | ပုံဆောင်ခဲဖြစ်ခြင်း (devitrification)  | No source, Native check. `{{en: devitrification}}`.               |
| dunting **show English**                       | အပူအအေးကြောင့်ကွဲခြင်း (dunting)       | No source, Native check. `{{en: dunting}}`.                       |
| leaching **show English**                      | သတ္တုဓာတ်စိမ့်ထွက်ခြင်း (leaching)        | No source, Native check. `{{en: leaching}}`.                      |
| slurry **show English**                        | စဉ့်ရည်                             | Craft term, `{{en: slurry}}`.                                     |
| specific gravity **show English**              | သီးခြားသိပ်သည်းဆ (SG)                | Science term, `{{en: specific gravity}}`.                         |
| thixotropy **show English**                    | သစ်ဆိုထရိုပီ (thixotropy)              | No source, Native check. `{{en: thixotropy}}`.                    |
| flocculant / deflocculant **show English**     | ပျစ်စေသည့်ပစ္စည်း / ကျဲစေသည့်ပစ္စည်း       | No source, Native check.                                          |
| wax resist **show English**                    | ဖယောင်းကာ                         | No source, Native check. `{{en: wax resist}}`.                    |
| test tile **show English**                     | စမ်းသပ်အုတ်ချပ်                       | No source, Native check. `{{en: test tile}}`.                     |
| line blend **show English**                    | လိုင်းရောစပ်စမ်းသပ်မှု                   | No source, Native check. `{{en: line blend}}`.                    |
| respirable crystalline silica **show English** | ရှူရှိုက်မိနိုင်သော ပုံဆောင်ခဲ ဆီလီကာ (RCS)      | No source, Native check. `{{en: respirable crystalline silica}}`. |
| respirator                                     | အသက်ရှူကာကွယ်မျက်နှာဖုံး (respirator)     | Keep `N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3` verbatim.          |
| local exhaust ventilation **show English**     | ဒေသအလိုက် လေစုပ်ထုတ်စနစ် (LEV)           | No source, Native check. `{{en: local exhaust ventilation}}`.     |
| food safe **show English**                     | အစားအစာအတွက် ဘေးကင်းသော             | Native check. `{{en: food safe}}`.                                |
| liner glaze **show English**                   | အတွင်းခံစဉ့်                          | No source, Native check. `{{en: liner glaze}}`.                   |

### 2.5 Pitfalls

- **ခဲ (`lead` Pb) vs ခဲတံ (`pencil`):** Always clarify `ခဲ (lead, Pb)` in safety warnings and first mentions so it is never confused with a pencil (`ခဲတံ` / `အောက်ခံဆေးခဲတံ` -> `အောက်ခံဆေးတံ (underglaze pencil)`).
- **ဆီလီကာ (`silica`, SiO₂) vs ဆီလီကွန် (`silicon`) vs ဆီလီကုန်း (`silicone`):** Keep `ဆီလီကာ` strictly for SiO₂.
- **မီးဖို (`kiln`) vs မီးဖိုချောင် (`kitchen`):** `မီးဖို` is kiln/furnace; keep `မီးဖိုချောင်` clearly distinct for kitchen.
- **No `one` plural branch:** `Intl.PluralRules('my')` has `other` only.
- **No Myanmar digits `၀–၉` in `.json`/`.md`:** Always write ASCII `0–9` and `.`.

## Clay labels (2026-12)

| English                                    | မြန်မာဘာသာ                              | Note                                                                                                                    |
| ------------------------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| terra cotta, red earthenware               | မြေနီထည်; အနီရောင် အတ်သန်ဝဲ                   | Body class; terra cotta as the clay guide's table. Native check.                                                        |
| white earthenware                          | အဖြူရောင် အတ်သန်ဝဲ                          | Body class, as the clay guide's table.                                                                                  |
| flameware                                  | မီးခံအိုးခွက်                                | Body class, as records/my.json. မီးခံ is also fire clay and refractory. Native check.                                     |
| sculpture, raku                            | ပန်းပု; raku                             | As records/my.json.                                                                                                     |
| paper clay                                 | စက္ကူရော ရွှံ့စေး                            | Body class. No source.                                                                                                  |
| throwing                                   | အိုးထိန်းစက်ပေါ်တွင် လှည့်ခြင်း                    | Forming method. အိုးထိန်းစက် (potter's wheel) as regions/my.json; လှည့်ခြင်း as the clay file. Not စက်ဘီး (bicycle). Native check. |
| handbuilding, pressing                     | လက်ဖြင့် ပုံသွင်းခြင်း; ဖိ၍ ပုံသွင်းခြင်း            | Forming methods. No source.                                                                                             |
| slip casting, casting slip                 | ရွှံ့ရည်ဖြင့် ပုံလောင်းခြင်း; ပုံလောင်းရွှံ့ရည်           | ပုံလောင်း and ရွှံ့ရည် (slip) as the clay file and guide.                                                                       |
| jiggering, jollying                        | လှည့်ပုံစံခွက်ဖြင့် ပုံသွင်းခြင်း                     | Forming on a turning mould; one term for both, no English gloss (it shows as a badge). No source.                       |
| extruding                                  | ညှစ်ထုတ်ခြင်း                               | As the clay guide and records.                                                                                          |
| engobe, terra sigillata                    | အန်ဂုတ်; Terra sigillata                  | Engobe as the clay file. No source.                                                                                     |
| fire clay                                  | မီးခံရွှံ့စေး                                | Material class, and the records. Native check.                                                                          |
| stoneware clay, earthenware clay, red clay | စတုန်းဝဲ ရွှံ့စေး; အတ်သန်ဝဲ ရွှံ့စေး; ရွှံ့စေးနီ          | Material classes. Native check.                                                                                         |
| plasticizer                                | ပျော့ပျောင်းကူပစ္စည်း                       | As records/my.json.                                                                                                     |
| grog, molochite                            | ဂရော့; molochite                        | Grog as `fields.grog`; molochite is a trade name.                                                                       |
| kyanite, pyrophyllite, refractory          | kyanite; pyrophyllite; မီးခံပစ္စည်း        | Minerals in Latin, as records; မီးခံ as records' refractory bodies.                                                       |
| particle size, finer than 1 µm             | အမှုန်အရွယ်အစား; 1 µm ထက် ပိုနုသော အမှုန်          | As records/my.json.                                                                                                     |
| dry strength                               | အခြောက် ခိုင်ခံ့မှု                            | Data-sheet heading, as `materialSheet.density`'s အခြောက်. Native check.                                                  |
| density of the solids                      | အစိုင်အခဲ၏ သိပ်သည်းဆ                          | Data-sheet heading (g/cm³); အစိုင်အခဲ as `vitrification.solidsSg`.                                                          |
| boiling water, ice water                   | ရေဆူ; ရေခဲရေ                             | Fit tests, as the clay guide. IWCT, BWIW, GBBT kept.                                                                    |
| pressure cooker, autoclave                 | ဖိအားအိုး; autoclave                      | No source.                                                                                                              |
| glaze-body bend test (GBBT)                | စဉ့်နှင့် ကိုယ်ထည် ကွေးမှု စမ်းသပ်မှု (GBBT)           | ကွေးမှု as the clay file's Bow.                                                                                            |
| fit result: passed, crazed, shivered       | အောင်မြင်သည်; အက်ကွဲကြောင်းငယ်ဖြစ်သည်; အဖတ်လိုက်ကွာသည် | As the clay guide's results.                                                                                            |
