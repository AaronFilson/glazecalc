---
title: Savimassat, sintraantuminen sekä lasitteen ja massan yhteensopivuus
lead: Miten saven kutistuma, vedenimukyky, kvartsin muutos ja tummien savien kemia ratkaisevat, vuotaako muki, istuuko kansi tai säröileekö vai hilseileekö lasite.
---

## Miksi savi ja lasite ovat yksi järjestelmä {#one-system}

> [!NOTE]
> Testaa aina oma savipussi, polttokäyrä ja lasite-erä ennen käyttöastioiden käyttöönottoa. Valmistajien julkaisemat tekniset tiedotteet (TDS) ovat koe-erien tyypillisiä arvoja, ja luonnonsavet vaihtelevat erästä toiseen.

Valmis keramiikkaesine ei ole tiilen päällä passiivisesti makaava lasitekerros. Poltossa sula lasite liuottaa savimassasta piidioksidia ja alumiinioksidia ja muodostaa **rajakerroksen**. Jäähtyessä lasite jähmettyy ja kutistuu massan mukana – samalla kun savessa oleva vapaa kiteinen piidioksidi (kvartsi) kutistuu jyrkästi tilavuudeltaan. Savimassan vaihtaminen muuttaa usein lasitteen yhteensopivuutta, sulamista ja väriä, vaikka lasiteresepti olisi täsmälleen sama.

## Kutistuma, kuivuminen ja kansien mitoitus {#shrinkage-and-sizing}

Savi kutistuu kahdesti: ensin veden poistuessa hiukkasten välistä (**kuivumiskutistuma**) ja uudelleen sulattajien sulaessa ja vetäessä hiukkasia tiiviimmäksi uunissa (**polttokutistuma**). **Kokonaiskutistuma** on suora prosentuaalinen muutos märästä poltettuun:

- **Märkämitta tavoitteena olevasta polttomitasta:** `märkä = poltettu / (1 - kokonaiskutistuma / 100)`
- **Polttomitta mitatusta märkämitasta:** `poltettu = märkä * (1 - kokonaiskutistuma / 100)`

Tavallinen sudenkuoppa on lisätä 12 % suoraan 10 cm:n tavoitteeseen: tulos on 11,2 cm, joka 12 %:n kutistuman jälkeen polttuu vain **9,86 cm**:n mittaan – siis liian pieneksi. Jakaminen luvulla `1 - 0,12 = 0,88` antaa mitan **11,36 cm**, joka polttuu tasan **10,00 cm**:n tavoitteeseen.

**Kannellisia purkkeja ja teekannuja** tehtäessä mitataan olakkeen sisähalkaisija ja lisätään pieni poltettu välys (yleensä 2–3 mm), jotta lasite ei liimaa kantta kiinni eikä kansi kiilaudu. Laske märät dreijausmitat [saven kutistuma- ja kannen mitoituslaskimella](/shrinkage) tai mittaa oma savi 100 mm:n koetangolla [sintraantumis- ja vedenimukykylaskimessa](/vitrification).

### Oman kutistumatangon mittaaminen (SHAB)

Valmistajan kokonaiskutistumaluku olettaa tietyn vesipitoisuuden, muotoilutavan ja keilan. Dreijaus venyttää savihiukkasia pyörimissuuntaan; pursotetut tai valetut esineet voivat kutistua eri tavoin korkeus- ja leveyssuunnassa. Oman pajakutistuman mittaaminen:

1. Kauli tasapaksu tanko ja leimaa siihen kaksi terävää merkkiä tasan **100 mm**:n päähän toisistaan saven ollessa nahkakuivaa tai plastista.
2. Mittaa merkkien väli, kun tanko on täysin kuiva (`kuivumiskutistuma = (märkä - kuiva) / märkä * 100`).
3. Mittaa uudelleen polton jälkeen (`kokonaiskutistuma = (märkä - poltettu) / märkä * 100`).

## Sintraantuminen, vedenimukyky ja vuotavat mukit {#vitrification}

**Sintraantuminen** kuvaa sitä, missä määrin lasifaasi täyttää savimassan huokoset huippulämpötyössä. Yksinkertaisin käytännön mittari sintraantumiselle on **vedenimukyky** – prosentuaalinen painonnousu, kun poltettu, lasittamaton savitanko keitetään vedessä (ASTM C373 -tyyliin) tai kyllästetään jäähdyttämällä vedessä.

Table: Tyypilliset vedenimukykyalueet massaluokittain
Label: Tyypillinen vedenimukyky massaluokittain

