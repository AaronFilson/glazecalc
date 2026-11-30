---
title: Şir hesablamasının tədrisi
lead: Materiallardan və üçoxlu sınaq lövhələrindən tutmuş hər iki istiqamətdə hesablanan vahid formula və şir qüsurlarına qədər sinif və ya tədris qrupu üçün 6 məşğələ; hər biri işlənmiş nümunə, Glazecalc-da addımlar, çap üçün iş vərəqi və yoxlama sualları ilə.
---

## Bu dəst haqqında {#about}

Bu dəst şir hesablamasını öyrədən hər kəs üçündür: məktəb, emalatxana dərsi, işləyən dulusçulardan ibarət tədris qrupu və ya tək öyrənən dulusçu. Altı məşğələdən ibarətdir və hər birinin məqsədləri, hazırlıq siyahısı, real materiallarla işlənmiş nümunəsi, Glazecalc-da necə ediləcəyi, iş vərəqi və yoxlama sualları var.

Məşğələlərin ardıcıllığı dərc olunmuş bir tədris qrupunu izləyir: 2015-ci ildə 12 gənc dulusçu üçün altı məşğələ keçirib tədqiqat hesabatında dərc edən Yaponiyadakı İbaraki Prefekturası Sənaye Texnologiyaları Mərkəzinin 陶磁器釉薬技術研究会 (keramika şiri tədris qrupu). Kasama Keramika Sənəti Kollecindəki davam kursu oksidləşmə və reduksiyada bişirilən 42, 90 və 78 şirdən ibarət üç lövhə tapşırığı verib. **Glazecalc-ın mərkəz və ya kollec ilə əlaqəsi yoxdur.** Biz onların dərc olunmuş proqramının ardıcıllığını izləyirik və aşağıda istinad edirik; buradakı mətn, nümunələr və iş vərəqləri özümüzünkündür. Başqa ölkələrdəki kurslar da eyni addımları demək olar ki, eyni ardıcıllıqla öyrədir: Türkiyədə Bilecik Şeyh Edebali Universitetinin SCT305 kursu, ABŞ-da Glendale Community College-in ART 195 kursu, Almaniyada Reynland-Pfalts keramika məktəbləri proqramı və Tayvanda müəllimlər üçün 李堅萍-in 2006-cı il məqaləsi.

Table: Altı məşğələ
Label: Altı məşğələ

| Məşğələ | Mövzu                                                              | Glazecalc-da                      |
| ------- | ------------------------------------------------------------------ | --------------------------------- |
| 1       | Materiallar, nə iş görürlər, üçoxlu sınaq lövhələri                | Materiallar, Qarışıqlar (üçoxlu)  |
| 2       | Kimya: elementlər, formullar, mollar                               | Materialın səhifəsi               |
| 3       | Vahid formulun oxunması, silisium dioksid–alüminium oksid diaqramı | Resept səhifəsi, Stull diaqramı   |
| 4       | Reseptdən vahid formula                                            | Vahid formulun hesablanma qaydası |
| 5       | Vahid formuldan reseptə                                            | Hədəfə görə həll et               |
| 6       | Gil kütləsi və şir qüsurları                                       | Hədlər, Müqayisə et               |

### Necə istifadə etməli

