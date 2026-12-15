---
title: Masy ceramiczne, spiekanie i dopasowanie szkliwa
lead: Jak skurcz gliny, nasiąkliwość, inwersja kwarcu i chemia ciemnych glin decydują o tym, czy kubek przesiąka, czy pokrywka pasuje i czy szkliwo ulega pęknięciom włoskowatym lub odpryskiwaniu.
---

## Dlaczego glina i szkliwo tworzą jeden układ {#one-system}

> [!NOTE]
> Przed oddaniem naczyń stołowych do użytku zawsze należy przetestować własny worek gliny, program wypału i porcję szkliwa. Karty techniczne (TDS) publikowane przez producentów zawierają typowe wartości z prób, a naturalne gliny różnią się od partii do partii.

Gotowe naczynie nie jest szkliwem leżącym biernie na cegle. Podczas wypału stopione szkliwo rozpuszcza krzemionkę i tlenek glinu z czerepu, tworząc **warstwę pośrednią**. Podczas chłodzenia szkliwo krzepnie i kurczy się razem z czerepem – podczas gdy wolna krzemionka krystaliczna (kwarc) w glinie ulega gwałtownym skokom objętości. Zmiana masy ceramicznej często zmienia dopasowanie, rozlewność i barwę szkliwa, nawet jeśli jego receptura jest identyczna.

## Skurcz, suszenie i wymiary pokrywek {#shrinkage-and-sizing}

Glina kurczy się dwukrotnie: najpierw gdy woda odparowuje spomiędzy cząstek (**skurcz suszenia**), a następnie gdy topniki topią się i ściągają cząstki w piecu (**skurcz wypalania**). **Skurcz całkowity** to bezpośrednia procentowa zmiana wymiaru od stanu mokrego do wypalonego:

- **Wymiar mokry z docelowego wymiaru wypalonego:** `mokry = wypalony / (1 - skurczCałkowity / 100)`
- **Wymiar wypalony ze zmierzonego wymiaru mokrego:** `wypalony = mokry * (1 - skurczCałkowity / 100)`

Warto zwrócić uwagę na częstą pułapkę: dodanie 12 % do docelowych 10 cm daje 11,2 cm, co po 12 % skurczu wypala się do **9,86 cm** – za mało. Podzielenie przez `1 - 0,12 = 0,88` daje **11,36 cm**, które po wypale dają dokładne **10,00 cm**.

W przypadku **pojemników z pokrywką i czajników** należy zmierzyć wewnętrzną średnicę wrębu i dodać niewielki luz po wypale (zwykle 2–3 mm), aby szkliwo nie skleiło pokrywki ani nie spowodowało jej klinowania. Do wyznaczania mokrych wymiarów toczenia służy [Kalkulator skurczu gliny i pokrywek](/shrinkage), a własną glinę można zmierzyć paskiem testowym 100 mm w [Kalkulatorze spiekania i nasiąkliwości](/vitrification).

### Pomiar własnego paska skurczu (SHAB)

Wartość skurczu całkowitego podana przez producenta zakłada określoną wilgotność, metodę formowania i stożek. Toczenie układa cząstki gliny wzdłuż kierunku obrotu koła; wyroby wyciskane lub odlewane mogą kurczyć się inaczej na wysokość niż na szerokość. Aby zmierzyć rzeczywisty skurcz pracowniany:

1. Rozwałkować równy pasek i w stanie skórzastym lub plastycznym odcisnąć dwie wyraźne kreski w odległości dokładnie **100 mm**.
2. Zmierzyć odległość między kreskami po całkowitym wysuszeniu (`skurcz suszenia = (mokry - suchy) / mokry * 100`).
3. Zmierzyć ponownie po wypale (`skurcz całkowity = (mokry - wypalony) / mokry * 100`).

## Spiekanie, nasiąkliwość i przeciekające kubki {#vitrification}

**Spiekanie** to stopień, w jakim faza szklista wypełnia pory czerepu przy maksymalnej pracy cieplnej. Najprostszą praktyczną miarą spiekania jest **nasiąkliwość** – procentowy przyrost masy, gdy wypalony, nieszkliwiony pasek gliny gotuje się w wodzie (metoda zbliżona do ASTM C373) lub nasyca po ostygnięciu.

Table: Typowe przedziały nasiąkliwości według klasy masy
Label: Typowa nasiąkliwość według klasy gliny

