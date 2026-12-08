---
title: Pagtuturo ng glaze calculation
lead: 6 na sesyon para sa klase o study group, mula sa materials at triaxial tiles hanggang sa unity formula na kinukuwenta sa dalawang paraan at mga glaze defect, bawat isa ay may halimbawang solusyon, mga hakbang sa Glazecalc, worksheet na maiimprenta at mga tanong na pang-check.
---

## Tungkol sa pack na ito {#about}

Para sa sinumang nagtuturo ng glaze calculation ang pack na ito: paaralan, klase sa studio, study group ng mga nagtatrabahong potter, o potter na nag-aaral nang mag-isa. Mayroon itong anim na sesyon, at bawat isa ay may mga layunin, mga ihahanda, isang halimbawang solusyon gamit ang mga totoong material, paano ito gawin sa Glazecalc, isang worksheet at mga tanong na pang-check.

Sinusunod ng pagkakasunud-sunod ng mga sesyon ang isang nailathalang study group: ang 陶磁器釉薬技術研究会 (ceramic glaze study group) ng Ibaraki Prefectural Industrial Technology Center sa Japan, na nagdaos ng anim na sesyon para sa 12 batang potter noong 2015 at iniulat ang mga ito sa ulat ng pananaliksik nito. Ang kasunod na kurso nito sa Kasama college of ceramic art ay nagtakda ng tatlong assignment na tile na may 42, 90 at 78 glazes, bawat isa ay pinaputok sa oxidation at sa reduction. **Walang kaugnayan ang Glazecalc sa sentro o sa kolehiyo.** Sinusunod namin ang pagkakasunud-sunod ng kanilang nailathalang balangkas, at binabanggit ito sa ibaba; amin ang teksto, mga halimbawa at mga worksheet dito. Ang mga kurso sa ibang bansa ay nagtuturo ng parehong mga hakbang sa halos parehong pagkakasunud-sunod: ang SCT305 ng Bilecik Şeyh Edebali University sa Turkey, ang ART 195 ng Glendale Community College sa US, ang syllabus ng Rhineland-Palatinate para sa mga ceramics school sa Germany, at ang papel ni 李堅萍 noong 2006 para sa mga guro sa Taiwan.

Table: Ang anim na sesyon
Label: Ang anim na sesyon

| Sesyon | Paksa                                              | Sa Glazecalc                        |
| ------ | -------------------------------------------------- | ----------------------------------- |
| 1      | Materials, ang ginagawa ng mga ito, triaxial tiles | Materials, Blends (triaxial)        |
| 2      | Ang kimika: mga elemento, formula, moles           | Pahina ng isang material            |
| 3      | Pagbasa ng unity formula, ang silica–alumina chart | Ang recipe page, ang Stull chart    |
| 4      | Mula recipe tungo sa unity formula                 | Paano kinakalkula ang unity formula |
| 5      | Mula unity formula tungo sa recipe                 | Hanapin ang target                  |
| 6      | Ang clay body at mga glaze defect                  | Limits, Compare                     |

### Paano ito gamitin

