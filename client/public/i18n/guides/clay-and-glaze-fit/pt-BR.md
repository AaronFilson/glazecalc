---
title: Massas cerâmicas, vitrificação e ajuste do esmalte
lead: Como a retração da argila, a absorção de água, a inversão do quartzo e a química das argilas escuras definem se uma caneca transpira, se uma tampa encaixa ou se um esmalte greta ou descasca.
---

## Por que argila e esmalte formam um único sistema {#one-system}

> [!NOTE]
> Teste sempre seu próprio saco de argila, sua curva de queima e seu lote de esmalte antes de colocar peças utilitárias em uso. As fichas técnicas (TDS) publicadas pelos fabricantes trazem valores típicos de ensaios, e argilas naturais variam de lote para lote.

Uma peça pronta não é um esmalte apenas pousado sobre um tijolo. Durante a queima, o esmalte fundido dissolve sílica e alumina da massa cerâmica, formando uma **camada de interface**. No resfriamento, o esmalte solidifica e contrai junto com a massa — enquanto a sílica cristalina livre (quartzo) presente na argila sofre contrações bruscas de volume. Quando você troca de massa cerâmica, muitas vezes muda o modo como o esmalte se ajusta, funde e desenvolve cor, mesmo com a receita do esmalte idêntica.

## Retração, secagem e dimensionamento de tampas {#shrinkage-and-sizing}

A argila encolhe duas vezes: primeiro quando a água sai de entre as partículas (**retração de secagem**), e de novo quando os fundentes derretem e aproximam as partículas no forno (**retração de queima**). A **retração total** é a variação percentual direta do estado úmido ao queimado:

- **Medida úmida a partir do tamanho queimado desejado:** `wet = fired / (1 - totalShrinkage / 100)`
- **Medida queimada a partir da medida úmida aferida:** `fired = wet * (1 - totalShrinkage / 100)`

Note a armadilha comum: somar 12% a um alvo de 10 cm dá 11,2 cm, que após 12% de retração queima para **9,86 cm** — pequeno demais. Dividir por `1 - 0,12 = 0,88` dá **11,36 cm**, que queima exatamente para o alvo real de **10,00 cm**.

Para **potes com tampa e bules**, meça o diâmetro interno do encaixe e acrescente uma pequena folga queimada (em geral 2–3 mm) para que o esmalte não grude a tampa nem a faça travar. Use a [Calculadora de Retração e Dimensionamento de Tampas](/shrinkage) para calcular as medidas úmidas no torno, ou meça sua própria argila com um corpo de prova de 100 mm na [Calculadora de Vitrificação e Absorção](/vitrification).

### Medindo seu próprio corpo de prova de retração (SHAB)

A retração total informada pelo fabricante pressupõe um teor de água, um método de conformação e um cone específicos. Tornear alonga as partículas de argila na direção do torno; peças extrudadas ou feitas por fundição podem encolher de modo diferente na altura e na largura. Para medir a retração real do seu ateliê:

1. Abra uma barra uniforme e marque dois traços bem definidos exatamente a **100 mm** de distância no ponto de couro ou estado plástico.
2. Meça a distância entre os traços quando estiver em ponto de osso (`drying shrinkage = (wet - dry) / wet * 100`).
3. Meça novamente depois da queima (`total shrinkage = (wet - fired) / wet * 100`).

## Vitrificação, absorção e canecas que transpiram {#vitrification}

**Vitrificação** é o grau em que o vidro preenche os poros de uma massa cerâmica no pico do trabalho térmico. A medida prática mais simples de vitrificação é a **absorção de água** — o ganho percentual de peso quando um corpo de prova queimado e sem esmalte é fervido em água (no estilo ASTM C373) ou imerso após o resfriamento.

Table: Faixas típicas de absorção de água por classe de massa
Label: Absorção típica de água por classe de argila

| Classe da massa | Absorção típica de água | Significado prático para peças utilitárias                          |
| --------------- | ----------------------: | ------------------------------------------------------------------- |
| Porcelana       |                  0–0,5% | Totalmente vitrificada, densa, translúcida quando fina              |
| Grês            |                0,5–2,5% | Vitrificado; abaixo de ~2% é o padrão para canecas do dia a dia     |
| Faiança branca  |                   8–15% | Porosa; depende inteiramente de um esmalte intacto e sem gretamento |
| Terracota       |                   6–15% | Porosa; vasos de plantas e peças de baixa temperatura               |

