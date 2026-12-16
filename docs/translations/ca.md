# Català: guia d’estil i glossari (ca)

Per traduir Glazecalc al català (`ca`, català estàndard, escriptura llatina d’esquerra a dreta) per a ceramistes de l’àrea catalanoparlant (regió principal `ES`, Espanya, segons `lib/regions/index.js`; l’idioma roman amb `live: false, reference: false`). Llegiu primer [README.md](README.md); [terms.md](terms.md) recull el significat de cada terme anglès. Cada missatge i cada guia en català segueix aquesta pàgina: una sola paraula catalana per a cada concepte.

Els termes provenen de proveïdors ceràmics amb seu o catàleg a Catalunya i al País Valencià (SIO-2 / Ceràmica Collet d’Esparreguera, Bisbal Ceram de la Bisbal d’Empordà, Prodesco de Manises), del Diccionari de la llengua catalana (DIEC2) de l’Institut d’Estudis Catalans, del TERMCAT (terminologia química, laboral i mèdica), de la normativa europea CLP i de seguretat alimentària (Directiva 84/500/CEE, Reglament (CE) 1272/2008, Reial decret 891/2006) i de les guies d’estil de programari en català (Softcatalà, Generalitat de Catalunya). Les files per a les quals no s’ha consultat directament un sac de proveïdor o una norma en català porten les marques **No source** i **Native check** perquè un ceramista catalanoparlant les revisi abans de publicar-les.

Fonts principals citades abreujadament:

- **DIEC2**: _Diccionari de la llengua catalana_, Institut d’Estudis Catalans (esmalt, barbotina, engalba, bescuit, pisa, gres, clivellar, wol·lastonita).
- **TERMCAT**: Cercaterm / _Diccionari de química_, _Terminologia de prevenció de riscos laborals_, _Diccionari enciclopèdic de medicina_ (sílice cristal·lina respirable, silicosi, MPOC, fitxa de dades de seguretat, extracció localitzada, dilatació tèrmica).
- **Softcatalà**: _Guia d’estil de Softcatalà_ (tractament de vós, puntuació, majúscules i minúscules, infinitiu en botons).
- **Proveïdors (ES)**: Ceràmica Collet / SIO-2 (Esparreguera), Bisbal Ceram (la Bisbal d’Empordà), Prodesco (Manises), Marphil (Madrid) — noms comercials i dades tècniques de referència al mercat espanyol.
- **CLDR**: Node 24 (`ICU` / `CLDR 48`): `Intl.PluralRules('ca')` retorna `['one', 'many', 'other']`, separador decimal coma (`,`), separador de milers punt (`.`), dígits llatins (`0–9`).

## 1. Guia d’estil

### Tractament i registre

**Tractament: _vós_, sempre.** Les instruccions als formularis i a les guies fan servir l’imperatiu de segona persona del plural (_Trieu el con_, _Tamiseu l’esmalt dues vegades_, _Peseu cada material a la bàscula_). Els possessius són _el vostre / la vostra / els vostres / les vostres_. El tractament de _vós_ és el recomanat per Softcatalà i la Generalitat de Catalunya per a aplicacions i documentació tècnica: és formal, clarament adreçat al lector (sense l’ambigüitat de _el seu_ en _vostè_) i completament neutre quant al gènere.

- **Botons, elements de menú, pestanyes i enllaços d’acció: l’infinitiu**, seguint la convenció clara i uniforme de l’aplicació (_Desar_, _Desar com a còpia_, _Imprimir_, _Comparar_, _Suprimir_, _Cancel·lar_, _Descartar la prova_). Les etiquetes de camp i les capçaleres de columna són substantius (_Quantitat_, _Nom del material:_). Els títols són sintagmes nominals o _Com_ + infinitiu (_Com preparar un esmalt_).
- **Missatges al lector**: oracions en _vós_ (_Introduïu un número, com ara {example}._). Un enllaç inserit dins d’una frase manté el _vós_ (_Creeu un compte per conservar-ho_); un enllaç que funciona com a botó adopta l’infinitiu (_Crear un compte_).
- **Errors i avisos**: impersonals o passius, sense culpar la persona usuària (_No s’ha trobat la recepta._, _No s’han pogut desar els canvis. Torneu-ho a provar._). Confirmacions: participi passat o fórmula directa (_Desat: …_, _Aquesta acció no es pot desfer._).
- **Obligació, recomanació i possibilitat**: mantingueu separats _must_ (**cal** / **ha de** / **és obligatori**), _must not_ (**no s’ha de** / **no es pot** / **prohibit**), _should_ (**convé** / **es recomana** / **hauríeu de**), _may_ de perill (**pot** — «pot contenir quars fi») i _may_ de permís (**podeu**). No suavitzau un _must_ ni enduriu un _should_.

### Majúscules i minúscules

**Majúscula inicial només a la primera paraula i als noms propis** en títols, capçaleres, botons, pestanyes, menús, columnes i peus de taula (_Registres de cocció_, _Desar com a còpia_, _Fórmula de Seger_). En minúscula: llengües, gentilicis, mesos i dies (_català_, _anglès_, _gener_), _con 6_, noms de materials (_feldespat potàssic_) tret dels noms comercials (Orton, Seger, Ferro 3134, Kiln-Sitter, Glazecalc). Cal accentuar les majúscules (_Òxid de zinc_).

### Puntuació i tipografia

- **Cometes**: cometes baixes `«…»` com a cometes principals; cometes altes dobles `“…”` a dins si n’hi ha d’encaixades, i simples `‘…’` a dins d’aquestes (_«Va dir: “un ‘con’ caigut”»_). El punt o la coma van després de la cometa de tancament. No poseu en cometes els noms dels botons en text seguit (es posen en negreta on l’anglès hi va).
- **Apòstrof**: feu servir l’apòstrof tipogràfic `’` (U+2019) dins dels textos catalans (_l’esmalt_, _d’alumini_, _s’afegeix_, _n’hi ha_). Això evita qualsevol col·lisió amb les claus `{}` i `#` d’ICU MessageFormat. En els fitxers de text pla (`safety`, `regions`, `records`) també es pot escriure `’` o `''` per a l’apòstrof recte; fem servir `’` de manera uniforme.
- **Ela geminada**: escriviu sempre `l·l` amb punt volat (`cristal·lina`, `sol·licitud`, `wol·lastonita`, `anul·lar`, `paral·lel`, `instal·lar`, `excel·lent`).
- **Espais i signes**: cap espai abans de `; : ! ? , .`. El català no porta signes d’obertura `¿` ni `¡`. Poseu un espai abans de `%` i de `°C` (_1,5 %_, _1240 °C_). Feu servir sempre el signe de grau `°` (U+00B0), mai l’ordinal `º`.
- **Guions i intervals**: guió llarg `—` amb espais als dos costats per a incisos; semiguió `–` sense espais entre xifres (_1222–1240 °C_, _con 06–04_, _1–3 %_).
- **Àlies i marcadors**: `{name}`, `{region}`, `{count}` no s’apostrofen directament si poden començar per consonant o vocal impredictible; anteposeu un substantiu genèric (_la recepta {name}_, _a la regió {region}_, _la frita Ferro 3134_). Anomeneu sempre `{region}` **regió** o **país o regió**, mai només _país_.

