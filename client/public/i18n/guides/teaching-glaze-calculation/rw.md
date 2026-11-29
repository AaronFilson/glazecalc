---
title: Kwigisha kubara ikoti y’ibirahure
lead: Isomo 6 ku ishuri cyangwa itsinda ryo kwiga, uhereye ku bikoresho n’ama-tile ya triaxial kugeza kuri unity formula ikorwa mu buryo bubiri n’inenge z’ikoti, buri kimwe gifite urugero rwakozwe, intambwe muri Glazecalc, urupapuro rwo gucapa n’ibibazo byo kwisuzumisha.
---

## Ibyerekeye iki gikoresho cyo kwigisha {#about}

Iki gikoresho ni icy’umuntu wese wigisha kubara ikoti: ishuri, isomo ry’ibumba mu kigo, itsinda ryo kwiga ry’abumbyi bakora, cyangwa umubumbyi wiga wenyine. Gifite amasomo atandatu, kandi buri somo rifite intego zaryo, ibyo gutegura, urugero rwakozwe ku bikoresho nyabyo, uko bikorwa muri Glazecalc, urupapuro rw’akazi n’ibibazo byo kwisuzumisha.

Gahunda y’amasomo ikurikira itsinda ryigeze gukora ubushakashatsi: 陶磁器釉薬技術研究会 (itsinda ryo kwiga ikoti z’ibumba) ry’Ikigo cy’Ikoranabuhanga mu nganda cy’Intara ya Ibaraki mu Buyapani, ryakoze amasomo atandatu ku bumbyi bato 12 mu 2015, ritangaza raporo yaryo y’ubushakashatsi. Amasomo yakurikiyeho ku ishuri ry’ubuhanzi bw’ibumba rya Kasama yashyizeho imigenzo itatu y’ama-tile 42, 90 na 78 y’ikoti, buri imwe itwitswe mu oxidation no mu reduction. **Glazecalc ntiyo ifitanye isano n’icyo kigo cyangwa n’iryo shuri.** Dukurikiza gahunda y’umurongo wabo wasohowe, tuyivuga hepfo; inyandiko, ingero n’impapuro z’akazi hano ni ibyacu. Ibindi bihugu byigisha intambwe zimwe mu buryo bumwe: SCT305 ya Bilecik Şeyh Edebali University mu Turikiya, ART 195 ya Glendale Community College muri Amerika, gahunda y’amasomo ya Rhineland-Palatinate ku mashuri y’ibumba mu Budage, na 李堅萍 wo mu 2006 wandikiye abarimu mu Taiwan.

Table: Isomo esheshatu
Label: Isomo esheshatu

| Isomo | Insanganyamatsiko                               | Muri Glazecalc                      |
| ----- | ----------------------------------------------- | ----------------------------------- |
| 1     | Materials, icyo bikora, triaxial tiles          | Materials, Blends (triaxial)        |
| 2     | Ubutabire: ibintu, formula, moles               | Page ya material                    |
| 3     | Gusoma unity formula, ikarita ya silica–alumina | Page ya resiperi, ikarita ya Stull  |
| 4     | Kuva ku resiperi ukagera kuri unity formula     | How the unity formula is worked out |
| 5     | Kuva ku unity formula ukagera ku resiperi       | Solve for a target                  |
| 6     | Ibumba n’inenge z’ikoti                         | Limits, Gereranya                   |

### Uko wakoresha iki gikoresho

