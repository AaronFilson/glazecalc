---
title: glaze গণনা শিকোৱা
lead: শ্ৰেণী বা অধ্যয়ন দলৰ বাবে 6 টা অধিবেশন, materials আৰু triaxial tiles ৰ পৰা দুয়োফালে হিচাপ কৰা unity formula আৰু glaze defects লৈকে, প্ৰতিটোতে এটা সমাধান কৰা উদাহৰণ, Glazecalc ত পদক্ষেপ, প্ৰিণ্ট কৰিবলৈ এটা worksheet আৰু পৰীক্ষা কৰিবলৈ প্ৰশ্নসহ.
---

## এই পেকেজৰ বিষয়ে {#about}

এই পেকেজটো যিকোনো লোকে যিয়ে glaze গণনা শিকায় তেওঁলোকৰ বাবে: এখন বিদ্যালয়, এটা studio শ্ৰেণী, কৰ্মৰত মৃৎশিল্পীসকলৰ এটা অধ্যয়ন দল, বা অকলে শিকি থকা এজন মৃৎশিল্পী. ইয়াত ছয়টা অধিবেশন আছে, আৰু প্ৰতিটোৰে ইয়াৰ লক্ষ্য, কি প্ৰস্তুত কৰিব, আচল materials ৰ সৈতে এটা সমাধান কৰা উদাহৰণ, Glazecalc ত কেনেকৈ কৰিব, এটা worksheet আৰু পৰীক্ষা কৰিবলৈ প্ৰশ্ন আছে.

অধিবেশনসমূহৰ ক্ৰম এটা প্ৰকাশিত অধ্যয়ন দলৰ অনুসৰি: জাপানৰ Ibaraki Prefectural Industrial Technology Center ৰ 陶磁器釉薬技術研究会 (ceramic glaze study group), যিয়ে 2015 চনত 12 জন যুৱ মৃৎশিল্পীৰ বাবে ছয়টা অধিবেশন চলাইছিল আৰু ইয়াৰ গৱেষণা প্ৰতিবেদনত সেইবোৰ প্ৰকাশ কৰিছিল. Kasama college of ceramic art ত ইয়াৰ পৰৱৰ্তী পাঠ্যক্ৰমত 42, 90 আৰু 78 টা glazes ৰ তিনিটা tile assignment দিয়া হৈছিল, প্ৰতিটো oxidation আৰু reduction ত fire কৰা হৈছিল. **Glazecalc এই কেন্দ্ৰ বা মহাবিদ্যালয়ৰ সৈতে জড়িত নহয়.** আমি তেওঁলোকৰ প্ৰকাশিত ৰূপৰেখাৰ ক্ৰম অনুসৰণ কৰিছোঁ, আৰু তলত ইয়াৰ উদ্ধৃতি দিছোঁ; ইয়াৰ লিখনী, উদাহৰণ আৰু worksheets আমাৰ নিজৰ. আন দেশৰ পাঠ্যক্ৰমসমূহে প্ৰায় একে ক্ৰমতে একে পদক্ষেপ শিকায়: তুৰস্কৰ Bilecik Şeyh Edebali University ৰ SCT305, আমেৰিকাৰ Glendale Community College ৰ ART 195, জাৰ্মানীৰ ceramics বিদ্যালয়সমূহৰ বাবে Rhineland-Palatinate পাঠ্যক্ৰম, আৰু তাইৱানৰ শিক্ষকসকলৰ বাবে 李堅萍 ৰ 2006 চনৰ গৱেষণাপত্ৰ.

Table: ছয়টা অধিবেশন
Label: ছয়টা অধিবেশন

| অধিবেশন | বিষয়                                    | Glazecalc ত                        |
| ------- | ---------------------------------------- | ---------------------------------- |
| 1       | Materials, সিহঁতে কি কৰে, triaxial tiles | Materials, Blends (triaxial)       |
| 2       | ৰসায়ন: মৌল, সূত্ৰ, moles                | এটা material ৰ পৃষ্ঠা              |
| 3       | unity formula পঢ়া, silica–alumina chart | recipe পৃষ্ঠা, Stull chart         |
| 4       | recipe ৰ পৰা unity formula লৈ            | unity formula কেনেকৈ হিচাপ কৰা হয় |
| 5       | unity formula ৰ পৰা recipe লৈ            | লক্ষ্যৰ বাবে solve কৰক             |
| 6       | clay body আৰু glaze defects              | Limits, তুলনা কৰক                  |

### কেনেকৈ ব্যৱহাৰ কৰিব

