# ქართული: სტილის სახელმძღვანელო და ტერმინოლოგიური ლექსიკონი (ka)

For translating Glazecalc into Georgian (`ka`), in standard modern literary Georgian (თანამედროვე სალიტერატურო ქართული, Mkhedruli Georgian script `Geor` `U+10D0–U+10FF`, unicameral, left to right) for potters in Georgia (home region `GE`, to be wired in Round 19 Phase 0). Read [README.md](README.md) first; [terms.md](terms.md) gives the meaning of every English term below. Every Georgian message, guide, email, and famous-glaze entry follows this page: one Georgian word for one thing.

**What the sources gave and did not give.** Georgian has a deep historical ceramic heritage and clear standard technical terms attested across Georgian Wikipedia, Georgian studio ceramic shops (`modiceramicshop.com`), and NCDC Georgia (`ncdc.ge`): **ჭიქური** (glaze; _მოჭიქული_ = glazed), **თიხა** (clay), **თიხის მასა** (clay body), **კაოლინი** (kaolin), **კვარცი** (quartz), **მინდვრის შპატი** (feldspar), **ფრიტა** (frit), **ფლუსი** (flux), **შლიკერი** (slip), **ანგობი** (engobe), **გამოწვა** (firing), **ბისკვიტის გამოწვა** (bisque firing), **ღუმელი** (kiln), **პირომეტრიული კონუსი** (pyrometric cone), **ფაიფური** (porcelain), **ქვის კერამიკა** (stoneware), **ქაშანური** (faience/earthenware), **სილიკოზი** (silicosis), **კრისტალური სილიციუმის დიოქსიდი** (crystalline silica), **რესპირატორი** (respirator), **უსაფრთხოების მონაცემთა ფურცელი (SDS)** (safety data sheet), **ტყვია** (lead), and **კადმიუმი** (cadmium). No full Georgian raw-glaze-oxide bag catalogue or Georgian Kiln-Sitter manual was found, so specialised glaze-chemistry, defect, and kiln-hardware terms are marked **No source** and **Native check** for a Georgian ceramicist to verify.

Main sources, cited below by short name (verified 2026-12-03):

