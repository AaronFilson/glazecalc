---
title: Podučavanje proračuna glazura
lead: 6 časova za razred ili studijsku grupu, od sirovina i trouglastih nizova proba do Segerove formule (UMF) izračunate u oba smjera i grešaka u glazuri, svaki s riješenim primjerom, koracima u aplikaciji Glazecalc, radnim listom za štampanje i pitanjima za provjeru.
---

## O ovom paketu {#about}

Ovaj paket je za svakoga ko podučava proračun glazura: školu, kurs u radionici, studijsku grupu grnčara koji se time bave ili grnčara koji uči sam. Ima šest časova, a svaki ima svoje ciljeve, šta pripremiti, riješen primjer sa stvarnim sirovinama, kako to uraditi u aplikaciji Glazecalc, radni list i pitanja za provjeru.

Redoslijed časova prati jednu objavljenu studijsku grupu: 陶磁器釉薬技術研究会 (studijska grupa za keramičke glazure) Industrijskog tehnološkog centra prefekture Ibaraki u Japanu, koja je 2015. godine održala šest časova za 12 mladih grnčara i opisala ih u svom istraživačkom izvještaju. Njen nastavni kurs na koledžu keramičke umjetnosti u Kasami zadao je tri zadatka s probnim pločicama od 42, 90 i 78 glazura, a svaka je pečena i u oksidaciji i u redukciji. **Glazecalc nije povezan ni s tim centrom ni s tim koledžom.** Pratimo redoslijed njihovog objavljenog plana i navodimo ga ispod; tekst, primjeri i radni listovi ovdje su naši. Kursevi u drugim zemljama podučavaju iste korake gotovo istim redoslijedom: predmet SCT305 na Univerzitetu Bilecik Şeyh Edebali u Turskoj, ART 195 na koledžu Glendale Community College u SAD-u, nastavni plan za škole keramike pokrajine Rajna-Palatinat u Njemačkoj i rad autora 李堅萍 iz 2006. godine za nastavnike na Tajvanu.

Table: Šest časova
Label: Šest časova

| Čas | Tema                                                          | U aplikaciji Glazecalc              |
| --- | ------------------------------------------------------------- | ----------------------------------- |
| 1   | Sirovine, šta rade, trouglasti nizovi proba                   | Sirovine, Mješavine (trouglasta)    |
| 2   | Hemija: elementi, formule, molovi                             | Stranica sirovine                   |
| 3   | Čitanje Segerove formule, dijagram silicij-dioksida i glinice | Stranica recepta, Stullov dijagram  |
| 4   | Od recepta do Segerove formule                                | Kako se izračunava Segerova formula |
| 5   | Od Segerove formule do recepta                                | Izračunaj prema cilju               |
| 6   | Keramička masa i greške u glazuri                             | Granice, Uporedi                    |

### Kako ga koristiti

