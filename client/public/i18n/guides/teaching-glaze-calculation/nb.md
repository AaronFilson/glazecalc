---
title: Undervise i glasurberegning
lead: 6 økter for en klasse eller studiegruppe, fra råvarer og trekomponentfliser til Segerformelen regnet begge veier og glasurfeil, hver med et gjennomregnet eksempel, trinnene i Glazecalc, et arbeidsark til utskrift og kontrollspørsmål.
---

## Om denne pakken {#about}

Denne pakken er for alle som underviser i glasurberegning: en skole, et kurs i et verksted, en studiegruppe av yrkesaktive keramikere eller en keramiker som lærer på egen hånd. Den har seks økter, og hver av dem har mål, hva som må forberedes, et gjennomregnet eksempel med ekte råvarer, hvordan du gjør det i Glazecalc, et arbeidsark og kontrollspørsmål.

Rekkefølgen på øktene følger en publisert studiegruppe: 陶磁器釉薬技術研究会 (studiegruppe for keramiske glasurer) ved Ibaraki Prefectural Industrial Technology Center i Japan, som holdt seks økter for 12 unge keramikere i 2015 og beskrev dem i forskningsrapporten sin. Oppfølgingskurset ved keramikkskolen i Kasama ga tre oppgaver med prøvefliser på 42, 90 og 78 glasurer, hver brent i oksidasjon og i reduksjon. **Glazecalc har ingen tilknytning til senteret eller skolen.** Vi følger rekkefølgen i den publiserte oversikten deres og viser til den nedenfor; teksten, eksemplene og arbeidsarkene her er våre egne. Kurs i andre land underviser i de samme trinnene i nesten samme rekkefølge: SCT305 ved Bilecik Şeyh Edebali University i Tyrkia, ART 195 ved Glendale Community College i USA, læreplanen for keramikkskoler i Rheinland-Pfalz i Tyskland og artikkelen fra 2006 av 李堅萍 for lærere i Taiwan.

Table: De seks øktene
Label: De seks øktene

| Økt | Emne                                                                  | I Glazecalc                                        |
| --- | --------------------------------------------------------------------- | -------------------------------------------------- |
| 1   | Råvarer, hva de gjør, trekomponentfliser                              | Råvarer, Blandinger til prøvefliser (trekomponent) |
| 2   | Kjemien: grunnstoffer, formler, mol                                   | Siden til en råvare                                |
| 3   | Lese en Segerformel, diagrammet med silisiumdioksid og aluminiumoksid | Oppskriftssiden, Stull-diagrammet                  |
| 4   | Fra oppskrift til Segerformel                                         | Slik beregnes Segerformelen                        |
| 5   | Fra Segerformel til oppskrift                                         | Beregn mot mål                                     |
| 6   | Leirmassen og glasurfeil                                              | Grenser, Sammenlign                                |

### Slik bruker du den