### Xifres i unitats

- **Dígits**: només dígits ASCII `0–9`.
- **Separador decimal**: coma `,` (_1,5_, _0,45_, _densitat 1,45_). Mantingueu `{{SG 1.45}}` i `{{2232 °F; 1222 °C}}` literals a les guies.
- **Separador de milers**: els nombres de quatre xifres s’escriuen sense punt ni espai (_1240 °C_, _1000 g_); els de cinc xifres o més porten punt de milers (_10.000_, _1.234.567,89_, d’acord amb CLDR). Anys, codis, números CAS i telèfons no s’agrupen mai. L’exemple de format `"12,345.6 or 12.345,6"` es manté tal com és.
- **Unitats**: un espai entre el número i la unitat (_100 g_, _500 ml_, _5 %_). Polzades i peus: **polzada** (pl. **polzades**) i **peu** (pl. **peus**), amb l’equivalent mètric entre parèntesis com en anglès.
- **Hores i dates**: rellotge de 24 hores (_20:00_, _de 8 a 17_). Dates: _14 d’octubre de 2026_.

### Plurals (CLDR)

`Intl.PluralRules('ca')` defineix tres categories cardinals: `one` (`1`), `many` (múltiples exactes d’un milió: `1000000`) i `other` (`0`, `2`, `3`… i decimals). Cal incloure **totes tres branques (`one`, `many`, `other`)** en tots els missatges plurals ICU, conservant `=0 {…}` o `=1 {…}` quan l’anglès els té:

`{count, plural, one {# recepta} many {# de receptes} other {# receptes}}`