- Svaki čas traje oko 2 sata. Za časove 4 i 5 potrebni su kalkulatori i, za svaki par, računar ili telefon s aplikacijom Glazecalc.
- Riješeni primjeri koriste sirovine koje se prodaju u Japanu i vrijednosti iz standardne biblioteke aplikacije Glazecalc: 福島長石 (feldspat Fukushima), kredu (石灰石, kalcij-karbonat), jedan kaolin i kvarc (珪石). Gdje imate analizu svog dobavljača, koristite nju: dodajte je na [stranici Sirovine](/material) i brojevi će se promijeniti, ali metoda neće.
- Peče se do kupe SK 8, nazivno {{2282 °F; 1250 °C}}. Koristite kupu do koje peče vaš razred; brojeve SK objašnjava odjeljak [Pečenje do kupa SK](/guides/firing#sk-cones).
- Da odštampate radni list ili mapu pločica, odštampajte ovu stranicu iz preglednika. Za čuvanje recepata, mješavina i bilješki potreban je besplatan račun.

> [!WARNING]
> Časovi 1, 3 i 6 su laboratorijski rad: vaganje suhih sirovina i pečenje. Prije nego što iko izvaže ijednu sirovinu, pročitajte [Najvažnije navike](/guides/safe-mixing#habits). Prašina suhe glazure je glavna opasnost.

## Čas 1: Sirovine i trouglasti nizovi proba {#materials}

> [!WARNING]
> Suhe sirovine važite pažljivo, čistite mokro i nosite zaštitnu masku koja dobro prianja dok su prahovi suhi. Prvo pročitajte [Glavna opasnost: prašina](/guides/safe-mixing#the-main-hazard) i [Zaštitne maske](/guides/safe-mixing#respirators).

### Ciljevi

- Imenovati tri uloge u glazuri: staklotvorac{{en: glass former}}, topitelj{{en: flux}} i stabilizator{{en: stabilizer}}.
- Razvrstati 4 uobičajene sirovine prema oksidima koje donose.
- Postaviti trouglasti niz proba{{en: triaxial blend}} i čitati njegove pločice kao mapu.

### Priprema

- Po jednu vreću 福島長石, krede, nekog kaolina i kvarca, ili sirovine koje vaš razred ima.
- [Mapu trouglastog niza](#tile-maps) ispod, odštampanu, i 21 probnu pločicu po učeniku za svaki trougao.
- Pečene pločice iz nekog ranijeg trouglastog niza, ako ih imate, da kruže po razredu.

### Riješen primjer

Analiza svake sirovine, iz biblioteke aplikacije Glazecalc, daje okside koje ona ostavlja nakon pečenja. Gubitak žarenjem (LOI){{en: loss on ignition}} je ono što izgori.

Table: Četiri sirovine i šta donose (maseni procenti, iz biblioteke)
Label: Četiri sirovine

| Sirovina            | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Njena uloga                              |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ---------------------------------------- |
| 福島長石 (feldspat) | 65,4 | 19,53 | 10,76 | 3,77 |  0,49 |  0,18 | Topitelj, s vlastitom glinicom i kvarcom |
| Kreda (石灰石)      |    – |     – |     – |    – | 56,03 | 43,97 | Topitelj (kalcij)                        |
| Kaolin EPK          | 45,7 |  37,4 |  0,33 | 0,06 |  0,18 |  13,9 | Stabilizator: glavni izvor glinice       |
| Kvarc (珪石)        |  100 |     – |     – |    – |     – |     – | Staklotvorac                             |

Sam feldspat se na kupi SK 8 rastopi u viskozno staklo; sama kreda se ne topi; sam kvarc se ne topi. Pomiješani, tope se mnogo bolje od bilo kojeg od njih pojedinačno. Trouglasti niz proba pokazuje gdje: mapa pločica ispod mijenja sve tri u koracima od ~20% (18 od 90), s 10% kaolina u svakoj pločici.

::shops

### U aplikaciji Glazecalc

1. Otvorite svaku sirovinu na [stranici Sirovine](/material) ili njenu javnu stranicu, npr. [Fukushima Feldspar](/materials/fukushima-feldspar). Zabilježite koje okside donosi.
2. Napravite tri recepta: 福島長石 90 s kaolinom 10, kreda 90 s kaolinom 10 i kvarc 90 s kaolinom 10. Na stranici [Mješavine za probne pločice](/blends) odaberite **Trouglasta (3 recepta)** i 6 redova: 21 pločica, isto kao na mapi ispod.
3. Odaberite smjesu za svaku pločicu i kliknite **Štampaj** da dobijete spisak za vaganje. Nakon pečenja, pločice koje vam se dopadnu sačuvajte kao recepte iz crteža pločica.

### Radni list

Table: Radni list 1: šta donosi svaka sirovina
Label: Radni list 1

| Sirovina | Oksidi koje donosi | Staklotvorac, topitelj ili stabilizator? | LOI (%) |
| -------- | ------------------ | ---------------------------------------- | ------- |
| 福島長石 |                    |                                          |         |
| Kreda    |                    |                                          |         |
| Kaolin   |                    |                                          |         |
| Kvarc    |                    |                                          |         |

### Provjera

- Koja sirovina donosi najveći dio glinice i zašto je glazuri potrebna?
- Zašto se ugao trougla s kredom ne topi sam?
- Gdje su se na trouglu vaše pločice najbolje istopile i kojem uglu je to bilo najbliže?

## Čas 2: Hemija koja vam je potrebna {#chemistry}

### Ciljevi

- Čitati hemijsku formulu: SiO₂, CaO, Al₂O₃, CaCO₃.
- Izračunati molarnu masu iz atomskih masa.
- Pretvoriti grame u molove i nazad.

### Priprema

- Periodni sistem za svakog učenika i kalkulatori.
- Atomske mase iz tabele ispod (standardne vrijednosti IUPAC-a, kako ih koristi Glazecalc).

### Riješen primjer

Table: Atomske mase korištene ovdje (g/mol)
Label: Atomske mase

| Element  | Simbol | Atomska masa |
| -------- | ------ | -----------: |
| Kisik    | O      |       15,999 |
| Ugljik   | C      |       12,011 |
| Natrij   | Na     |        22,99 |
| Aluminij | Al     |       26,982 |
| Silicij  | Si     |       28,085 |
| Kalij    | K      |       39,098 |
| Kalcij   | Ca     |       40,078 |

Formula broji atome. SiO₂ je jedan atom silicija i dva atoma kisika, pa jedan mol te materije ima masu 28,085 + 2 × 15,999 = 60,083 g. Al₂O₃ je 2 × 26,982 + 3 × 15,999 = 101,961 g. CaO je 56,077 g, a kreda, CaCO₃, 100,086 g; biblioteka aplikacije Glazecalc to zaokružuje na 100,08.

**Mol** je broj, kao tuce: isti broj molekula, bez obzira na to koji su. Molovi su grami ÷ molarna masa:

- 25 g kvarca je 25 ÷ 60,083 = 0,416 mol SiO₂.
- 20 g krede je 20 ÷ 100,08 = 0,200 mol. U peći kreda gubi ugljik-dioksid (CO₂, 44,009 g/mol) i ostavlja 0,200 mol CaO, čija je masa 0,200 × 56,077 = 11,2 g. Taj gubitak je njen LOI: 43,97%.

### U aplikaciji Glazecalc

1. Otvorite stranice [Kreda](/materials/whiting) i [Kvarc](/materials/silica): svaka stranica daje formulu i njene mase.
2. Provjerite jednu molarnu masu ručno prema stranici.

### Radni list

Table: Radni list 2: molarna masa i molovi
Label: Radni list 2

| Oksid ili sirovina | Formula | Molarna masa (g/mol) | Grami | Molovi |
| ------------------ | ------- | -------------------- | ----- | ------ |
| Kvarc              | SiO₂    |                      | 30    |        |
| Glinica            | Al₂O₃   |                      | 10    |        |
| Kalcij-oksid       | CaO     |                      | 5     |        |
| Kreda              | CaCO₃   |                      | 15    |        |

### Provjera

- Kolika je masa jednog mola SiO₂ i kako se to izračunava?
- Zašto 20 g krede ostavlja manje od 20 g u pečenoj glazuri?
- Zašto okside poredimo po molovima, a ne po gramima?

## Čas 3: Čitanje Segerove formule {#reading-the-formula}

> [!WARNING]
> Bojenje glazure znači vaganje bojila, a neka od njih zahtijevaju više pažnje od osnovnih sirovina. Prvo pročitajte [Sirovine koje zahtijevaju najviše pažnje](/guides/safe-mixing#materials).

### Ciljevi

- Čitati tri kolone Segerove formule (UMF){{en: unity formula}} (ゼーゲル式, Segerova formula): topitelje, stabilizator, staklotvorac.
- Pronaći glazuru na dijagramu silicij-dioksida i glinice i znati šta dijagram može, a šta ne može reći.
- Obojiti gotovu glazuru u koracima i to zabilježiti.

### Priprema

- Segerovu formulu ispod, napisanu krupno.
- Gotovu prozirnu glazuru i bojilo{{en: colorant}}, npr. crveni željezni oksid (弁柄).

### Riješen primjer

Glazura iz časa 4, 福島長石 45, kreda 20, kaolin 10 i kvarc 25, ima ovu Segerovu formulu (vrijednosti iz aplikacije Glazecalc, zaokružene):

Table: Segerova formula u svoje tri kolone
Label: Segerova formula

| Topitelji (RO, R₂O) | Stabilizator (R₂O₃) | Staklotvorac (RO₂) |
| ------------------- | ------------------- | ------------------ |
| K₂O 0,18            | Al₂O₃ 0,43          | SiO₂ 3,45          |
| Na₂O 0,10           |                     |                    |
| CaO 0,72            |                     |                    |

- Topitelji zajedno daju 1: to je pravilo ove formule. Svaki drugi broj je broj molova na svaki mol topitelja.
- Omjer silicij-dioksida i glinice je 3,45 ÷ 0,43, oko 8: tipična sjajna glazura.
- Kalcij čini najveći dio topitelja, kao u većini japanskih krečnih glazura (石灰釉).

Dijagram sa silicij-dioksidom po horizontali i glinicom po vertikali prikazuje svaku glazuru kao tačku. Segerovi testovi i Stullov dijagram iz 1912. godine su te vrste, a 釉性状図 na njega ucrtava vlastite pečene pločice jednog razreda. Stranica recepta u aplikaciji Glazecalc crta Stullov dijagram i ova glazura je u njegovom sjajnom području. Stullova područja potiču od njegovih vlastitih topitelja i pečenja: ona su orijentacija, a ne predviđanje. [Mreža pločica](#tile-maps) ispod omogućava razredu da nacrta vlastiti dijagram pri vlastitom pečenju.

::stull-chart

Kad bojite gotovu glazuru čiji recept ne znate, Glazecalc ne može izračunati njenu formulu. Zato bojilo dodajte povrh 100: 100 g suhe glazure s 1, 2 i 3 g željeznog oksida, po jedna pločica za svaku količinu, pečene u oksidaciji i redukciji.

### U aplikaciji Glazecalc

1. Na [stranici recepta](/recipe) unesite recept iznad i pročitajte odjeljke **Segerova formula** i **Stullov dijagram**.
2. Promijenite kvarc s 25 na 35 i gledajte kako se tačka pomiče udesno.
3. Za osnovu čiji recept imate, unesite bojilo kao dodatak i niz proba na stranici [Mješavine za probne pločice](/blends) koristite da ga mijenjate u koracima.

### Radni list

Table: Radni list 3: bojilo u gotovoj glazuri
Label: Radni list 3

| Pločica | Bojilo (g na 100 g) | Oksidacija: kako izgleda | Redukcija: kako izgleda |
| ------- | ------------------- | ------------------------ | ----------------------- |
| 1       | 0                   |                          |                         |
| 2       | 1                   |                          |                         |
| 3       | 2                   |                          |                         |
| 4       | 3                   |                          |                         |

### Provjera

- Koja kolona u Segerovoj formuli zajedno daje 1?
- Koliki je omjer silicij-dioksida i glinice ove glazure i šta on nagovještava?
- Zašto tačka u sjajnom području dijagrama u vašoj peći ipak može dati mat pločicu?

## Čas 4: Od recepta do Segerove formule {#recipe-to-formula}

### Ciljevi

- Ručno izračunati Segerovu formulu iz recepta.
- Provjeriti je prema proračunu koji prikazuje Glazecalc.

### Priprema

- Radni list 4, četiri analize iz časa 1 i kalkulatori.

### Riješen primjer

Recept: 福島長石 45, kreda 20, kaolin EPK 10, kvarc 25. Uzmite svaku količinu u gramima. Za svaku sirovinu grami × procenat oksida ÷ 100 ÷ njegova molarna masa daju njegove molove. Tabela daje glavne okside; Glazecalc računa i tragove (željezo i titanij iz kaolina, magnezij iz feldspata).

Table: Molovi svakog oksida u smjesi (100 g)
Label: Molovi u smjesi

| Sirovina | Grami |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| -------- | ----: | -----: | -----: | -----: | -----: | -----: |
| 福島長石 |    45 | 0,0514 | 0,0274 | 0,0039 | 0,0862 | 0,4898 |
| Kreda    |    20 |      – |      – | 0,1998 |      – |      – |
| Kaolin   |    10 | 0,0004 | 0,0001 | 0,0003 | 0,0367 | 0,0761 |
| Kvarc    |    25 |      – |      – |      – |      – | 0,4161 |
| Ukupno   |   100 | 0,0518 | 0,0275 | 0,2041 | 0,1229 | 0,9820 |

Topitelji zajedno daju 0,0518 + 0,0275 + 0,2041 + 0,0014 (magnezij-oksid) = 0,2847 mol. Podijelite svaki zbir s tim brojem:

- K₂O 0,0518 ÷ 0,2847 = 0,18; Na₂O 0,10; CaO 0,72.
- Al₂O₃ 0,1229 ÷ 0,2847 = 0,43.
- SiO₂ 0,9820 ÷ 0,2847 = 3,45.

To je formula iz časa 3.

### U aplikaciji Glazecalc

1. Unesite recept na [stranici recepta](/recipe).
2. Otvorite odjeljak **Kako se izračunava Segerova formula**. Tu su prikazani ovi koraci s brojevima ovog recepta: grami, molovi svakog oksida u svakoj sirovini, zbirovi i dijeljenje s topiteljima.
3. Uporedite svaki red sa svojim radnim listom. Zatim promijenite jednu količinu i izračunajte samo kolonu koju ona mijenja.

### Radni list

Table: Radni list 4: od recepta do Segerove formule
Label: Radni list 4

| Sirovina    | Grami | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| ----------- | ----- | --- | ---- | --- | ----- | ---- |
|             |       |     |      |     |       |      |
|             |       |     |      |     |       |      |
|             |       |     |      |     |       |      |
|             |       |     |      |     |       |      |
| Ukupno      |       |     |      |     |       |      |
| ÷ topitelji |       |     |      |     |       |      |

### Provjera

- Zašto svaka veličina smjese daje istu Segerovu formulu?
- Koje okside donosi kaolin i koji je od njih ovdje najvažniji?
- Zašto je LOI krede izostavljen iz formule?

## Čas 5: Od Segerove formule do recepta {#formula-to-recipe}

### Ciljevi

- Odabrati sirovine za ciljnu formulu i izračunati koliko treba svake.
- Koristiti Izračunaj prema cilju i reći koliko se rezultat približava cilju.

### Priprema

- Cilj ispod, radni list 5 i kalkulatori; Glazecalc s računom.

### Riješen primjer

Cilj: 0,2 K₂O, 0,1 Na₂O, 0,7 CaO, 0,4 Al₂O₃ i 4,0 SiO₂. Uzimajte sirovine ovim redom, svaku za oksid koji samo ona može donijeti:

1. **Feldspat, za kalij i natrij.** Jedna jedinica 福島長石 (536,8 g, masa koja sadrži jedan mol topitelja) donosi 0,94 mol K₂O i Na₂O. Cilju treba 0,3, pa 0,3 ÷ 0,94 = 0,319 jedinica: 171,4 g. Feldspat donosi i 0,015 CaO, 0,328 Al₂O₃ i 1,865 SiO₂.
2. **Kreda, za ostatak kalcija.** 0,7 − 0,015 = 0,685 mol × 100,08 = 68,6 g.
3. **Kaolin, za ostatak glinice.** 0,4 − 0,328 = 0,072 mol. Kaolin EPK sadrži jedan mol Al₂O₃ u 272,6 g, dakle 19,6 g, koji donose i 0,149 SiO₂.
4. **Kvarc, za ostatak.** 4,0 − 1,865 − 0,149 = 1,986 mol × 60,083 = 119,3 g.

Smjesa ima 378,9 g. U procentima: 福島長石 45,2, kreda 18,1, kaolin 5,2, kvarc 31,5. Feldspat određuje omjer kalija i natrija, pa recept daje 0,195 K₂O i 0,104 Na₂O: blizu cilja, ali ne tačno na njemu.

### U aplikaciji Glazecalc

1. Otvorite stranicu [Izračunaj prema cilju](/solve), odaberite **Segerova formula** i ukucajte cilj.
2. Pod **Sirovine** zadajte 福島長石, kredu, kaolin EPK i kvarc i kliknite **Izračunaj**.
3. Rezultat je 福島長石 44,9, kreda 18,2, kaolin 5,6 i kvarc 31,3, uz tabelu koliko se blizu cilja nalazi svaki oksid. Uporedite to sa svojim ručnim proračunom: kalkulator računa svaki trag i pronalazi najbolje slaganje koje ove četiri sirovine dozvoljavaju.
4. Kliknite **Otvori kao novi recept** i provjerite ga na stranici recepta.

### Radni list

Table: Radni list 5: od cilja do recepta
Label: Radni list 5

| Korak | Sirovina | Za koji oksid | Potrebni molovi | Grami | Donosi i |
| ----- | -------- | ------------- | --------------- | ----- | -------- |
| 1     |          |               |                 |       |          |
| 2     |          |               |                 |       |          |
| 3     |          |               |                 |       |          |
| 4     |          |               |                 |       |          |

### Provjera

- Zašto se feldspat izračunava prvi?
- Zašto ove četiri sirovine ne mogu dati tačno 0,2 K₂O i 0,1 Na₂O?
- Šta biste dodali sirovinama da unesete magnezij-oksid?

## Čas 6: Keramička masa i greške u glazuri {#body-and-defects}

> [!WARNING]
> Pečena glazura može otpuštati metale u hranu i piće, i pri tome može izgledati savršeno. Glazure s mnogo barija ili s bakrom, i svaka glazura s olovom, mogu otpuštati metale. Samo laboratorijsko ispitivanje otpuštanja metala iz pečenog predmeta{{en: leach test}} pokazuje šta on otpušta; nijedan proračun to ne može. Pročitajte [Sigurnost u kontaktu s hranom](/guides/glazing-basics#food-safety) i [Sirovine koje zahtijevaju najviše pažnje](/guides/safe-mixing#materials).

### Ciljevi

- Izmjeriti skupljanje i upijanje vode keramičke mase{{en: clay body}}.
- Imenovati uobičajene greške, njihove uobičajene uzroke i prvu popravku.
- Znati koje greške čine predmete nesigurnim.

### Priprema

- Probne štapiće od vaše keramičke mase, označene na razmaku od 100 mm dok su vlažni, pečene i nepečene.
- Pločice s greškama, ako ih imate: pucanje glazure, povlačenje glazure, sitne rupice, curenje.

### Riješen primjer

- **Skupljanje**: (označena dužina − dužina nakon pečenja) ÷ označena dužina × 100. Oznake na razmaku od 100 mm koje nakon pečenja mjere 88 mm: skupljanje 12%.
- **Upijanje vode**: (masa nakon namakanja − suha masa) ÷ suha masa × 100. Pečeni štapić mase 50,0 g koji nakon namakanja ima 50,6 g: 1,2%.

Table: Greške, uzroci i prva popravka u Segerovoj formuli
Label: Greške

| Greška            | Uobičajeni uzrok                                | Prva popravka koju treba isprobati                 |
| ----------------- | ----------------------------------------------- | -------------------------------------------------- |
| Pucanje glazure   | Glazura se skuplja više od mase                 | Manje K₂O i Na₂O; više kalcija, magnezija ili bora |
| Ljuštenje glazure | Glazura se skuplja mnogo manje od mase          | Više K₂O i Na₂O                                    |
| Curenje           | Premalo glinice ili predebeo sloj               | Više glinice; tanji sloj                           |
| Povlačenje        | Prašnjav biskvit ili debeo sloj koji je ispucao | Očistite biskvit; tanji sloj                       |
| Sitne rupice      | Mjehurić gasa koji se nije zatvorio             | Zadržavanje na vrhu pečenja; tanji sloj            |

Odjeljak [Usklađenost glazure i greške](/guides/glazing-basics#fit-and-defects) objašnjava svaku od njih, s testom ledene vode za pucanje glazure. Ne koristite predmete s pucanjem ili ljuštenjem glazure za hranu ni piće.

::food-limits

### U aplikaciji Glazecalc

1. Na [stranici recepta](/recipe) pročitajte panel **Granice** za neku svoju glazuru i njeno izračunato toplotno širenje.
2. Kopirajte recept, zamijenite dio feldspata kredom i uporedite ta dva recepta: u kojem se smjeru pomjerilo širenje?

### Radni list

Table: Radni list 6: keramička masa
Label: Radni list 6

| Štapić | Označena dužina (mm) | Dužina nakon pečenja (mm) | Skupljanje (%) | Suha masa (g) | Masa nakon namakanja (g) | Upijanje (%) |
| ------ | -------------------- | ------------------------- | -------------- | ------------- | ------------------------ | ------------ |
| 1      | 100                  |                           |                |               |                          |              |
| 2      | 100                  |                           |                |               |                          |              |

### Provjera

- Koja greška nastaje kada se glazura skuplja više od svoje mase i šta je prva popravka?
- Zašto se predmeti s ljuštenjem glazure nikad ne smiju koristiti za hranu?
- Može li vam proračun reći da je glazura pogodna za kontakt s hranom? Šta može?

## Mape pločica za štampanje {#tile-maps}

### Mapa trouglastog niza: 42 glazure

Dva trougla od 21 pločice, prema rasporedu na stranici Mješavine sa 6 redova: pločica 1 na vrhu (feldspat), donji red od krede (lijevo) do kvarca (desno). Trougao II je trougao I s 1 g crvenog željeznog oksida povrh svakih 100 g, koji u redukciji prelazi prema seladonu (青磁). Pečeno u oksidaciji i redukciji, to su 84 pločice. Količine su grami na 100 g.

Table: Mapa trouglastog niza: 福島長石, kreda i kvarc, s 10 kaolina u svakoj pločici
Label: Mapa trouglastog niza

| Pločica (I) | Pločica (II) | 福島長石 | Kreda | Kvarc | Kaolin | I oks. | I red. | II oks. | II red. |
| ----------- | ------------ | -------: | ----: | ----: | -----: | ------ | ------ | ------- | ------- |
| 1           | 22           |       90 |     0 |     0 |     10 |        |        |         |         |
| 2           | 23           |       72 |    18 |     0 |     10 |        |        |         |         |
| 3           | 24           |       72 |     0 |    18 |     10 |        |        |         |         |
| 4           | 25           |       54 |    36 |     0 |     10 |        |        |         |         |
| 5           | 26           |       54 |    18 |    18 |     10 |        |        |         |         |
| 6           | 27           |       54 |     0 |    36 |     10 |        |        |         |         |
| 7           | 28           |       36 |    54 |     0 |     10 |        |        |         |         |
| 8           | 29           |       36 |    36 |    18 |     10 |        |        |         |         |
| 9           | 30           |       36 |    18 |    36 |     10 |        |        |         |         |
| 10          | 31           |       36 |     0 |    54 |     10 |        |        |         |         |
| 11          | 32           |       18 |    72 |     0 |     10 |        |        |         |         |
| 12          | 33           |       18 |    54 |    18 |     10 |        |        |         |         |
| 13          | 34           |       18 |    36 |    36 |     10 |        |        |         |         |
| 14          | 35           |       18 |    18 |    54 |     10 |        |        |         |         |
| 15          | 36           |       18 |     0 |    72 |     10 |        |        |         |         |
| 16          | 37           |        0 |    90 |     0 |     10 |        |        |         |         |
| 17          | 38           |        0 |    72 |    18 |     10 |        |        |         |         |
| 18          | 39           |        0 |    54 |    36 |     10 |        |        |         |         |
| 19          | 40           |        0 |    36 |    54 |     10 |        |        |         |         |
| 20          | 41           |        0 |    18 |    72 |     10 |        |        |         |         |
| 21          | 42           |        0 |     0 |    90 |     10 |        |        |         |         |

### Segerova mreža: 24 glazure

Svaka pločica ima iste topitelje, 0,2 KNaO i 0,8 CaO, iz 福島長石 i krede. Glinica raste odozgo prema dolje, a silicij-dioksid slijeva nadesno. Recepti su izračunati metodom iz časa 5; Segerova formula svakog od njih u aplikaciji Glazecalc odstupa najviše 0,01 od zadane glinice i 0,06 od zadanog silicij-dioksida. Označite svaku pločicu na dijagramu silicij-dioksida prema glinici i nacrtajte vlastita područja: mat, sjajno, nedovoljno pečeno, curenje.

Table: Segerova mreža: 0,2 KNaO, 0,8 CaO, maseni procenti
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

Stranica Mješavine u aplikaciji Glazecalc pravi trouglove i kvadrate od 3 do 66 pločica, ali ne i ovu mrežu; otvorite bilo koju pločicu kao recept na [stranici recepta](/recipe) i tamo odštampajte njen spisak za vaganje.

## Izvori {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): šest časova.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: datumi i teme časova.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: zadaci nastavnog kursa od 42, 90 i 78 glazura u oksidaciji i redukciji.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): vlastiti program centra za proračun.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): Segerova formula u 5., 6. i 8. sedmici.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): proračun glazura za školske nastavnike na Tajvanu.
- Glendale Community College, ART 195 course outline: Segerova formula od 5. do 7. sedmice od ukupno 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: analiza 福島長石 u biblioteci aplikacije Glazecalc.
- IUPAC, standardne atomske mase, kako ih koristi hemija aplikacije Glazecalc.