- **ka.wikipedia**: Georgian Wikipedia ceramics, geology, and chemistry articles (_კერამიკა_, _ჭიქური_, _მინდვრის შპატი_, _კაოლინი_, _კვარცი_, _ფაიფური_, _ქაშანური_): _ჭიქური_, _მოჭიქული_, _მინდვრის შპატი_, _კაოლინი_, _კვარცი_, _ფაიფური_, _ქაშანური_, _გამოწვა_, _ღუმელი_.
- **Modi Ceramic**: Georgian ceramics shop ([modiceramicshop.com](https://modiceramicshop.com/)): _თიხის მასა_, _შლიკერი_, _ბისკვიტი / ბისკვიტის გამოწვა_, _ქვის კერამიკა_, _ჭიქური_, _ფრიტა_, _პირომეტრიული კონუსი_, _კრაკელე_.
- **NCDC / Safety GE**: National Center for Disease Control and Public Health of Georgia ([ncdc.ge](https://ncdc.ge/)) and Georgian occupational safety texts: _კრისტალური სილიციუმი_, _კრისტალური სილიციუმის დიოქსიდი_, _სილიკოზი_, _ფილტვის ფიბროზი_, _ტყვია_, _კადმიუმი_, _უსაფრთხოების მონაცემთა ფურცელი (SDS)_, _რესპირატორი_, _ინდივიდუალური დაცვის საშუალებები (იპს)_.
- **UI (ka-GE)**: Google and Apple Georgian (`ka-GE`) localization: _პარამეტრები_ (Settings), _შენახვა_ (Save), _წაშლა_ (Delete), _გაუქმება_ (Cancel), _შესვლა_ (Sign in), _გასვლა_ (Sign out), _პაროლი_ (Password), _ანგარიში_ (Account), _ორფაქტორიანი ავთენტიფიკაცია_ (2FA).
- **CLDR**: Node `v24.22.0` (`Intl` / CLDR 48, `docs/round-19-prep.md`): `Intl.PluralRules('ka')` → `['one', 'other']` (`one` for `1` only), decimal comma `,`, thousands NBSP (`1\u00a0234\u00a0567,89`), percent `5%` (no space), `GEL` (`1234,50 ₾`), date `13 ოქტ. 2026`, `latn` digits (`0–9`).

Not reached: Georgian National Standards (GEOSTM) full texts for ceramic food-contact limits and workplace silica exposure limits, official Georgian CLP/GHS wording, and Georgian raw-material bag labels. `GE` region data waits for Round 19 Phase 0. Unattested rows are marked **No source** and **Native check**.

## Choices for the owner and a Georgian potter

- **Script & fonts (`docs/round-19-prep.md`):** `Lora` does not cover Georgian (`U+10D0–U+10F0`). Phase 0 adds `'ka': "'Noto Serif Georgian', 'Sylfaen', 'Noto Sans Georgian', 'Segoe UI'"` to `$gc-script-fonts` in `client/styles.scss` and installs `NotoSerifGeorgian|NotoSansGeorgian` in Linux E2E Docker images. `ka: 'Geor'` is already registered in `scripts/i18n-check.mjs`.
- **Glaze — `ჭიქური`:** Universally standard in Georgian ceramics (never Russian _გლაზური_ or _ემალი_). Recommended.
- **Unity formula — `ზეგერის ფორმულა (UMF)`:** Standard German/Georgian transcription _ზეგერი_ (Hermann Seger; note _შეგერი_ is used in `modiceramicshop.com` for German clay maker Goerg & Schneider, whereas _ზეგერი_ is Hermann Seger). Marked **Native check**.
- **Register:** Formal polite second-person plural **თქვენ** (never informal _შენ_), with masdar (verbal noun) on buttons (`შენახვა`, `შედარება`, `წაშლა`) as standard in Georgian software UI. Recommended.

## 1. Style sheet

### Script and orthography

- **Unicameral Mkhedruli Georgian script (`Geor`, `U+10D0–U+10FF`)**, Unicode NFC only. Georgian has **no uppercase/lowercase distinction** — never use Mtavruli (`U+1C90–U+1CBF`) in body text or UI labels (keep normal Mkhedruli `U+10D0–U+10FF`).
- Keep Latin characters strictly for chemical formulas (`SiO₂`, `Al₂O₃`), units (`°C`, `g`, `mg/m³`), standard codes (`N95`, `FFP3`, `SDS`, `UMF`), trade names (`Orton`, `Ferro 3134`, `Glazecalc`), and `<en>` / `{{en: …}}` glosses. Never leak Cyrillic/Russian words where Georgian terms exist (`ჭიქური`, not _გლაზური_).

### Register

Polite second-person plural **თქვენ** throughout the app, guides, errors, and emails. Drop the pronoun when verb agreement makes it clear (`შეინახეთ`, `გაცერით`, `ატარეთ`).

- **Instructions (guides):** polite plural imperative ("გაცერით ჭიქური ორჯერ 80 mesh საცერში.", "ატარეთ რესპირატორი მშრალი ფხვნილების აწონვისას.").
- **Buttons and menu items:** **verbal noun (masdar)**, standard in Georgian software (`შენახვა`, `ბეჭდვა`, `შედარება`, `წაშლა`, `გაუქმება`, `შესვლა`, `გასვლა`, `ასლის შენახვა`).
- **Headings, tabs, page titles:** noun or noun phrase (`რეცეპტები`, `ნედლეული`, `პარამეტრები`, `გამოწვის ჟურნალები`, `სახელმძღვანელოები`).
- **Field labels:** noun phrase with colon where English has one (`მასალის დასახელება:`).
- **Prohibitions & modality:** keep strictly distinct:
  - `must` → **უნდა** / **აუცილებელია** ("ნაკეთობა აუცილებლად უნდა შემოწმდეს."); `must not` → **არ შეიძლება** / **აკრძალულია**
  - `should` → **სასურველია** / **რეკომენდებულია** / **უნდა** (in soft advice, pair with _რეკომენდებულია_ so it never reads as legal _must_); `should not` → **არ არის რეკომენდებული**
  - `may` (hazard/possibility) → **შეიძლება** / **შესაძლოა** ("შეიძლება გამოიწვიოს კიბო"); `may` (permission) → **შეგიძლიათ**
  - `do not` → **არ ...**; `never` → **არასოდეს ...** ("არასოდეს დაგავოთ მშრალი მტვერი.").
  - "must be tested" → **უნდა შემოწმდეს** (testing done, not passed). "some fine quartz" → **გარკვეული რაოდენობის წვრილი კვარცი** (never downplay as negligible).

### Punctuation and placeholders

- Standard Latin-style sentence punctuation (`.`, `,`, `?`, `!`, `:`, `;`), no space before punctuation.
- Quotation marks: `„…“` (Georgian typographic quotes) or `«…»` (stay consistent with `„…“` across all files). Do not quote UI button names unnecessarily; preserve tags (`<b>`, `<settings>`).
- **Placeholders and Georgian case suffixes:** Georgian is agglutinative with 7 grammatical cases (`-ი`, `-მა`, `-ს`, `-ის`, `-ით`, `-ად`, `-ო`) and postpositions (`-ში`, `-ზე`, `-თან`). **Never attach a Georgian suffix directly to a placeholder** (`{name}-ის` or `{region}-ში` fails when the substituted word ends in a vowel vs consonant or foreign script!). Always place an inflected Georgian generic noun after or around the placeholder: `{name} რეცეპტის`, `რეგიონში {region}`, `ბიბლიოთეკაში {library}`, `ფრიტა Ferro 3134-ის`. Never call `{region}` a country (_ქვეყანა_) alone when English says _country or region_ (`ქვეყანა ან რეგიონი`).

### Numbers, units, dates and times

- **Digits:** ASCII `0–9` only.
- **Decimal comma `,`** (`1,5`, `0,025`, `1,45`; keep `{{SG 1.45}}` verbatim in guides).
- **Thousands separator:** four-digit numbers ungrouped (`1222 °C`, `1000 g`); five digits and more grouped with non-breaking space U+00A0 (`12\u00a0500 g`, `1\u00a0234\u00a0567,89`).
- **Percent:** `5%` (**no space** before `%`, per CLDR `ka`!), range `10–60%`.
- **Units:** keep international symbols (`g`, `kg`, `mg`, `µg`, `mL`, `L`, `mm`, `cm`, `°C`, `°F`, `°Bé`, `mg/m³`) with a space before them (`100 g`, `1222 °C`). Inches and feet are **დიუმი** and **ფუტი**, with metric figure in brackets (`12 დიუმი (30 cm)`).
- **Dates:** `13 ოქტ. 2026` / `13 ოქტომბერი 2026` (Gregorian calendar).
- **Clock times:** 24-hour clock (`08:00`, `20:00`, `08:00–17:00`).

### Plural forms

Node 24 CLDR (`Intl.PluralRules('ka')`) gives Georgian two categories: `one` (for `1` only) and `other` (for `0`, `1,5`, `2`, `5`, `21`, etc.).

| Category | Numbers                     | Example                                  |
| -------- | --------------------------- | ---------------------------------------- |
| `one`    | `1` only                    | 1 მასალა, 1 რეცეპტი, 1 კონუსი            |
| `other`  | `0`, `1,5`, `2`, `5`, `21`… | 0 მასალა, 2 მასალა, 1,5 საათი, 5 რეცეპტი |

In Georgian grammar, a noun directly modified by a numeral stays in the **singular** (`1 მასალა`, `2 მასალა`, `5 მასალა`), while both `one` and `other` categories MUST still be written in every ICU plural message (`{count, plural, one {# მასალა} other {# მასალა}}`). Keep `=0 {…}` and `#` wherever English has them.

### Cones

- **Orton cones:** `Orton-ის კონუსი 6` at first mention, then `კონუსი 6`. Keep leading zeros (`კონუსი 06`, `კონუსი 04`).
- **SK cones:** `SK კონუსი` (`SK 6a`, JIS R 8101) only where English names SK cones.
- **Seger cones:** `ზეგერის კონუსები` only where English names European Seger cones.
- **Direction:** "one number hotter" → **ერთი ნომრით უფრო ცხელი**; "one number cooler" → **ერთი ნომრით უფრო გრილი**. Never _უფრო მაღალი_ or _უფრო დაბალი_.

### The unity formula

**ზეგერის ფორმულა (UMF)** at first mention, then **ზეგერის ფორმულა** (UI short: `ზეგერის ფორმულა`, toggle `მოლური / ერთეულოვანი`; **Native check**). "limit formula" is **ზღვრული ფორმულა** (distinct from legal **დასაშვები ზღვარი**).

### Gender-neutral wording

Georgian has no grammatical gender (`ის` covers he/she/it). Use polite plural **თქვენ** and neutral profession nouns (`მეთიხე`, `კერამიკოსი`, `მომხმარებელი`).

### The reader in the guides

Short, clear sentences in standard Georgian with polite plural imperatives (`გაცერით`, `აწონეთ`) and active/impersonal explanations. Preserve all `{#id}`, `{{…}}`, `:::`, `::`, callouts, table structures, and links. Add `{{en: term}}` at first use per section for terms marked **show English**.

### The app's feature names

| English                       | Georgian (button, label)              | In running text              |
| ----------------------------- | ------------------------------------- | ---------------------------- |
| Compare                       | შედარება                              | შედარება; ფუნქცია „შედარება“ |
| Suggest amounts (and compare) | რაოდენობების შეთავაზება (და შედარება) | რაოდენობების შეთავაზება      |
| Match with what I have        | მორგება არსებულ მასალებზე             | მორგება არსებულ მასალებზე    |
| Replace lead                  | ტყვიის ჩანაცვლება                     | ტყვიის ჩანაცვლება            |
| Settings                      | პარამეტრები                           | პარამეტრებში                 |
| Notebook                      | სამუშაო რვეული                        | სამუშაო რვეული               |
| Library                       | ბიბლიოთეკა                            | მასალების ბიბლიოთეკა         |
| Standard                      | სტანდარტული                           | სტანდარტული მასალები         |
| My materials                  | ჩემი მასალები                         | ჩემი მასალები                |
| Trial                         | საცდელი პერიოდი                       | საცდელი პერიოდი              |

### Law in Georgia and EU directives

`GE` region limits and poison/emergency numbers (`112`) wait for Phase 0 verification. Keep legal comparators exact:

- **Comparators:** `at most` / `no more than` → **არა უმეტეს** / **მაქსიმუმ**; `less than` / `under` → **ნაკლები** / **-ზე ნაკლები**; `at least` / `or more` → **სულ მცირე** / **არანაკლებ**; `more than` / `over` → **მეტი** / **-ზე მეტი**. Never translate _at most_ as _ნაკლები_.
- **EU directives** where cited in English: write **ევროკავშირის დირექტივა 84/500/EEC**, **დირექტივა (EU) 2017/2398**, **CLP რეგულაცია (EC) No 1272/2008**, preserving exact numbers.

### Pitfalls

- **ჭიქური vs ემალი vs ლაქი:** Ceramic glaze is **ჭიქური** (ka.wikipedia); never **ემალი** (metal enamel), **ლაქი** (varnish), or Russian _გლაზური_.
- **კერამიკული ღუმელი vs საცხობი ღუმელი:** Kiln is **გამოსაწვავი ღუმელი** (_ღუმელი_ in clear ceramics context); kitchen oven is **სამზარეულოს ღუმელი** (_ქურა_).
- **სილიციუმის დიოქსიდი vs სილიციუმი vs სილიკონი:** Silica (SiO₂) is **სილიციუმის დიოქსიდი** (**კაჟმიწა**; mineral **კვარცი**); element Si is **სილიციუმი**; silicone rubber is **სილიკონი**. Never _სილიკონი_ for SiO₂.
- **რესპირატორი vs ხელოვნური სუნთქვის აპარატი:** Filtering dust mask is **რესპირატორი** (NCDC Georgia); hospital ventilator is **ხელოვნური სუნთქვის აპარატი**.
- **ცარცი vs კირი:** Whiting (CaCO₃) is **ცარცი (კალციუმის კარბონატი)**; lime (CaO) is **კირი**.
- **სახელმძღვანელო vs ინსტრუქცია:** App guides are **სახელმძღვანელო**; kiln/controller manual is **ექსპლუატაციის ინსტრუქცია**.
- **ქაშანური / თიხის ჭურჭელი vs ქვის კერამიკა vs ფაიფური:** Earthenware is **დაბალი გამოწვის კერამიკა (ფაიანსი / თიხის ჭურჭელი)**; stoneware is **ქვის კერამიკა**; porcelain is **ფაიფური**. "China clay" is **კაოლინი**, never _ჩინეთი_.

## 2. Glossary

Terms marked **show English** take `<en>…</en>` or `{{en: …}}`.

### 2.1 Glaze and its chemistry

| English                                      | Georgian                                                           | Notes                                                                           |
| -------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| glaze                                        | ჭიქური; მოჭიქვა; მოჭიქული                                          | **show English**. ka.wikipedia, Modi Ceramic. Never _ემალი_, _ლაქი_, _გლაზური_. |
| glass former                                 | მინის წარმომქმნელი                                                 | **show English**. RO₂ column. No source. Native check.                          |
| flux                                         | ფლუსი (მდნობი)                                                     | **show English**. ka.wikipedia (_ფლუსი_). UI: "ფლუსები – R₂O და RO".            |
| stabilizer                                   | სტაბილიზატორი                                                      | **show English**. R₂O₃ column. No source. Native check.                         |
| oxide                                        | ოქსიდი                                                             | Formulas unchanged.                                                             |
| R₂O and RO                                   | R₂O და RO                                                          | Symbols kept.                                                                   |
| alkali, alkaline                             | ტუტე; ტუტე ოქსიდების შემცველი                                      | R₂O oxides (not pH sense alone).                                                |
| unity molecular formula (UMF)                | ზეგერის ფორმულა (UMF)                                              | **show English**. No source. Native check.                                      |
| unity                                        | ერთეულოვანი (ზეგერის ფორმულაში)                                    | Fluxes scaled to 1. No source. Native check.                                    |
| limit formula (target formula)               | ზღვრული ფორმულა (სამიზნე ფორმულა)                                  | **show English**. Distinct from legal limit. No source. Native check.           |
| silica to alumina ratio                      | სილიციუმის დიოქსიდისა და ალუმინის ოქსიდის თანაფარდობა              | **show English**. No source. Native check.                                      |
| flux balance                                 | ფლუსების ბალანსი                                                   | No source. Native check.                                                        |
| oxide analysis (analysis, chemical analysis) | ოქსიდური ანალიზი (ქიმიური ანალიზი)                                 | Standard chemistry.                                                             |
| formula (raw formula, fired)                 | ფორმულა (ნედლი ფორმულა; გამომწვარი)                                |                                                                                 |
| loss on ignition (LOI)                       | დანაკარგი გამოწვისას (LOI)                                         | **show English**. Standard lab term. Native check.                              |
| mole                                         | მოლი                                                               | SI unit.                                                                        |
| molecular weight                             | მოლეკულური მასა (წონა)                                             | Standard chemistry.                                                             |
| equivalent weight, fired weight              | ეკვივალენტური წონა; წონა გამოწვის შემდეგ                           | UI columns. No source. Native check.                                            |
| melt (noun)                                  | ნალღობი                                                            | Molten glaze in kiln. Native check.                                             |
| thermal expansion (expansion)                | თერმული გაფართოება (გაფართოება)                                    | **show English**. UI: "გაფართოება, ×10⁻⁶/°C".                                   |
| stiff, fluid, runny (viscosity)              | ბლანტი, თხევადი, დენადი (სიბლანტე)                                 | Standard physics.                                                               |
| raw, fired                                   | ნედლი (გამოუწვავი); გამომწვარი                                     |                                                                                 |
| gloss, satin, matte                          | პრიალა, სატინისებრი, მქრქალი                                       | ka.wikipedia (_პრიალა ან მქრქალი_). Native check.                               |
| opaque, transparent, translucent, clear      | გაუმჭვირვალე, გამჭვირვალე, ნახევრად გამჭვირვალე, უფერო გამჭვირვალე |                                                                                 |
| stable, durable                              | სტაბილური; გამძლე                                                  |                                                                                 |
| crystals, crystalline                        | კრისტალები; კრისტალური                                             | NCDC (_კრისტალური_).                                                            |
| boron blue                                   | „ბორის ცისფერი“                                                    | Keep quotes. No source. Native check.                                           |
| celadon                                      | სელადონი                                                           | Palette: "სელადონის მწვანე". Native check.                                      |
| tenmoku (temmoku)                            | ტენმოკუ                                                            | Palette: "ტენმოკუს ჟანგისფერი".                                                 |

### 2.2 Materials and oxides

| English                                           | Georgian                                                    | Notes                                                                    |
| ------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| silica (SiO₂)                                     | სილიციუმის დიოქსიდი (კაჟმიწა, SiO₂)                         | **show English**. ka.wikipedia, NCDC. Never _სილიკონი_.                  |
| alumina (Al₂O₃)                                   | ალუმინის ოქსიდი (თიხამიწა, Al₂O₃)                           | Standard chemistry.                                                      |
| boron (B₂O₃)                                      | ბორის ოქსიდი (ბორი, B₂O₃)                                   | Never _ბორმჟავა_ (boric acid).                                           |
| potash (K₂O)                                      | კალიუმის ოქსიდი (კალიუმი, K₂O)                              | **show English**. Safety guide _potash_ = _პოტაში (კალიუმის კარბონატი)_. |
| soda (Na₂O)                                       | ნატრიუმის ოქსიდი (ნატრიუმი, Na₂O)                           | **show English**. Distinct from _სოდა_ (Na₂CO₃).                         |
| lithium (Li₂O)                                    | ლითიუმის ოქსიდი (ლითიუმი, Li₂O)                             |                                                                          |
| calcium, lime (CaO)                               | კალციუმი (CaO); კალციუმის ოქსიდი                            | Avoid bare _კირი_ in UMF.                                                |
| magnesium, magnesia (MgO)                         | მაგნიუმი (MgO); მაგნიუმის ოქსიდი                            |                                                                          |
| barium (BaO), barium carbonate                    | ბარიუმი (BaO); ბარიუმის კარბონატი                           |                                                                          |
| strontium (SrO)                                   | სტრონციუმი (SrO); სტრონციუმის კარბონატი                     |                                                                          |
| zinc (ZnO), zinc oxide                            | თუთია (ZnO); თუთიის ოქსიდი                                  | Standard Georgian chemistry (_თუთია_).                                   |
| lead (PbO)                                        | ტყვია (PbO); ტყვიის ოქსიდი                                  | NCDC Georgia.                                                            |
| iron (red iron oxide, black iron oxide)           | რკინა; რკინის წითელი ოქსიდი, რკინის შავი ოქსიდი             |                                                                          |
| titanium, titania (TiO₂)                          | ტიტანი (TiO₂); ტიტანის დიოქსიდი                             |                                                                          |
| raw materials (materials)                         | ნედლეული (მასალები)                                         | ka.wikipedia.                                                            |
| feldspar (spar)                                   | მინდვრის შპატი                                              | **show English**. ka.wikipedia.                                          |
| potash feldspar, soda feldspar                    | კალიუმიანი მინდვრის შპატი; ნატრიუმიანი მინდვრის შპატი       |                                                                          |
| nepheline syenite                                 | ნეფელინის სიენიტი                                           | **show English**. Standard geology. Native check.                        |
| Cornish stone (Cornwall stone, china stone)       | კორნუოლის ქვა                                               | No source. Native check.                                                 |
| kaolin (UK: china clay)                           | კაოლინი (ფაიფურის თიხა)                                     | **show English**. ka.wikipedia. Never _ჩინეთი_.                          |
| calcined                                          | კალცინირებული (გამომწვარი)                                  | Native check.                                                            |
| ball clay                                         | პლასტიკური თიხა (ball clay)                                 | **show English**. No source. Native check.                               |
| bentonite                                         | ბენტონიტი                                                   |                                                                          |
| slip clay                                         | თვითდნობადი თიხა (შლიკერული თიხა)                           | No source. Native check.                                                 |
| whiting                                           | ცარცი (კალციუმის კარბონატი)                                 | **show English**. Not _კირი_. Native check.                              |
| dolomite, talc                                    | დოლომიტი; ტალკი                                             |                                                                          |
| wollastonite                                      | ვოლასტონიტი                                                 |                                                                          |
| flint                                             | კაჟი (flint)                                                | **show English**. Native check.                                          |
| quartz (free quartz, free silica)                 | კვარცი (თავისუფალი კვარცი, თავისუფალი სილიციუმის დიოქსიდი)  | ka.wikipedia, NCDC.                                                      |
| frit                                              | ფრიტა                                                       | **show English**. Modi Ceramic.                                          |
| raw borates (borax, colemanite, ulexite)          | ნედლი ბორატები (ბორაქსი, კოლემანიტი, ულექსიტი)              |                                                                          |
| soda ash, bone ash, wood ash                      | კალცინირებული სოდა; ძვლის ნაცარი; ხის ნაცარი                |                                                                          |
| colorant                                          | საღებარი ოქსიდი (საღებავი)                                  | **show English**. Native check.                                          |
| stain                                             | კერამიკული პიგმენტი (stain)                                 | **show English**. Factory-made stain. No source. Native check.           |
| cobalt, copper, chrome, manganese, nickel         | კობალტი; სპილენძი; ქრომი; მანგანუმი; ნიკელი                 | Standard chemistry.                                                      |
| rutile                                            | რუტილი                                                      |                                                                          |
| opacifier                                         | გამაბუნდოვნებელი (გაუმჭვირვალობის დანამატი)                 | No source. Native check.                                                 |
| zircon                                            | ცირკონი (ცირკონიუმის სილიკატი)                              | Distinct from _ცირკონიუმის დიოქსიდი_ (ZrO₂).                             |
| suspender                                         | სუსპენზიის სტაბილიზატორი                                    | No source. Native check.                                                 |
| refractory                                        | ცეცხლგამძლე                                                 | ka.wikipedia (_ცეცხლგამძლეობა_).                                         |
| softening point, half-sphere point (fusion, flow) | დარბილების წერტილი; ნახევარსფეროს წერტილი (დნობა, დენადობა) | No source. Native check.                                                 |
| substitute (stand-in, replacement)                | შემცვლელი მასალა                                            |                                                                          |

### 2.3 Clay, ware and firing stages

| English                         | Georgian                                                  | Notes                                      |
| ------------------------------- | --------------------------------------------------------- | ------------------------------------------ |
| clay body (body)                | თიხის მასა (კერამიკული მასა)                              | **show English**. Modi Ceramic.            |
| ware (pot, piece)               | კერამიკული ნაკეთობა (ჭურჭელი, ნივთი)                      | ka.wikipedia.                              |
| functional ware                 | საყოფაცხოვრებო ჭურჭელი (სასურსათო ჭურჭელი)                | Food-contact tableware.                    |
| hollowware, flatware            | ღრმა ჭურჭელი; ბრტყელი ჭურჭელი                             | Legal categories. Native check.            |
| earthenware                     | დაბალი გამოწვის კერამიკა (თიხის ჭურჭელი / ფაიანსი)        | **show English**. Native check.            |
| stoneware                       | ქვის კერამიკა                                             | **show English**. Modi Ceramic.            |
| porcelain                       | ფაიფური                                                   | ka.wikipedia.                              |
| vitreous, vitrification         | მინისებრი (შედუღაბებული); სპეკვა (ვიტრიფიკაცია)           | Native check.                              |
| porous, porosity                | ფოროვანი; ფოროვნობა                                       | ka.wikipedia, Modi Ceramic.                |
| mature, maturity                | მომწიფებული (სრულად გამომწვარი); მომწიფება                | Native check.                              |
| plastic, plasticity             | პლასტიკური; პლასტიკურობა                                  |                                            |
| greenware                       | გამოუწვავი ნაკეთობა (უმი ნაკეთობა)                        | **show English**. Native check.            |
| leather-hard                    | ტყავისებრ გამშრალი (ნახევრად მშრალი)                      | No source. Native check.                   |
| bone dry                        | სრულად გამშრალი                                           |                                            |
| bisque (UK: biscuit)            | ბისკვიტის გამოწვა (ბისკვიტი)                              | **show English**. Modi Ceramic.            |
| glaze firing (UK: glost firing) | ჭიქურის გამოწვა                                           | **show English**.                          |
| once-firing (single firing)     | ერთჯერადი გამოწვა                                         | **show English**. No source. Native check. |
| slip                            | შლიკერი                                                   | Modi Ceramic.                              |
| engobe                          | ანგობი                                                    | ka.wikipedia / Modi Ceramic.               |
| underglaze                      | ქვეჭიქურის საღებავი                                       | No source. Native check.                   |
| foot                            | ძირის კიდე (ფეხი)                                         | Unglazed base rim.                         |
| low fire, mid fire, high fire   | დაბალტემპერატურული, საშუალო და მაღალტემპერატურული გამოწვა |                                            |
| raku                            | რაკუ                                                      | Japanese loanword.                         |

### 2.4 Kilns, cones and firing

| English                                                                     | Georgian                                                                                    | Notes                                                             |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | ელექტრო ღუმელი; გაზის ღუმელი; ხელით მართული ღუმელი                                          | ka.wikipedia.                                                     |
| firing, fire (verb), load                                                   | გამოწვა; გამოწვა (ზმნა); ჩატვირთვა                                                          | ka.wikipedia.                                                     |
| kiln shelf (shelf)                                                          | ღუმელის თარო                                                                                |                                                                   |
| element                                                                     | გამაცხელებელი ელემენტი (სპირალი)                                                            | Distinct from chemical _ელემენტი_.                                |
| cone (pyrometric cone)                                                      | პირომეტრიული კონუსი (კონუსი)                                                                | **show English**. Modi Ceramic.                                   |
| cone number, cone chart                                                     | კონუსის ნომერი; კონუსების ცხრილი                                                            | Keep leading zeros.                                               |
| self-supporting, large and small (junior) cones, bars                       | თვითმდგარი კონუსები; დიდი და პატარა კონუსები; ღეროები                                       | No source. Native check.                                          |
| witness cone                                                                | საკონტროლო კონუსი                                                                           | **show English**. No source. Native check.                        |
| cone pack                                                                   | სამი კონუსის ნაკრები                                                                        | **show English**. No source. Native check.                        |
| guide cone, firing cone, guard cone                                         | გამაფრთხილებელი კონუსი; სამიზნე კონუსი; დამცავი კონუსი                                      | No source. Native check.                                          |
| heatwork                                                                    | თბური მუშაობა (თბური ზემოქმედება)                                                           | **show English**. No source. Native check.                        |
| heating rate (rate, climb), peak                                            | გაცხელების სიჩქარე; მაქსიმალური ტემპერატურა                                                 |                                                                   |
| ramp                                                                        | ტემპერატურის ცვლილების მონაკვეთი (ramp)                                                     | **show English**. No source. Native check.                        |
| hold (soak)                                                                 | დაყოვნება (დაყოვნება ტემპერატურაზე)                                                         | **show English**. No source. Native check.                        |
| schedule (firing schedule, program, preset, segment)                        | გამოწვის გრაფიკი (პროგრამა, წინასწარი რეჟიმი, სეგმენტი)                                     |                                                                   |
| controller                                                                  | კონტროლერი (მარეგულირებელი)                                                                 |                                                                   |
| cone offset (offset)                                                        | კონუსის კორექტირება (გადახრა)                                                               | No source. Native check.                                          |
| kiln sitter (Kiln-Sitter, sitter)                                           | მექანიკური გამომრთველი Kiln-Sitter                                                          | **show English**. Keep Dawson trademark. No source. Native check. |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | სენსორული ღერო; დამჭერი; ტვირთი; გამშვები ფირფიტა; კონუსის საყრდენები; მილი; საზომი შაბლონი | No source. Native check.                                          |
| limit timer                                                                 | შეზღუდვის ტაიმერი                                                                           | No source.                                                        |
| infinite switch (Off, Low, Medium, High)                                    | უსაფეხურო გადამრთველი (Off, Low, Medium, High)                                              | No source. Native check.                                          |
| pyrometer, thermocouple                                                     | პირომეტრი; თერმოწყვილი                                                                      | Standard physics.                                                 |
| peephole (spy hole)                                                         | სათვალთვალო ხვრელი                                                                          | No source. Native check.                                          |
| vent, downdraft vent, hood vent                                             | ღუმელის ვენტილაცია; ქვედა გამწოვი; ზედა გამწოვი ქოლგა                                       |                                                                   |
| candling (preheat)                                                          | წინასწარი გაშრობა (წინასწარი გაცხელება)                                                     | **show English**. No source. Native check.                        |
| burnout                                                                     | ორგანული ნივთიერებების ამოწვა                                                               |                                                                   |
| red heat, dull red                                                          | წითელი გავარვარება; მუქი წითელი ნათება                                                      |                                                                   |
| quartz inversion                                                            | კვარცის ინვერსია                                                                            | **show English**. No source. Native check.                        |
| oxidation                                                                   | დაჟანგვა (მჟანგავი ატმოსფერო)                                                               | **show English**. Standard chemistry.                             |
| reduction                                                                   | აღდგენა (აღმდგენი ატმოსფერო)                                                                | **show English**. Standard chemistry.                             |
| atmosphere                                                                  | ღუმელის ატმოსფერო                                                                           |                                                                   |
| drop-and-hold                                                               | დაწევა და დაყოვნება (drop-and-hold)                                                         | **show English**. No source. Native check.                        |
| slow cooling (slow cool)                                                    | ნელი გაგრილება                                                                              |                                                                   |
| underfired, overfired                                                       | არასაკმარისად გამომწვარი; ზედმეტად გამომწვარი                                               |                                                                   |
| kiln wash                                                                   | თაროების დამცავი საფარი                                                                     | No source. Native check.                                          |
| stilt                                                                       | სამფეხა სადგამი (stilt)                                                                     | No source. Native check.                                          |
| cookie                                                                      | თიხის დამცავი დისკი                                                                         | Not food biscuit. No source. Native check.                        |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | ზეგერის კონუსები; სტაფორდშირის კონუსები; ბულერსის რგოლები; ჰოლდკროფტის ღეროები              | Keep proper names.                                                |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | სარქველი; პირველადი ჰაერი; მეორადი ჰაერი; სანთურა; საპილოტე ალი; ვენტილატორი                | Firing-log fields. No source. Native check.                       |
| Ox Probe                                                                    | ჟანგბადის სენსორი                                                                           | Firing-log field.                                                 |
| Draw Tile                                                                   | ამოსაღები საცდელი ფილა                                                                      | Firing-log field. Native check.                                   |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | დელტა; ტემპ. სხვაობა; ზედა კონუსები; ქვედა კონუსები                                         | Firing-log fields.                                                |
| Salt, Soda, Sawdust                                                         | მარილი; სოდა; ნახერხი                                                                       |                                                                   |
| Ring {n}                                                                    | რგოლი {n}                                                                                   | Pyrometric ring reading.                                          |

### 2.5 Defects and glaze fit

| English                     | Georgian                              | Notes                                              |
| --------------------------- | ------------------------------------- | -------------------------------------------------- |
| glaze fit (fit)             | ჭიქურისა და თიხის თავსებადობა         | **show English**. No source. Native check.         |
| defect                      | დეფექტი (წუნი)                        |                                                    |
| crazing (craze)             | წვრილი ბზარების ქსელი (ცეკი)          | **show English**. Unwanted cracks. Native check.   |
| crackle                     | კრაკელე                               | Modi Ceramic. Intentional decorative crackle.      |
| shivering                   | აშრევება და აქერცვლა (shivering)      | **show English**. No source. Native check.         |
| crawling (crawl)            | შეკუმშვა და გაშიშვლება (crawling)     | **show English**. No source. Native check.         |
| pinholing (pinholes)        | წვრილი ნასვრეტები (ნემსისებრი ფორები) | **show English**. No source. Native check.         |
| blistering (blisters)       | ბუშტუკები (გასკდარი ბუშტები)          |                                                    |
| running (run, runny)        | ჩამოდენა                              |                                                    |
| devitrification             | განმინება (კრისტალიზაცია)             | **show English**. No source. Native check.         |
| dunting                     | თერმული ბზარი (dunting)               | **show English**. No source. Native check.         |
| leaching (leach, leachable) | მეტალების გამოტუტვა (გამორეცხვა)      | **show English**. Covers all metals. Native check. |
| specks                      | მუქი წინწკლები                        |                                                    |
| milky, clouding             | რძისფერი; შემღვრევა                   |                                                    |
| dry, chalky                 | მშრალი; ცარცისებრი                    |                                                    |
| breaks (over edges)         | ფერის ცვლილება კიდეებზე               | No source. Native check.                           |
| flashing (flash)            | ორთქლით შეფერვა (flashing)            | No source. Native check.                           |
| thermal shock               | თერმული შოკი                          | Standard physics.                                  |

### 2.6 Making and applying glaze

| English                                | Georgian                                         | Notes                                              |
| -------------------------------------- | ------------------------------------------------ | -------------------------------------------------- |
| batch                                  | პარტია (დასამზადებელი ნარევი)                    |                                                    |
| batch recipe                           | წონითი რეცეპტი                                   |                                                    |
| base (base glaze), on top              | საბაზო ჭიქური (ბაზა); ბაზის ზემოდან              | Distinct from chemical base.                       |
| percent, parts (parts by weight)       | პროცენტი; წილი (წონითი წილები)                   |                                                    |
| scale (weighing)                       | სასწორი                                          | Distinct from _მასშტაბირება_.                      |
| tare                                   | ტარის განულება                                   |                                                    |
| slurry                                 | სუსპენზია (ჭიქურის წყალხსნარი)                   | **show English**. Native check.                    |
| slake                                  | დალბობა (მორევის გარეშე დატოვება წყალში)         | Native check.                                      |
| sieve (UK also: lawn)                  | საცერი; გაცრა                                    |                                                    |
| mesh                                   | mesh (ბადის ზომა)                                | Keep numbers verbatim.                             |
| specific gravity (SG)                  | კუთრი წონა (SG)                                  | **show English**. Dimensionless ratio (`SG 1,45`). |
| pint weight                            | პინტის წონა (ბრიტანული პინტა)                    | 568 mL imperial pint.                              |
| degrees Baumé (°Bé), hydrometer        | ბომეს გრადუსები (°Bé); არეომეტრი                 |                                                    |
| density (glaze density)                | ჭიქურის სიმკვრივე                                |                                                    |
| thixotropy (thixotropic, gelled)       | თიქსოტროპია (თიქსოტროპული, გელისებრი)            | **show English**. Native check.                    |
| flocculant (flocculate)                | ფლოკულანტი (შედედების დანამატი)                  | **show English**. Native check.                    |
| deflocculant                           | დეფლოკულანტი (გამათხელებელი დანამატი)            | **show English**. Native check.                    |
| Epsom salts                            | ინგლისური მარილი (მაგნიუმის სულფატი)             |                                                    |
| CMC gum (gum, binder, brushing medium) | CMC წებო (შემკვრელი, ფუნჯით წასასმელი საშუალება) | Keep CMC.                                          |
| suspension, settle, hard-panning       | სუსპენზია; დალექვა; ფსკერზე გამაგრებული ნალექი   |                                                    |
| dipping, pouring, brushing, spraying   | ჩაძირვა; დასხმა; ფუნჯით წასმა; გაფრქვევა         |                                                    |
| coat (coating)                         | ფენა (საფარი)                                    |                                                    |
| wax resist                             | ცვილის დამცავი ფენა                              | **show English**. Native check.                    |
| test tile                              | საცდელი ფილა                                     | **show English**. Native check.                    |
| line blend                             | ხაზოვანი ნარევი (საცდელი რიგი)                   | **show English**. No source. Native check.         |
| triaxial blend                         | სამმხრივი ნარევი (სამკუთხა სქემა)                | No source. Native check.                           |
| lot number                             | პარტიის ნომერი                                   |                                                    |
| technical data sheet (TDS)             | ტექნიკური მონაცემთა ფურცელი (TDS)                | Distinct from SDS.                                 |

### 2.7 Health and safety

| English                                                | Georgian                                                                   | Notes                                                              |
| ------------------------------------------------------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| dust                                                   | მტვერი                                                                     | NCDC Georgia.                                                      |
| respirable crystalline silica (RCS)                    | შესუნთქვადი კრისტალური სილიციუმის დიოქსიდი (RCS)                           | **show English**. NCDC (_კრისტალური სილიციუმის დიოქსიდის მტვერი_). |
| crystalline silica, amorphous silica, cristobalite     | კრისტალური სილიციუმის დიოქსიდი; ამორფული სილიციუმის დიოქსიდი; კრისტობალიტი |                                                                    |
| silicosis, COPD                                        | სილიკოზი; ფილტვების ქრონიკული ობსტრუქციული დაავადება (ფქოდ / COPD)         | NCDC Georgia.                                                      |
| exposure limit, action level                           | დასაშვები ზემოქმედების ზღვარი; მოქმედების ზღვარი                           | Native check.                                                      |
| respirator                                             | რესპირატორი                                                                | NCDC Georgia. Distinct from _ხელოვნური სუნთქვის აპარატი_.          |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                              | Never translated.                                                  |
| half mask, powered respirator (PAPR)                   | ნახევარნიღაბი; ელექტროგამწოვიანი რესპირატორი (PAPR)                        |                                                                    |
| fit test                                               | ნიღბის მორგების (ჰერმეტულობის) შემოწმება                                   |                                                                    |
| HEPA vacuum (dust Class M)                             | HEPA ფილტრიანი მტვერსასრუტი (მტვრის კლასი M)                               | Keep HEPA and Class M.                                             |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | სველი წმენდა; მშრალი დაგვა                                                 | NCDC (_სველი წესით დამუშავება_).                                   |
| local exhaust ventilation (LEV)                        | ადგილობრივი გამწოვი ვენტილაცია (LEV)                                       | **show English**. Native check.                                    |
| make-up air                                            | შემოდინებული სუფთა ჰაერი                                                   |                                                                    |
| spray booth (water-backed booth), overspray            | გაფრქვევის კამერა (წყლის ფარდით); ზედმეტი ნაფრქვევი                        |                                                                    |
| fumes (kiln fumes)                                     | გამონაბოლქვი აირები და ორთქლი (ღუმელის გამონაბოლქვი)                       |                                                                    |
| carbon monoxide (CO), CO alarm                         | ნახშირჟანგი (CO); CO დეტექტორი                                             | Standard Georgian.                                                 |
| metal fume fever, manganism                            | მეტალის ორთქლის ცხელება; მანგანიზმი                                        |                                                                    |
| safety data sheet (SDS; older: MSDS)                   | უსაფრთხოების მონაცემთა ფურცელი (SDS)                                       | Georgian OSH standard.                                             |
| GHS, pictogram, signal word, hazard statement          | GHS; საფრთხის პიქტოგრამა; სასიგნალო სიტყვა; საფრთხის განაცხადი             | Native check.                                                      |
| Not classified                                         | არ არის კლასიფიცირებული                                                    | Distinct from harmless.                                            |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | IARC ჯგუფი 1, 2A, 2B, 3 (კანცეროგენული)                                    |                                                                    |
| toxic, harmful                                         | ტოქსიკური; მავნე                                                           | Keep severity levels distinct.                                     |
| soluble, insoluble, slightly soluble                   | ხსნადი; უხსნადი; მცირედ ხსნადი                                             |                                                                    |
| swallow (ingestion), breathe in (inhalation)           | გადაყლაპვა; შესუნთქვა                                                      |                                                                    |
| acute, chronic                                         | მწვავე; ქრონიკული                                                          |                                                                    |
| poison centre (poison line, poison control)            | მოწამვლის საინფორმაციო ცენტრი (ტოქსიკოლოგიური სამსახური)                   | GE line pending Phase 0 verification.                              |
| blood lead test, blood lead reference value            | სისხლში ტყვიის ანალიზი; სისხლში ტყვიის საორიენტაციო ზღვარი                 |                                                                    |
| lead-free (leadless)                                   | უტყვიო (ტყვიის გარეშე)                                                     | Not equivalent to food-safe.                                       |
| food safe (food-safe)                                  | უსაფრთხო საკვებთან კონტაქტისთვის                                           | **show English**.                                                  |
| leach test (laboratory leach test, metal release test) | მეტალების გამოტუტვის ლაბორატორიული ტესტი                                   | Covers all metals.                                                 |
| liner glaze                                            | შიდა დამცავი ჭიქური                                                        | **show English**. Native check.                                    |
| contact dermatitis, barrier cream                      | კონტაქტური დერმატიტი; დამცავი კრემი                                        |                                                                    |
| infrared (IR), IR-rated welding glasses, shade 3       | ინფრაწითელი გამოსხივება (IR); IR-დამცავი შედუღების სათვალე, დონე 3         |                                                                    |
| combustible, clearance, dedicated circuit              | აალებადი; უსაფრთხო მანძილი; ცალკე ელექტროხაზი                              |                                                                    |

### 2.8 The app's own words

| English                                                                                | Georgian                                                                                              | Notes                             |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------- |
| recipe (Recipes)                                                                       | რეცეპტი (რეცეპტები)                                                                                   |                                   |
| studio notebook (notebook)                                                             | სახელოსნოს რვეული (სამუშაო რვეული)                                                                    |                                   |
| material (Materials)                                                                   | მასალა (მასალები)                                                                                     |                                   |
| My materials                                                                           | ჩემი მასალები                                                                                         |                                   |
| Standard (standard materials)                                                          | სტანდარტული (სტანდარტული მასალები)                                                                    |                                   |
| library                                                                                | ბიბლიოთეკა (მასალების ბიბლიოთეკა)                                                                     |                                   |
| additive (Additives)                                                                   | დანამატი (დანამატები)                                                                                 |                                   |
| amount (Amount)                                                                        | რაოდენობა                                                                                             |                                   |
| Share                                                                                  | წილი                                                                                                  | Batch % column.                   |
| To percent, To parts, Scale to a batch, Scale                                          | პროცენტებში გადაყვანა; წილებში გადაყვანა; პარტიაზე გადათვლა; მასშტაბირება                             |                                   |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | პარტიის ზომა; ასაწონი სია; აწონვის ერთეული; აწონვა; აწონილია; დაგროვებითი ჯამი; სულ                   |                                   |
| Unity formula (Unity)                                                                  | ზეგერის ფორმულა (ერთეულოვანი)                                                                         |                                   |
| Wildcards                                                                              | სხვა ოქსიდები                                                                                         | Colorants/opacifiers column.      |
| Compare                                                                                | შედარება                                                                                              |                                   |
| Save, Save and add next recipe, Save as a copy, Print                                  | შენახვა; შენახვა და შემდეგის დამატება; ასლის შენახვა; ბეჭდვა                                          |                                   |
| swap (Try modern materials and compare, Undo the swap)                                 | ჩანაცვლება (თანამედროვე მასალების ცდა და შედარება; ჩანაცვლების გაუქმება)                              |                                   |
| like for like, gram for gram, one for one, pound for pound                             | ერთი ერთზე; გრამი გრამზე; ფუნტი ფუნტზე                                                                |                                   |
| Suggest amounts and compare                                                            | რაოდენობების შეთავაზება და შედარება                                                                   |                                   |
| Replace lead (Replace lead and compare)                                                | ტყვიის ჩანაცვლება (ტყვიის ჩანაცვლება და შედარება)                                                     |                                   |
| Match with what I have (Match and compare)                                             | მორგება არსებულ მასალებზე (მორგება და შედარება)                                                       |                                   |
| materials on hand (the shelf)                                                          | არსებული მასალები (მარაგის თარო)                                                                      | Figurative shelf, not kiln shelf. |
| Materials to try, Must use                                                             | საცდელი მასალები; აუცილებლად გამოსაყენებელი                                                           |                                   |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | ამოღება; მეტის დაშვება; დამატება; სანაცვლოდ გამოყენება; ხელახლა გამოთვლა; რას უნდა მიაქციოთ ყურადღება |                                   |
| Discontinued, Hard to get, Historical                                                  | წარმოებიდან ამოღებული; ძნელად საშოვნელი; ისტორიული                                                    |                                   |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | გამოიყენეთ სანაცვლოდ; მსგავსი; ანაცვლებს; სხვა სახელები; მწარმოებელი; საფრთხეები                      |                                   |
| Kind (All kinds)                                                                       | ტიპი (ყველა ტიპი)                                                                                     |                                   |
| Sold in, Where you work                                                                | იყიდება; სად მუშაობთ                                                                                  |                                   |
| Firing logs (firing record)                                                            | გამოწვის ჟურნალები (გამოწვის ჩანაწერი)                                                                |                                   |
| field, row                                                                             | ველი; მწკრივი                                                                                         |                                   |
| trial (Your trial, Try it now, Discard trial)                                          | საცდელი პერიოდი (თქვენი საცდელი პერიოდი; სცადეთ ახლა; საცდელის წაშლა)                                 | Never "სტუმარი".                  |
| Typing amounts                                                                         | რაოდენობების შეყვანა                                                                                  |                                   |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | გამოწვა (Orton-ის კონუსებით; ტემპერატურით, კონტროლერის პროგრამის მსგავსად)                            |                                   |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | ჭიქურის სიმკვრივე (კუთრი წონა; ბომეს გრადუსები; პინტის წონა)                                          |                                   |
| Light or dark, Colors                                                                  | ღია ან მუქი; ფერები                                                                                   |                                   |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | პარტიის წონა (გრამები; ფუნტი და უნცია); გრამები დაბეჭდილ სიაში                                        |                                   |
| Lead (Off, On, Turn lead on, Keep it off)                                              | ტყვია (გამორთულია; ჩართულია; ტყვიის ჩართვა; გამორთული დატოვება)                                       |                                   |
| English terms (Show the English after key terms)                                       | ინგლისური ტერმინები (ინგლისურის ჩვენება ძირითადი ტერმინების შემდეგ)                                   |                                   |
| Translation notice (About this translation, Suggest a correction, Read the English)    | ამ თარგმანის შესახებ; შესწორების შეთავაზება; ინგლისურად წაკითხვა                                      |                                   |
| Trash                                                                                  | სანაგვე ყუთი                                                                                          |                                   |
| Remove (Yes, remove), Delete my account                                                | წაშლა (დიახ, წაშლა); ჩემი ანგარიშის წაშლა                                                             |                                   |

### 2.9 Signing in

| English           | Georgian                                        | Notes                   |
| ----------------- | ----------------------------------------------- | ----------------------- |
| two-step sign-in  | ორფაქტორიანი ავთენტიფიკაცია (ორეტაპიანი შესვლა) | Google / Apple `ka-GE`. |
| authenticator app | ავთენტიფიკატორის აპი                            |                         |
| setup key         | დაყენების გასაღები                              |                         |
| QR code           | QR კოდი                                         |                         |
| passkey           | შესვლის გასაღები (passkey)                      | Native check.           |
| recovery code     | აღდგენის კოდი                                   |                         |
| security key      | უსაფრთხოების გასაღები                           |                         |
| sign in           | შესვლა                                          |                         |
| sign out          | გასვლა                                          |                         |
| account           | ანგარიში                                        |                         |
| password          | პაროლი                                          |                         |
| trusted device    | სანდო მოწყობილობა                               |                         |

### 2.10 Round 14+ technical and UI additions

| English                                                                                                                          | Georgian                                                                                                                                                            | Notes                                                              |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                                                             | სტალის დიაგრამა (გაუდნობელი, მქრქალი, ნახევრად მქრქალი, პრიალა, არასაკმარისად გამომწვარი, დაბზარული)                                                                | **show English**. Native check.                                    |
| dry SG (SG of the dry materials)                                                                                                 | მშრალი კუთრი წონა (მშრალი მასალების კუთრი წონა)                                                                                                                     | No source. Native check.                                           |
| cristobalite inversion                                                                                                           | კრისტობალიტის ინვერსია                                                                                                                                              | Beside _კვარცის ინვერსია_.                                         |
| porcelain stone                                                                                                                  | ფაიფურის ქვა                                                                                                                                                        | Keep Chinese 瓷石 where English has it.                            |
| synthetic ash                                                                                                                    | სინთეზური ნაცრის შემცვლელი                                                                                                                                          | Keep Japanese 土灰, 藁灰, 柞灰 where English has them.             |
| rice-straw ash                                                                                                                   | ბრინჯის ჩალის ნაცარი                                                                                                                                                |                                                                    |
| sludge (dried glaze sludge)                                                                                                      | ნალექი (გამშრალი ჭიქურის ნალექი)                                                                                                                                    |                                                                    |
| Famous glazes                                                                                                                    | ცნობილი ჭიქურები                                                                                                                                                    | Page & menu title.                                                 |
| Solve for a target                                                                                                               | გამოთვლა სამიზნისთვის                                                                                                                                               | Tool name.                                                         |
| Blends for test tiles (Line, Biaxial, Triaxial)                                                                                  | ნარევები საცდელი ფილებისთვის (ხაზოვანი, ორმხრივი, სამმხრივი)                                                                                                        | Tool and modes.                                                    |
| Paste in recipes                                                                                                                 | რეცეპტების ჩასმა                                                                                                                                                    | Import page.                                                       |
| Guide titles (`glazing-basics`, `making-a-glaze`, `safe-mixing`, `home-safety`, `firing`, `teaching-glaze-calculation`)          | მოჭიქვა საწყისი პრინციპებიდან; როგორ დავამზადოთ ჭიქური; უსაფრთხო შერევა და ვენტილაცია; არ მოწამლოთ თქვენი ოჯახი; საბაზო ღუმელში გამოწვა; ჭიქურის გამოთვლის სწავლება | Exact parity across front matter, `guides/ka.json`, and `ka.json`. |
| access token, connected app, revoke                                                                                              | წვდომის ტოკენი; დაკავშირებული აპი; გაუქმება                                                                                                                         | Account & MCP pages.                                               |
| tridymite, diatomite                                                                                                             | ტრიდიმიტი; დიატომიტი                                                                                                                                                |                                                                    |
| antimony, phosphorus, zirconium, vanadium                                                                                        | სტიბიუმი; ფოსფორი; ცირკონიუმი; ვანადიუმი                                                                                                                            |                                                                    |
| fluorspar, cryolite, lepidolite, mullite, aplite, halloysite, smectite, montmorillonite, hectorite, sericite, limonite, ilmenite | ფლუორიტი; კრიოლიტი; ლეპიდოლიტი; მულიტი; აპლიტი; ჰალოიზიტი; სმექტიტი; მონტმორილონიტი; ჰექტორიტი; სერიციტი; ლიმონიტი; ილმენიტი                                        |                                                                    |
| sensitiser, oxidiser, caustic, stannosis, skeletal fluorosis                                                                     | სენსიბილიზატორი; მჟანგავი; მწვავე ტუტე; სტანოზი; ჩონჩხის ფლუოროზი                                                                                                   |                                                                    |
| home swab kits, lead-test pens                                                                                                   | სახლის სატესტო ტამპონები; ტყვიის სატესტო კალმები                                                                                                                    |                                                                    |
| squirrel-cage fan, propeller fan, turntable, nitrile gloves, didymium glasses                                                    | ცენტრიდანული ვენტილატორი; ფრთიანი ვენტილატორი; მბრუნავი მაგიდა; ნიტრილის ხელთათმანები; დიდიმიუმის სათვალე                                                           |                                                                    |
| dry-footing, pat, plaque, bending face, plunger, mirror test                                                                     | მოუჭიქავი ძირი; თიხის ფუძე; დასადგამი ფირფიტა; მოხრის მხარე; დგუში; სარკის ტესტი                                                                                    |                                                                    |

## 3. Never translated

From [terms.md](terms.md), unchanged:

- **Formulas and symbols:** SiO₂, Al₂O₃, B₂O₃, K₂O, Na₂O, Li₂O, CaO, MgO, BaO, SrO, ZnO, PbO, Fe₂O₃, FeO, Fe₃O₄, TiO₂, ZrO₂, ZrSiO₄, CoO, Co₃O₄, CuO, MnO₂, Cr₂O₃, SnO₂, P₂O₅, V₂O₅, CaCO₃, CO, CO₂ and the rest; R₂O, RO, R₂O₃, RO₂; KNaO; "×10⁻⁶/°C" and "x 10^-7/K".
- **Cone numbers:** 022 to 42 with their leading zeros (010, 08, 06, 04, 03, 01, 1, 5, 6, 10), and the "o'clock" bend positions.
- **Mesh numbers:** 50, 60, 80, 100, 120, 200, 325 mesh, -325 mesh, "200#".
- **Units:** °C, °F, K, °Bé, °C/h, °F/h, g, kg, mg, µg, ml/mL, L, lb, oz, fl oz, %, mm, cm, m³, mg/m³, µg/m³, µg/dL, µg/mL, µm (inches and feet take **დიუმი** and **ფუტი**).
- **Codes and standards:** N95, P100, FFP2, FFP3, P2, P3, EN 149, EN 140, AS/NZS 1716, HEPA, Class M, ASTM C738, ASTM D-4236, EN 1388, ISO 6486, AS 4371, Directives 84/500/EEC and (EU) 2017/2398, CPG Sec. 545.450, 29 CFR 1910.1053, H-codes (H302, H360FD), GHS08, CAS numbers, IARC group numbers.
- **Names:** Glazecalc; "UMF" beside ზეგერის ფორმულა; Seger, Orton (Orton Ceramic Foundation), Staffordshire, Bullers, Holdcroft.
- **Kiln and equipment makers and products:** Skutt (EnviroVent 2, KilnMaster), L&L (DynaTrol), Bartlett, Dawson (Kiln-Sitter, LT-3), Bracker's; controller presets (Slow Bisque, Fast Bisque, Slow Glaze, Fast Glaze, "User 6"); Digitalfire schedules (BQ1000, PLC6DS, C6DHSC).
- **Materials by trade name:** Ferro and Vibrantz frits (3110, 3124, 3134, 3195, 3249), Fusion frits (F-19 and others), Potterycrafts P3124 and P3195, Custer feldspar (Custer Spar), G-200, G-200 EU, G-200 HP, Mahavir, Minspar 200, Kona F-4, Norflux, FFF, Gerstley Borate, Gillespie Borate, Laguna Borate, Portabor, EPK, Grolleg, Eckalite, Eckaglas, TWVA, HVAR, Zircopax, Superpax, Excelopax, Ultrox, Zircosil, Darvan, Volclay, Bentone, Vansil, NYAD, Alberta Slip, Albany slip, Bayferrox, Mason stains, AMACO.
- **Sources, agencies and suppliers:** Glazy, Digitalfire, Ceramic Arts Network, Ceramics Monthly, HSE, OSHA, NIOSH, IARC, ECHA, FDA, CDC, EPA, NHS, COSHH, NEPSI, Safe Work Australia, WorkSafe New Zealand; Laguna, Potclays, Potterycrafts, Valentine Clays, Sibelco, Imerys, Walker Ceramics; poison services in `safety/en.json`.
- **Placeholders and tags:** `{name}`, `{count}`, `{region}` and the rest, and `<b>`, `<settings>` and other tags.