| Klasa masy              | Typowa nasiąkliwość | Praktyczne znaczenie dla naczyń użytkowych                               |
| ----------------------- | ------------------: | ------------------------------------------------------------------------ |
| Porcelana               |             0–0,5 % | W pełni spieczona, zwarta, przeświecająca przy cienkich ściankach        |
| Kamionka                |           0,5–2,5 % | Spieczona; poniżej ~2 % to standard dla codziennych kubków               |
| Biała ceramika porowata |              8–15 % | Porowata; zależy całkowicie od ciągłego szkliwa bez pęknięć włoskowatych |
| Terakota                |              6–15 % | Porowata; donice i wyroby niskotopliwe                                   |

### Pułapka gliny na stożek 5–10

Wiele handlowych mas kamionkowych reklamuje się jako **„stożek 5–10”** lub **„średni do wysokiego wypału”**, ale nasiąkliwość podaje wyłącznie dla stożka 10 (na przykład 1,0 % na stożku 10). Wypalona do stożka 6 ta sama masa może mieć **4–6 % nasiąkliwości**. Kubek z niedostatecznie spieczonej gliny może **przesiąkać** przez nieszkliwioną stopkę, zostawiać ślady w zmywarce, rozwijać pleśń w pęknięciach włoskowatych lub pękać od szoku termicznego w kuchence mikrofalowej.

Przed uznaniem jakiejkolwiek gliny za odpowiednią na naczynia do żywności lub napojów na docelowym stożku należy wykonać **próbę gotowania z 2 ważeniami** na nieszkliwionym wypalonym pasku lub pierścieniu:

1. Zważyć suchy wypalony element (`masaWypalona`).
2. Zanurzyć go we wrzącej wodzie na 2 godziny (lub gotować 1 godzinę i zostawić w wodzie do ostygnięcia przez noc), osuszyć powierzchnię wilgotną ściereczką i zważyć ponownie (`masaNasycona`).
3. Obliczyć `nasiąkliwość % = ((masaNasycona - masaWypalona) / masaWypalona) * 100`.

Zarówno szybką próbę gotowania z 2 ważeniami, jak i pełne obliczenia porowatości pozornej oraz gęstości objętościowej według ASTM C373 można wykonać w [Kalkulatorze spiekania i nasiąkliwości](/vitrification), a dane handlowych mas porównać w [Katalogu standardowych glin](/clays).

## Dopasowanie szkliwa, inwersja kwarcu i rozszerzalność cieplna {#glaze-fit}

**Dopasowanie szkliwa** opisuje naprężenia mechaniczne między ostudzoną warstwą szkliwa a czerepem:

- **Pęknięcia włoskowate (szkliwo rozciągane):** szkliwo skurczyło się podczas chłodzenia _bardziej_ niż glina i rozciągnęło się w siatkę drobnych rys. Natychmiastowe spękania powstają jeszcze w piecu; **opóźnione pęknięcia włoskowate** mogą pojawić się po tygodniach lub miesiącach – zwłaszcza na porowatych czerepach, które powoli rozszerzają się, chłonąc wilgoć z powietrza lub podczas mycia.
- **Odpryskiwanie szkliwa (szkliwo ściskane):** glina skurczyła się podczas chłodzenia _bardziej_ niż szkliwo, zmuszając je do wybrzuszania i odpryskiwania z ostrych krawędzi, uchwytów i rantów. Odpryskiwanie stanowi poważne zagrożenie dla bezpieczeństwa żywności, ponieważ ostre jak brzytwa okruchy szkła mogą trafiać do jedzenia.
- **Ściskanie (prawidłowe dopasowanie):** lekkie naprężenie ściskające w szkliwie wzmacnia naczynie i chroni przed pęknięciami włoskowatymi, nie wywołując odpryskiwania.

### Dlaczego nie można po prostu odjąć COE szkliwa od WAK gliny

Karty techniczne glin w Europie i części Azji często podają **WAK** (współczynnik rozszerzalności cieplnej, zwykle `×10⁻⁶ / °C` w zakresie 20–400 °C lub 20–500 °C), a kalkulatory szkliw wyliczają addytywne COE szkliwa ze współczynników tlenkowych. Łatwo ulec pokusie odjęcia tych dwóch liczb i uznania, że szkliwo „pasuje”. **Nie należy polegać wyłącznie na takim odejmowaniu.**

