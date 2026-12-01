---
title: Podučavanje proračuna glazura
lead: 6 časova za nastavu ili studijsku grupu, od materijala i triaksijalnih pločica do Segerove jedinične formule preračunate u oba smera i grešaka glazure, svaki sa razrađenim primerom, koracima u aplikaciji Glazecalc, radnim listom za štampu i pitanjima za proveru.
---

## O ovom paketu {#about}

Ovaj paket namenjen je svima koji podučavaju proračun glazura: školi, radionici u ateljeu, studijskoj grupi aktivnih keramičara ili keramičaru koji uči samostalno. Sadrži šest časova, i svaki ima svoje ciljeve, šta treba pripremiti, razrađeni primer sa stvarnim materijalima, kako se to radi u aplikaciji Glazecalc, radni list i pitanja za proveru.

Redosled časova prati objavljenu studijsku grupu: 陶磁器釉薬技術研究会 (studijsku grupu za tehnologiju keramičkih glazura) pri Industrijsko-tehnološkom centru prefekture Ibaraki u Japanu, koja je 2015. godine održala šest časova za 12 mladih keramičara i objavila ih u svom istraživačkom izveštaju. Njen naredni kurs na koledžu keramičke umetnosti Kasama zadao je tri zadatka sa pločicama od 42, 90 i 78 glazura, svaku pečenu u oksidaciji i u redukciji. **Glazecalc nije povezan sa tim centrom niti sa koledžom.** Pratimo redosled njihovog objavljenog programa i navodimo ga dole; tekst, primeri i radni listovi ovde su naši. Kursevi u drugim zemljama predaju iste korake gotovo istim redosledom: kurs SCT305 Univerziteta Bilecik Şeyh Edebali u Turskoj, ART 195 na Glendale Community College u SAD, nastavni plan pokrajine Rajna-Palatinat za keramičke škole u Nemačkoj i rad autorke 李堅萍 iz 2006. za nastavnike na Tajvanu.

Table: Šest časova
Label: Šest časova

| Čas | Tema                                                     | U aplikaciji Glazecalc              |
| --- | -------------------------------------------------------- | ----------------------------------- |
| 1   | Materijali, njihova uloga, triaksijalne pločice          | Materijali, Mešavine (triaksijalna) |
| 2   | Hemija: elementi, formule, molovi                        | Stranica materijala                 |
| 3   | Čitanje jedinične formule, dijagram silicijum–aluminijum | Stranica recepta, Stullov dijagram  |
| 4   | Od recepta do jedinične formule                          | Kako se računa jedinična formula    |
| 5   | Od jedinične formule do recepta                          | Reši za ciljnu formulu              |
| 6   | Glina (masa) i greške glazure                            | Granice, Uporedi                    |

### Kako koristiti ovaj paket