### A armadilha das argilas “Cone 5–10”

Muitas massas comerciais de grês são anunciadas como **“Cone 5–10”** ou **“média a alta temperatura”**, mas só publicam a absorção no cone 10 (por exemplo, 1,0% no cone 10). Queimada no cone 6, a mesma massa pode ficar em **4–6% de absorção**. Uma caneca feita com argila pouco vitrificada pode **transpirar** umidade pelo pé sem esmalte, manchar na lava-louças, criar mofo dentro de microfissuras de gretamento ou trincar por choque térmico no micro-ondas.

Antes de confiar em qualquer argila para louça de alimentos ou bebidas no seu cone, faça um **teste de fervura com 2 pesagens** em uma barra ou anel queimado sem esmalte:

1. Pese a peça seca queimada (`firedWeight`).
2. Deixe-a submersa em água fervente por 2 horas (ou ferva por 1 hora e deixe esfriar na água durante a noite), seque a água superficial com um pano úmido e pese novamente (`soakedWeight`).
3. Calcule `absorption % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

Você pode fazer tanto o teste rápido de fervura com 2 pesagens quanto os cálculos completos ASTM C373 de porosidade aparente e densidade aparente na [Calculadora de Vitrificação e Absorção](/vitrification), e comparar dados publicados entre massas comerciais no [Diretório de Argilas Padrão](/clays).

## Ajuste do esmalte, inversão do quartzo e expansão térmica {#glaze-fit}

O **ajuste do esmalte** descreve a tensão mecânica entre a camada de esmalte resfriada e a massa cerâmica:

- **Gretamento (esmalte sob tração):** O esmalte contraiu _mais_ do que a argila no resfriamento e se puxou até abrir uma rede de fissuras. O gretamento imediato ocorre já no forno; o **gretamento tardio** pode surgir semanas ou meses depois — especialmente em massas porosas que expandem devagar ao absorver umidade do ar ou da lavagem.
- **Descascamento (esmalte sob compressão):** A argila contraiu _mais_ do que o esmalte no resfriamento, forçando o esmalte a flambar e soltar lascas em bordas afiadas, alças e cantos. O descascamento é um risco sério à segurança alimentar, porque lascas de vidro cortantes podem se desprender na comida.
- **Compressão (ajuste saudável):** Uma leve compressão sobre o esmalte fortalece a peça e evita o gretamento sem avançar até o descascamento.

### Por que não basta subtrair o COE do esmalte do WAK da argila

Fichas técnicas de argilas na Europa e em partes da Ásia frequentemente publicam um **WAK** (coeficiente de expansão térmica, em geral `×10⁻⁶ / °C` entre 20–400 °C ou 20–500 °C), e calculadoras de esmalte estimam um COE aditivo a partir de fatores de óxidos. É tentador subtrair os dois números e declarar que o esmalte “ajusta”. **Não confie apenas nessa subtração.**

- Fórmulas aditivas de COE de óxidos (Appen, English & Turner) são aproximações calibradas para vidros transparentes simples, não para foscos cristalinos, esmaltes ricos em boro ou esmaltes ricos em lítio.
- Massas cerâmicas contêm **quartzo** cristalino livre, que passa por uma **inversão alfa-beta do quartzo** brusca e reversível a 573 °C (1.063 °F), além da inversão da cristobalita por volta de 220 °C se a sílica se converter durante a queima. Esse aperto de compressão em degrau não aparece com clareza em um número de WAK medido entre 20–400 °C.
- Velocidade de queima, espessura do esmalte e dissolução na interface massa-esmalte alteram todos o estado real de tensões.

### Maneiras confiáveis de testar o ajuste do esmalte

1. **Teste de choque térmico água fervente → água gelada (BWIW):** Mergulhe uma prova esmaltada em água fervente por 5–10 minutos e passe-a imediatamente para água com gelo. Repita por vários ciclos e passe tinta ou chá forte na superfície para revelar gretamento fino.
2. **Teste água gelada → água fervente (IWCT) / autoclave:** Alterne ciclos frios e quentes (ou pressão de vapor) para detectar gretamento tardio mais cedo.
3. **Referência empírica na sua própria argila:** Depois de testar 3–4 esmaltes em uma massa específica no seu cone, o Glazecalc compara a expansão calculada de qualquer esmalte novo com seus próprios marcos de testes **aprovados**, **gretados** e **descascados** nessa mesma argila — sinalizando explicitamente esmaltes foscos, ricos em boro e com lítio, nos quais o COE calculado prevê menos bem.

## Argilas escuras de ferro e manganês {#dark-clays}

Massas cerâmicas marrom-escuras, pintadas e pretas devem sua cor a teores mais altos de **óxido de ferro (Fe₂O₃)**, **ilmenita granular** ou **dióxido de manganês (MnO₂)**. Têm visual marcante, mas exigem cuidado extra na queima e na esmaltação:

- **Liberação de gases e furinhos:** Carbono, enxofre e reduções de ferro/manganês liberam gases já tarde na queima. Faça o biscoito devagar entre 700–950 °C com boa ventilação no forno (visores abertos ou exaustor downdraft ligado) para queimar toda a matéria orgânica antes de esmaltar.
- **Empolamento e superqueima:** Argilas ricas em ferro têm uma janela de vitrificação mais estreita. Queimar apenas meio cone acima — ou segurar tempo demais no patamar de pico — pode aprisionar bolhas de gás dentro da massa amolecida, causando bolhas permanentes na superfície (**empolamento**).
- **Mudança de cor e bolhas no esmalte:** Ferro e manganês migram pela interface massa-esmalte para esmaltes claros, tingindo transparentes de âmbar quente ou marrom e às vezes deixando esmaltes brancos de estanho/zircônio pintados ou cheios de bolhas. Teste sempre os esmaltes diretamente na sua argila escura antes de encher uma fornada inteira.

## Acompanhando argilas no Glazecalc {#tracking-clays}

Você não precisa de uma receita de lote de matérias-primas para usar as ferramentas de argilas do Glazecalc:

- Consulte dados técnicos publicados no [Diretório de Argilas Padrão](/clays) ou compare minerais argilosos crus lado a lado em [Comparar Matérias-Primas](/materials/compare).
- Comece a partir de uma massa comercial padrão ou adicione sua argila do ateliê/reciclada apenas pelo nome, registre corpos de prova SHAB e testes de fervura, e vincule os esmaltes testados diretamente à massa em que foram queimados.
- Se você formula suas próprias massas cerâmicas, barbotinas de fundição ou engobes a partir de matérias-primas, abra os controles opcionais de receita e água de barbotina para calcular química de óxidos, equilíbrio plástico/não plástico e metas de densidade específica.

## Fontes {#sources}

- [ASTM C373-18: Métodos de ensaio padrão para determinação da absorção de água e propriedades associadas de produtos cerâmicos queimados](https://www.astm.org/c0373-18.html)
- [Orton Ceramic Foundation: Referência de cones pirométricos e trabalho térmico](https://www.ortonceramic.com/pyrometric-cones)
- [Referência Digitalfire: Ensaio SHAB (método de corpo de prova de retração e absorção)](https://digitalfire.com/test/shab)
- [Referência Digitalfire: Ensaio de choque térmico BWIW para ajuste de esmalte](https://digitalfire.com/test/bwiw)
- [Referência Digitalfire: Ensaio IWCT em água gelada para gretamento](https://digitalfire.com/test/iwct)
- [Referência Digitalfire: Vitrificação de massas cerâmicas e absorção de água](https://digitalfire.com/glossary/vitrification)
- [Referência Digitalfire: Inversão do quartzo e compressão do esmalte](https://digitalfire.com/glossary/quartz+inversion)
- [Plainsman Clays: Dados técnicos e guias de queima de massas cerâmicas](https://plainsmanclays.com/)
- [Laguna Clay Company: Fichas técnicas de massas cerâmicas](https://www.lagunaclay.com/clays)
- [Standard Ceramic Supply: Especificações e faixas de queima de massas cerâmicas](https://www.standardceramic.com/clay-bodies)
