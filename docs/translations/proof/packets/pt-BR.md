# Native-Reading Review Packet: Portuguese (Brazil) (`pt-BR`)

- **Script / Direction:** `ltr` | **Notice:** Standard | **Maturity Grade:** L2
- **Style Sheet:** [`docs/translations/pt-BR.md`](../pt-BR.md) (`51` `Native check` hits, `1` `No source` hits)
- **Mail Coverage:** 4 / 59 strings
- **Tier 3 P0 Safety Audit:** audited (`0` critical, `0` major, `7` minor; model `gemini-4-neon-xhigh`, audited `2026-12-04`)

---

## Priority 1 — Safety, Negation & Automated Findings

No automated Tier 2 safety, false-friend, leak, or contamination issues flagged.

### Tier 3 Semantic Safety Audit (P0)

- **Report:** `docs/translations/proof/reports/pt-BR-p0.json` | **Model:** `gemini-4-neon-xhigh` | **Audited:** `2026-12-04`
- **Counts:** 0 critical, 0 major, 7 minor (7 total open)
- **[MINOR]** `i18n-json:account:secondStep.leadPasskey#1` (`terminology`) — EN: "Use your passkey to finish signing in." — Back-translation: "Use your passkey [untranslated English] to finish signing in." — Note: Leaves English 'passkey' untranslated instead of Brazilian Portuguese 'chave de acesso' used by Google and Apple pt-BR interfaces. — Suggested fix: `Use sua chave de acesso para terminar de entrar.`
- **[MINOR]** `i18n-json:recipe:checks.bariumLikely#202` (`omission`) — EN: "Digitalfire says “any glaze that has 0.4 BaO would be off-the-scale for potential to leach”: use it only where it never touches food or drink, unless a laboratory leach test of the fired piece shows it does not." — Back-translation: "Digitalfire says that “any glaze that has 0,4 BaO would be off the scale in release potential”: use it only where it never touches food or drinks, unless a laboratory test of the fired piece shows it does not release." — Note: Shortens 'laboratory leach test' to 'ensaio de laboratório' without explicitly naming 'de liberação de metais', unlike adjacent checks.bariumTends. — Suggested fix: `A Digitalfire diz que “qualquer esmalte que tenha 0,4 BaO estaria fora da escala quanto ao potencial de liberação”: use-o somente onde ele nunca toque em alimentos ou bebidas, a menos que um ensaio de liberação de metais em laboratório da peça queimada mostre que não libera.`
- **[MINOR]** `i18n-json:records:walker-msds-2019-soda-feldspar-98-1phdzla#414` (`terminology`) — EN: "Walker MSDS (2019): soda feldspar >98%, with quartz listed as a hazardous component. Avoid breathing the dust." — Back-translation: "Walker MSDS (2019): sodium feldspar >98%, with quartz listed as a hazardous component. Avoid breathing the dust." — Note: Retains legacy English 'MSDS' instead of Brazilian ABNT NBR 14725 term 'FDS' (pt-BR.md L104) used across other material records. — Suggested fix: `FDS da Walker (2019): feldspato sódico >98%, com o quartzo listado como componente perigoso. Evite respirar a poeira.`
- **[MINOR]** `i18n-json:records:warning-pq-corp-sds-01-2013-1oa3ykg#497` (`terminology`) — EN: "Warning (PQ Corp SDS 01/2013): H315 causes skin irritation; H319 causes serious eye irritation." — Back-translation: "Warning (PQ Corp SDS [untranslated] 01/2013): H315 causes skin irritation; H319 causes serious eye irritation." — Note: Leaves English 'SDS' untranslated instead of 'FDS' (pt-BR.md L104), inconsistent with the other hazard records in records/pt-BR.json. — Suggested fix: `Atenção (FDS PQ Corp 01/2013): H315 provoca irritação à pele; H319 provoca irritação ocular grave.`
- **[MINOR]** `guide:home-safety:the-kiln#823` (`modal_strength`) — EN: "Children should not look into a kiln at all. A glowing peephole draws them, and they will not reliably keep protective glasses on, so keep them away while the kiln is hot. Adults should look only briefly, through IR-rated welding glasses." — Back-translation: "Children must not look inside a kiln [forno] at all. A glowing peephole attracts them, and you cannot trust them to keep safety glasses on their face, so keep them away while the kiln is hot. Adults should/must [devem] look only for an instant, through welding glasses with IR protection." — Note: Uses present indicative 'devem' ('should/must') where English uses 'should'; idiomatic and safe in a warning box, slightly stronger than conditional 'deveriam'. — Suggested fix: `Crianças não deveriam olhar dentro de um forno de jeito nenhum. Um visor brilhando as atrai, e não dá para confiar que elas vão manter os óculos de proteção no rosto, então mantenha-as longe enquanto o forno estiver quente. Adultos deveriam olhar só por um instante, através de óculos de solda com proteção IV.`
- **[MINOR]** `famous-glaze:iznik:safety#846` (`register`) — EN: "The historic glaze holds 25–50% lead oxide. Glazecalc shows its analysis as history only and offers no lead material or recipe for it. Lead glazes can leach lead into food and drink, and raw lead compounds are poisonous to handle, breathe or fire." — Back-translation: "The historical glaze contains 25–50% lead oxide. Glazecalc shows its analysis only as history and offers no lead raw material or recipe for it. Glazes with lead can release lead into food and drink, and raw lead compounds are poisonous to handle, breathe, or fire." — Note: Uses slightly informal 'só como história' whereas the other historical famous-glaze safety notices consistently use 'apenas como história'. — Suggested fix: `O esmalte histórico contém 25–50% de óxido de chumbo. O Glazecalc mostra sua análise apenas como história e não oferece nenhuma matéria-prima de chumbo nem receita para ele. Esmaltes com chumbo podem liberar chumbo na comida e na bebida, e os compostos de chumbo crus são venenosos ao manusear, respirar ou queimar.`
- **[MINOR]** `famous-glaze:oribe:safety#852` (`terminology`) — EN: "Copper leaches more from a glaze that is fluid or underfired: leach-test any piece meant for food or drink, or keep Oribe off the surfaces that touch them. Copper oxide and the other dry materials are harmful to breathe: mix wet, wear gloves and a respirator. A reduction firing makes carbon monoxide, so vent the kiln well. Wet wood ash, if you try the ash version, is caustic." — Back-translation: "Copper releases more from a fluid or poorly fired glaze: do a metal-release test on any piece for food or drink, or keep Oribe off surfaces that touch them. Copper oxide and the other dry materials are harmful to breathe: mix wet, wear gloves and a respiratory protection mask [máscara de proteção respiratória]. A reduction firing produces carbon monoxide, so ventilate the kiln [forno] well. Wet wood ash, if you try the ash version, is caustic." — Note: Uses 'mal queimado' ('poorly fired') instead of pt-BR glossary 'subqueimado' ('underfired', matching checks.barium and checks.boronShortEffects) and 'misture úmido' instead of 'misture a úmido'. — Suggested fix: `O cobre se libera mais de um esmalte fluido ou subqueimado: faça um ensaio de liberação de metais em qualquer peça para comida ou bebida, ou mantenha o Oribe fora das superfícies que as tocam. O óxido de cobre e os outros materiais secos são nocivos ao respirar: misture a úmido, use luvas e uma máscara de proteção respiratória. Uma queima em redução produz monóxido de carbono, então ventile bem o forno. A cinza de madeira úmida, se você experimentar a versão com cinza, é cáustica.`