- Hver økt tar omtrent 2 timer. Økt 4 og 5 krever kalkulatorer, og en datamaskin eller telefon med Glazecalc til hvert par.
- De gjennomregnede eksemplene bruker råvarer som selges i Japan, og tallene i Glazecalcs standardbibliotek: 福島長石 (Fukushima-feltspat), kritt{{en: whiting}} (石灰石, kalsiumkarbonat), en kaolin og kvarts (珪石). Bruk analysen fra din egen leverandør der du har en: legg den inn på [siden Råvarer](/material), så endres tallene, men ikke metoden.
- Brenningen er SK 8, nominelt {{2282 °F; 1250 °C}}. Bruk kjeglen klassen din brenner til; [Brenne til SK-kjegler](/guides/firing#sk-cones) forklarer SK-numrene.
- For å skrive ut et arbeidsark eller et flisekart, skriv ut denne siden fra nettleseren. For å lagre oppskrifter, blandinger og notater trenger du en gratis konto.

> [!WARNING]
> Økt 1, 3 og 6 er laboratoriearbeid: veiing av tørre råvarer og brenning. Før noen veier en råvare, les [Vanene som betyr mest](/guides/safe-mixing#habits). Tørt glasurstøv er den største faren.

## Økt 1: Råvarer og trekomponentfliser {#materials}

> [!WARNING]
> Vei tørre råvarer forsiktig, rengjør vått, og bruk åndedrettsvern som sitter tett, så lenge pulverne er tørre. Les først [Den største faren: støv](/guides/safe-mixing#the-main-hazard) og [Åndedrettsvern](/guides/safe-mixing#respirators).

### Mål

- Nevn de tre oppgavene i en glasur: glassdanner{{en: glass former}}, flussmiddel{{en: flux}} og stabilisator{{en: stabilizer}}.
- Sorter 4 vanlige råvarer etter oksidene de tilfører.
- Sett opp en trekomponentblanding, og les flisene som et kart.

### Forberedelser

- En pose hver av 福島長石, kritt, en kaolin og kvarts, eller råvarene klassen din har.
- [Kartet over trekomponentfliser](#tile-maps) nedenfor, utskrevet, og 21 prøvefliser per elev for hver trekant.
- Brente fliser fra en tidligere trekomponentblanding, hvis du har dem, til å sende rundt.

### Gjennomregnet eksempel

Analysen av hver råvare, fra Glazecalcs bibliotek, gir oksidene den etterlater etter brenning. Glødetap{{en: loss on ignition}} (LOI) er det som brenner bort.

Table: Fire råvarer og hva de tilfører (vektprosent, fra biblioteket)
Label: Fire råvarer

| Råvare              | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Oppgaven                                                |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ------------------------------------------------------- |
| 福島長石 (feltspat) | 65,4 | 19,53 | 10,76 | 3,77 |  0,49 |  0,18 | Flussmiddel, med eget aluminiumoksid og silisiumdioksid |
| Kritt (石灰石)      |    – |     – |     – |    – | 56,03 | 43,97 | Flussmiddel (kalsium)                                   |
| EPK Kaolin          | 45,7 |  37,4 |  0,33 | 0,06 |  0,18 |  13,9 | Stabilisator: det viktigste aluminiumoksidet            |
| Kvarts (珪石)       |  100 |     – |     – |    – |     – |     – | Glassdanner                                             |

Feltspat alene smelter ved SK 8 til et tregtflytende glass; kritt alene smelter ikke; kvarts alene smelter ikke. Blandet smelter de langt bedre enn hver for seg. En trekomponentblanding viser hvor: flisekartet nedenfor endrer de tre i trinn på ~20 % (18 av 90), med 10 % kaolin i hver flis.

::shops

### I Glazecalc

1. Åpne hver råvare på [siden Råvarer](/material), eller den offentlige siden, for eksempel [Fukushima Feldspar](/materials/fukushima-feldspar). Noter hvilke oksider den tilfører.
2. Lag tre oppskrifter: 福島長石 90 med kaolin 10, kritt 90 med kaolin 10, og kvarts 90 med kaolin 10. Under [Blandinger](/blends), velg **Trekomponent (3 oppskrifter)** og 6 rader: 21 fliser, det samme som kartet nedenfor.
3. Velg satsen for hver flis, og **Skriv ut** det som skal veies. Etter brenningen lagrer du flisene du liker, som oppskrifter fra tegningen av flisene.

### Arbeidsark

Table: Arbeidsark 1: hva hver råvare tilfører
Label: Arbeidsark 1

| Råvare   | Oksider den tilfører | Glassdanner, flussmiddel eller stabilisator? | Glødetap (%) |
| -------- | -------------------- | -------------------------------------------- | ------------ |
| 福島長石 |                      |                                              |              |
| Kritt    |                      |                                              |              |
| Kaolin   |                      |                                              |              |
| Kvarts   |                      |                                              |              |

### Kontrollspørsmål

- Hvilken råvare tilfører mest av aluminiumoksidet, og hvorfor trenger en glasur det?
- Hvorfor smelter ikke kritthjørnet i trekanten alene?
- Hvor på trekanten smeltet flisene dine best, og hvilket hjørne var det nærmest?

## Økt 2: Kjemien du trenger {#chemistry}

### Mål

- Les en kjemisk formel: SiO₂, CaO, Al₂O₃, CaCO₃.
- Regn ut en molar masse fra atomvekter.
- Gjør om gram til mol, og tilbake.

### Forberedelser

- Et periodesystem til hver elev, og kalkulatorer.
- Atomvektene i tabellen nedenfor (IUPACs standardverdier, slik Glazecalc bruker dem).

### Gjennomregnet eksempel

Table: Atomvekter brukt her (g/mol)
Label: Atomvekter

| Grunnstoff | Symbol | Atomvekt |
| ---------- | ------ | -------: |
| Oksygen    | O      |   15,999 |
| Karbon     | C      |   12,011 |
| Natrium    | Na     |    22,99 |
| Aluminium  | Al     |   26,982 |
| Silisium   | Si     |   28,085 |
| Kalium     | K      |   39,098 |
| Kalsium    | Ca     |   40,078 |

En formel teller atomer. SiO₂ er ett silisium og to oksygen, så ett mol av det veier 28,085 + 2 × 15,999 = 60,083 g. Al₂O₃ er 2 × 26,982 + 3 × 15,999 = 101,961 g. CaO er 56,077 g, og kritt, CaCO₃, er 100,086 g; Glazecalcs bibliotek runder det av til 100,08.

Et **mol** er et antall, som et dusin: like mange molekyler uansett hva de er. Mol er gram ÷ molar masse:

- 25 g kvarts er 25 ÷ 60,083 = 0,416 mol SiO₂.
- 20 g kritt er 20 ÷ 100,08 = 0,200 mol. I ovnen mister det karbondioksidet sitt (CO₂, 44,009 g/mol) og etterlater 0,200 mol CaO, som veier 0,200 × 56,077 = 11,2 g. Det tapet er glødetapet: 43,97 %.

### I Glazecalc

1. Åpne [Whiting](/materials/whiting) og [Silica](/materials/silica): hver side gir formelen og vektene.
2. Kontroller én molar masse for hånd mot siden.

### Arbeidsark

Table: Arbeidsark 2: molar masse og mol
Label: Arbeidsark 2

| Oksid eller råvare | Formel | Molar masse (g/mol) | Gram | Mol |
| ------------------ | ------ | ------------------- | ---- | --- |
| Silisiumdioksid    | SiO₂   |                     | 30   |     |
| Aluminiumoksid     | Al₂O₃  |                     | 10   |     |
| Kalsiumoksid       | CaO    |                     | 5    |     |
| Kritt              | CaCO₃  |                     | 15   |     |

### Kontrollspørsmål

- Hvor mange gram veier ett mol SiO₂, og hvordan regnes det ut?
- Hvorfor etterlater 20 g kritt mindre enn 20 g i den brente glasuren?
- Hvorfor sammenligner vi oksider i mol, ikke i gram?

## Økt 3: Lese en Segerformel {#reading-the-formula}

> [!WARNING]
> Å farge en glasur betyr å veie fargestoffer, og noen av dem krever mer forsiktighet enn grunnråvarene. Les først [Råvarer som krever mest forsiktighet](/guides/safe-mixing#materials).

### Mål

- Les de tre kolonnene i en Segerformel{{en: unity molecular formula}} (ゼーゲル式, Segerformelen): flussmidler, stabilisator, glassdanner.
- Finn en glasur i et diagram med silisiumdioksid og aluminiumoksid, og vit hva diagrammet kan og ikke kan fortelle deg.
- Farg en ferdig glasur i trinn, og noter resultatet.

### Forberedelser

- Segerformelen nedenfor, skrevet stort.
- En ferdig transparent glasur, og et fargestoff som rødt jernoksid (弁柄).

### Gjennomregnet eksempel

Glasuren fra økt 4, 福島長石 45, kritt 20, kaolin 10 og kvarts 25, har denne Segerformelen (Glazecalcs tall, avrundet):

Table: En Segerformel i de tre kolonnene
Label: En Segerformel

| Flussmidler (RO, R₂O) | Stabilisator (R₂O₃) | Glassdanner (RO₂) |
| --------------------- | ------------------- | ----------------- |
| K₂O 0,18              | Al₂O₃ 0,43          | SiO₂ 3,45         |
| Na₂O 0,10             |                     |                   |
| CaO 0,72              |                     |                   |

- Flussmidlene blir til sammen 1: det er regelen for formelen. Hvert av de andre tallene er mol for hvert mol flussmidler.
- Forholdet silisiumdioksid til aluminiumoksid er 3,45 ÷ 0,43, omtrent 8: en typisk blank glasur.
- Kalsium er det meste av flussmiddelet, som i de fleste japanske kalkglasurer (石灰釉).

Et diagram med silisiumdioksid bortover og aluminiumoksid oppover plasserer hver glasur som et punkt. Segers forsøk og Stulls diagram fra 1912 er av denne typen, og et 釉性状図 plasserer klassens egne brente fliser i et slikt diagram. Oppskriftssiden i Glazecalc tegner Stull-diagrammet, og denne glasuren ligger i det blanke området. Stulls områder kommer fra hans egne flussmidler og hans egen brenning: en rettesnor, ikke en forutsigelse. [Flisenettet](#tile-maps) nedenfor lar en klasse tegne sitt eget diagram ved sin egen brenning.

::stull-chart

For å farge en ferdig glasur der du ikke kjenner oppskriften, kan ikke Glazecalc regne ut formelen. Tilsett heller fargestoffet i tillegg til de 100: 100 g av den tørre glasuren med 1, 2 og 3 g jernoksid, én flis av hver, brent i oksidasjon og reduksjon.

### I Glazecalc

1. På [oppskriftssiden](/recipe), skriv inn oppskriften ovenfor og les **Segerformel** og **Stull-diagram**.
2. Endre kvartsen fra 25 til 35, og se punktet flytte seg mot høyre.
3. For en grunnglasur du har oppskriften på, gjør fargestoffet til en tilsetning og bruk en linjeblanding under [Blandinger](/blends) for å trappe det opp.

### Arbeidsark

Table: Arbeidsark 3: et fargestoff i en ferdig glasur
Label: Arbeidsark 3

| Flis | Fargestoff (g per 100 g) | Oksidasjon: hvordan den ser ut | Reduksjon: hvordan den ser ut |
| ---- | ------------------------ | ------------------------------ | ----------------------------- |
| 1    | 0                        |                                |                               |
| 2    | 1                        |                                |                               |
| 3    | 2                        |                                |                               |
| 4    | 3                        |                                |                               |

### Kontrollspørsmål

- Hvilken kolonne i en Segerformel blir til sammen 1?
- Hva er forholdet silisiumdioksid til aluminiumoksid i denne glasuren, og hva tyder det på?
- Hvorfor kan et punkt i det blanke området i diagrammet likevel gi en matt flis i ovnen din?

## Økt 4: Fra oppskrift til Segerformel {#recipe-to-formula}

### Mål

- Regn ut en Segerformel fra en oppskrift for hånd.
- Kontroller den mot Glazecalcs egen utregning.

### Forberedelser

- Arbeidsark 4, de fire analysene fra økt 1, og kalkulatorer.

### Gjennomregnet eksempel

Oppskriften: 福島長石 45, kritt 20, EPK-kaolin 10, kvarts 25. Ta hver mengde som gram. For hver råvare gir gram × oksidets prosent ÷ 100 ÷ den molare massen antall mol. Tabellen viser hovedoksidene; Glazecalc regner også med sporstoffene (jern og titan i kaolinen, magnesium i feltspaten).

Table: Mol av hvert oksid i satsen (100 g)
Label: Mol i satsen

| Råvare   | Gram |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| -------- | ---: | -----: | -----: | -----: | -----: | -----: |
| 福島長石 |   45 | 0,0514 | 0,0274 | 0,0039 | 0,0862 | 0,4898 |
| Kritt    |   20 |      – |      – | 0,1998 |      – |      – |
| Kaolin   |   10 | 0,0004 | 0,0001 | 0,0003 | 0,0367 | 0,0761 |
| Kvarts   |   25 |      – |      – |      – |      – | 0,4161 |
| Totalt   |  100 | 0,0518 | 0,0275 | 0,2041 | 0,1229 | 0,9820 |

Flussmidlene blir til sammen 0,0518 + 0,0275 + 0,2041 + 0,0014 (magnesiumoksid) = 0,2847 mol. Del hver sum på dette:

- K₂O 0,0518 ÷ 0,2847 = 0,18; Na₂O 0,10; CaO 0,72.
- Al₂O₃ 0,1229 ÷ 0,2847 = 0,43.
- SiO₂ 0,9820 ÷ 0,2847 = 3,45.

Det er formelen fra økt 3.

### I Glazecalc

1. Skriv inn oppskriften på [oppskriftssiden](/recipe).
2. Åpne **Slik beregnes Segerformelen**. Den viser disse trinnene med tallene for denne oppskriften: gram, antall mol av hvert oksid i hver råvare, summene og delingen på flussmidlene.
3. Sammenlign hver linje med arbeidsarket ditt. Endre så én mengde, og regn ut bare kolonnen den endrer.

### Arbeidsark

Table: Arbeidsark 4: fra oppskrift til Segerformel
Label: Arbeidsark 4

| Råvare        | Gram | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| ------------- | ---- | --- | ---- | --- | ----- | ---- |
|               |      |     |      |     |       |      |
|               |      |     |      |     |       |      |
|               |      |     |      |     |       |      |
|               |      |     |      |     |       |      |
| Totalt        |      |     |      |     |       |      |
| ÷ flussmidler |      |     |      |     |       |      |

### Kontrollspørsmål

- Hvorfor gir enhver satsstørrelse den samme Segerformelen?
- Hvilke oksider tilfører kaolinen, og hvilket av dem betyr mest her?
- Hvorfor er glødetapet til krittet utelatt fra formelen?

## Økt 5: Fra Segerformel til oppskrift {#formula-to-recipe}

### Mål

- Velg råvarer til en målformel, og regn ut hvor mye av hver.
- Bruk Beregn mot mål, og si hvor nær det kommer.

### Forberedelser

- Målet nedenfor, arbeidsark 5 og kalkulatorer; Glazecalc med en konto.

### Gjennomregnet eksempel

Målet: 0,2 K₂O, 0,1 Na₂O, 0,7 CaO, 0,4 Al₂O₃ og 4,0 SiO₂. Ta råvarene i denne rekkefølgen, hver for det oksidet bare den kan tilføre:

1. **Feltspaten, for kalium og natrium.** Én enhet 福島長石 (536,8 g, vekten som inneholder ett mol flussmidler) tilfører 0,94 mol K₂O og Na₂O. Målet trenger 0,3, så 0,3 ÷ 0,94 = 0,319 enheter: 171,4 g. Den tilfører også 0,015 CaO, 0,328 Al₂O₃ og 1,865 SiO₂.
2. **Kritt, for resten av kalsiumet.** 0,7 − 0,015 = 0,685 mol × 100,08 = 68,6 g.
3. **Kaolin, for resten av aluminiumoksidet.** 0,4 − 0,328 = 0,072 mol. EPK-kaolin inneholder ett mol Al₂O₃ i 272,6 g, så 19,6 g, som også tilfører 0,149 SiO₂.
4. **Kvarts, for resten.** 4,0 − 1,865 − 0,149 = 1,986 mol × 60,083 = 119,3 g.

Satsen er 378,9 g. I prosent: 福島長石 45,2, kritt 18,1, kaolin 5,2, kvarts 31,5. Feltspaten bestemmer forholdet mellom kalium og natrium, så oppskriften gir 0,195 K₂O og 0,104 Na₂O: nær målet, ikke på det.

### I Glazecalc

1. Åpne [Beregn mot mål](/solve), velg **En Segerformel**, og skriv inn målet.
2. Under **Råvarene**, gi den 福島長石, kritt, EPK-kaolin og kvarts, og velg **Beregn**.
3. Den gir 福島長石 44,9, kritt 18,2, kaolin 5,6 og kvarts 31,3, og en tabell over hvor nær hvert oksid kommer. Sammenlign med din egen utregning for hånd: beregningen regner med alle sporstoffer og finner den beste tilpasningen de fire råvarene tillater.
4. **Åpne som ny oppskrift**, og kontroller den på oppskriftssiden.

### Arbeidsark

Table: Arbeidsark 5: fra mål til oppskrift
Label: Arbeidsark 5

| Trinn | Råvare | For hvilket oksid | Mol som trengs | Gram | Tilfører også |
| ----- | ------ | ----------------- | -------------- | ---- | ------------- |
| 1     |        |                   |                |      |               |
| 2     |        |                   |                |      |               |
| 3     |        |                   |                |      |               |
| 4     |        |                   |                |      |               |

### Kontrollspørsmål

- Hvorfor regnes feltspaten ut først?
- Hvorfor kan ikke disse fire råvarene gi nøyaktig 0,2 K₂O og 0,1 Na₂O?
- Hva ville du lagt til råvarene for å få inn magnesiumoksid?

## Økt 6: Leirmassen og glasurfeil {#body-and-defects}

> [!WARNING]
> En brent glasur kan avgi metaller til mat og drikke, og den kan se perfekt ut mens den gjør det. Glasurer med mye barium eller med kobber, og alle glasurer med bly, kan lekke ut metaller. Bare en utlekkingstest i laboratorium av den brente gjenstanden viser hva den avgir; ingen beregning kan det. Les [Matsikkerhet](/guides/glazing-basics#food-safety) og [Råvarer som krever mest forsiktighet](/guides/safe-mixing#materials).

### Mål

- Mål svinn og vannabsorpsjon i en leirmasse{{en: clay body}}.
- Nevn de vanlige glasurfeilene, de vanlige årsakene og et første tiltak.
- Vit hvilke feil som gjør godset utrygt.

### Forberedelser

- Prøvestaver av leirmassen din, merket med 100 mm avstand mens de er våte, brente og ubrente.
- Fliser med feil, hvis du har dem: krakelering, sammenkrymping, nålestikk, renning.

### Gjennomregnet eksempel

- **Svinn**: (merket lengde − brent lengde) ÷ merket lengde × 100. Merker med 100 mm avstand som måler 88 mm etter brenning: 12 % svinn.
- **Vannabsorpsjon**: (vekt etter bløtlegging − tørrvekt) ÷ tørrvekt × 100. En brent stav på 50,0 g som veier 50,6 g etter bløtlegging: 1,2 %.

Table: Feil, årsaker og et første tiltak i Segerformelen
Label: Feil

| Feil           | Vanlig årsak                                 | Et første tiltak å prøve                                  |
| -------------- | -------------------------------------------- | --------------------------------------------------------- |
| Krakelering    | Glasuren krymper mer enn godset              | Mindre K₂O og Na₂O; mer kalsium, magnesiumoksid eller bor |
| Avskalling     | Glasuren krymper langt mindre enn godset     | Mer K₂O og Na₂O                                           |
| Renning        | For lite aluminiumoksid, eller for tykt lag  | Mer aluminiumoksid; et tynnere lag                        |
| Sammenkrymping | Støvete rågods, eller et tykt lag som sprakk | Rengjør rågodset; et tynnere lag                          |
| Nålestikk      | Gassbobler som ikke har glattet seg ut       | Holdetid på toppen av brenningen; et tynnere lag          |

[Glasurtilpasning og glasurfeil](/guides/glazing-basics#fit-and-defects) forklarer hver av dem, med isvannstesten for krakelering. Ikke bruk krakelert gods eller gods med avskalling til mat eller drikke.

::food-limits

### I Glazecalc

1. På [oppskriftssiden](/recipe), les panelet **Grenser** for en av glasurene dine, og den beregnede varmeutvidelsen.
2. Kopier oppskriften, bytt ut noe feltspat med kritt, og sammenlign de to: hvilken vei gikk varmeutvidelsen?

### Arbeidsark

Table: Arbeidsark 6: leirmassen
Label: Arbeidsark 6

| Stav | Merket lengde (mm) | Brent lengde (mm) | Svinn (%) | Tørrvekt (g) | Vekt etter bløtlegging (g) | Absorpsjon (%) |
| ---- | ------------------ | ----------------- | --------- | ------------ | -------------------------- | -------------- |
| 1    | 100                |                   |           |              |                            |                |
| 2    | 100                |                   |           |              |                            |                |

### Kontrollspørsmål

- Hvilken feil kommer av en glasur som krymper mer enn godset, og hva er et første tiltak?
- Hvorfor må gods med avskalling aldri brukes til mat?
- Kan en beregning fortelle deg at en glasur er trygg for mat? Hva kan det?

## Flisekart til utskrift {#tile-maps}

### Trekomponentkart: 42 glasurer

To trekanter med 21 fliser, fra oppsettet i Blandinger med 6 rader: flis 1 øverst (feltspat), nederste rad fra kritt (venstre) til kvarts (høyre). Trekant II er trekant I med 1 g rødt jernoksid i tillegg til hver 100 g, som går mot celadon (青磁) i reduksjon. Brent i oksidasjon og reduksjon blir det 84 fliser. Mengdene er gram per 100 g.

Table: Trekomponentkart: 福島長石, kritt og kvarts, med 10 kaolin i hver flis
Label: Trekomponentkart

| Flis (I) | Flis (II) | 福島長石 | Kritt | Kvarts | Kaolin | I oks | I red | II oks | II red |
| -------- | --------- | -------: | ----: | -----: | -----: | ----- | ----- | ------ | ------ |
| 1        | 22        |       90 |     0 |      0 |     10 |       |       |        |        |
| 2        | 23        |       72 |    18 |      0 |     10 |       |       |        |        |
| 3        | 24        |       72 |     0 |     18 |     10 |       |       |        |        |
| 4        | 25        |       54 |    36 |      0 |     10 |       |       |        |        |
| 5        | 26        |       54 |    18 |     18 |     10 |       |       |        |        |
| 6        | 27        |       54 |     0 |     36 |     10 |       |       |        |        |
| 7        | 28        |       36 |    54 |      0 |     10 |       |       |        |        |
| 8        | 29        |       36 |    36 |     18 |     10 |       |       |        |        |
| 9        | 30        |       36 |    18 |     36 |     10 |       |       |        |        |
| 10       | 31        |       36 |     0 |     54 |     10 |       |       |        |        |
| 11       | 32        |       18 |    72 |      0 |     10 |       |       |        |        |
| 12       | 33        |       18 |    54 |     18 |     10 |       |       |        |        |
| 13       | 34        |       18 |    36 |     36 |     10 |       |       |        |        |
| 14       | 35        |       18 |    18 |     54 |     10 |       |       |        |        |
| 15       | 36        |       18 |     0 |     72 |     10 |       |       |        |        |
| 16       | 37        |        0 |    90 |      0 |     10 |       |       |        |        |
| 17       | 38        |        0 |    72 |     18 |     10 |       |       |        |        |
| 18       | 39        |        0 |    54 |     36 |     10 |       |       |        |        |
| 19       | 40        |        0 |    36 |     54 |     10 |       |       |        |        |
| 20       | 41        |        0 |    18 |     72 |     10 |       |       |        |        |
| 21       | 42        |        0 |     0 |     90 |     10 |       |       |        |        |

### Segernett: 24 glasurer

Alle flisene har de samme flussmidlene, 0,2 KNaO og 0,8 CaO, fra 福島長石 og kritt. Aluminiumoksidet øker nedover i nettet, og silisiumdioksidet øker bortover. Oppskriftene ble regnet ut med metoden fra økt 5; Glazecalcs Segerformel for hver av dem ligger innenfor 0,01 av aluminiumoksidet og 0,06 av silisiumdioksidet. Merk hver flis i et diagram med silisiumdioksid mot aluminiumoksid, og tegn dine egne områder: matt, blank, underbrent, rennende.

Table: Segernett: 0,2 KNaO, 0,8 CaO, vektprosent
Label: Segernett

| Flis | Al₂O₃ | SiO₂ | 福島長石 | Kritt | Kaolin | Kvarts | Oksidasjon | Reduksjon |
| ---- | ----: | ---: | -------: | ----: | -----: | -----: | ---------- | --------- |
| 1    |  0,25 |  2,0 |     46,9 |  32,5 |    3,5 |   17,1 |            |           |
| 2    |  0,25 |  2,5 |     41,8 |  28,9 |    3,1 |   26,2 |            |           |
| 3    |  0,25 |  3,0 |     37,6 |  26,1 |    2,8 |   33,5 |            |           |
| 4    |  0,25 |  3,5 |     34,3 |  23,7 |    2,5 |   39,5 |            |           |
| 5    |  0,25 |  4,0 |     31,4 |  21,7 |    2,3 |   44,5 |            |           |
| 6    |  0,25 |  4,5 |     29,0 |  20,1 |    2,2 |   48,7 |            |           |
| 7    |  0,35 |  2,0 |     44,3 |  30,6 |   13,9 |   11,3 |            |           |
| 8    |  0,35 |  2,5 |     39,6 |  27,4 |   12,4 |   20,5 |            |           |
| 9    |  0,35 |  3,0 |     35,9 |  24,8 |   11,2 |   28,0 |            |           |
| 10   |  0,35 |  3,5 |     32,8 |  22,7 |   10,3 |   34,2 |            |           |
| 11   |  0,35 |  4,0 |     30,2 |  20,9 |    9,5 |   39,5 |            |           |
| 12   |  0,35 |  4,5 |     28,0 |  19,4 |    8,8 |   43,9 |            |           |
| 13   |  0,45 |  2,0 |     41,9 |  29,0 |   23,1 |    6,1 |            |           |
| 14   |  0,45 |  2,5 |     37,7 |  26,1 |   20,8 |   15,4 |            |           |
| 15   |  0,45 |  3,0 |     34,3 |  23,7 |   18,9 |   23,0 |            |           |
| 16   |  0,45 |  3,5 |     31,5 |  21,8 |   17,4 |   29,4 |            |           |
| 17   |  0,45 |  4,0 |     29,1 |  20,1 |   16,0 |   34,8 |            |           |
| 18   |  0,45 |  4,5 |     27,0 |  18,7 |   14,9 |   39,4 |            |           |
| 19   |  0,55 |  2,0 |     39,7 |  27,5 |   31,4 |    1,5 |            |           |
| 20   |  0,55 |  2,5 |     35,9 |  24,9 |   28,4 |   10,8 |            |           |
| 21   |  0,55 |  3,0 |     32,8 |  22,7 |   26,0 |   18,5 |            |           |
| 22   |  0,55 |  3,5 |     30,2 |  20,9 |   23,9 |   25,0 |            |           |
| 23   |  0,55 |  4,0 |     28,0 |  19,4 |   22,1 |   30,5 |            |           |
| 24   |  0,55 |  4,5 |     26,1 |  18,1 |   20,6 |   35,3 |            |           |

Blandinger i Glazecalc lager trekanter og firkanter med 3 til 66 fliser, ikke dette nettet; åpne en hvilken som helst flis som oppskrift på [oppskriftssiden](/recipe) og skriv ut veielisten derfra.

## Kilder {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): de seks øktene.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: datoene og emnene for øktene.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: oppgavene i oppfølgingskurset med 42, 90 og 78 glasurer i oksidasjon og reduksjon.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): senterets eget beregningsprogram.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): Segerformelen i uke 5, 6 og 8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): glasurberegning for skolelærere i Taiwan.
- Glendale Community College, ART 195 course outline: Segerformelen i uke 5 til 7 av 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: analysen av 福島長石 i Glazecalcs bibliotek.
- IUPAC, standardatomvekter, slik kjemien i Glazecalc bruker dem.
