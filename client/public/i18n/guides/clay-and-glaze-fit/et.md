---
title: Savimassid, paakumine ja glasuuri sobivus
lead: Kuidas savi kokkutõmme, veeimavus, kvartsi üleminek ja tumedate savide keemia määravad, kas tass immitseb, kas kaas sobib või kas glasuur juuspraguneb või koorub maha.
---

## Miks savi ja glasuur on üks süsteem {#one-system}

> [!NOTE]
> Katsetage enne toidunõude kasutuselevõttu alati oma savikotti, põletuskõverat ja glasuurisegu. Tootjate avaldatud tehnilised andmelehed (TDS) annavad katsepõletuste tüüpilised väärtused ning looduslikud savid varieeruvad partiist partiisse.

Valmis nõu ei ole glasuur, mis istub passiivselt telliskivi peal. Põletuse ajal lahustab sulanud glasuur savimassist ränidioksiidi ja alumiiniumoksiidi ning moodustab **vahekihi**. Jahtudes glasuur tahkub ja tõmbub koos savimassiga kokku, samal ajal kui savis leiduv vaba kristalne ränidioksiid (kvarts) läbib järsud mahukahanemised. Savimassi vahetades muudate sageli seda, kuidas glasuur sobib, välja sulab ja värvub – isegi kui glasuuriretsept on täpselt sama.

## Kokkutõmme, kuivamine ja kaante mõõdud {#shrinkage-and-sizing}

Savi tõmbub kokku kaks korda: esmalt vee aurustumisel osakeste vahelt (**kuivamiskokkutõmme**) ning uuesti ahjus, kui sulandajad sulavad ja tõmbavad osakesed kokku (**põletuskokkutõmme**). **Kogukokkutõmme** on otsene protsentuaalne muutus märjast olekust põletatud olekuni:

- **Märg mõõt soovitud põletatud mõõdu järgi:** `wet = fired / (1 - totalShrinkage / 100)`
- **Põletatud mõõt mõõdetud märja mõõdu järgi:** `fired = wet * (1 - totalShrinkage / 100)`

Pange tähele levinud lõksu: kui lisate 10 cm sihtmõõdule 12%, saate 11,2 cm, mis pärast 12% kokkutõmmet põleb **9,86 cm** suuruseks – liiga väikeseks. Jagamine arvuga `1 - 0.12 = 0.88` annab **11,36 cm**, mis põleb täpselt **10,00 cm** sihtmõõtu.

**Kaanega purkide ja teekannude** puhul mõõtke randi siseläbimõõt ja lisage väike põletatud lõtk (tavaliselt 2–3 mm), et glasuur ei sulataks kaant kinni ega paneks seda kiiluma. Kasutage märgade treimismõõtude arvutamiseks [Savi kokkutõmbe ja kaante mõõtude kalkulaatorit](/shrinkage) või mõõtke oma savi 100 mm proovipulgaga [Paakumise ja veeimavuse kalkulaatoris](/vitrification).

### Oma kokkutõmbepulga mõõtmine (SHAB)

Tootja kogukokkutõmbe number eeldab kindlat veesisaldust, vormimisviisi ja koonust. Treimine venitab saviosakesi pöörlemissuunas; ekstrudeeritud või valatud esemed võivad kõrguses ja laiuses erinevalt kokku tõmbuda. Oma töökoja tegeliku kokkutõmbe mõõtmiseks:

1. Rullige ühtlane pulk ja vajutage plastilisse või nahkkõvasse savisse kaks selget märgist täpselt **100 mm** kaugusele.
2. Mõõtke märgiste vahekaugus, kui pulk on täiesti kuiv (`drying shrinkage = (wet - dry) / wet * 100`).
3. Mõõtke pärast põletust uuesti (`total shrinkage = (wet - fired) / wet * 100`).

## Paakumine, veeimavus ja immitsevad tassid {#vitrification}

**Paakumine** on määr, millega klaasjas faas täidab savimassi poorid maksimaalse kuumustöö juures. Lihtsaim praktiline paakumise mõõt on **veeimavus** – protsentuaalne massi kasv, kui põletatud glasuurimata savipulka keedetakse vees (ASTM C373 meetodil) või leotatakse pärast jahtumist.