## Priority 2 — Flagged `Native check` Glossary Rows

### Safety & Health Terms

- **L374** (`2.7 Health and safety`): **local exhaust ventilation** → `ventilação local exaustora (a) (exaustão localizada)` _(Native check.)_
- **L376** (`2.7 Health and safety`): **GHS, signal word** → `GHS; palavra de advertência (“Perigo”, “Atenção”)` _(ABNT NBR 14725 words. H-statements: Brazilian SDS wording (e.g. H350 "Pode provocar câncer"). Native check against an NBR 14725 SDS.)_
- **L383** (`2.7 Health and safety`): **liner glaze** → `esmalte para o interior (o)` _(Native check.)_

### Ceramics, Kiln & UI Terms (36 rows; showing top 40)

- **L254** (`2.1 Glaze and its chemistry`): **glaze show English** → `esmalte (o); esmaltar; esmaltação (a)` _(LACAD "superfícies … esmaltadas"; the everyday Brazilian word for studio glaze. LACAD's prose also says vidrado, and an old supplier list reads "vidrados da Ferro": keep vidrado out of the app for one word per thing. Native check. Never "enamel" senses (nail polish, metal) in context.)_
- **L256** (`2.1 Glaze and its chemistry`): **unity molecular formula (UMF) show English** → `fórmula de Seger (UMF) (a)` _(See the style sheet. Native check.)_
- **L257** (`2.1 Glaze and its chemistry`): **loss on ignition (LOI) show English** → `perda ao fogo (a) (PF)` _(Brazilian technical sheets write PF. Native check.)_
- **L259** (`2.1 Glaze and its chemistry`): **thermal expansion show English** → `expansão térmica (a); coeficiente de expansão térmica` _(Brazilian usage prefers expansão (pt-PT dilatação; both understood). Native check.)_
- **L261** (`2.1 Glaze and its chemistry`): **gloss, satin, matte** → `brilhante, acetinado, fosco` _(fosco is Brazilian. Native check (acetinado).)_
- **L271** (`2.2 Materials and oxides`): **feldspar, potash/soda feldspar** → `feldspato; feldspato potássico, feldspato sódico` _(Albite → albita; orthoclase → ortoclásio. Native check (mineral forms).)_
- **L272** (`2.2 Materials and oxides`): **nepheline syenite** → `nefelina sienito (o)` _(Brazilian geology writes nefelina sienito. Native check.)_
- **L274** (`2.2 Materials and oxides`): **ball clay** → `argila plástica (a) (ball clay)` _(Native check; "ball clay" in brackets at first use.)_
- **L275** (`2.2 Materials and oxides`): **bentonite, dolomite, wollastonite, colemanite, ulexite, petalite, lepidolite, spodumene** → `bentonita, dolomita, wollastonita, colemanita, ulexita, petalita, lepidolita, espodumênio` _(Brazilian -ita forms. Native check (espodumênio).)_
- **L276** (`2.2 Materials and oxides`): **whiting** → `carbonato de cálcio (o)` _(Also "calcita" on bags. Native check.)_
- **L279** (`2.2 Materials and oxides`): **colorant, stain** → `corante (o); pigmento cerâmico (o)` _(LACAD category "colorantes" (link name); app uses corante. Native check.)_
- **L293** (`2.3 Clay, ware and firing stages`): **earthenware show English** → `faiança (a); barro vermelho (terracota)` _(LACAD "faiança". Native check (studio usage also says "baixa temperatura").)_
- **L294** (`2.3 Clay, ware and firing stages`): **stoneware show English** → `grês (o)` _(Brazilian spelling with ê (pt-PT grés). Native check.)_
- **L297** (`2.3 Clay, ware and firing stages`): **bisque show English** → `biscoito (o); queima de biscoito (a); biscoitado` _(LACAD "peças biscoitadas". "soft/hard bisque" → biscoito mole / biscoito duro (Native check).)_
- **L298** (`2.3 Clay, ware and firing stages`): **glaze firing show English** → `queima de esmalte (a)` _(Also "segunda queima". Native check.)_
- **L302** (`2.3 Clay, ware and firing stages`): **underglaze** → `tinta sob esmalte (a); pigmento de baixo-esmalte` _(Native check.)_
- **L311** (`2.4 Kilns, cones and firing`): **kiln shelf** → `placa (a) (placa refratária); prateleira` _(LACAD "proteja as prateleiras". Write placa in the app (unambiguous), prateleira acceptable in guides' prose; posts → colunas / pilares (Native check).)_
- **L314** (`2.4 Kilns, cones and firing`): **witness cone, cone pack, guard cone** → `cone testemunho; conjunto de cones; cone de proteção` _(Native check.)_
- **L315** (`2.4 Kilns, cones and firing`): **heatwork** → `trabalho térmico (o)` _(Explain at first use. Native check.)_
- **L317** (`2.4 Kilns, cones and firing`): **schedule** → `curva de queima (a); programa (o)` _(Native check.)_
- **L318** (`2.4 Kilns, cones and firing`): **kiln sitter** → `kiln sitter (o) (desligador de cone)` _(No Brazilian name found. Parts as pt-PT, Brazilian spelling. Native check.)_
- **L320** (`2.4 Kilns, cones and firing`): **peephole** → `visor (o) (orifício de observação)` _(Native check.)_
- **L325** (`2.4 Kilns, cones and firing`): **kiln wash** → `protetor de placas (o)` _(LACAD protects shelves with kaolin. Native check.)_
- **L326** (`2.4 Kilns, cones and firing`): **stilt** → `trempe (a) (pé de galinha)` _(Native check.)_
- **L333** (`2.5 Defects and glaze fit`): **glaze fit** → `acordo massa-esmalte (o)` _(Native check.)_
- **L334** (`2.5 Defects and glaze fit`): **crazing show English** → `gretamento (o); gretar` _(Brazilian tile-industry word. Native check. craquelê for the decorative crackle.)_
- **L335** (`2.5 Defects and glaze fit`): **shivering show English** → `descascamento do esmalte (o)` _(Sharp flakes: "lascas cortantes". Native check.)_
- **L336** (`2.5 Defects and glaze fit`): **crawling show English** → `encolhimento do esmalte (o); o esmalte recolhe` _(Explain at first use. Home-safety's crawling babies → bebês que engatinham. Native check.)_
- **L337** (`2.5 Defects and glaze fit`): **pinholing** → `furinhos (os); pinholes` _(Native check.)_
- **L340** (`2.5 Defects and glaze fit`): **dunting** → `trinca de resfriamento (a)` _(trinca is Brazilian for crack. Native check.)_
- **L352** (`2.6 Making and applying glaze`): **specific gravity show English** → `densidade (a)` _(Setting "Specific gravity" → "Densidade". Native check.)_
- **L355** (`2.6 Making and applying glaze`): **slurry** → `esmalte líquido (o) (suspensão)` _(Native check.)_
- **L356** (`2.6 Making and applying glaze`): **dipping, pouring, brushing, spraying** → `imersão (banho), derramamento, pincel, pistola (aerógrafo)` _(Native check.)_
- **L358** (`2.6 Making and applying glaze`): **wax resist** → `cera de reserva (a)` _(Native check.)_
- **L359** (`2.6 Making and applying glaze`): **test tile** → `prova (a); placa de teste` _(Native check.)_
- **L397** (`2.8 The app's own words`): **materials on hand (the shelf)** → `as matérias-primas que você tem (o estoque)` _(prateleira is the kiln shelf in Brazil (LACAD). Native check.)_

## Priority 3 — Spellcheck & Fit Warnings

- **Spellcheck:** clean (run `npm run proof:dicts -- --language pt-BR` to populate).
