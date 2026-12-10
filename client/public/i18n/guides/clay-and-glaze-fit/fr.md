---
title: Terres, vitrification et accord terre-émail
lead: Comment le retrait des terres, l’absorption d’eau, le point de quartz et la chimie des terres sombres décident si une tasse suinte, si un couvercle s’ajuste ou si un émail tressaille ou s’écaille.
---

## Pourquoi terre et émail forment un seul système {#one-system}

> [!NOTE]
> Testez toujours votre propre pain de terre, votre courbe de cuisson et votre préparation d’émail avant de mettre de la vaisselle en service. Les fiches techniques publiées par les fabricants (FT) donnent des valeurs typiques issues d’essais, et les argiles naturelles varient d’un lot à l’autre.

Une pièce finie n’est pas un émail posé passivement sur une brique. Pendant la cuisson, l’émail en fusion dissout de la silice et de l’alumine du tesson, formant une **couche d’interface**. Au refroidissement, l’émail se solidifie et se rétracte avec la terre, tandis que la silice cristalline libre (le quartz) présente dans la pâte subit de brusques contractions de volume. Changer de terre modifie souvent l’accord, la fusion et la couleur d’un émail, même avec une recette strictement identique.

## Retrait, séchage et dimensionnement des couvercles {#shrinkage-and-sizing}

La terre subit deux retraits : d’abord lorsque l’eau quitte les interstices entre particules (**retrait au séchage**), puis lorsque les fondants fondent et rapprochent les grains dans le four (**retrait à la cuisson**). Le **retrait total** est la variation directe en pourcentage du cru au cuit :

- **Dimension crue d’après la taille cuite voulue :** `cru = cuit / (1 - retraitTotal / 100)`
- **Dimension cuite d’après la mesure crue :** `cuit = cru * (1 - retraitTotal / 100)`

Attention au piège classique : ajouter 12 % à une cible de 10 cm donne 11,2 cm, ce qui après 12 % de retrait cuit à **9,86 cm** (trop petit). Diviser par `1 - 0,12 = 0,88` donne **11,36 cm**, qui cuit exactement à la cible de **10,00 cm**.

Pour les **boîtes à couvercle et théières**, mesurez le diamètre intérieur de l’épaulement et ajoutez un faible jeu après cuisson (en général 2–3 mm) afin que l’émail ne soude pas le couvercle et qu’il ne coince pas. Utilisez le [calculateur de retrait de terre et de couvercles](/shrinkage) pour calculer les cotes crues au tournage, ou mesurez votre propre terre avec une barrette de 100 mm dans le [calculateur de vitrification et d’absorption](/vitrification).

### Mesurer sa propre barrette de retrait (SHAB)

Le retrait total indiqué par un fabricant suppose une teneur en eau, une méthode de façonnage et un cône donnés. Le tournage étire les particules d’argile dans le sens du tour ; les pièces extrudées ou coulées peuvent se rétracter différemment en hauteur et en largeur. Pour mesurer votre retrait d’atelier :

1. Étalez une barrette d’épaisseur régulière et gravez deux repères nets espacés exactement de **100 mm** à consistance plastique ou cuir.
2. Mesurez l’écart entre les repères une fois la barrette complètement sèche (`retrait au séchage = (cru - sec) / cru * 100`).
3. Mesurez de nouveau après cuisson (`retrait total = (cru - cuit) / cru * 100`).

## Vitrification, absorption et tasses qui suintent {#vitrification}

La **vitrification** est le degré auquel la phase vitreuse remplit les pores d’une pâte au travail thermique maximal. La mesure pratique la plus simple de la vitrification est l’**absorption d’eau** : le gain de masse en pourcentage lorsqu’une barrette cuite non émaillée est bouillie dans l’eau (méthode ASTM C373) ou laissée à tremper pendant le refroidissement.

Table: Plages typiques d’absorption d’eau par famille de pâte
Label: Absorption d’eau typique par famille de pâte

