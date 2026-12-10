---
title: Tonmassen, Sinterung und Glasursitz
lead: Wie Tonschwindung, Wasseraufnahme, Quarzsprung und die Chemie dunkler Tone darüber entscheiden, ob ein Becher schwitzt, ein Deckel passt oder eine Glasur Haarrisse bekommt oder abplatzt.
---

## Warum Ton und Glasur ein System sind {#one-system}

> [!NOTE]
> Testen Sie immer Ihren eigenen Tonsack, Ihre Brennkurve und Ihren Glasuransatz, bevor Sie Ess- und Trinkgeschirr in Gebrauch nehmen. Veröffentlichte technische Herstellerdatenblätter (TDS) enthalten typische Prüfergebnisse, und natürliche Tone schwanken von Charge zu Charge.

Ein fertiges Gefäß ist keine Glasur, die teilnahmslos auf einem Ziegel liegt. Während des Brandes löst die geschmolzene Glasur Kieselsäure und Tonerde aus dem Scherben heraus und bildet eine **Zwischenschicht**. Beim Abkühlen erstarrt die Glasur und schwindet gemeinsam mit dem Scherben – während freier kristalliner **Quarz** im Ton sprunghafte Volumenkontraktionen durchläuft. Wechseln Sie die Tonmasse, verändern Sie oft Sitz, Ausschmelzen und Farbe der Glasur, selbst wenn das Glasurrezept identisch bleibt.

## Schwindung, Trocknen und Deckelmaße {#shrinkage-and-sizing}

Ton schwindet zweimal: zuerst, wenn Wasser zwischen den Teilchen entweicht (**Trockenschwindung**), und erneut, wenn Flussmittel schmelzen und die Teilchen im Ofen zusammenziehen (**Brennschwindung**). Die **Gesamtschwindung** ist die direkte prozentuale Änderung vom nassen zum gebrannten Zustand:

- **Nassmaß aus gewünschtem Brennmaß:** `wet = fired / (1 - totalShrinkage / 100)`
- **Brennmaß aus gemessenem Nassmaß:** `fired = wet * (1 - totalShrinkage / 100)`

Achten Sie auf die häufige Falle: Wer 12 % zu einem Zielmaß von 10 cm addiert, erhält 11,2 cm, was nach 12 % Schwindung auf **9,86 cm** brennt – zu klein. Die Division durch `1 - 0.12 = 0.88` ergibt **11,36 cm**, die exakt auf das Zielmaß **10,00 cm** brennen.

Messen Sie bei **Deckeldosen und Teekannen** den Innendurchmesser der Deckelauflage und schlagen Sie ein kleines gebranntes Spiel zu (üblicherweise 2–3 mm), damit die Glasur den Deckel nicht festbrennt oder klemmen lässt. Nutzen Sie den [Rechner für Tonschwindung & Deckelmaße](/shrinkage) für nasse Drehmasse oder vermessen Sie Ihren eigenen Ton mit einem 100-mm-Probestab im [Sinterungs- & Wasseraufnahmerechner](/vitrification).

### Einen eigenen Schwindungsstab messen (SHAB)

Die Gesamtschwindung eines Herstellers setzt einen bestimmten Wassergehalt, ein bestimmtes Formgebungsverfahren und einen bestimmten Kegel voraus. Beim Drehen werden die Tonteilchen entlang der Drehrichtung ausgerichtet; stranggepresste oder gegossene Ware kann in Höhe und Breite unterschiedlich schwinden. So messen Sie Ihre tatsächliche Werkstattschwindung:

1. Rollen Sie einen gleichmäßigen Stab aus und ritzen Sie im plastischen oder lederharten Zustand zwei scharfe Marken im exakten Abstand von **100 mm** ein.
2. Messen Sie den Abstand der Marken, sobald der Stab knochentrocken ist (`drying shrinkage = (wet - dry) / wet * 100`).
3. Messen Sie nach dem Brand erneut (`total shrinkage = (wet - fired) / wet * 100`).

## Sinterung, Wasseraufnahme und schwitzende Becher {#vitrification}

Die **Sinterung** beschreibt, wie weit die Glasphase die Poren einer Tonmasse bei der höchsten Wärmearbeit schließt. Das einfachste praktische Maß für die Sinterung ist die **Wasseraufnahme** – die prozentuale Gewichtszunahme, wenn ein gebrannter, unglasierter Probestab in Wasser gekocht (nach ASTM C373) oder nach dem Abkühlen durchtränkt wird.

Table: Typische Bereiche der Wasseraufnahme nach Masseklasse
Label: Typische Wasseraufnahme nach Tonklasse