Table: Tüüpilised veeimavusvahemikud massi klassi järgi
Label: Tüüpiline veeimavus saviklassi järgi

| Massi klass           | Tüüpiline veeimavus | Praktiline tähendus tarbekeraamikale                       |
| --------------------- | ------------------: | ---------------------------------------------------------- |
| Portselan             |              0–0,5% | Täielikult paakunud, tihe, õhukesena läbikumav             |
| Kivikeraamika         |            0,5–2,5% | Paakunud; alla ~2% on igapäevaste tasside standard         |
| Valge madalkuumusmass |               8–15% | Poorne; sõltub täielikult tervest juuspragudeta glasuurist |
| Terrakota             |               6–15% | Poorne; lillepotid ja madalkuumusesemed                    |

### „Koonuste 5–10“ savi lõks

Paljusid kaubanduslikke kivikeraamikamasse müüakse tähisega **„koonused 5–10“** või **„kesk- kuni kõrgkuumus“**, kuid veeimavus avaldatakse ainult koonuse 10 juures (näiteks 1,0% koonusel 10). Koonuseni 6 põletatuna võib sama massi veeimavus olla **4–6%**. Alapaakunud savist tass võib glasuurimata põhja kaudu niiskust **immitseda**, jätta nõudepesumasinasse plekke, koguda juuspragudesse hallitust või praguneda mikrolaineahjus termošoki tõttu.

Enne kui usaldate ühtki savi oma koonusel toidu- või jooginõude jaoks, tehke glasuurimata põletatud pulga või rõngaga **2-kaalu keetmiskatse**:

1. Kaaluge kuiv põletatud ese (`firedWeight`).
2. Kastke see 2 tunniks keevasse vette (või keetke 1 tund ja laske üleöö vees jahtuda), tupsutage pinnavesi niiske rätikuga ära ja kaaluge uuesti (`soakedWeight`).
3. Arvutage `absorption % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

Nii kiire 2-kaalu keetmiskatse kui ka täielikud ASTM C373 näiva poorsuse ja mahutiheduse arvutused saate teha [Paakumise ja veeimavuse kalkulaatoris](/vitrification) ning kaubanduslike masside avaldatud andmeid võrrelda [Standardsete savide kataloogis](/clays).

## Glasuuri sobivus, kvartsi üleminek ja soojuspaisumine {#glaze-fit}

**Glasuuri sobivus savimassiga** kirjeldab mehaanilist pinget jahtunud glasuurikihi ja savimassi vahel:

- **Juuspragunemine (glasuur tõmbepinge all):** Glasuur tõmbus jahtudes _rohkem_ kokku kui savi ning rebenes peeneks pragude võrgustikuks. Vahetu juuspragunemine tekib ahjus; **hilinenud juuspragunemine** võib ilmuda nädalaid või kuid hiljem – eriti poorsetel massidel, mis õhust või pesemisest niiskust imades aeglaselt paisuvad.
- **Glasuuri koorumine (glasuur survepinge all):** Savi tõmbus jahtudes _rohkem_ kokku kui glasuur, sundides glasuuri teravatelt servadelt, sangadelt ja äärtest lahti lööma ja maha kooruma. Glasuuri koorumine on tõsine toiduohutuse risk, sest toidu sisse võivad sattuda žiletiteravad klaasikillud.
- **Kerge survepinge (terve sobivus):** Õrn survepinge glasuuris tugevdab nõud ja hoiab ära juuspragunemise, minemata üle koorumiseks.

### Miks ei saa glasuuri soojuspaisumistegurit lihtsalt savi WAK-ist lahutada

Euroopa ja osa Aasia savi andmelehed avaldavad sageli **WAK**-i (soojuspaisumistegur, tavaliselt `×10⁻⁶ / °C` vahemikus 20–400 °C või 20–500 °C) ning glasuurikalkulaatorid arvutavad oksiiditeguritest aditiivse glasuuri soojuspaisumisteguri (COE). Tekib kiusatus need kaks arvu lahutada ja kuulutada glasuur „sobivaks“. **Ärge lootke üksnes sellele lahutamisele.**

- Aditiivsed oksiidide COE-valemid (Appen, English & Turner) on lähendused, mis on kalibreeritud lihtsatele läbipaistvatele klaasidele, mitte kristallilistele mattidele, suure boorisisaldusega ega suure liitiumisisaldusega glasuuridele.
- Savimassid sisaldavad vaba kristalset **kvartsi**, mis läbib 573 °C (1063 °F) juures järsu pöörduva **alfa-beeta kvartsi ülemineku**, millele lisandub kristobaliidi üleminek umbes 220 °C juures, kui ränidioksiid põletamisel muundub. See astmeline surveimpulss ei kajastu selgelt 20–400 °C WAK-arvus.
- Tegelikku pingeseisundit nihutavad ka põletuskiirus, glasuurikihi paksus ja lahustumine savimassi ja glasuuri vahekihis.

### Usaldusväärsed viisid glasuuri sobivuse katsetamiseks

1. **Termošokikatse keevast veest jääkülma vette (BWIW):** Kastke glasuuritud proovitükk 5–10 minutiks keevasse vette ning seejärel kohe jääkülma vette. Korrake mitut tsüklit ja hõõruge pinda tindi või kange teega, et juuspraod nähtavale tuua.
2. **Jääkülma ja keeva vee katse (IWCT) / autoklaavikatse:** Vaheldage külmi ja kuumi tsükleid (või aururõhku), et avastada hilinenud juuspragunemine varem.
3. **Empiiriline võrdlus oma savil:** Kui olete konkreetsel savimassil oma koonusel katsetanud 3–4 glasuuri, võrdleb Glazecalc iga uue glasuuri arvutatud paisumist teie enda **sobinud**, **juuspragunenud** ja **maha koorunud** proovidega samal savil – märkides samal ajal selgelt ära matid, suure boorisisaldusega ja liitiumglasuurid, kus arvutatud COE ennustab vähem.

## Tumedad raua- ja mangaanisavid {#dark-clays}

Tumepruunid, täpilised ja mustad savimassid saavad värvuse suuremast **raudoksiidi (Fe₂O₃)**, **teralise ilmeniidi** või **mangaandioksiidi (MnO₂)** sisaldusest. Need näevad mõjusad välja, kuid nõuavad põletamisel ja glasuurimisel lisatähelepanu:

- **Gaaside eraldumine ja nõelaaugud:** Süsinik, väävel ning raua ja mangaani redutseerumine vabastavad gaase põletuse hilises faasis. Eelpõletage aeglaselt läbi vahemiku 700–950 °C hea ahju ventilatsiooniga (vaateavad lahti või põhja kaudu imev väljatõmbeseade töös), et orgaanika enne glasuurimist täielikult välja põleks.
- **Pundumine ja ülepõletus:** Suure rauasisaldusega savidel on kitsam paakumisvahemik. Vaid poole koonuse võrra kuumem põletus – või liiga pikk hoid lõpptemperatuuril – võib püüda gaasimullid pehmenevasse massi ja tekitada püsivaid pinnaville (**pundumine**).
- **Glasuuri värvimuutus ja mullid:** Raud ja mangaan liiguvad läbi vahekihi heledatesse glasuuridesse, toonides läbipaistvad glasuurid soojalt merevaigukollaseks või pruuniks ning muutes valged tina- või tsirkoonglasuurid vahel täpiliseks või mulliliseks. Katsetage glasuure alati otse tumedal savil, enne kui täidate kogu ahju.

## Savide jälgimine Glazecalcis {#tracking-clays}

Glazecalci savitööriistade kasutamiseks ei ole vaja tooraineretsepti:

- Sirvige avaldatud tehnilisi andmeid [Standardsete savide kataloogis](/clays) või võrrelge toorsavimineraale kõrvuti lehel [Võrdle tooraineid](/materials/compare).
- Alustage standardsest kaubanduslikust massist või lisage oma töökoja-/taaskasutussavi pelgalt nime järgi, logige SHAB-proovipulki ja keetmiskatseid ning siduge katsetatud glasuurid otse savimassiga, millel need põletati.
- Kui koostate ise savimasse, valumasse või angoobe toorainetest, avage valikulised retsepti ning vee ja lobri seaded, et arvutada oksiidikeemia, plastiliste ja mitteplastiliste toorainete tasakaal ning suhtelise tiheduse sihtväärtused.

## Allikad {#sources}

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