- Addytywne wzory tlenkowe COE (Appena, Englisha i Turnera) są przybliżeniami skalibrowanymi dla prostych szkieł bezbarwnych, nie dla matów krystalicznych, szkliw wysokoborowych ani wysokolitowych.
- Masy ceramiczne zawierają wolny krystaliczny **kwarc**, który w temperaturze 573 °C (1063 °F) ulega ostrej, odwracalnej **inwersji kwarcu alfa–beta**, a ponadto przemianie krystobalitu około 220 °C, jeśli krzemionka przekształci się podczas wypału. Ten skokowy wzrost ściskania nie jest widoczny w samej liczbie WAK dla 20–400 °C.
- Szybkość wypału, grubość szkliwa i rozpuszczanie w warstwie pośredniej między czerepem a szkliwem również zmieniają rzeczywisty stan naprężeń.

### Niezawodne metody badania dopasowania szkliwa

1. **Próba szoku termicznego wrzątek–woda z lodem (BWIW):** zanurzyć szkliwioną próbkę we wrzącej wodzie na 5–10 minut, a następnie od razu przenieść ją do wody z lodem. Powtórzyć kilka cykli i natrzeć powierzchnię tuszem lub mocną herbatą, aby ujawnić pęknięcia włoskowate.
2. **Próba woda z lodem–wrzątek (IWCT) / autoklaw:** naprzemiennie stosować cykle zimne i gorące (lub ciśnienie pary), aby wcześniej wykryć opóźnione pęknięcia włoskowate.
3. **Empiryczne porównanie na własnej glinie:** po przetestowaniu 3–4 szkliw na konkretnej masie ceramicznej na docelowym stożku Glazecalc porównuje obliczoną rozszerzalność każdego nowego szkliwa z własnymi wzorcami na tej samej glinie (**wynik pozytywny**, **pęknięcia włoskowate**, **odpryskiwanie szkliwa**) – jednocześnie wyraźnie oznaczając szkliwa matowe, wysokoborowe i litowe, dla których obliczone COE ma mniejszą wartość prognostyczną.

## Ciemne gliny żelazowe i manganowe {#dark-clays}

Ciemnobrązowe, nakrapiane i czarne masy ceramiczne zawdzięczają barwę wyższej zawartości **tlenku żelaza (Fe₂O₃)**, **ziarnistego ilmenitu** lub **dwutlenku manganu (MnO₂)**. Dają wyrazisty efekt, lecz wymagają dodatkowej ostrożności podczas wypału i szkliwienia:

- **Odgazowywanie i nakłucia:** węgiel, siarka oraz redukcja żelaza i manganu uwalniają gazy w późnej fazie wypału. Wypał biskwitowy należy prowadzić powoli przez przedział 700–950 °C przy dobrej wentylacji pieca (otwarte wzierniki lub włączony wyciąg dolny), aby dokładnie wypalić substancje organiczne przed szkliwieniem.
- **Pęcznienie i przepalenie:** gliny bogate w żelazo mają węższy zakres spiekania. Wypał zaledwie o pół stożka gorętszy – albo zbyt długie przetrzymanie w temperaturze maksymalnej – może uwięzić pęcherzyki gazu w mięknącym czerepie, tworząc trwałe pęcherze na powierzchni (**pęcznienie**).
- **Zmiana barwy szkliwa i pęcherzyki:** żelazo i mangan przenikają przez warstwę pośrednią do jasnych szkliw, barwiąc szkliwa bezbarwne na ciepły bursztyn lub brąz, a białe szkliwa cynowe i cyrkonowe czasem pokrywając kropkami lub pęcherzykami. Przed załadunkiem całego pieca zawsze należy przetestować szkliwa bezpośrednio na ciemnej glinie.

## Ewidencja glin w Glazecalc {#tracking-clays}

Korzystanie z narzędzi do glin w Glazecalc nie wymaga receptury surowcowej:

- Opublikowane dane techniczne można przeglądać w [Katalogu standardowych glin](/clays), a surowce ilaste zestawiać obok siebie w narzędziu [Porównanie surowców](/materials/compare).
- Można zacząć od standardowej masy handlowej albo dodać własną glinę pracownianą lub z odzysku pod samą nazwą, zapisywać paski testowe SHAB i próby gotowania oraz wiązać przetestowane szkliwa bezpośrednio z masą, na której zostały wypalone.
- Przy samodzielnym opracowywaniu mas ceramicznych, mas lejnych lub angob z surowców można rozwinąć opcjonalną sekcję receptury i wody szlikru, aby obliczać skład tlenkowy, udział składników plastycznych i nieplastycznych oraz docelową gęstość względną.

## Źródła {#sources}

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
