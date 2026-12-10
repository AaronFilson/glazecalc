---
title: Leirmasser, sintring og glasurtilpasning
lead: Hvordan leirsvinn, vannabsorpsjon, kvartssprang og kjemien i mørke leirer avgjør om et krus lekker fukt, et lokk passer, eller en glasur krakelerer eller skaller av.
---

## Hvorfor leire og glasur er ett system {#one-system}

> [!NOTE]
> Test alltid din egen leiresekk, brennkurve og glasursats før du tar bruksgods i bruk. Publiserte tekniske datablader (TDS) fra produsenter er typiske verdier fra prøvekjøringer, og naturlige leirer varierer fra parti til parti.

En ferdig krukke er ikke en glasur som ligger passivt oppå en murstein. Under brenningen løser smeltet glasur opp silisiumdioksid og aluminiumoksid fra leirmassen og danner et **grenseskikt**. Under avkjølingen stivner glasuren og krymper sammen med godset – samtidig som fri krystallinsk kvarts i leiren gjennomgår skarpe volumendringer. Når du bytter leirmasse, endrer du ofte hvordan en glasur tilpasser seg, smelter og farger, selv om glasuroppskriften er helt lik.

## Svinn, tørking og lokkmål {#shrinkage-and-sizing}

Leire krymper to ganger: først når vannet forsvinner mellom partiklene (**tørkesvinn**), og deretter når flussmidler smelter og trekker partiklene sammen i ovnen (**brennsvinn**). **Totalsvinn** er den samlede prosentvise endringen fra vått til brent:

- **Vått mål fra ønsket brent mål:** `wet = fired / (1 - totalShrinkage / 100)`
- **Brent mål fra målt vått mål:** `fired = wet * (1 - totalShrinkage / 100)`

Legg merke til den vanlige fellen: å legge til 12 % på et mål på 10 cm gir 11,2 cm, som etter 12 % svinn brennes til **9,86 cm** – altså for lite. Å dele på `1 - 0,12 = 0,88` gir **11,36 cm**, som brennes til det virkelige målet på **10,00 cm**.

For **krukker med lokk og tekanner** måler du falsens innvendige diameter og legger til en liten brent klaring (vanligvis 2–3 mm) slik at glasuren ikke brenner lokket fast eller får det til å kile seg. Bruk [Kalkulator for leirsvinn og lokkmål](/shrinkage) til å beregne våte dreiemål, eller mål din egen leire med en 100 mm teststav i [Kalkulator for sintring og absorpsjon](/vitrification).

### Måle egen svinnstav (SHAB)

Produsentens totalsvinn forutsetter et bestemt vanninnhold, en bestemt formingsmetode og en bestemt kjegle. Dreiing strekker leirpartiklene langs dreieretningen; ekstrudert eller støpt gods kan krympe ulikt i høyde og bredde. Slik måler du ditt eget verkstedsvinn:

1. Kjevle ut en jevn stav og stemple to skarpe merker nøyaktig **100 mm** fra hverandre mens leiren er plastisk eller lærhard.
2. Mål mellom merkene når staven er knusktørr (`tørkesvinn = (wet - dry) / wet * 100`).
3. Mål på nytt etter brenning (`totalsvinn = (wet - fired) / wet * 100`).

## Sintring, vannabsorpsjon og lekkende krus {#vitrification}

**Sintring** er i hvilken grad glass fyller porene i en leirmasse ved topp varmearbeid. Det enkleste praktiske målet på sintring er **vannabsorpsjon** – den prosentvise vektøkningen når en brent, uglasert leirstav kokes i vann (etter ASTM C373) eller legges i vann etter avkjøling.

Table: Typiske intervaller for vannabsorpsjon etter godstype
Label: Typisk vannabsorpsjon etter godstype

| Godstype       | Typisk vannabsorpsjon | Praktisk betydning for bruksgods                            |
| -------------- | --------------------: | ----------------------------------------------------------- |
| Porselen       |               0–0,5 % | Helt tettbrent, tett, gjennomskinnelig når den er tynn      |
| Steingods      |             0,5–2,5 % | Sintret; under ca. 2 % er standard for krus til daglig bruk |
| Hvitt leirgods |                8–15 % | Porøst; helt avhengig av en intakt glasur uten krakelering  |
| Terrakotta     |                6–15 % | Porøst; blomsterpotter og lavbrent gods                     |

### Fellen med leirer merket kjegle 5–10

Mange kommersielle steingodsleirer markedsføres som **«kjegle 5–10»** eller **«mellomtemperatur til høybrenning»**, men oppgir bare vannabsorpsjon ved kjegle 10 (for eksempel 1,0 % ved kjegle 10). Brent til kjegle 6 kan den samme leirmassen ligge på **4–6 % absorpsjon**. Et krus av en utilstrekkelig sintret leire kan **slippe gjennom fukt** via den uglaserte fotringen, sette flekker i oppvaskmaskinen, få mugg i hårtynne krakeleringer eller sprekke av termisk sjokk i mikrobølgeovnen.

Før du stoler på en leire til bruksgods for mat eller drikke ved din kjegle, gjør du en **2-vekts koketest** på en uglasert brent stav eller ring:

1. Vei den tørre brente prøven (`firedWeight`).
2. Legg den helt under kokende vann i 2 timer (eller kok i 1 time og la den avkjøles i vannet over natten), tørk overflatevann med et fuktig håndkle og vei på nytt (`soakedWeight`).
3. Regn ut `absorpsjon % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

Du kan kjøre både den raske 2-vekts koketesten og full ASTM C373-beregning av tilsynelatende porøsitet og romvekt i [Kalkulator for sintring og absorpsjon](/vitrification), og sammenligne publiserte tall for kommersielle leirmasser i [Katalog over standardleirer](/clays).

## Glasurtilpasning, kvartssprang og varmeutvidelse {#glaze-fit}

**Glasurtilpasning** beskriver de mekaniske spenningene mellom det avkjølte glasurlaget og leirmassen:

- **Krakelering (glasuren står i strekk):** Glasuren krympet _mer_ enn leiren under avkjølingen og trakk seg opp i et nettverk av sprekker. Umiddelbar krakelering oppstår i ovnen; **forsinket krakelering** kan dukke opp uker eller måneder senere – særlig på porøse leirmasser som utvider seg sakte når de tar opp fukt fra luften eller oppvasken.
- **Avskalling (glasuren står i for høyt trykk):** Leiren krympet _mer_ enn glasuren under avkjølingen og presset glasuren til å bule opp og skalle av langs skarpe kanter, hanker og munninger. Avskalling er en alvorlig mattrygghetsrisiko fordi sylskarpe glassflak kan løsne ned i maten.
- **Trykkspenning (sunn tilpasning):** Et svakt trykk på glasuren styrker gjenstanden og motvirker krakelering uten å drive glasuren over i avskalling.

### Hvorfor du ikke bare kan trekke glasur-COE fra leirens WAK

Leiredatablader i Europa og deler av Asia oppgir ofte en **WAK** (varmeutvidelseskoeffisient, typisk `×10⁻⁶ / °C` over 20–400 °C eller 20–500 °C), og glasurkalkulatorer regner ut en additiv glasur-COE ut fra oksidfaktorer. Det er fristende å trekke det ene tallet fra det andre og slå fast at en glasur «passer». **Ikke stol på den subtraksjonen alene.**

- Additive oksidformler for COE (Appen, English & Turner) er tilnærminger kalibrert for enkle klarglasurer, ikke krystallinske matte glasurer, borrike glasurer eller litiumrike glasurer.
- Leirmasser inneholder fri krystallinsk **kvarts**, som gjennomgår et skarpt, reversibelt **alfa-til-beta-kvartssprang** ved 573 °C (1063 °F), pluss kristobalittsprang rundt 220 °C dersom silisiumdioksid omdannes under brenningen. Denne trinnvise trykkspenningen fanges ikke rent opp i en WAK-verdi for 20–400 °C.
- Brennhastighet, glasurtykkelse og oppløsning i grenseskiktet mellom gods og glasur forskyver alle den faktiske spenningstilstanden.

### Pålitelige måter å teste glasurtilpasning på

1. **Kokende vann til isvann (BWIW) – termisk sjokktest:** Legg en glasert prøve i kokende vann i 5–10 minutter og senk den rett ned i isvann. Gjenta i flere sykluser og gni blekk eller sterk te over overflaten for å avsløre hårtynn krakelering.
2. **Isvann til kokende vann (IWCT) / autoklavtest:** Veksle mellom kalde og varme sykluser (eller damptrykk) for å fange opp forsinket krakelering tidligere.
3. **Empirisk sammenligning på din egen leire:** Når du har testet 3–4 glasurer på en bestemt leirmasse ved din kjegle, sammenligner Glazecalc den beregnede utvidelsen til enhver ny glasur med dine egne **godkjente**, **krakelerte** og **avskallede** referanser på den samme leiren – samtidig som matte, borrike og litiumholdige glasurer merkes tydelig der beregnet COE er mindre pålitelig.

## Mørke jern- og manganleirer {#dark-clays}

Mørkebrune, prikkete og svarte leirmasser får fargen sin fra høyere innhold av **jernoksid (Fe₂O₃)**, **kornet ilmenitt** eller **mangandioksid (MnO₂)**. De gir et dramatisk uttrykk, men krever ekstra omtanke ved brenning og glasering:

- **Avgassing og nålestikk:** Karbon, svovel og reduksjon av jern/mangan frigjør gass sent i brenningen. Råbrenn langsomt gjennom 700–950 °C med god ovnsventilasjon (kikkhull åpne eller bunnavtrekk i gang) slik at organisk materiale brennes helt ut før glasering.
- **Blæring og overbrenning:** Jernrike leirer har et smalere sintringsvindu. Å brenne bare en halv kjegle for varmt – eller holde for lenge på topptemperatur – kan stenge gassbobler inne i en myknende leirmasse og gi varige blærer i overflaten (**blæring**).
- **Fargeendring og bobler i glasuren:** Jern og mangan vandrer over grenseskiktet fra godset inn i lyse glasurer, farger klarglasurer varmt ravgule eller brune og kan gjøre hvite tinn- og zirkonglasurer prikkete eller boblete. Test alltid glasurer direkte på den mørke leiren før du fyller en hel ovn.

## Følge leirer i Glazecalc {#tracking-clays}

Du trenger ikke en råvareoppskrift for å bruke leireverktøyene i Glazecalc:

- Bla gjennom publiserte tekniske data i [Katalog over standardleirer](/clays), eller sammenlign rå leiremineraler side om side i [Sammenlign råvarer](/materials/compare).
- Start fra en kommersiell standardleire eller legg til din egen verksted- eller gjenvinningsleire bare med navn, loggfør SHAB-teststaver og koketester, og koble testede glasurer direkte til leirmassen de ble brent på.
- Hvis du blander dine egne leirmasser, støpemasser eller engobemasser fra råvarer, kan du åpne de valgfrie feltene for oppskrift og støpemassevann for å beregne oksidkjemi, balanse mellom plastiske og ikke-plastiske råvarer og mål for egenvekt.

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