| Massaluokka          | Tyypillinen vedenimukyky | Käytännön merkitys käyttöesineille                               |
| -------------------- | -----------------------: | ---------------------------------------------------------------- |
| Posliini             |                  0–0,5 % | Täysin sintraantunut, tiivis, ohuena läpikuultava                |
| Kivitavara           |                0,5–2,5 % | Sintraantunut; alle ~2 % on tavallinen arkikäytön mukeille       |
| Valkoinen savitavara |                   8–15 % | Huokoinen; riippuu täysin ehjästä, säröilemättömästä lasitteesta |
| Terrakotta           |                   6–15 % | Huokoinen; kukkaruukut ja matalapolttoiset esineet               |

### Keilojen 5–10 savien ansa

Monia kaupallisia kivitavaramassoja markkinoidaan merkinnällä **”keilat 5–10”** tai **”keski- ja korkeapoltto”**, mutta niiden vedenimukyky julkaistaan vain keilassa 10 (esimerkiksi 1,0 % keilassa 10). Keilassa 6 poltettuna saman massan vedenimukyky voi olla **4–6 %**. Alisintraantuneesta savesta tehty muki voi **tihkua** kosteutta lasittamattoman pohjansa läpi, tahrata astianpesukoneen, kasvattaa hometta hiushalkeamissa tai haljeta lämpöshokista mikroaaltouunissa.

Ennen kuin luottaa mihinkään saveen elintarvike- tai juoma-astioissa omassa keilassa, kannattaa tehdä **2-painon keittokoe** lasittamattomalle poltetulle tangolle tai renkaalle:

1. Punnitse kuiva poltettu kappale (`poltettuPaino`).
2. Upota kappale kiehuvaan veteen 2 tunniksi (tai keitä 1 tunti ja anna jäähtyä vedessä yön yli), taputtele pintavesi kostealla pyyhkeellä ja punnitse uudelleen (`kyllästettyPaino`).
3. Laske `vedenimukyky % = ((kyllästettyPaino - poltettuPaino) / poltettuPaino) * 100`.

Sekä nopea 2-painon keittokoe että täysi ASTM C373 -laskenta näennäiselle huokoisuudelle ja tilavuuspainolle löytyvät [sintraantumis- ja vedenimukykylaskimesta](/vitrification), ja kaupallisten massojen julkaistuja arvoja voi verrata [vakiosavien hakemistossa](/clays).

## Lasitteen yhteensopivuus, kvartsin muutos ja lämpölaajeneminen {#glaze-fit}

**Lasitteen ja massan yhteensopivuus** kuvaa jäähtyneen lasitekerroksen ja savimassan välistä mekaanista jännitystä:

- **Säröily (lasite vetojännityksessä):** Lasite kutistui jäähtyessään _enemmän_ kuin savi ja repesi halkeamaverkoksi. Välitön säröily syntyy jo uunissa; **viivästynyt säröily** voi ilmestyä viikkojen tai kuukausien päästä – erityisesti huokoisilla massoilla, jotka laajenevat hitaasti imiessään kosteutta ilmasta tai astianpesusta.
- **Hilseily (lasite puristusjännityksessä):** Savi kutistui jäähtyessään _enemmän_ kuin lasite, jolloin lasite pullistuu ja lohkeilee irti teräviltä reunoilta, kahvoista ja kulmista. Hilseily on vakava elintarviketurvallisuusriski, koska veitsenteräviä lasisiruja voi irrota ruokaan.
- **Lievä puristusjännitys (terve yhteensopivuus):** Kevyt puristus vahvistaa esinettä ja ehkäisee säröilyä ajamatta lasitetta hilseilyyn.

### Miksi lasitteen lämpölaajenemiskerrointa ei voi vain vähentää saven WAK-arvosta

Eurooppalaisissa ja osassa aasialaisista savien teknisistä tiedotteista ilmoitetaan usein **WAK** (lämpölaajenemiskerroin, yleensä `×10⁻⁶ / °C` välillä 20–400 °C tai 20–500 °C), ja lasitelaskimet laskevat lasitteelle oksidikertoimiin perustuvan lämpölaajenemiskertoimen (COE). On houkuttelevaa vähentää luvut toisistaan ja julistaa lasite yhteensopivaksi. **Älä luota pelkkään vähennyslaskuun.**

