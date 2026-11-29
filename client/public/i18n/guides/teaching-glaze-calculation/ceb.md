---
title: Pagtudlo sa pagkalkula sa glaze
lead: 6 ka sesyon para sa usa ka klase o study group, gikan sa mga materyales ug triaxial nga tile ngadto sa unity formula nga gihimo sa duha ka paagi ug mga depekto sa glaze, matag usa uban ang usa ka pananglitan nga gihimo, ang mga lakang sa Glazecalc, usa ka worksheet nga i-print ug mga pangutana nga susihon.
---

## Mahitungod niini nga pakete {#about}

Ang pakete para sa bisan kinsa nga magtudlo sa pagkalkula sa glaze: usa ka eskwelahan, usa ka klase sa studio, usa ka study group sa mga magbalobalay nga nagtrabaho, o usa ka magbalobalay nga nagkat-on nga mag-inusara. Adunay kini unom ka sesyon, ug ang matag usa adunay mga tumong, unsa ang iandam, usa ka pananglitan nga gihimo uban ang tinuod nga materyales, unsaon paghimo niini sa Glazecalc, usa ka worksheet ug mga pangutana nga susihon.

Ang han-ay sa mga sesyon nagsunod sa usa ka gipatik nga study group: ang 陶磁器釉薬技術研究会 (ceramic glaze study group) sa Ibaraki Prefectural Industrial Technology Center sa Japan, nga naghimo ug unom ka sesyon para sa 12 ka batan-ong magbalobalay niadtong 2015 ug gitaho kini sa research report niini. Ang follow-on course niini sa Kasama college of ceramic art naghatag ug tulo ka tile assignment nga 42, 90 ug 78 ka glaze, matag usa gipaputok sa oxidation ug sa reduction. **Ang Glazecalc wala konektado sa centre o sa kolehiyo.** Gisunod namo ang han-ay sa ilang gipatik nga outline, ug gikutlo kini sa ubos; ang teksto, mga pananglitan ug mga worksheet dinhi mao ang among kaugalingon. Ang mga kurso sa ubang nasod nagtudlo sa parehas nga mga lakang halos parehas nga han-ay: ang SCT305 sa Bilecik Şeyh Edebali University sa Turkey, ang ART 195 sa Glendale Community College sa US, ang Rhineland-Palatinate syllabus para sa mga eskwelahan sa ceramic sa Alemanya, ug ang 2006 nga papel ni 李堅萍 para sa mga magtutudlo sa Taiwan.

Table: Ang unom ka sesyon
Label: Ang unom ka sesyon

| Sesyon | Hilisgutan                                             | Sa Glazecalc                         |
| ------ | ------------------------------------------------------ | ------------------------------------ |
| 1      | Mga materyales, unsa ang ilang buhaton, triaxial tiles | Materials, Blends (triaxial)         |
| 2      | Ang chemistry: mga elemento, formula, moles            | Panid sa usa ka materyales           |
| 3      | Pagbasa sa unity formula, ang chart sa silica–alumina  | Ang panid sa resipe, ang Stull chart |
| 4      | Gikan sa resipe ngadto sa unity formula                | Unsaon pagkuha sa unity formula      |
| 5      | Gikan sa unity formula ngadto sa resipe                | Solve for a target                   |
| 6      | Ang luwad ug mga depekto sa glaze                      | Limits, Compare                      |

### Paggamit niini

