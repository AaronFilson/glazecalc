---
title: Lermasser, sintring og glasurtilpasning
lead: Hvordan lersvind, vandoptagelse, kvartsspring og mørkt lers kemi afgør, om et krus sveder, om et låg passer, og om en glasur krakelerer eller skaller af.
---

## Hvorfor ler og glasur er ét system {#one-system}

> [!NOTE]
> Test altid din egen sæk ler, din brændekurve og din glasurblanding, før brugskeramik tages i brug. Producenternes offentliggjorte tekniske datablade (TDS) angiver typiske værdier fra prøvebrændinger, og naturligt ler varierer fra parti til parti.

Et færdigt stykke keramik er ikke en glasur, der blot ligger passivt oven på en mursten. Under brændingen opløser den smeltede glasur silica og aluminiumoxid fra skærven og danner et **grænselag**. Under afkølingen størkner glasuren og krymper sammen med skærven – mens fri krystallinsk silica (kvarts) i leret gennemgår skarpe volumenændringer. Når man skifter lermasse, ændrer man ofte, hvordan en glasur passer, smelter ud og farves, selv om glasuropskriften er helt identisk.

## Svind, tørring og lågmål {#shrinkage-and-sizing}

Ler svinder to gange: først når vand fordamper mellem partiklerne (**tørresvind**), og igen når flusmidler smelter og trækker partiklerne tættere sammen i ovnen (**brændingssvind**). **Samlet svind** er den direkte procentvise ændring fra vådt til brændt:

- **Vådt mål ud fra ønsket brændt mål:** `wet = fired / (1 - totalShrinkage / 100)`
- **Brændt mål ud fra målt vådt mål:** `fired = wet * (1 - totalShrinkage / 100)`

Bemærk den klassiske fælde: lægger man 12 % til et mål på 10 cm, får man 11,2 cm, som efter 12 % svind brænder ned til **9,86 cm** – altså for småt. Dividerer man med `1 - 0.12 = 0.88`, får man **11,36 cm**, som brænder til præcis **10,00 cm**.

Til **krukker med låg og tekander** måles den indvendige diameter i falsen, hvortil der lægges et lille brændt spillerum (typisk 2–3 mm), så glasuren ikke brænder låget fast eller får det til at klemme. Brug [Beregner til lersvind og lågmål](/shrinkage) til at udregne våde drejemål, eller mål eget ler med en 100 mm teststav i [Beregner til sintring og vandoptagelse](/vitrification).

### Måling af egen svindstav (SHAB)

En producents samlede svindtal forudsætter et bestemt vandindhold, en bestemt formningsmetode og kegle. Drejning strækker lerpartiklerne langs drejeretningen; ekstruderet eller støbt gods kan svinde forskelligt i højden og bredden. Sådan måles det reelle værkstedssvind:

1. Rul en ensartet stav og rids to skarpe mærker præcis **100 mm** fra hinanden, mens leret er plastisk eller læderhårdt.
2. Mål mellem mærkerne, når staven er knastør (`drying shrinkage = (wet - dry) / wet * 100`).
3. Mål igen efter brænding (`total shrinkage = (wet - fired) / wet * 100`).

## Sintring, vandoptagelse og svedende krus {#vitrification}

**Sintring** er den grad, i hvilken glas udfylder porerne i en lermasse ved maksimal varmepåvirkning. Det enkleste praktiske mål for sintring er **vandoptagelse** – den procentvise vægtforøgelse, når en brændt uglaseret lerstav koges i vand (efter ASTM C373) eller gennemvædes efter afkøling.

Table: Typiske områder for vandoptagelse efter lertype
Label: Typisk vandoptagelse efter lertype

| Lertype      | Typisk vandoptagelse | Praktisk betydning for brugskeramik                        |
| ------------ | -------------------: | ---------------------------------------------------------- |
| Porcelæn     |              0–0,5 % | Fuldt sintret, tæt, gennemskinnelig ved tynde vægge        |
| Stentøj      |            0,5–2,5 % | Sintret; under ~2 % er standard for hverdagskrus           |
| Hvidt lertøj |               8–15 % | Porøst; afhænger helt af en intakt glasur uden krakelering |
| Terrakotta   |               6–15 % | Porøst; urtepotter og lavtemperaturgods                    |