- প্ৰতিটো অধিবেশনত প্ৰায় 2 ঘণ্টা লাগে. অধিবেশন 4 আৰু 5 ত calculator, আৰু প্ৰতি যোৰৰ বাবে Glazecalc থকা এটা কম্পিউটাৰ বা ফোন লাগে.
- সমাধান কৰা উদাহৰণসমূহত জাপানত বিক্ৰী হোৱা materials আৰু Glazecalc ৰ standard library ৰ সংখ্যা ব্যৱহাৰ কৰা হৈছে: 福島長石 (Fukushima feldspar), whiting (石灰石, calcium carbonate), এটা kaolin আৰু silica (珪石). আপোনাৰ হাতত থাকিলে আপোনাৰ নিজৰ supplier ৰ analysis ব্যৱহাৰ কৰক: ইয়াক [materials পৃষ্ঠা](/material) ত যোগ কৰক, তেতিয়া সংখ্যা সলনি হয়, কিন্তু পদ্ধতি নহয়.
- Firing হৈছে SK 8, {{2282 °F; 1250 °C}} নামমাত্ৰ. আপোনাৰ শ্ৰেণীয়ে যিটো cone লৈ fire কৰে সেইটো ব্যৱহাৰ কৰক; [SK cone-লৈ firing](/guides/firing#sk-cones) এ SK সংখ্যাবোৰ ব্যাখ্যা কৰে.
- Worksheet বা tile map প্ৰিণ্ট কৰিবলৈ, browser ৰ পৰা এই পৃষ্ঠাটো প্ৰিণ্ট কৰক. Recipes, blends আৰু টোকা সংৰক্ষণ কৰিবলৈ এটা বিনামূলীয়া account লাগে.

> [!WARNING]
> অধিবেশন 1, 3 আৰু 6 হৈছে লেবৰ কাম: শুকান materials ওজন কৰা আৰু firing. কোনোবাই এটা material ওজন কৰাৰ আগতে [সবাতোকৈ গুৰুত্বপূৰ্ণ অভ্যাসসমূহ](/guides/safe-mixing#habits) পঢ়ক. শুকান glaze dust হৈছে প্ৰধান বিপদ.

## অধিবেশন 1: Materials আৰু triaxial tiles {#materials}

> [!WARNING]
> শুকান materials লাহেকৈ ওজন কৰক, ভিজাকৈ চাফা কৰক, আৰু পাউডাৰ শুকান হৈ থকা সময়ত ভালদৰে fit হোৱা respirator পিন্ধক. প্ৰথমে [প্ৰধান বিপদ: dust](/guides/safe-mixing#the-main-hazard) আৰু [Respirator](/guides/safe-mixing#respirators) পঢ়ক.

### লক্ষ্যসমূহ

- glaze ত থকা তিনিটা কামৰ নাম কওক: glass former, flux আৰু stabilizer.
- সিহঁতে অনা oxides অনুসৰি 4 টা সাধাৰণ materials সজাওক.
- এটা triaxial blend সাজু কৰক, আৰু ইয়াৰ tiles বোৰক মানচিত্ৰ হিচাপে পঢ়ক.

### প্ৰস্তুতি

- 福島長石, whiting, এটা kaolin আৰু silica ৰ এটাকৈ বেগ, বা আপোনাৰ শ্ৰেণীৰ হাতত থকা materials.
- তলৰ [triaxial tile map](#tile-maps), প্ৰিণ্ট কৰা, আৰু প্ৰতিটো ত্ৰিভুজৰ বাবে প্ৰতিজন শিক্ষাৰ্থীৰ 21 টা test tiles.
- আগৰ এটা triaxial ৰ পৰা fire কৰা tiles, যদি আপোনাৰ হাতত আছে, চাবলৈ ঘূৰাই দিবলৈ.

### সমাধান কৰা উদাহৰণ

Glazecalc ৰ library ৰ পৰা লোৱা প্ৰতিটো material ৰ analysis এ fire কৰাৰ পিছত ই এৰি যোৱা oxides দিয়ে. Loss on ignition (LOI) হৈছে যি অংশ জ্বলি যায়.

Table: চাৰিটা materials আৰু সিহঁতে কি আনে (ওজন অনুসৰি percent, library ৰ পৰা)
Label: চাৰিটা materials

| Material            | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | ইয়াৰ কাম                            |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ------------------------------------ |
| 福島長石 (feldspar) | 65.4 | 19.53 | 10.76 | 3.77 |  0.49 |  0.18 | Flux, নিজৰ alumina আৰু silica ৰ সৈতে |
| Whiting (石灰石)    |    – |     – |     – |    – | 56.03 | 43.97 | Flux (calcium)                       |
| EPK Kaolin          | 45.7 |  37.4 |  0.33 | 0.06 |  0.18 |  13.9 | Stabilizer: প্ৰধান alumina           |
| Silica (珪石)       |  100 |     – |     – |    – |     – |     – | Glass former                         |

কেৱল feldspar SK 8 ত গলি এটা কঠিন কাচ হয়; কেৱল whiting নগলে; কেৱল silica নগলে. মিহলি কৰিলে সিহঁতৰ যিকোনো এটাতকৈ বহুত ভালদৰে গলে. এটা triaxial blend এ ক'ত গলে দেখুৱায়: তলৰ tile map এ তিনিওটাক ~20% খোজত (90 ৰ ভিতৰত 18) আগবঢ়ায়, প্ৰতিটো tile ত 10% kaolin ৰ সৈতে.

::shops

### Glazecalc ত

1. [materials পৃষ্ঠা](/material) ত প্ৰতিটো material খোলক, বা ইয়াৰ ৰাজহুৱা পৃষ্ঠা, যেনে [Fukushima Feldspar](/materials/fukushima-feldspar). ই কোনবোৰ oxides আনে টোকি ৰাখক.
2. তিনিটা recipe বনাওক: 福島長石 90 ৰ সৈতে kaolin 10, whiting 90 ৰ সৈতে kaolin 10, আৰু silica 90 ৰ সৈতে kaolin 10. [Blends](/blends) ত **Triaxial (3 টা recipe)** আৰু 6 টা rows বাছক: 21 টা tiles, তলৰ মানচিত্ৰৰ দৰেই.
3. প্ৰতিটো tile ৰ বাবে batch বাছক আৰু কি ওজন কৰিব লাগে **প্ৰিণ্ট কৰক**. Firing ৰ পিছত, tiles ৰ চিত্ৰৰ পৰা আপুনি পছন্দ কৰা tiles সমূহ recipe হিচাপে সংৰক্ষণ কৰক.

### Worksheet

Table: Worksheet 1: প্ৰতিটো material এ কি আনে
Label: Worksheet 1

| Material | ই অনা oxides | Glass former, flux নে stabilizer? | LOI (%) |
| -------- | ------------ | --------------------------------- | ------- |
| 福島長石 |              |                                   |         |
| Whiting  |              |                                   |         |
| Kaolin   |              |                                   |         |
| Silica   |              |                                   |         |

### পৰীক্ষা

- কোনটো material এ বেছিভাগ alumina আনে, আৰু glaze ক ইয়াৰ কিয় প্ৰয়োজন?
- ত্ৰিভুজৰ whiting কোণটো অকলে কিয় নগলে?
- ত্ৰিভুজৰ ক'ত আপোনাৰ tiles আটাইতকৈ ভালদৰে গলিছিল, আৰু সেইটো কোন কোণৰ আটাইতকৈ ওচৰত আছিল?

## অধিবেশন 2: আপোনাক লগা ৰসায়ন {#chemistry}

### লক্ষ্যসমূহ

- এটা ৰাসায়নিক সূত্ৰ পঢ়ক: SiO₂, CaO, Al₂O₃, CaCO₃.
- পাৰমাণৱিক ভৰৰ পৰা molar mass হিচাপ কৰক.
- Grams ক moles লৈ সলনি কৰক, আৰু ওলোটাকৈ.

### প্ৰস্তুতি

- প্ৰতিজন শিক্ষাৰ্থীৰ বাবে এখন পৰ্যাবৃত্ত তালিকা, আৰু calculators.
- তলৰ তালিকাৰ পাৰমাণৱিক ভৰ (IUPAC ৰ আদৰ্শ মান, Glazecalc এ ব্যৱহাৰ কৰাৰ দৰে).

### সমাধান কৰা উদাহৰণ

Table: ইয়াত ব্যৱহৃত পাৰমাণৱিক ভৰ (g/mol)
Label: পাৰমাণৱিক ভৰ

| মৌল         | চিহ্ন | পাৰমাণৱিক ভৰ |
| ----------- | ----- | -----------: |
| অক্সিজেন    | O     |       15.999 |
| কাৰ্বন      | C     |       12.011 |
| ছডিয়াম     | Na    |        22.99 |
| এলুমিনিয়াম | Al    |       26.982 |
| ছিলিকন      | Si    |       28.085 |
| পটাছিয়াম   | K     |       39.098 |
| কেলছিয়াম   | Ca    |       40.078 |

এটা সূত্ৰই পৰমাণু গণনা কৰে. SiO₂ হৈছে এটা ছিলিকন আৰু দুটা অক্সিজেন, গতিকে ইয়াৰ এটা mole ৰ ওজন 28.085 + 2 × 15.999 = 60.083 g. Al₂O₃ হৈছে 2 × 26.982 + 3 × 15.999 = 101.961 g. CaO হৈছে 56.077 g, আৰু whiting, CaCO₃, হৈছে 100.086 g; Glazecalc ৰ library এ ইয়াক 100.08 লৈ পূৰ্ণসংখ্যা কৰে.

এটা **mole** হৈছে এটা গণনা, ডজনৰ দৰে: অণুবোৰ যিয়েই নহওক একে সংখ্যা. Moles হৈছে grams ÷ molar mass:

- 25 g silica হৈছে 25 ÷ 60.083 = 0.416 mol SiO₂.
- 20 g whiting হৈছে 20 ÷ 100.08 = 0.200 mol. Kiln ত ই ইয়াৰ carbon dioxide (CO₂, 44.009 g/mol) হেৰুৱায় আৰু 0.200 mol CaO এৰি যায়, যাৰ ওজন 0.200 × 56.077 = 11.2 g. সেই হ্ৰাসেই ইয়াৰ LOI: 43.97%.

### Glazecalc ত

1. [Whiting](/materials/whiting) আৰু [Silica](/materials/silica) খোলক: প্ৰতিটো পৃষ্ঠাই সূত্ৰ আৰু ইয়াৰ ওজন দিয়ে.
2. পৃষ্ঠাটোৰ সৈতে হাতেৰে এটা molar mass পৰীক্ষা কৰক.

### Worksheet

Table: Worksheet 2: molar mass আৰু moles
Label: Worksheet 2

| Oxide বা material | সূত্ৰ | Molar mass (g/mol) | Grams | Moles |
| ----------------- | ----- | ------------------ | ----- | ----- |
| Silica            | SiO₂  |                    | 30    |       |
| Alumina           | Al₂O₃ |                    | 10    |       |
| Calcium oxide     | CaO   |                    | 5     |       |
| Whiting           | CaCO₃ |                    | 15    |       |

### পৰীক্ষা

- এটা mole SiO₂ ৰ ওজন কিমান grams, আৰু সেইটো কেনেকৈ হিচাপ কৰা হয়?
- 20 g whiting এ fire কৰা glaze ত 20 g তকৈ কম কিয় এৰি যায়?
- আমি oxides ক grams ৰ সলনি moles ৰে কিয় তুলনা কৰোঁ?

## অধিবেশন 3: unity formula পঢ়া {#reading-the-formula}

> [!WARNING]
> glaze ত ৰং দিয়াৰ অৰ্থ হৈছে colorants ওজন কৰা, যাৰ কিছুমানক base materials তকৈ বেছি যত্ন লাগে. প্ৰথমে [সবাতোকৈ যত্ন লাগে এনে উপকৰণ](/guides/safe-mixing#materials) পঢ়ক.

### লক্ষ্যসমূহ

- unity formula (ゼーゲル式, Seger formula) ৰ তিনিটা স্তম্ভ পঢ়ক: fluxes, stabilizer, glass former.
- silica–alumina chart ত এটা glaze বিচাৰক, আৰু chart এ কি কব পাৰে আৰু কি নোৱাৰে সেয়া জানক.
- সাজু glaze এটাত খোজত ৰং দিয়ক, আৰু ইয়াক নথিভুক্ত কৰক.

### প্ৰস্তুতি

- তলৰ unity formula, ডাঙৰকৈ লিখা.
- এটা সাজু transparent glaze, আৰু red iron oxide (弁柄) ৰ দৰে এটা colorant.

### সমাধান কৰা উদাহৰণ

অধিবেশন 4 ৰ glaze, 福島長石 45, whiting 20, kaolin 10 আৰু silica 25, ৰ এই unity formula আছে (Glazecalc ৰ সংখ্যা, পূৰ্ণ কৰা):

Table: তিনিটা স্তম্ভত এটা unity formula
Label: এটা unity formula

| Fluxes (RO, R₂O) | Stabilizer (R₂O₃) | Glass former (RO₂) |
| ---------------- | ----------------- | ------------------ |
| K₂O 0.18         | Al₂O₃ 0.43        | SiO₂ 3.45          |
| Na₂O 0.10        |                   |                    |
| CaO 0.72         |                   |                    |

- fluxes ৰ যোগফল 1: সেইটোৱেই সূত্ৰৰ নিয়ম. আন প্ৰতিটো সংখ্যা হৈছে fluxes ৰ প্ৰতিটো mole ৰ বাবে moles.
- silica ৰ পৰা alumina লৈ 3.45 ÷ 0.43, প্ৰায় 8: এটা সাধাৰণ glossy glaze.
- বেছিভাগ flux হৈছে calcium, বেছিভাগ জাপানী lime glazes (石灰釉) ৰ দৰে.

পথালিকৈ silica আৰু ওপৰলৈ alumina থকা এখন chart এ প্ৰতিটো glaze ক এটা বিন্দু হিচাপে ৰাখে. Seger ৰ পৰীক্ষা আৰু Stull ৰ 1912 চনৰ chart এই ধৰণৰ, আৰু এটা 釉性状図 এ ইয়াত শ্ৰেণীৰ নিজা fire কৰা tiles চিহ্নিত কৰে. Glazecalc ৰ recipe পৃষ্ঠাই Stull chart আঁকে, আৰু এই glaze ইয়াৰ bright অঞ্চলত বহে. Stull ৰ অঞ্চলবোৰ তেওঁৰ নিজৰ fluxes আৰু firing ৰ পৰা আহে: এটা নিৰ্দেশক, ভৱিষ্যদ্বাণী নহয়. তলৰ [tile grid](#tile-maps) এ এটা শ্ৰেণীক নিজৰ firing ত নিজৰ chart আঁকিবলৈ দিয়ে.

::stull-chart

যিটো সাজু glaze ৰ recipe আপুনি নাজানে তাক ৰং দিবলৈ, Glazecalc এ ইয়াৰ formula হিচাপ কৰিব নোৱাৰে. তাৰ সলনি 100 ৰ ওপৰত colorant যোগ কৰক: 100 g শুকান glaze ত 1, 2 আৰু 3 g iron oxide, প্ৰতিটোত এটাকৈ tile, oxidation আৰু reduction ত fire কৰা.

### Glazecalc ত

1. [recipe পৃষ্ঠা](/recipe) ত ওপৰৰ recipe লিখক আৰু ইয়াৰ **Unity formula** আৰু **Stull chart** পঢ়ক.
2. silica 25 ৰ পৰা 35 লৈ সলনি কৰক, আৰু বিন্দুটো সোঁফালে যোৱা চাওক.
3. যিটো base ৰ recipe আপোনাৰ হাতত আছে, colorant টো এটা addition বনাওক আৰু ইয়াক খোজত আগবঢ়াবলৈ [Blends](/blends) ত এটা line blend ব্যৱহাৰ কৰক.

### Worksheet

Table: Worksheet 3: সাজু glaze এটাত এটা colorant
Label: Worksheet 3

| Tile | Colorant (প্ৰতি 100 g ত g) | Oxidation: দেখিবলৈ কেনেকুৱা | Reduction: দেখিবলৈ কেনেকুৱা |
| ---- | -------------------------- | --------------------------- | --------------------------- |
| 1    | 0                          |                             |                             |
| 2    | 1                          |                             |                             |
| 3    | 2                          |                             |                             |
| 4    | 3                          |                             |                             |

### পৰীক্ষা

- unity formula ত, কোনটো স্তম্ভৰ যোগফল 1 হয়?
- এই glaze ৰ silica to alumina ratio কি, আৰু ই কি ইংগিত দিয়ে?
- chart ৰ bright অঞ্চলত থকা এটা বিন্দুৱেও আপোনাৰ kiln ত matte tile কিয় দিব পাৰে?

## অধিবেশন 4: recipe ৰ পৰা unity formula লৈ {#recipe-to-formula}

### লক্ষ্যসমূহ

- হাতেৰে এটা recipe ৰ পৰা unity formula হিচাপ কৰক.
- Glazecalc ৰ নিজৰ হিচাপৰ সৈতে ইয়াক মিলাই চাওক.

### প্ৰস্তুতি

- Worksheet 4, অধিবেশন 1 ৰ পৰা চাৰিটা analyses, আৰু calculators.

### সমাধান কৰা উদাহৰণ

recipe: 福島長石 45, whiting 20, EPK kaolin 10, silica 25. প্ৰতিটো পৰিমাণ grams হিচাপে লওক. প্ৰতিটো material ৰ বাবে, grams × oxide ৰ percent ÷ 100 ÷ ইয়াৰ molar mass এ ইয়াৰ moles দিয়ে. তালিকাই প্ৰধান oxides দিয়ে; Glazecalc এ traces সমূহো গণনা কৰে (kaolin ৰ iron আৰু titanium, feldspar ৰ magnesium).

Table: batch (100 g) ত প্ৰতিটো oxide ৰ moles
Label: batch ত moles

| Material | Grams |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| -------- | ----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石 |    45 | 0.0514 | 0.0274 | 0.0039 | 0.0862 | 0.4898 |
| Whiting  |    20 |      – |      – | 0.1998 |      – |      – |
| Kaolin   |    10 | 0.0004 | 0.0001 | 0.0003 | 0.0367 | 0.0761 |
| Silica   |    25 |      – |      – |      – |      – | 0.4161 |
| Total    |   100 | 0.0518 | 0.0275 | 0.2041 | 0.1229 | 0.9820 |

fluxes ৰ যোগফল 0.0518 + 0.0275 + 0.2041 + 0.0014 (magnesia) = 0.2847 mol. প্ৰতিটো total ক ইয়াৰে ভাগ কৰক:

- K₂O 0.0518 ÷ 0.2847 = 0.18; Na₂O 0.10; CaO 0.72.
- Al₂O₃ 0.1229 ÷ 0.2847 = 0.43.
- SiO₂ 0.9820 ÷ 0.2847 = 3.45.

সেয়াই অধিবেশন 3 ৰ সূত্ৰ.

### Glazecalc ত

1. [recipe পৃষ্ঠা](/recipe) ত recipe লিখক.
2. **unity formula কেনেকৈ হিচাপ কৰা হয়** খোলক. ই এই recipe ৰ সংখ্যাৰ সৈতে এই পদক্ষেপবোৰ দেখুৱায়: grams, প্ৰতিটো material ত প্ৰতিটো oxide ৰ moles, totals, আৰু fluxes ৰে ভাগ কৰা.
3. আপোনাৰ worksheet ৰ সৈতে প্ৰতিটো শাৰী তুলনা কৰক. তাৰ পিছত এটা amount সলনি কৰক আৰু কেৱল সেইটোৱে সলনি কৰা স্তম্ভটো হিচাপ কৰক.

### Worksheet

Table: Worksheet 4: recipe ৰ পৰা unity formula লৈ
Label: Worksheet 4

| Material | Grams | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| -------- | ----- | --- | ---- | --- | ----- | ---- |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
| Total    |       |     |      |     |       |      |
| ÷ fluxes |       |     |      |     |       |      |

### পৰীক্ষা

- যিকোনো batch আকাৰে একে unity formula কিয় দিয়ে?
- kaolin এ কোনবোৰ oxides আনে, আৰু ইয়াত সেইবোৰৰ কোনটো আটাইতকৈ গুৰুত্বপূৰ্ণ?
- whiting ৰ LOI সূত্ৰৰ পৰা কিয় বাদ দিয়া হয়?

## অধিবেশন 5: unity formula ৰ পৰা recipe লৈ {#formula-to-recipe}

### লক্ষ্যসমূহ

- এটা target formula ৰ বাবে materials বাছক, আৰু প্ৰতিটো কিমান লাগিব হিচাপ কৰক.
- লক্ষ্যৰ বাবে solve কৰক ব্যৱহাৰ কৰক, আৰু ই কিমান ওচৰ চাপে কওক.

### প্ৰস্তুতি

- তলৰ target, worksheet 5, আৰু calculators; account ৰ সৈতে Glazecalc.

### সমাধান কৰা উদাহৰণ

target: 0.2 K₂O, 0.1 Na₂O, 0.7 CaO, 0.4 Al₂O₃ আৰু 4.0 SiO₂. materials বোৰ এই ক্ৰমত লওক, প্ৰতিটো সেই oxide ৰ বাবে যিটো কেৱল ইহে আনিব পাৰে:

1. **feldspar, potash আৰু soda ৰ বাবে.** 福島長石 ৰ এটা unit (536.8 g, যি ওজনত এটা mole fluxes থাকে) এ 0.94 mol K₂O আৰু Na₂O আনে. target ক 0.3 লাগে, গতিকে 0.3 ÷ 0.94 = 0.319 units: 171.4 g. ই 0.015 CaO, 0.328 Al₂O₃ আৰু 1.865 SiO₂ ও আনে.
2. **Whiting, বাকী থকা calcium ৰ বাবে.** 0.7 − 0.015 = 0.685 mol × 100.08 = 68.6 g.
3. **Kaolin, বাকী থকা alumina ৰ বাবে.** 0.4 − 0.328 = 0.072 mol. EPK kaolin ত 272.6 g ত এটা mole Al₂O₃ থাকে, গতিকে 19.6 g, যিয়ে 0.149 SiO₂ ও আনে.
4. **Silica, বাকী থকাৰ বাবে.** 4.0 − 1.865 − 0.149 = 1.986 mol × 60.083 = 119.3 g.

batch হৈছে 379.0 g. percent হিচাপে: 福島長石 45.2, whiting 18.1, kaolin 5.2, silica 31.5. feldspar এ potash ৰ পৰা soda ৰ অনুপাত ঠিক কৰে, গতিকে recipe এ 0.195 K₂O আৰু 0.104 Na₂O দিয়ে: target ৰ ওচৰত, ঠিক তাত নহয়.

### Glazecalc ত

1. [লক্ষ্যৰ বাবে solve কৰক](/solve) খোলক, **এটা unity formula** বাছক, আৰু target টাইপ কৰক.
2. **উপকৰণ** ৰ অধীনত, ইয়াক 福島長石, whiting, EPK kaolin আৰু silica দিয়ক, আৰু **Solve** বাছক.
3. ই 福島長石 44.9, whiting 18.2, kaolin 5.6 আৰু silica 31.3, আৰু প্ৰতিটো oxide কিমান ওচৰ চাপে তাৰ এখন তালিকা দিয়ে. আপোনাৰ হাতেৰে কৰা হিচাপৰ সৈতে ইয়াক তুলনা কৰক: solver এ প্ৰতিটো trace গণনা কৰে, আৰু চাৰিটা materials এ অনুমতি দিয়া শ্ৰেষ্ঠ মিল বিচাৰি উলিয়ায়.
4. **এটা নতুন recipe হিচাপে খোলক**, আৰু recipe পৃষ্ঠাত ইয়াক পৰীক্ষা কৰক.

### Worksheet

Table: Worksheet 5: target ৰ পৰা recipe লৈ
Label: Worksheet 5

| পদক্ষেপ | Material | কোনটো oxide ৰ বাবে | লগা moles | Grams | লগতে আনে |
| ------- | -------- | ------------------ | --------- | ----- | -------- |
| 1       |          |                    |           |       |          |
| 2       |          |                    |           |       |          |
| 3       |          |                    |           |       |          |
| 4       |          |                    |           |       |          |

### পৰীক্ষা

- feldspar প্ৰথমে কিয় হিচাপ কৰা হয়?
- এই চাৰিটা materials এ ঠিক 0.2 K₂O আৰু 0.1 Na₂O কিয় দিব নোৱাৰে?
- magnesia আনিবলৈ আপুনি materials বোৰত কি যোগ কৰিব?

## অধিবেশন 6: clay body আৰু glaze defects {#body-and-defects}

> [!WARNING]
> এটা fire কৰা glaze এ খাদ্য আৰু পানীয়লৈ ধাতু এৰিব পাৰে, আৰু এনে কৰি থকা অৱস্থাত ই দেখিবলৈ নিখুঁত হ'ব পাৰে. Barium বেছি থকা বা copper থকা glazes, আৰু lead থকা যিকোনো glaze এ leach কৰিব পাৰে. কেৱল fire কৰা পাত্ৰটোৰ laboratory leach test এহে ই কি এৰে দেখুৱায়; কোনো গণনাই নোৱাৰে. [Food safety](/guides/glazing-basics#food-safety) আৰু [সবাতোকৈ যত্ন লাগে এনে উপকৰণ](/guides/safe-mixing#materials) পঢ়ক.

### লক্ষ্যসমূহ

- এটা body ৰ সংকোচন আৰু পানী শোষণ জোখক.
- সাধাৰণ defects, সিহঁতৰ সাধাৰণ কাৰণ আৰু এটা প্ৰথম প্ৰতিকাৰৰ নাম কওক.
- কোনবোৰ defects এ ware অসুৰক্ষিত কৰে সেয়া জানক.

### প্ৰস্তুতি

- আপোনাৰ clay body ৰ test bars, ভিজা অৱস্থাত 100 mm ব্যৱধানত চিহ্নিত, fire কৰা আৰু fire নকৰা.
- defects থকা tiles, যদি আপোনাৰ হাতত আছে: crazing, crawling, pinholes, running.

### সমাধান কৰা উদাহৰণ

- **সংকোচন (Shrinkage)**: (চিহ্নিত দৈৰ্ঘ্য − fire কৰা দৈৰ্ঘ্য) ÷ চিহ্নিত দৈৰ্ঘ্য × 100. 100 mm ব্যৱধানৰ চিহ্ন যিবোৰ firing ৰ পিছত 88 mm জোখা হয়: 12% সংকোচন.
- **পানী শোষণ (Water absorption)**: (ভিজোৱাৰ পিছৰ ওজন − শুকান ওজন) ÷ শুকান ওজন × 100. 50.0 g ৰ এটা fire কৰা bar যাৰ ওজন ভিজোৱাৰ পিছত 50.6 g হয়: 1.2%.

Table: unity formula ত defects, কাৰণ আৰু এটা প্ৰথম প্ৰতিকাৰ
Label: Defects

| Defect    | সাধাৰণ কাৰণ                             | চেষ্টা কৰিবলৈ এটা প্ৰথম প্ৰতিকাৰ                 |
| --------- | --------------------------------------- | ------------------------------------------------ |
| Crazing   | glaze body তকৈ বেছি সংকুচিত হয়         | কম K₂O আৰু Na₂O; বেছি calcium, magnesia বা boron |
| Shivering | glaze body তকৈ বহুত কম সংকুচিত হয়      | বেছি K₂O আৰু Na₂O                                |
| Running   | অতি কম alumina, বা অতি ডাঠ              | বেছি alumina; এটা পাতল আস্তৰণ                    |
| Crawling  | ধূলিময় bisque, বা ফাটি যোৱা ডাঠ আস্তৰণ | bisque চাফা কৰক; এটা পাতল আস্তৰণ                 |
| Pinholes  | ভাল নোহোৱা গেছৰ বুদবুদ                  | firing ৰ শীৰ্ষত এটা hold; এটা পাতল আস্তৰণ        |

[Glaze fit আৰু defects](/guides/glazing-basics#fit-and-defects) এ প্ৰতিটোকে ব্যাখ্যা কৰে, crazing ৰ বাবে ice-water test সহ. খাদ্য বা পানীয়ৰ বাবে crazed বা shivered ware ব্যৱহাৰ নকৰিব.

::food-limits

### Glazecalc ত

1. [recipe পৃষ্ঠা](/recipe) ত আপোনাৰ এটা glaze ৰ বাবে **Limits** পেনেল, আৰু ইয়াৰ হিচাপ কৰা expansion পঢ়ক.
2. recipe টো কপি কৰক, কিছু feldspar ৰ সলনি whiting সলনি কৰক, আৰু দুয়োটা **তুলনা কৰক**: expansion কোন দিশে গ'ল?

### Worksheet

Table: Worksheet 6: clay body
Label: Worksheet 6

| Bar | চিহ্নিত দৈৰ্ঘ্য (mm) | Fire কৰা দৈৰ্ঘ্য (mm) | সংকোচন (%) | শুকান ওজন (g) | ভিজা ওজন (g) | শোষণ (%) |
| --- | -------------------- | --------------------- | ---------- | ------------- | ------------ | -------- |
| 1   | 100                  |                       |            |               |              |          |
| 2   | 100                  |                       |            |               |              |          |

### পৰীক্ষা

- কোনটো defect এনে এটা glaze ৰ পৰা হয় যি ইয়াৰ body তকৈ বেছি সংকুচিত হয়, আৰু প্ৰথম প্ৰতিকাৰ কি?
- shivered ware খাদ্যৰ বাবে কেতিয়াও কিয় ব্যৱহাৰ কৰিব নালাগে?
- এটা গণনাই আপোনাক কব পাৰেনে যে এটা glaze খাদ্যৰ বাবে সুৰক্ষিত? কিহে পাৰে?

## প্ৰিণ্ট কৰিবলৈ tile maps {#tile-maps}

### Triaxial map: 42 glazes

6 টা rows ৰ সৈতে Blends ৰ বিন্যাসৰ পৰা 21 টা tiles ৰ দুটা ত্ৰিভুজ: ওপৰত tile 1 (feldspar), তলৰ row whiting (বাওঁফালে) ৰ পৰা silica (সোঁফালে) লৈ. ত্ৰিভুজ II হৈছে ত্ৰিভুজ I য'ত প্ৰতি 100 g ৰ ওপৰত 1 g red iron oxide আছে, যি reduction ত celadon (青磁) ৰ ফালে ঘূৰে. oxidation আৰু reduction ত fire কৰিলে, সেয়া 84 টা tiles হয়. পৰিমাণবোৰ প্ৰতি 100 g ত grams.

Table: Triaxial map: 福島長石, whiting আৰু silica, প্ৰতিটো tile ত 10 kaolin সহ
Label: Triaxial map

| Tile (I) | Tile (II) | 福島長石 | Whiting | Silica | Kaolin | I ox | I red | II ox | II red |
| -------- | --------- | -------: | ------: | -----: | -----: | ---- | ----- | ----- | ------ |
| 1        | 22        |       90 |       0 |      0 |     10 |      |       |       |        |
| 2        | 23        |       72 |      18 |      0 |     10 |      |       |       |        |
| 3        | 24        |       72 |       0 |     18 |     10 |      |       |       |        |
| 4        | 25        |       54 |      36 |      0 |     10 |      |       |       |        |
| 5        | 26        |       54 |      18 |     18 |     10 |      |       |       |        |
| 6        | 27        |       54 |       0 |     36 |     10 |      |       |       |        |
| 7        | 28        |       36 |      54 |      0 |     10 |      |       |       |        |
| 8        | 29        |       36 |      36 |     18 |     10 |      |       |       |        |
| 9        | 30        |       36 |      18 |     36 |     10 |      |       |       |        |
| 10       | 31        |       36 |       0 |     54 |     10 |      |       |       |        |
| 11       | 32        |       18 |      72 |      0 |     10 |      |       |       |        |
| 12       | 33        |       18 |      54 |     18 |     10 |      |       |       |        |
| 13       | 34        |       18 |      36 |     36 |     10 |      |       |       |        |
| 14       | 35        |       18 |      18 |     54 |     10 |      |       |       |        |
| 15       | 36        |       18 |       0 |     72 |     10 |      |       |       |        |
| 16       | 37        |        0 |      90 |      0 |     10 |      |       |       |        |
| 17       | 38        |        0 |      72 |     18 |     10 |      |       |       |        |
| 18       | 39        |        0 |      54 |     36 |     10 |      |       |       |        |
| 19       | 40        |        0 |      36 |     54 |     10 |      |       |       |        |
| 20       | 41        |        0 |      18 |     72 |     10 |      |       |       |        |
| 21       | 42        |        0 |       0 |     90 |     10 |      |       |       |        |

### Seger grid: 24 glazes

প্ৰতিটো tile ত একে fluxes আছে, 福島長石 আৰু whiting ৰ পৰা 0.2 KNaO আৰু 0.8 CaO. grid ৰ তললৈ alumina বাঢ়ে, আৰু পথালিকৈ silica বাঢ়ে. অধিবেশন 5 ৰ পদ্ধতিৰে recipes হিচাপ কৰা হৈছিল; প্ৰতিটোৰে Glazecalc ৰ unity formula ইয়াৰ alumina ৰ 0.01 আৰু silica ৰ 0.06 ৰ ভিতৰত আহে. silica বনাম alumina ৰ এখন chart ত প্ৰতিটো tile চিহ্নিত কৰক, আৰু আপোনাৰ নিজৰ অঞ্চলবোৰ আঁকক: matte, glossy, underfired, running.

Table: Seger grid: 0.2 KNaO, 0.8 CaO, ওজন অনুসৰি percent
Label: Seger grid

| Tile | Al₂O₃ | SiO₂ | 福島長石 | Whiting | Kaolin | Silica | Oxidation | Reduction |
| ---- | ----: | ---: | -------: | ------: | -----: | -----: | --------- | --------- |
| 1    |  0.25 |  2.0 |     46.9 |    32.5 |    3.5 |   17.1 |           |           |
| 2    |  0.25 |  2.5 |     41.8 |    28.9 |    3.1 |   26.2 |           |           |
| 3    |  0.25 |  3.0 |     37.6 |    26.1 |    2.8 |   33.5 |           |           |
| 4    |  0.25 |  3.5 |     34.3 |    23.7 |    2.5 |   39.5 |           |           |
| 5    |  0.25 |  4.0 |     31.4 |    21.7 |    2.3 |   44.5 |           |           |
| 6    |  0.25 |  4.5 |     29.0 |    20.1 |    2.2 |   48.7 |           |           |
| 7    |  0.35 |  2.0 |     44.3 |    30.6 |   13.9 |   11.3 |           |           |
| 8    |  0.35 |  2.5 |     39.6 |    27.4 |   12.4 |   20.5 |           |           |
| 9    |  0.35 |  3.0 |     35.9 |    24.8 |   11.2 |   28.0 |           |           |
| 10   |  0.35 |  3.5 |     32.8 |    22.7 |   10.3 |   34.2 |           |           |
| 11   |  0.35 |  4.0 |     30.2 |    20.9 |    9.5 |   39.5 |           |           |
| 12   |  0.35 |  4.5 |     28.0 |    19.4 |    8.8 |   43.9 |           |           |
| 13   |  0.45 |  2.0 |     41.9 |    29.0 |   23.1 |    6.1 |           |           |
| 14   |  0.45 |  2.5 |     37.7 |    26.1 |   20.8 |   15.4 |           |           |
| 15   |  0.45 |  3.0 |     34.3 |    23.7 |   18.9 |   23.0 |           |           |
| 16   |  0.45 |  3.5 |     31.5 |    21.8 |   17.4 |   29.4 |           |           |
| 17   |  0.45 |  4.0 |     29.1 |    20.1 |   16.0 |   34.8 |           |           |
| 18   |  0.45 |  4.5 |     27.0 |    18.7 |   14.9 |   39.4 |           |           |
| 19   |  0.55 |  2.0 |     39.7 |    27.5 |   31.4 |    1.5 |           |           |
| 20   |  0.55 |  2.5 |     35.9 |    24.9 |   28.4 |   10.8 |           |           |
| 21   |  0.55 |  3.0 |     32.8 |    22.7 |   26.0 |   18.5 |           |           |
| 22   |  0.55 |  3.5 |     30.2 |    20.9 |   23.9 |   25.0 |           |           |
| 23   |  0.55 |  4.0 |     28.0 |    19.4 |   22.1 |   30.5 |           |           |
| 24   |  0.55 |  4.5 |     26.1 |    18.1 |   20.6 |   35.3 |           |           |

Glazecalc ৰ Blends এ 3 ৰ পৰা 66 টা tiles ৰ ত্ৰিভুজ আৰু বৰ্গক্ষেত্ৰ বনায়, এই grid নহয়; [recipe পৃষ্ঠা](/recipe) ত যিকোনো tile এটা recipe হিচাপে খোলক আৰু তাৰ পৰা ইয়াৰ batch list প্ৰিণ্ট কৰক.

## উৎসসমূহ {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): ছয়টা অধিবেশন.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: অধিবেশনসমূহৰ তাৰিখ আৰু বিষয়.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: oxidation আৰু reduction ত 42, 90 আৰু 78 টা glazes ৰ পৰৱৰ্তী পাঠ্যক্ৰমৰ assignments.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): কেন্দ্ৰটোৰ নিজা গণনা কাৰ্যক্ৰম.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): 5, 6 আৰু 8 নং সপ্তাহত Seger সূত্ৰ.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): তাইৱানৰ বিদ্যালয়ৰ শিক্ষকসকলৰ বাবে glaze গণনা.
- Glendale Community College, ART 195 পাঠ্যক্ৰমৰ ৰূপৰেখা: 15 ৰ 5 ৰ পৰা 7 নং সপ্তাহত unity formula.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: Glazecalc ৰ library ত 福島長石 ৰ বিশ্লেষণ.
- IUPAC, আদৰ্শ পাৰমাণৱিক ভৰ, Glazecalc ৰ ৰসায়নে ব্যৱহাৰ কৰাৰ দৰে.
