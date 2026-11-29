---
title: Teaching glaze calculation
lead: Iiseshoni ezi-6 zeklasi okanye iqela lofundo, ukusuka kwii-materials nakwii-triaxial tiles ukuya kwi-unity formula ebalwa ngendlela zombini nakwii-glaze defects, nganye inomzekelo obaliweyo, amanyathelo kwi-Glazecalc, i-worksheet yokuprinta nemibuzo yokuhlola.
---

## Malunga nale phakheji {#about}

Le phakheji yeyomntu wonke ofundisa ukubalwa kwe-glaze: isikolo, iklasi yestudiyo, iqela lofundo lababumbi abasebenzayo, okanye umbumbi ozifundela yedwa. Ineeshoni ezintandathu, kwaye nganye ineenjongo zayo, into yokulungiselela, umzekelo obaliweyo nge-materials zokwenyani, indlela yokukwenza kwi-Glazecalc, i-worksheet nemibuzo yokuhlola.

Ukulandelelana kweeseshoni kulandela iqela lofundo elapapashwayo: i-陶磁器釉薬技術研究会 (iqela lofundo lwe-ceramic glaze) le-Ibaraki Prefectural Industrial Technology Center eJapan, elaba neeseshoni ezintandathu kubabumbi abatsha abali-12 ngo-2015 laza lanika ingxelo ngazo kwingxelo yalo yophando. Ikhosi elandelayo ekholejini yobugcisa beceramic yaseKasama yabeka imisebenzi emithathu yee-tiles yee-glaze ezingama-42, ezingama-90 nezingama-78, nganye yatshiswa kwi-oxidation nakwi-reduction. **I-Glazecalc ayidibananga neli ziko okanye nale kholeji.** Silandela ulandelelwano lwe-outline yabo epapashiweyo, kwaye siyicaphula ngezantsi; umbhalo, imizekelo nee-worksheets apha zezethu. Iikhosi kwamanye amazwe zifundisa amanyathelo afanayo ngolandelelwano oluphantse lwafana: i-SCT305 ye-Bilecik Şeyh Edebali University eTurkey, i-ART 195 ye-Glendale Community College e-US, isilabhasi ye-Rhineland-Palatinate yezikolo ze-ceramics eGermany, nephepha lika-李堅萍 lango-2006 lootitshala eTaiwan.

Table: Iiseshoni ezintandathu
Label: Iiseshoni ezintandathu

| Iseshoni | Isihloko                                         | Kwi-Glazecalc                        |
| -------- | ------------------------------------------------ | ------------------------------------ |
| 1        | Ii-materials, into eziyenzayo, ii-triaxial tiles | Materials, Blends (triaxial)         |
| 2        | Ikhemistri: ii-elements, ii-formulas, ii-moles   | Iphepha le-material                  |
| 3        | Ukufunda i-unity formula, i-silica–alumina chart | I-recipe page, i-Stull chart         |
| 4        | Ukusuka kwi-recipe ukuya kwi-unity formula       | Indlela i-unity formula ibalwa ngayo |
| 5        | Ukusuka kwi-unity formula ukuya kwi-recipe       | Solve for a target                   |
| 6        | I-clay body kunye nee-glaze defects              | Limits, Compare                      |

### Indlela yokuyisebenzisa