### Fælden med »kegle 5–10«-ler

Mange kommercielle stentøjsmasser sælges som **»kegle 5–10«** eller **»mellem- til højtemperatur«**, men oplyser kun vandoptagelsen ved kegle 10 (for eksempel 1,0 % ved kegle 10). Brændt til kegle 6 kan den samme masse ligge på **4–6 % vandoptagelse**. Et krus af undersintret ler kan **svede** fugt gennem den uglaserede bund, give skjolder i opvaskemaskinen, få skimmel i fine krakeleringer eller revne af termisk chok i mikrobølgeovnen.

Før en lermasse bruges til mad- og drikkegods ved den valgte kegle, udføres en **2-vægts kogetest** på en uglaseret brændt stav eller ring:

1. Vej det tørre brændte emne (`firedWeight`).
2. Læg det i kogende vand i 2 timer (eller kog i 1 time og lad det køle i vandet natten over), dup overfladevandet af med et fugtigt viskestykke, og vej igen (`soakedWeight`).
3. Beregn `absorption % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

Både den hurtige 2-vægts kogetest og den fulde ASTM C373-beregning af tilsyneladende porøsitet og rumvægt kan laves i [Beregner til sintring og vandoptagelse](/vitrification), og offentliggjorte tal for kommercielle masser kan sammenlignes i [Oversigt over standardler](/clays).

## Glasurtilpasning, kvartsspring og termisk udvidelse {#glaze-fit}

**Glasurtilpasning** beskriver den mekaniske spænding mellem det afkølede glasurlag og skærven:

- **Krakelering (glasuren i trækspænding):** Glasuren trak sig _mere_ sammen end leret under afkølingen og rev sig selv op i et net af fine revner. Umiddelbar krakelering sker i ovnen; **forsinket krakelering** kan opstå uger eller måneder senere – især på porøse masser, som langsomt udvider sig, når de optager fugt fra luften eller opvask.
- **Afskalning (glasuren i trykspænding):** Leret trak sig _mere_ sammen end glasuren under afkølingen, så glasuren bøjer op og skaller af skarpe kanter, hanke og rande. Afskalning er en alvorlig fødevaresikkerhedsrisiko, fordi knivskarpe glasskår kan løsne sig i maden.
- **Let trykspænding (sund tilpasning):** Et let tryk på glasuren styrker emnet og modvirker krakelering uden at presse glasuren ud i afskalning.

### Hvorfor man ikke blot kan trække glasurens udvidelseskoefficient fra lerets WAK

Datablade for ler i Europa og dele af Asien oplyser ofte et **WAK** (termisk udvidelseskoefficient, typisk `×10⁻⁶ / °C` over 20–400 °C eller 20–500 °C), og glasurberegnere udregner en additiv udvidelseskoefficient ud fra oxidfaktorer. Det er fristende at trække de to tal fra hinanden og erklære, at glasuren »passer«. **Stol ikke på den subtraktion alene.**

- Additive oxidformler (Appen, English & Turner) er tilnærmelser kalibreret til enkle transparente glas, ikke krystallinske matte glasurer, glasurer med højt borindhold eller lithiumglasurer.
- Lermasser indeholder fri krystallinsk **kvarts**, som gennemgår et skarpt, reversibelt **alfa-til-beta-kvartsspring** ved 573 °C (1063 °F) samt cristobalit-omdannelse omkring 220 °C, hvis silica omdannes under brændingen. Det pludselige trykskub fremgår ikke klart af et WAK-tal for 20–400 °C.
- Brændingshastighed, glasurtykkelse og opløsning i grænselaget mellem skærv og glasur ændrer alle den reelle spændingstilstand.

### Pålidelige måder at teste glasurtilpasning på

1. **Kogende vand til isvand (BWIW) termisk choktest:** Læg en glaseret prøve i kogende vand i 5–10 minutter, og dyp den straks i isvand. Gentag i flere omgange, og gnid blæk eller stærk te over overfladen for at afsløre hår fine krakeleringer.
2. **Isvand til kogende vand (IWCT) / autoklavetest:** Skift mellem kolde og varme cyklusser (eller damptryk) for at opdage forsinket krakelering tidligere.
3. **Empirisk sammenligning på eget ler:** Når der er testet 3–4 glasurer på en bestemt lermasse ved din kegle, sammenligner Glazecalc enhver ny glasurs beregnede udvidelse med dine egne **godkendte**, **krakelerede** og **afskallede** referencer på samme ler – og markerer samtidig udtrykkeligt matte, borrige og lithiumholdige glasurer, hvor beregnet udvidelseskoefficient er mindre forudsigelig.

## Mørke jern- og manganholdige lermasser {#dark-clays}

Mørkebrune, prikkede og sorte lermasser skylder deres farve højere indhold af **jernoxid (Fe₂O₃)**, **kornet ilmenit** eller **mangandioxid (MnO₂)**. De ser markante ud, men kræver ekstra omhu ved brænding og glasering:

- **Afgasning og nålestik:** Kulstof, svovl samt reduktion af jern og mangan frigiver gasser sent i brændingen. Forglød langsomt gennem 700–950 °C med godt aftræk fra ovnen (åbne kighuller eller tændt bundudsugning), så organisk stof brænder helt ud før glasering.
- **Blæredannelse og overbrænding:** Jernrige lermasser har et smallere sintringsvindue. Brænding blot en halv kegle for varmt – eller for lang holdetid ved sluttemperatur – kan fange gasbobler i en blødgørende skærv og give varige blærer på overfladen (**blæredannelse**).
- **Farveskift og bobler i glasuren:** Jern og mangan vandrer over grænselaget ind i lyse glasurer, farver transparente glasurer varmt ravfarvede eller brune og kan gøre hvide tin- eller zirkonglasurer prikkede eller boblede. Test altid glasurer direkte på det mørke ler, før en hel ovn fyldes.

## Registrering af ler i Glazecalc {#tracking-clays}

Der kræves ingen råvareopskrift for at bruge Glazecalcs lerværktøjer:

- Gennemse offentliggjorte tekniske data i [Oversigt over standardler](/clays), eller sammenlign rå lermineraler side om side i [Sammenlign råvarer](/materials/compare).
- Tag udgangspunkt i en standard kommerciel lermasse, eller tilføj eget værksteds-/genbrugsler blot ved navn, log SHAB-teststave og kogetests, og knyt testede glasurer direkte til den lermasse, de blev brændt på.
- Hvis egne lermasser, støbeler eller engobier sammensættes af råvarer, foldes de valgfri opskrifts- og støbeler-kontroller ud for at beregne oxidkemi, balance mellem plastiske og ikke-plastiske råvarer samt mål for massefylde.

## Kilder {#sources}

- [ASTM C373-18: Standard Test Methods for Determination of Water Absorption and Associated Properties of Fired Ceramic Whiteware Products](https://www.astm.org/c0373-18.html)
- [Orton Ceramic Foundation: Pyrometric Cones and Heatwork Reference](https://www.ortonceramic.com/pyrometric-cones)
- [Digitalfire Reference: SHAB Test (Shrinkage and Absorption Test Bar Method)](https://digitalfire.com/test/shab)
- [Digitalfire Reference: BWIW Thermal Shock Glaze Fit Test](https://digitalfire.com/test/bwiw)
- [Digitalfire Reference: IWCT Ice Water Crazing Test](https://digitalfire.com/test/iwct)
- [Digitalfire Reference: Clay Body Vitrification and Water Absorption](https://digitalfire.com/glossary/vitrification)
- [Digitalfire Reference: Quartz Inversion and Glaze Compression](https://digitalfire.com/glossary/quartz+inversion)
- [Plainsman Clays: Technical Data and Clay Body Firing Guides](https://plainsmanclays.com/)
- [Laguna Clay Company: Clay Body Technical Data Sheets](https://www.lagunaclay.com/clays)
- [Standard Ceramic Supply: Clay Body Specifications and Firing Ranges](https://www.standardceramic.com/clay-bodies)