- Tumatagal ng mga 2 oras ang bawat sesyon. Kailangan sa Sesyon 4 at 5 ng mga calculator, at ng computer o telepono na may Glazecalc para sa bawat pares.
- Gumagamit ang mga halimbawang solusyon ng mga material na ibinebenta sa Japan at ng mga bilang sa standard library ng Glazecalc: 福島長石 (Fukushima feldspar), whiting (石灰石, calcium carbonate), isang kaolin at silica (珪石). Gamitin ang analysis ng sariling supplier kung mayroon: idagdag ito sa [Materials page](/material), at magbabago ang mga numero, ngunit hindi ang paraan.
- Ang pagpapaputok ay SK 8, {{2282 °F; 1250 °C}} nominal. Gamitin ang cone na pinagpapaputukan ng klase; ipinaliliwanag ng [Pagpapaputok gamit ang SK cone](/guides/firing#sk-cones) ang mga SK number.
- Para mag-print ng worksheet o tile map, i-print ang pahinang ito mula sa browser. Kailangan ng libreng account para mai-save ang mga recipe, blend at tala.

> [!WARNING]
> Gawain sa laboratoryo ang mga Sesyon 1, 3 at 6: pagtitimbang ng tuyong materials at pagpapaputok. Bago magtimbang ang sinuman ng material, basahin ang [Mga gawing pinakamahalaga](/guides/safe-mixing#habits). Ang tuyong alikabok ng glaze ang pangunahing panganib.

## Sesyon 1: Materials at triaxial tiles {#materials}

> [!WARNING]
> Timbangin nang marahan ang tuyong materials, linisin nang basa, at magsuot ng respirator na maayos ang lapat habang tuyo ang mga pulbos. Basahin muna ang [Ang pangunahing panganib: dust](/guides/safe-mixing#the-main-hazard) at [Respirators](/guides/safe-mixing#respirators).

### Mga layunin

- Pangalanan ang tatlong tungkulin sa isang glaze: glass former, flux at stabilizer.
- I-uri ang 4 na karaniwang material ayon sa mga oxide na dala nila.
- Mag-set up ng triaxial blend, at basahin ang mga tile nito bilang isang mapa.

### Ihahanda

- Isang bag bawat isa ng 福島長石, whiting, isang kaolin at silica, o ang materials na mayroon ang klase.
- Ang [triaxial tile map](#tile-maps) sa ibaba, naka-print, at 21 test tiles bawat estudyante para sa bawat tatsulok.
- Mga napaputok na tile mula sa naunang triaxial, kung mayroon, para maipasa-pasa.

### Halimbawang solusyon

Ibinibigay ng analysis ng bawat material, mula sa library ng Glazecalc, ang mga oxide na iniiwan nito pagkatapos ng pagpapaputok. Ang loss on ignition (LOI) ang nasusunog at nawawala.

Table: Apat na material at kung ano ang dala nila (percent ayon sa timbang, mula sa library)
Label: Apat na material

| Material            | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Ang tungkulin nito                   |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ------------------------------------ |
| 福島長石 (feldspar) | 65.4 | 19.53 | 10.76 | 3.77 |  0.49 |  0.18 | Flux, may sariling alumina at silica |
| Whiting (石灰石)    |    – |     – |     – |    – | 56.03 | 43.97 | Flux (calcium)                       |
| EPK Kaolin          | 45.7 |  37.4 |  0.33 | 0.06 |  0.18 |  13.9 | Stabilizer: ang pangunahing alumina  |
| Silica (珪石)       |  100 |     – |     – |    – |     – |     – | Glass former                         |

Ang feldspar lamang ay natutunaw sa SK 8 tungo sa matigas na salamin; ang whiting lamang ay hindi natutunaw; ang silica lamang ay hindi natutunaw. Kapag pinaghalo, mas natutunaw sila nang malayo kaysa alinman sa kanila nang mag-isa. Ipinapakita ng triaxial blend kung saan: inihahakbang ng tile map sa ibaba ang tatlo nang tig-~20% (18 sa 90), na may 10% kaolin sa bawat tile.

::shops

### Sa Glazecalc

1. Buksan ang bawat material sa [pahina ng Materials](/material), o sa pampublikong pahina nito, gaya ng [Peldspato ng Fukushima](/materials/fukushima-feldspar). Tandaan kung aling mga oxide ang dala nito.
2. Gumawa ng tatlong recipe: 福島長石 90 na may kaolin 10, whiting 90 na may kaolin 10, at silica 90 na may kaolin 10. Sa [Blends](/blends), piliin ang **Triaxial (3 recipe)** at 6 na hanay: 21 tiles, kapareho ng mapa sa ibaba.
3. Piliin ang batch para sa bawat tile at i-**Print** kung ano ang ititimbang. Pagkatapos ng pagpapaputok, i-save ang mga tile na nagustuhan bilang mga recipe mula sa guhit ng mga tile.

### Worksheet

Table: Worksheet 1: kung ano ang dala ng bawat material
Label: Worksheet 1

| Material | Mga oxide na dala nito | Glass former, flux o stabilizer? | LOI (%) |
| -------- | ---------------------- | -------------------------------- | ------- |
| 福島長石 |                        |                                  |         |
| Whiting  |                        |                                  |         |
| Kaolin   |                        |                                  |         |
| Silica   |                        |                                  |         |

### Pagsusuri

- Aling material ang nagdadala ng karamihan sa alumina, at bakit kailangan ito ng glaze?
- Bakit hindi natutunaw nang mag-isa ang sulok ng whiting sa tatsulok?
- Saan sa tatsulok pinakamagandang natunaw ang mga tile, at aling sulok ang pinakamalapit doon?

## Sesyon 2: Ang kimikang kailangan mo {#chemistry}

### Mga layunin

- Magbasa ng chemical formula: SiO₂, CaO, Al₂O₃, CaCO₃.
- Kuwentahin ang molar mass mula sa atomic weights.
- Gawing moles ang grams, at pabalik.

### Ihahanda

- Isang periodic table para sa bawat estudyante, at mga calculator.
- Ang mga atomic weight sa talaan sa ibaba (mga standard value ng IUPAC, gaya ng ginagamit ng Glazecalc).

### Halimbawang solusyon

Table: Mga atomic weight na ginamit dito (g/mol)
Label: Mga atomic weight

| Elemento  | Simbolo | Atomic weight |
| --------- | ------- | ------------: |
| Oxygen    | O       |        15.999 |
| Carbon    | C       |        12.011 |
| Sodium    | Na      |         22.99 |
| Aluminium | Al      |        26.982 |
| Silicon   | Si      |        28.085 |
| Potassium | K       |        39.098 |
| Calcium   | Ca      |        40.078 |

Nagbibilang ng mga atom ang isang formula. Ang SiO₂ ay isang silicon at dalawang oxygen, kaya ang isang mole nito ay tumitimbang ng 28.085 + 2 × 15.999 = 60.083 g. Ang Al₂O₃ ay 2 × 26.982 + 3 × 15.999 = 101.961 g. Ang CaO ay 56.077 g, at ang whiting, CaCO₃, ay 100.086 g; ini-round ito ng library ng Glazecalc sa 100.08.

Ang **mole** ay isang bilang, gaya ng isang dosena: parehong bilang ng mga molekula anuman ang mga ito. Ang moles ay grams ÷ molar mass:

- Ang 25 g ng silica ay 25 ÷ 60.083 = 0.416 mol ng SiO₂.
- Ang 20 g ng whiting ay 20 ÷ 100.08 = 0.200 mol. Sa hurno, nawawala ang carbon dioxide nito (CO₂, 44.009 g/mol) at nag-iiwan ng 0.200 mol ng CaO, na tumitimbang ng 0.200 × 56.077 = 11.2 g. Ang pagkawalang iyon ang LOI nito: 43.97%.

### Sa Glazecalc

1. Buksan ang [Karbonato ng kalsiyo (Whiting)](/materials/whiting) at [Silika (Silica)](/materials/silica): ibinibigay ng bawat pahina ang formula at mga timbang nito.
2. Suriin nang mano-mano ang isang molar mass laban sa pahina.

### Worksheet

Table: Worksheet 2: molar mass at moles
Label: Worksheet 2

| Oxide o material | Formula | Molar mass (g/mol) | Grams | Moles |
| ---------------- | ------- | ------------------ | ----- | ----- |
| Silica           | SiO₂    |                    | 30    |       |
| Alumina          | Al₂O₃   |                    | 10    |       |
| Calcium oxide    | CaO     |                    | 5     |       |
| Whiting          | CaCO₃   |                    | 15    |       |

### Pagsusuri

- Ilang grams ang timbang ng isang mole ng SiO₂, at paano ito kinukuwenta?
- Bakit mas mababa sa 20 g ang iniiwan ng 20 g ng whiting sa napaputok na glaze?
- Bakit natin ikinukumpara ang mga oxide ayon sa moles, hindi ayon sa grams?

## Sesyon 3: Pagbasa ng unity formula {#reading-the-formula}

> [!WARNING]
> Ang pagkukulay ng glaze ay nangangahulugan ng pagtitimbang ng colorants, na ang ilan ay nangangailangan ng higit na pag-iingat kaysa sa mga base material. Basahin muna ang [Mga materyal na pinakanangangailangan ng pag-iingat](/guides/safe-mixing#materials).

### Mga layunin

- Basahin ang tatlong column ng isang unity formula (ゼーゲル式, ang pormula ng Seger / Seger formula): fluxes, stabilizer, glass former.
- Hanapin ang isang glaze sa silica–alumina chart, at alamin kung ano ang masasabi at hindi masasabi ng chart.
- Kulayan ang isang ready-made na glaze nang paunti-unti, at itala ito.

### Ihahanda

- Ang unity formula sa ibaba, nakasulat nang malaki.
- Isang ready-made na transparent glaze, at isang colorant gaya ng red iron oxide (弁柄).

### Halimbawang solusyon

Ang glaze ng sesyon 4, 福島長石 45, whiting 20, kaolin 10 at silica 25, ay may ganitong unity formula (mga bilang ng Glazecalc, ni-round):

Table: Isang unity formula sa tatlong column nito
Label: Isang unity formula

| Fluxes (RO, R₂O) | Stabilizer (R₂O₃) | Glass former (RO₂) |
| ---------------- | ----------------- | ------------------ |
| K₂O 0.18         | Al₂O₃ 0.43        | SiO₂ 3.45          |
| Na₂O 0.10        |                   |                    |
| CaO 0.72         |                   |                    |

- May kabuuang 1 ang mga flux: iyon ang panuntunan ng formula. Ang bawat ibang numero ay moles para sa bawat mole ng mga flux.
- Ang silica sa alumina ay 3.45 ÷ 0.43, mga 8: isang karaniwang makintab na glaze.
- Ang calcium ang karamihan sa flux, gaya sa karamihan ng mga lime glaze ng Japan (石灰釉).

Ang isang chart na may silica sa pahalang at alumina sa pataas ay naglalagay ng bawat glaze bilang isang punto. Ganitong uri ang mga pagsubok ni Seger at ang 1912 chart ni Stull, at ang isang 釉性状図 ay nagmamapa ng sariling napaputok na mga tile ng klase rito. Iginuguhit ng recipe page ng Glazecalc ang Stull chart, at ang glaze na ito ay nasa bright na rehiyon nito. Ang mga rehiyon ni Stull ay galing sa sarili niyang mga flux at pagpapaputok: gabay, hindi hula. Hinahayaan ng [tile grid](#tile-maps) sa ibaba ang isang klase na gumuhit ng sarili nitong chart sa sarili nitong pagpapaputok.

::stull-chart

Para kulayan ang ready-made na glaze na hindi alam ang recipe, hindi makukuwenta ng Glazecalc ang formula nito. Idagdag na lang ang colorant sa ibabaw ng 100: 100 g ng tuyong glaze na may 1, 2 at 3 g ng iron oxide, tig-isang tile, pinaputok sa oxidation at reduction.

### Sa Glazecalc

1. Sa [recipe page](/recipe), ilagay ang recipe sa itaas at basahin ang **Unity formula** at **Stull chart** nito.
2. Palitan ang silica mula 25 patungong 35, at panooring gumalaw ang punto pakanan.
3. Para sa base na mayroon kang recipe, gawing addition ang colorant at gumamit ng line blend sa [Blends](/blends) para ihakbang ito.

### Worksheet

Table: Worksheet 3: isang colorant sa ready-made na glaze
Label: Worksheet 3

| Tile | Colorant (g kada 100 g) | Oxidation: ano ang hitsura nito | Reduction: ano ang hitsura nito |
| ---- | ----------------------- | ------------------------------- | ------------------------------- |
| 1    | 0                       |                                 |                                 |
| 2    | 1                       |                                 |                                 |
| 3    | 2                       |                                 |                                 |
| 4    | 3                       |                                 |                                 |

### Pagsusuri

- Sa isang unity formula, aling column ang may kabuuang 1?
- Ano ang silica to alumina ratio ng glaze na ito, at ano ang ipinahihiwatig nito?
- Bakit maaari pa ring magbigay ng matte na tile sa hurno mo ang isang puntong nasa bright na rehiyon ng chart?

## Sesyon 4: Mula recipe tungo sa unity formula {#recipe-to-formula}

### Mga layunin

- Kuwentahin nang mano-mano ang isang unity formula mula sa isang recipe.
- Suriin ito laban sa sariling pagkalkula ng Glazecalc.

### Ihahanda

- Worksheet 4, ang apat na analysis mula sa sesyon 1, at mga calculator.

### Halimbawang solusyon

Ang recipe: 福島長石 45, whiting 20, EPK kaolin 10, silica 25. Kunin ang bawat amount bilang grams. Para sa bawat material, ang grams × percent ng oxide ÷ 100 ÷ molar mass nito ay nagbibigay ng moles nito. Ibinibigay ng talaan ang mga pangunahing oxide; binibilang din ng Glazecalc ang mga trace (ang iron at titanium ng kaolin, ang magnesium ng feldspar).

Table: Moles ng bawat oxide sa batch (100 g)
Label: Moles sa batch

| Material | Grams |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| -------- | ----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石 |    45 | 0.0514 | 0.0274 | 0.0039 | 0.0862 | 0.4898 |
| Whiting  |    20 |      – |      – | 0.1998 |      – |      – |
| Kaolin   |    10 | 0.0004 | 0.0001 | 0.0003 | 0.0367 | 0.0761 |
| Silica   |    25 |      – |      – |      – |      – | 0.4161 |
| Total    |   100 | 0.0518 | 0.0275 | 0.2041 | 0.1229 | 0.9820 |

Ang kabuuan ng mga flux ay 0.0518 + 0.0275 + 0.2041 + 0.0014 (magnesia) = 0.2847 mol. Hatiin ang bawat total dito:

- K₂O 0.0518 ÷ 0.2847 = 0.18; Na₂O 0.10; CaO 0.72.
- Al₂O₃ 0.1229 ÷ 0.2847 = 0.43.
- SiO₂ 0.9820 ÷ 0.2847 = 3.45.

Iyon ang formula ng sesyon 3.

### Sa Glazecalc

1. Ilagay ang recipe sa [recipe page](/recipe).
2. Buksan ang **Paano kinakalkula ang unity formula**. Ipinapakita nito ang mga hakbang na ito gamit ang mga numero ng recipe na ito: grams, ang moles ng bawat oxide sa bawat material, ang mga total, at ang paghahati sa mga flux.
3. Ikumpara ang bawat linya sa worksheet mo. Pagkatapos ay palitan ang isang amount at kuwentahin lang ang column na binabago nito.

### Worksheet

Table: Worksheet 4: recipe tungo sa unity formula
Label: Worksheet 4

| Material | Grams | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| -------- | ----- | --- | ---- | --- | ----- | ---- |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
|          |       |     |      |     |       |      |
| Total    |       |     |      |     |       |      |
| ÷ fluxes |       |     |      |     |       |      |

### Pagsusuri

- Bakit nagbibigay ng parehong unity formula ang anumang laki ng batch?
- Aling mga oxide ang dala ng kaolin, at alin sa mga ito ang pinakamahalaga rito?
- Bakit hindi isinasama sa formula ang LOI ng whiting?

## Sesyon 5: Mula unity formula tungo sa recipe {#formula-to-recipe}

### Mga layunin

- Pumili ng materials para sa isang target formula, at kuwentahin kung gaano karami ng bawat isa.
- Gamitin ang Solve for a target, at sabihin kung gaano ito kalapit.

### Ihahanda

- Ang target sa ibaba, worksheet 5, at mga calculator; Glazecalc na may account.

### Halimbawang solusyon

Ang target: 0.2 K₂O, 0.1 Na₂O, 0.7 CaO, 0.4 Al₂O₃ at 4.0 SiO₂. Kunin ang materials sa ganitong pagkakasunud-sunod, bawat isa para sa oxide na ito lang ang makapagdadala:

1. **Ang feldspar, para sa potash at soda.** Ang isang unit ng 福島長石 (536.8 g, ang timbang na may hawak na isang mole ng mga flux) ay nagdadala ng 0.94 mol ng K₂O at Na₂O. Kailangan ng target ng 0.3, kaya 0.3 ÷ 0.94 = 0.319 units: 171.4 g. Nagdadala rin ito ng 0.015 CaO, 0.328 Al₂O₃ at 1.865 SiO₂.
2. **Whiting, para sa natitira sa calcium.** 0.7 − 0.015 = 0.685 mol × 100.08 = 68.6 g.
3. **Kaolin, para sa natitira sa alumina.** 0.4 − 0.328 = 0.072 mol. Ang EPK kaolin ay may hawak na isang mole ng Al₂O₃ sa 272.6 g, kaya 19.6 g, na nagdadala rin ng 0.149 SiO₂.
4. **Silica, para sa natitira.** 4.0 − 1.865 − 0.149 = 1.986 mol × 60.083 = 119.3 g.

Ang batch ay 378.9 g. Bilang percent: 福島長石 45.2, whiting 18.1, kaolin 5.2, silica 31.5. Itinatakda ng feldspar ang ratio ng potash sa soda, kaya ang recipe ay nagbibigay ng 0.195 K₂O at 0.104 Na₂O: malapit sa target, hindi eksakto rito.

### Sa Glazecalc

1. Buksan ang [Hanapin ang target](/solve), piliin ang **Isang unity formula**, at i-type ang target.
2. Sa ilalim ng **Ang materials**, ibigay rito ang 福島長石, whiting, EPK kaolin at silica, at piliin ang **Solve**.
3. Ibinibigay nito ang 福島長石 44.9, whiting 18.2, kaolin 5.6 at silica 31.3, at isang talaan kung gaano kalapit ang bawat oxide. Ikumpara ito sa mano-manong pagkalkula mo: binibilang ng solver ang bawat trace, at hinahanap ang pinakamahusay na pagkakaangkop na pinapayagan ng apat na material.
4. **Buksan bilang bagong recipe**, at suriin ito sa recipe page.

### Worksheet

Table: Worksheet 5: target tungo sa recipe
Label: Worksheet 5

| Hakbang | Material | Para sa aling oxide | Moles na kailangan | Grams | Dala rin nito |
| ------- | -------- | ------------------- | ------------------ | ----- | ------------- |
| 1       |          |                     |                    |       |               |
| 2       |          |                     |                    |       |               |
| 3       |          |                     |                    |       |               |
| 4       |          |                     |                    |       |               |

### Pagsusuri

- Bakit unang kinukuwenta ang feldspar?
- Bakit hindi eksaktong makapagbibigay ang apat na material na ito ng 0.2 K₂O at 0.1 Na₂O?
- Ano ang idaragdag mo sa materials para magdala ng magnesia?

## Sesyon 6: Ang clay body at mga glaze defect {#body-and-defects}

> [!WARNING]
> Maaaring maglabas ang napaputok na glaze ng mga metal sa pagkain at inumin, at maaari itong magmukhang perpekto habang ginagawa iyon. Ang mga glaze na mataas sa barium o may copper, at anumang glaze na may lead, ay maaaring mag-leach. Tanging laboratory leach test ng napaputok na palayok ang nagpapakita ng inilalabas nito; walang kalkulasyon ang makagagawa nito. Basahin ang [Kaligtasan sa pagkain](/guides/glazing-basics#food-safety) at [Mga materyal na pinakanangangailangan ng pag-iingat](/guides/safe-mixing#materials).

### Mga layunin

- Sukatin ang pagliit at paghigop ng tubig ng isang body.
- Pangalanan ang mga karaniwang defect, ang karaniwang sanhi ng mga ito at isang unang solusyon.
- Alamin kung aling mga defect ang nagiging sanhi ng pagiging hindi ligtas ng ware.

### Ihahanda

- Mga test bar ng sarili mong clay body, minarkahan nang 100 mm ang pagitan habang basa, napaputok at hindi pa napaputok.
- Mga tile na may mga defect, kung mayroon: crazing, crawling, pinholes, running.

### Halimbawang solusyon

- **Pagliit (Shrinkage)**: (minarkahang haba − napaputok na haba) ÷ minarkahang haba × 100. Ang mga markang 100 mm ang pagitan na sumusukat ng 88 mm pagkatapos ng pagpapaputok: 12% na pagliit.
- **Paghigop ng tubig (Water absorption)**: (timbang pagkatapos ibabad − tuyong timbang) ÷ tuyong timbang × 100. Ang napaputok na bar na 50.0 g na tumitimbang ng 50.6 g pagkatapos ibabad: 1.2%.

Table: Mga defect, sanhi at isang unang solusyon sa unity formula
Label: Mga defect

| Defect    | Karaniwang sanhi                                          | Unang solusyon na susubukan                                      |
| --------- | --------------------------------------------------------- | ---------------------------------------------------------------- |
| Crazing   | Mas lumiit ang glaze kaysa sa body                        | Mas kaunting K₂O at Na₂O; mas maraming calcium, magnesia o boron |
| Shivering | Mas kaunti nang malayo ang pagliit ng glaze kaysa sa body | Mas maraming K₂O at Na₂O                                         |
| Running   | Masyadong kaunting alumina, o masyadong makapal           | Mas maraming alumina; mas manipis na patong                      |
| Crawling  | Maalikabok na bisque, o makapal na patong na nagbitak     | Linisin ang bisque; mas manipis na patong                        |
| Pinholes  | Bula ng gas na hindi naghilom                             | Isang hold sa tuktok ng pagpapaputok; mas manipis na patong      |

Ipinaliliwanag ng [Glaze fit at defects](/guides/glazing-basics#fit-and-defects) ang bawat isa, kasama ang ice-water test para sa crazing. Huwag gumamit ng ware na may crazing o shivering para sa pagkain o inumin.

::food-limits

### Sa Glazecalc

1. Sa [recipe page](/recipe), basahin ang panel na **Limits** para sa isang glaze mo, at ang kinalkulang expansion nito.
2. Kopyahin ang recipe, ipalit ang whiting sa ilang bahagi ng feldspar, at ikumpara ang dalawa: saang direksyon gumalaw ang expansion?

### Worksheet

Table: Worksheet 6: ang clay body
Label: Worksheet 6

| Bar | Minarkahang haba (mm) | Napaputok na haba (mm) | Pagliit (%) | Tuyong timbang (g) | Binabad na timbang (g) | Paghigop (%) |
| --- | --------------------- | ---------------------- | ----------- | ------------------ | ---------------------- | ------------ |
| 1   | 100                   |                        |             |                    |                        |              |
| 2   | 100                   |                        |             |                    |                        |              |

### Pagsusuri

- Aling defect ang nagmumula sa glaze na mas lumiliit kaysa sa body nito, at ano ang isang unang solusyon?
- Bakit hindi dapat kailanman gamitin sa pagkain ang ware na may shivering?
- Masasabi ba sa iyo ng kalkulasyon kung ligtas para sa pagkain ang isang glaze? Ano ang makapagsasabi?

## Mga tile map na ipi-print {#tile-maps}

### Triaxial map: 42 glazes

Dalawang tatsulok na may tig-21 tile, mula sa layout ng Blends na may 6 na hanay: tile 1 sa itaas (feldspar), ang ibabang hanay mula whiting (kaliwa) hanggang silica (kanan). Ang Tatsulok II ay tatsulok I na may 1 g ng red iron oxide sa ibabaw ng bawat 100 g, na bumabaling patungong celadon (青磁) sa reduction. Pinaputok sa oxidation at reduction, 84 na tile iyon. Ang mga amount ay grams kada 100 g.

Table: Triaxial map: 福島長石, whiting at silica, na may 10 kaolin sa bawat tile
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

May parehong mga flux ang bawat tile, 0.2 KNaO at 0.8 CaO, mula sa 福島長石 at whiting. Tumataas ang alumina pababa sa grid, at tumataas ang silica pahalang dito. Kinuwenta ang mga recipe sa pamamagitan ng paraan ng sesyon 5; ang unity formula ng Glazecalc para sa bawat isa ay nasa loob ng 0.01 ng alumina nito at 0.06 ng silica nito. Markahan ang bawat tile sa chart ng silica laban sa alumina, at iguhit ang sarili mong mga rehiyon: matte, glossy, underfired, running.

Table: Seger grid: 0.2 KNaO, 0.8 CaO, percent ayon sa timbang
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

Gumagawa ang Blends ng Glazecalc ng mga tatsulok at parisukat na may 3 hanggang 66 na tile, hindi ng grid na ito; buksan ang alinmang tile bilang recipe sa [recipe page](/recipe) at i-print ang batch list nito mula roon.

## Mga sanggunian {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): ang anim na sesyon.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: mga petsa at paksa ng mga sesyon.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: mga assignment ng kasunod na kurso na may 42, 90 at 78 glazes sa oxidation at reduction.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): sariling programa sa pagkalkula ng sentro.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): ang Seger formula sa linggo 5, 6 at 8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): pagkalkula ng glaze para sa mga guro sa paaralan sa Taiwan.
- Glendale Community College, balangkas ng kursong ART 195: ang unity formula sa linggo 5 hanggang 7 ng 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: ang analysis ng 福島長石 sa library ng Glazecalc.
- IUPAC, mga standard atomic weight, gaya ng ginagamit ng kimika ng Glazecalc.