- Hər məşğələ təxminən 2 saat çəkir. 4 və 5-ci məşğələlər üçün kalkulyatorlar və hər cütlük üçün Glazecalc açılmış kompüter və ya telefon lazımdır.
- İşlənmiş nümunələrdə Yaponiyada satılan materiallar və Glazecalc-ın standart kitabxanasındakı rəqəmlər işlədilir: 福島長石 (Fukushima çöl şpatı), təbaşir (石灰石, kalsium karbonat), kaolin və silisium dioksid (珪石). Öz təchizatçınızın analizi varsa onu işlədin: onu [Materiallar səhifəsində](/material) əlavə edin — rəqəmlər dəyişir, amma üsul dəyişmir.
- Bişirmə nominal {{2282 °F; 1250 °C}} olan SK 8-dir. Sinfinizin bişirdiyi konusa uyğunlaşdırın; [SK konuslarına bişirmə](/guides/firing#sk-cones) SK nömrələrini izah edir.
- İş vərəqini və ya lövhə xəritəsini çap etmək üçün bu səhifəni brauzerdən çap edin. Reseptləri, qarışıqları və qeydləri saxlamaq üçün pulsuz hesab lazımdır.

> [!WARNING]
> 1, 3 və 6-cı məşğələlər laboratoriya işidir: quru materialları çəkmək və bişirmək. Hər kəs material çəkməzdən əvvəl [Ən vacib vərdişlər](/guides/safe-mixing#habits) bölməsini oxusun. Quru şir tozu əsas təhlükədir.

## Məşğələ 1: Materiallar və üçoxlu sınaq lövhələri {#materials}

> [!WARNING]
> Quru materialları yavaşca çəkin, yaş üsulla təmizləyin və tozlar quru olduğu müddətdə üzə kip oturan respirator taxın. Əvvəlcə [Əsas təhlükə: toz](/guides/safe-mixing#the-main-hazard) və [Respiratorlar](/guides/safe-mixing#respirators) bölmələrini oxuyun.

### Məqsədlər

- Şirdəki üç işi adlandırın: şüşəəmələgətirən, əridici və stabilizator.
- 4 ümumi materialı gətirdikləri oksidlərə görə ayırın.
- Üçoxlu qarışıq sınağı qurun və onun lövhələrini xəritə kimi oxuyun.

### Hazırlıq

- Hərəsindən bir kisə 福島長石, təbaşir, kaolin və silisium dioksid, yaxud sinfinizdə olan materiallar.
- Çap olunmuş aşağıdakı [üçoxlu lövhə xəritəsi](#tile-maps) və hər üçbucaq üçün tələbə başına 21 sınaq lövhəsi.
- Varsa, əldən-ələ ötürmək üçün əvvəlki üçoxlu sınaqdan bişmiş lövhələr.

### İşlənmiş nümunə

Glazecalc-ın kitabxanasından hər materialın analizi onun bişirmədən sonra qoyduğu oksidləri verir. Közərtmə itkisi (LOI) yanıb gedən hissədir.

Table: Dörd material və gətirdikləri (kitabxanadan çəki üzrə faiz)
Label: Dörd material

| Material                | SiO₂ | Al₂O₃ |   K₂O | Na₂O |   CaO |   LOI | İşi                                                  |
| ----------------------- | ---: | ----: | ----: | ---: | ----: | ----: | ---------------------------------------------------- |
| 福島長石 (çöl şpatı)    | 65,4 | 19,53 | 10,76 | 3,77 |  0,49 |  0,18 | Öz alüminium oksidi və silisium dioksidi ilə əridici |
| Təbaşir (石灰石)        |    – |     – |     – |    – | 56,03 | 43,97 | Əridici (kalsium)                                    |
| EPK Kaolin              | 45,7 |  37,4 |  0,33 | 0,06 |  0,18 |  13,9 | Stabilizator: əsas alüminium oksid                   |
| Silisium dioksid (珪石) |  100 |     – |     – |    – |     – |     – | Şüşəəmələgətirən                                     |

Çöl şpatı təkbaşına SK 8-də qatı şüşəyə əriyir; təbaşir təkbaşına ərimir; silisium dioksid təkbaşına ərimir. Qarışdırıldıqda isə təkbaşına olduğundan qat-qat yaxşı əriyirlər. Üçoxlu qarışıq bunun harada baş verdiyini göstərir: aşağıdakı lövhə xəritəsi hər lövhədə 10% kaolin olmaqla üçünü ~20%-lik addımlarla (90-dan 18) dəyişir.

::shops

### Glazecalc-da

1. Hər materialı [Materiallar səhifəsində](/material) və ya onun ictimai səhifəsində, məsələn [Fukushima Feldspar](/materials/fukushima-feldspar) səhifəsində açın. Hansı oksidləri gətirdiyini qeyd edin.
2. Üç resept yaradın: 福島長石 90 və kaolin 10, təbaşir 90 və kaolin 10, silisium dioksid 90 və kaolin 10. [Qarışıqlar](/blends) səhifəsində **Üçoxlu (3 resept)** və 6 sıra seçin: aşağıdakı xəritə ilə eyni 21 lövhə.
3. Hər lövhə üçün partiyanı seçin və çəkiləcək miqdarları **Çap et** ilə çıxarın. Bişirmədən sonra bəyəndiyiniz lövhələri lövhələrin sxemindən resept kimi saxlayın.

### İş vərəqi

Table: İş vərəqi 1: hər material nə gətirir
Label: İş vərəqi 1

| Material         | Gətirdiyi oksidlər | Şüşəəmələgətirən, əridici, yoxsa stabilizator? | LOI (%) |
| ---------------- | ------------------ | ---------------------------------------------- | ------- |
| 福島長石         |                    |                                                |         |
| Təbaşir          |                    |                                                |         |
| Kaolin           |                    |                                                |         |
| Silisium dioksid |                    |                                                |         |

### Yoxlama

- Alüminium oksidin böyük hissəsini hansı material gətirir və şirə o niyə lazımdır?
- Üçbucağın təbaşir küncü niyə təkbaşına ərimir?
- Üçbucağın harasında lövhələriniz ən yaxşı əridi və bu hansı küncə ən yaxın idi?

## Məşğələ 2: Sizə lazım olan kimya {#chemistry}

### Məqsədlər

- Kimyəvi formulu oxuyun: SiO₂, CaO, Al₂O₃, CaCO₃.
- Atom çəkilərindən molyar kütləni hesablayın.
- Qramları mollara və əksinə çevirin.

### Hazırlıq

- Hər tələbə üçün dövri cədvəl və kalkulyatorlar.
- Aşağıdakı cədvəldəki atom çəkiləri (Glazecalc-ın işlətdiyi kimi IUPAC-ın standart qiymətləri).

### İşlənmiş nümunə

Table: Burada istifadə olunan atom çəkiləri (g/mol)
Label: Atom çəkiləri

| Element   | Simvol | Atom çəkisi |
| --------- | ------ | ----------: |
| Oksigen   | O      |      15,999 |
| Karbon    | C      |      12,011 |
| Natrium   | Na     |       22,99 |
| Alüminium | Al     |      26,982 |
| Silisium  | Si     |      28,085 |
| Kalium    | K      |      39,098 |
| Kalsium   | Ca     |      40,078 |

Formul atomları sayır. SiO₂ bir silisium və iki oksigendir, ona görə onun bir molu 28,085 + 2 × 15,999 = 60,083 g çəkir. Al₂O₃ 2 × 26,982 + 3 × 15,999 = 101,961 g edir. CaO 56,077 g, təbaşir — CaCO₃ isə 100,086 g-dır; Glazecalc-ın kitabxanası onu 100,08-ə yuvarlaqlaşdırır.

**Mol** onikilik kimi bir saydır: nə olmalarından asılı olmayaraq eyni sayda molekul. Mollar qram ÷ molyar kütlədir:

- 25 g silisium dioksid 25 ÷ 60,083 = 0,416 mol SiO₂-dir.
- 20 g təbaşir 20 ÷ 100,08 = 0,200 moldur. Kürədə o, karbon qazını (CO₂, 44,009 g/mol) itirir və 0,200 × 56,077 = 11,2 g çəkən 0,200 mol CaO qoyur. Bu itki onun LOI-sidir: 43,97%.

### Glazecalc-da

1. [Whiting](/materials/whiting) və [Silica](/materials/silica) səhifələrini açın: hər səhifə formulu və onun çəkilərini verir.
2. Səhifəyə qarşı bir molyar kütləni əl ilə yoxlayın.

### İş vərəqi

Table: İş vərəqi 2: molyar kütlə və mollar
Label: İş vərəqi 2

| Oksid və ya material | Formul | Molyar kütlə (g/mol) | Qram | Mol |
| -------------------- | ------ | -------------------- | ---- | --- |
| Silisium dioksid     | SiO₂   |                      | 30   |     |
| Alüminium oksid      | Al₂O₃  |                      | 10   |     |
| Kalsium oksid        | CaO    |                      | 5    |     |
| Təbaşir              | CaCO₃  |                      | 15   |     |

### Yoxlama

- Bir mol SiO₂ neçə qram çəkir və bu necə hesablanır?
- 20 g təbaşir niyə bişmiş şirdə 20 g-dan az qoyur?
- Niyə oksidləri qramla deyil, molla müqayisə edirik?

## Məşğələ 3: Vahid formulun oxunması {#reading-the-formula}

> [!WARNING]
> Şiri rəngləndirmək rəngləndiriciləri çəkmək deməkdir, onların bəziləri baza materiallarından daha çox diqqət tələb edir. Əvvəlcə [Ən çox diqqət tələb edən materiallar](/guides/safe-mixing#materials) bölməsini oxuyun.

### Məqsədlər

- Vahid formulun (ゼーゲル式, Zeger formulu) üç sütununu oxuyun: əridicilər, stabilizator, şüşəəmələgətirən.
- Silisium dioksid–alüminium oksid diaqramında şiri tapın və diaqramın sizə nə deyə bilib, nə deyə bilməyəcəyini bilin.
- Hazır şiri addımlarla rəngləndirin və qeyd edin.

### Hazırlıq

- Aşağıdakı vahid formul, böyük şəkildə yazılmış.
- Hazır şəffaf şir və qırmızı dəmir oksid (弁柄) kimi rəngləndirici.

### İşlənmiş nümunə

4-cü məşğələnin şiri — 福島長石 45, təbaşir 20, kaolin 10 və silisium dioksid 25 — bu vahid formula malikdir (Glazecalc-ın yuvarlaqlaşdırılmış rəqəmləri):

Table: Üç sütunda vahid formul
Label: Vahid formul

| Əridicilər (RO, R₂O) | Stabilizator (R₂O₃) | Şüşəəmələgətirən (RO₂) |
| -------------------- | ------------------- | ---------------------- |
| K₂O 0,18             | Al₂O₃ 0,43          | SiO₂ 3,45              |
| Na₂O 0,10            |                     |                        |
| CaO 0,72             |                     |                        |

- Əridicilər 1-ə tamamlanır: bu, formulun qaydasıdır. Hər digər rəqəm hər mol əridiciyə düşən moldur.
- Silisium dioksidin alüminium oksidə nisbəti 3,45 ÷ 0,43, təxminən 8-dir: tipik parlaq şir.
- Əksər Yapon əhəng şirlərində (石灰釉) olduğu kimi, əridicinin böyük hissəsi kalsiumdur.

Üfüqi olaraq silisium dioksidi və şaquli olaraq alüminium oksidi göstərən diaqram hər şiri bir nöqtə kimi yerləşdirir. Segerin sınaqları və Stull-un 1912-ci il diaqramı bu növdəndir və 釉性状図 sinfin öz bişmiş lövhələrini onun üzərində xəritələşdirir. Glazecalc-ın resept səhifəsi Stull diaqramını çəkir və bu şir onun parlaq sahəsində yerləşir. Stull-un sahələri onun öz əridicilərindən və bişirməsindən gəlir: proqnoz deyil, bələdçidir. Aşağıdakı [lövhə şəbəkəsi](#tile-maps) sinfə öz bişirməsində öz diaqramını çəkməyə imkan verir.

::stull-chart

Reseptini bilmədiyiniz hazır şiri rəngləndirmək üçün Glazecalc onun formulunu hesablaya bilməz. Bunun əvəzinə rəngləndiricini 100-ün üstünə əlavə edin: 100 g quru şirə 1, 2 və 3 g dəmir oksid, hər biri bir lövhə olmaqla oksidləşmədə və reduksiyada bişirilir.

### Glazecalc-da

1. [Resept səhifəsində](/recipe) yuxarıdakı resepti daxil edin və onun **Vahid formul** və **Stull diaqramı** bölmələrini oxuyun.
2. Silisium dioksidi 25-dən 35-ə dəyişin və nöqtənin sağa necə hərəkət etdiyini izləyin.
3. Resepti əlinizdə olan baza üçün rəngləndiricini əlavə kimi qoyun və onu addımlamaq üçün [Qarışıqlar](/blends) səhifəsində xətti qarışıq sınağından istifadə edin.

### İş vərəqi

Table: İş vərəqi 3: hazır şirdə rəngləndirici
Label: İş vərəqi 3

| Lövhə | Rəngləndirici (100 g-a düşən g) | Oksidləşmə: necə görünür | Reduksiya: necə görünür |
| ----- | ------------------------------- | ------------------------ | ----------------------- |
| 1     | 0                               |                          |                         |
| 2     | 1                               |                          |                         |
| 3     | 2                               |                          |                         |
| 4     | 3                               |                          |                         |

### Yoxlama

- Vahid formulda hansı sütun 1-ə tamamlanır?
- Bu şirin silisium dioksid / alüminium oksid nisbəti nə qədərdir və bu nə göstərir?
- Diaqramın parlaq sahəsində olan nöqtə niyə sizin kürənizdə yenə də mat lövhə verə bilər?

## Məşğələ 4: Reseptdən vahid formula {#recipe-to-formula}

### Məqsədlər

- Reseptdən əl ilə vahid formul hesablayın.
- Onu Glazecalc-ın öz hesablaması ilə yoxlayın.

### Hazırlıq

- İş vərəqi 4, 1-ci məşğələdən dörd analiz və kalkulyatorlar.

### İşlənmiş nümunə

Resept: 福島長石 45, təbaşir 20, EPK kaolin 10, silisium dioksid 25. Hər miqdarı qram kimi götürün. Hər material üçün qram × oksidin faizi ÷ 100 ÷ molyar kütləsi onun molunu verir. Cədvəl əsas oksidləri verir; Glazecalc iz miqdarlarını da sayır (kaolinin dəmiri və titanı, çöl şpatının maqneziumu).

Table: Partiyada hər oksidin molları (100 g)
Label: Partiyadakı mollar

| Material         | Qram |    K₂O |   Na₂O |    CaO |  Al₂O₃ |   SiO₂ |
| ---------------- | ---: | -----: | -----: | -----: | -----: | -----: |
| 福島長石         |   45 | 0,0514 | 0,0274 | 0,0039 | 0,0862 | 0,4898 |
| Təbaşir          |   20 |      – |      – | 0,1998 |      – |      – |
| Kaolin           |   10 | 0,0004 | 0,0001 | 0,0003 | 0,0367 | 0,0761 |
| Silisium dioksid |   25 |      – |      – |      – |      – | 0,4161 |
| Cəmi             |  100 | 0,0518 | 0,0275 | 0,2041 | 0,1229 | 0,9820 |

Əridicilər 0,0518 + 0,0275 + 0,2041 + 0,0014 (maqnezium oksid) = 0,2847 mol edir. Hər cəmi buna bölün:

- K₂O 0,0518 ÷ 0,2847 = 0,18; Na₂O 0,10; CaO 0,72.
- Al₂O₃ 0,1229 ÷ 0,2847 = 0,43.
- SiO₂ 0,9820 ÷ 0,2847 = 3,45.

Bu, 3-cü məşğələnin formuludur.

### Glazecalc-da

1. Resepti [resept səhifəsində](/recipe) daxil edin.
2. **Vahid formulun hesablanma qaydası** bölməsini açın. O, bu addımları bu reseptin rəqəmləri ilə göstərir: qramlar, hər materialdakı hər oksidin molları, cəmlər və əridicilərə bölmə.
3. Hər sətri iş vərəqinizlə müqayisə edin. Sonra bir miqdarı dəyişin və yalnız onun dəyişdirdiyi sütunu hesablayın.

### İş vərəqi

Table: İş vərəqi 4: reseptdən vahid formula
Label: İş vərəqi 4

| Material     | Qram | K₂O | Na₂O | CaO | Al₂O₃ | SiO₂ |
| ------------ | ---- | --- | ---- | --- | ----- | ---- |
|              |      |     |      |     |       |      |
|              |      |     |      |     |       |      |
|              |      |     |      |     |       |      |
|              |      |     |      |     |       |      |
| Cəmi         |      |     |      |     |       |      |
| ÷ əridicilər |      |     |      |     |       |      |

### Yoxlama

- İstənilən partiya ölçüsü niyə eyni vahid formulu verir?
- Kaolin hansı oksidləri gətirir və burada onlardan hansı ən vacibdir?
- Təbaşirin LOI-si niyə formuldan kənarda saxlanılır?

## Məşğələ 5: Vahid formuldan reseptə {#formula-to-recipe}

### Məqsədlər

- Hədəf formul üçün materiallar seçin və hər birindən nə qədər lazım olduğunu hesablayın.
- Hədəfə görə həll et alətindən istifadə edin və nə qədər yaxınlaşdığını deyin.

### Hazırlıq

- Aşağıdakı hədəf, iş vərəqi 5 və kalkulyatorlar; hesabı olan Glazecalc.

### İşlənmiş nümunə

Hədəf: 0,2 K₂O, 0,1 Na₂O, 0,7 CaO, 0,4 Al₂O₃ və 4,0 SiO₂. Materialları bu ardıcıllıqla götürün, hər birini yalnız onun gətirə biləcəyi oksid üçün:

1. **Kalium və natrium üçün çöl şpatı.** Bir vahid 福島長石 (536,8 g, bir mol əridici saxlayan çəki) 0,94 mol K₂O və Na₂O gətirir. Hədəfə 0,3 lazımdır, ona görə 0,3 ÷ 0,94 = 0,319 vahid: 171,4 g. O həmçinin 0,015 CaO, 0,328 Al₂O₃ və 1,865 SiO₂ gətirir.
2. **Qalan kalsium üçün təbaşir.** 0,7 − 0,015 = 0,685 mol × 100,08 = 68,6 g.
3. **Qalan alüminium oksid üçün kaolin.** 0,4 − 0,328 = 0,072 mol. EPK kaolin 272,6 g-da bir mol Al₂O₃ saxlayır, ona görə 19,6 g, bu da 0,149 SiO₂ gətirir.
4. **Qalanı üçün silisium dioksid.** 4,0 − 1,865 − 0,149 = 1,986 mol × 60,083 = 119,3 g.

Partiya 378,9 g-dır. Faizlə: 福島長石 45,2, təbaşir 18,1, kaolin 5,2, silisium dioksid 31,5. Çöl şpatı kaliumun natriuma nisbətini təyin edir, ona görə resept 0,195 K₂O və 0,104 Na₂O verir: hədəfə yaxın, tam üstündə deyil.

### Glazecalc-da

1. [Hədəfə görə həll et](/solve) səhifəsini açın, **Vahid formul** seçin və hədəfi yazın.
2. **Materiallar** altında ona 福島長石, təbaşir, EPK kaolin və silisium dioksid verin və **Həll et** seçin.
3. O, 福島長石 44,9, təbaşir 18,2, kaolin 5,6 və silisium dioksid 31,3 və hər oksidin nə qədər yaxınlaşdığını göstərən cədvəl verir. Bunu əl işinizlə müqayisə edin: həll edici hər izi sayır və dörd materialın imkan verdiyi ən yaxşı uyğunluğu tapır.
4. **Yeni resept kimi aç** seçin və onu resept səhifəsində yoxlayın.

### İş vərəqi

Table: İş vərəqi 5: hədəfdən reseptə
Label: İş vərəqi 5

| Addım | Material | Hansı oksid üçün | Lazım olan mollar | Qram | Həmçinin gətirir |
| ----- | -------- | ---------------- | ----------------- | ---- | ---------------- |
| 1     |          |                  |                   |      |                  |
| 2     |          |                  |                   |      |                  |
| 3     |          |                  |                   |      |                  |
| 4     |          |                  |                   |      |                  |

### Yoxlama

- Niyə əvvəlcə çöl şpatı hesablanır?
- Bu dörd material niyə düz 0,2 K₂O və 0,1 Na₂O verə bilmir?
- Maqnezium oksid əlavə etmək üçün materiallara nə əlavə edərdiniz?

## Məşğələ 6: Gil kütləsi və şir qüsurları {#body-and-defects}

> [!WARNING]
> Bişmiş şir yeməyə və içkiyə metallar buraxa bilər və bunu edərkən mükəmməl görünə bilər. Bariumu yüksək və ya misli şirlər, eləcə də tərkibində qurğuşun olan istənilən şir metal buraxa bilər. Yalnız bişmiş qabın laboratoriya miqrasiya sınağı onun nə buraxdığını göstərir; heç bir hesablama bunu edə bilməz. [Qida təhlükəsizliyi](/guides/glazing-basics#food-safety) və [Ən çox diqqət tələb edən materiallar](/guides/safe-mixing#materials) bölmələrini oxuyun.

### Məqsədlər

- Gil kütləsinin yığılmasını və su hopdurmasını ölçün.
- Ümumi qüsurları, onların adi səbəblərini və ilk həll yolunu adlandırın.
- Hansı qüsurların məmulatı təhlükəli etdiyini bilin.

### Hazırlıq

- Yaş ikən aralarında 100 mm məsafə işarələnmiş, bişmiş və bişməmiş gil kütlənizdən sınaq çubuqları.
- Varsa, qüsurlu lövhələr: krazinq, şirin yığılıb qalması, iynə deşikləri, axma.

### İşlənmiş nümunə

- **Yığılma**: (işarələnmiş uzunluq − bişmiş uzunluq) ÷ işarələnmiş uzunluq × 100. Bişirmədən sonra 88 mm ölçülən 100 mm-lik işarələr: 12% yığılma.
- **Su hopdurma**: (islatmadan sonrakı çəki − quru çəki) ÷ quru çəki × 100. İslatmadan sonra 50,6 g çəkən 50,0 g-lıq bişmiş çubuq: 1,2%.

Table: Vahid formulda qüsurlar, səbəblər və sınanacaq ilk həll yolu
Label: Qüsurlar

| Qüsur                 | Adi səbəb                              | Sınanacaq ilk həll yolu                                    |
| --------------------- | -------------------------------------- | ---------------------------------------------------------- |
| Krazinq               | Şir gil kütləsindən daha çox yığılır   | Daha az K₂O və Na₂O; daha çox kalsium, maqnezium və ya bor |
| Şirin qopub tökülməsi | Şir gil kütləsindən qat-qat az yığılır | Daha çox K₂O və Na₂O                                       |
| Axma                  | Çox az alüminium oksid və ya çox qalın | Daha çox alüminium oksid; daha nazik qat                   |
| Şirin yığılıb qalması | Tozlu biskvit və ya çatlamış qalın qat | Biskviti təmizləyin; daha nazik qat                        |
| İynə deşikləri        | Bağlanmayan qaz qabarcığı              | Bişirmənin zirvəsində saxlama; daha nazik qat              |

[Şir və gil uyğunluğu və qüsurlar](/guides/glazing-basics#fit-and-defects) krazinq üçün buzlu su sınağı ilə birlikdə hər birini izah edir. Krazinqli və ya şiri qopub tökülən məmulatları yemək və ya içki üçün istifadə etməyin.

::food-limits

### Glazecalc-da

1. [Resept səhifəsində](/recipe) öz şiriniz üçün **Hədlər** panelini və hesablanmış genişlənməsini oxuyun.
2. Resepti kopyalayın, bir qədər çöl şpatını təbaşirlə əvəz edin və ikisini müqayisə edin: genişlənmə hansı tərəfə getdi?

### İş vərəqi

Table: İş vərəqi 6: gil kütləsi
Label: İş vərəqi 6

| Çubuq | İşarələnmiş uzunluq (mm) | Bişmiş uzunluq (mm) | Yığılma (%) | Quru çəki (g) | İsladılmış çəki (g) | Hopdurma (%) |
| ----- | ------------------------ | ------------------- | ----------- | ------------- | ------------------- | ------------ |
| 1     | 100                      |                     |             |               |                     |              |
| 2     | 100                      |                     |             |               |                     |              |

### Yoxlama

- Hansı qüsur gil kütləsindən daha çox yığılan şirdən yaranır və ilk həll yolu nədir?
- Şiri qopub tökülən məmulat niyə heç vaxt qida üçün işlədilməməlidir?
- Hesablama sizə şirin qida üçün təhlükəsiz olduğunu deyə bilərmi? Nə deyə bilər?

## Çap üçün lövhə xəritələri {#tile-maps}

### Üçoxlu xəritə: 42 şir

6 sıralı Qarışıqlar düzülüşündən 21 lövhəlik iki üçbucaq: lövhə 1 yuxarıda (çöl şpatı), alt sıra solda təbaşirdən sağda silisium dioksidə qədər. Üçbucaq II hər 100 g-ın üstünə 1 g qırmızı dəmir oksid artırılmış üçbucaq I-dir ki, reduksiyada seladona (青磁) doğru çevrilir. Oksidləşmə və reduksiyada bişirildikdə bu, 84 lövhə edir. Miqdarlar 100 g-a düşən qramlardır.

Table: Üçoxlu xəritə: hər lövhədə 10 kaolin ilə 福島長石, təbaşir və silisium dioksid
Label: Üçoxlu xəritə

| Lövhə (I) | Lövhə (II) | 福島長石 | Təbaşir | Silisium dioksid | Kaolin | I oks | I red | II oks | II red |
| --------- | ---------- | -------: | ------: | ---------------: | -----: | ----- | ----- | ------ | ------ |
| 1         | 22         |       90 |       0 |                0 |     10 |       |       |        |        |
| 2         | 23         |       72 |      18 |                0 |     10 |       |       |        |        |
| 3         | 24         |       72 |       0 |               18 |     10 |       |       |        |        |
| 4         | 25         |       54 |      36 |                0 |     10 |       |       |        |        |
| 5         | 26         |       54 |      18 |               18 |     10 |       |       |        |        |
| 6         | 27         |       54 |       0 |               36 |     10 |       |       |        |        |
| 7         | 28         |       36 |      54 |                0 |     10 |       |       |        |        |
| 8         | 29         |       36 |      36 |               18 |     10 |       |       |        |        |
| 9         | 30         |       36 |      18 |               36 |     10 |       |       |        |        |
| 10        | 31         |       36 |       0 |               54 |     10 |       |       |        |        |
| 11        | 32         |       18 |      72 |                0 |     10 |       |       |        |        |
| 12        | 33         |       18 |      54 |               18 |     10 |       |       |        |        |
| 13        | 34         |       18 |      36 |               36 |     10 |       |       |        |        |
| 14        | 35         |       18 |      18 |               54 |     10 |       |       |        |        |
| 15        | 36         |       18 |       0 |               72 |     10 |       |       |        |        |
| 16        | 37         |        0 |      90 |                0 |     10 |       |       |        |        |
| 17        | 38         |        0 |      72 |               18 |     10 |       |       |        |        |
| 18        | 39         |        0 |      54 |               36 |     10 |       |       |        |        |
| 19        | 40         |        0 |      36 |               54 |     10 |       |       |        |        |
| 20        | 41         |        0 |      18 |               72 |     10 |       |       |        |        |
| 21        | 42         |        0 |       0 |               90 |     10 |       |       |        |        |

### Zeger şəbəkəsi: 24 şir

Hər lövhədə 福島長石 və təbaşirdən eyni əridicilər — 0,2 KNaO və 0,8 CaO var. Alüminium oksid şəbəkə boyunca aşağıya doğru artır, silisium dioksid isə soldan sağa artır. Reseptlər 5-ci məşğələnin üsulu ilə hesablanıb; hər birinin Glazecalc vahid formulu alüminium oksidinin 0,01 və silisium dioksidinin 0,06 daxilindədir. Hər lövhəni silisium dioksidin alüminium oksidə qarşı diaqramında işarələyin və öz sahələrinizi çəkin: mat, parlaq, az bişmiş, axan.

Table: Zeger şəbəkəsi: 0,2 KNaO, 0,8 CaO, çəki üzrə faiz
Label: Zeger şəbəkəsi

| Lövhə | Al₂O₃ | SiO₂ | 福島長石 | Təbaşir | Kaolin | Silisium dioksid | Oksidləşmə | Reduksiya |
| ----- | ----: | ---: | -------: | ------: | -----: | ---------------: | ---------- | --------- |
| 1     |  0,25 |  2,0 |     46,9 |    32,5 |    3,5 |             17,1 |            |           |
| 2     |  0,25 |  2,5 |     41,8 |    28,9 |    3,1 |             26,2 |            |           |
| 3     |  0,25 |  3,0 |     37,6 |    26,1 |    2,8 |             33,5 |            |           |
| 4     |  0,25 |  3,5 |     34,3 |    23,7 |    2,5 |             39,5 |            |           |
| 5     |  0,25 |  4,0 |     31,4 |    21,7 |    2,3 |             44,5 |            |           |
| 6     |  0,25 |  4,5 |     29,0 |    20,1 |    2,2 |             48,7 |            |           |
| 7     |  0,35 |  2,0 |     44,3 |    30,6 |   13,9 |             11,3 |            |           |
| 8     |  0,35 |  2,5 |     39,6 |    27,4 |   12,4 |             20,5 |            |           |
| 9     |  0,35 |  3,0 |     35,9 |    24,8 |   11,2 |             28,0 |            |           |
| 10    |  0,35 |  3,5 |     32,8 |    22,7 |   10,3 |             34,2 |            |           |
| 11    |  0,35 |  4,0 |     30,2 |    20,9 |    9,5 |             39,5 |            |           |
| 12    |  0,35 |  4,5 |     28,0 |    19,4 |    8,8 |             43,9 |            |           |
| 13    |  0,45 |  2,0 |     41,9 |    29,0 |   23,1 |              6,1 |            |           |
| 14    |  0,45 |  2,5 |     37,7 |    26,1 |   20,8 |             15,4 |            |           |
| 15    |  0,45 |  3,0 |     34,3 |    23,7 |   18,9 |             23,0 |            |           |
| 16    |  0,45 |  3,5 |     31,5 |    21,8 |   17,4 |             29,4 |            |           |
| 17    |  0,45 |  4,0 |     29,1 |    20,1 |   16,0 |             34,8 |            |           |
| 18    |  0,45 |  4,5 |     27,0 |    18,7 |   14,9 |             39,4 |            |           |
| 19    |  0,55 |  2,0 |     39,7 |    27,5 |   31,4 |              1,5 |            |           |
| 20    |  0,55 |  2,5 |     35,9 |    24,9 |   28,4 |             10,8 |            |           |
| 21    |  0,55 |  3,0 |     32,8 |    22,7 |   26,0 |             18,5 |            |           |
| 22    |  0,55 |  3,5 |     30,2 |    20,9 |   23,9 |             25,0 |            |           |
| 23    |  0,55 |  4,0 |     28,0 |    19,4 |   22,1 |             30,5 |            |           |
| 24    |  0,55 |  4,5 |     26,1 |    18,1 |   20,6 |             35,3 |            |           |

Glazecalc-ın Qarışıqlar bölməsi bu şəbəkəni deyil, 3-dən 66-ya qədər lövhəlik üçbucaqlar və kvadratlar yaradır; istənilən lövhəni [resept səhifəsində](/recipe) resept kimi açın və onun partiya siyahısını oradan çap edin.

## Mənbələr {#sources}

- 吉田博和, 吉田彩美, 寺門秀人, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/research/h27/vol44_26.pdf), 茨城県工業技術センター研究報告 第44号 (2015): altı məşğələ.
- 茨城県工業技術センター, [陶磁器釉薬技術研究会](https://www.itic.pref.ibaraki.jp/publication/doc/result/h27/H27_3-21.pdf), 平成27年 成果集: məşğələlərin tarixləri və mövzuları.
- 茨城県産業技術イノベーションセンター, [陶磁器用釉薬に関する研修](https://www.itic.pref.ibaraki.jp/publication/doc/result/r1/R1_4-05.pdf), 令和元年 成果集: davam kursunun oksidləşmə və reduksiyada 42, 90 və 78 şir tapşırıqları.
- 岡部弘文, [釉薬計算プログラムの開発](https://www.itic.pref.ibaraki.jp/publication/doc/research/h16/vol33-20.pdf), 茨城県工業技術センター研究報告 vol33 (2005): mərkəzin öz hesablama proqramı.
- Bilecik Şeyh Edebali University, [SCT305 course information](https://ebs.bilecik.edu.tr/pdf/dersbilgigetir/333775): 5, 6 və 8-ci həftələrdə Zeger formulu.
- 李堅萍, [國立臺北教育大學學報 19(2), 2006, pp. 51–68](https://jepr.ntue.edu.tw/var/file/63/1063/img/1141/19-2-18.pdf): Tayvanda məktəb müəllimləri üçün şir hesablanması.
- Glendale Community College, ART 195 course outline: 15 həftədən 5–7-ci həftələrdə vahid formul.
- Ministerium für Bildung Rheinland-Pfalz, Lehrplan Fachschule Keramikgestaltung (2003), Lernmodul 6, Glasuren.
- 佐賀県陶磁器原料株式会社, 釉薬原料の化学分析表: Glazecalc-ın kitabxanasındakı 福島長石 analizi.
- IUPAC, Glazecalc-ın kimyasının istifadə etdiyi standart atom çəkiləri.