| Famille de pâte | Absorption d’eau typique | Conséquence pratique pour les pièces utilitaires                    |
| --------------- | -----------------------: | ------------------------------------------------------------------- |
| Porcelaine      |                  0–0,5 % | Pleinement vitrifiée, dense, translucide en fine épaisseur          |
| Grès            |                0,5–2,5 % | Vitrifié ; sous ~2 % est la norme pour les tasses du quotidien      |
| Faïence blanche |                   8–15 % | Poreuse ; dépend entièrement d’un émail intact et sans tressaillage |
| Terre cuite     |                   6–15 % | Poreuse ; pots de fleurs et pièces basse température                |

### Le piège des terres « cônes 5–10 »

De nombreux grès commerciaux sont vendus comme **« cônes 5–10 »** ou **« moyenne à haute température »**, tout en ne publiant leur absorption qu’au cône 10 (par exemple 1,0 % au cône 10). Cuite au cône 6, la même terre peut afficher **4–6 % d’absorption**. Une tasse façonnée dans une pâte insuffisamment vitrifiée peut **suinter** par son pied non émaillé, tacher le lave-vaisselle, développer des moisissures dans de fines craquelures ou se fendre sous le choc thermique au micro-ondes.

Avant de faire confiance à une terre pour de la vaisselle ou des boissons à votre cône, réalisez un **test d’ébullition à 2 pesées** sur une barrette ou un anneau cuit non émaillé :

1. Pesez la pièce cuite sèche (`masseCuite`).
2. Plongez-la dans l’eau bouillante pendant 2 heures (ou faites-la bouillir 1 heure puis refroidir dans l’eau toute la nuit), tamponnez l’eau de surface avec un chiffon humide et pesez de nouveau (`masseSaturee`).
3. Calculez `absorption % = ((masseSaturee - masseCuite) / masseCuite) * 100`.

Vous pouvez effectuer à la fois le test rapide d’ébullition à 2 pesées et le calcul complet ASTM C373 de porosité apparente et de masse volumique apparente sur le [calculateur de vitrification et d’absorption](/vitrification), et comparer les chiffres publiés des terres commerciales dans le [répertoire des terres standard](/clays).

## Accord terre-émail, point de quartz et dilatation thermique {#glaze-fit}

L’**accord terre-émail** décrit la contrainte mécanique entre la couche d’émail refroidie et le tesson :

- **Tressaillage (émail en tension) :** l’émail s’est rétracté _davantage_ que la terre au refroidissement et s’est fissuré en réseau de craquelures. Le tressaillage immédiat survient dès le four ; le **tressaillage différé** peut apparaître des semaines ou des mois plus tard, en particulier sur des pâtes poreuses qui gonflent lentement en absorbant l’humidité de l’air ou du lavage.
- **Écaillage (émail en compression excessive) :** la terre s’est rétractée _davantage_ que l’émail au refroidissement, forçant l’émail à bomber et à sauter par éclats sur les bords fins, les anses et les arêtes. L’écaillage représente un grave danger alimentaire car des éclats de verre coupants peuvent se détacher dans la nourriture.
- **Compression modérée (bon accord) :** une légère compression sur l’émail renforce la pièce et résiste au tressaillage sans provoquer d’écaillage.

### Pourquoi on ne peut pas simplement soustraire le COE de l’émail au WAK de la terre

En Europe et dans une partie de l’Asie, les fiches techniques de terres publient souvent un **WAK** (coefficient de dilatation thermique, généralement en `×10⁻⁶ / °C` sur 20–400 °C ou 20–500 °C), et les calculateurs d’émaux estiment un COE additif à partir des facteurs d’oxydes. Il est tentant de soustraire les deux nombres et d’en conclure que l’émail « s’accorde ». **Ne vous fiez pas à cette seule soustraction.**