Davant de mot començat per vocal o h muda en la branca `many`, apostrofeu `de`: `# d’additius`, `# d’hores`, `# d’òxids`. Quan un determinant precedeix `#` (p. ex. _Mostra tots els # additius_), no s’hi intercala `de`.

### Cons

_con 6_, _con 06_ (en minúscula _con_; el zero inicial es manté). «Cone 04 bisque»: _bescuit a con 04_; «fire to cone 6»: _coure a con 6_; «a cone 6 glaze»: _un esmalt de con 6_. «Orton cone»: _con Orton_, pl. _cons Orton_. Els cons Seger (_cons Seger_) i els cons SK (_cons SK_, JIS R 8101) són sèries diferents amb temperatures diferents: no escriviu mai _Seger_ per a un número Orton ni convertiu una sèrie en l’altra.

### La fórmula unitària

El terme establert a l’ensenyament ceràmic i als formularis de Glazecalc és **fórmula de Seger (UMF)** (també explicada com a **fórmula molecular unitària (UMF)** a la primera menció d’una guia). En etiquetes breus d’interfície: _Fórmula de Seger_, _Seger:_, _Molecular / Seger_.

### Llenguatge inclusiu

Eviteu barres (`ceramista/a`) i formes marcades quan un substantiu epicè o plural neutral funciona: _ceramistes_, _persones_, _qui_, _el vostre taller_, _Us donem la benvinguda_, _Heu iniciat sessió com a {name}_.

### Noms de funcions i drets de la UE

- Noms de botons en text seguit: en infinitiu i en negreta on l’anglès hi va, sense cometes (**Comparar**, **Suggerir quantitats i comparar**, **Refer amb el que tinc**, **Substituir el plom**, **Provar materials actuals i comparar**, **Resoldre per a un objectiu**).
- Configuració: _Configuració_; quadern de taller: _quadern de taller_ (minúscula); biblioteca: _biblioteca_; pestanyes: _Estàndard_ i _Els meus materials_; període de prova: _període de prova_.
- Directives i reglaments de la UE: **Directiva 84/500/CEE**, **Directiva 2005/31/CE**, **Directiva (UE) 2017/2398**, **Reglament (CE) núm. 1272/2008 (CLP)**.
- **Glazecalc** no es declina ni porta article; si un adjectiu hi concorda, és masculí (_Glazecalc és gratuït_).

### Paranys freqüents en català

- **Esmalt** vs _glassejat_ (rebosteria) o _vernís_ (fusta). _Vidriat_ només per a ceràmica tradicional de plom o sal quan l’anglès és històric.
- **Transparent** vs _cristal·lí_ (un esmalt clar és _transparent_; _cristal·lí_ és amb cristalls).
- **La sílice** (femení) vs _silici_ (l’element Si) o _silicona_ (el polímer).
- **Potassa** i **sosa** designen els carbonats o hidròxids; per als òxids K₂O i Na₂O de la fórmula, els ceramistes diuen **potassi** i **sodi**.
- **Forn ceràmic** on _forn_ es pugui confondre amb el forn de cuina; el verb és **coure** i la cocció **cocció**, mai _fornejar_ ni _cremar_.
- **Bescuit** és la primera cocció ceràmica (DIEC2); en pastisseria és un pa de pessic, però en ceràmica no cal aclariment.
- **Mascareta autofiltrant FFP2/FFP3** en lloc de _respirador_ tot sol (que pot suggerir un respirador hospitalari).
- **Equilibri** (no _balanç_); **recepta** (llista de materials) vs **fórmula** (química); **tanda** (esmalt preparat) vs **lot** (fabricant) vs **càrrega** (del forn).
- **Clivellament / clivellat** (defecte involuntari) vs **craquelat** (efecte cercat, com en raku).

## 2. Glossari

### 2.1 L’esmalt i la seva química

| English                                      | Català                                                                 | Notes                                                                                                        |
| -------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| glaze                                        | l’esmalt; esmaltar, l’esmaltatge                                       | **show English**. DIEC2 (_esmalt_). _Vidriat_ només per a ceràmica tradicional. Mai _glassejat_ ni _vernís_. |
| glass former                                 | el formador de vidre                                                   | **show English**. Columna _Formadors de vidre - RO₂_.                                                        |
| flux                                         | el fondent                                                             | **show English**. Categoria _Fondents_; _poder fondent_; _fondent enèrgic_.                                  |
| stabilizer                                   | l’estabilitzant                                                        | **show English**. Columna _Estabilitzants - R₂O₃_.                                                           |
| oxide                                        | l’òxid                                                                 | _òxid de calci_, _el calci_, _el sodi_, però sempre _l’alúmina_ i _la sílice_.                               |
| R₂O and RO                                   | R₂O i RO: els òxids alcalins i alcalinoterris                          | Mantingueu els símbols. Capçalera _Fondents - RO_.                                                           |
| alkali, alkaline                             | els àlcalis, alcalí / alcalina                                         | _frita alcalina_, _blaus de coure alcalins_. No en el sentit de pH (_bàsic_).                                |
| unity molecular formula (UMF)                | la fórmula de Seger (UMF) / la fórmula molecular unitària (UMF)        | **show English**. Vegeu la guia d’estil. Etiqueta curta: _Fórmula de Seger_.                                 |
| unity                                        | la unitat                                                              | «in unity»: _referit a la unitat_ o _a la fórmula de Seger_; «Molecular / Unity»: _Molecular / Seger_.       |
| limit formula (target formula)               | la fórmula límit (la fórmula objectiu)                                 | **show English**. No és un límit legal: separeu-lo de _límit de cessió_ i _valor límit_.                     |
| silica to alumina ratio                      | la relació sílice/alúmina                                              | **show English**. _Relació sílice/alúmina: {ratio}_, _Sílice/alúmina_.                                       |
| flux balance                                 | l’equilibri de fondents                                                | «Balance»: _Equilibri_. No _balanç_.                                                                         |
| oxide analysis (analysis, chemical analysis) | l’anàlisi química (l’anàlisi d’òxids)                                  | _Anàlisi d’òxids, cuita, en pes_.                                                                            |
| formula (raw formula, fired)                 | la fórmula (en cru, cuita)                                             | _Fórmula en cru:_, _Introduïu la fórmula (cuita):_, _Fórmula, tal com es ven:_.                              |
| loss on ignition (LOI)                       | la pèrdua al foc (PF)                                                  | **show English**. «LOI» sol: _PF_. També _pèrdua per calcinació_. **No source**, **Native check**.           |
| mole                                         | el mol (els mols)                                                      |                                                                                                              |
| molecular weight                             | el pes molecular                                                       | _Pes molecular de la fórmula en cru_.                                                                        |
| equivalent weight, fired weight              | el pes equivalent, el pes cuit                                         | Columnes _Pes equivalent_, _Pes cuit_.                                                                       |
| melt (noun)                                  | el fos (la massa fosa)                                                 | «stiffens the melt» _fa més viscós el fos_. **No source**, **Native check**.                                 |
| thermal expansion (expansion)                | la dilatació tèrmica (la dilatació)                                    | **show English**. TERMCAT (_dilatació tèrmica_). «Expansion, ×10⁻⁶/°C»: _Dilatació, ×10⁻⁶/°C_.               |
| stiff, fluid, runny (viscosity)              | viscós (espès), fluid, massa fluid; la viscositat                      | Una suspensió massa aigualida és _massa líquida_; un fos molt fluid, _molt fluid_.                           |
| raw, fired                                   | cru (en cru), cuit / cuita                                             | «raw whiting» _carbonat càlcic cru_; «raw lead» _plom sense fritar_; «the fired piece» _la peça cuita_.      |
| gloss, satin, matte                          | brillant, setinat, mat                                                 | El substantiu és _la brillantor_.                                                                            |
| opaque, transparent, translucent, clear      | opac, transparent, translúcid; clear glaze: l’esmalt transparent       | Mai _cristal·lí_ per a _clear_.                                                                              |
| stable, durable                              | estable, durador (resistent)                                           |                                                                                                              |
| crystals, crystalline                        | els cristalls; les cristal·litzacions; un esmalt de cristal·litzacions | «crystalline silica» és _sílice cristal·lina_ (secció 7).                                                    |
| boron blue                                   | «blau de bor»                                                          | Mantingueu les cometes baixes.                                                                               |
| celadon                                      | el celadó                                                              | Paleta _Verd celadó_.                                                                                        |
| tenmoku (temmoku)                            | el tenmoku                                                             | Paleta _Rovell tenmoku_.                                                                                     |

### 2.2 Materials i òxids

| English                                                | Català                                                                        | Notes                                                                                                 |
| ------------------------------------------------------ | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| silica (SiO₂)                                          | la sílice                                                                     | **show English**. Femení. Categoria _Sílice_. Mai _silici_ ni _silicona_.                             |
| alumina (Al₂O₃)                                        | l’alúmina                                                                     | _Alúmina calcinada_, _alúmina hidratada_. Formal: _òxid d’alumini_. Categoria _Alúmina_.              |
| boron (B₂O₃)                                           | el bor                                                                        | Formal: _òxid bòric_. Categoria _Fonts de bor_.                                                       |
| potash (K₂O)                                           | el potassi                                                                    | **show English**. _Potassa_ només per al carbonat de potassi. «KNaO»: _KNaO (potassi i sodi)_.        |
| soda (Na₂O)                                            | el sodi                                                                       | **show English**. _Sosa_ només per al carbonat o hidròxid sòdic, o cocció amb sosa.                   |
| lithium (Li₂O)                                         | el liti                                                                       | _òxid de liti_; _carbonat de liti_, _espodumena_, _petalita_, _lepidolita_.                           |
| calcium, lime (CaO)                                    | el calci; en notes de frites la calç                                          | «lime green» _verd llima_.                                                                            |
| magnesium, magnesia (MgO)                              | el magnesi; la magnèsia                                                       | Formal: _òxid de magnesi_.                                                                            |
| barium (BaO), barium carbonate                         | el bari; el carbonat de bari                                                  | «rat poison» _raticida_.                                                                              |
| strontium (SrO)                                        | l’estronci                                                                    | _carbonat d’estronci_.                                                                                |
| zinc (ZnO), zinc oxide                                 | el zinc; l’òxid de zinc                                                       | «Calcined zinc» _òxid de zinc calcinat_.                                                              |
| lead (PbO)                                             | el plom                                                                       | Formal: _òxid de plom_. Un esmalt amb plom és _plúmbic_.                                              |
| iron (red iron oxide, black iron oxide)                | el ferro; l’òxid de ferro vermell, l’òxid de ferro negre                      | _crocus martis_ es manté.                                                                             |
| titanium, titania (TiO₂)                               | el titani; el diòxid de titani                                                |                                                                                                       |
| raw materials (materials)                              | les matèries primeres (els materials)                                         | Pàgina i columna: _Materials_.                                                                        |
| feldspar (spar)                                        | el feldespat                                                                  | **show English**. «Custer Spar» es manté. Categoria _Feldespats i pegmatites_.                        |
| potash feldspar, soda feldspar                         | el feldespat potàssic, el feldespat sòdic                                     | Minerals: _ortosa_, _microclina_, _albita_.                                                           |
| nepheline syenite                                      | la nefelina sienita                                                           | **show English**.                                                                                     |
| Cornish stone (Cornwall stone, china stone)            | la pedra de Cornualla                                                         | Substituïda al mercat ibèric per _pegmatita_. **No source**, **Native check**.                        |
| kaolin (UK: china clay)                                | el caolí                                                                      | **show English**. EPK, Grolleg, Eckalite mantenen el nom.                                             |
| calcined                                               | calcinat / calcinada                                                          | _caolí calcinat_, _sílex calcinat_, _òxid de zinc calcinat_.                                          |
| ball clay                                              | la ball clay (l’argila ball clay)                                             | **show English**. Mai _argila de bola_.                                                               |
| bentonite                                              | la bentonita                                                                  |                                                                                                       |
| slip clay                                              | l’argila fusible                                                              | Mai _barbotina_. Albany slip i Alberta Slip mantenen el nom. **No source**, **Native check**.         |
| whiting                                                | el carbonat càlcic (la creta, el carbonat de calci)                           | **show English**.                                                                                     |
| dolomite, talc                                         | la dolomita, el talc                                                          |                                                                                                       |
| wollastonite                                           | la wol·lastonita                                                              | DIEC2 (_wol·lastonita_).                                                                              |
| flint                                                  | el sílex (Regne Unit); en receptes dels EUA, quars mòlt                       | **show English**.                                                                                     |
| quartz (free quartz, free silica)                      | el quars; el quars lliure, la sílice lliure                                   |                                                                                                       |
| frit                                                   | la frita; fritat                                                              | **show English**. _frita base_, _frita bòrica_, _frita de bòrax estàndard_, _frita de plom_.          |
| raw borates (borax, colemanite, ulexite)               | els borats naturals: el bòrax, la colemanita, la ulexita                      | Gerstley Borate manté el nom.                                                                         |
| soda ash, bone ash, wood ash                           | el carbonat sòdic, la cendra d’ossos, la cendra de fusta                      |                                                                                                       |
| colorant                                               | el colorant; l’òxid colorant                                                  | **show English**. Categoria _Colorants_; _Colorants i additius_.                                      |
| stain                                                  | el pigment (el colorant preparat)                                             | **show English**. Mason stains mantenen el nom.                                                       |
| cobalt, copper, chrome, manganese, nickel              | el cobalt, el coure, el crom, el manganès, el níquel                          |                                                                                                       |
| rutile                                                 | el rútil                                                                      |                                                                                                       |
| opacifier                                              | l’opacificant                                                                 | Categoria _Opacificants_.                                                                             |
| zircon                                                 | el silicat de zirconi (el zircó)                                              | Zirconi (ZrO₂): _òxid de zirconi_. Zircopax, Superpax mantenen el nom.                                |
| suspender                                              | l’agent de suspensió (el suspensiu)                                           | Categoria _Agents de suspensió_. **Native check**.                                                    |
| refractory                                             | refractari / refractària                                                      |                                                                                                       |
| softening point, half-sphere point (fusion, flow)      | el punt de reblaniment, el punt de semiesfera, el punt de fusió               | **No source**, **Native check**.                                                                      |
| substitute (stand-in, replacement)                     | el substitut; substituir, la substitució                                      |                                                                                                       |
| synthetic ash (合成土灰), isu ash (柞灰)               | el substitut sintètic del 土灰; la cendra d’isu                               | Mantingueu el nom japonès i afegiu-hi la glossa on l’anglès la dona. **No source**, **Native check**. |
| rice-straw ash (藁灰)                                  | la cendra de palla d’arròs                                                    | **No source**, **Native check**.                                                                      |
| porcelain stone (瓷石)                                 | la pedra de porcellana                                                        | **No source**, **Native check**.                                                                      |
| product specification (limits, not a typical analysis) | l’especificació de producte                                                   | «limits, not a typical analysis» _són límits, no una anàlisi típica_.                                 |
| drop-and-hold                                          | la baixada amb manteniment                                                    | **show English**.                                                                                     |
| Stull chart; its regions                               | el gràfic de Stull; sense fondre, mat, semimat, brillant, poc cuit, clivellat | Segons les claus de `recipe` (`stull.regions`).                                                       |

### 2.3 Fang, peces i fases de cocció

| English                         | Català                                                          | Notes                                                       |
| ------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------- |
| clay body (body)                | la pasta ceràmica (la pasta)                                    | **show English**. Mai _cos_.                                |
| ware (pot, piece)               | les peces; la peça                                              | _peces en cru_, _peces bescuitades_, _peces esmaltades_.    |
| functional ware                 | la ceràmica utilitària (les peces per a ús alimentari)          |                                                             |
| hollowware, flatware            | les peces buides, les peces planes                              |                                                             |
| earthenware                     | la terrissa (la pasta de baixa temperatura)                     | **show English**. _pisa blanca_: white earthenware (DIEC2). |
| stoneware                       | el gres                                                         | **show English**. DIEC2 (_gres_).                           |
| porcelain                       | la porcellana                                                   |                                                             |
| vitreous, vitrification         | vitri, vitrificat; la vitrificació                              |                                                             |
| porous, porosity                | porós, la porositat                                             |                                                             |
| mature, maturity                | madurar; la maduració (el punt de maduració)                    |                                                             |
| plastic, plasticity             | plàstic, la plasticitat                                         |                                                             |
| greenware                       | les peces en cru (el cru)                                       | **show English**.                                           |
| leather-hard                    | la duresa de cuir (l’estat de cuir)                             |                                                             |
| bone dry                        | completament sec                                                |                                                             |
| bisque (UK: biscuit)            | el bescuit; bescuitar; la cocció de bescuit (la primera cocció) | **show English**. DIEC2 (_bescuit_). «bisqued» _bescuitat_. |
| glaze firing (UK: glost firing) | la cocció d’esmalt (la segona cocció)                           | **show English**.                                           |
| once-firing (single firing)     | la monococció                                                   | **show English**.                                           |
| slip                            | la barbotina                                                    | DIEC2 (_barbotina_). Mai _slip_.                            |
| engobe                          | l’engalba                                                       | DIEC2 (_engalba_).                                          |
| underglaze                      | el color sota coberta (la decoració sota coberta)               | «underglaze pencil» _llapis ceràmic_. **Native check**.     |
| foot                            | el peu                                                          | «dry-footing» _deixar el peu sense esmaltar_.               |
| low fire, mid fire, high fire   | la baixa, mitjana i alta temperatura                            |                                                             |
| raku                            | el raku                                                         |                                                             |

### 2.4 Forns, cons i cocció

| English                                                                     | Català                                                                                                          | Notes                                                                 |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| electric kiln, gas kiln, manual kiln                                        | el forn elèctric, el forn de gas, el forn manual (sense programador)                                            | A la guia domèstica, _forn ceràmic_.                                  |
| firing, fire (verb), load                                                   | la cocció; coure; la càrrega                                                                                    | _carregar_, _descarregar el forn_. Mai _fornejar_.                    |
| kiln shelf (shelf)                                                          | la placa (refractària)                                                                                          | No la confongueu amb el prestatge figurat de la secció 8.             |
| element                                                                     | la resistència                                                                                                  | Al formulari de materials, «Elements» són _Elements_.                 |
| cone (pyrometric cone)                                                      | el con (el con piromètric)                                                                                      | **show English**. _con 6_, _con 06_, _cons Orton_.                    |
| cone number, cone chart                                                     | el número de con; la taula de cons                                                                              | Els zeros inicials es mantenen sempre.                                |
| self-supporting, large and small (junior) cones, bars                       | el con amb peu (autosustentat); els cons grans i petits (junior); les barres                                    | Una pastilla/peanya d’argila: _una base d’argila_.                    |
| witness cone                                                                | el con testimoni (els cons testimoni)                                                                           | **show English**.                                                     |
| cone pack                                                                   | el trio de cons (el joc de tres cons)                                                                           | **show English**. **No source**, **Native check**.                    |
| guide cone, firing cone, guard cone                                         | el con d’avís, el con de cocció, el con de control                                                              | **No source**, **Native check**.                                      |
| heatwork                                                                    | el treball tèrmic                                                                                               | **show English**. Expliqueu-ho a la primera menció. **Native check**. |
| heating rate (rate, climb), peak                                            | la velocitat d’escalfament (de pujada); la temperatura màxima                                                   | Columnes _Lenta_, _Mitjana_, _Ràpida_.                                |
| ramp                                                                        | la rampa                                                                                                        | **show English**.                                                     |
| hold (soak)                                                                 | el manteniment (l’estabilització); mantenir                                                                     | **show English**. Mai _remull_.                                       |
| schedule (firing schedule, program, preset, segment)                        | el programa de cocció (la corba de cocció); el segment                                                          | Noms predefinits (_Slow Bisque_, etc.) en anglès.                     |
| controller                                                                  | el programador (el controlador)                                                                                 |                                                                       |
| cone offset (offset)                                                        | la correcció de con (offset)                                                                                    | **No source**, **Native check**.                                      |
| kiln sitter (Kiln-Sitter, sitter)                                           | el kiln sitter (interruptor de con)                                                                             | **show English**. Expliqueu-ho a la primera menció. **No source**.    |
| sensing rod, claw, weight, trigger plate, cone supports, tube, firing gauge | la vareta sensora, l’arpa, el contrapès, la placa de disparament, els suports del con, el tub, la galga d’ajust | **No source**, **Native check**.                                      |
| limit timer                                                                 | el temporitzador de seguretat                                                                                   |                                                                       |
| infinite switch (Off, Low, Medium, High)                                    | el regulador de potència (Apagat, Baix, Mitjà, Alt)                                                             | **No source**, **Native check**.                                      |
| pyrometer, thermocouple                                                     | el piròmetre; el termoparell                                                                                    | Registre: «Probe {n}» → _Sonda {n}_.                                  |
| peephole (spy hole)                                                         | l’espiell                                                                                                       | Registre: «Spy» → _Espiell_.                                          |
| vent, downdraft vent, hood vent                                             | l’extractor; l’extractor de tir descendent; la campana extractora                                               |                                                                       |
| candling (preheat)                                                          | el preescalfament (l’assecatge al forn)                                                                         | **show English**. «mirror test» _la prova del mirall_.                |
| burnout                                                                     | la combustió de la matèria orgànica                                                                             |                                                                       |
| red heat, dull red                                                          | el roig (al roig); el roig fosc                                                                                 |                                                                       |
| quartz inversion                                                            | la inversió del quars                                                                                           | **show English**. 573 °C es manté.                                    |
| oxidation                                                                   | l’oxidació (la cocció oxidant)                                                                                  | **show English**.                                                     |
| reduction                                                                   | la reducció (la cocció reductora)                                                                               | **show English**.                                                     |
| atmosphere                                                                  | l’atmosfera                                                                                                     |                                                                       |
| drop-and-hold                                                               | la baixada amb manteniment                                                                                      | **show English**. **No source**, **Native check**.                    |
| slow cooling (slow cool)                                                    | el refredament lent (controlat)                                                                                 |                                                                       |
| underfired, overfired                                                       | poc cuit (faltat de cocció), sobrecuit                                                                          |                                                                       |
| kiln wash                                                                   | el protector de plaques                                                                                         |                                                                       |
| stilt                                                                       | el trípode (el cavall)                                                                                          |                                                                       |
| cookie                                                                      | el disc de bescuit                                                                                              | **No source**, **Native check**.                                      |
| Seger cones, Staffordshire cones, Bullers rings, Holdcroft bars             | els cons Seger, els cons Staffordshire, els anells Bullers, les barres Holdcroft                                |                                                                       |
| Damper, Primary Air, Secondary Air, Burner, Pilots, Blower                  | Tir, Aire primari, Aire secundari, Cremador, Pilots, Ventilador                                                 | Etiquetes de registre de cocció.                                      |
| Ox Probe                                                                    | Sonda d’oxigen                                                                                                  |                                                                       |
| Draw Tile                                                                   | Proveta extreta                                                                                                 |                                                                       |
| Delta, Temp Diff, Cones Top, Cones Bottom                                   | Delta, Dif. temp., Cons dalt, Cons baix                                                                         |                                                                       |
| Salt, Soda, Sawdust                                                         | Sal, Sosa, Serradures                                                                                           |                                                                       |
| Ring {n}                                                                    | Anell {n} (provisional)                                                                                         | **Native check**.                                                     |

### 2.5 Defectes i acoblament de l’esmalt

| English                     | Català                                           | Notes                                                                 |
| --------------------------- | ------------------------------------------------ | --------------------------------------------------------------------- |
| glaze fit (fit)             | l’acoblament esmalt-pasta; acoblar-se            | **show English**. **Native check**.                                   |
| defect                      | el defecte                                       |                                                                       |
| crazing (craze)             | el clivellament (el clivellat); clivellar-se     | **show English**. DIEC2 (_clivellar_). Mantingueu _craquelat_ a part. |
| crackle                     | el craquelat                                     | Efecte intencionat.                                                   |
| shivering                   | el despreniment (el saltat de l’esmalt)          | **show English**. **No source**, **Native check**.                    |
| crawling (crawl)            | el recolliment; l’esmalt es recull               | **show English**. Gatejar de nadons: _gatejar_. **Native check**.     |
| pinholing (pinholes)        | el punxat (els foradets, els porus)              | **show English**. **No source**, **Native check**.                    |
| blistering (blisters)       | les butllofes (els cràters)                      |                                                                       |
| running (run, runny)        | l’escorriment; l’esmalt escorre                  |                                                                       |
| devitrification             | la desvitrificació                               | **show English**.                                                     |
| dunting                     | l’esquerda de refredament (o d’escalfament)      | **show English**. **No source**, **Native check**.                    |
| leaching (leach, leachable) | la cessió (de metalls); cedir                    | **show English**. En textos tècnics també _lixiviació_.               |
| specks                      | les taquetes (les pigues)                        | «speckled» _pigallat_.                                                |
| milky, clouding             | lletós, l’enterboliment                          |                                                                       |
| dry, chalky                 | sec, terrós (com de guix)                        |                                                                       |
| breaks (over edges)         | canvia de color als cantells (l’esmalt «trenca») | **No source**, **Native check**.                                      |
| flashing (flash)            | la contaminació per vapors (de coure o crom)     |                                                                       |
| thermal shock               | el xoc tèrmic                                    |                                                                       |

### 2.6 Preparació i aplicació de l’esmalt

| English                                | Català                                                                        | Notes                                                                                 |
| -------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| batch                                  | la tanda; d’un fabricant: el lot                                              | Mai _càrrega_. **Native check**.                                                      |
| batch recipe                           | la recepta (en pes)                                                           |                                                                                       |
| base (base glaze), on top              | la base (l’esmalt base); sobre la base                                        | «on top of the base» _afegit sobre la base_; «% of base» _% sobre la base_.           |
| percent, parts (parts by weight)       | el percentatge, les parts (en pes)                                            |                                                                                       |
| scale (weighing)                       | la bàscula (de precisió)                                                      |                                                                                       |
| tare                                   | la tara; tarar (posar a zero)                                                 |                                                                                       |
| slurry                                 | la suspensió (l’esmalt en suspensió)                                          | **show English**. Mai _barbotina_.                                                    |
| slake                                  | deixar que la pols s’xopi (sense remenar)                                     | Sense mot únic.                                                                       |
| sieve (UK also: lawn)                  | el tamís; tamisar                                                             |                                                                                       |
| mesh                                   | la malla                                                                      | _malla 80_, _80 malles_, _80#_. Els números de malla es mantenen.                     |
| specific gravity (SG)                  | la densitat relativa (SG)                                                     | **show English**. Configuració: _Densitat relativa_. A les guies: _densitat {value}_. |
| pint weight                            | el pes per pinta                                                              | _Pes per pinta: les unces en una pinta imperial_.                                     |
| degrees Baumé (°Bé), hydrometer        | els graus Baumé (°Bé); el densímetre                                          |                                                                                       |
| density (glaze density)                | la densitat de l’esmalt                                                       |                                                                                       |
| thixotropy (thixotropic, gelled)       | la tixotropia; tixotròpic, gelificat                                          | **show English**.                                                                     |
| flocculant (flocculate)                | el floculant; flocular                                                        | **show English**.                                                                     |
| deflocculant                           | el defloculant                                                                | **show English**.                                                                     |
| Epsom salts                            | les sals d’Epsom (el sulfat de magnesi)                                       |                                                                                       |
| CMC gum (gum, binder, brushing medium) | la CMC (carboximetilcel·lulosa); la goma, l’aglutinant, el medi per a pinzell |                                                                                       |
| suspension, settle, hard-panning       | la suspensió; sedimentar (decantar, dipositar-se); endurir-se al fons         |                                                                                       |
| dipping, pouring, brushing, spraying   | per immersió, per abocament (bany), a pinzell, amb pistola (polvorització)    |                                                                                       |
| coat (coating)                         | la capa                                                                       |                                                                                       |
| wax resist                             | la cera de reserva; reservar amb cera                                         | **show English**.                                                                     |
| test tile                              | la proveta (la plaqueta de prova)                                             | **show English**.                                                                     |
| line blend                             | la sèrie lineal (la mescla lineal)                                            | **show English**.                                                                     |
| triaxial blend                         | la sèrie triaxial (la mescla triaxial)                                        |                                                                                       |
| lot number                             | el número de lot                                                              |                                                                                       |
| technical data sheet (TDS)             | la fitxa tècnica                                                              | No confondre amb la _fitxa de dades de seguretat_ (FDS).                              |

### 2.7 Salut i seguretat

Les indicacions de perill i les paraules d’advertiment segueixen el Reglament CLP (en català / adaptació oficial del Reglament (CE) 1272/2008).

| English                                                | Català                                                                                                                           | Notes                                                             |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| dust                                                   | la pols                                                                                                                          | Femení en català (_la pols_).                                     |
| respirable crystalline silica (RCS)                    | la sílice cristal·lina respirable (SCR)                                                                                          | **show English**. TERMCAT.                                        |
| crystalline silica, amorphous silica, cristobalite     | la sílice cristal·lina, la sílice amorfa, la cristobalita                                                                        |                                                                   |
| silicosis, COPD                                        | la silicosi; la MPOC (malaltia pulmonar obstructiva crònica)                                                                     | TERMCAT (_MPOC_).                                                 |
| exposure limit, action level                           | el valor límit ambiental (VLA-ED); action level: el nivell d’acció                                                               |                                                                   |
| respirator                                             | la mascareta autofiltrant (FFP2, FFP3); l’equip de protecció respiratòria (EPR)                                                  | Mai _respirador_ tot sol.                                         |
| N95, P100, FFP2, FFP3, P2, P3                          | N95, P100, FFP2, FFP3, P2, P3                                                                                                    | Mai es tradueixen.                                                |
| half mask, powered respirator (PAPR)                   | la semimàscara (amb filtres P3); l’equip filtrant de ventilació assistida (PAPR)                                                 |                                                                   |
| fit test                                               | la prova d’ajust                                                                                                                 |                                                                   |
| HEPA vacuum (dust Class M)                             | l’aspirador amb filtre HEPA (classe de pols M)                                                                                   |                                                                   |
| wet cleaning (wet mop, wet-wipe), dry sweeping         | la neteja en humit (el pal de fregar, el drap humit); l’escombrat en sec                                                         |                                                                   |
| local exhaust ventilation (LEV)                        | l’extracció localitzada                                                                                                          | **show English**. TERMCAT.                                        |
| make-up air                                            | l’aire de reposició                                                                                                              | **No source**, **Native check**.                                  |
| spray booth (water-backed booth), overspray            | la cabina de polvorització amb extracció (amb cortina d’aigua); l’esmalt polvoritzat dispers                                     |                                                                   |
| fumes (kiln fumes)                                     | els fums (els gasos del forn)                                                                                                    |                                                                   |
| carbon monoxide (CO), CO alarm                         | el monòxid de carboni (CO); el detector de monòxid de carboni                                                                    |                                                                   |
| metal fume fever, manganism                            | la febre dels fums metàl·lics; el manganisme                                                                                     |                                                                   |
| safety data sheet (SDS; older: MSDS)                   | la fitxa de dades de seguretat (FDS)                                                                                             | TERMCAT.                                                          |
| GHS, pictogram, signal word, hazard statement          | el SGA; el pictograma de perill; la paraula d’advertiment («Perill», «Atenció»); la indicació de perill                          |                                                                   |
| Not classified                                         | «No classificat»                                                                                                                 |                                                                   |
| IARC Group 1, 2A, 2B, 3 (carcinogenic)                 | Grup 1 de la IARC: «carcinogen per als humans»; 2A «probablement carcinogen»; 2B «possiblement carcinogen»; 3 «no classificable» |                                                                   |
| toxic, harmful                                         | tòxic, nociu                                                                                                                     | H301 «Tòxic en cas d’ingestió» vs H302 «Nociu en cas d’ingestió». |
| soluble, insoluble, slightly soluble                   | soluble, insoluble, poc soluble                                                                                                  |                                                                   |
| swallow (ingestion), breathe in (inhalation)           | empassar (la ingestió), respirar (la inhalació)                                                                                  |                                                                   |
| acute, chronic                                         | agut, crònic                                                                                                                     |                                                                   |
| poison centre (poison line, poison control)            | el centre d’informació toxicològica; a Espanya, el Servicio de Información Toxicológica                                          | 91 562 04 20 (Espanya), 112 emergències.                          |
| blood lead test, blood lead reference value            | l’anàlisi de plom en sang; el valor de referència de plom en sang                                                                |                                                                   |
| lead-free (leadless)                                   | sense plom                                                                                                                       |                                                                   |
| food safe (food-safe)                                  | apte per a ús alimentari                                                                                                         | **show English**.                                                 |
| leach test (laboratory leach test, metal release test) | l’assaig de cessió (de plom i cadmi / de metalls)                                                                                |                                                                   |
| liner glaze                                            | l’esmalt d’interior                                                                                                              | **show English**. **No source**, **Native check**.                |
| contact dermatitis, barrier cream                      | la dermatitis de contacte; la crema barrera                                                                                      |                                                                   |
| infrared (IR), IR-rated welding glasses, shade 3       | l’infraroig (IR); les ulleres de soldadura amb filtre d’infrarojos; el grau de protecció 3                                       |                                                                   |
| combustible, clearance, dedicated circuit              | combustible; la distància de seguretat; el circuit independent                                                                   |                                                                   |

### 2.8 Termes propis de l’aplicació

| English                                                                                | Català                                                                                           | Notes                                                                                                               |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| recipe (Recipes)                                                                       | la recepta (Receptes)                                                                            |                                                                                                                     |
| studio notebook (notebook)                                                             | el quadern de taller (el quadern)                                                                |                                                                                                                     |
| material (Materials)                                                                   | el material (Materials)                                                                          |                                                                                                                     |
| My materials                                                                           | Els meus materials                                                                               |                                                                                                                     |
| Standard (standard materials)                                                          | Estàndard (els materials estàndard)                                                              |                                                                                                                     |
| library                                                                                | la biblioteca                                                                                    |                                                                                                                     |
| additive (Additives)                                                                   | l’additiu (Additius)                                                                             |                                                                                                                     |
| amount (Amount)                                                                        | la quantitat (Quantitat)                                                                         |                                                                                                                     |
| Share                                                                                  | Proporció                                                                                        | % de la tanda; no _Compartir_.                                                                                      |
| To percent, To parts, Scale to a batch, Scale                                          | A percentatge, A parts, Ajustar a una tanda, Ajustar                                             |                                                                                                                     |
| Batch size, batch list, Weigh in, Weigh, Weighed, Running total, All together          | Mida de la tanda, llista de pesada, Pesar en, Pesar, Pesat, Total acumulat, Tot junt             |                                                                                                                     |
| Unity formula (Unity)                                                                  | Fórmula de Seger (Seger)                                                                         |                                                                                                                     |
| Wildcards                                                                              | Altres òxids                                                                                     |                                                                                                                     |
| Compare                                                                                | Comparar                                                                                         |                                                                                                                     |
| Save, Save and add next recipe, Save as a copy, Print                                  | Desar, Desar i afegir una altra recepta, Desar com a còpia, Imprimir                             |                                                                                                                     |
| swap (Try modern materials and compare, Undo the swap)                                 | el canvi; canviar per (Provar materials actuals i comparar, Desfer el canvi)                     |                                                                                                                     |
| like for like, gram for gram, one for one, pound for pound                             | en la mateixa quantitat, gram a gram, un per un                                                  |                                                                                                                     |
| Suggest amounts and compare                                                            | Suggerir quantitats i comparar                                                                   |                                                                                                                     |
| Replace lead (Replace lead and compare)                                                | Substituir el plom (Substituir el plom i comparar)                                               |                                                                                                                     |
| Match with what I have (Match and compare)                                             | Refer amb el que tinc (Refer i comparar)                                                         |                                                                                                                     |
| materials on hand (the shelf)                                                          | els materials disponibles (el que teniu)                                                         | Mai _prestatge_ per evitar confusió amb _placa_.                                                                    |
| Materials to try, Must use                                                             | Materials per provar, Fer servir sempre                                                          |                                                                                                                     |
| Leave it out, Allow more, Add it, Use it instead, Work it out again, What to watch for | Treure’l, Permetre’n més, Afegir-lo, Fer-lo servir en lloc seu, Recalcular, Què vigilar          |                                                                                                                     |
| Discontinued, Hard to get, Historical                                                  | Descatalogat, Difícil d’aconseguir, Històric                                                     |                                                                                                                     |
| Use instead, Similar, Replaces, Also called, Made by, Hazards                          | Fer servir en lloc seu, Similars, Substitueix, També anomenat, Fabricant, Perills                |                                                                                                                     |
| Kind (All kinds)                                                                       | Tipus (Tots els tipus)                                                                           |                                                                                                                     |
| Sold in, Where you work                                                                | Es ven a, On treballeu                                                                           |                                                                                                                     |
| Firing logs (firing record)                                                            | Registres de cocció (el registre de cocció)                                                      |                                                                                                                     |
| field, row                                                                             | el camp, la fila                                                                                 |                                                                                                                     |
| trial (Your trial, Try it now, Discard trial)                                          | el període de prova (El vostre període de prova, Provar-ho ara, Descartar la prova)              |                                                                                                                     |
| Typing amounts                                                                         | Escriptura de quantitats                                                                         |                                                                                                                     |
| Firing (To Orton cones, By temperature, as a kiln controller's program)                | Cocció (Per cons Orton, Per temperatura, com el programa d’un programador de forn)               |                                                                                                                     |
| Glaze density (Specific gravity, Degrees Baumé, Pint weight)                           | Densitat de l’esmalt (Densitat relativa, Graus Baumé, Pes per pinta)                             |                                                                                                                     |
| Light or dark, Colors                                                                  | Clar o fosc, Colors                                                                              | Paletes: _Rovell tenmoku_, _Verd celadó_, _Blau cobalt_, _Vermell sang de bou_, _Taronja shino_, _Oliva de cendra_. |
| Batch weights (Grams, Pounds and ounces), Grams on printed batches                     | Pesos de la tanda (Grams, Lliures i unces), Grams a les tandes impreses                          |                                                                                                                     |
| Lead (Off, On, Turn lead on, Keep it off)                                              | Plom (Desactivat, Activat, Activar el plom, Mantenir-lo desactivat)                              |                                                                                                                     |
| English terms (Show the English after key terms)                                       | Termes en anglès (Mostrar l’anglès després dels termes clau)                                     |                                                                                                                     |
| Translation notice (About this translation, Suggest a correction, Read the English)    | Avís de traducció (Sobre aquesta traducció, Suggerir una correcció, Llegir l’original en anglès) |                                                                                                                     |
| Trash                                                                                  | Paperera                                                                                         |                                                                                                                     |
| Remove (Yes, remove), Delete my account                                                | Suprimir (Sí, suprimir), Eliminar el meu compte                                                  |                                                                                                                     |
| Blends for test tiles (Line, Biaxial, Triaxial)                                        | Sèries per a provetes (Lineal, Biaxial, Triaxial)                                                |                                                                                                                     |
| Solve for a target (Solve, Open as a new recipe)                                       | Resoldre per a un objectiu (Resoldre, Obrir com a recepta nova)                                  |                                                                                                                     |
| Stull chart (unfused, matte, semi-matte, bright, underfired, crazed)                   | Gràfic de Stull (sense fondre, mat, semimat, brillant, poc cuit, clivellat)                      |                                                                                                                     |
| Limits (Limit set), Cone fit                                                           | Límits (Conjunt de límits), Adequació al con                                                     |                                                                                                                     |
| Form layout (Standard, Workbench, Guided steps)                                        | Disposició del formulari (Estàndard, Taula de treball, Pas a pas)                                |                                                                                                                     |
| Paste in recipes, Famous glazes                                                        | Enganxar receptes, Esmalts famosos                                                               |                                                                                                                     |
| Dry SG                                                                                 | SG en sec (densitat relativa en sec)                                                             |                                                                                                                     |

### 2.9 Inici de sessió

| English           | Català                        | Notes |
| ----------------- | ----------------------------- | ----- |
| two-step sign-in  | inici de sessió en dos passos |       |
| authenticator app | aplicació d’autenticació      |       |
| setup key         | clau de configuració          |       |
| QR code           | codi QR                       |       |
| passkey           | clau d’accés (passkey)        |       |
| recovery code     | codi de recuperació           |       |
| security key      | clau de seguretat             |       |
| sign in           | iniciar sessió                |       |
| sign out          | tancar la sessió              |       |
| account           | compte                        |       |
| password          | contrasenya                   |       |
| trusted device    | dispositiu de confiança       |       |

## 3. Termes que no es tradueixen mai

Tot el que figura a la llista de [terms.md](terms.md) es manté intacte: fórmules químiques (`SiO₂`, `Al₂O₃`, `R₂O`, `RO`, `KNaO`), números de con (`022` a `42` amb el zero inicial), números de malla (`80 mesh`), unitats (`°C`, `°F`, `K`, `°Bé`, `g`, `kg`, `mg`, `µg`, `ml`, `mL`, `L`, `lb`, `oz`, `fl oz`, `%`, `mm`, `cm`, `m³`, `µm`), codis i normes (`N95`, `P100`, `FFP2`, `FFP3`, `P2`, `P3`, `EN 149`, `HEPA`, `Class M` / `classe M`, `ASTM C738`, `EN 1388`, `ISO 6486`, codis H, `GHS08`, números CAS), marques comercials (`Glazecalc`, `Orton`, `Seger`, `Skutt`, `L&L`, `Dawson`, `Kiln-Sitter`, `Ferro`, `Vibrantz`, `Custer`, `EPK`, `Grolleg`, `Gerstley Borate`, `Zircopax`, `Mason`, etc.), noms d’organismes (`IARC`, `ECHA`, `OSHA`, `NIOSH`, `HSE`, `FDA`, `CDC`, `Servicio de Información Toxicológica`, `112`), i els marcadors i àlies (`{name}`, `{count}`, `<b>`, `<settings>`, `{#...}`, `{{...}}`).

## Clay labels (2026-12)

| English                                                 | Català                                                     | Note                                                                                                                                               |
| ------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| fired at cone (data sheet)                              | cocció a con                                               | Data-sheet heading. Not _con de cocció_, which is the firing cone of a cone pack (2.4).                                                            |
| water of plasticity                                     | l’aigua de plasticitat                                     | As materialSheet.waterOfPlasticity already writes it.                                                                                              |
| finer than 1 µm, 2 µm                                   | per sota d’1 µm, per sota de 2 µm                          | Data-sheet headings, as the records’ «per sota de 2 micres».                                                                                       |
| particle size (data sheet)                              | la granulometria                                           | Data-sheet heading; the sheet’s own words beside it stay as printed.                                                                               |
| dry strength                                            | la resistència en sec                                      | As in records/ca.json.                                                                                                                             |
| density of the solids (g/cm³)                           | la densitat dels sòlids                                    | A density in g/cm³; _densitat relativa_ stays the word for specific gravity (2.6).                                                                 |
| terra cotta or red earthenware                          | la terracota o la terrissa vermella                        | Body class. _Terrissa_ as the guides write earthenware; _pisa_ for white earthenware (_pisa blanca_, as the clay guide’s table). **Native check**. |
| flameware                                               | la ceràmica per a foc directe                              | Body class: a body for the stove or an open flame. Also in records/ca.json (the kyanite note); never _resistent al foc_. **Native check**.         |
| paper clay                                              | l’argila amb paper                                         | Body class: a badge and a filter chip, so no English in brackets; not _pasta de paper_ (papier-mâché). **Native check**.                           |
| throwing                                                | el tornejat                                                | Forming method; as _Mides de tornejat i tapes_.                                                                                                    |
| handbuilding                                            | el modelat a mà                                            | Forming method.                                                                                                                                    |
| slip casting; casting slip                              | la colada de barbotina; la barbotina de colada             | As _barbotina de colada_ already in the clay pages.                                                                                                |
| pressing, extruding                                     | el premsat, l’extrusió                                     | Forming methods.                                                                                                                                   |
| jiggering or jollying                                   | el calibratge                                              | One industry word for both; a badge, so no English in brackets. **Native check**.                                                                  |
| terra sigillata                                         | la terra sigil·lata                                        | With the _l·l_ of Catalan spelling.                                                                                                                |
| fire clay                                               | l’argila refractària                                       | As in records/ca.json.                                                                                                                             |
| stoneware clay, earthenware clay, red clay              | l’argila de gres, l’argila de terrissa, l’argila vermella  | Material classes; "Earthenware or red clay" → «Argila de terrissa o argila vermella».                                                              |
| plasticizer                                             | el plastificant                                            | «Bentonita o un altre plastificant».                                                                                                               |
| grog, molochite                                         | la xamota; la molochite                                    | As _Xamota / textura_; Molochite is a trade name.                                                                                                  |
| kyanite, pyrophyllite                                   | la cianita, la pirofil·lita                                | As in records/ca.json.                                                                                                                             |
| 300 °F to ice water (IWCT); boiling to ice water (BWIW) | de 300 °F a aigua glaçada; d’aigua bullent a aigua glaçada | Fit tests, as the clay guide; IWCT, BWIW and GBBT keep their names.                                                                                |
| pressure cooker, autoclave                              | l’olla de pressió, l’autoclau                              | Fit test «Olla de pressió o autoclau».                                                                                                             |
| glaze-body bend test (GBBT)                             | la prova de corbament esmalt-pasta (GBBT)                  | The bar bends under the glaze’s stress. **Native check**.                                                                                          |
| fit result: passed, crazed, shivered                    | aprovat, clivellat, amb despreniment                       | Agrees with _resultat_, as the clay guide’s «aprovades, clivellades i amb despreniment».                                                           |
