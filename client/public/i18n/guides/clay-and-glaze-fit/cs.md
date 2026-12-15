---
title: Keramické hmoty, slinování a sladění glazury se střepem
lead: Jak smrštění hlíny, nasákavost, modifikační přeměna křemene a chemie tmavých hlín určují, zda bude hrnek prosakovat, zda víčko sedne a zda glazura nebude trhlinkovat nebo odprýskávat.
---

## Proč jsou hlína a glazura jeden systém {#one-system}

> [!NOTE]
> Než dáte užitkové nádobí do provozu, vždy otestujte vlastní pytel hlíny, svou vypalovací křivku a dávku glazury. Publikované technické listy výrobců (TDS) uvádějí typické hodnoty ze zkušebních výpalů a přírodní hlíny se od šarže k šarži liší.

Hotový kus není glazura pasivně ležící na cihle. Během výpalu roztavená glazura rozpouští oxid křemičitý a oxid hlinitý ze střepu a vytváří **mezivrstvu**. Při chlazení glazura tuhne a smršťuje se společně se střepem – zatímco volný krystalický oxid křemičitý (křemen) v hlíně prochází prudkými objemovými smrštěními. Když změníte keramickou hmotu, často změníte i to, jak glazura sedí, taví se a barví, i když je recept glazury úplně stejný.

## Smrštění, sušení a velikost víček {#shrinkage-and-sizing}

Hlína se smršťuje dvakrát: nejprve při odcházení vody mezi částicemi (**smrštění sušením**) a podruhé při tavení taviv, která přitahují částice k sobě v peci (**smrštění výpalem**). **Celkové smrštění** je přímá procentní změna od syrového stavu po výpal:

- **Rozměr za syrova z požadovaného rozměru po výpalu:** `wet = fired / (1 - totalShrinkage / 100)`
- **Rozměr po výpalu z naměřeného rozměru za syrova:** `fired = wet * (1 - totalShrinkage / 100)`

Všimněte si časté pasti: přičtení 12 % k cílovým 10 cm dá 11,2 cm, což se po 12 % smrštění vypálí na **9,86 cm** – tedy příliš málo. Dělení `1 - 0.12 = 0.88` dá **11,36 cm**, které se vypálí přesně na cílových **10,00 cm**.

U **dózy s víčkem a konvic** změřte vnitřní průměr osazení a přičtěte malou vůli po výpalu (obvykle 2–3 mm), aby glazura víčko nepřipekla nebo nezadrhávalo. Pomocí [Kalkulačky smrštění hlíny a velikosti víček](/shrinkage) spočítejte rozměry pro točení za syrova, nebo si změřte vlastní hlínu zkušební tyčinkou 100 mm v [Kalkulačce slinování a nasákavosti](/vitrification).

### Měření vlastní smršťovací tyčinky (SHAB)

Hodnota celkového smrštění od výrobce předpokládá určitý obsah vody, způsob tvarování a žároměrku. Točení na kruhu vyrovnává částice hlíny podél směru tahu; protlačované nebo lité výrobky se mohou smršťovat různě na výšku a na šířku. Chcete-li změřit skutečné dílenské smrštění:

1. Vyválejte rovnoměrnou tyčinku a v plastickém nebo kožovitě tvrdém stavu vyražte dvě ostré značky přesně **100 mm** od sebe.
2. Po úplném vyschnutí změřte vzdálenost mezi značkami (`drying shrinkage = (wet - dry) / wet * 100`).
3. Po výpalu změřte vzdálenost znovu (`total shrinkage = (wet - fired) / wet * 100`).

## Slinování, nasákavost a prosakující hrnky {#vitrification}

**Slinování** je míra, do jaké sklovina zaplní póry keramické hmoty při maximální tepelné expozici. Nejjednodušším praktickým měřítkem slinování je **nasákavost** – procentní přírůstek hmotnosti, když se vypálená neglazovaná zkušební tyčinka povaří ve vodě (podle metody ASTM C373) nebo nechá nasáknout po vychladnutí.