- Additiiviset oksidien lämpölaajenemiskaavat (Appen, English & Turner) ovat yksinkertaisille kirkkaille laseille kalibroituja likiarvoja, eivät kidematoille, runsasboorisille lasitteille tai runsaslitiumisille lasitteille.
- Savimassat sisältävät vapaata kiteistä **kvartsia**, jossa tapahtuu jyrkkä, palautuva **alfa–beeta-kvartsin muutos** lämpötilassa 573 °C (1063 °F) sekä kristobaliitin muutos noin 220 °C:ssa, jos piidioksidia muuntuu polton aikana. Tämä portaittainen puristusjännitys ei näy puhtaasti 20–400 °C:n WAK-luvussa.
- Polttonopeus, lasitekerroksen paksuus ja massan ja lasitteen rajakerroksen liukeneminen muuttavat kaikki todellista jännitystilaa.

### Luotettavat tavat testata lasitteen yhteensopivuutta

1. **Lämpöshokkikoe kiehuvasta vedestä jääveteen (BWIW):** Upota lasitettu koepala kiehuvaan veteen 5–10 minuutiksi ja pudota se suoraan jääveteen. Toista useita kertoja ja hiero pintaan mustetta tai vahvaa teetä hiushalkeamien paljastamiseksi.
2. **Jäävesi – kiehuva vesi (IWCT) / autoklaavikoe:** Vuorottele kylmää ja kuumaa (tai käytä höyrypainetta), jotta viivästynyt säröily saadaan esiin nopeammin.
3. **Kokeellinen vertailu omalla savella:** Kun tietylle savimassalle omassa keilassa on testattu 3–4 lasitetta, Glazecalc vertaa jokaisen uuden lasitteen laskettua lämpölaajenemista omiin **hyväksyttyihin**, **säröilleisiin** ja **hilseilleisiin** vertailulasitteisiin samalla savella – ja varoittaa samalla erikseen matta-, runsasboori- ja litiumlasitteista, joilla laskettu kerroin ennustaa heikommin.

## Tummat rauta- ja mangaanisavet {#dark-clays}

Tummanruskeat, pilkulliset ja mustat savimassat saavat värinsä tavallista suuremmista **rautaoksidi- (Fe₂O₃)**, **raeilmeniitti-** tai **mangaanidioksidipitoisuuksista (MnO₂)**. Ne näyttävät vaikuttavilta, mutta vaativat erityistä huolellisuutta poltossa ja lasituksessa:

- **Kaasuuntuminen ja neulanreiät:** Hiili, rikki sekä raudan ja mangaanin pelkistyminen vapauttavat kaasua vielä myöhään poltossa. Tee raakapoltto hitaasti alueella 700–950 °C hyvällä uunin tuuletuksella (tirkistysaukot auki tai pohjaimuri käynnissä), jotta orgaaniset aineet palavat kokonaan pois ennen lasitusta.
- **Kupliminen ja ylipoltto:** Runsasrautaisilla savilla on kapeampi sintraantumisikkuna. Jo puolen keilan ylipoltto – tai liian pitkä haudutus huipussa – voi sulkea kaasukuplia pehmenevän massan sisään ja synnyttää pysyviä pintarakkuloita (**kupliminen**).
- **Lasitteen värimuutos ja kuplat:** Rauta ja mangaani kulkeutuvat massan ja lasitteen rajakerroksen läpi vaaleisiin lasitteisiin sävyttäen läpinäkyvät lasitteet lämpimän meripihkaisiksi tai ruskeiksi ja tehden valkoisista tina- tai sirkoonilasitteista joskus pilkullisia tai kuplivia. Testaa lasitteet aina suoraan tummalla savella ennen täyden uunillisen lasittamista.

## Savien seuranta Glazecalcissa {#tracking-clays}

Glazecalcin savityökalujen käyttöön ei tarvita raaka-ainereseptiä:

- Selaa julkaistuja teknisiä tietoja [vakiosavien hakemistossa](/clays) tai vertaa raakasavimineraaleja rinnakkain sivulla [Vertaa raaka-aineita](/materials/compare).
- Aloita kaupallisesta vakiosavesta tai lisää oma paja- tai kierrätyssavi pelkällä nimellä, kirjaa SHAB-koetangot ja keittokokeet ja linkitä testatut lasitteet suoraan siihen savimassaan, jolla ne poltettiin.
- Jos laadit omia savimassoja, valusavia tai engobeja raaka-aineista, avaa valinnaiset resepti- ja savilietteen vesiasetukset oksidikemian, plastisten ja ei-plastisten aineiden suhteen sekä ominaispainotavoitteiden laskemiseksi.

## Lähteet {#sources}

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