- Svaki čas traje oko 2 sata. Za 4. i 5. čas potrebni su kalkulatori, kao i računar ili telefon sa aplikacijom Glazecalc za svaki par polaznika.
- Razrađeni primeri koriste materijale koji se prodaju u Japanu i podatke iz standardne biblioteke aplikacije Glazecalc: 福島長石 (feldspat Fukušima), kredu (石灰石, kalcijum-karbonat), kaolin i kvarc/silicijum-dioksid (珪石). Upotrebite analizu sopstvenog dobavljača gde je imate: dodajte je na stranici [Materijali](/material), pa će se brojevi promeniti, ali ne i metoda.
- Pečenje je SK 8, {{2282 °F; 1250 °C}} nominalno. Koristite kupu na koju vaša grupa peče; [Pečenje prema SK kupama](/guides/firing#sk-cones) objašnjava SK brojeve.
- Da biste odštampali radni list ili mapu pločica, odštampajte ovu stranicu iz pregledača. Čuvanje recepata, mešavina i beležaka zahteva besplatan nalog.

> [!WARNING]
> Časovi 1, 3 i 6 obuhvataju laboratorijski rad: merenje suvih materijala i pečenje. Pre nego što bilo ko izmeri materijal, pročitajte [Navike koje su najvažnije](/guides/safe-mixing#habits). Suva prašina glazure je glavna opasnost.

## Čas 1: Materijali i triaksijalne pločice {#materials}

> [!WARNING]
> Merite suve materijale pažljivo, čistite mokrim putem i nosite dobro prianjajuću zaštitnu masku dok su prahovi suvi. Najpre pročitajte [Glavna opasnost: prašina](/guides/safe-mixing#the-main-hazard) i [Zaštitne maske](/guides/safe-mixing#respirators).

### Ciljevi

- Imenovati tri uloge u glazuri: graditelj stakla, topitelj i stabilizator.
- Razvrstati 4 uobičajena materijala prema oksidima koje donose.
- Postaviti triaksijalnu probu i čitati njene pločice kao mapu.

### Priprema

- Po kesu 福島長石, krede, kaolina i kvarca (silicijum-dioksida), ili materijala koje vaša grupa ima.
- [Triaksijalnu mapu pločica](#tile-maps) u nastavku, odštampanu, i 21 probnu pločicu po polazniku za svaki trougao.
- Pečene pločice iz ranijeg triaksijalnog ogleda, ako ih imate, da kruže po grupi.

### Razrađeni primer

Analiza svakog materijala, iz biblioteke aplikacije Glazecalc, daje okside koji ostaju posle pečenja. Gubitak žarenjem (LOI) jeste ono što sagori i ispari.

Table: Četiri materijala i ono što donose (maseni procenat, iz biblioteke)
Label: Četiri materijala

| Materijal           | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Njegova uloga                                      |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | -------------------------------------------------- |
| 福島長石 (feldspat) | 65,4 | 19,53 | 10,76 | 3,77 |  0,49 |  0,18 | Topitelj, sa sopstvenim aluminijumom i silicijumom |
| Kreda (石灰石)      |    – |     – |     – |    – | 56,03 | 43,97 | Topitelj (kalcijum)                                |
| EPK kaolin          | 45,7 |  37,4 |  0,33 | 0,06 |  0,18 |  13,9 | Stabilizator: glavni izvor aluminijuma             |
| Kvarc (珪石)        |  100 |     – |     – |    – |     – |     – | Graditelj stakla                                   |

Sam feldspat topi se na SK 8 u gusto staklo; sama kreda se ne topi; sam kvarc se ne topi. Pomešani, tope se daleko bolje nego bilo koji od njih pojedinačno. Triaksijalna proba pokazuje gde: mapa pločica u nastavku menja ova tri sastojka u koracima od ~20% (18 od 90), uz 10% kaolina u svakoj pločici.

::shops

### U aplikaciji Glazecalc

1. Otvorite svaki materijal na stranici [Materijali](/material), ili na njegovoj javnoj stranici, kao što je [Fukushima Feldspar](/materials/fukushima-feldspar). Zabeležite koje okside donosi.
2. Napravite tri recepta: 福島長石 90 sa kaolinom 10, kreda 90 sa kaolinom 10, i kvarc 90 sa kaolinom 10. Na stranici [Mešavine](/blends) izaberite **Triaksijalna (3 recepta)** i 6 redova: 21 pločica, isto kao na mapi ispod.
3. Izaberite veličinu šarže za svaku pločicu i kliknite **Štampaj** da biste dobili spisak za merenje. Posle pečenja sačuvajte pločice koje vam se dopadaju kao recepte iz prikaza pločica.

### Radni list

Table: Radni list 1: šta svaki materijal donosi
Label: Radni list 1

| Materijal | Oksidi koje donosi | Graditelj stakla, topitelj ili stabilizator? | LOI (%) |
| --------- | ------------------ | -------------------------------------------- | ------- |
| 福島長石  |                    |                                              |         |
| Kreda     |                    |                                              |         |
| Kaolin    |                    |                                              |         |
| Kvarc     |                    |                                              |         |

### Provera

- Koji materijal donosi najviše aluminijuma (Al₂O₃), i zašto je on potreban glazuri?
- Zašto se ugao trougla sa kredom ne topi sam od sebe?
- Gde na trouglu su se vaše pločice najbolje istopile, i kom uglu je to bilo najbliže?

## Čas 2: Hemija koja vam je potrebna {#chemistry}

### Ciljevi

- Čitati hemijsku formulu: SiO₂, CaO, Al₂O₃, CaCO₃.
- Izračunati molarnu masu iz atomskih masa.
- Pretvarati grame u molove i obrnuto.

### Priprema

- Periodni sistem elemenata za svakog polaznika i kalkulatori.
- Atomske mase iz tabele u nastavku (standardne vrednosti IUPAC-a, kako ih koristi Glazecalc).

### Razrađeni primer

Table: Atomske mase koje se ovde koriste (g/mol)
Label: Atomske mase

| Element    | Simbol | Atomska masa |
| ---------- | ------ | -----------: |
| Kiseonik   | O      |       15,999 |
| Ugljenik   | C      |       12,011 |
| Natrijum   | Na     |        22,99 |
| Aluminijum | Al     |       26,982 |
| Silicijum  | Si     |       28,085 |
| Kalijum    | K      |       39,098 |
| Kalcijum   | Ca     |       40,078 |

Formula broji atome. SiO₂ čini jedan atom silicijuma i dva atoma kiseonika, pa jedan mol teži 28,085 + 2 × 15,999 = 60,083 g. Al₂O₃ iznosi 2 × 26,982 + 3 × 15,999 = 101,961 g. CaO iznosi 56,077 g, a kreda, CaCO₃, 100,086 g; biblioteka aplikacije Glazecalc zaokružuje to na 100,08.

**Mol** je brojnost, poput tuceta: isti broj molekula bez obzira na to o kojoj je supstanci reč. Molovi su grami ÷ molarna masa:

- 25 g kvarca (silicijum-dioksida) iznosi 25 ÷ 60,083 = 0,416 mol SiO₂.
- 20 g krede iznosi 20 ÷ 100,08 = 0,200 mol. U peći gubi ugljen-dioksid (CO₂, 44,009 g/mol) i ostavlja 0,200 mol CaO, što teži 0,200 × 56,077 = 11,2 g. Taj gubitak je njen LOI: 43,97%.

### U aplikaciji Glazecalc

1. Otvorite [Kredu](/materials/whiting) i [Kvarc](/materials/silica): svaka stranica navodi formulu i njene mase.
2. Proverite jednu molarnu masu ručno u odnosu na stranicu.

### Radni list

Table: Radni list 2: molarna masa i molovi
Label: Radni list 2

| Oksid ili materijal | Formula | Molarna masa (g/mol) | Grami | Molovi |
| ------------------- | ------- | -------------------- | ----- | ------ |
| Silicijum-dioksid   | SiO₂    |                      | 30    |        |
| Aluminijum-oksid    | Al₂O₃   |                      | 10    |        |
| Kalcijum-oksid      | CaO     |                      | 5     |        |
| Kreda               | CaCO₃   |                      | 15    |        |

### Provera

- Koliko grama teži jedan mol SiO₂, i kako se to računa?
- Zašto 20 g krede ostavlja manje od 20 g u pečenoj glazuri?
- Zašto poredimo okside po molovima, a ne po gramima?

## Čas 3: Čitanje jedinične formule {#reading-the-formula}

> [!WARNING]
> Bojenje glazure znači merenje boja (pigmenata i oksida), od kojih neki zahtevaju više opreza nego osnovni materijali. Najpre pročitajte [Materijali koji zahtevaju najviše opreza](/guides/safe-mixing#materials).

### Ciljevi

- Čitati tri kolone jedinične formule (ゼーゲル式, Segerove formule): topitelji, stabilizator, graditelj stakla.
- Pronaći glazuru na dijagramu silicijum–aluminijum i znati šta taj dijagram može, a šta ne može da vam kaže.
- Obojiti gotovu glazuru u koracima i zabeležiti rezultat.

### Priprema

- Jedinična formula u nastavku, napisana krupno.
- Gotova providna glazura i boja kao što je crveni oksid gvožđa (弁柄).

### Razrađeni primer

Glazura sa 4. časa, 福島長石 45, kreda 20, kaolin 10 i kvarc 25, ima ovu jediničnu formulu (vrednosti aplikacije Glazecalc, zaokružene):

Table: Jedinična formula u svoje tri kolone
Label: Jedinična formula

| Topitelji (RO, R₂O) | Stabilizator (R₂O₃) | Graditelj stakla (RO₂) |
| ------------------- | ------------------- | ---------------------- |
| K₂O 0,18            | Al₂O₃ 0,43          | SiO₂ 3,45              |
| Na₂O 0,10           |                     |                        |
| CaO 0,72            |                     |                        |

- Topitelji se sabiraju do 1: to je pravilo formule. Svaki drugi broj predstavlja molove na svaki mol topitelja.
- Odnos silicijuma i aluminijuma jeste 3,45 ÷ 0,43, oko 8: tipična sjajna glazura.
- Kalcijum čini većinu topitelja, kao u većini japanskih krečnih glazura (石灰釉).

Dijagram sa silicijumom po horizontali i aluminijumom po vertikali postavlja svaku glazuru kao tačku. Segerovi ogledi i Stullov dijagram iz 1912. ovakve su vrste, a 釉性状図 na isti način ucrtava sopstvene pečene pločice grupe. Stranica recepta u aplikaciji Glazecalc crta Stullov dijagram, i ova glazura leži u njegovom sjajnom području. Stullova područja potiču od njegovih sopstvenih topitelja i pečenja: to je smernica, ne predviđanje. [Mreža pločica](#tile-maps) u nastavku omogućava grupi da nacrta sopstveni dijagram na sopstvenom pečenju.

::stull-chart

Da biste obojili gotovu glazuru čiji recept ne znate, Glazecalc ne može izračunati njenu formulu. Dodajte boju preko 100 umesto toga: 100 g suve glazure sa 1, 2 i 3 g oksida gvožđa, po jedna pločica za svaku, pečene u oksidaciji i redukciji.

### U aplikaciji Glazecalc

1. Na [stranici recepta](/recipe) unesite gornji recept i pročitajte njegovu **Jediničnu formulu** i **Stullov dijagram**.
2. Promenite kvarc sa 25 na 35 i posmatrajte kako se tačka pomera udesno.
3. Za osnovu čiji recept imate, dodajte boju kao dodatak i upotrebite linijsku probu na stranici [Mešavine](/blends) za postepeno variranje.

### Radni list

Table: Radni list 3: boja u gotovoj glazuri
Label: Radni list 3

| Pločica | Boja (g na 100 g) | Oksidacija: kako izgleda | Redukcija: kako izgleda |
| ------- | ----------------- | ------------------------ | ----------------------- |
| 1       | 0                 |                          |                         |
| 2       | 1                 |                          |                         |
| 3       | 2                 |                          |                         |
| 4       | 3                 |                          |                         |

### Provera

- U jediničnoj formuli, koja kolona se sabira do 1?
- Koliki je odnos silicijuma i aluminijuma kod ove glazure, i šta on nagoveštava?
- Zašto tačka u sjajnom području dijagrama ipak može dati mat pločicu u vašoj peći?

## Čas 4: Od recepta do jedinične formule {#recipe-to-formula}

### Ciljevi

- Izračunati jediničnu formulu iz recepta ručno.
- Proveriti je u odnosu na račun same aplikacije Glazecalc.

### Priprema

- Radni list 4, četiri analize sa 1. časa i kalkulatori.

### Razrađeni primer

Recept: 福島長石 45, kreda 20, EPK kaolin 10, kvarc 25. Svaku količinu uzmite kao grame. Za svaki materijal, grami × procenat oksida ÷ 100 ÷ njegova molarna masa daje njegove molove. Tabela prikazuje glavne okside; Glazecalc računa i tragove (gvožđe i titan iz kaolina, magnezijum iz feldspata).

Table: Molovi svakog oksida u šarži (100 g)
Label: Molovi u šarži

| Materijal | Grami |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| --------- | ----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石  |    45 | 0,0514 | 0,0274 | 0,0039 | 0,0862 | 0,4898 |
| Kreda     |    20 |      – |      – | 0,1998 |      – |      – |
| Kaolin    |    10 | 0,0004 | 0,0001 | 0,0003 | 0,0367 | 0,0761 |
| Kvarc     |    25 |      – |      – |      – |      – | 0,4161 |
| Ukupno    |   100 | 0,0518 | 0,0275 | 0,2041 | 0,1229 | 0,9820 |

Topitelji se sabiraju do 0,0518 + 0,0275 + 0,2041 + 0,0014 (magnezijum-oksid) = 0,2847 mol. Podelite svaki zbir tim brojem:

- K₂O 0,0518 ÷ 0,2847 = 0,18; Na₂O 0,10; CaO 0,72.
- Al₂O₃ 0,1229 ÷ 0,2847 = 0,43.
- SiO₂ 0,9820 ÷ 0,2847 = 3,45.

To je formula sa 3. časa.

### U aplikaciji Glazecalc

1. Unesite recept na [stranici recepta](/recipe).
2. Otvorite **Kako se računa jedinična formula**. Prikazuje ove korake sa brojevima ovog recepta: grame, molove svakog oksida u svakom materijalu, zbirove i deljenje topiteljima.
3. Uporedite svaki red sa svojim radnim listom. Zatim promenite jednu količinu i ručno izračunajte samo kolonu koju ona menja.

### Radni list

Table: Radni list 4: recept u jediničnu formulu
Label: Radni list 4

| Materijal   | Grami | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| ----------- | ----- | --- | ---- | --- | ----- | ---- |
|             |       |     |      |     |       |      |
|             |       |     |      |     |       |      |
|             |       |     |      |     |       |      |
|             |       |     |      |     |       |      |
| Ukupno      |       |     |      |     |       |      |
| ÷ topitelji |       |     |      |     |       |      |

### Provera

- Zašto bilo koja veličina šarže daje istu jediničnu formulu?
- Koje okside donosi kaolin, i koji od njih je ovde najvažniji?
- Zašto je LOI krede izostavljen iz formule?

## Čas 5: Od jedinične formule do recepta {#formula-to-recipe}

### Ciljevi

- Izabrati materijale za ciljnu formulu i izračunati koliko svakog treba.
- Koristiti Reši za ciljnu formulu i oceniti koliko joj se približava.

### Priprema

- Ciljna formula u nastavku, radni list 5 i kalkulatori; Glazecalc sa nalogom.

### Razrađeni primer

Cilj: 0,2 K₂O, 0,1 Na₂O, 0,7 CaO, 0,4 Al₂O₃ i 4,0 SiO₂. Uzmite materijale ovim redom, svaki za oksid koji samo on može da donese:

1. **Feldspat, za kalijum i natrijum.** Jedna jedinica 福島長石 (536,8 g, masa koja nosi jedan mol topitelja) donosi 0,94 mol K₂O i Na₂O. Cilju treba 0,3, pa je 0,3 ÷ 0,94 = 0,319 jedinica: 171,4 g. Takođe donosi 0,015 CaO, 0,328 Al₂O₃ i 1,865 SiO₂.
2. **Kreda, za ostatak kalcijuma.** 0,7 − 0,015 = 0,685 mol × 100,08 = 68,6 g.
3. **Kaolin, za ostatak aluminijuma.** 0,4 − 0,328 = 0,072 mol. EPK kaolin nosi jedan mol Al₂O₃ u 272,6 g, dakle 19,6 g, što takođe donosi 0,149 SiO₂.
4. **Kvarc, za ostatak silicijuma.** 4,0 − 1,865 − 0,149 = 1,986 mol × 60,083 = 119,3 g.

Šarža iznosi 378,9 g. U procentima: 福島長石 45,2, kreda 18,1, kaolin 5,2, kvarc 31,5. Feldspat određuje odnos kalijuma i natrijuma, pa recept daje 0,195 K₂O i 0,104 Na₂O: blizu cilja, ne tačno na njemu.

### U aplikaciji Glazecalc

1. Otvorite [Reši za ciljnu formulu](/solve), izaberite **Jedinična formula** i upišite cilj.
2. Pod **Materijali**, zadajte mu 福島長石, kredu, EPK kaolin i kvarc, pa izaberite **Reši**.
3. Daje 福島長石 44,9, kredu 18,2, kaolin 5,6 i kvarc 31,3, kao i tabelu koliko se svaki oksid približio cilju. Uporedite to sa svojim ručnim računom: računar uzima u obzir svaki trag i pronalazi najbolje poklapanje koje ova četiri materijala dozvoljavaju.
4. **Otvori kao novi recept** i proverite ga na stranici recepta.

### Radni list

Table: Radni list 5: cilj u recept
Label: Radni list 5

| Korak | Materijal | Za koji oksid | Potrebno molova | Grami | Takođe donosi |
| ----- | --------- | ------------- | --------------- | ----- | ------------- |
| 1     |           |               |                 |       |               |
| 2     |           |               |                 |       |               |
| 3     |           |               |                 |       |               |
| 4     |           |               |                 |       |               |

### Provera

- Zašto se feldspat računa prvi?
- Zašto ova četiri materijala ne mogu dati tačno 0,2 K₂O i 0,1 Na₂O?
- Šta biste dodali materijalima da biste uneli magnezijum-oksid?

## Čas 6: Glina i greške glazure {#body-and-defects}

> [!WARNING]
> Pečena glazura može otpuštati metale u hranu i piće, a da pritom izgleda savršeno. Glazure bogate barijumom ili sa bakrom, kao i svaka glazura sa olovom, mogu se lužiti. Samo laboratorijski test luženja na pečenoj posudi pokazuje šta se otpušta; nijedan proračun to ne može. Pročitajte [Bezbednost za hranu](/guides/glazing-basics#food-safety) i [Materijali koji zahtevaju najviše opreza](/guides/safe-mixing#materials).

### Ciljevi

- Izmeriti skupljanje i upijanje vode gline.
- Imenovati uobičajene greške, njihove uobičajene uzroke i prvu popravku.
- Znati koje greške čine posuđe nebezbednim.

### Priprema

- Probne šipke od vaše gline, obeležene na rastojanju od 100 mm dok su vlažne, pečene i nepečene.
- Pločice sa greškama, ako ih imate: krakeliranje (_crazing_), povlačenje (_crawling_), rupičavost (_pinholes_), slivanje (_running_).

### Razrađeni primer

- **Skupljanje**: (obeležena dužina − pečena dužina) ÷ obeležena dužina × 100. Oznake na 100 mm koje posle pečenja mere 88 mm: 12% skupljanja.
- **Upijanje vode**: (masa posle natapanja − suva masa) ÷ suva masa × 100. Pečena šipka od 50,0 g koja posle natapanja teži 50,6 g: 1,2%.

Table: Greške, uzroci i prva popravka u jediničnoj formuli
Label: Greške

| Greška       | Uobičajeni uzrok                                 | Prva popravka koju treba probati                       |
| ------------ | ------------------------------------------------ | ------------------------------------------------------ |
| Krakeliranje | Glazura se skuplja više od gline                 | Manje K₂O i Na₂O; više kalcijuma, magnezijuma ili bora |
| Ljuštenje    | Glazura se skuplja znatno manje od gline         | Više K₂O i Na₂O                                        |
| Slivanje     | Premalo aluminijuma ili predebeo sloj            | Više aluminijuma; tanji sloj                           |
| Povlačenje   | Prašnjav biskvit ili predebeo sloj koji je pukao | Očistiti biskvit; tanji sloj                           |
| Rupičavost   | Mehurić gasa koji se nije zatvorio               | Zadržavanje na vrhu pečenja; tanji sloj                |

[Uklapanje i greške glazure](/guides/glazing-basics#fit-and-defects) objašnjava svaku od njih, zajedno sa testom ledenom vodom za krakeliranje. Ne koristite posude sa krakeliranjem ili ljuštenjem za hranu ili piće.

::food-limits

### U aplikaciji Glazecalc

1. Na [stranici recepta](/recipe) pročitajte panel **Granice** za jednu od vaših glazura i njeno izračunato širenje.
2. Kopirajte recept, zamenite deo feldspata kredom i uporedite ta dva: u kom smeru se pomerilo širenje?

### Radni list

Table: Radni list 6: glina
Label: Radni list 6

| Šipka | Obeležena dužina (mm) | Pečena dužina (mm) | Skupljanje (%) | Suva masa (g) | Masa posle natapanja (g) | Upijanje (%) |
| ----- | --------------------- | ------------------ | -------------- | ------------- | ------------------------ | ------------ |
| 1     | 100                   |                    |                |               |                          |              |
| 2     | 100                   |                    |                |               |                          |              |

### Provera

- Koja greška nastaje od glazure koja se skuplja više od svoje gline, i šta je prva popravka?
- Zašto se posude koje se ljušte (_shivered_) nikada ne smeju koristiti za hranu?
- Može li vam proračun reći da je glazura bezbedna za hranu? Šta može?

## Mape pločica za štampu {#tile-maps}

### Triaksijalna mapa: 42 glazure

Dva trougla od po 21 pločice, iz rasporeda Mešavina sa 6 redova: pločica 1 na vrhu (feldspat), donji red od krede (levo) do kvarca (desno). Trougao II jeste trougao I sa 1 g crvenog oksida gvožđa povrh svakih 100 g, što u redukciji prelazi ka seladonu (青磁). Pečeno u oksidaciji i redukciji, to su 84 pločice. Količine su u gramima na 100 g.

Table: Triaksijalna mapa: 福島長石, kreda i kvarc, sa 10 kaolina u svakoj pločici
Label: Triaksijalna mapa

| Pločica (I) | Pločica (II) | 福島長石 | Kreda | Kvarc | Kaolin | I oks | I red | II oks | II red |
| ----------- | ------------ | -------: | ----: | ----: | -----: | ----- | ----- | ------ | ------ |
| 1           | 22           |       90 |     0 |     0 |     10 |       |       |        |        |
| 2           | 23           |       72 |    18 |     0 |     10 |       |       |        |        |
| 3           | 24           |       72 |     0 |    18 |     10 |       |       |        |        |
| 4           | 25           |       54 |    36 |     0 |     10 |       |       |        |        |
| 5           | 26           |       54 |    18 |    18 |     10 |       |       |        |        |
| 6           | 27           |       54 |     0 |    36 |     10 |       |       |        |        |
| 7           | 28           |       36 |    54 |     0 |     10 |       |       |        |        |
| 8           | 29           |       36 |    36 |    18 |     10 |       |       |        |        |
| 9           | 30           |       36 |    18 |    36 |     10 |       |       |        |        |
| 10          | 31           |       36 |     0 |    54 |     10 |       |       |        |        |
| 11          | 32           |       18 |    72 |     0 |     10 |       |       |        |        |
| 12          | 33           |       18 |    54 |    18 |     10 |       |       |        |        |
| 13          | 34           |       18 |    36 |    36 |     10 |       |       |        |        |
| 14          | 35           |       18 |    18 |    54 |     10 |       |       |        |        |
| 15          | 36           |       18 |     0 |    72 |     10 |       |       |        |        |
| 16          | 37           |        0 |    90 |     0 |     10 |       |       |        |        |
| 17          | 38           |        0 |    72 |    18 |     10 |       |       |        |        |
| 18          | 39           |        0 |    54 |    36 |     10 |       |       |        |        |
| 19          | 40           |        0 |    36 |    54 |     10 |       |       |        |        |
| 20          | 41           |        0 |    18 |    72 |     10 |       |       |        |        |
| 21          | 42           |        0 |     0 |    90 |     10 |       |       |        |        |

### Segerova mreža: 24 glazure

Svaka pločica ima iste topitelje, 0,2 KNaO i 0,8 CaO, od 福島長石 i krede. Aluminijum raste naniže niz mrežu, a silicijum raste popreko. Recepti su izračunati metodom sa 5. časa; jedinična formula svakog u aplikaciji Glazecalc dolazi unutar 0,01 od svog aluminijuma i 0,06 od svog silicijuma. Označite svaku pločicu na dijagramu silicijuma naspram aluminijuma i nacrtajte sopstvena područja: mat, sjajno, nedopečeno, slivajuće.

Table: Segerova mreža: 0,2 KNaO, 0,8 CaO, maseni procenat
Label: Segerova mreža

| Pločica | Al₂O₃ | SiO₂ | 福島長石 | Kreda | Kaolin | Kvarc | Oksidacija | Redukcija |
| ------- | ----: | ---: | -------: | ----: | -----: | ----: | ---------- | --------- |
| 1       |  0,25 |  2,0 |     46,9 |  32,5 |    3,5 |  17,1 |            |           |
| 2       |  0,25 |  2,5 |     41,8 |  28,9 |    3,1 |  26,2 |            |           |
| 3       |  0,25 |  3,0 |     37,6 |  26,1 |    2,8 |  33,5 |            |           |
| 4       |  0,25 |  3,5 |     34,3 |  23,7 |    2,5 |  39,5 |            |           |
| 5       |  0,25 |  4,0 |     31,4 |  21,7 |    2,3 |  44,5 |            |           |
| 6       |  0,25 |  4,5 |     29,0 |  20,1 |    2,2 |  48,7 |            |           |
| 7       |  0,35 |  2,0 |     44,3 |  30,6 |   13,9 |  11,3 |            |           |
| 8       |  0,35 |  2,5 |     39,6 |  27,4 |   12,4 |  20,5 |            |           |
| 9       |  0,35 |  3,0 |     35,9 |  24,8 |   11,2 |  28,0 |            |           |
| 10      |  0,35 |  3,5 |     32,8 |  22,7 |   10,3 |  34,2 |            |           |
| 11      |  0,35 |  4,0 |     30,2 |  20,9 |    9,5 |  39,5 |            |           |
| 12      |  0,35 |  4,5 |     28,0 |  19,4 |    8,8 |  43,9 |            |           |
| 13      |  0,45 |  2,0 |     41,9 |  29,0 |   23,1 |   6,1 |            |           |
| 14      |  0,45 |  2,5 |     37,7 |  26,1 |   20,8 |  15,4 |            |           |
| 15      |  0,45 |  3,0 |     34,3 |  23,7 |   18,9 |  23,0 |            |           |
| 16      |  0,45 |  3,5 |     31,5 |  21,8 |   17,4 |  29,4 |            |           |
| 17      |  0,45 |  4,0 |     29,1 |  20,1 |   16,0 |  34,8 |            |           |
| 18      |  0,45 |  4,5 |     27,0 |  18,7 |   14,9 |  39,4 |            |           |
| 19      |  0,55 |  2,0 |     39,7 |  27,5 |   31,4 |   1,5 |            |           |
| 20      |  0,55 |  2,5 |     35,9 |  24,9 |   28,4 |  10,8 |            |           |
| 21      |  0,55 |  3,0 |     32,8 |  22,7 |   26,0 |  18,5 |            |           |
| 22      |  0,55 |  3,5 |     30,2 |  20,9 |   23,9 |  25,0 |            |           |
| 23      |  0,55 |  4,0 |     28,0 |  19,4 |   22,1 |  30,5 |            |           |
| 24      |  0,55 |  4,5 |     26,1 |  18,1 |   20,6 |  35,3 |            |           |

Alat Mešavine u aplikaciji Glazecalc pravi trouglove i kvadrate od 3 do 66 pločica, ne ovu mrežu; otvorite bilo koju pločicu kao recept na [stranici recepta](/recipe) i odatle odštampajte njen spisak za šaržu.

## Izvori {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): the six sessions.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: the sessions' dates and subjects.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: the follow-on course's assignments of 42, 90 and 78 glazes in oxidation and reduction.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): the centre's own calculation program.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): the Seger formula in weeks 5, 6 and 8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): glaze calculation for school teachers in Taiwan.
- Glendale Community College, ART 195 course outline: the unity formula in weeks 5 to 7 of 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: the analysis of 福島長石 in Glazecalc's library.
- IUPAC, standard atomic weights, as Glazecalc's chemistry uses them.