- Ang matag sesyon mokuha ug mga 2 ka oras. Ang sesyon 4 ug 5 nagkinahanglan ug mga calculator, ug usa ka computer o telepono nga adunay Glazecalc matag pares.
- Ang mga pananglitan naggamit ug mga materyales nga gibaligya sa Japan ug ang mga figure sa standard library sa Glazecalc: 福島長石 (Fukushima feldspar), whiting (石灰石, calcium carbonate), usa ka kaolin ug silica (珪石). Gamita ang analysis sa imong kaugalingong supplier kung naa kay niini: idugang kini sa [panid sa Mga materyales](/material), ug mausab ang mga numero, apan dili ang pamaagi.
- Ang pagpaputok mao ang SK 8, {{2282 °F; 1250 °C}} nominal. Gamita ang cone nga gipaputokan sa imong klase; ang [Pagpaputok ngadto sa SK cones](/guides/firing#sk-cones) nagpatin-aw sa mga numero sa SK.
- Aron mag-print ug worksheet o tile map, i-print kini nga panid gikan sa browser. Ang pag-save sa mga resipe, blends ug nota nagkinahanglan ug libre nga account.

> [!WARNING]
> Ang mga sesyon 1, 3 ug 6 mao ang trabaho sa lab: pagtimbang sa uga nga materyales ug pagpaputok. Sa wala pa may motimbang ug bisan unsang materyales, basaha ang [Mga batasan nga labing mahinungdan](/guides/safe-mixing#habits). Ang uga nga abog sa glaze mao ang panguna nga peligro.

## Sesyon 1: Mga materyales ug triaxial nga tile {#materials}

> [!WARNING]
> Timbangi ang uga nga materyales nga hinay, limpyohi nga basa, ug isul-ob ang respirator nga husto ang pagka-fit samtang uga pa ang mga pulbos. Basaha una ang [Ang panguna nga peligro: abog](/guides/safe-mixing#the-main-hazard) ug [Respirators](/guides/safe-mixing#respirators).

### Mga tumong

- Ngalana ang tulo ka trabaho sa usa ka glaze: glass former, flux ug stabilizer.
- Iklasipikar ang 4 ka kasagarang materyales sumala sa mga oksido nga gihatag niini.
- Ibutang ang triaxial blend, ug basahon ang iyang mga tile isip mapa.

### Pag-andam

- Usa ka supot matag usa sa 福島長石, whiting, usa ka kaolin ug silica, o ang mga materyales nga naa sa imong klase.
- Ang [triaxial tile map](#tile-maps) sa ubos, gi-print, ug 21 ka test tile matag estudyante matag triangulo.
- Gipaputok nga mga tile gikan sa nauna nga triaxial, kung naa kay niini, ipasa-pasa.

### Pananglitan nga gihimo

Ang analysis sa matag materyales, gikan sa library sa Glazecalc, naghatag sa mga oksido nga mabilin human paputoka. Ang loss on ignition (LOI) mao ang nasunog.

Table: Upat ka materyales ug unsa ang ilang gihatag (porsiyento sa gibug-aton, gikan sa library)
Label: Upat ka materyales

| Materyales          | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Ang trabaho niini                        |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ---------------------------------------- |
| 福島長石 (feldspar) | 65.4 | 19.53 | 10.76 | 3.77 |  0.49 |  0.18 | Flux, may kaugalingong alumina ug silica |
| Whiting (石灰石)    |    – |     – |     – |    – | 56.03 | 43.97 | Flux (calcium)                           |
| EPK Kaolin          | 45.7 |  37.4 |  0.33 | 0.06 |  0.18 |  13.9 | Stabilizer: ang panguna nga alumina      |
| Silica (珪石)       |  100 |     – |     – |    – |     – |     – | Glass former                             |

Ang feldspar nga ra mo-melt sa SK 8 ngadto sa stiff nga salamin; ang whiting nga ra dili mo-melt; ang silica nga ra dili mo-melt. Kung gihiusa, mas maayo sila mo-melt kay sa bisan asa nila. Ang triaxial blend nagpakita kung asa: ang tile map sa ubos mo-lakaw sa tulo ka ~20% nga lakang (18 sa 90), uban ang 10% nga kaolin sa matag tile.

::shops

### Sa Glazecalc

1. Ablihi ang matag materyales sa [panid sa Mga materyales](/material), o sa public nga panid niini, sama sa [Fukushima Feldspar](/materials/fukushima-feldspar). Timan-i kung unsang mga oksido ang iyang gihatag.
2. Himoa ang tulo ka resipe: 福島長石 90 uban ang kaolin 10, whiting 90 uban ang kaolin 10, ug silica 90 uban ang kaolin 10. Sa [Blends](/blends), pilia ang **Triaxial (3 recipes)** ug 6 ka laray: 21 ka tile, parehas sa map sa ubos.
3. Pilia ang batch sa matag tile ug **I-print** ang ipang-timbang. Human sa pagpaputok, i-save ang mga tile nga imong gusto isip mga resipe gikan sa drawing sa mga tile.

### Worksheet

Table: Worksheet 1: unsa ang gihatag sa matag materyales
Label: Worksheet 1

| Materyales | Mga oksido nga gihatag niini | Glass former, flux o stabilizer? | LOI (%) |
| ---------- | ---------------------------- | -------------------------------- | ------- |
| 福島長石   |                              |                                  |         |
| Whiting    |                              |                                  |         |
| Kaolin     |                              |                                  |         |
| Silica     |                              |                                  |         |

### Susiha

- Unsa nga materyales ang naghatag ug kadaghanan sa alumina, ug ngano nga gikinahanglan kini sa glaze?
- Ngano nga ang whiting nga suok sa triangulo dili mo-melt nga mag-inusara?
- Asa sa triangulo ang imong mga tile labing maayo natunaw, ug unsang suok ang kasikbit niana?

## Sesyon 2: Ang chemistry nga kinahanglan nimo {#chemistry}

### Mga tumong

- Basaha ang chemical formula: SiO₂, CaO, Al₂O₃, CaCO₃.
- Kuhaa ang molar mass gikan sa atomic weights.
- Himoa ang gramo ngadto sa moles, ug balik.

### Pag-andam

- Usa ka periodic table matag estudyante, ug mga calculator.
- Ang atomic weights sa table sa ubos (mga standard nga bili sa IUPAC, sama sa paggamit niini sa Glazecalc).

### Pananglitan nga gihimo

Table: Atomic weights nga gigamit dinhi (g/mol)
Label: Atomic weights

| Elemento | Simbolo | Atomic weight |
| -------- | ------- | ------------: |
| Oksiheno | O       |        15.999 |
| Karbon   | C       |        12.011 |
| Sodium   | Na      |         22.99 |
| Aluminyo | Al      |        26.982 |
| Silikon  | Si      |        28.085 |
| Potasyum | K       |        39.098 |
| Kalsyum  | Ca      |        40.078 |

Ang formula nagkuwenta sa mga atomo. Ang SiO₂ usa ka silicon ug duha ka oxygen, busa ang usa ka mole niini motimbang og 28.085 + 2 × 15.999 = 60.083 g. Ang Al₂O₃ mao ang 2 × 26.982 + 3 × 15.999 = 101.961 g. Ang CaO mao ang 56.077 g, ug ang whiting, CaCO₃, mao ang 100.086 g; ang library sa Glazecalc nagpaduol niini ngadto sa 100.08.

Ang **mole** usa ka ihap, sama sa usa ka dosena: parehas nga gidaghanon sa mga molekula bisan unsa pa sila. Ang moles mao ang gramo ÷ molar mass:

- 25 g nga silica mao ang 25 ÷ 60.083 = 0.416 mol sa SiO₂.
- 20 g nga whiting mao ang 20 ÷ 100.08 = 0.200 mol. Sa kiln mawala niini ang carbon dioxide (CO₂, 44.009 g/mol) ug mobilin ug 0.200 mol nga CaO, nga motimbang og 0.200 × 56.077 = 11.2 g. Kana nga pagkawala mao ang LOI niini: 43.97%.

### Sa Glazecalc

1. Ablihi ang [Whiting](/materials/whiting) ug [Silica](/materials/silica): ang matag panid naghatag sa formula ug sa mga gibug-aton niini.
2. Susiha ang usa ka molar mass pinaagi sa kamot batok sa panid.

### Worksheet

Table: Worksheet 2: molar mass ug moles
Label: Worksheet 2

| Oksido o materyales | Formula | Molar mass (g/mol) | Gramo | Moles |
| ------------------- | ------- | ------------------ | ----- | ----- |
| Silica              | SiO₂    |                    | 30    |       |
| Alumina             | Al₂O₃   |                    | 10    |       |
| Calcium oxide       | CaO     |                    | 5     |       |
| Whiting             | CaCO₃   |                    | 15    |       |

### Susiha

- Pila ka gramo ang gibug-aton sa usa ka mole sa SiO₂, ug unsaon pagkuha niana?
- Ngano nga ang 20 g nga whiting mobilin ug mas gamay kay sa 20 g sa gipaputok nga glaze?
- Ngano nga itandi ang mga oksido pinaagi sa moles, dili sa gramo?

## Sesyon 3: Pagbasa sa unity formula {#reading-the-formula}

> [!WARNING]
> Ang pagkolor sa glaze nagpasabot ug pagtimbang sa mga colorant, ang pipila niini nagkinahanglan ug mas daghang pagtagad kay sa mga base nga materyales. Basaha una ang [Mga materyales nga nagkinahanglan ug labing pagtagad](/guides/safe-mixing#materials).

### Mga tumong

- Basaha ang tulo ka column sa unity formula (ゼーゲル式, the Seger formula): fluxes, stabilizer, glass former.
- Pangitaa ang glaze sa chart sa silica–alumina, ug ilha unsa ang mahimo ug dili mahimo sa chart nga isulti kanimo.
- Kolora ang andam nga glaze sunod-sunod, ug itala kini.

### Pag-andam

- Ang unity formula sa ubos, isulat nga dako.
- Usa ka andam nga transparent nga glaze, ug usa ka colorant sama sa red iron oxide (弁柄).

### Pananglitan nga gihimo

Ang glaze sa sesyon 4, 福島長石 45, whiting 20, kaolin 10 ug silica 25, adunay kini nga unity formula (mga figure sa Glazecalc, gi-round):

Table: Usa ka unity formula sa iyang tulo ka column
Label: Usa ka unity formula

| Fluxes (RO, R₂O) | Stabilizer (R₂O₃) | Glass former (RO₂) |
| ---------------- | ----------------- | ------------------ |
| K₂O 0.18         | Al₂O₃ 0.43        | SiO₂ 3.45          |
| Na₂O 0.10        |                   |                    |
| CaO 0.72         |                   |                    |

- Ang fluxes mo-sum og 1: mao kana ang balaod sa formula. Ang matag laing numero mao ang moles kada mole sa fluxes.
- Ang silica ngadto sa alumina mao ang 3.45 ÷ 0.43, mga 8: usa ka tipikal nga glossy nga glaze.
- Ang calcium mao ang kadaghanan sa flux, sama sa kadaghanan sa mga Japanese nga lime glaze (石灰釉).

Ang chart nga silica sa tapad ug alumina sa taas nagbutang sa matag glaze ingon usa ka punto. Ang mga test ni Seger ug ang 1912 nga chart ni Stull nagsunod niini nga klase, ug ang 釉性状図 nagmapa sa mga gipaputok nga tile sa klase ngadto niini. Ang panid sa resipe sa Glazecalc nagdrowing sa Stull chart, ug kining glaze naa sa hayag nga region niini. Ang mga region ni Stull gikan sa iyang kaugalingong fluxes ug pagpaputok: giya, dili tagna. Ang [tile grid](#tile-maps) sa ubos nagtugot sa usa ka klase nga mag-drowing sa kaugalingong chart sa kaugalingong pagpaputok.

::stull-chart

Aron makolor ang andam nga glaze nga wala nimo mailhi ang resipe, dili mahimo sa Glazecalc nga kuwentahon ang formula niini. Ibutang ang colorant sa ibabaw sa 100 imbes: 100 g sa uga nga glaze uban ang 1, 2 ug 3 g nga iron oxide, usa ka tile matag usa, gipaputok sa oxidation ug reduction.

### Sa Glazecalc

1. Sa [panid sa resipe](/recipe), i-enter ang resipe sa ibabaw ug basaha ang **Unity formula** ug **Stull chart** niini.
2. Usba ang silica gikan sa 25 ngadto sa 35, ug tan-awa ang punto nga mobalhin ngadto sa tuo.
3. Para sa base nga imong resipe, himoa ang colorant nga additive ug gamita ang line blend sa [Blends](/blends) aron kini i-step.

### Worksheet

Table: Worksheet 3: usa ka colorant sa andam nga glaze
Label: Worksheet 3

| Tile | Colorant (g kada 100 g) | Oxidation: unsa ang hitsura | Reduction: unsa ang hitsura |
| ---- | ----------------------- | --------------------------- | --------------------------- |
| 1    | 0                       |                             |                             |
| 2    | 1                       |                             |                             |
| 3    | 2                       |                             |                             |
| 4    | 3                       |                             |                             |

### Susiha

- Sa unity formula, unsang column ang mo-sum og 1?
- Unsa ang ratio sa silica ngadto sa alumina niining glaze, ug unsa ang gisugyot niini?
- Ngano nga ang punto sa hayag nga region sa chart mahimo gihapon mohatag ug matte nga tile sa imong kiln?

## Sesyon 4: Gikan sa resipe ngadto sa unity formula {#recipe-to-formula}

### Mga tumong

- Kuhaa ang unity formula gikan sa resipe pinaagi sa kamot.
- Susiha kini batok sa kaugalingong kuwenta sa Glazecalc.

### Pag-andam

- Worksheet 4, ang upat ka analysis gikan sa sesyon 1, ug mga calculator.

### Pananglitan nga gihimo

Ang resipe: 福島長石 45, whiting 20, EPK kaolin 10, silica 25. Kuhaa ang matag gidaghanon isip gramo. Sa matag materyales, ang gramo × porsiyento sa oksido ÷ 100 ÷ iyang molar mass mao ang iyang moles. Ang table naghatag sa panguna nga mga oksido; ang Glazecalc nagkuwenta usab sa mga trace (ang iron ug titanium sa kaolin, ang magnesium sa feldspar).

Table: Moles sa matag oksido sa batch (100 g)
Label: Moles sa batch

| Materyales | Gramo |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| ---------- | ----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石   |    45 | 0.0514 | 0.0274 | 0.0039 | 0.0862 | 0.4898 |
| Whiting    |    20 |      – |      – | 0.1998 |      – |      – |
| Kaolin     |    10 | 0.0004 | 0.0001 | 0.0003 | 0.0367 | 0.0761 |
| Silica     |    25 |      – |      – |      – |      – | 0.4161 |
| Total      |   100 | 0.0518 | 0.0275 | 0.2041 | 0.1229 | 0.9820 |

Ang fluxes mo-sum og 0.0518 + 0.0275 + 0.2041 + 0.0014 (magnesia) = 0.2847 mol. Bahina ang tanan nga total niini:

- K₂O 0.0518 ÷ 0.2847 = 0.18; Na₂O 0.10; CaO 0.72.
- Al₂O₃ 0.1229 ÷ 0.2847 = 0.43.
- SiO₂ 0.9820 ÷ 0.2847 = 3.45.

Mao kana ang formula sa sesyon 3.

### Sa Glazecalc

1. I-enter ang resipe sa [panid sa resipe](/recipe).
2. Ablihi ang **How the unity formula is worked out**. Gipakita niini kini nga mga lakang uban ang mga numero sa resipe: gramo, ang moles sa matag oksido sa matag materyales, ang total, ug ang pagbahin sa fluxes.
3. Itandi ang matag laray sa imong worksheet. Unya usba ang usa ka gidaghanon ug kuhaa lang ang column nga iyang giusab.

### Worksheet

Table: Worksheet 4: gikan sa resipe ngadto sa unity formula
Label: Worksheet 4

| Materyales | Gramo | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| ---------- | ----- | --- | ---- | --- | ----- | ---- |
|            |       |     |      |     |       |      |
|            |       |     |      |     |       |      |
|            |       |     |      |     |       |      |
|            |       |     |      |     |       |      |
| Total      |       |     |      |     |       |      |
| ÷ fluxes   |       |     |      |     |       |      |

### Susiha

- Ngano nga bisan unsang gidak-on sa batch mohatag ug parehas nga unity formula?
- Unsang mga oksido ang gihatag sa kaolin, ug asa niini ang labing hinungdanon dinhi?
- Ngano nga ang LOI sa whiting wala iapil sa formula?

## Sesyon 5: Gikan sa unity formula ngadto sa resipe {#formula-to-recipe}

### Mga tumong

- Pilia ang mga materyales para sa target formula, ug kuhaa kung pila ang matag usa.
- Gamita ang Solve for a target, ug isulti kung unsa ka duol kini moabot.

### Pag-andam

- Ang target sa ubos, worksheet 5, ug mga calculator; ang Glazecalc uban ang account.

### Pananglitan nga gihimo

Ang target: 0.2 K₂O, 0.1 Na₂O, 0.7 CaO, 0.4 Al₂O₃ ug 4.0 SiO₂. Kuhaa ang mga materyales niini nga han-ay, ang matag usa para sa oksido nga iyang lang mahatag:

1. **Ang feldspar, para sa potash ug soda.** Usa ka unit sa 福島長石 (536.8 g, ang gibug-aton nga naglangkob sa usa ka mole sa fluxes) naghatag ug 0.94 mol sa K₂O ug Na₂O. Ang target nagkinahanglan ug 0.3, busa 0.3 ÷ 0.94 = 0.319 ka unit: 171.4 g. Naghatag usab kini ug 0.015 CaO, 0.328 Al₂O₃ ug 1.865 SiO₂.
2. **Whiting, para sa nahabilin nga calcium.** 0.7 − 0.015 = 0.685 mol × 100.08 = 68.6 g.
3. **Kaolin, para sa nahabilin nga alumina.** 0.4 − 0.328 = 0.072 mol. Ang EPK kaolin naglangkob sa usa ka mole sa Al₂O₃ diha sa 272.6 g, busa 19.6 g, nga naghatag usab ug 0.149 SiO₂.
4. **Silica, para sa nahabilin.** 4.0 − 1.865 − 0.149 = 1.986 mol × 60.083 = 119.3 g.

Ang batch mao ang 379.0 g. Ingon porsiyento: 福島長石 45.2, whiting 18.1, kaolin 5.2, silica 31.5. Ang feldspar nagtakda sa ratio sa potash ngadto sa soda, busa ang resipe naghatag ug 0.195 K₂O ug 0.104 Na₂O: duol sa target, dili eksakto.

### Sa Glazecalc

1. Ablihi ang [Solve for a target](/solve), pilia ang **A unity formula**, ug i-type ang target.
2. Ubos sa **The materials**, ihatag niini ang 福島長石, whiting, EPK kaolin ug silica, ug pilia ang **Solve**.
3. Mohatag kini ug 福島長石 44.9, whiting 18.2, kaolin 5.6 ug silica 31.3, ug usa ka table kung unsa ka duol moabot ang matag oksido. Itandi kini sa imong kuwenta pinaagi sa kamot: ang solver nagkuwenta sa tanang trace, ug nagpangita sa labing maayo nga pagkasakto nga mahatag sa upat ka materyales.
4. **Open as a new recipe**, ug susiha kini sa panid sa resipe.

### Worksheet

Table: Worksheet 5: gikan sa target ngadto sa resipe
Label: Worksheet 5

| Lakang | Materyales | Para sa unsang oksido | Moles nga gikinahanglan | Gramo | Dugang pa nga gihatag |
| ------ | ---------- | --------------------- | ----------------------- | ----- | --------------------- |
| 1      |            |                       |                         |       |                       |
| 2      |            |                       |                         |       |                       |
| 3      |            |                       |                         |       |                       |
| 4      |            |                       |                         |       |                       |

### Susiha

- Ngano nga ang feldspar ang unang gikuwenta?
- Ngano nga kining upat ka materyales dili makahatag eksakto ug 0.2 K₂O ug 0.1 Na₂O?
- Unsa ang imong idugang sa mga materyales aron madala ang magnesia?

## Sesyon 6: Ang luwad ug mga depekto sa glaze {#body-and-defects}

> [!WARNING]
> Ang gipaputok nga glaze mahimong mopagawas ug mga metal ngadto sa pagkaon ug ilimnon, ug mahimong tan-awon nga perpekto samtang nagbuhat niana. Ang mga glaze nga taas ug barium o adunay copper, ug ang bisan unsang glaze nga adunay lead, mahimong mo-leach. Ang laboratory leach test lang sa gipaputok nga palayok ang nagpakita kung unsa ang iyang gipagawas; walay kalkulasyon nga makahimo niana. Basaha ang [Kaluwasan sa pagkaon](/guides/glazing-basics#food-safety) ug [Mga materyales nga nagkinahanglan ug labing pagtagad](/guides/safe-mixing#materials).

### Mga tumong

- Sukda ang pag-urong ug pagsuyop sa tubig sa luwad.
- Ngalana ang kasagarang depekto, ang kasagarang hinungdan ug ang unang ayo.
- Ilha kung unsang mga depekto ang nagpadili luwas sa palayok.

### Pag-andam

- Test bar sa imong luwad, gimarkahan 100 mm ang layo samtang basa, gipaputok ug wala pa gipaputok.
- Mga tile nga may depekto, kung naa kay: crazing, crawling, pinholes, running.

### Pananglitan nga gihimo

- **Pag-urong**: (gimarkahan nga gitas-on − gitas-on human paputoka) ÷ gimarkahan nga gitas-on × 100. Mga marka 100 mm ang layo nga mosukod og 88 mm human paputoka: 12% nga pag-urong.
- **Pagsuyop sa tubig**: (gibug-aton human ibabad − uga nga gibug-aton) ÷ uga nga gibug-aton × 100. Usa ka gipaputok nga bar nga 50.0 g nga motimbang og 50.6 g human ibabad: 1.2%.

Table: Mga depekto, hinungdan ug unang ayo sa unity formula
Label: Mga depekto

| Depekto   | Kasagarang hinungdan                              | Unang ayo nga sulayan                                       |
| --------- | ------------------------------------------------- | ----------------------------------------------------------- |
| Crazing   | Mo-urong ang glaze labi pa kay sa luwad           | Gamay nga K₂O ug Na₂O; daghan nga calcium, magnesia o boron |
| Shivering | Mo-urong ang glaze labi ka gamay kay sa luwad     | Daghan nga K₂O ug Na₂O                                      |
| Running   | Gamay ra kaayo ang alumina, o baga kaayo          | Daghan nga alumina; manipis nga patong                      |
| Crawling  | Abog nga bisque, o baga nga patong nga nag-crack  | Limpyohi ang bisque; manipis nga patong                     |
| Pinholes  | Gas nga bubble nga wala maayo nga naayo sa ibabaw | Hold sa taas nga temperatura; manipis nga patong            |

Ang [Glaze fit ug mga depekto](/guides/glazing-basics#fit-and-defects) nagpatin-aw sa matag usa, uban ang ice-water test para sa crazing. Ayaw gamita ang crazed o shivered nga palayok para sa pagkaon o ilimnon.

::food-limits

### Sa Glazecalc

1. Sa [panid sa resipe](/recipe), basaha ang **Limits** panel sa imong glaze, ug ang kuwentahon nga expansion niini.
2. Kopyaha ang resipe, ilisan ang pipila ka feldspar ug whiting, ug itandi ang duha: unsang direksyon ang mibalhin sa expansion?

### Worksheet

Table: Worksheet 6: ang luwad
Label: Worksheet 6

| Bar | Gimarkahan nga gitas-on (mm) | Gitas-on human paputoka (mm) | Pag-urong (%) | Uga nga gibug-aton (g) | Gibug-aton human ibabad (g) | Pagsuyop (%) |
| --- | ---------------------------- | ---------------------------- | ------------- | ---------------------- | --------------------------- | ------------ |
| 1   | 100                          |                              |               |                        |                             |              |
| 2   | 100                          |                              |               |                        |                             |              |

### Susiha

- Unsang depekto ang mogawas gikan sa glaze nga mo-urong labi pa kay sa luwad, ug unsa ang unang ayo?
- Ngano nga ang shivered nga palayok dili gayud gamiton para sa pagkaon?
- Mahimo ba sa kalkulasyon nga isulti kanimo nga luwas ang glaze para sa pagkaon? Unsa ang makahimo?

## Mga tile map nga i-print {#tile-maps}

### Triaxial map: 42 ka glaze

Duha ka triangulo sa 21 ka tile, gikan sa layout sa Blends uban ang 6 ka laray: tile 1 sa ibabaw (feldspar), ang ubos nga laray gikan sa whiting (wala) ngadto sa silica (tuo). Ang Triangle II mao ang triangle I uban ang 1 g nga red iron oxide sa ibabaw sa matag 100 g, nga mo-usab ngadto sa celadon (青磁) sa reduction. Gipaputok sa oxidation ug reduction, mao kana ang 84 ka tile. Ang mga gidaghanon kay gramo kada 100 g.

Table: Triaxial map: 福島長石, whiting ug silica, uban ang 10 nga kaolin sa matag tile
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

### Seger grid: 24 ka glaze

Ang matag tile parehas ug fluxes, 0.2 KNaO ug 0.8 CaO, gikan sa 福島長石 ug whiting. Ang alumina misaka paubos sa grid, ug ang silica misaka tabok niini. Ang mga resipe gikuha pinaagi sa pamaagi sa sesyon 5; ang unity formula sa Glazecalc sa matag usa moduol sa 0.01 sa iyang alumina ug 0.06 sa iyang silica. Markahan ang matag tile sa chart sa silica batok sa alumina, ug drowing ang imong kaugalingong region: matte, glossy, underfired, running.

Table: Seger grid: 0.2 KNaO, 0.8 CaO, porsiyento sa gibug-aton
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

Ang Blends sa Glazecalc naghimo ug mga triangulo ug kwadrado sa 3 hangtod 66 ka tile, dili kini nga grid; ablihi ang bisan unsang tile isip resipe sa [panid sa resipe](/recipe) ug i-print ang batch list niini didto.

## Mga tinubdan {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): ang unom ka sesyon.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: ang mga petsa ug hilisgutan sa mga sesyon.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: ang mga assignment sa follow-on course nga 42, 90 ug 78 ka glaze sa oxidation ug reduction.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): ang kaugalingong calculation program sa centre.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): ang Seger formula sa semana 5, 6 ug 8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): pagkalkula sa glaze para sa mga magtutudlo sa eskwelahan sa Taiwan.
- Glendale Community College, ART 195 course outline: ang unity formula sa semana 5 hangtod 7 sa 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: ang analysis sa 福島長石 sa library sa Glazecalc.
- IUPAC, standard atomic weights, sama sa paggamit niini sa chemistry sa Glazecalc.