- Les formules additives de COE par oxydes (Appen, English & Turner) sont des approximations calibrées pour des verres transparents simples, et non pour des émaux mats cristallins, riches en bore ou riches en lithium.
- Les pâtes contiennent du **quartz** cristallin libre, qui subit une brusque **transformation réversible alpha-bêta** (point de quartz) à 573 °C (1063 °F), ainsi qu’une transformation de la cristobalite vers 220 °C si de la silice se convertit à la cuisson. Cette compression par palier n’apparaît pas clairement dans une valeur WAK mesurée entre 20–400 °C.
- La vitesse de cuisson, l’épaisseur d’émail et la dissolution à l’interface terre-émail déplacent toutes l’état réel des contraintes.

### Méthodes fiables pour tester l’accord terre-émail

1. **Test de choc thermique eau bouillante / eau glacée (BWIW) :** plongez un tesson émaillé 5–10 minutes dans l’eau bouillante, puis plongez-le aussitôt dans l’eau glacée. Répétez plusieurs cycles et frottez de l’encre ou du thé fort sur la surface pour révéler les fines craquelures.
2. **Test eau glacée / eau bouillante (IWCT) ou autoclave :** alternez cycles froids et chauds (ou vapeur sous pression) pour détecter plus tôt le tressaillage différé.
3. **Repères empiriques sur votre propre terre :** dès que vous avez testé 3–4 émaux sur une terre donnée à votre cône, Glazecalc compare la dilatation calculée de tout nouvel émail à vos propres références **validées**, **tressaillées** et **écaillées** sur cette même terre, tout en signalant explicitement les émaux mats, riches en bore ou au lithium où le COE calculé prédit moins bien.

## Terres sombres riches en fer et en manganèse {#dark-clays}

Les terres brun foncé, mouchetées et noires doivent leur teinte à des teneurs plus élevées en **oxyde de fer (Fe₂O₃)**, **ilménite granulaire** ou **dioxyde de manganèse (MnO₂)**. Très expressives, elles demandent des précautions particulières à la cuisson et à l’émaillage :

- **Dégazage et trous d’épingle :** le carbone, le soufre et la réduction du fer ou du manganèse dégagent des gaz tard dans la cuisson. Faites un biscuit lent entre 700–950 °C avec une bonne ventilation du four (regards ouverts ou aspiration sous le four en marche) afin de brûler complètement les matières organiques avant l’émaillage.
- **Boursouflures et surcuisson :** les terres riches en fer ont une plage de vitrification plus étroite. Cuire ne serait-ce qu’un demi-cône trop haut, ou maintenir un palier trop long à la température maximale, peut piéger des bulles de gaz dans une pâte qui se ramollit et créer des cloques permanentes en surface (**boursouflures**).
- **Variation de couleur de l’émail et bullage :** le fer et le manganèse migrent à travers l’interface terre-émail vers les émaux clairs, teintant les émaux transparents d’ambre chaud ou de brun et rendant parfois les émaux blancs à l’étain ou au zircon mouchetés ou bulleux. Testez toujours vos émaux directement sur votre terre sombre avant d’engager une fournée entière.

## Suivre vos terres dans Glazecalc {#tracking-clays}

Vous n’avez pas besoin d’une recette de matières premières pour utiliser les outils dédiés aux terres de Glazecalc :

- Consultez les fiches techniques publiées dans le [répertoire des terres standard](/clays) ou comparez des argiles et minéraux bruts côte à côte dans [Comparer des matières](/materials/compare).
- Partez d’une terre commerciale standard ou ajoutez votre propre terre d’atelier ou recyclée simplement par son nom, consignez vos barrettes SHAB et vos tests d’ébullition, puis liez directement les émaux testés à la terre sur laquelle ils ont été cuits.
- Si vous formulez vos propres pâtes, barbotines de coulage ou engobes à partir de matières premières, ouvrez les sections facultatives de recette et d’eau de barbotine pour calculer la chimie des oxydes, l’équilibre plastique/dégraissant et les densités cibles.

## Sources {#sources}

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