- Buri somo rimara hafi amasaha 2. Amasomo 4 na 5 akenera calculators, na mudasobwa cyangwa telefoni ifite Glazecalc ku buri bantu babiri.
- Urugero rwakozwe rukoresha ibikoresho bigurishwa mu Buyapani n’imibare y’isomero risanzwe rya Glazecalc: 福島長石 (Fukushima feldspar), whiting (石灰石, calcium carbonate), kaolin na silica (珪石). Koresha isesengura ry’uwaguhaye ibikoresho aho ufite: uryongereho ku [page ya Materials](/material), imibare irahinduka, ariko uburyo ntibuhinduka.
- Itwikwa ni SK 8, {{2282 °F; 1250 °C}} ku rugero. Koresha cone ishuri ryanyu ritwikiraho; [Gutwika ku cone za SK](/guides/firing#sk-cones) risobanura imibare ya SK.
- Kugira ngo ucapishe urupapuro rw’akazi cyangwa ikarita ya tile, capisha iyi page uyikuye muri browser. Kubika resiperi, blends n’inyandiko bisaba konti y’ubuntu.

> [!WARNING]
> Amasomo 1, 3 na 6 ni akazi ka laboratwari: gupima ibikoresho byumutse no gutwika. Mbere yuko umuntu wese apima ikintu, soma [Imico y’ingenzi cyane](/guides/safe-mixing#habits). Ivumbi ry’ikoti yumye ni ryo kibazo nyamukuru.

## Isomo 1: Ibikoresho na triaxial tiles {#materials}

> [!WARNING]
> Pima ibikoresho byumutse neza, usukure ibitose, kandi wambare masike ifashe neza igihe ifu ikiri yumye. Soma mbere [Ingaruka nkuru: ivumbi](/guides/safe-mixing#the-main-hazard) na [Masike zo guhumeka](/guides/safe-mixing#respirators).

### Intego

- Vuga imirimo itatu y’ikoti: glass former, flux na stabilizer.
- Tondeka ibikoresho 4 bisanzwe ukurikije okisidi zitanga.
- Tegura triaxial blend, kandi usome tiles zayo nk’ikarita.

### Gutegura

- Agakapu kamwe kuri buri kimwe cya 福島長石, whiting, kaolin na silica, cyangwa ibikoresho ishuri ryanyu rifite.
- [Ikarita ya triaxial tile](#tile-maps) iri hepfo, icapuye, na test tiles 21 ku munyeshuri kuri buri triangle.
- Tiles zatwitswe ziturutse ku triaxial yabanje, niba muzifite, zo gucamo abantu.

### Urugero rwakozwe

Buri gisesengura cya material, gikuwe mu isomero rya Glazecalc, gitanga okisidi zisigara nyuma yo gutwika. Loss on ignition (LOI) ni ibyo ishya mu gutwika.

Table: Ibikoresho bina n’icyo bitanga (ku ijanisha ry’uburemere, biva mu isomero)
Label: Ibikoresho bina

| Material            | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Icyo gikora                        |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ---------------------------------- |
| 福島長石 (feldspar) | 65,4 | 19,53 | 10,76 | 3,77 |  0,49 |  0,18 | Flux, ifite alumina na silica yayo |
| Whiting (石灰石)    |    – |     – |     – |    – | 56,03 | 43,97 | Flux (calcium)                     |
| EPK Kaolin          | 45,7 |  37,4 |  0,33 | 0,06 |  0,18 |  13,9 | Stabilizer: alumina nyamukuru      |
| Silica (珪石)       |  100 |     – |     – |    – |     – |     – | Glass former                       |

Feldspar yonyine ishonga kuri SK 8 ikaba ikirahuri gikakaye; whiting yonyine ntishonga; silica yonyine nayo ntishonga. Ivanze, zishonga neza cyane kurusha buri imwe muri zo. Triaxial blend yerekana aho: ikarita ya tile iri hepfo izamura ibice bitatu mu ntambwe za ~20% (18 kuri 90), hamwe na kaolin 10% muri buri tile.

::shops

### Muri Glazecalc

1. Fungura buri material ku [page ya Materials](/material), cyangwa ku rupapuro rwayo rusanzwe, nka [Fukushima Feldspar](/materials/fukushima-feldspar). Andika okisidi buri imwe izana.
2. Kora resiperi eshatu: 福島長石 90 hamwe na kaolin 10, whiting 90 hamwe na kaolin 10, na silica 90 hamwe na kaolin 10. Ku [Blends](/blends), hitamo **Triaxial (3 recipes)** n’imirongo 6: tiles 21, zingana n’ikarita iri hepfo.
3. Hitamo batch ya buri tile, hanyuma **Capa** ibyo gupima. Nyuma yo gutwika, bika tiles ukunda nk’resiperi uhereye ku gishushanyo cy’izo tiles.

### Urupapuro rw’akazi

Table: Urupapuro 1: ibikoresho bitanga iki
Label: Urupapuro 1

| Material | Okisidi bitanga | Glass former, flux cyangwa stabilizer? | LOI (%) |
| -------- | --------------- | -------------------------------------- | ------- |
| 福島長石 |                 |                                        |         |
| Whiting  |                 |                                        |         |
| Kaolin   |                 |                                        |         |
| Silica   |                 |                                        |         |

### Gusuzuma

- Ni ikihe material izana alumina nyinshi, kandi kubera iki ikoti ikeneye alumina?
- Kubera iki inguni ya whiting y’umurongo utatu itishonga yonyine?
- Ku murongo utatu, ni ahe tiles zawe zashonze neza cyane, kandi ni iyihe nguni hafi yaho?

## Isomo 2: Ubutabire ukeneye {#chemistry}

### Intego

- Soma formula y’imiti: SiO₂, CaO, Al₂O₃, CaCO₃.
- Bara molar mass uhereye ku atomic weights.
- Hindura garama ziba moles, n’izisubira inyuma.

### Gutegura

- Periodic table ya buri munyeshuri, na calculators.
- Atomic weights ziri mu mbonerahamwe iri hepfo (agaciro gasanzwe ka IUPAC, nk’uko Glazecalc ikoresha).

### Urugero rwakozwe

Table: Atomic weights zakoreshejwe hano (g/mol)
Label: Atomic weights

| Element     | Ikimenyetso | Atomic weight |
| ----------- | ----------- | ------------: |
| Oksijeni    | O           |        15,999 |
| Karubone    | C           |        12,011 |
| Sodiyumu    | Na          |         22,99 |
| Aluminiyumu | Al          |        26,982 |
| Silisiyumu  | Si          |        28,085 |
| Potasiyumu  | K           |        39,098 |
| Kalisiyumu  | Ca          |        40,078 |

Formula ibara atome. SiO₂ igizwe na silisiyumu imwe na oksijeni ebyiri, bityo mole imwe yayo ipima 28,085 + 2 × 15,999 = 60,083 g. Al₂O₃ ni 2 × 26,982 + 3 × 15,999 = 101,961 g. CaO ni 56,077 g, na whiting, CaCO₃, ni 100,086 g; isomero rya Glazecalc rizungura ukagera kuri 100,08.

**Mole** ni umubare, nk’ikumi na bibiri (dozen): umubare umwe w’utumolekile uko utumeze kose. Moles ni garama ÷ molar mass:

- 25 g za silica ni 25 ÷ 60,083 = 0,416 mol ya SiO₂.
- 20 g za whiting ni 20 ÷ 100,08 = 0,200 mol. Mu itanura itakaza carbon dioxide yayo (CO₂, 44,009 g/mol) igasigara ifite 0,200 mol ya CaO, ipima 0,200 × 56,077 = 11,2 g. Icyo gihombo ni LOI yayo: 43,97%.

### Muri Glazecalc

1. Fungura [Whiting](/materials/whiting) na [Silica](/materials/silica): buri rupapuro rutanga formula n’uburemere bwayo.
2. Genzura molar mass imwe n’intoki ugereranyije n’urupapuro.

### Urupapuro rw’akazi

Table: Urupapuro 2: molar mass na moles
Label: Urupapuro 2

| Okisidi cyangwa material | Formula | Molar mass (g/mol) | Garama | Moles |
| ------------------------ | ------- | ------------------ | ------ | ----- |
| Silica                   | SiO₂    |                    | 30     |       |
| Alumina                  | Al₂O₃   |                    | 10     |       |
| Okisidi ya calcium       | CaO     |                    | 5      |       |
| Whiting                  | CaCO₃   |                    | 15     |       |

### Gusuzuma

- Mole imwe ya SiO₂ ipima garama zingahe, kandi ibarwa ite?
- Kubera iki garama 20 za whiting zisigara munsi ya garama 20 mu ikoti yatwitswe?
- Kubera iki okisidi tuzigereranya mu moles, si mu garama?

## Isomo 3: Gusoma unity formula {#reading-the-formula}

> [!WARNING]
> Gusiga ibara ikoti bisaba gupima colorants, zimwe zikenera kwitonderwa kurusha ibikoresho fatizo. Soma mbere [Ibikoresho bisaba kwitonderwa cyane](/guides/safe-mixing#materials).

### Intego

- Soma inkingi eshatu za unity formula (ゼーゲル式, Seger formula): flux, stabilizer, glass former.
- Shaka ikoti ku ikarita ya silica–alumina, kandi umenye icyo ikarita ishobora kukubwira n’icyo idashobora kukubwira.
- Shushanya ikoti yateguwe mu ntambwe, kandi uyandike.

### Gutegura

- Unity formula iri hepfo, yanditswe mu nyuguti nini.
- Ikoti transparent yateguwe, na colorant nka red iron oxide (弁柄).

### Urugero rwakozwe

Ikoti y’isomo rya 4, 福島長石 45, whiting 20, kaolin 10 na silica 25, ifite unity formula ikurikira (imibare ya Glazecalc, yizinguye):

Table: Unity formula mu nkingi zayo eshatu
Label: Unity formula

| Flux (RO, R₂O) | Stabilizer (R₂O₃) | Glass former (RO₂) |
| -------------- | ----------------- | ------------------ |
| K₂O 0,18       | Al₂O₃ 0,43        | SiO₂ 3,45          |
| Na₂O 0,10      |                   |                    |
| CaO 0,72       |                   |                    |

- Flux zose zongerwa zingana na 1: ni rwo rugero rw’iyo formula. Buri mubare usigaye ni moles ku mole imwe ya flux zose.
- Silica ku alumina ni 3,45 ÷ 0,43, hafi 8: ikoti ya gloss isanzwe.
- Calcium ni yo flux nyinshi, nk’uko bimeze ku makoti menshi ya lime y’Abayapani (石灰釉).

Ikarita ifite silica mu ruhande n’alumina hejuru ishyira buri koti nk’akadomo kamwe. Ibizamini bya Seger n’ikarita ya Stull ya 1912 ni ubwoko bumwe, kandi 釉性状図 ishushanya tiles z’ishuri ku ikarita yaryo. Urupapuro rwa resiperi rwa Glazecalc rushushanya ikarita ya Stull, kandi iyi koti iri mu karere kayo ka bright. Uturere twa Stull dukomoka ku flux ze n’itwikwa rye: ni umuyobozi, si ubuhanuzi. [Grid ya tile](#tile-maps) iri hepfo ituma ishuri rishushanya ikarita yaryo ku itwikwa ryaryo.

::stull-chart

Kugira ngo ushushanye ikoti yateguwe utazi resiperi yayo, Glazecalc ntishobora kubara formula yayo. Ahubwo ongeraho colorant hejuru ya 100: garama 100 z’ikoti yumye hamwe na 1, 2 na 3 g za iron oxide, buri imwe kuri tile imwe, itwitswe mu oxidation no mu reduction.

### Muri Glazecalc

1. Ku [page ya resiperi](/recipe), andika resiperi iri hejuru usome **Unity formula** na **Stull chart**.
2. Hindura silica uyivane kuri 25 uyijyane kuri 35, urebe akadomo kimukira iburyo.
3. Ku base ufite resiperi yayo, shyira colorant nk’inyongera hanyuma ukoreshe line blend kuri [Blends](/blends) kugira ngo uyizamure mu ntambwe.

### Urupapuro rw’akazi

Table: Urupapuro 3: colorant mu ikoti yateguwe
Label: Urupapuro 3

| Tile | Colorant (g kuri 100 g) | Oxidation: uko isa | Reduction: uko isa |
| ---- | ----------------------- | ------------------ | ------------------ |
| 1    | 0                       |                    |                    |
| 2    | 1                       |                    |                    |
| 3    | 2                       |                    |                    |
| 4    | 3                       |                    |                    |

### Gusuzuma

- Muri unity formula, ni iyihe nkingi yongerwa igateranya 1?
- Igipimo cya silica na alumina cy’iyi koti ni ikihe, kandi cyerekana iki?
- Kubera iki akadomo mu karere ka bright k’ikarita gashobora kugitera tile ya matte mu itanura ryawe?

## Isomo 4: Kuva ku resiperi ukagera kuri unity formula {#recipe-to-formula}

### Intego

- Bara unity formula uhereye ku resiperi n’intoki.
- Yigenzure ukurikije uko Glazecalc ibara ubwayo.

### Gutegura

- Urupapuro rw’akazi 4, isesengura ry’ibikoresho bine ryo mu isomo rya 1, na calculators.

### Urugero rwakozwe

Resiperi: 福島長石 45, whiting 20, EPK kaolin 10, silica 25. Fata buri ngano nk’garama. Kuri buri material, garama × ijanisha rya okisidi ÷ 100 ÷ molar mass yayo itanga moles zayo. Imbonerahamwe itanga okisidi nyamukuru; Glazecalc ibara n’ibisigisigi nabyo (iron na titanium bya kaolin, magnesium ya feldspar).

Table: Moles za buri okisidi muri batch (100 g)
Label: Moles muri batch

| Material   | Garama |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| ---------- | -----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石   |     45 | 0,0514 | 0,0274 | 0,0039 | 0,0862 | 0,4898 |
| Whiting    |     20 |      – |      – | 0,1998 |      – |      – |
| Kaolin     |     10 | 0,0004 | 0,0001 | 0,0003 | 0,0367 | 0,0761 |
| Silica     |     25 |      – |      – |      – |      – | 0,4161 |
| Yose hamwe |    100 | 0,0518 | 0,0275 | 0,2041 | 0,1229 | 0,9820 |

Flux zose zongerwa: 0,0518 + 0,0275 + 0,2041 + 0,0014 (magnesia) = 0,2847 mol. Gabanya buri yose yose n’uwo mubare:

- K₂O 0,0518 ÷ 0,2847 = 0,18; Na₂O 0,10; CaO 0,72.
- Al₂O₃ 0,1229 ÷ 0,2847 = 0,43.
- SiO₂ 0,9820 ÷ 0,2847 = 3,45.

Iyo ni formula y’isomo rya 3.

### Muri Glazecalc

1. Andika resiperi ku [page ya resiperi](/recipe).
2. Fungura **How the unity formula is worked out**. Ryerekana izi ntambwe hamwe n’imibare y’iyi resiperi: garama, moles za buri okisidi muri buri material, ibiteranyo, n’igabanywa ku flux.
3. Gereranya buri murongo n’urupapuro rwawe rw’akazi. Hanyuma hindura ingano imwe, kandi ubare gusa inkingi ihindurwa nayo.

### Urupapuro rw’akazi

Table: Urupapuro 4: kuva ku resiperi ukagera ku unity formula
Label: Urupapuro 4

| Material   | Garama | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| ---------- | ------ | --- | ---- | --- | ----- | ---- |
|            |        |     |      |     |       |      |
|            |        |     |      |     |       |      |
|            |        |     |      |     |       |      |
|            |        |     |      |     |       |      |
| Yose hamwe |        |     |      |     |       |      |
| ÷ flux     |        |     |      |     |       |      |

### Gusuzuma

- Kubera iki ingano yose ya batch itanga unity formula imwe?
- Kaolin izana okisidi zihe, kandi ni iyihe muri zo ifite akamaro cyane hano?
- Kubera iki LOI ya whiting isigara hanze ya formula?

## Isomo 5: Kuva ku unity formula ukagera ku resiperi {#formula-to-recipe}

### Intego

- Hitamo ibikoresho ku formula y’intego, kandi ubare ingano ya buri kimwe.
- Koresha Solve for a target, kandi uvuge uko yegereye.

### Gutegura

- Intego iri hepfo, urupapuro rw’akazi 5, na calculators; Glazecalc ufite konti.

### Urugero rwakozwe

Intego: 0,2 K₂O, 0,1 Na₂O, 0,7 CaO, 0,4 Al₂O₃ na 4,0 SiO₂. Fata ibikoresho muri iyi nteruro, buri kimwe ku okisidi gusa gishobora kuzana:

1. **Feldspar, ya potash na soda.** Igice kimwe cya 福島長石 (536,8 g, uburemere bufata mole imwe ya flux) izana 0,94 mol ya K₂O na Na₂O. Intego isaba 0,3, bityo 0,3 ÷ 0,94 = 0,319 ibice: 171,4 g. Inazana kandi 0,015 CaO, 0,328 Al₂O₃ na 1,865 SiO₂.
2. **Whiting, ya calcium isigaye.** 0,7 − 0,015 = 0,685 mol × 100,08 = 68,6 g.
3. **Kaolin, ya alumina isigaye.** 0,4 − 0,328 = 0,072 mol. EPK kaolin irimo mole imwe ya Al₂O₃ mu 272,6 g, bityo 19,6 g, ikanazana 0,149 SiO₂.
4. **Silica, ibisigaye.** 4,0 − 1,865 − 0,149 = 1,986 mol × 60,083 = 119,3 g.

Batch ni 378,9 g. Mu ijanisha: 福島長石 45,2, whiting 18,1, kaolin 5,2, silica 31,5. Feldspar ishyiraho igipimo cya potash na soda, bityo resiperi itanga 0,195 K₂O na 0,104 Na₂O: hafi y’intego, ariko atari ku ntego neza.

### Muri Glazecalc

1. Fungura [Solve for a target](/solve), uhitemo **A unity formula**, kandi wandike intego.
2. Munsi ya **The materials**, shyiramo 福島長石, whiting, EPK kaolin na silica, hanyuma uhitemo **Solve**.
3. Itanga 福島長石 44,9, whiting 18,2, kaolin 5,6 na silica 31,3, n’imbonerahamwe y’uko buri okisidi yegereye. Gereranya nawe wabaze n’intoki: solver ibara buri gisigisigi, kandi ibona uruvange ruhuye cyane n’ibikoresho bine byemerera.
4. **Fungura nk’resiperi nshya**, hanyuma uyigenzure ku page ya resiperi.

### Urupapuro rw’akazi

Table: Urupapuro 5: kuva ku ntego ukagera ku resiperi
Label: Urupapuro 5

| Intambwe | Material | Ku okisidi ihe | Moles zikenewe | Garama | Izindi izana |
| -------- | -------- | -------------- | -------------- | ------ | ------------ |
| 1        |          |                |                |        |              |
| 2        |          |                |                |        |              |
| 3        |          |                |                |        |              |
| 4        |          |                |                |        |              |

### Gusuzuma

- Kubera iki feldspar ibarwa mbere?
- Kubera iki ibi bikoresho bine bidashobora gutanga 0,2 K₂O na 0,1 Na₂O neza?
- Wakongeraho iki ku bikoresho kugira ngo ubone magnesia?

## Isomo 6: Ibumba n’inenge z’ikoti {#body-and-defects}

> [!WARNING]
> Ikoti yatwitswe ishobora kurekura metal mu biribwa no mu binyobwa, kandi ishobora kugaragara neza mu gihe ikora ibyo. Amakoti arimo barium nyinshi cyangwa copper, n’ikoti yose irimo isasu, ashobora leaching. Ikizamini cya laboratwari gusa cy’inkono yatwitswe ni cyo cyerekana ibyo irekura; nta calculation ishobora kubikora. Soma [Umutekano w’ibiribwa](/guides/glazing-basics#food-safety) na [Ibikoresho bisaba kwitonderwa cyane](/guides/safe-mixing#materials).

### Intego

- Pima kugabanuka kw’ibumba n’uko rinywa amazi.
- Vuga inenge zisanzwe, impamvu zisanzwe ziziteza n’icyo gukora mbere.
- Menya inenge zituma ibikoresho bidatekanye.

### Gutegura

- Tubari z’ibumba ryawe, zishyirwaho ibimenyetso 100 mm hagati yazo zitose, zatwitswe n’izitatwitswe.
- Tiles zifite inenge, niba muzifite: crazing, crawling, pinholes, running.

### Urugero rwakozwe

- **Kugabanuka**: (uburebure bwashyizweho ikimenyetso − uburebure nyuma yo gutwika) ÷ uburebure bwashyizweho ikimenyetso × 100. Ibimenyetso 100 mm hagati yabyo bipimwa 88 mm nyuma yo gutwika: kugabanuka 12%.
- **Kunywa amazi**: (uburemere nyuma yo kuyinika − uburemere bwumye) ÷ uburemere bwumye × 100. Tubari yatwitswe ya 50,0 g ipima 50,6 g nyuma yo kuyinika: 1,2%.

Table: Inenge, impamvu zazo n’icyo gukora mbere muri unity formula
Label: Inenge

| Inenge    | Impamvu isanzwe                                    | Icyo kugerageza mbere                                    |
| --------- | -------------------------------------------------- | -------------------------------------------------------- |
| Crazing   | Ikoti igabanuka kurusha ibumba                     | K₂O na Na₂O nke; calcium, magnesia cyangwa boron nyinshi |
| Shivering | Ikoti igabanuka cyane kurusha ibumba               | K₂O na Na₂O nyinshi                                      |
| Running   | Alumina nke, cyangwa ikoti yuzuye cyane            | Alumina nyinshi; ikoti yoroheje                          |
| Crawling  | Bisque irimo ivumbi, cyangwa ikoti ikomeye yacitse | Sukura bisque; ikoti yoroheje                            |
| Pinholes  | Gaz yakoze umwobo utakize                          | Komeza hejuru y’itwikwa; ikoti yoroheje                  |

[Gufata neza ikoti no inenge](/guides/glazing-basics#fit-and-defects) isobanura buri imwe, hamwe n’ikizamini cy’amazi ya barafu ku crazing. Ntugakoreshe ibikoresho bifite crazing cyangwa shivering mu biribwa cyangwa mu binyobwa.

::food-limits

### Muri Glazecalc

1. Ku [page ya resiperi](/recipe), soma panel ya **Limits** ku ikoti yawe, n’ikigero cyayo cyabazwe cyo kwaguka.
2. Kopi resiperi, simbuza feldspar zimwe whiting, hanyuma ugereranye byombi: kwaguka kwimukiye mu yihe nzira?

### Urupapuro rw’akazi

Table: Urupapuro 6: ibumba
Label: Urupapuro 6

| Tubari | Uburebure bwashyizweho ikimenyetso (mm) | Uburebure nyuma yo gutwika (mm) | Kugabanuka (%) | Uburemere bwumye (g) | Uburemere nyuma yo kuyinika (g) | Kunywa amazi (%) |
| ------ | --------------------------------------- | ------------------------------- | -------------- | -------------------- | ------------------------------- | ---------------- |
| 1      | 100                                     |                                 |                |                      |                                 |                  |
| 2      | 100                                     |                                 |                |                      |                                 |                  |

### Gusuzuma

- Ni iyihe nenge iterwa n’ikoti igabanuka kurusha ibumba ryayo, kandi icyo gukora mbere ni iki?
- Kubera iki ibikoresho bya shivering bitagomba na rimwe gukoreshwa mu biribwa?
- Calculation ishobora kukubwira ko ikoti itekanye mu biribwa? Ni iki gishobora?

## Ama-tile ya triaxial yo gucapa {#tile-maps}

### Ikarita ya triaxial: ikoti 42

Triangle ebyiri za tiles 21, zikurikije uko Blends’ iteye ifite imirongo 6: tile 1 hejuru (feldspar), umurongo wo hasi uva kuri whiting (ibumoso) ukagera kuri silica (iburyo). Triangle II ni triangle I n’iron oxide ya red 1 g hejuru ya buri 100 g, ikayihindura ikagana kuri celadon (青磁) muri reduction. Itwitswe mu oxidation no mu reduction, ni tiles 84. Ingano ni garama kuri 100 g.

Table: Ikarita ya triaxial: 福島長石, whiting na silica, hamwe na kaolin 10 muri buri tile
Label: Ikarita ya triaxial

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

### Grid ya Seger: ikoti 24

Buri tile ifite flux zimwe, 0,2 KNaO na 0,8 CaO, ziva kuri 福島長石 na whiting. Alumina yiyongera uko umanuka kuri grid, na silica yiyongera uko ugenda iburyo. Resiperi zabazwe uburyo bw’isomo rya 5; unity formula ya Glazecalc ya buri imwe iri mu 0,01 ya alumina yayo na 0,06 ya silica yayo. Shyiraho ikimenyetso kuri buri tile ku ikarita ya silica ugereranyije na alumina, hanyuma ushushanye uturere twawe: matte, gloss, underfired, running.

Table: Grid ya Seger: 0,2 KNaO, 0,8 CaO, ku ijanisha ry’uburemere
Label: Grid ya Seger

| Tile | Al₂O₃ | SiO₂ | 福島長石 | Whiting | Kaolin | Silica | Oxidation | Reduction |
| ---- | ----: | ---: | -------: | ------: | -----: | -----: | --------- | --------- |
| 1    |  0,25 |  2,0 |     46,9 |    32,5 |    3,5 |   17,1 |           |           |
| 2    |  0,25 |  2,5 |     41,8 |    28,9 |    3,1 |   26,2 |           |           |
| 3    |  0,25 |  3,0 |     37,6 |    26,1 |    2,8 |   33,5 |           |           |
| 4    |  0,25 |  3,5 |     34,3 |    23,7 |    2,5 |   39,5 |           |           |
| 5    |  0,25 |  4,0 |     31,4 |    21,7 |    2,3 |   44,5 |           |           |
| 6    |  0,25 |  4,5 |     29,0 |    20,1 |    2,2 |   48,7 |           |           |
| 7    |  0,35 |  2,0 |     44,3 |    30,6 |   13,9 |   11,3 |           |           |
| 8    |  0,35 |  2,5 |     39,6 |    27,4 |   12,4 |   20,5 |           |           |
| 9    |  0,35 |  3,0 |     35,9 |    24,8 |   11,2 |   28,0 |           |           |
| 10   |  0,35 |  3,5 |     32,8 |    22,7 |   10,3 |   34,2 |           |           |
| 11   |  0,35 |  4,0 |     30,2 |    20,9 |    9,5 |   39,5 |           |           |
| 12   |  0,35 |  4,5 |     28,0 |    19,4 |    8,8 |   43,9 |           |           |
| 13   |  0,45 |  2,0 |     41,9 |    29,0 |   23,1 |    6,1 |           |           |
| 14   |  0,45 |  2,5 |     37,7 |    26,1 |   20,8 |   15,4 |           |           |
| 15   |  0,45 |  3,0 |     34,3 |    23,7 |   18,9 |   23,0 |           |           |
| 16   |  0,45 |  3,5 |     31,5 |    21,8 |   17,4 |   29,4 |           |           |
| 17   |  0,45 |  4,0 |     29,1 |    20,1 |   16,0 |   34,8 |           |           |
| 18   |  0,45 |  4,5 |     27,0 |    18,7 |   14,9 |   39,4 |           |           |
| 19   |  0,55 |  2,0 |     39,7 |    27,5 |   31,4 |    1,5 |           |           |
| 20   |  0,55 |  2,5 |     35,9 |    24,9 |   28,4 |   10,8 |           |           |
| 21   |  0,55 |  3,0 |     32,8 |    22,7 |   26,0 |   18,5 |           |           |
| 22   |  0,55 |  3,5 |     30,2 |    20,9 |   23,9 |   25,0 |           |           |
| 23   |  0,55 |  4,0 |     28,0 |    19,4 |   22,1 |   30,5 |           |           |
| 24   |  0,55 |  4,5 |     26,1 |    18,1 |   20,6 |   35,3 |           |           |

Blends ya Glazecalc ikora triangle na square z’tiles 3 kugeza 66, si iyi grid; fungura tile iyo ari yo yose nk’resiperi ku [page ya resiperi](/recipe) hanyuma ucapishe urutonde rwa batch uhereye aho.

## Inkomoko {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): amasomo esheshatu.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: amatariki n’insanganyamatsiko by’amasomo.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: imigenzo y’amasomo yakurikiyeho ya ikoti 42, 90 na 78 mu oxidation no mu reduction.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): porogaramu y’ikigo ubwacyo yo kubara ikoti.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): formula ya Seger mu byumweru 5, 6 na 8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): kubara ikoti ku barimu b’amashuri mu Taiwan.
- Glendale Community College, ART 195 course outline: unity formula mu byumweru 5 kugeza 7 muri 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: isesengura rya 福島長石 mu isomero rya Glazecalc.
- IUPAC, standard atomic weights, nk’uko ubutabire bwa Glazecalc bubikoresha.