| Masseklasse                | Typische Wasseraufnahme | Praktische Bedeutung für Gebrauchsgeschirr                           |
| -------------------------- | ----------------------: | -------------------------------------------------------------------- |
| Porzellan                  |                 0–0,5 % | Vollständig dicht gesintert, dicht, dünnwandig durchscheinend        |
| Steinzeug                  |               0,5–2,5 % | Dicht gesintert; unter ~2 % ist Standard für Alltagsbecher           |
| Steingut (weiße Irdenware) |                  8–15 % | Porös; vollständig auf eine intakte, haarrissfreie Glasur angewiesen |
| Terrakotta                 |                  6–15 % | Porös; Pflanzgefäße und niedrig gebrannte Ware                       |

### Die „Kegel 5–10“-Tonfalle

Viele handelsübliche Steinzeugmassen werden als **„Kegel 5–10“** oder **„mittlerer bis hoher Brennbereich“** angeboten, nennen aber nur die Wasseraufnahme bei Kegel 10 (zum Beispiel 1,0 % bei Kegel 10). Bei Kegel 6 gebrannt kann dieselbe Masse bei **4–6 % Wasseraufnahme** liegen. Ein Becher aus nicht dicht gesintertem Ton kann durch den unglasierten Fuß Feuchtigkeit **schwitzen**, Flecken in der Spülmaschine hinterlassen, in feinen Haarrissen Schimmel ansetzen oder in der Mikrowelle durch Temperaturschock reißen.

Bevor Sie einer Tonmasse Ess- oder Trinkgeschirr bei Ihrem Kegel anvertrauen, führen Sie eine **2-Gewichts-Kochprobe** an einem unglasierten gebrannten Stab oder Ring durch:

