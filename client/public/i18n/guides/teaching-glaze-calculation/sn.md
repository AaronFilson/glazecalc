---
title: Kudzidzisa kuverenga glaze
lead: 6 makirasi ekudzidzisa kana boka rekudzidza, kubva pazvinhu netiles dzetriaxial kusvika pa unity formula yakashandiswa nenzira mbiri uye pazvikanganiso zveglaze, zvose zvine muenzaniso wakaitwa, nhanho muGlazecalc, pepa rekushanda rekudhinda nemibvunzo yekuongorora.
---

## Pamusoro pepakiji iyi {#about}

Pakeji iyi ndeyeanyone anodzidzisa kuverenga glaze: chikoro, kirasi yestudio, boka rekudzidza revapfuri vanoshanda, kana mupfuri anodzidza ega. Ine makirasi 6, uye imwe neimwe ine zvinangwa zvayo, zvinofanira kugadzirwa, muenzaniso wakaitwa nezvinhu chaizvo, nzira yekuiita muGlazecalc, pepa rekushanda nemibvunzo yekuongorora.

Kurongeka kwemakirasi kunotevera boka rekudzidza rakabudiswa: 陶磁器釉薬技術研究会 (ceramic glaze study group) yeIbaraki Prefectural Industrial Technology Center muJapan, rakaita makirasi 6 evapfuri 12 vechidiki muna 2015 uye rakazvitaura mumhando yayo yetsvagiridzo. Kosi yaro yakatevera paKasama college yeceramic art yakagadzira mabasa matatu etile emaglaze 42, 90 ne 78, imwe neimwe yakapiswa muoxidation nemureduction. **Glazecalc haina hukama neiyo centre kana college.** Tinotevera kurongeka kwechirongwa chavo chakabudiswa, uye tinochitaura pasi apa; zvinyorwa, mienzaniso nemapepa ekushanda pano ndezvedu. Makosi mamwe munyika dzimwe anodzidzisa matanho akafanana mukurongeka kwakafanana: Bilecik Şeyh Edebali University's SCT305 muTurkey, Glendale Community College's ART 195 muUS, chirongwa cheRhineland-Palatinate chezvikoro zvembiya muGermany, uye pepa ra李堅萍 ra2006 revadzidzisi muTaiwan.

Table: Makirasi 6
Label: Makirasi 6

| Kirasi | Musoro                                          | MuGlazecalc                   |
| ------ | ----------------------------------------------- | ----------------------------- |
| 1      | Zvinhu, zvavanoita, tiles dzetriaxial           | Zvinhu, Blends (triaxial)     |
| 2      | Kemisitiri: zvinhu, mafomula, moles             | Peji yechinhu chimwe nechimwe |
| 3      | Kuverenga unity formula, chati yesilica–alumina | Peji yereciipe, chati yeStull |
| 4      | Kubva pareciipe kuenda ku unity formula         | Kuverengwa kwe unity formula  |
| 5      | Kubva ku unity formula kuenda pareciipe         | Solve for a target            |
| 6      | Dongo rembiya nezvikanganiso zveglaze           | Limits, Enzanisa              |

### Nzira yokushandisa