- Iseshoni nganye ithatha malunga neeyure ezi-2. Iseshoni 4 ne-5 zifuna ii-calculator, nekhompyutha okanye ifowuni ene-Glazecalc kumbini ngamnye.
- Imizekelo ebaliweyo isebenzisa ii-materials ezithengiswa eJapan namanani akwi-standard library ye-Glazecalc: i-福島長石 (Fukushima feldspar), i-whiting (石灰石, i-calcium carbonate), i-kaolin ne-silica (珪石). Sebenzisa uhlalutyo lomthengisi wakho apho unalo: yilongeze kwi-[Materials page](/material), kwaye amanani ayatshintsha, kodwa hayi indlela.
- Ukutshisa ku-SK 8, {{2282 °F; 1250 °C}} ngokwegama. Sebenzisa i-cone etshiswa yiklasi yakho; [Ukutshisa nge-SK cones](/guides/firing#sk-cones) ichaza amanani e-SK.
- Ukuprinta i-worksheet okanye i-tile map, printa eli phepha kwi-browser yakho. Ukugcina ii-recipes, ii-blends namanqaku kufuna i-akhawunti yasimahla.

> [!WARNING]
> Iiseshoni 1, 3 ne-6 ngumsebenzi waselabhoratri: ukulinganisa ii-materials ezomileyo nokutshisa. Ngaphambi kokuba nabani na alinganise i-material, funda [Izinto ezibaluleke ngakumbi ozenzayo rhoqo](/guides/safe-mixing#habits). Uthuli lwe-glaze eyomileyo yeyona ngozi inkulu.

## Iseshoni 1: Ii-materials kunye nee-triaxial tiles {#materials}

> [!WARNING]
> Linganisa ii-materials ezomileyo ngobunono, coca ngamanzi, kwaye unxibe i-respirator elingana kakuhle ngelixa iimpuphu zomile. Funda kuqala [Ingozi enkulu: uthuli](/guides/safe-mixing#the-main-hazard) kunye ne-[Ii-respirator](/guides/safe-mixing#respirators).

### Iinjongo

- Xela imisebenzi emithathu kwi-glaze: i-glass former, i-flux ne-stabilizer.
- Hlela ii-materials eziqhelekileyo ezi-4 ngee-oxides ezizizisayo.
- Lungiselela i-triaxial blend, uze ufunde ii-tiles zayo njengemephu.

### Lungiselela

- Ibhegi nganye ye-福島長石, i-whiting, i-kaolin ne-silica, okanye ii-materials iklasi yakho enazo.
- I-[triaxial tile map](#tile-maps) engezantsi, iprintiweyo, kunye nee-test tiles ezingama-21 kumfundi ngamnye kunxantathu ngamnye.
- Ii-tiles ezitshisiweyo ze-triaxial yangaphambili, ukuba unazo, ukuze zidluliselwe.

### Umzekelo obaliweyo

Uhlalutyo lwe-material nganye, oluvela kwi-library ye-Glazecalc, lunika ii-oxides ezishiywayo emva kokutshisa. I-loss on ignition (LOI) yiloo nto itshayo iphele.

Table: Ii-materials ezine kunye nento eziyizisayo (ipesenti ngobunzima, ukusuka kwi-library)
Label: Ii-materials ezine

| Material            | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Umsebenzi wayo                   |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | -------------------------------- |
| 福島長石 (feldspar) | 65.4 | 19.53 | 10.76 | 3.77 |  0.49 |  0.18 | Flux, ine-alumina ne-silica yayo |
| Whiting (石灰石)    |    – |     – |     – |    – | 56.03 | 43.97 | Flux (calcium)                   |
| EPK Kaolin          | 45.7 |  37.4 |  0.33 | 0.06 |  0.18 |  13.9 | Stabilizer: eyona alumina inkulu |
| Silica (珪石)       |  100 |     – |     – |    – |     – |     – | Glass former                     |

I-feldspar yodwa inyibilika ku-SK 8 ibe yiglasi eqinileyo; i-whiting yodwa ayinyibiliki; i-silica yodwa ayinyibiliki. Zixutyiwe, zinyibilika ngcono kakhulu kunayo nayiphi na yazo yodwa. I-triaxial blend ibonisa apho: i-tile map engezantsi ihambisa ezintathu ngamanyathelo e-~20% (18 kwezi-90), kunye ne-10% ye-kaolin kwi-tile nganye.

::shops

### Kwi-Glazecalc

1. Vula i-material nganye kwi-[Materials page](/material), okanye kwiphepha layo likawonkewonke, njenge-[Fukushima Feldspar](/materials/fukushima-feldspar). Qaphela ukuba ziziphi ii-oxides ezizisayo.
2. Yenza ii-recipes ezintathu: i-福島長石 90 kunye ne-kaolin 10, i-whiting 90 kunye ne-kaolin 10, kunye ne-silica 90 kunye ne-kaolin 10. Kwi-[Blends](/blends), khetha **Triaxial (3 recipes)** kunye nemigca eyi-6: ii-tiles ezingama-21, ezifana nemephu engezantsi.
3. Khetha i-batch ye-tile nganye uze u-**Print** oko kuza kulinganiswa. Emva kokutshisa, gcina ii-tiles ozithandayo njengee-recipes ukusuka kumzobo wee-tiles.

### I-worksheet

Table: I-worksheet 1: into eziswa yi-material nganye
Label: I-worksheet 1

| Material | Ii-oxides ezizisayo | Glass former, flux okanye stabilizer? | LOI (%) |
| -------- | ------------------- | ------------------------------------- | ------- |
| 福島長石 |                     |                                       |         |
| Whiting  |                     |                                       |         |
| Kaolin   |                     |                                       |         |
| Silica   |                     |                                       |         |

### Hlolo

- Yeyiphi i-material ezisa uninzi lwe-alumina, kwaye kutheni i-glaze iyifuna?
- Kutheni ikona ye-whiting kunxantathu inganyibiliki yodwa?
- Kunxantathu, ii-tiles zakho zanyibilika ngcono phi, kwaye oko kwakukufuphi kweyiphi ikona?

## Iseshoni 2: Ikhemistri oyifunayo {#chemistry}

### Iinjongo

- Funda i-chemical formula: SiO₂, CaO, Al₂O₃, CaCO₃.
- Bala i-molar mass ukusuka kwii-atomic weights.
- Guqula ii-grams zibe zii-moles, uze ubuye.

### Lungiselela

- I-periodic table kumfundi ngamnye, kunye nee-calculator.
- Ii-atomic weights kwitheyibhile engezantsi (amanani aqhelekileyo e-IUPAC, njengoko i-Glazecalc iwasebenzisa).

### Umzekelo obaliweyo

Table: Ii-atomic weights ezisetyenziswe apha (g/mol)
Label: Ii-atomic weights

| I-element | Uphawu | I-atomic weight |
| --------- | ------ | --------------: |
| Oxygen    | O      |          15.999 |
| Carbon    | C      |          12.011 |
| Sodium    | Na     |           22.99 |
| Aluminium | Al     |          26.982 |
| Silicon   | Si     |          28.085 |
| Potassium | K      |          39.098 |
| Calcium   | Ca     |          40.078 |

I-formula ibala ii-atoms. I-SiO₂ yi-silicon enye kunye nee-oxygen ezimbini, ngoko i-mole enye yayo ilinganisa 28.085 + 2 × 15.999 = 60.083 g. I-Al₂O₃ yi-2 × 26.982 + 3 × 15.999 = 101.961 g. I-CaO yi-56.077 g, kwaye i-whiting, CaCO₃, yi-100.086 g; i-library ye-Glazecalc iyisondeza ku-100.08.

I-**mole** yinkcazo yenani, njenge-dozen: inani elifanayo lee-molecules nokuba zeziphi na. Ii-moles zingamagremu ÷ i-molar mass:

- I-25 g ye-silica yi-25 ÷ 60.083 = 0.416 mol ye-SiO₂.
- I-20 g ye-whiting yi-20 ÷ 100.08 = 0.200 mol. Kwi-kiln ilahlekelwa yi-carbon dioxide yayo (CO₂, 44.009 g/mol) kwaye ishiya i-0.200 mol ye-CaO, elinganisa 0.200 × 56.077 = 11.2 g. Oko kulahleka yi-LOI yayo: 43.97%.

### Kwi-Glazecalc

1. Vula [Whiting](/materials/whiting) kunye ne-[Silica](/materials/silica): iphepha ngalinye linika i-formula nobunzima bayo.
2. Jonga i-molar mass enye ngesandla ngokuchasene nephepha.

### I-worksheet

Table: I-worksheet 2: i-molar mass kunye nee-moles
Label: I-worksheet 2

| I-oxide okanye i-material | I-formula | I-molar mass (g/mol) | Grams | Moles |
| ------------------------- | --------- | -------------------- | ----- | ----- |
| Silica                    | SiO₂      |                      | 30    |       |
| Alumina                   | Al₂O₃     |                      | 10    |       |
| Calcium oxide             | CaO       |                      | 5     |       |
| Whiting                   | CaCO₃     |                      | 15    |       |

### Hlolo

- Zingaphi ii-grams ezinye i-mole ye-SiO₂ ezilinganisayo, kwaye oko kubalwa njani?
- Kutheni i-20 g ye-whiting ishiya ngaphantsi kwe-20 g kwi-glaze etshisiweyo?
- Kutheni sithelekisa ii-oxides ngee-moles, kungekhona ngee-grams?

## Iseshoni 3: Ukufunda i-unity formula {#reading-the-formula}

> [!WARNING]
> Ukufaka umbala kwi-glaze kuthetha ukulinganisa ii-colorants, ezinye zazo ezifuna ukhathalelo oluninzi kunee-base materials. Funda kuqala [Izinto ezifuna ukhathalelo oluninzi](/guides/safe-mixing#materials).

### Iinjongo

- Funda iikholam ezintathu ze-unity formula (ゼーゲル式, i-Seger formula): ii-fluxes, i-stabilizer, i-glass former.
- Fumana i-glaze kwi-silica–alumina chart, uze wazi into enokuxelwa nengenakuxelwa yichart.
- Faka umbala kwi-glaze eyenziwe ngaphambili ngamanyathelo, uze uyibhale phantsi.

### Lungiselela

- I-unity formula engezantsi, ibhalwe ngokukhulu.
- I-transparent glaze eyenziwe ngaphambili, kunye ne-colorant efana ne-red iron oxide (弁柄).

### Umzekelo obaliweyo

I-glaze yeseshoni 4, i-福島長石 45, i-whiting 20, i-kaolin 10 ne-silica 25, inale unity formula (amanani e-Glazecalc, asondeziweyo):

Table: I-unity formula kwiikholam zayo ezintathu
Label: I-unity formula

| Fluxes (RO, R₂O) | Stabilizer (R₂O₃) | Glass former (RO₂) |
| ---------------- | ----------------- | ------------------ |
| K₂O 0.18         | Al₂O₃ 0.43        | SiO₂ 3.45          |
| Na₂O 0.10        |                   |                    |
| CaO 0.72         |                   |                    |

- Ii-fluxes zidibana zibe ngu-1: lowo ngumthetho we-formula. Elinye inani ngalinye zii-moles kwi-mole nganye yee-fluxes.
- I-silica kwi-alumina yi-3.45 ÷ 0.43, malunga ne-8: i-glossy glaze eqhelekileyo.
- I-calcium yeyona nto ininzi kwi-flux, njengokuba kunjalo kwi-lime glazes ezininzi zaseJapan (石灰釉).

Ishathi ene-silica ngokuthe tye ne-alumina ngokunyuka ibeka i-glaze nganye njengendawo. Iimvavanyo zika-Seger neshathi lika-Stull lango-1912 zilolu hlobo, kwaye i-釉性状図 idweba ii-tiles zeklasi ngokwayo ezitshisiweyo kuyo. I-recipe page ye-Glazecalc izoba i-Stull chart, kwaye le glaze ihlala kwindawo yayo e-bright. Iindawo zika-Stull zivela kwii-fluxes zakhe nokutshisa kwakhe: sisikhokelo, hayi uqikelelo. I-[tile grid](#tile-maps) engezantsi ivumela iklasi ukuba izobe ishathi layo ngokutshisa kwayo.

::stull-chart

Ukufaka umbala kwi-glaze eyenziwe ngaphambili ongayaziyo iresiphi yayo, i-Glazecalc ayikwazi ukubala ifomula yayo. Yongeza i-colorant phezu kwe-100 endaweni yoko: i-100 g ye-glaze eyomileyo kunye ne-1, 2 kunye ne-3 g ye-iron oxide, i-tile enye nganye, itshiswe kwi-oxidation nakwi-reduction.

### Kwi-Glazecalc

1. Kwi-[recipe page](/recipe), faka iresiphi engentla uze ufunde **Unity formula** kunye ne-**Stull chart** yayo.
2. Tshintsha i-silica ukusuka ku-25 ukuya ku-35, uze ubukele inqaku lihamba lisiya ekunene.
3. Kwi-base onayo iresiphi yayo, yenza i-colorant ibe sisongezo uze usebenzise i-line blend kwi-[Blends](/blends) ukuyihambisa ngamanyathelo.

### I-worksheet

Table: I-worksheet 3: i-colorant kwi-glaze eyenziwe ngaphambili
Label: I-worksheet 3

| Tile | Colorant (g nge-100 g) | Oxidation: ibonakala njani | Reduction: ibonakala njani |
| ---- | ---------------------- | -------------------------- | -------------------------- |
| 1    | 0                      |                            |                            |
| 2    | 1                      |                            |                            |
| 3    | 2                      |                            |                            |
| 4    | 3                      |                            |                            |

### Hlolo

- Kwi-unity formula, yeyiphi ikholam edibana ibe ngu-1?
- Yintoni i-silica to alumina ratio yale glaze, kwaye icebisa ntoni?
- Kutheni inqaku elikwindawo e-bright yeshathi lisenokunika i-tile e-matte kwi-kiln yakho?

## Iseshoni 4: Ukusuka kwi-recipe ukuya kwi-unity formula {#recipe-to-formula}

### Iinjongo

- Bala i-unity formula ukusuka kwi-recipe ngesandla.
- Yihlole ngokuchasene nokubala kwe-Glazecalc ngokwayo.

### Lungiselela

- I-worksheet 4, uhlalutyo olune olusuka kwiseshoni 1, kunye nee-calculator.

### Umzekelo obaliweyo

Iresiphi: i-福島長石 45, i-whiting 20, i-EPK kaolin 10, i-silica 25. Thatha isixa ngasinye njengee-grams. Kwi-material nganye, ii-grams × ipesenti ye-oxide ÷ 100 ÷ i-molar mass yayo kunika ii-moles zayo. Itheyibhile inika ii-oxides eziphambili; i-Glazecalc ibala ne-traces kwakhona (i-iron ne-titanium ye-kaolin, i-magnesium ye-feldspar).

Table: Ii-moles ze-oxide nganye kwi-batch (100 g)
Label: Ii-moles kwi-batch

| Material | Grams |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| -------- | ----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石 |    45 | 0.0514 | 0.0274 | 0.0039 | 0.0862 | 0.4898 |
| Whiting  |    20 |      – |      – | 0.1998 |      – |      – |
| Kaolin   |    10 | 0.0004 | 0.0001 | 0.0003 | 0.0367 | 0.0761 |
| Silica   |    25 |      – |      – |      – |      – | 0.4161 |
| Total    |   100 | 0.0518 | 0.0275 | 0.2041 | 0.1229 | 0.9820 |

Ii-fluxes zidibana zibe yi-0.0518 + 0.0275 + 0.2041 + 0.0014 (magnesia) = 0.2847 mol. Yahlula i-total nganye ngayo:

- K₂O 0.0518 ÷ 0.2847 = 0.18; Na₂O 0.10; CaO 0.72.
- Al₂O₃ 0.1229 ÷ 0.2847 = 0.43.
- SiO₂ 0.9820 ÷ 0.2847 = 3.45.

Leyo yifomula yeseshoni 3.

### Kwi-Glazecalc

1. Faka iresiphi kwi-[recipe page](/recipe).
2. Vula **Indlela i-unity formula ibalwa ngayo**. Ibonisa la manyathelo ngamanani ale resiphi: ii-grams, ii-moles ze-oxide nganye kwi-material nganye, ii-totals, nokwahlulwa ngee-fluxes.
3. Thelekisa umgca ngamnye ne-worksheet yakho. Emva koko tshintsha isixa esinye uze ubale ikholam esiyitshintshayo kuphela.

### I-worksheet

Table: I-worksheet 4: i-recipe ukuya kwi-unity formula
Label: I-worksheet 4

| Material | Grams | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| -------- | ----- | --- | ---- | --- | ----- | ---- |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
| Total    |       |     |      |     |       |      |
| ÷ fluxes |       |     |      |     |       |      |

### Hlolo

- Kutheni nabuphi na ubungakanani be-batch bunika i-unity formula efanayo?
- Ziziphi ii-oxides eziziswa yi-kaolin, kwaye yeyiphi kuzo ebaluleke kakhulu apha?
- Kutheni i-LOI ye-whiting ishiywa ngaphandle kwe-formula?

## Iseshoni 5: Ukusuka kwi-unity formula ukuya kwi-recipe {#formula-to-recipe}

### Iinjongo

- Khetha ii-materials ze-target formula, uze ubale ukuba zingaphi nganye.
- Sebenzisa i-Solve for a target, uze utsho ukuba isondela kangakanani.

### Lungiselela

- I-target engezantsi, i-worksheet 5, kunye nee-calculator; i-Glazecalc ene-akhawunti.

### Umzekelo obaliweyo

I-target: 0.2 K₂O, 0.1 Na₂O, 0.7 CaO, 0.4 Al₂O₃ kunye ne-4.0 SiO₂. Thatha ii-materials ngolu luhlu, nganye nge-oxide ekuphela kwayo enokuyizisa:

1. **I-feldspar, ye-potash ne-soda.** Iyunithi enye ye-福島長石 (536.8 g, ubunzima obuphethe i-mole enye yee-fluxes) izisa i-0.94 mol ye-K₂O ne-Na₂O. I-target ifuna i-0.3, ngoko 0.3 ÷ 0.94 = 0.319 units: 171.4 g. Ikwazisa i-0.015 CaO, i-0.328 Al₂O₃ kunye ne-1.865 SiO₂.
2. **I-whiting, kwinxalenye eseleyo ye-calcium.** 0.7 − 0.015 = 0.685 mol × 100.08 = 68.6 g.
3. **I-kaolin, kwinxalenye eseleyo ye-alumina.** 0.4 − 0.328 = 0.072 mol. I-EPK kaolin iphethe i-mole enye ye-Al₂O₃ kwi-272.6 g, ngoko 19.6 g, ekwazisa i-0.149 SiO₂.
4. **I-silica, kwinxalenye eseleyo.** 4.0 − 1.865 − 0.149 = 1.986 mol × 60.083 = 119.3 g.

I-batch iyi-379.0 g. Njenge-percent: i-福島長石 45.2, i-whiting 18.1, i-kaolin 5.2, i-silica 31.5. I-feldspar imisela i-ratio ye-potash kwi-soda, ngoko iresiphi inika i-0.195 K₂O ne-0.104 Na₂O: kufuphi ne-target, ayikho kuyo kanye.

### Kwi-Glazecalc

1. Vula [Solve for a target](/solve), khetha **I-unity formula**, uze ufake i-target.
2. Phantsi kwe-**The materials**, inike i-福島長石, i-whiting, i-EPK kaolin ne-silica, uze ukhethe **Solve**.
3. Inika i-福島長石 44.9, i-whiting 18.2, i-kaolin 5.6 ne-silica 31.3, kunye netheyibhile yendlela esondela ngayo i-oxide nganye. Thelekisa nokubala kwakho ngesandla: i-solver ibala yonke i-trace, kwaye ifumana olona lungelwano luvunyelwa zii-materials ezine.
4. **Open as a new recipe**, uze uyihlole kwi-recipe page.

### I-worksheet

Table: I-worksheet 5: i-target ukuya kwi-recipe
Label: I-worksheet 5

| Inyathelo | Material | Ngeyiphi i-oxide | Ii-moles ezifunekayo | Grams | Ikwazisa |
| --------- | -------- | ---------------- | -------------------- | ----- | -------- |
| 1         |          |                  |                      |       |          |
| 2         |          |                  |                      |       |          |
| 3         |          |                  |                      |       |          |
| 4         |          |                  |                      |       |          |

### Hlolo

- Kutheni i-feldspar ibalwa kuqala?
- Kutheni ezi materials zine zingenakunika kanye kanye i-0.2 K₂O ne-0.1 Na₂O?
- Yintoni obuya kuyongeza kwii-materials ukuzisa i-magnesia?

## Iseshoni 6: I-clay body kunye nee-glaze defects {#body-and-defects}

> [!WARNING]
> I-glaze etshisiweyo ingakhuphela iintsimbi ekutyeni nakwiselo, kwaye ingabonakala ifanelekile ngelixa isenza oko. Ii-glaze eziphezulu kwi-barium okanye ezine-copper, kunye nayiphi na i-glaze ene-lead (Pb), zingakwazi uku-leach. Kuphela yi-laboratory leach test yembiza etshisiweyo ebonisa oko ikukhuphayo; akukho kubala kunokwenza oko. Funda [Ukhuseleko lokutya](/guides/glazing-basics#food-safety) kunye ne-[Izinto ezifuna ukhathalelo oluninzi](/guides/safe-mixing#materials).

### Iinjongo

- Linganisa ukushwabana kunye nokufunxa amanzi kwe-body.
- Xela ii-defects eziqhelekileyo, oonobangela bazo abaqhelekileyo kunye nesilungiso sokuqala.
- Yazi ukuba zeziphi ii-defects ezenza izitya zingakhuseleki.

### Lungiselela

- Ii-test bars ze-clay body yakho, eziphawulwe nge-100 mm ukwahlukana ngelixa zimanzi, ezitshisiweyo nezingatshiswanga.
- Ii-tiles ezinee-defects, ukuba unazo: crazing, crawling, pinholes, running.

### Umzekelo obaliweyo

- **Ukushwabana (Shrinkage)**: (ubude obuphawulweyo − ubude obububulweyo) ÷ ubude obuphawulweyo × 100. Iimpawu ezahlukene nge-100 mm ezilinganisa 88 mm emva kokutshisa: 12% yokushwabana.
- **Ukufunxa amanzi (Water absorption)**: (ubunzima emva kokuntywiliselwa − ubunzima obomileyo) ÷ ubunzima obomileyo × 100. I-bar etshisiweyo eyi-50.0 g elinganisa 50.6 g emva kokuntywiliselwa: 1.2%.

Table: Ii-defects, oonobangela kunye nesilungiso sokuqala kwi-unity formula
Label: Ii-defects

| Defect    | Unobangela oqhelekileyo                                   | Isilungiso sokuqala sokuzama                               |
| --------- | --------------------------------------------------------- | ---------------------------------------------------------- |
| Crazing   | I-glaze ishwabana ngaphezu kwe-body                       | K₂O ne-Na₂O encinci; calcium, magnesia okanye boron eninzi |
| Shivering | I-glaze ishwabana kancinci kakhulu kune-body              | K₂O ne-Na₂O eninzi                                         |
| Running   | Alumina encinci kakhulu, okanye ingqingqwa kakhulu        | Alumina eninzi; umaleko obhityileyo                        |
| Crawling  | I-bisque enothuli, okanye umaleko ongqingqwa oqhekekileyo | Coca i-bisque; umaleko obhityileyo                         |
| Pinholes  | Ibhabhuli yegesi engazange iphole                         | I-hold phezulu kokutshisa; umaleko obhityileyo             |

[Glaze fit kunye ne-defects](/guides/glazing-basics#fit-and-defects) ichaza nganye, kunye ne-ice-water test ye-crazing. Musa ukusebenzisa izitya ezine-crazing okanye ezine-shivering ekutyeni okanye esiselweni.

::food-limits

### Kwi-Glazecalc

1. Kwi-[recipe page](/recipe), funda iphaneli ye-**Limits** ye-glaze yakho, kunye ne-expansion yayo ebaliweyo.
2. Kopa iresiphi, utshintshe i-feldspar ethile nge-whiting, uze uthelekise ezi zimbini: i-expansion yahamba ngayiphi indlela?

### I-worksheet

Table: I-worksheet 6: i-clay body
Label: I-worksheet 6

| Bar | Ubude obuphawulweyo (mm) | Ubude obububulweyo (mm) | Ukushwabana (%) | Ubunzima obomileyo (g) | Ubunzima obuntywiliselweyo (g) | Ukufunxa (%) |
| --- | ------------------------ | ----------------------- | --------------- | ---------------------- | ------------------------------ | ------------ |
| 1   | 100                      |                         |                 |                        |                                |              |
| 2   | 100                      |                         |                 |                        |                                |              |

### Hlolo

- Yeyiphi i-defect evela kwi-glaze eshwabana ngaphezu kwe-body yayo, kwaye yintoni isilungiso sokuqala?
- Kutheni izitya ezine-shivering zingafanele ukusetyenziselwa ukutya?
- Ngaba ukubala kunokukuxelela ukuba i-glaze ikhuselekile na ekutyeni? Yintoni enokuxela?

## Ii-tile maps zokuprinta {#tile-maps}

### I-triaxial map: ii-glaze ezingama-42

Oonxantathu ababini bee-tiles ezingama-21, ukusuka kulungelelwaniso lwe-Blends olunemigca eyi-6: i-tile 1 phezulu (feldspar), umgca osezantsi ukusuka kwi-whiting (ekhohlo) ukuya kwi-silica (ekunene). Unxantathu II ngunxantathu I one-1 g ye-red iron oxide phezu kwe-100 g nganye, ejika ibe yi-celadon (青磁) kwi-reduction. Itshiswe kwi-oxidation nakwi-reduction, loo nto zii-tiles ezingama-84. Imilinganiselo zii-grams nge-100 g.

Table: I-triaxial map: 福島長石, whiting ne-silica, kunye ne-10 kaolin kwi-tile nganye
Label: I-triaxial map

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

### I-Seger grid: ii-glaze ezingama-24

I-tile nganye inee-fluxes ezifanayo, 0.2 KNaO kunye ne-0.8 CaO, ezisuka kwi-福島長石 ne-whiting. I-alumina inyuka isihla kwi-grid, kwaye i-silica inyuka iyinqumla. Iiresiphi zabalwa ngendlela yeseshoni 5; i-unity formula ye-Glazecalc ngayinye ingena ngaphakathi kwe-0.01 ye-alumina yayo kunye ne-0.06 ye-silica yayo. Phawula i-tile nganye kwishathi le-silica ngokuchasene ne-alumina, uze uzobe iindawo zakho: matte, glossy, underfired, running.

Table: I-Seger grid: 0.2 KNaO, 0.8 CaO, ipesenti ngobunzima
Label: I-Seger grid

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

I-Blends ye-Glazecalc yenza oonxantathu nezikwere zee-tiles ezi-3 ukuya kwezi-66, kungekhona le grid; vula nayiphi na i-tile njengerecipe kwi-[recipe page](/recipe) uze uprinte i-batch list yayo apho.

## Imithombo {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): iiseshoni ezintandathu.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: imihla nezihloko zeeseshoni.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: imisebenzi yekhosi elandelayo yee-glaze ezingama-42, ezingama-90 nezingama-78 kwi-oxidation nakwi-reduction.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): inkqubo yokubala yeziko ngokwalo.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): i-Seger formula kwiiveki 5, 6 no-8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): ukubalwa kwe-glaze kootitshala bezikolo eTaiwan.
- Glendale Community College, i-outline yekhosi ART 195: i-unity formula kwiiveki 5 ukuya ku-7 kwezi-15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: uhlalutyo lwe-福島長石 kwi-library ye-Glazecalc.
- IUPAC, ii-standard atomic weights, njengoko zisetyenziswa yikhemistri ye-Glazecalc.