1. Wiegen Sie das trockene gebrannte Stück (`firedWeight`).
2. Tauchen Sie es 2 Stunden in kochendes Wasser (oder kochen Sie 1 Stunde und lassen Sie es über Nacht im Wasser abkühlen), tupfen Sie Oberflächenwasser mit einem feuchten Tuch ab und wiegen Sie erneut (`soakedWeight`).
3. Berechnen Sie `absorption % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

Sowohl die schnelle 2-Gewichts-Kochprobe als auch die vollständige Berechnung von offener Porosität und Rohdichte nach ASTM C373 finden Sie im [Sinterungs- & Wasseraufnahmerechner](/vitrification), und veröffentlichte Daten handelsüblicher Massen lassen sich im [Verzeichnis der Standardtone](/clays) vergleichen.

## Glasursitz, Quarzsprung und Wärmeausdehnung {#glaze-fit}

Der **Glasursitz** beschreibt die mechanische Spannung zwischen der abgekühlten Glasurschicht und dem Scherben:

- **Haarrisse (Glasur unter Zugspannung):** Die Glasur schwand beim Abkühlen _stärker_ als der Ton und zog sich in ein Netz feiner Risse auf. Sofortige Haarrisse entstehen bereits im Ofen; **verzögerte Haarrisse** können Wochen oder Monate später auftreten – besonders auf porösen Massen, die durch Feuchtigkeitsaufnahme aus der Luft oder beim Spülen langsam quellen.
- **Abplatzen (Glasur unter Druckspannung):** Der Ton schwand beim Abkühlen _stärker_ als die Glasur, sodass die Glasur an scharfen Rändern, Henkeln und Kanten hochgedrückt wird und abplatzt. Abplatzen ist eine ernste Gefahr für die Lebensmittelsicherheit, da rasiermesserscharfe Glassplitter ins Essen gelangen können.
- **Leichte Druckspannung (gesunder Sitz):** Ein sanfter Druck auf die Glasur stärkt das Gefäß und beugt Haarrissen vor, ohne ins Abplatzen zu kippen.

### Warum man den Glasur-WAK nicht einfach vom Ton-WAK abziehen kann

Tondatenblätter in Europa und Teilen Asiens geben häufig einen **WAK** an (Wärmeausdehnungskoeffizient, meist `×10⁻⁶ / °C` zwischen 20–400 °C oder 20–500 °C), und Glasurrechner ermitteln einen additiven Glasur-WAK aus Oxidfaktoren. Es liegt nahe, beide Zahlen voneinander abzuziehen und den Sitz für „passend“ zu erklären. **Verlassen Sie sich niemals allein auf diese Subtraktion.**

- Additive Oxid-WAK-Formeln (Appen, English & Turner) sind Näherungen für einfache Klargläser, nicht für kristalline Mattglasuren, borreiche Glasuren oder lithiumreiche Glasuren.
- Tonmassen enthalten freien kristallinen **Quarz**, der bei 573 °C (1063 °F) einen scharfen, reversiblen **Alpha-Beta-Quarzsprung** durchläuft, hinzu kommt gegebenenfalls die Cristobalit-Umwandlung um 220 °C. Dieser sprunghafte Druckschub bildet sich in einem WAK über 20–400 °C nicht sauber ab.
- Brenngeschwindigkeit, Glasurdicke und Auflösung an der Grenzfläche zwischen Scherben und Glasur verschieben den tatsächlichen Spannungszustand ebenfalls.

### Zuverlässige Prüfmethoden für den Glasursitz

1. **Kochend-zu-Eiswasser-Temperaturwechseltest (BWIW):** Legen Sie ein glasiertes Probestück 5–10 Minuten in kochendes Wasser und tauchen Sie es dann direkt in Eiswasser. Wiederholen Sie mehrere Zyklen und reiben Sie Tinte oder starken Tee ein, um feine Haarrisse sichtbar zu machen.
2. **Eiswasser-zu-Kochendwasser-Test (IWCT) / Autoklav:** Wechseln Sie kalte und heiße Zyklen (oder Dampfdruck) ab, um verzögerte Haarrisse früher aufzudecken.
3. **Empirischer Vergleich auf Ihrem eigenen Ton:** Sobald Sie 3–4 Glasuren auf einer bestimmten Tonmasse bei Ihrem Kegel getestet haben, vergleicht Glazecalc die berechnete Ausdehnung jeder neuen Glasur mit Ihren eigenen **bestandenen**, **haarrissigen** und **abgeplatzten** Vergleichsproben auf demselben Ton – und weist dabei ausdrücklich auf matte, borreiche und lithiumhaltige Glasuren hin, bei denen der berechnete WAK weniger aussagekräftig ist.

## Dunkle Eisen- und Mangantone {#dark-clays}

Dunkelbraune, gesprenkelte und schwarze Tonmassen verdanken ihre Farbe höheren Anteilen an **Eisenoxid (Fe₂O₃)**, **körnigem Ilmenit** oder **Mangandioxid (MnO₂)**. Sie wirken eindrucksvoll, verlangen beim Brennen und Glasieren jedoch besondere Sorgfalt:

- **Ausgasen und Nadelstiche:** Kohlenstoff, Schwefel sowie die Reduktion von Eisen und Mangan setzen spät im Brand Gase frei. Schrühen Sie langsam durch 700–950 °C bei guter Ofenentlüftung (Schaulöcher offen oder Bodenabsaugung eingeschaltet), damit organische Bestandteile vor dem Glasieren vollständig ausbrennen.
- **Aufblähen und Überfeuern:** Eisenreiche Tone haben ein engeres Sinterungsfenster. Schon ein halber Kegel zu heiß – oder eine zu lange Haltezeit bei Endtemperatur – kann Gasblasen im erweichenden Scherben einschließen und dauerhafte Blasen auf der Oberfläche verursachen (**Aufblähen**).
- **Farbverschiebung und Blasen in der Glasur:** Eisen und Mangan wandern über die Zwischenschicht in helle Glasuren ein, färben Transparentglasuren warm bernsteinfarben oder braun und lassen weiße Zinn- oder Zirkonglasuren mitunter gesprenkelt oder blasig werden. Testen Sie Glasuren immer direkt auf Ihrem dunklen Ton, bevor Sie einen ganzen Ofen füllen.

## Tone in Glazecalc verwalten {#tracking-clays}

Sie brauchen kein Rohstoffrezept, um die Ton-Werkzeuge von Glazecalc zu nutzen:

- Durchsuchen Sie veröffentlichte technische Daten im [Verzeichnis der Standardtone](/clays) oder vergleichen Sie Rohton-Minerale nebeneinander unter [Rohstoffe vergleichen](/materials/compare).
- Starten Sie mit einer handelsüblichen Standardmasse oder legen Sie Ihren eigenen Werkstatt- oder Recyclington einfach mit Namen an, protokollieren Sie SHAB-Probestäbe und Kochproben und verknüpfen Sie getestete Glasuren direkt mit der Tonmasse, auf der sie gebrannt wurden.
- Wenn Sie eigene Tonmassen, Gießschlicker oder Engoben aus Rohstoffen zusammenstellen, klappen Sie die optionalen Rezept- und Schlickerwasser-Felder auf, um Oxidchemie, das Verhältnis plastischer zu unplastischen Anteilen sowie Zielwerte für das spezifische Gewicht zu berechnen.

## Quellen {#sources}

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