- Kirasi imwe neimwe inotora inenge 2 maawa. Makirasi 4 ne 5 anoda makarikuretita, uye computer kana foni ine Glazecalc peya imwe neimwe.
- Mienzaniso yakaitwa inoshandisa zvinhu zvinotengeswa muJapan nemanhamba eraibhurari yakajairwa yeGlazecalc: 福島長石 (Fukushima feldspar), whiting (石灰石, calcium carbonate), kaolin nesilica (珪石). Shandisai analysis yemutengesi wenyu kana muine imwe: ipinda pa[peji yezvinhu](/material), uye manhamba anoshanduka, asi nzira haishanduki.
- Kupisa ndeye SK 8, {{2282 °F; 1250 °C}} zvinenge. Shandisai cone yandinopisa kirasi yenyu nayo; [Kupisa kune SK cones](/guides/firing#sk-cones) inotsanangura manhamba eSK.
- Kudhinda pepa rekushanda kana mepu yetiles, dhinda peji iri kubva mubrowser. Kuchengeta mareciipe, blends nezvinyorwa kunoda akaundi yemahara.

> [!WARNING]
> Makirasi 1, 3 ne 6 mabasa ekulab: kuyera zvinhu zvakaoma nekupisa. Musati mayera chinhu, verenga [Zvinhu zvakakosha zvikuru](/guides/safe-mixing#habits). Guruva yeglaze yakaoma ndiyo njodzi huru.

## Kirasi 1: Zvinhu netiles dzetriaxial {#materials}

> [!WARNING]
> Yera zvinhu zvakaoma zvinyoro, chenesa uchinyorova, uye pfeka respirator yakakodzera powder yakaoma. Verenga [Njodzi huru: guruva](/guides/safe-mixing#the-main-hazard) ne [Mask yekuzvidzivirira guruva](/guides/safe-mixing#respirators) kutanga.

### Zvinangwa

- Taura mabasa matatu eglaze: glass former, flux nestabilizer.
- Rongedza zvinhu 4 zvakajairika maererano neoxides zvinoupa.
- Gadzirisa triaxial blend, uye verenga tiles dzayo semepu.

### Gadzirira

- Bhegi rega rega re福島長石, whiting, kaolin nesilica, kana zvinhu zvakavapo kukirasi yenyu.
- [Mepu yetiles dzetriaxial](#tile-maps) iri pasi apa, yakadhindwa, neti 21 dzekuedza pamudzidzi mumwe nemumwe pa triangle imwe neimwe.
- Tiles dzakapiswa kubva kutriaxial yapfuura, kana muine, kuti dzipfuurirwe pakati penyu.

### Muenzaniso wakaitwa

Analysis yechinhu chimwe nechimwe, kubva muraibhurari yeGlazecalc, inopa oxides inosara mushure mekupisa. Loss on ignition (LOI) ndiyo inopiswa nekupera.

Table: Zvinhu zvina nezvazvinopa (mapesenti ekurema, kubva muraibhurari)
Label: Zvinhu zvina

| Chinhu              | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | Basa rayo                       |
| ------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ------------------------------- |
| 福島長石 (feldspar) | 65.4 | 19.53 | 10.76 | 3.77 |  0.49 |  0.18 | Flux, ine alumina nesilica yayo |
| Whiting (石灰石)    |    – |     – |     – |    – | 56.03 | 43.97 | Flux (calcium)                  |
| EPK Kaolin          | 45.7 |  37.4 |  0.33 | 0.06 |  0.18 |  13.9 | Stabilizer: alumina huru        |
| Silica (珪石)       |  100 |     – |     – |    – |     – |     – | Glass former                    |

Feldspar yega inonyungudika pa SK 8 ichiita girazi rakaomesesa; whiting yega haina kunyunguduka; silica yega haina kunyunguduka. Zvakasanganiswa, zvinonyungudika zvakanyanya kupfuura chimwe chero chipi chazvo. Triaxial blend inoratidza kwakanyatsoitika: mepu yetiles iri pasi apa inoshandura zvitatu nematanho e~20% (18 ye 90), nekaolin 10% mutile imwe neimwe.

::shops

### MuGlazecalc

1. Vhurai chinhu chimwe nechimwe pa[peji yezvinhu](/material), kana peji yacho yeruzhinji, senge [Fukushima Feldspar](/materials/fukushima-feldspar). Nyorai oxides dzinoupa.
2. Gadzirai mareciipe matatu: 福島長石 90 ne kaolin 10, whiting 90 ne kaolin 10, uye silica 90 ne kaolin 10. Pa [Blends](/blends), sarudzai **Triaxial (mareciipe 3)** uye mitsara 6: tiles 21, sekumepu iri pasi apa.
3. Sarudzai batch yetile imwe neimwe uye **Dhinda** zvekuyera. Mushure mekupisa, chengetai tiles dzamunofarira semareciipe kubva pachidhiro chetiles.

### Pepa rekushanda

Table: Pepa rekushanda 1: zvinhu zvinopa chii
Label: Pepa rekushanda 1

| Chinhu   | Oxides zvinoupa | Glass former, flux kana stabilizer? | LOI (%) |
| -------- | --------------- | ----------------------------------- | ------- |
| 福島長石 |                 |                                     |         |
| Whiting  |                 |                                     |         |
| Kaolin   |                 |                                     |         |
| Silica   |                 |                                     |         |

### Ongorora

- Ndechipi chinhu chinounza alumina yakawanda, uye glaze inoda sei?
- Sei kona yewhiting yetriangle isingonyungudiki yega?
- Tiles dzenyu dzakanyunguduka kupi pe triangle zvakanyanya, uye kona ipi yaive pedyo?

## Kirasi 2: Kemisitiri yaunoda {#chemistry}

### Zvinangwa

- Verenga fomula yekemikari: SiO₂, CaO, Al₂O₃, CaCO₃.
- Ongorora molar mass kubva kuatomic weights.
- Shandura magiramu kuva moles, uye kudzoka.

### Gadzirira

- Tafura yezvinhu yemudzidzi mumwe nemumwe (periodic table), uye makarikuretita.
- Atomic weights iri patafura iri pasi apa (IUPAC's standard values, sezvinoshandiswa neGlazecalc).

### Muenzaniso wakaitwa

Table: Atomic weights yakashandiswa pano (g/mol)
Label: Atomic weights

| Element   | Symbol | Atomic weight |
| --------- | ------ | ------------: |
| Oxygen    | O      |        15.999 |
| Carbon    | C      |        12.011 |
| Sodium    | Na     |         22.99 |
| Aluminium | Al     |        26.982 |
| Silicon   | Si     |        28.085 |
| Potassium | K      |        39.098 |
| Calcium   | Ca     |        40.078 |

Fomula inoverenga maatomu. SiO₂ inoita silicon imwe neoxygen mbiri, saka mole imwe yayo inorema 28.085 + 2 × 15.999 = 60.083 g. Al₂O₃ ndiyo 2 × 26.982 + 3 × 15.999 = 101.961 g. CaO ndeye 56.077 g, uye whiting, CaCO₃, ndeye 100.086 g; raibhurari yeGlazecalc inoridzira kuva 100.08.

**Mole** inhuwandu, sedzinenge dazeni: nhamba yemamolecule yakafanana zvisinei kuti ndeipi. Moles ndimagiramu ÷ molar mass:

- 25 g yesilica ndi 25 ÷ 60.083 = 0.416 mol yeSiO₂.
- 20 g ye whiting ndi 20 ÷ 100.08 = 0.200 mol. Mukiln inorasikirwa necarbon dioxide yayo (CO₂, 44.009 g/mol) uye inosara 0.200 mol yeCaO, inorema 0.200 × 56.077 = 11.2 g. Kurasikirwa iyoko ndiyo LOI yayo: 43.97%.

### MuGlazecalc

1. Vhurai [Whiting](/materials/whiting) ne [Silica](/materials/silica): peji yega yega inopa fomula neuremu hwayo.
2. Ongororai imwe molar mass nemaoko, muchienzanisa nepeji.

### Pepa rekushanda

Table: Pepa rekushanda 2: molar mass nemoles
Label: Pepa rekushanda 2

| Oxide kana chinhu | Fomula | Molar mass (g/mol) | Magiramu | Moles |
| ----------------- | ------ | ------------------ | -------- | ----- |
| Silica            | SiO₂   |                    | 30       |       |
| Alumina           | Al₂O₃  |                    | 10       |       |
| Calcium oxide     | CaO    |                    | 5        |       |
| Whiting           | CaCO₃  |                    | 15       |       |

### Ongorora

- Mole imwe yeSiO₂ inorema magiramu mangani, uye zvinoverengwa sei?
- Sei 20 g yewhiting ichisiya shoma pane 20 g mu glaze yakapiswa?
- Sei tinoenzanisa oxides nemoles, kwete nemagiramu?

## Kirasi 3: Kuverenga unity formula {#reading-the-formula}

> [!WARNING]
> Kupa glaze ruvara kunoreva kuyera colorants, dzimwe dzacho dzinoda kuchenjerera kupfuura zvinhu zvebase. Verenga [Zvinhu zvinoda kuchenjerera zvakanyanya](/guides/safe-mixing#materials) kutanga.

### Zvinangwa

- Verenga makholamu matatu ekunyora unity formula (ゼーゲル式, the Seger formula): fluxes, stabilizer, glass former.
- Wana glaze pachati yesilica–alumina, uye uzive izvo chati inogona nezvisingagoni kukuudza.
- Pa ruvara glaze yakagadzirwa nematanho, uye nyora.

### Gadzirira

- Unity formula iri pasi apa, yakanyorwa zvikuru.
- Glaze yakagadzirwa transparent, uye colorant yakadai sered iron oxide (弁柄).

### Muenzaniso wakaitwa

Glaze yekirasi 4, 福島長石 45, whiting 20, kaolin 10 nesilica 25, ine unity formula iyi (manhamba eGlazecalc, akaridzwa):

Table: Unity formula mumakholamu ayo matatu
Label: Unity formula

| Fluxes (RO, R₂O) | Stabilizer (R₂O₃) | Glass former (RO₂) |
| ---------------- | ----------------- | ------------------ |
| K₂O 0.18         | Al₂O₃ 0.43        | SiO₂ 3.45          |
| Na₂O 0.10        |                   |                    |
| CaO 0.72         |                   |                    |

- Fluxes dzinowedzera ku 1: ndiwo murau wefomula. Nhamba imwe neimwe mamwe ndimoles pamole imwe neimwe yefluxes.
- Silica to alumina ndi 3.45 ÷ 0.43, inenge 8: glaze yakajairika ine gloss.
- Calcium ndiyo flux yakawanda, sezvinoitika mumaglaze mazhinji eJapan elime (石灰釉).

Chati ine silica pakarepo nealumina pamusoro inoisa glaze imwe neimwe sechinhu chimwe. Matesti aSeger nechati yaStull ya1912 ndeyerudzi urwu, uye 釉性状図 inoisa tiles dzakapiswa dzekirasi pachati iyoyo. Peji yereciipe yeGlazecalc inodhirowa chati yeStull, uye glaze iyi iri munzvimbo yayo ye**bright** (gloss). Nzvimbo dzaStull dzinobva kumafluxes ake nekupisa kwake: nhungamiro, kwete fungidziro. [Grid yetiles](#tile-maps) iri pasi apa inobvumira kirasi kudhirowa chati yayo pakupisa kwayo.

::stull-chart

Kuti upe ruvara glaze yakagadzirwa usingazive recipe yayo, Glazecalc haigoikwanisa kuwana fomula yayo. Wedzera colorant pamusoro pe100 panzvimbo: 100 g ye glaze yakaoma ne 1, 2 ne 3 g ye iron oxide, tile imwe neimwe, yakapiswa muoxidation nemureduction.

### MuGlazecalc

1. Pa [peji yereciipe](/recipe), isai reciipe iri pamusoro uye verenga **Unity formula** ne **Stull chart** yayo.
2. Shandurai silica kubva pa 25 kuenda pa 35, uye tarisai nzvimbo ichifamba kurudyi.
3. Kune base yaune recipe, itai colorant kuva addition uye shandisai **line blend** pa [Blends](/blends) kuiri nematanho.

### Pepa rekushanda

Table: Pepa rekushanda 3: colorant mu glaze yakagadzirwa
Label: Pepa rekushanda 3

| Tile | Colorant (g pa 100 g) | Oxidation: zvinoita sei | Reduction: zvinoita sei |
| ---- | --------------------- | ----------------------- | ----------------------- |
| 1    | 0                     |                         |                         |
| 2    | 1                     |                         |                         |
| 3    | 2                     |                         |                         |
| 4    | 3                     |                         |                         |

### Ongorora

- Mukati me unity formula, ndeipi kholamu inowedzera ku 1?
- Silica to alumina ratio yeglaze iyi ndeipi, uye inoratidza chii?
- Sei nzvimbo muchati yebright ichigona kupa tile ine matte mukiln yenyu?

## Kirasi 4: Kubva pareciipe kuenda ku unity formula {#recipe-to-formula}

### Zvinangwa

- Ongorora unity formula kubva parecipe nemaoko.
- Ongorora nezvakaitwa neGlazecalc.

### Gadzirira

- Pepa rekushanda 4, ma analysis mana ekirasi 1, uye makarikuretita.

### Muenzaniso wakaitwa

Recipe: 福島長石 45, whiting 20, EPK kaolin 10, silica 25. Tora kuwanda kwega kwega semagiramu. Chinhu chimwe nechimwe, magiramu × mapesenti eoxide ÷ 100 ÷ molar mass yayo inopa moles dayo. Tafura inopa oxides dzakakosha; Glazecalc inoverengawo dzidiki (iron netitanium yekaolin, magnesium yefeldspar).

Table: Moles eoxide imwe neimwe mubatch (100 g)
Label: Moles mubatch

| Chinhu   | Magiramu |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| -------- | -------: | -----: | -----: | -----: | -----: | -----: |
| 福島長石 |       45 | 0.0514 | 0.0274 | 0.0039 | 0.0862 | 0.4898 |
| Whiting  |       20 |      – |      – | 0.1998 |      – |      – |
| Kaolin   |       10 | 0.0004 | 0.0001 | 0.0003 | 0.0367 | 0.0761 |
| Silica   |       25 |      – |      – |      – |      – | 0.4161 |
| Yose     |      100 | 0.0518 | 0.0275 | 0.2041 | 0.1229 | 0.9820 |

Fluxes dzinowedzera ku 0.0518 + 0.0275 + 0.2041 + 0.0014 (magnesia) = 0.2847 mol. Paradzanisa total yega yega neiyi:

- K₂O 0.0518 ÷ 0.2847 = 0.18; Na₂O 0.10; CaO 0.72.
- Al₂O₃ 0.1229 ÷ 0.2847 = 0.43.
- SiO₂ 0.9820 ÷ 0.2847 = 3.45.

Iyi ndiyo fomula yekirasi 3.

### MuGlazecalc

1. Isai recipe pa [peji yereciipe](/recipe).
2. Vhurai **Nzira unity formula inoverengwa nayo**. Inoratidza nhanho idzi nenhamba dzereciipe iyi: magiramu, moles eoxide imwe neimwe muchinhu chimwe nechimwe, totals, nekupatsanurwa nefluxes.
3. Enzanisai mutsara mumwe nemumwe nepepa renyu rekushanda. Ipapo shandurai kuwanda kumwe uye ongororai kholamu chete inoshanduka.

### Pepa rekushanda

Table: Pepa rekushanda 4: recipe kuenda ku unity formula
Label: Pepa rekushanda 4

| Chinhu   | Magiramu | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| -------- | -------- | --- | ---- | --- | ----- | ---- |
|          |          |     |      |     |       |      |
|          |          |     |      |     |       |      |
|          |          |     |      |     |       |      |
|          |          |     |      |     |       |      |
| Yose     |          |     |      |     |       |      |
| ÷ fluxes |          |     |      |     |       |      |

### Ongorora

- Sei saizi ipi neipi yebatch ichipa unity formula imwechete?
- Kaolin inounza oxides dipi, uye ndeipi inonyanya kukosha pano?
- Sei LOI yewhiting yasiiwa kunze kwefomula?

## Kirasi 5: Kubva ku unity formula kuenda pareciipe {#formula-to-recipe}

### Zvinangwa

- Sarudza zvinhu zvetarget formula, uye ongorora kuwanda kwechinhu chimwe nechimwe.
- Shandisa Solve for a target, uye utaure kuti zvasvika pedyo sei.

### Gadzirira

- Chinangwa chiri pasi apa, pepa rekushanda 5, uye makarikuretita; Glazecalc ine akaundi.

### Muenzaniso wakaitwa

Chinangwa: 0.2 K₂O, 0.1 Na₂O, 0.7 CaO, 0.4 Al₂O₃ ne 4.0 SiO₂. Tora zvinhu mukurongeka uku, chimwe nechimwe chine oxide chete chinogona kuunza:

1. **Feldspar, ye potash nesoda.** Unit imwe ye福島長石 (536.8 g, uremu hunoita mole imwe yefluxes) inounza 0.94 mol yeK₂O neNa₂O. Chinangwa chinoda 0.3, saka 0.3 ÷ 0.94 = 0.319 unit: 171.4 g. Inounzawo 0.015 CaO, 0.328 Al₂O₃ ne 1.865 SiO₂.
2. **Whiting, yekuwana calcium yakasara.** 0.7 − 0.015 = 0.685 mol × 100.08 = 68.6 g.
3. **Kaolin, ye alumina yakasara.** 0.4 − 0.328 = 0.072 mol. EPK kaolin ine mole imwe yeAl₂O₃ mu 272.6 g, saka 19.6 g, inounzawo 0.149 SiO₂.
4. **Silica, yekusara.** 4.0 − 1.865 − 0.149 = 1.986 mol × 60.083 = 119.3 g.

Batch ine 379.0 g. Mapesenti: 福島長石 45.2, whiting 18.1, kaolin 5.2, silica 31.5. Feldspar inoisa ratio yepotash kusoda, saka recipe inopa 0.195 K₂O ne 0.104 Na₂O: pedyo nechinangwa, kwete pachazvo.

### MuGlazecalc

1. Vhurai [Solve for a target](/solve), sarudzai **A unity formula**, uye nyorai chinangwa.
2. Pasi pe **The materials**, ipai 福島長石, whiting, EPK kaolin nesilica, uye sarudzai **Solve**.
3. Inopa 福島長石 44.9, whiting 18.2, kaolin 5.6 nesilica 31.3, netafura yekuti oxide imwe neimwe yasvika sei pedyo. Enzanisai nebasa renyu nemaoko: solver inoverenga dzese dzidiki, uye inowana kubatana kwakanakisisa zvinhu zvina izvi zvinobvumira.
4. **Vhura sereciipe itsva**, uye ongorora pepeji yereciipe.

### Pepa rekushanda

Table: Pepa rekushanda 5: kubva pachinangwa kuenda pareciipe
Label: Pepa rekushanda 5

| Nhanho | Chinhu | Yeoxide ipi | Moles dzinodiwa | Magiramu | Zvimwe zvinounza |
| ------ | ------ | ----------- | --------------- | -------- | ---------------- |
| 1      |        |             |                 |          |                  |
| 2      |        |             |                 |          |                  |
| 3      |        |             |                 |          |                  |
| 4      |        |             |                 |          |                  |

### Ongorora

- Sei feldspar inoverengwa kutanga?
- Sei zvinhu zvina izvi zvisingakwanise kupa 0.2 K₂O ne 0.1 Na₂O chaizvo?
- Ungawedzera chii pazvinhu kuti uunze magnesia?

## Kirasi 6: Dongo rembiya nezvikanganiso zveglaze {#body-and-defects}

> [!WARNING]
> Glaze yakapiswa inogona kubudisa zvinhu zvesimbi mukudya nemvura, uye inogona kuoneka yakakwana panguva iyoyo. Maglaze ane barium yakawanda kana ane copper, uye glaze ine lead ipi neipi, anogona kuita leaching. Bvunzo yelab yepoto yakapiswa chete ndiyo inoratidza zvinobudiswa; hapana calculation inogona. Verenga [Kuchengeteka kwechikafu](/guides/glazing-basics#food-safety) ne [Zvinhu zvinoda kuchenjerera zvakanyanya](/guides/safe-mixing#materials).

### Zvinangwa

- Yera kudzikira kwedongo nekunwiswa kwemvura.
- Taura zvikanganiso zvakajairika, zvavanowanzokonzera, nekugadziriswa kutanga.
- Ziva zvikanganiso zvinoita kuti mbiya ive isina kuchengeteka.

### Gadzirira

- Mipanda yekuedza yedongo renyu, yakamakwa 100 mm kure neimwe yakanyorova, yakapiswa neisina kupiswa.
- Tiles nezvikanganiso, kana muine: crazing, crawling, pinholes, running.

### Muenzaniso wakaitwa

- **Kudzikira**: (urefu hwakamakwa − urefu hwakapiswa) ÷ urefu hwakamakwa × 100. Mamaki 100 mm kure akayerwa 88 mm mushure mekupisa: kudzikira 12%.
- **Kunwiswa kwemvura**: (uremu mushure mekunyorovwa − uremu hwakaoma) ÷ uremu hwakaoma × 100. Bar yakapiswa ye 50.0 g inorema 50.6 g mushure mekunyorovwa: 1.2%.

Table: Zvikanganiso, zvakonzeresa nekugadziriswa kutanga mu unity formula
Label: Zvikanganiso

| Chikanganiso | Chinowanzokonzera                                           | Kugadziriswa kutanga kunoedzwa                         |
| ------------ | ----------------------------------------------------------- | ------------------------------------------------------ |
| Crazing      | Glaze inodzikira kupfuura dongo                             | K₂O ne Na₂O shoma; calcium, magnesia kana boron zhinji |
| Shivering    | Glaze inodzikira zvishoma kupfuura dongo                    | K₂O ne Na₂O zhinji                                     |
| Running      | Alumina shoma, kana yakakora zvikuru                        | Alumina zhinji; coat yakatetepa                        |
| Crawling     | Bisque yakasvibiswa nguruva, kana coat yakakora yakatsemuka | Chenesa bisque; coat yakatetepa                        |
| Pinholes     | Bhabhuru regasi risina kuvharika                            | Kumbira pamusoro pekupisa; coat yakatetepa             |

[Glaze fit nezvikanganiso](/guides/glazing-basics#fit-and-defects) inotsanangura imwe neimwe, neyeice-water test ye crazing. Musashandisa mbiya dzine crazed kana shivered kudya kana kunwa.

::food-limits

### MuGlazecalc

1. Pa [peji yereciipe](/recipe), verenga bhokisi reLimits reglaze yako, neexpansion yakaverengwa.
2. Kopai recipe, shandurai feldspar shoma ive whiting, uye enzanisai zviviri: expansion yakafamba nenzira ipi?

### Pepa rekushanda

Table: Pepa rekushanda 6: dongo
Label: Pepa rekushanda 6

| Bar | Urefu hwakamakwa (mm) | Urefu hwakapiswa (mm) | Kudzikira (%) | Uremu hwakaoma (g) | Uremu hwakanyorovwa (g) | Kunwiswa (%) |
| --- | --------------------- | --------------------- | ------------- | ------------------ | ----------------------- | ------------ |
| 1   | 100                   |                       |               |                    |                         |              |
| 2   | 100                   |                       |               |                    |                         |              |

### Ongorora

- Chikanganiso chipi chinobva keglaze inodzikira kupfuura dongo rayo, uye kugadziriswa kutanga ndeipi?
- Sei mbiya ine shivering isingambofaniri kushandiswa nekudya?
- Calculation ingakuudza here kuti glaze yakachengeteka kudya? Chii chingataura?

## Mepu yetiles yekudhinda {#tile-maps}

### Mepu yetriaxial: maglaze 42

Ma triangle maviri etiles 21, kubva pakurongeka kweBlends nemitsara 6: tile 1 pamusoro (feldspar), mutsara wepasi kubva pawhiting (kuruboshwe) kusvika pasilica (kurudyi). Triangle II ndiyo triangle I ine 1 g ye red iron oxide pamusoro pega pega 100 g, iyo inoshanduka ichienda kuceladon (青磁) mureduction. Yakapiswa muoxidation nemureduction, ndiyo tiles 84. Kuwanda ndimagiramu pa 100 g.

Table: Mepu yetriaxial: 福島長石, whiting nesilica, ine kaolin 10 mutile imwe neimwe
Label: Mepu yetriaxial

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

### Gridi yeSeger: maglaze 24

Tile imwe neimwe ine fluxes dzakafanana, 0.2 KNaO ne 0.8 CaO, kubva kuna 福島長石 newhiting. Alumina inowedzera pasi pegrid, uye silica inowedzera kubva kuruboshwe kuenda kurudyi. Mareciipe akaverengwa nenzira yekirasi 5; unity formula yeGlazecalc yega yega inosvika pedyo ne 0.01 yealumina yayo nepedyo ne 0.06 yesilica yayo. Nyorai tile imwe neimwe pachati yesilica pamusoro pealumina, mudhirowe nzvimbo dzenyu: matte, gloss, underfired, running.

Table: Gridi yeSeger: 0.2 KNaO, 0.8 CaO, mapesenti ekurema
Label: Gridi yeSeger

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

Blends ya Glazecalc inogadzira ma triangle nemasikweya etiles 3 kusvika 66, kwete gridi iyi; vhurai tile ipi neipi serecipe pa[peji yereciipe](/recipe) uye dhinda batch list yayo kubva ipapo.

## Masosi {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): makirasi 6.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: mazuva nemusoro wemakirasi.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: mabasa ekosi yakatevera eglaze 42, 90 ne 78 muoxidation nemureduction.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): chirongwa chacho chekuverenga.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): Seger formula mumavhiki 5, 6 ne 8.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): kuverenga glaze kwevadzidzisi vezvikoro muTaiwan.
- Glendale Community College, ART 195 course outline: unity formula mumavhiki 5 kusvika 7 kubva pa 15.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: analysis ye福島長石 mu raibhurari yeGlazecalc.
- IUPAC, standard atomic weights, sezvinoshandiswa nekemisitiri yeGlazecalc.