Table: Obvyklá rozmezí nasákavosti podle třídy hmoty
Label: Obvyklá nasákavost podle třídy hlíny

| Třída hmoty             | Obvyklá nasákavost | Praktický význam pro užitkové nádobí                          |
| ----------------------- | -----------------: | ------------------------------------------------------------- |
| Porcelán                |            0–0,5 % | Plně slinutý, hutný, při tenké stěně průsvitný                |
| Kamenina                |          0,5–2,5 % | Slinutá; pod ~2 % je standard pro každodenní hrnky            |
| Pórovina (bílá hrnčina) |             8–15 % | Pórovitá; zcela závisí na neporušené glazuře bez trhlinkování |
| Terakota                |             6–15 % | Pórovitá; květináče a nízkoteplotní výrobky                   |

### Past hlín na „žároměrku 5–10“

Mnoho komerčních kameninových hmot se prodává jako **„žároměrka 5–10“** nebo **„středně až vysokoteplotní“**, přesto uvádějí nasákavost pouze na žároměrce 10 (například 1,0 % na žároměrce 10). Při výpalu na žároměrku 6 může mít táž hmota **4–6 % nasákavost**. Hrnek z málo slinuté hlíny může **prosakovat** vlhkostí přes neglazované dno, zanechávat skvrny v myčce, pěstovat plíseň ve vlasových trhlinkách nebo prasknout tepelným šokem v mikrovlnné troubě.

Než jakékoli hlíně svěříte užitkové nádobí na potraviny nebo nápoje na své žároměrce, proveďte **2-hmotnostní zkoušku varem** na neglazované vypálené tyčince nebo kroužku:

1. Zvažte suchý vypálený kus (`firedWeight`).
2. Ponořte ho na 2 hodiny do vroucí vody (nebo vařte 1 hodinu a nechte přes noc vychladnout ve vodě), osušte povrchovou vodu vlhkou utěrkou a znovu zvažte (`soakedWeight`).
3. Spočítejte `absorption % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

Rychlou 2-hmotnostní zkoušku varem i úplné výpočty zdánlivé pórovitosti a objemové hmotnosti podle ASTM C373 můžete provést v [Kalkulačce slinování a nasákavosti](/vitrification) a porovnat publikované údaje komerčních hmot v [Katalogu standardních hlín](/clays).

## Sladění glazury, modifikační přeměna křemene a teplotní roztažnost {#glaze-fit}

**Sladění glazury se střepem** popisuje mechanické napětí mezi vychladlou vrstvou glazury a střepem:

- **Trhlinkování (glazura v tahu):** Glazura se při chlazení smrštila _více_ než hlína a roztrhala se do sítě vlasových trhlinek. Okamžité trhlinkování vzniká už v peci; **opožděné trhlinkování** se může objevit týdny či měsíce později – zejména na pórovitých hmotách, které se pomalu rozpínají pohlcováním vlhkosti ze vzduchu nebo při mytí.
- **Odprýskávání (glazura v tlaku):** Hlína se při chlazení smrštila _více_ než glazura, čímž glazuru donutí vzbouchnout a odprýsknout z ostrých hran, uch a okrajů. Odprýskávání je vážné riziko pro bezpečnost potravin, protože se do jídla mohou uvolnit ostré skleněné úlomky.
- **Mírné tlakové napětí (zdravé sladění):** Slabé tlakové sevření glazury nádobu zpevňuje a brání trhlinkování, aniž by sklouzlo k odprýskávání.

### Proč nestačí jen odečíst KTR glazury od WAK hlíny

Technické listy hlín v Evropě a části Asie často uvádějí **WAK** (koeficient teplotní roztažnosti, obvykle `×10⁻⁶ / °C` v rozsahu 20–400 °C nebo 20–500 °C) a kalkulačky glazur počítají aditivní KTR glazury z oxidových faktorů. Svádí to obě čísla odečíst a prohlásit, že glazura „sedí“. **Nespoléhejte se pouze na toto odečtení.**

- Aditivní vzorce oxidového KTR (Appen, English & Turner) jsou přiblížení kalibrovaná pro jednoduchá čirá skla, nikoli pro krystalické matné glazury, glazury s vysokým obsahem boru nebo lithia.
- Keramické hmoty obsahují volný krystalický **křemen**, který prochází prudkou vratnou **alfa-beta modifikační přeměnou křemene** při 573 °C (1063 °F), a také přeměnou cristobalitu kolem 220 °C, pokud se oxid křemičitý při výpalu přemění. Toto skokové tlakové sevření se v hodnotě WAK pro 20–400 °C čistě neprojeví.
- Skutečný stav napětí posouvá také rychlost výpalu, tloušťka vrstvy glazury a rozpouštění na rozhraní střepu a glazury.

### Spolehlivé způsoby zkoušení sladění glazury

1. **Zkouška teplotním šokem vroucí–ledová voda (BWIW):** Ponořte glazovaný vzorek na 5–10 minut do vroucí vody a pak ho ihned vložte do ledové vody. Několik cyklů opakujte a potřete povrch tuší nebo silným čajem, aby se zvýraznily vlasové trhlinky.
2. **Zkouška ledová–vroucí voda (IWCT) / autokláv:** Střídejte studené a horké cykly (nebo tlak páry) pro včasnější odhalení opožděného trhlinkování.
3. **Empirické porovnání na vlastní hlíně:** Jakmile na konkrétní keramické hmotě a své žároměrce otestujete 3–4 glazury, Glazecalc porovná vypočtenou roztažnost každé nové glazury s vašimi **vyhovujícími**, **trhlinkujícími** a **odprýskávajícími** vzorky na téže hlíně – a zároveň výslovně upozorní na matné, vysoce borité a lithiové glazury, u nichž je vypočtený KTR méně spolehlivý.

## Tmavé železité a manganové hlíny {#dark-clays}

Tmavě hnědé, tečkované a černé keramické hmoty vděčí za svou barvu vyššímu obsahu **oxidu železitého (Fe₂O₃)**, **zrnitého ilmenitu** nebo **oxidu manganičitého (MnO₂)**. Působí výrazně, ale při výpalu a glazování vyžadují zvýšenou opatrnost:

- **Uvolňování plynů a vpichy:** Uhlík, síra a redukce železa či manganu uvolňují plyny pozdě v průběhu výpalu. Přežahujte pomalu přes 700–950 °C s dobrým větráním pece (otevřené průzory nebo zapnutý spodní odtah), aby organické látky před glazováním dokonale vyhořely.
- **Nadouvání a přepálení:** Železité hlíny mají užší interval slinování. Výpal o pouhou půlžároměrku výš – nebo příliš dlouhá výdrž na konečné teplotě – může uzavřít bubliny plynu v měknoucím střepu a způsobit trvalé puchýře na povrchu (**nadouvání**).
- **Barevný posun glazury a bubliny:** Železo a mangan pronikají přes mezivrstvu do světlých glazur, zbarvují transparentní glazury do teplé jantarové nebo hnědé a někdy způsobují tečkování nebo bublinkování bílých cínových či zirkonových glazur. Glazury vždy otestujte přímo na tmavé hlíně, než naložíte plnou pec.

## Sledování hlín v Glazecalc {#tracking-clays}

K používání nástrojů pro hlíny v Glazecalc nepotřebujete surovinovou recepturu:

- Procházejte publikované technické údaje v [Katalogu standardních hlín](/clays) nebo porovnávejte surové jílové minerály vedle sebe v [Porovnání surovin](/materials/compare).
- Začněte ze standardní komerční hmoty nebo přidejte vlastní dílenskou/recyklovanou hlínu jen podle názvu, zapisujte zkušební tyčinky SHAB a zkoušky varem a připojujte vyzkoušené glazury přímo ke keramické hmotě, na níž byly vypáleny.
- Pokud si sami sestavujete keramické hmoty, licí hmoty nebo engoby ze surovin, rozbalte volitelné ovládací prvky pro recepturu a vodu pro šlikr a spočítejte si oxidovou chemii, poměr plastických a neplastických složek i cílovou měrnou hmotnost.

## Zdroje {#sources}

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
