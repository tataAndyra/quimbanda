export interface SymbologyTreatiseSection {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  epigraph: string;
  epigraphAuthor: string;
  paragraphs: string[];
  keyPrinciples: {
    term: string;
    origin: string;
    definition: string;
  }[];
}

export interface SacredSymbol22 {
  id: string;
  number: number;
  name: string;
  tupiEtymology: string;
  subtitle: string;
  file: string;
  category:
    | "Fogo, Guerra & Comando"
    | "Mata, Fauna & Cura"
    | "Noite, Morte & Transmutação"
    | "Sorte, Riqueza & Sedução"
    | "Elementos, Terra & Objetos";
  element: string;
  commonEnergy: string;
  graphicAnatomy: string;
  ancestralArtRoot: string;
  kingdomResonance: string[];
  ritualApplication: string;
  invocationMantra: string;
}

export interface GeometricStrokePrinciple {
  id: string;
  name: string;
  indigenousTerm: string;
  bantuTerm: string;
  description: string;
  magicalFunction: string;
  svgPath: string;
}

export interface TridentTypology {
  id: string;
  name: string;
  subtitle: string;
  polarity: string;
  geometryDescription: string;
  esotericMeaning: string;
  identificationKey: string;
  associatedLineages: string;
  svgPaths: string[];
}

export interface PontoRiscadoElement {
  id: string;
  name: string;
  category: "Geometria & Campo" | "Cruzes & Estrelas" | "Armas & Ferramentas" | "Astros, Elementos & Sinais";
  subtitle: string;
  meaning: string;
  howToIdentify: string;
  kingdomsAndEntities: string;
  svgPaths: string[];
}

export interface PontoReadingStep {
  stepNumber: number;
  title: string;
  question: string;
  instruction: string;
  example: string;
}

export interface SacredPigment {
  id: string;
  name: string;
  indigenousAndBantuName: string;
  colorHex: string;
  badgeClass: string;
  materialOrigin: string;
  spiritualEssence: string;
  whenToUse: string;
  rulingKingdoms: string;
  prohibitionOrTaboo: string;
}

export interface KingdomSignatureArchetype {
  id: string;
  kingdomId: string;
  kingdomName: string;
  signatureTitle: string;
  subtitle: string;
  rulingPair: string;
  geometryBreakdown: string[];
  activationProtocol: string;
  magicalPurpose: string;
  svgPaths: string[];
}

export interface SealSynergyCombo {
  id: string;
  seal1Id: string;
  seal2Id: string;
  title: string;
  formula: string;
  purpose: string;
  ritualExecution: string;
  invocation: string;
}

export const geometricStrokePrinciples: GeometricStrokePrinciple[] = [
  {
    id: "eixo-vertical",
    name: "O Eixo Vertical (Pilar do Espírito)",
    indigenousTerm: "Yvyra-Ypy (Tronco Primordial)",
    bantuTerm: "Mukula (Eixo entre Mundos)",
    description:
      "A linha reta vertical que corta o espaço de cima a baixo. Na arte ancestral, representa a árvore sagrada, a coluna vertebral do pajé e a ligação direta entre o invisível e o solo onde o pé pisa.",
    magicalFunction:
      "Autoridade, chamado direto, descida de força espiritual sobre o assentamento e firmeza inabalável.",
    svgPath: "M 20 4 L 20 36 M 15 9 L 20 4 L 25 9 M 16 36 L 24 36"
  },
  {
    id: "linha-kalunga",
    name: "O Eixo Horizontal (Limiar da Kalunga)",
    indigenousTerm: "Y-Syry (Lâmina d'Água / Horizonte)",
    bantuTerm: "Lumbu / Linha de Kalunga",
    description:
      "O traço horizontal que divide o mundo visível dos vivos do mundo profundo dos ancestrais e encantados. É a superfície do rio, do mar e da própria terra do cemitério.",
    magicalFunction:
      "Estabelecer fronteira ritual, separar o profano do sagrado e selar uma passagem espiritual.",
    svgPath: "M 4 20 L 36 20 M 8 25 L 32 25 M 14 15 L 26 15"
  },
  {
    id: "cruzamento-encruza",
    name: "O Cruzamento (O Ponto de Ignição)",
    indigenousTerm: "Pé-Asab (Caminho que se Cruza)",
    bantuTerm: "Yowa / Dikenga",
    description:
      "O ponto exato onde a linha do espírito corta a linha da matéria. Para os nossos antepassados, toda interseção gráfica é uma porta aberta onde os guardiões vigiam e cobram tributo.",
    magicalFunction:
      "Abertura de caminhos, invocação imediata de Exu e Pombagira e ponto onde o feitiço ganha movimento.",
    svgPath: "M 20 4 L 20 36 M 4 20 L 36 20 M 15 15 L 25 25 M 25 15 L 15 25"
  },
  {
    id: "receptaculo-kuia",
    name: "O Arco e o Círculo (A Kuia e o Casulo)",
    indigenousTerm: "Kuîa / Ysoko (Vaso e Casulo)",
    bantuTerm: "Kundu / Ngombo",
    description:
      "As linhas curvas, meias-luas e câmaras fechadas que aparecem nos símbolos ancestrais. Funcionam como a cabaça ritual, a urna funerária de barro ou o casulo que retém, gesta e transmuta a força.",
    magicalFunction:
      "Contenção de energia, gestação de feitiço, transmutação silenciosa e recepção de libação e sangue.",
    svgPath: "M 8 16 C 8 30, 32 30, 32 16 M 12 16 L 28 16 M 20 10 C 17 10, 17 14, 20 14 C 23 14, 23 10, 20 10 Z"
  },
  {
    id: "ponta-flecha-tridente",
    name: "O Ângulo Agudo (Flecha, Garra e Tridente)",
    indigenousTerm: "Hu'y / Îaguara-rãîa (Flecha e Presa)",
    bantuTerm: "Mbele (Faca / Lâmina de Corte)",
    description:
      "Os vértices pontiagudos, zigue-zagues de serpente (Mboîa) e pontas de lança. Na pintura de guerra indígena e na ferraria de Exu, o ângulo agudo perfura o véu astral e direciona a intenção.",
    magicalFunction:
      "Ataque espiritual, defesa de tronqueira, quebra de miasmas, envio de demanda justa e proteção ativa.",
    svgPath: "M 20 36 L 20 8 M 12 16 L 20 6 L 28 16 M 10 24 L 20 16 L 30 24"
  },
  {
    id: "espiral-metamorfose",
    name: "A Espiral e a Metamorfose (O Giro e o Sopro)",
    indigenousTerm: "Ybytu / Ysoko (Redemoinho e Transmutação)",
    bantuTerm: "Kizinga (Espiral do Tempo)",
    description:
      "Traços sinuosos ou espiralados que imitam a fumaça do petum (tabaco), o giro da serpente no chão da mata e o movimento de metamorfose da vida e da morte.",
    magicalFunction:
      "Transmutação de destino, conexão com os espíritos antigos (Abaúna), elevação da reza e virada de sorte.",
    svgPath: "M 20 20 C 20 16, 25 16, 25 20 C 25 26, 14 26, 14 19 C 14 11, 29 11, 29 21 C 29 31, 10 31, 10 18"
  }
];

export const symbologyTreatiseSections: SymbologyTreatiseSection[] = [
  {
    id: "arte-ancestrais-origem",
    numeral: "I",
    title: "A Verdadeira Arte dos Ancestrais: Sangue, Floresta e Grafismo de Poder",
    subtitle: "Por que para os povos originários de Pindorama o traço nunca foi enfeite, mas feitiçaria viva na pele e no barro",
    epigraph:
      "Antes de existir papel ou tinta estrangeira, nossos antigos já escreviam o nome dos espíritos na casca da árvore, no couro da onça, no barro da igaçaba e na própria carne com sumo de jenipapo e urucum.",
    epigraphAuthor: "Tradição Oral da Família Ka'auna",
    paragraphs: [
      "Para compreender a simbologia mágica da nossa linhagem, é preciso primeiro arrancar dos olhos a visão europeia que reduz a arte a um quadro decorativo. Entre os povos originários de Pindorama — dos quais descende o sangue e a memória desta tradição — jamais existiu separação entre arte, guerra, caça, cura e feitiçaria. O ato de traçar uma linha sobre o corpo, sobre uma cabaça ritual (Kuîa) ou sobre o chão de terra batida (Yby) era chamado de revestir-se da pele espiritual (Pire-Anga).",
      "Quando o pajé ou o guerreiro (Guarini) desenhava sobre o próprio corpo os padrões geométricos da jiboia (Mboîa), as malhas da onça (Îaguara), o casulo de metamorfose (Ysoko) ou as nervuras da folha sagrada (Ka'a), ele não estava 'imitando' a natureza: ele estava abrindo seu campo para que a energia daquela falange habitasse seus braços, sua visão e seu bote. O desenho funcionava como uma chave de chamada e um pacto visível entre o humano e os encantados da floresta.",
      "Essa escrita ancestral utilizava três veículos materiais de poder que até hoje fundamentam a nossa magia: o negro profundo do Jenipapo (ligado à noite Pytuna, à invisibilidade mágica e ao mistério do que se oculta na sombra), o vermelho vivo do Urucum (ligado ao sangue, ao fogo primordial Tatá e à vitalidade combativa) e a argila branca de fundo de rio, a Tabatinga (ligada aos ossos dos antepassados Ypykuéra e à comunicação com os mortos). Cada traço carregava sopro (Ybytu), saliva, reza e intenção."
    ],
    keyPrinciples: [
      {
        term: "Ku'atipó / Pire-Anga",
        origin: "Raiz Tupi-Guarani",
        definition:
          "O grafismo sagrado traçado sobre o corpo ou objeto ritual; funciona como uma 'segunda pele espiritual' que identifica o portador diante dos espíritos da mata e da noite."
      },
      {
        term: "Jenipapo & Carvão",
        origin: "Alquimia Vegetal Nativa",
        definition:
          "A tinta escura extraída do fruto verde ou da brasa apagada. Simboliza o ocultamento, o fechamento de corpo e o pacto indelével que não sai com água comum."
      },
      {
        term: "Urucum & Sangue",
        origin: "Alquimia de Força Vital",
        definition:
          "O pigmento rubro que desperta o calor, a coragem de demanda, a presença solar (Koaracy) e a alimentação da força vital nas firmezas."
      },
      {
        term: "Igaçaba (Urna de Passagem)",
        origin: "Arqueologia Espiritual Indígena",
        definition:
          "Os grandes vasos funerários indígenas inteiramente cobertos por labirintos e linhas geométricas que guiavam a alma (Anga) em sua transmutação."
      }
    ]
  },
  {
    id: "encontro-tupi-bantu",
    numeral: "II",
    title: "O Encontro do Grafismo Indígena com a Pemba Bantu-Kongo",
    subtitle: "Como a escrita mágica das matas fundiu-se ao Cosmograma da Dikenga e gerou a ciência dos Pontos Riscados e Sigilos",
    epigraph:
      "Quando o Nganga africano riscou a terra do Brasil com a pemba branca, o espírito do Pajé antigo reconheceu o traço: ambos sabiam que o chão é a porta dos mortos.",
    epigraphAuthor: "Fundamento Ypykuéra",
    paragraphs: [
      "A feitiçaria brasileira nasceu do cruzamento de duas ciências gráficas milenares que se reconheceram no segredo da noite colonial. De um lado, o conhecimento indígena da terra, das marcas de árvores, das pedras de raio (Itá) e dos sinais de caça e pajelança da floresta; de outro, a altíssima ciência cosmológica dos povos Bantu (Kongo, Kimbundu e Umbundu), trazida pelos sacerdotes Nganga e Kimbanda.",
      "Na tradição Kongo, o universo é compreendido através da Dikenga dia Kongo: a cruz sagrada onde a linha horizontal (Kalunga) divide o mundo físico dos vivos (Ku-Nseke) do mundo ancestral dos espíritos (Ku-Mpemba), enquanto a linha vertical conecta o zênite da força solar à meia-noite profunda. Ao riscar o chão com a Mpemba (o giz de argila branca retirado do leito das águas, morada dos antepassados) ou com o carvão da fogueira, o sacerdote abria fisicamente um portal geométrico.",
      "Da fusão entre o grafismo indígena de poder e a escrita cosmológica Bantu nasceu a nossa ciência de Pontos Riscados, Firmas e Selos. Um símbolo mágico verdadeiro nunca é um traço vazio: ele é um condensador energético. Suas retas conduzem a eletricidade espiritual, seus cruzamentos travam ou destravam destinos, e seus círculos aprisionam ou irradiam a presença dos espíritos."
    ],
    keyPrinciples: [
      {
        term: "Mpemba (Pemba Sagrada)",
        origin: "Raiz Kikongo / Kimbundu",
        definition:
          "Argila calcária branca das profundezas da Kalunga. Escrever com pemba é escrever com a própria substância mineral dos antepassados."
      },
      {
        term: "Ponto Riscado & Firma",
        origin: "Ciência Gráfica de Terreiro",
        definition:
          "Diagrama geométrico traçado no chão, na tábua, no alguidar ou no metal para chamar uma força específica, selar um trabalho ou trancar a porteira."
      },
      {
        term: "Condensador de Ngolo / Anga",
        origin: "Física Oculta da Magia",
        definition:
          "Propriedade pela qual um símbolo consagrado continua pulsando e mantendo a ordem espiritual ativa mesmo depois que a vela termina de queimar."
      }
    ]
  },
  {
    id: "arquitetura-dos-simbolos",
    numeral: "III",
    title: "O Heptagrama Flamejante e a Escrita das Correntes de Energia",
    subtitle: "A geometria septenária da coroa Ka'auna e os 22 grafismos autorais de forças primordiais",
    epigraph:
      "Cada traço nascido da mão de quem carrega o sangue antigo é uma chave que destranca o invisível: ali dormem o fogo, a onça, a moeda, o casulo e a morte.",
    epigraphAuthor: "Tata Andyrá — Família Ka'auna",
    paragraphs: [
      "No topo da nossa arquitetura simbólica brilha o Heptagrama Flamejante — a Estrela de 7 Pontas. Diferente das figuras pares que repousam em equilíbrio estático, o número sete é assimétrico, ígneo e perpétuo: ele mantém a roda do destino em giro constante sob a chama central do Maioral.",
      "Integrados a essa visão, os 22 Grafismos Autorais Ypykuéra foram desenhados pela própria mão do fundador como a escrita visual das forças que movem a Quimbanda e a natureza bruta. Cada símbolo condensa uma corrente específica de espíritos em comum energia: desde a rebeldia cósmica de Anhangá e o fogo infernal de Anhangaratá, até a metamorfose silenciosa do casulo de Ysoko, a balança de riqueza e pobreza de Caramenguá, o fascínio noturno do cabaré em Syguaraiy e a sorte nos jogos de Tecoara-Itaiúba.",
      "Contemplar, traçar ou consagrar um desses selos durante um estudo ou ritual é invocar diretamente a qualidade energética que ele encerra: a fúria da guerra (Guarini), o instinto animal e entomológico da floresta (Îaguara), a ciência das poções (Posanongara) ou a resistência indestrutível do sangue ancestral indígena e preto (Abaúna)."
    ],
    keyPrinciples: [
      {
        term: "Heptagrama Flamejante",
        origin: "Selo Maior da Tradição",
        definition:
          "A estrela sagrada de 7 pontas que governa o movimento perpétuo da Quimbanda Ypykuéra sob a chama do Maioral."
      },
      {
        term: "Grafismo de Corrente Energética",
        origin: "Escrita Mágica Autoral",
        definition:
          "Símbolo que sintetiza a natureza vibratória de um agrupamento de espíritos em comum energia (fogo, mata, sorte, cabaré, metamorfose, morte, cura ou guerra)."
      }
    ]
  },
  {
    id: "ciencia-pontos-riscados-marabo",
    numeral: "IV",
    title: "Ciência Ancestral e Sabedoria Herdada pelo Grande Marabô nos Pontos Riscados",
    subtitle: "O fundamento tradicional dos tridentes (quadrado, redondo, em V e duplo), da geometria sagrada e da identificação de firmas na Quimbanda",
    epigraph:
      "Na Ciência Ancestral e na Sabedoria Herdada pelo Grande Marabô, nenhum risco de pemba é jogado ao acaso: o tridente quadrado crava a lei do homem na terra, o tridente redondo abre o cálice da mulher no astral, e cada cruzamento tem nome, reino e função.",
    epigraphAuthor: "Ciência Ancestral — Sabedoria Herdada pelo Grande Marabô",
    paragraphs: [
      "Na verdadeira Quimbanda, um Ponto Riscado jamais é um desenho aleatório ou uma invenção vaidosa. Ele é uma escritura jurídica espiritual, um circuito eletromagnético e a assinatura de identidade (firma) de um espírito coroado. Na Ciência Ancestral e na Sabedoria Herdada pelo Grande Marabô — o grande comandante das Sete Encruzilhadas e dos trilhos, senhor das línguas, da alta estratégia e da sabedoria escrita dos antigos mestres africanos — o quimbandeiro tem a obrigação de saber ler cada traço riscado no chão ou na tábua.",
      "A primeira chave de identificação está na anatomia do Tridente (o Garfo de Exu e Pombagira). As três pontas do tridente representam a tríade fundamental do movimento mágico: Impulso, Caminho e Realização (ou Terra, Fogo e Astral). Quando a base do tridente é QUADRADA (reta, em ângulos de 90 graus), ela revela polaridade masculina, telúrica, estrutural e direta: é a marca de Exu, da guarda firme de porteira, da lei reta e da ação concreta na matéria. Quando a base do tridente é REDONDA (em meia-lua ou cálice), ela revela polaridade feminina, magnética, receptiva e envolvente: é a marca inconfundível de Pombagira e das forças lunares e fluídicas que operam pelo encantamento, pela sedução e pela transmutação interna.",
      "Ao redor do tridente, cada figura geométrica e cada ferramenta acoplada narra quem é a entidade, de qual dos 7 Reinos ela responde e o que aquele ponto está executando: se o ponto está contido dentro de um círculo (guarda, concentração e escudo) ou aberto para o mundo (expansão, busca e ataque); se carrega a cruz do Cruzeiro e das Almas, a caveira e a foice da Kalunga Pequena, a seta e a cobra das Matas, a moeda e a taça da Lira, ou as ondas da Kalunga Grande. Conhecer essa gramática ancestral é honrar a inteligência dos nossos mais velhos e impedir que a sabedoria sagrada se perca em rabiscos sem fundamento."
    ],
    keyPrinciples: [
      {
        term: "Tridente Quadrado (Reto)",
        origin: "Polaridade Masculina / Exu",
        definition:
          "Base em ângulo reto de 90º. Indica força telúrica, estrutura material, guarda direta de tronqueira, comando hierárquico e ação incisiva de Exu."
      },
      {
        term: "Tridente Redondo (Meia-Lua)",
        origin: "Polaridade Feminina / Pombagira",
        definition:
          "Base curva em forma de cálice ou lua. Indica força magnética, receptiva, astral, domínio emocional e feitiçaria envolvente de Pombagira."
      },
      {
        term: "Ciência Ancestral — Sabedoria Herdada pelo Grande Marabô",
        origin: "Alta Ciência Gráfica & Estratégica",
        definition:
          "Sabedoria ancestral herdada pelo Grande Marabô que exige rigor absoluto no risco da pemba: leitura exata de polaridades, reinos, armas, astros e vetores."
      },
      {
        term: "Campo Fechado vs. Aberto",
        origin: "Regra do Círculo no Ponto",
        definition:
          "Ponto cercado por círculo retém, protege e firma a energia no local; ponto sem círculo projeta, irradia e lança a força para fora."
      }
    ]
  },
  {
    id: "alquimia-cores-pemba-pigmentos",
    numeral: "V",
    title: "As Sete Cores da Pemba e a Alquimia Mineral, Vegetal e de Sangue do Traço",
    subtitle: "Por que a substância física com que você risca o ponto determina qual camada de Ku-Mpemba e qual Reino responde ao chamado",
    epigraph:
      "Quem risca ponto sem conhecer o sangue da terra com que escreve é como quem tenta acender fogo debaixo d'água: a argila branca chama o osso do morto, o carvão esconde na noite, o urucum e o sangue acordam a guerra.",
    epigraphAuthor: "Fundamento Litúrgico Ka'auna",
    paragraphs: [
      "Na Quimbanda de raiz e na feitiçaria originária de Pindorama, a matéria com que o símbolo é traçado nunca é neutra. O traço gráfico é o corpo geométrico da ordem, mas o pigmento (a substância mineral, vegetal ou animal que toca o chão, a tábua ou a pele) é o sangue condutor que alimenta esse circuito. Antes da industrialização dos gizes comerciais, nossos antigos extraíam cada cor diretamente das entranhas da terra, da seiva das árvores e das brasas da fogueira ritual.",
      "A Pemba Branca (Mpemba / Tabatinga), retirada do barro branco do fundo dos rios, carrega a frieza luminosa dos ossos dos antepassados e da própria Kalunga: ela ilumina o invisível, abre a comunicação com o Reino das Almas e do Cruzeiro, firma a paz de guarda e chama a clareza oracular. Já a Pemba Preta (feita da brasa de madeira de lei apagada no marafo ou do sumo oxidado do Jenipapo) é o veículo de Pytuna: oculta o feiticeiro, fecha o corpo contra olhos inimigos, sela trabalhos de Kalunga Pequena e tranca passagens no escuro.",
      "Quando o trabalho exige calor, vitalidade combativa, paixão ou cobrança imediata, entra em cena a Pemba Vermelha (consagrada com Urucum, pó de telha queimada, sangue ritual ou dendê): ela acorda instantaneamente a corrente de Tatá, Guarini e Syguaraiy nas Encruzilhadas e na Lira. Do mesmo modo, a Pemba Amarela (ocre dourado / Itaiúba) atrai a frequência solar do ouro e da fortuna; a Pemba Verde (folha macerada / Ka'a) desperta os espíritos curadores e caçadores das Matas; a Pemba Roxa sintoniza a transmutação profunda de Ysoko e das Almas; e o traço de Pólvora com Enxofre (Tuia) funciona como o raio de Anhangaratá que explode miasmas e devolve feitiços na mesma hora."
    ],
    keyPrinciples: [
      {
        term: "Mpemba / Tabatinga (Branco)",
        origin: "Argila de Fundo de Rio",
        definition:
          "Substância mineral ligada aos ossos dos ancestrais (Ypykuéra/Bakulu). Abre portais de comunicação, firma guarda, clareia a visão e governa Almas, Cruzeiro e Praia."
      },
      {
        term: "Carvão & Jenipapo (Preto)",
        origin: "Brasa Extinta & Fruto Nativo",
        definition:
          "Pigmento de absorção e ocultamento (Pytuna). Tranca caminhos de inimigos, oculta o rastro espiritual e rege operações severas de Kalunga e Meia-Noite."
      },
      {
        term: "Urucum, Tijolo & Menga (Vermelho)",
        origin: "Seiva Rubra & Força Vital",
        definition:
          "Condutor de calor, guerra (Guarini), desejo (Syguaraiy) e movimento imediato. Acorda os guardiões de Encruzilhada e Lira para ação rápida."
      },
      {
        term: "Tuia de Pólvora & Enxofre",
        origin: "Alquimia Ígnea de Choque",
        definition:
          "Traçado explosivo usado sobre pontos de desmanche e demanda (Anhangaratá) para romper larvas astrais, quebrar amarrações e expulsar cargas."
      }
    ]
  },
  {
    id: "ferro-forjado-nganga-assentamento",
    numeral: "VI",
    title: "A Ciência do Ferro Forjado, do Barro e da Madeira: Do Símbolo Riscado ao Assentamento Vivo",
    subtitle: "Como a geometria bidimensional do Ponto Riscado se materializa tridimensionalmente na ferramenta de ferro e na carga da Nganga",
    epigraph:
      "O ponto riscado no chão é a planta arquitetônica do espírito; o ferro forjado no fogo e cravado na terra do alguidar é o corpo físico onde o Guardião passa a morar na terra.",
    epigraphAuthor: "Tradição de Forja & Assentamento Ypykuéra",
    paragraphs: [
      "Todo estudante sério de Quimbanda precisa compreender a ponte sagrada entre o Ponto Riscado e a Ferramenta de Assentamento (o Ferro de Exu e Pombagira). Quando um espírito dá seu ponto riscado na pemba, ele está revelando a sua anatomia energética. Quando chega o momento de assentar essa força (criar o seu trono físico, a sua Nganga ou panela de fundamento), aquele mesmo desenho deixa de ser apenas um traço no chão e é forjado no ferro em brasa pelo ferreiro ritual.",
      "O Ferro (extraído das entranhas da rocha Itá e domado pelo fogo Tatá a golpes de marreta) é o metal supremo de Exu porque possui condutividade magnética, resistência secular e memória vibratória. Uma ferramenta de Exu ou Pombagira legítima reproduz fielmente no ferro a morfologia do seu ponto: a base quadrada ou redonda, o número exato de tridentes, a direção das setas, a espada, a chave, a foice, a moeda ou a serpente soldada na haste. Cravado dentro do alguidar de barro ou da panela de ferro — sobre a carga secreta de terras dos 7 Reinos, pós vegetais (Ka'a), minerais, ouro, prata e o sacrifício vital — o ferro funciona como uma antena parabólica espiritual que mantém a presença da entidade ancorada 24 horas por dia.",
      "Ao lado do ferro e do barro, a arte ancestral também consagra a Madeira (Yvyra) e a Cabaça (Kuia). Os bastões de comando, os cabos de punhais, as tábuas de jogo e os maracás indígenas-quimbandeiros são gravados a fogo (pirografia ritual) ou entalhados na lâmina com os 22 Selos Ypykuéra e as firmas dos Guardiões. Assim, ferro, barro, pedra e madeira tornam-se extensões vivas do próprio corpo do Tata e da falange espiritual."
    ],
    keyPrinciples: [
      {
        term: "Ferramenta de Ferro Forjado",
        origin: "Metalurgia Sagrada de Exu",
        definition:
          "Materialização tridimensional do Ponto Riscado em ferro batido no fogo; funciona como antena magnética e esqueleto físico do assentamento."
      },
      {
        term: "Nganga / Panela de Fundamento",
        origin: "Raiz Bantu-Kongo & Quimbanda",
        definition:
          "O receptáculo sagrado (de barro ou ferro) contendo terras, folhas, ossos, minerais e sangue onde o espírito firma sua morada perpétua no terreiro."
      },
      {
        term: "Ferro Chumbado vs. Ferro de Passagem",
        origin: "Arquitetura de Tronqueira",
        definition:
          "Ferros chumbados na base guardam e estruturam o solo da casa; ferros móveis sobre a carga permitem direcionamento dinâmico em trabalhos."
      },
      {
        term: "Gravação a Fogo e Lâmina",
        origin: "Arte Ritual em Madeira e Cuia",
        definition:
          "Inscrição permanente de firmas e dos 22 Selos Ypykuéra em tábuas oraculares, coités (kuias), cabos de facas e portes de tronqueira."
      }
    ]
  },
  {
    id: "quatro-classes-operativas-pontos",
    numeral: "VII",
    title: "As Quatro Classes Operativas de Pontos Riscados e o Segredo de Sua Ativação",
    subtitle: "A diferença prática entre Ponto de Chamada, Ponto de Firmeza, Ponto de Trancamento e Ponto de Demanda, e como acender e recolher cada um",
    epigraph:
      "Riscar a pemba sem soprar o fumo, sem pingar o marafo e sem cravar a vela no nó da linha é desenhar um corpo sem soprar-lhe a alma.",
    epigraphAuthor: "Preceito de Chão da Quimbanda",
    paragraphs: [
      "Dentro do barracão e no trabalho de campo (encruzilhada, mata, cemitério, cruzeiro ou praia), os Pontos Riscados dividem-se em quatro grandes classes operativas que jamais devem ser confundidas pelo sacerdote. A primeira é o PONTO DE CHAMADA (ou Ponto de Incorporação e Consulta): geralmente aberto ou semi-aberto, focado na assinatura pessoal (firma) da entidade e no eixo do seu Reino, desenhado diante do trono ou da mesa de jogo para abrir o canal imediato de voz e presença do espírito.",
      "A segunda classe é o PONTO DE FIRMEZA E GUARDA: obrigatoriamente fechado por um círculo, escudo, quadrado ou heptagrama protetor, onde as armas (espadas, chaves, tridentes) apontam para a entrada do recinto ou cercam o nome de quem está sendo protegido; sua função é blindar o terreiro, a casa ou o comércio contra invasores. A terceira classe é o PONTO DE TRANCAMENTO, AMARRAÇÃO OU CONTENÇÃO: utiliza quadrados duplos, cruzes de catacumba, chaves viradas, correntes e tridentes voltados para dentro ou para baixo, servindo tanto para amarrar uma situação afetiva/financeira quanto para prender e isolar a ação de um inimigo declarado.",
      "A quarta e mais severa classe é o PONTO DE DEMANDA, CORTE E DESMANCHE (Ponto de Fogo): desenhado sem círculo de retenção, com tridentes em 'V' (ponta de lança), flechas, foices e ângulos agudos apontados para o alvo externo, quase sempre carregado com Tuia de Pólvora e Enxofre. Para ativar qualquer um desses pontos após o risco da pemba, cumpre-se a tríade de ignição: crava-se a vela acesa exatamente sobre os nós de cruzamento do traço (Tatá), saúda-se com três pingos de bebida ritual (marafo, uísque ou espumante) nas pontas do ponto e sopra-se a fumaça do charuto ou cachimbo (Ybytu/Petum) três vezes sobre o desenho, pronunciando a chamada da falange."
    ],
    keyPrinciples: [
      {
        term: "1. Ponto de Chamada & Voz",
        origin: "Operação de Invocação",
        definition:
          "Firma pessoal do Guardião riscada para trazer sua presença imediata à coroa do médium, à mesa de Búzios ou ao início da gira."
      },
      {
        term: "2. Ponto de Firmeza & Guarda",
        origin: "Operação de Blindagem",
        definition:
          "Diagrama fechado em círculo ou heptagrama que mantém a sentinela espiritual ativa na porteira, sob o alguidar ou na entrada da casa."
      },
      {
        term: "3. Ponto de Trancamento & Laço",
        origin: "Operação de Contenção",
        definition:
          "Geometria de captura com chaves, quadrados, correntes ou cálices fechados para reter fortuna, firmar união ou paralisar um agressor."
      },
      {
        term: "4. Ponto de Demanda & Fogo",
        origin: "Operação Marcial / Desmanche",
        definition:
          "Traçado projetivo em ponta de lança, ativado com fogo, faca ou pólvora para quebrar bruxarias pesadas e devolver ataques à origem."
      }
    ]
  },
  {
    id: "escrita-corpo-patuas-tabuas",
    numeral: "VIII",
    title: "O Fechamento de Corpo na Pele, os Patuás de Sangue e os Selos nos Objetos Rituais",
    subtitle: "Como os 22 Grafismos Ypykuéra e as firmas ancestrais são inscritos no corpo do iniciado, nas quartinhas, nos tambores e nos talismãs",
    epigraph:
      "Quando o símbolo está riscado apenas no chão, você sai do terreiro e deixa o ponto lá; quando o símbolo é cruzado no seu peito, na sola do seu pé e dentro do seu patuá, a encruzilhada caminha com você.",
    epigraphAuthor: "Ensinamento de Fechamento de Corpo Ka'auna",
    paragraphs: [
      "A maior herança da arte indígena de Pindorama (Ku'atipó / Pire-Anga) preservada na Quimbanda Ypykuéra é a certeza de que o próprio corpo humano é o primeiro altar e a primeira tábua sagrada. Nos ritos de confirmação, cruzamento de coroa e fechamento de corpo, os símbolos não ficam restritos ao chão: com a pemba molhada no marafo, com o sumo negro do jenipapo, com o urucum ou com a seiva das ervas maceradas, o Tata traça os selos de poder diretamente sobre os pontos vitais do iniciado — na testa (visão de Iasy-Tatá-Guasu), na nuca (guarda contra traição), no peito (couraça de Guarini e Abaúna), nos pulsos (força de mando) e na planta dos pés (firmeza em Yby).",
      "Da mesma ciência nasce a confecção dos legítimos Patuás, Breves e Talismãs de Quimbanda. Um patuá verdadeiro nunca é um saquinho vazio de comércio: dentro do couro ou do pano da cor do Reino, deposita-se o Selo Ypykuéra ou a firma do Guardião riscada em couro fino, folha seca, metal ou pergaminho virgem, acompanhada da carga de raiz, pó de erva, olho-de-cabra, moeda antiga ou lasca de pedra Itá, tudo costurado ponto a ponto sob reza, fumaça de petum e gotas de bebida ou menga.",
      "Por fim, toda peça litúrgica de um terreiro vivo deve carregar a marca gráfica da sua função: o fundo interno do alguidar recebe o ponto riscado antes de receber a terra e o padê; a sola do sapato ou bota de quem vai pisar em terreno de demanda recebe a cruz de proteção; o couro do tambor e a cabaça do maracá recebem os selos de Ybytu e Tatá para que o som viaje no astral; e a porta de entrada da casa recebe no batente superior o selo discreto que avisa a todo espírito errante que ali mora quem tem Rei, tem Pombagira e tem Ancestral."
    ],
    keyPrinciples: [
      {
        term: "Pire-Anga (Cruzamento Corporal)",
        origin: "Fechamento de Corpo",
        definition:
          "Inscrição ritual de símbolos na testa, nuca, peito, mãos e pés do iniciado para blindar a aura e selar a aliança com os Guardiões."
      },
      {
        term: "Fundo de Alguidar & Quartinha",
        origin: "Segredo de Montagem",
        definition:
          "Todo alguidar de padê ou panela de firmeza deve ter o selo ou ponto riscado no seu fundo interno antes de receber os elementos materiais."
      },
      {
        term: "Patuá Consagrado (Nkotu / Breve)",
        origin: "Talismã Portátil de Poder",
        definition:
          "Amuleto costurado contendo o grafismo sagrado, ervas, minerais e testemunhos, alimentado periodicamente com fumaça e bebida."
      },
      {
        term: "Selo de Batente & Porteira",
        origin: "Guarda de Território",
        definition:
          "Marcação gráfica oculta ou visível nas portas, janelas e cantos do imóvel para impedir a entrada de inveja, cobradores e miasmas."
      }
    ]
  }
];

export const sacredPigments7: SacredPigment[] = [
  {
    id: "pemba-branca-tabatinga",
    name: "1. Pemba Branca (Mpemba / Tabatinga)",
    indigenousAndBantuName: "Tabatinga (Tupi) · Mpemba (Kikongo/Kimbundu)",
    colorHex: "#f5f5f4",
    badgeClass: "bg-stone-200/15 text-stone-100 border-stone-400/50",
    materialOrigin: "Argila calcária branca retirada do leito profundo dos rios e depósitos minerais antigos.",
    spiritualEssence:
      "Representa a substância dos ossos dos antepassados (Ypykuéra / Bakulu), a luz fria de Ku-Mpemba, a clareza da verdade, a paz armada e a comunicação direta entre vivos e mortos.",
    whenToUse:
      "Abertura de consultas oraculares, pontos de chamada geral, firmezas de guarda e proteção, trabalhos de saúde/cura e rituais de elevação e honra ancestral.",
    rulingKingdoms: "Reino das Almas, Reino dos Cruzeiros, Kalunga Grande (Praia) e chamada universal nos 7 Reinos.",
    prohibitionOrTaboo: "Nunca deve ser usada para trabalhos de destruição cega ou ódio mesquinho, pois o branco da Tabatinga cobra justiça cristalina."
  },
  {
    id: "pemba-preta-jenipapo-carvao",
    name: "2. Pemba Preta (Carvão de Brasa & Jenipapo)",
    indigenousAndBantuName: "Jenipapo / Tatá-apagado (Tupi) · Kala / Mpimbi (Bantu)",
    colorHex: "#27272a",
    badgeClass: "bg-zinc-900 text-stone-200 border-zinc-600",
    materialOrigin: "Carvão vegetal de madeira sagrada apagada no marafo, fuligem de caldeirão e sumo oxidado de jenipapo.",
    spiritualEssence:
      "Condensa o manto de Pytuna (a meia-noite absoluta), o segredo inviolável, a absorção de miasmas, a invisibilidade mágica e o poder implacável da terra preta da Kalunga.",
    whenToUse:
      "Ocultamento do feiticeiro contra olhos de inimigos, trancamento de demandas, pontos de Kalunga Pequena (Cemitério), isolamento de parasitas astrais e defesa pesada na meia-noite.",
    rulingKingdoms: "Kalunga Pequena (Cemitério), Reino das Encruzilhadas (ronda da meia-noite) e Reino das Almas.",
    prohibitionOrTaboo: "Jamais risque pemba preta dentro de casa sem saber fechar o campo, para não estagnar o movimento vital do ambiente."
  },
  {
    id: "pemba-vermelha-urucum-menga",
    name: "3. Pemba Vermelha (Urucum, Telha & Sangue)",
    indigenousAndBantuName: "Uruku / Tugûy (Tupi) · Takula / Menga (Bantu)",
    colorHex: "#dc2626",
    badgeClass: "bg-red-950/60 text-red-300 border-red-600/60",
    materialOrigin: "Sementes de urucum maceradas, argila vermelha (takula), pó de tijolo/telha queimada e toque de sangue vital (menga) ou dendê.",
    spiritualEssence:
      "É o próprio fogo do sangue em movimento: desperta o calor de Tatá, a fúria guerreira de Guarini, a vitalidade física, o magnetismo sexual de Syguaraiy e a resposta imediata na matéria.",
    whenToUse:
      "Pontos de guerra e ataque espiritual, abertura urgente de caminhos, trabalhos de paixão, sedução e domínio afetivo, e aquecimento de correntes ou assentamentos frios.",
    rulingKingdoms: "Reino das Encruzilhadas e Reino da Lira (Cabaré).",
    prohibitionOrTaboo: "Não deve ser usada em pessoas com quadro de febre alta, pressão descontrolada ou perturbação mental agitada (prefira a branca ou a verde)."
  },
  {
    id: "pemba-amarela-ocre-itaiuba",
    name: "4. Pemba Amarela / Dourada (Ocre & Itaiúba)",
    indigenousAndBantuName: "Itá-îuba (Pedra Amarela / Ouro em Tupi) · Dourado Solar",
    colorHex: "#f59e0b",
    badgeClass: "bg-amber-950/60 text-amber-300 border-amber-500/60",
    materialOrigin: "Argila ocre amarela natural, pó mineral dourado, açafrão-da-terra (cúrcuma) e partículas de ouro/pirita.",
    spiritualEssence:
      "Sintoniza o brilho de Koaracy (o Sol), a corrente de Caramenguá e Tecoara-Itaiúba: a riqueza material, o comércio próspero, a sorte nos jogos, a realeza e o triunfo público.",
    whenToUse:
      "Pontos de prosperidade, chamada de clientes no comércio, abertura de cofres, consagração de carteiras/moedas e trabalhos com Exus do Ouro e Pombagiras Ciganas.",
    rulingKingdoms: "Reino da Lira, Reino da Praia (riqueza marítima) e Reino das Encruzilhadas.",
    prohibitionOrTaboo: "Exige movimento prático e palavra honrada nos negócios; Exu do Ouro abomina preguiça e promessa não cumprida."
  },
  {
    id: "pemba-verde-kaa-seiva",
    name: "5. Pemba Verde (Seiva de Ka'a & Argila da Mata)",
    indigenousAndBantuName: "Ka'a-rykuera (Sumo da Folha em Tupi) · Nfinda (Floresta Bantu)",
    colorHex: "#10b981",
    badgeClass: "bg-emerald-950/60 text-emerald-300 border-emerald-500/60",
    materialOrigin: "Argila verde combinada ao sumo seco de folhas sagradas maceradas no pilão (arruda, guiné, aroeira, jurema).",
    spiritualEssence:
      "Carrega o sangue vegetal da floresta escura (Ka'auna), a ciência médica de Posanongara e o bote silencioso de Iaguara: cura do corpo, caça astral, vigor biológico e segredo xamânico.",
    whenToUse:
      "Trabalhos de cura física e espiritual, preparo e cruzamento de banhos e garrafadas, firmezas no Reino das Matas e proteção contra feitiços enterrados em árvore ou mato.",
    rulingKingdoms: "Reino das Matas e cruzamentos de cura com o Reino das Almas.",
    prohibitionOrTaboo: "Nunca colha nem use o elemento vegetal sem pedir licença aos guardiões da mata e deixar moeda ou fumo na raiz."
  },
  {
    id: "pemba-roxa-almas-transmutacao",
    name: "6. Pemba Roxa / Violeta (Cruzeiro & Metamorfose)",
    indigenousAndBantuName: "Ysoko (Metamorfose em Tupi) · Coroa das Almas",
    colorHex: "#a855f7",
    badgeClass: "bg-purple-950/60 text-purple-300 border-purple-500/60",
    materialOrigin: "Pigmentos minerais violáceos, sumo de frutos escuros e resinas aromáticas de mirra e benjoim.",
    spiritualEssence:
      "Rege o mistério do casulo de Ysoko e a autoridade espiritual do Cruzeiro: a transmutação profunda da dor em poder, a magia mental elevada, a feitiçaria das Pombagiras de Almas e o corte de obsessores.",
    whenToUse:
      "Rituais de mudança radical de destino, libertação de vícios e depressões espirituais, trabalhos no Cruzeiro e chamadas de Pombagira Rainha das Almas, Maria Mulambo e Rosa Caveira.",
    rulingKingdoms: "Reino dos Cruzeiros, Reino das Almas e Kalunga Pequena.",
    prohibitionOrTaboo: "Exige silêncio e recolhimento mental durante o traçado; não se risca pemba roxa em ambiente de algazarra."
  },
  {
    id: "tuia-polvora-enxofre-fogo",
    name: "7. Pólvora & Enxofre (O Traço de Fogo / Anhangaratá)",
    indigenousAndBantuName: "Anhangaratá (Fogo de Anhangá) · Tuia de Fundanga",
    colorHex: "#f97316",
    badgeClass: "bg-orange-950/60 text-orange-300 border-orange-500/60",
    materialOrigin: "Pólvora negra (fundanga) misturada ao enxofre amarelo e raspa de carvão sobre o risco da pemba.",
    spiritualEssence:
      "Não é um traço passivo, mas um raio aprisionado no chão: quando aceso na ponta do charuto ou da vela, provoca um deslocamento brusco no éter que desintegra miasmas, larvas e amarras.",
    whenToUse:
      "Descarregos pesados de pessoas enfeitiçadas, limpeza de casas sob ataque, quebra de demandas mortais e envio de resposta imediata pela corrente de Anhangaratá.",
    rulingKingdoms: "Reino das Encruzilhadas, Reino das Matas e Kalunga Pequena.",
    prohibitionOrTaboo: "Jamais coloque o rosto ou o corpo diretamente sobre as tuias no ato da ignição; use sempre quantidade medida com segurança e firmeza."
  }
];

export const sacredSymbols22: SacredSymbol22[] = [
  {
    id: "ybytu",
    number: 1,
    name: "YBYTU",
    tupiEtymology: "Ybytu (O Vento, O Ar em Movimento, O Sopro Sagrado)",
    subtitle: "Símbolo dos Espíritos do Ar, da Ventania e do Sopro de Petum",
    file: "/ybytu.png",
    category: "Elementos, Terra & Objetos",
    element: "Ar, Redemoinho & Fumaça de Tabaco (Petum)",
    commonEnergy:
      "Condensa a energia dos espíritos do ar, das ventanias que varrem os caminhos e do sopro ritual. Na magia, é o veículo invisível que carrega a reza sussurrada e a baforada do charuto ou cachimbo através do astral instantaneamente.",
    graphicAnatomy:
      "Traços aéreos e curvas de expansão que evocam o giro do redemoinho, as correntes de vento e a subida da fumaça sagrada.",
    ancestralArtRoot:
      "Para os pajés antigos, Ybytu era o mensageiro que levava o sopro de tabaco (Petum) para curar à distância ou desorientar inimigos na mata.",
    kingdomResonance: ["cruzeiro", "almas", "praia", "matas"],
    ritualApplication:
      "Defumações, consagração de charutos/cachimbos, envio de chamadas espirituais à distância e varredura de miasmas astrais.",
    invocationMantra: "Sopra Ybytu na encruza: leva minha fumaça e traz a resposta no vento!"
  },
  {
    id: "pytuna",
    number: 2,
    name: "PYTUNA",
    tupiEtymology: "Pytuna (A Noite Profunda, A Escuridão Sagrada, A Meia-Noite)",
    subtitle: "Símbolo do Manto Noturno, do Ocultamento e das Rondas da Madrugada",
    file: "/pytuna.png",
    category: "Noite, Morte & Transmutação",
    element: "Escuridão Primordial & Éter da Meia-Noite",
    commonEnergy:
      "Representa a força dos espíritos que governam a escuridão densa e a hora grande da meia-noite. Pytuna não é ausência de luz, mas o útero negro onde a magia é gerada longe dos olhos profanos e onde as rondas noturnas caminham.",
    graphicAnatomy:
      "Arcos de cobertura e eixo de profundidade que formam uma cúpula protetora, simbolizando o véu negro da noite sobre o iniciado.",
    ancestralArtRoot:
      "Ligado à tinta negra do jenipapo oxidado na pele indígena (que tornava o guerreiro invisível na floresta à noite) e à meia-noite (Mpimbi) do cosmograma Bantu.",
    kingdomResonance: ["cemiterio", "almas", "cruzeiro", "encruzilhada"],
    ritualApplication:
      "Trabalhos de ocultamento mágico, invisibilidade espiritual perante inimigos, proteção nas horas altas da noite e vidência noturna.",
    invocationMantra: "Debaixo do manto negro de Pytuna, caminho invisível e seguro!"
  },
  {
    id: "caramengua",
    number: 3,
    name: "CARAMENGUÁ",
    tupiEtymology: "Karamenguá (Arca, Baú de Guardar, Balança da Fortuna e da Escassez)",
    subtitle: "Símbolo da Riqueza e da Pobreza, do Cofre de Segredos e da Virada Material",
    file: "/caramengua.png",
    category: "Sorte, Riqueza & Sedução",
    element: "Terra, Metal & Mistério da Fortuna",
    commonEnergy:
      "Representa a corrente severa e dual dos espíritos que regem a Riqueza e a Pobreza. Caramenguá é a arca que tanto pode abrir-se para derramar ouro, fartura e prosperidade sobre quem cumpre seus pactos, quanto trancar-se levando à ruína e à miséria os traidores e avarentos.",
    graphicAnatomy:
      "Estrutura de câmara fechada e compartimentada, funcionando como um cofre geométrico que guarda o tesouro e controla o fluxo do ter e do perder.",
    ancestralArtRoot:
      "O Karamenguá era o cesto impermeável ou baú sagrado onde se guardavam os bens mais preciosos e os talismãs de poder da linhagem.",
    kingdomResonance: ["lira", "encruzilhada", "cemiterio"],
    ritualApplication:
      "Abertura de cofres e negócios, retenção de dinheiro (para que o ganho não escorra pelas mãos), patuás de prosperidade e corte de feitiços de miséria/falência.",
    invocationMantra: "Caramenguá da fortuna: destranca a riqueza na minha mão e tranca a miséria longe do meu chão!"
  },
  {
    id: "guarini",
    number: 4,
    name: "GUARINI",
    tupiEtymology: "Gûarini (Guerra Ancestral, Guerreiro, Combate Direto)",
    subtitle: "Símbolo da Guerra Ancestral, da Falange de Combate e do Corte de Demanda",
    file: "/guarini.png",
    category: "Fogo, Guerra & Comando",
    element: "Ferro Forjado, Sangue & Fogo de Batalha",
    commonEnergy:
      "Agrupa a energia dos espíritos de guerra ancestral, defesa de porteira e ataque certeiro. São as legiões que empunham lança, facão, tridente e tacape no astral para derrubar inimigos declarados e sustentar o filho de fé no meio do conflito.",
    graphicAnatomy:
      "Traços retos, angulares e incisivos que remetem às armas de corte, escudos e pinturas corporais de guerra.",
    ancestralArtRoot:
      "Invoca a memória dos antigos guerreiros Tupi (Guarini) que iam ao combate pintados de urucum e jenipapo, jamais recuando diante do invasor.",
    kingdomResonance: ["encruzilhada", "cruzeiro", "matas"],
    ritualApplication:
      "Defesa pesada de tronqueira, vitória em disputas judiciais ou concorrências, quebra de demandas violentas e fortalecimento da coragem pessoal.",
    invocationMantra: "Força de Guarini no meu braço: ferro que defende, lança que vence a guerra!"
  },
  {
    id: "anhangarata",
    number: 5,
    name: "ANHANGARATÁ",
    tupiEtymology: "Anhanga + Ratá / Tatá (O Fogo Ardente de Anhangá / Fogo do Inferno)",
    subtitle: "Símbolo do Fogo Infernal, da Punição Implacável e da Combustão de Feitiçaria",
    file: "/anhangarata.png",
    category: "Fogo, Guerra & Comando",
    element: "Enxofre, Pólvora & Labareda Subterrânea",
    commonEnergy:
      "Representa a corrente mais quente e implacável do fogo subterrâneo — o Fogo Infernal de Anhangá. Atua onde a justiça comum falha, queimando pela raiz magias pesadas, perseguições covardes e inimigos que atentam contra a vida do quimbandeiro.",
    graphicAnatomy:
      "Projeções agressivas em pontas de fogo e garfos de combustão, desenhadas para irradiar calor astral extremo e choque imediato.",
    ancestralArtRoot:
      "A fusão do espírito primordial Anhangá com a brasa devoradora (Ratá/Tatá), temida pelos colonizadores como o próprio fogo do inferno nativo.",
    kingdomResonance: ["encruzilhada", "cemiterio", "matas"],
    ritualApplication:
      "Desmanche com pólvora (tuia) e enxofre, devolução de demandas mortais e purificação pelo fogo de ambientes gravemente contaminados.",
    invocationMantra: "No fogo bravo de Anhangaratá, toda maldade contra mim vira cinza!"
  },
  {
    id: "yby",
    number: 6,
    name: "YBY",
    tupiEtymology: "Yby (A Terra, O Solo Sagrado, O Chão Firme)",
    subtitle: "Símbolo dos Espíritos da Terra, do Chão de Terreiro e da Materialização",
    file: "/yby.png",
    category: "Elementos, Terra & Objetos",
    element: "Terra Preta, Barro & Solo de Firmeza",
    commonEnergy:
      "Representa a energia telúrica dos espíritos da Terra. É sobre Yby que o pé descalço pisa, onde o ponto é riscado, onde o sangue e o marafo são derramados e onde o trabalho espiritual ganha corpo físico e resultado concreto.",
    graphicAnatomy:
      "Linhas de base estáveis e câmaras terrenas que sustentam o peso da criação e ancoram a força espiritual no plano material.",
    ancestralArtRoot:
      "Une a Mãe Terra indígena (Yby) ao solo sagrado de Ku-Nseke da tradição Bantu: o chão como testemunha viva de todo juramento.",
    kingdomResonance: ["matas", "encruzilhada", "cemiterio"],
    ritualApplication:
      "Aterramento energético, firmeza de casa, compra ou proteção de terras e imóveis, e concretização material de projetos.",
    invocationMantra: "Piso firme em Yby: o que firmo na terra se cumpre na matéria!"
  },
  {
    id: "syguaraiy",
    number: 7,
    name: "SYGUARAIY",
    tupiEtymology: "Syguaraiy / Sygûaraîy (Dama da Noite, Cabaré, Sedução, Prazer e Fascínio)",
    subtitle: "Símbolo do Cabaré, do Magnetismo Sexual, do Luxo e da Sedução Noturna",
    file: "/suguaraiy.png",
    category: "Sorte, Riqueza & Sedução",
    element: "Perfume, Fogo Doce, Vinho & Magnetismo Passional",
    commonEnergy:
      "Condensa a corrente ardente do Cabaré, da boemia, do desejo e do fascínio exercido pelas Pombagiras e Exus da Lira. É a energia que domina mentes e corações pelo encanto, pela beleza indomável, pela liberdade sexual e pelo poder da palavra encantada.",
    graphicAnatomy:
      "Curvas sinuosas, envolventes e hipnóticas que atraem o olhar para o centro do grafismo como uma taça e um corpo em dança.",
    ancestralArtRoot:
      "No Tupi antigo, 'Syguaraiy' (Sygûaraîy) designava a mulher livre e senhora do próprio prazer; na Quimbanda, une-se à realeza noturna dos cabarés e salões da Lira.",
    kingdomResonance: ["lira", "encruzilhada", "praia"],
    ritualApplication:
      "Trabalhos de atração amorosa e sexual, magnetismo pessoal irresistível, domínio passional, autoestima soberana e brilho na noite.",
    invocationMantra: "Na força de Syguaraiy, meu perfume encanta, meu olhar domina e minha vontade reina!"
  },
  {
    id: "kuia",
    number: 8,
    name: "KUIA",
    tupiEtymology: "Kuîa (Cabaça Sagrada, Coité, Vaso e Instrumentos Rituais)",
    subtitle: "Símbolo dos Objetos Sagrados, Ferramentas de Poder e Recipientes de Magia",
    file: "/kuia.png",
    category: "Elementos, Terra & Objetos",
    element: "Cabaça, Ferro, Barro & Utensílios Consagrados",
    commonEnergy:
      "Representa a energia imantada nos Objetos Sagrados da magia: o coité (kuia) de libação, o maracá, o alguidar de barro, o caldeirão de ferro, o punhal, a guia e os instrumentos onde o sacerdote deposita o axé.",
    graphicAnatomy:
      "Geometria de vaso receptor e ferramenta ritual, demonstrando como a matéria preparada pela mão do feiticeiro torna-se morada da força.",
    ancestralArtRoot:
      "Desde o maracá e a cuia gravada dos pajés até os assentamentos e ferramentas de ferro da Quimbanda, o objeto sagrado é a extensão do braço do sacerdote.",
    kingdomResonance: ["matas", "lira", "encruzilhada", "cemiterio"],
    ritualApplication:
      "Consagração e cruzamento de objetos rituais, ferramentas, guias, coités, punhais, tábuas oraculares e cargas de assentamento.",
    invocationMantra: "Consagro na Kuia o instrumento de poder: matéria viva onde o espírito trabalha!"
  },
  {
    id: "iaguara",
    number: 9,
    name: "IAGUARA",
    tupiEtymology: "Îaguara (A Onça, As Feras da Mata e os Insetos de Poder)",
    subtitle: "Símbolo dos Animais, Feras e Insetos da Feitiçaria e da Floresta",
    file: "/iaguara.png",
    category: "Mata, Fauna & Cura",
    element: "Fauna Selvagem, Instinto Predador & Veneno Animal",
    commonEnergy:
      "Agrupa a energia da fauna espiritual da Quimbanda e da pajelança: os animais de poder, as feras noturnas (onça, pantera, lobo, serpente, coruja, morcego) e os insetos e aracnídeos de feitiçaria (aranha, escorpião, marimbondo, formiga tucandeira).",
    graphicAnatomy:
      "Padrão que evoca presas, garras, patas articuladas e malhas animais, transmitindo alerta instintivo, bote silencioso e defesa letal.",
    ancestralArtRoot:
      "Na tradição indígena e nos feitiços antigos de terreiro, o conhecimento do veneno dos insetos e da força da onça (Îaguara) sempre foi chave de ataque, caça astral e proteção.",
    kingdomResonance: ["matas", "cemiterio", "encruzilhada"],
    ritualApplication:
      "Despertar do instinto de defesa, proteção contra emboscadas, agilidade estratégica e sintonia com espíritos que se manifestam com arquétipos animais.",
    invocationMantra: "Instinto de Iaguara na escuridão: olho que vigia, garra que não perdoa!"
  },
  {
    id: "koaracy",
    number: 10,
    name: "KOARACY",
    tupiEtymology: "Kûarasy (O Sol, A Luz do Dia, A Força Solar da Natureza)",
    subtitle: "Símbolo da Natureza Solar, da Vitalidade, do Triunfo e da Verdade Revelada",
    file: "/koaracy.png",
    category: "Elementos, Terra & Objetos",
    element: "Fogo Solar, Luz Dourada & Calor Vital",
    commonEnergy:
      "Representa a corrente solar da natureza que fecunda a terra, expulsa a podridão da sombra doentia, traz clareza absoluta aos olhos e arranca toda máscara de falsidade. É o poder que faz a vitória brilhar à luz do dia.",
    graphicAnatomy:
      "Irradiação central simétrica e expansiva, projetando feixes de luz e calor vital em todas as direções.",
    ancestralArtRoot:
      "Une Kûarasy (o Sol dos povos Tupi) ao ponto máximo de Tukula no cosmograma Bantu — o apogeu da força física e da realização no mundo.",
    kingdomResonance: ["lira", "cruzeiro", "praia"],
    ritualApplication:
      "Recuperação do vigor vital, revelação de traições ocultas, sucesso público, clareza mental e abertura de caminhos solares.",
    invocationMantra: "Brilha Koaracy sobre meu caminho: que a mentira caia e minha vitória apareça!"
  },
  {
    id: "posanongara",
    number: 11,
    name: "POSANONGARA",
    tupiEtymology: "Posanga (Remédio / Poção / Feitiço) + Angara (Senhor / Mestre Curador)",
    subtitle: "Símbolo dos Curandeiros, Pajés, Raizeiros e da Alquimia das Poções",
    file: "/posanongara.png",
    category: "Mata, Fauna & Cura",
    element: "Seiva Medicinal, Raízes, Sangue & Alquimia de Cura",
    commonEnergy:
      "Condensa a corrente dos antigos Curandeiros, Pajés e Kimbandas: os mestres que dominam a ciência da Posanga (tanto o remédio que salva o corpo quanto o feitiço que corta a doença espiritual). É a inteligência que sabe dosar a folha, a raiz e o veneno.",
    graphicAnatomy:
      "Linhas entrelaçadas em equilíbrio dinâmico, representando a mistura alquímica das essências no pilão e a restauração da força vital.",
    ancestralArtRoot:
      "Honra a raiz etimológica tanto do Pajé/Posanongara indígena quanto do próprio termo africano 'Kimbanda' (o mestre curador e médico de feitiçaria).",
    kingdomResonance: ["matas", "almas", "cemiterio"],
    ritualApplication:
      "Trabalhos de cura espiritual e física, preparo de banhos de ervas, garrafadas, sacudimentos de saúde e retirada de miasmas alojados no corpo.",
    invocationMantra: "Salve a ciência de Posanongara: na folha e na raiz está a cura do meu corpo!"
  },
  {
    id: "iasytataguasu",
    number: 12,
    name: "IASY-TATÁ-GUASU",
    tupiEtymology: "Îasy (Lua) + Tatá (Estrela / Fogo Celeste) + Guasu (Grande)",
    subtitle: "Símbolo da Força Elemental Cósmica, dos Astros e da Orientação",
    file: "/iasytataguasu.png",
    category: "Elementos, Terra & Objetos",
    element: "Éter Cósmico, Lua, Estrelas & Forças Elementais Puras",
    commonEnergy:
      "Representa a conexão com as forças elementais puras do cosmos — a influência das fases da Lua (Îasy), das grandes estrelas (Tatá-Guasu), das marés, dos trovões e dos ciclos da natureza sobre a magia.",
    graphicAnatomy:
      "Geometria estelar e vetores cardinais que funcionam como uma bússola cósmica, alinhando o trabalho da terra com o movimento do céu.",
    ancestralArtRoot:
      "A sabedoria astronômica e elemental dos povos originários, que sabiam ler na Lua e nas estrelas o momento exato de plantar, colher, caçar e guerrear.",
    kingdomResonance: ["cruzeiro", "praia", "almas", "matas"],
    ritualApplication:
      "Potencialização de rituais conforme a fase lunar, orientação oracular, alinhamento elemental e amplificação da visão espiritual.",
    invocationMantra: "Iasy-Tatá-Guasu no firmamento: alinha os elementos e guia minha visão!"
  },
  {
    id: "y",
    number: 13,
    name: "Y (ÁGUA)",
    tupiEtymology: "'Y (O Elemento Primordial da Água em Sua Totalidade — Mar, Rio, Cachoeira, Chuva e Fonte)",
    subtitle: "Símbolo da Água Universal, dos Mares e Rios, da Memória Ancestral, Fluidez e Limpeza Profunda",
    file: "/y.png",
    category: "Elementos, Terra & Objetos",
    element: "Água Primordial (Oceanos, Rios, Cachoeiras, Chuvas, Poços & Águas Subterrâneas)",
    commonEnergy:
      "Representa a potência universal da Água ('Y) em todas as suas manifestações sagradas — não apenas os rios e cachoeiras, mas também a imensidão salgada da Kalunga Grande (o Mar), a chuva que cai do céu (Amána), o orvalho da madrugada (Ysapy), os lagos, os poços e os lençóis subterrâneos. Na magia, a Água é o grande solvente universal, o espelho da vidência, a condutora da memória ancestral e do magnetismo emocional: a força que tanto limpa, refresca e adoça a vida quanto arrasta, dissolve ou afoga demandas pesadas nas profundezas.",
    graphicAnatomy:
      "Traços fluidos, contínuos e ondulantes que evocam o movimento perpétuo das águas — das correntezas e quedas d'água às marés oceânicas que tudo envolvem, penetram e transformam.",
    ancestralArtRoot:
      "Em Tupi antigo, 'Y' é o vocábulo primordial para a Água em sentido absoluto — raiz de palavras como 'Pará'/'Y-Guasu' (mar/água grande), 'Y-Syry' (rio corrente) e 'Y-Kûara' (poço/fonte) — somado ao mistério Bantu de Kalunga como o grande abismo aquático entre o mundo dos vivos e o mundo dos espíritos.",
    kingdomResonance: ["praia", "matas", "almas", "cruzeiro"],
    ritualApplication:
      "Banhos de limpeza e descarrego, trabalhos na beira da praia ou na beira do rio, imantação de águas rituais e libações, adoçamento de tensões, fluxo financeiro e equilíbrio emocional.",
    invocationMantra: "Na força viva de Y, toda água me responde: o mar me limpa, o rio renova e a tempestade leva o mal!"
  },
  {
    id: "teo",
    number: 14,
    name: "TEÓ",
    tupiEtymology: "Te'õ (A Morte, O Cadáver, O Fim do Ciclo e o Cemitério)",
    subtitle: "Símbolo da Morte, dos Cemitérios (Kalunga) e do Corte Definitivo",
    file: "/teo.png",
    category: "Noite, Morte & Transmutação",
    element: "Terra de Cemitério, Osso, Cinza & Silêncio da Kalunga",
    commonEnergy:
      "Condensa a corrente austera e implacável da Morte e dos espíritos da Kalunga Pequena (Cemitério). Rege o encerramento definitivo de ciclos, o apodrecimento do que já deu sua hora, a proteção pelos mortos e os trabalhos pesados de cemitério.",
    graphicAnatomy:
      "Linhas severas de corte e portal subterrâneo, demarcando o limite absoluto entre o mundo dos vivos e o silêncio da cova.",
    ancestralArtRoot:
      "O mistério fúnebre de Te'õ entre os antigos e a ciência de Kalunga / Nfinda dos sacerdotes Bantu que dialogavam com os ossos dos mortos.",
    kingdomResonance: ["cemiterio", "almas", "cruzeiro"],
    ritualApplication:
      "Corte definitivo de inimigos, vícios ou laços destrutivos; ritos pesados de Kalunga e defesa contra magias de morte.",
    invocationMantra: "Pela lei severa de Teó, o que deve findar se encerra no silêncio da Kalunga!"
  },
  {
    id: "ita",
    number: 15,
    name: "ITÁ",
    tupiEtymology: "Itá (Pedra, Rocha, Mineral Bruto, Otá Sagrado)",
    subtitle: "Símbolo dos Espíritos das Pedras, Rochas e da Firmeza Inabalável",
    file: "/ita.png",
    category: "Elementos, Terra & Objetos",
    element: "Rocha Viva, Minério de Ferro, Quartzo & Otá",
    commonEnergy:
      "Representa a corrente dos espíritos das pedras, montanhas, cavernas e minerais. Na magia, Itá é o segredo da perenidade: a pedra imantada (Otá) que guarda a energia do assentamento por séculos sem se desgastar.",
    graphicAnatomy:
      "Formas angulares, densas e estruturadas como um bloco de rocha cravado no chão, impossível de ser movido pelo vento.",
    ancestralArtRoot:
      "As pedras de raio (machados líticos polidos) e cristais dos pajés somados ao fundamento africano do Otá como coração mineral do assentamento.",
    kingdomResonance: ["cemiterio", "matas", "praia", "encruzilhada"],
    ritualApplication:
      "Imantação de pedras de assentamento, blindagem espiritual, estabilidade sólida na vida e resistência contra ataques constantes.",
    invocationMantra: "Firme como Itá na rocha: golpe não racha, tempestade não arranca!"
  },
  {
    id: "anhanga",
    number: 16,
    name: "ANHANGÁ",
    tupiEtymology: "Anhanga (Espírito Antigo, Senhor da Mata e da Rebeldia Cósmica)",
    subtitle: "Símbolo da Rebeldia Cósmica, da Liberdade Selvagem e do Espírito Indomável",
    file: "/anhanga.png",
    category: "Fogo, Guerra & Comando",
    element: "Fogo Selvagem, Floresta Bruta & Liberdade Absoluta",
    commonEnergy:
      "Representa a Rebeldia Cósmica e a soberania daquele que jamais aceita coleira, dogma ou submissão colonial. Anhangá é o espírito livre e feroz da terra de Pindorama, que os invasores chamaram de demônio porque nunca puderam domesticá-lo.",
    graphicAnatomy:
      "Linhas altivas em forma de coroa selvagem, chifres de poder e lança vertical, proclamando independência espiritual absoluta.",
    ancestralArtRoot:
      "O grande espírito primordial Tupi Anhangá, guardião das matas e senhor da caça, símbolo máximo da insubmissão espiritual brasileira.",
    kingdomResonance: ["matas", "encruzilhada", "lira", "almas"],
    ritualApplication:
      "Quebra de amarras mentais, libertação de opressões, afirmação da soberania pessoal e chamada das forças mais antigas da terra.",
    invocationMantra: "Salve Anhangá, espírito livre e indomável: minha alma não se curva a senhor nenhum!"
  },
  {
    id: "kaa",
    number: 17,
    name: "KA'A",
    tupiEtymology: "Ka'a (A Mata, A Floresta Fechada, A Folha de Poder)",
    subtitle: "Símbolo dos Espíritos da Mata, do Bate-Folha e do Segredo Vegetal",
    file: "/kaa.png",
    category: "Mata, Fauna & Cura",
    element: "Floresta Virgem, Seiva Verde, Cipó & Folha Sagrada",
    commonEnergy:
      "Condensa a força dos espíritos da Mata Escura — matriz do próprio nome da Família Ka'auna. Onde não há folha (Ka'a), não há magia viva: este símbolo governa o despertar do poder oculto dentro de cada erva, casca, semente e resina.",
    graphicAnatomy:
      "Ramificações e nervuras que se expandem e protegem o centro, como a mata fechada que acolhe os seus filhos e desorienta os invasores.",
    ancestralArtRoot:
      "O saber botânico milenar dos povos da floresta, que conheciam pelo cheiro, pela seiva e pelo espírito cada árvore de Pindorama.",
    kingdomResonance: ["matas", "cruzeiro"],
    ritualApplication:
      "Ativação de banhos de ervas, defumações, pós vegetais, colheita ritual na mata e firmezas sob o Reino das Matas.",
    invocationMantra: "Ka'a sagrada da mata escura: desperta o sangue verde da folha em meu favor!"
  },
  {
    id: "ysoko",
    number: 18,
    name: "YSOKO",
    tupiEtymology: "Ysoko / Yso (Larva, Casulo, Crisálida, Metamorfose)",
    subtitle: "Símbolo da Transformação, do Casulo, da Transmutação e do Renascimento",
    file: "/ysoko.png",
    category: "Noite, Morte & Transmutação",
    element: "Alquimia Interna, Casulo & Mutação Espiritual",
    commonEnergy:
      "Representa o mistério profundo da Transformação e da Transmutação — o segredo do Casulo (Ysoko). Assim como a larva se fecha no escuro do casulo, desfaz sua forma antiga por completo e renasce com asas, este símbolo rege os processos em que o iniciado ou o destino precisa passar por uma mutação radical para emergir em um novo patamar de poder.",
    graphicAnatomy:
      "Linhas que envolvem um núcleo interno em gestação e abrem passagem para uma nova forma, retratando a anatomia oculta da crisálida e da transmutação.",
    ancestralArtRoot:
      "Na observação xamânica da floresta, a metamorfose de Ysoko dentro do casulo ensinava ao pajé como recolher-se no silêncio ritual para transmutar a dor, a doença ou a fraqueza em nova vida.",
    kingdomResonance: ["almas", "matas", "cemiterio", "cruzeiro"],
    ritualApplication:
      "Rituais de transmutação pessoal e espiritual, superação de crises profundas, mudança de fase de vida, recolhimento iniciático e conversão de energias negativas em força.",
    invocationMantra: "No mistério de Ysoko eu me fecho no casulo; na força de Ysoko eu me transmuto e renasço!"
  },
  {
    id: "abauna",
    number: 19,
    name: "ABAÚNA",
    tupiEtymology: "Aba (Homem / Povo / Espírito) + Úna (Preto / Escuro / Originário)",
    subtitle: "Símbolo da Resistência Étnica, do Sangue Indígena-Preto e dos Antepassados",
    file: "/abauna.png",
    category: "Mata, Fauna & Cura",
    element: "Sangue Ancestral, Memória de Raça & Terra Livre",
    commonEnergy:
      "Representa a corrente da Resistência Étnica e Histórica — a aliança indestrutível entre o sangue indígena originário e o sangue negro africano que forjou a Quimbanda no Brasil contra toda escravidão e apagamento.",
    graphicAnatomy:
      "Traçado firme, simétrico e imponente como um totem de linhagem, unindo dois troncos ancestrais num único eixo de dignidade e força.",
    ancestralArtRoot:
      "Honra os Abaúna: os espíritos dos índios velhos, quilombolas, feiticeiros e guerreiros que tombaram lutando pela liberdade de seu povo.",
    kingdomResonance: ["almas", "matas", "cemiterio", "encruzilhada"],
    ritualApplication:
      "Chamada da força dos antepassados de sangue, fortalecimento da identidade e da coroa espiritual, e proteção contra injustiças e opressores.",
    invocationMantra: "Sangue de Abaúna corre em minhas veias: quem tem raiz antiga nunca é escravizado!"
  },
  {
    id: "tecoara_itaiuba",
    number: 20,
    name: "TECOARA-ITAIÚBA",
    tupiEtymology: "Tekoara (Alegria / Sorte / Fortuna) + Itá-îuba (Pedra Amarela / Ouro)",
    subtitle: "Símbolo do Jogo, da Sorte, do Ouro e das Viradas de Fortuna",
    file: "/tecoara_itaiuba.png",
    category: "Sorte, Riqueza & Sedução",
    element: "Ouro Nativo, Moeda, Dados & Vento da Sorte",
    commonEnergy:
      "Agrupa a corrente dos espíritos que regem o Jogo, a Sorte, a intuição certeira nas apostas da vida e o magnetismo do Ouro (Itaiúba). É a frequência dinâmica de Exus e Pombagiras da Lira e da Encruzilhada que viram a mesa a favor do seu protegido.",
    graphicAnatomy:
      "Ângulos de cruzamento rápido e câmara de atração dourada, simbolizando o giro da roda da fortuna e o brilho da moeda.",
    ancestralArtRoot:
      "Une o nome indígena do ouro ('Itaiúba' — a pedra amarela brilhante dos rios) à malandragem sábia e certeira dos mestres da sorte e da praça.",
    kingdomResonance: ["lira", "encruzilhada", "praia"],
    ritualApplication:
      "Atração de sorte em negócios, jogos e empreendimentos de risco; consagração de moedas e talismãs de ouro e abertura rápida de ganhos.",
    invocationMantra: "Tecoara-Itaiúba gira a sorte ao meu favor: onde ponho a mão, o ouro responde!"
  },
  {
    id: "tata",
    number: 21,
    name: "TATÁ",
    tupiEtymology: "Tatá (O Fogo Primordial, A Chama Viva, A Brasa Sagrada)",
    subtitle: "Símbolo do Fogo Sagrado, da Ignição Mágica e da Centelha Espiritual",
    file: "/tata.png",
    category: "Fogo, Guerra & Comando",
    element: "Fogo Puro, Vela Acesa & Brasa de Fogueira",
    commonEnergy:
      "Representa a corrente elemental do Fogo Primordial (Tatá) — a primeira faísca que ilumina a escuridão, aquece o sangue, desperta o assentamento e dá vida ao trabalho mágico. Sem Tatá nenhuma oferta sobe e nenhum espírito é aquecido.",
    graphicAnatomy:
      "Labareda geométrica ascendente que parte de uma base firme para o alto, condensando calor, luz e movimento.",
    ancestralArtRoot:
      "O fogo sagrado mantido aceso no centro da oca indígena e no coração do terreiro, símbolo da vida espiritual ativa e do poder do sacerdote.",
    kingdomResonance: ["encruzilhada", "lira", "cruzeiro"],
    ritualApplication:
      "Ignição e despertar de firmezas, consagração de velas e lamparinas, aquecimento de correntes frias e vitalidade imediata.",
    invocationMantra: "Arde Tatá sagrado: ilumina a encruza e acende a força do meu trabalho!"
  },
  {
    id: "ubixaba",
    number: 22,
    name: "UBIXABA",
    tupiEtymology: "Morubixaba / Ubixaba (O Chefe Supremo, O Soberano, O Próprio Maioral)",
    subtitle: "Símbolo do Próprio Maioral, da Coroa Suprema e do Comando Absoluto",
    file: "/ubixaba.png",
    category: "Fogo, Guerra & Comando",
    element: "Chama Suprema, Coroa & Eixo Absoluto",
    commonEnergy:
      "Representa a presença soberana do Próprio Maioral (Ubixaba Supremo) — a inteligência primeira, o eixo acima de todas as falanges que governa a luz e a sombra com autoridade absoluta.",
    graphicAnatomy:
      "Coroamento imperial no topo e estrutura central de comando absoluto, sintetizando hierarquia, equilíbrio de forças e soberania inquestionável.",
    ancestralArtRoot:
      "Na língua antiga, Morubixaba / Ubixaba é o chefe maior entre todos os chefes; na teologia Ka'auna, aponta para o Maioral que rege toda a roda da Quimbanda.",
    kingdomResonance: ["encruzilhada", "cruzeiro", "lira", "almas", "matas", "cemiterio", "praia"],
    ritualApplication:
      "Selo de coroamento, respeito supremo, conexão com a força central do Maioral e confirmação de autoridade sacerdotal.",
    invocationMantra: "Salve Ubixaba, o Maioral Soberano: princípio, comando e coroa de toda força!"
  }
];

export const tridentTypologies: TridentTypology[] = [
  {
    id: "tridente-quadrado",
    name: "Tridente Quadrado (Base Reta / 90°)",
    subtitle: "O Garfo Masculino da Lei, da Terra e do Comando Direto",
    polarity: "Polaridade Masculina, Telúrica, Estrutural & Ativa (Exu)",
    geometryDescription:
      "Formado por uma haste central vertical cortada por uma base horizontal reta em ângulos de 90 graus, de onde sobem as duas hastes laterais paralelas, quase sempre encimadas por pontas de seta.",
    esotericMeaning:
      "Representa a firmeza da Terra, a estrutura inabalável da matéria, o rigor da Lei das Encruzilhadas e o comando hierárquico direto. O ângulo reto trava a energia no chão, impede invasões na porteira e projeta a força espiritual de forma objetiva, sem rodeios e sem oscilações emocionais.",
    identificationKey:
      "Identifica imediatamente uma força masculina de Exu — especialmente Chefes de Falange, Guardiões de Tronqueira, Comandantes de Encruzilhada, Cruzeiro e Kalunga. Indica espírito de palavra reta, proteção pesada, cobrança justa e realização concreta no mundo físico.",
    associatedLineages:
      "Exu Marabô, Exu Tranca Ruas, Exu Sete Encruzilhadas, Exu Tiriri, Exu Veludo, Exu Caveira, Exu Meia-Noite, Exu Rei dos Sete Cruzeiros.",
    svgPaths: [
      "M 32 58 L 32 10",
      "M 14 34 L 50 34",
      "M 14 34 L 14 14",
      "M 50 34 L 50 14",
      "M 27 16 L 32 8 L 37 16",
      "M 9 20 L 14 12 L 19 20",
      "M 45 20 L 50 12 L 55 20",
      "M 24 58 L 40 58"
    ]
  },
  {
    id: "tridente-redondo",
    name: "Tridente Redondo (Base em Meia-Lua / Cálice)",
    subtitle: "O Garfo Feminino do Cálice, da Lua, do Magnetismo e do Astral",
    polarity: "Polaridade Feminina, Receptiva, Magnética & Astral (Pombagira / Forças Lunares)",
    geometryDescription:
      "As duas hastes laterais nascem de um arco curvo em formato de meia-lua ('U'), taça ou cálice que envolve a haste central vertical.",
    esotericMeaning:
      "A curva é o ventre gerador, o caldeirão da feitiçaria, o cálice da libação e a própria Lua. Diferente do choque frontal do ângulo reto, o tridente redondo primeiro recebe, envolve e magnetiza a energia para depois transmutá-la e lançá-la pelas três pontas. Opera sobre a mente, o desejo, o sangue, o encanto, as águas e os mistérios ocultos da noite.",
    identificationKey:
      "Assinatura clássica das Pombagiras em todos os 7 Reinos. Quando aparece no ponto de um Exu masculino, revela que aquele Exu trabalha com forte regência lunar, magia mental/astral, encantamento, riqueza/boemia (Lira), águas (Praia) ou em par direto com uma Pombagira.",
    associatedLineages:
      "Pombagira Rainha das Sete Encruzilhadas, Maria Padilha, Maria Mulambo, Pombagira Cigana, Rosa Caveira, Dama da Noite, Sete Saias, e Exus de fundamento lunar ou da Lira.",
    svgPaths: [
      "M 32 58 L 32 10",
      "M 14 16 C 14 40, 50 40, 50 16",
      "M 27 16 L 32 8 L 37 16",
      "M 9 22 L 14 14 L 19 22",
      "M 45 22 L 50 14 L 55 22",
      "M 26 48 L 38 48"
    ]
  },
  {
    id: "tridente-em-v",
    name: "Tridente em 'V' (Angular / Ponta de Lança)",
    subtitle: "O Garfo de Bote Rápido, Caça Astral, Perfuração e Demanda",
    polarity: "Polaridade Marcial, Dinâmica, Cortante & Ofensiva",
    geometryDescription:
      "As hastes laterais abrem-se em diagonal aguda diretamente a partir da haste central, formando um 'V' afiado semelhante a uma lança tripla, pé de ave de rapina ou flecha.",
    esotericMeaning:
      "Concentra toda a força espiritual em um único vértice de propulsão, funcionando como uma flecha disparada no arco. É a geometria da velocidade, do bote certeiro, da caça no astral e do rompimento violento de barreiras, feitiços e amarras.",
    identificationKey:
      "Identifica falanges guerreiras, Exus das Matas, Exus caçadores e pontos riscados voltados para ataque espiritual, desmanche imediato de demandas pesadas e defesa agressiva de território.",
    associatedLineages:
      "Exu das Matas, Exu Arranca Toco, Exu Pantera Negra, Exu Cobra, Exu Quebra Galho, Exu Sete Flechas, Exu Tiriri de Demanda, Exu Pinga Fogo.",
    svgPaths: [
      "M 32 58 L 32 10",
      "M 32 38 L 14 14",
      "M 32 38 L 50 14",
      "M 27 16 L 32 8 L 37 16",
      "M 12 22 L 13 12 L 21 17",
      "M 43 17 L 51 12 L 52 22",
      "M 26 52 L 38 52"
    ]
  },
  {
    id: "tridente-duplo",
    name: "Tridente Duplo (Espelhado — Superior e Inferior)",
    subtitle: "O Selo Real do Domínio entre o Alto e o Embaixo",
    polarity: "Soberania Bipolar / Comando de Dois Planos (Chefes Coroados)",
    geometryDescription:
      "Uma haste central que sustenta dois tridentes opostos: um voltado para o alto (Coroa/Astral) e outro voltado para baixo (Terra/Raiz/Kalunga), podendo combinar dois quadrados, dois redondos ou um quadrado e um redondo.",
    esotericMeaning:
      "Expressa a lei hermética e kimbanda máxima: 'O que está em cima é como o que está embaixo'. O tridente superior capta e governa as correntes astrais, mentais e cósmicas, enquanto o tridente inferior crava a ordem no solo físico e nas profundezas da Kalunga. Quando une um tridente quadrado e um redondo na mesma haste, sela o casamento alquímico entre Exu e Pombagira.",
    identificationKey:
      "Sinal de alta patente espiritual. Identifica Reis de Reino, Chefes de Legião e mestres da alta magia — muito característico das firmas de Exu Marabô, Exu Maioral, Exu Rei das Sete Encruzilhadas e Exu Omulu.",
    associatedLineages:
      "Exu Marabô, Exu Maioral, Exu Rei das Sete Encruzilhadas, Exu Rei da Kalunga, Exu Omulu, Casais Reais de Exu e Pombagira.",
    svgPaths: [
      "M 32 8 L 32 56",
      "M 16 24 L 48 24",
      "M 16 24 L 16 12",
      "M 48 24 L 48 12",
      "M 16 40 L 48 40",
      "M 16 40 L 16 52",
      "M 48 40 L 48 52",
      "M 28 13 L 32 7 L 36 13",
      "M 28 51 L 32 57 L 36 51"
    ]
  },
  {
    id: "direcao-pontas-tridente",
    name: "Direção das Pontas (Cima, Baixo e Cruzados)",
    subtitle: "Leitura Vetorial: Para Onde o Espírito Está Movendo a Força",
    polarity: "Vetor de Irradiação (Cima) vs. Aterramento/Puxada (Baixo)",
    geometryDescription:
      "O mesmo tridente muda radicalmente sua operação conforme o sentido para onde suas três pontas estão voltadas no Ponto Riscado ou na relação com a porteira do terreiro.",
    esotericMeaning:
      "1) PONTAS PARA CIMA (Norte / Porteira): Irradiação, chamada de força, abertura de caminhos, defesa ativa e guarda voltada para quem chega de fora.\n2) PONTAS PARA BAIXO (Sul / Solo): Aterramento, puxada de raiz, descarrego profundo para o centro da terra, enterramento de demanda ou selamento de cova.\n3) CRUZADOS EM 'X' OU NOS 4 CANTOS: Trancamento de passagem, blindagem das quatro direções e domínio total da encruzilhada.",
    identificationKey:
      "Ao ler um ponto riscado, observe primeiro para onde apontam os garfos: se apontam para fora do ponto, lançam a ordem ao mundo; se apontam para o centro ou para baixo, prendem, puxam ou descarregam.",
    associatedLineages:
      "Aplicável à leitura de todas as firmas e pontos de trabalho dos 7 Reinos.",
    svgPaths: [
      "M 18 48 L 18 14",
      "M 10 26 L 26 26",
      "M 10 26 L 10 16",
      "M 26 26 L 26 16",
      "M 15 18 L 18 12 L 21 18",
      "M 46 16 L 46 50",
      "M 38 38 L 54 38",
      "M 38 38 L 38 48",
      "M 54 38 L 54 48",
      "M 43 46 L 46 52 L 49 46"
    ]
  },
  {
    id: "morfologia-hastes-farpas",
    name: "Hastes Lisas, Farpadas (Setas) e Sinuosas (Fogo/Serpente)",
    subtitle: "O Acabamento das Pontas e a Qualidade da Energia Conduzida",
    polarity: "Condução Pura, Retenção Marcial ou Combustão/Serpenteamento",
    geometryDescription:
      "As três hastes do tridente podem terminar em pontas lisas, em farpas angulares (setas/anzóis) ou apresentar o corpo ondulado/flamejante como uma serpente.",
    esotericMeaning:
      "• HASTES COM SETAS/FARPAS: Indicam direção de ataque, defesa armada e retenção (como a farpa de uma lança ou arpão: crava a ordem e não deixa a força voltar atrás).\n• HASTES SINUOSAS / FLAMEJANTES: Indicam a presença do elemento Fogo (Tatá/Labareda), da Serpente (Mboîa/Kundalini telúrica) ou de vibração elétrica rápida que penetra frestas astrais.\n• HASTES CORTADAS POR TRAÇOS (GRAUS): Os pequenos traços horizontais na haste central indicam graus de hierarquia, travas de segurança ou cruzamento de caminhos.",
    identificationKey:
      "Quanto mais farpas e ângulos na ponta do tridente, mais marcial e combativo é o ponto; quanto mais sinuosa a haste, mais ligada ao fogo, à magia mental, às matas ou às águas agitadas.",
    associatedLineages:
      "Presente nas diferenciações de pontos de trabalho, pontos de guarda e firmas pessoais de cada espírito.",
    svgPaths: [
      "M 16 54 L 16 12",
      "M 8 28 L 24 28",
      "M 8 28 L 8 16",
      "M 24 28 L 24 16",
      "M 12 18 L 16 10 L 20 18",
      "M 5 20 L 8 14 L 11 20",
      "M 21 20 L 24 14 L 27 20",
      "M 12 38 L 20 38",
      "M 12 44 L 20 44",
      "M 46 54 C 40 46, 52 38, 46 30 C 40 22, 52 18, 46 12",
      "M 36 32 C 34 24, 38 18, 36 14",
      "M 56 32 C 58 24, 54 18, 56 14",
      "M 36 32 L 56 32",
      "M 42 17 L 46 10 L 50 17"
    ]
  },
  {
    id: "tridente-triplo-candelabro",
    name: "Tridente Triplo / Candelabro Real (3x3 = 9 Pontas)",
    subtitle: "O Garfo Imperial de Coroa Maior e Comando sobre Legiões",
    polarity: "Soberania Imperial / Comando de Falanges e Coroa de Maioral",
    geometryDescription:
      "Estrutura real em que cada uma das três hastes principais do tridente se abre em mais três pontas menores no topo (ou três tridentes nascem de um mesmo trono/eixo), somando 9 pontas ou 3 coroas.",
    esotericMeaning:
      "Na numerologia e na geometria oculta da Quimbanda, 3 x 3 = 9 é a consumação absoluta do poder nos três mundos (Terra, Astral e Kalunga). Representa o Trono de um Rei ou Rainha que não caminha sozinho: ao seu comando movem-se falanges inteiras de subordinados.",
    identificationKey:
      "Assinatura exclusiva de Chefes de Cabeça, Reis dos 7 Reinos, Pombagiras Rainhas Coroadas e pontos de alta hierarquia ligados ao Maioral.",
    associatedLineages:
      "Exu Maioral, Exu Lúcifer, Exu Rei das 7 Encruzilhadas, Exu Marabô, Exu Rei da Kalunga, Pombagira Rainha das 7 Encruzilhadas, Rainha das Almas.",
    svgPaths: [
      "M 32 58 L 32 8",
      "M 12 36 L 52 36",
      "M 12 36 L 12 12",
      "M 52 36 L 52 12",
      "M 26 20 L 38 20",
      "M 26 20 L 26 11",
      "M 38 20 L 38 11",
      "M 6 24 L 18 24",
      "M 6 24 L 6 15",
      "M 18 24 L 18 15",
      "M 46 24 L 58 24",
      "M 46 24 L 46 15",
      "M 58 24 L 58 15",
      "M 29 12 L 32 7 L 35 12",
      "M 9 16 L 12 11 L 15 16",
      "M 49 16 L 52 11 L 55 16",
      "M 26 46 L 38 46",
      "M 22 58 L 42 58"
    ]
  },
  {
    id: "tridente-armado-composto",
    name: "Tridente Composto (Fundido a Chave, Foice, Espada ou Serpente)",
    subtitle: "O Garfo de Especialidade Operativa e Ferramenta de Assentamento",
    polarity: "Polaridade Híbrida & Operativa (Função Específica de Chão)",
    geometryDescription:
      "A haste central do tridente incorpora diretamente dentes de chave na base, lâmina de foice/meia-lua lateral, guarda de espada ou uma serpente espiralada subindo pelo ferro.",
    esotericMeaning:
      "Une a autoridade do garfo de Exu/Pombagira à sua ferramenta de execução direta: Tridente+Chave destranca ou fecha caminhos; Tridente+Foice ceifa feitiços mortais e doenças; Tridente+Espada guerreia em demanda; Tridente+Serpente opera alquimia de cura, veneno e sabedoria da mata.",
    identificationKey:
      "Revela não apenas quem é o espírito, mas exatamente qual trabalho ele executa naquela casa ou assentamento.",
    associatedLineages:
      "Exu Tranca Ruas (Chave), Exu Caveira / Rosa Caveira (Foice), Exu Tiriri / Marabô (Espada), Exu Cobra / Matas (Serpente).",
    svgPaths: [
      "M 32 50 L 32 10",
      "M 16 28 L 48 28",
      "M 16 28 L 16 14",
      "M 48 28 L 48 14",
      "M 28 15 L 32 8 L 36 15",
      "M 13 19 L 16 12 L 19 19",
      "M 45 19 L 48 12 L 51 19",
      "M 16 28 C 6 32, 6 46, 22 44",
      "M 32 38 L 46 38 L 46 46 L 32 46",
      "M 39 38 L 39 43",
      "M 27 54 A 5 5 0 1 0 37 54 A 5 5 0 1 0 27 54 Z"
    ]
  }
];

export const pontoRiscadoElements: PontoRiscadoElement[] = [
  {
    id: "circulo-campo",
    name: "O Círculo (Campo Fechado vs. Campo Aberto)",
    category: "Geometria & Campo",
    subtitle: "A Coroa, o Escudo de Contenção e o Limite do Universo Ritual",
    meaning:
      "Na ciência dos Pontos Riscados, o Círculo é a fronteira mágica. Quando o ponto é desenhado DENTRO de um círculo fechado, a energia fica concentrada, protegida e retida naquele espaço — funciona como uma fortaleza espiritual onde nenhuma força intrusa entra e o axé firmado não se dispersa. Quando o ponto é riscado SEM círculo ao redor (ou com tridentes rompendo o círculo para fora), o ponto é projetivo: serve para enviar uma ordem, buscar um caminho na rua, atrair clientes ou lançar uma demanda.",
    howToIdentify:
      "Olhe sempre a borda externa do Ponto Riscado: Círculo fechado = ponto de firmeza, guarda, proteção de casa ou contenção; Sem círculo (ou pontas saindo) = ponto de irradiação, chamada externa, movimento e envio.",
    kingdomsAndEntities:
      "Universal nos 7 Reinos. Em tamanho pequeno no centro da firma, representa a Coroa do Exu Rei ou o próprio mundo.",
    svgPaths: [
      "M 8 32 A 24 24 0 1 0 56 32 A 24 24 0 1 0 8 32 Z",
      "M 32 48 L 32 16",
      "M 22 30 L 42 30",
      "M 22 30 L 22 20",
      "M 42 30 L 42 20",
      "M 29 20 L 32 14 L 35 20",
      "M 19 24 L 22 18 L 25 24",
      "M 39 24 L 42 18 L 45 24",
      "M 26 42 L 38 42"
    ]
  },
  {
    id: "quadrado-retangulo",
    name: "O Quadrado e o Retângulo",
    category: "Geometria & Campo",
    subtitle: "A Matéria Concreta, a Casa, a Mesa, o Cofre e a Cova",
    meaning:
      "O quadrado de quatro lados iguais ou o retângulo representa a estabilidade absoluta do plano físico, os quatro cantos da terra, as paredes de uma propriedade ou, quando associado à cruz da Kalunga, a sepultura/catacumba. É o símbolo daquilo que é sólido, palpável e trancado sob lei material.",
    howToIdentify:
      "Quando aparece na base ou no centro de um ponto, indica que a atuação da entidade visa resultados materiais concretos (bens, casa, comércio, dinheiro firmado) ou o trancamento pesado de um inimigo/demanda nas 'quatro paredes'.",
    kingdomsAndEntities:
      "Reino das Encruzilhadas (firmeza material), Reino da Lira (cofre/Caramenguá) e Reino da Kalunga Pequena (catacumba/tumba, como em Exu Sete Catacumbas e Exu da Meia-Noite).",
    svgPaths: [
      "M 12 12 L 52 12 L 52 52 L 12 52 Z",
      "M 20 20 L 44 20 L 44 44 L 20 44 Z",
      "M 12 12 L 20 20",
      "M 52 12 L 44 20",
      "M 12 52 L 20 44",
      "M 52 52 L 44 44",
      "M 32 24 L 32 40",
      "M 24 32 L 40 32"
    ]
  },
  {
    id: "triangulo-fogo-agua",
    name: "O Triângulo (Para Cima Δ e Para Baixo ∇)",
    category: "Geometria & Campo",
    subtitle: "A Chama Ascendente do Fogo e o Cálice Receptor da Água",
    meaning:
      "O Triângulo é a figura geométrica primordial do número 3 (a síntese que gera o movimento). Com o vértice apontado para CIMA (Δ), representa o Fogo (Tatá), a lança que sobe ao astral, a vontade ativa, o comando masculino e a força do Maioral. Com o vértice apontado para BAIXO (∇), representa a Água ('Y), o cálice ou funil que recebe as forças do invisível para derramá-las sobre a terra e o mistério feminino.",
    howToIdentify:
      "Pontos riscados construídos dentro ou sobre um triângulo indicam alta magia de comando mental, invocação de fogo purificador/punitivo ou condensação direta de uma falange.",
    kingdomsAndEntities:
      "Muito utilizado nas firmas de Exu Marabô, Exu Maioral, Exu Lúcifer, Exu Pinga Fogo, Exu Tiriri e Pombagiras Rainhas.",
    svgPaths: [
      "M 32 8 L 54 46 L 10 46 Z",
      "M 16 20 L 48 20 L 32 54 Z",
      "M 32 24 L 32 38",
      "M 26 31 L 38 31"
    ]
  },
  {
    id: "encruzilhada-cruz-x",
    name: "A Encruzilhada em '+' (Reto) e em 'X' (Oblíqua)",
    category: "Cruzes & Estrelas",
    subtitle: "O Cruzamento dos Caminhos Masculino e Feminino",
    meaning:
      "Dois traços que se cortam ao meio formam a Encruzilhada — o coração da Quimbanda. Na tradição antiga, a encruzilhada em '+' (quatro ângulos retos) é chamada de Encruzilhada Macho ou Cardinal: rege a ordem dos quatro ventos, as estradas diretas, a lei e a guarda. Já a encruzilhada em 'X' (Cruz de Santo André) é a Encruzilhada Fêmea ou Transversal: o ponto de mutação onde as forças se cruzam em diagonal para virar destinos, encantamentos e feitiços.",
    howToIdentify:
      "Quase todo Ponto Riscado nasce de um eixo em '+' ou em 'X'. Quando as extremidades dessa cruz terminam em tridentes ou setas, o espírito domina os quatro caminhos da vida do consulente.",
    kingdomsAndEntities:
      "Reino das Encruzilhadas (Exu Rei das 7 Encruzilhadas, Exu Marabô, Exu Tranca Ruas, Exu Tiriri, Pombagira Rainha das 7 Encruzilhadas).",
    svgPaths: [
      "M 32 8 L 32 56",
      "M 8 32 L 56 32",
      "M 14 14 L 50 50",
      "M 50 14 L 14 50",
      "M 28 13 L 32 7 L 36 13",
      "M 28 51 L 32 57 L 36 51",
      "M 13 28 L 7 32 L 13 36",
      "M 51 28 L 57 32 L 51 36"
    ]
  },
  {
    id: "cruzeiro-almas",
    name: "A Cruz do Cruzeiro e do Calvário",
    category: "Cruzes & Estrelas",
    subtitle: "O Eixo da Fé, do Julgamento Espiritual, das Almas e da Kalunga",
    meaning:
      "Diferente da encruzilhada de braços iguais, a Cruz Latina (haste vertical mais longa que o braço horizontal, frequentemente apoiada sobre uma base de 3 degraus ou cúpula) representa o Cruzeiro — o marco sagrado das praças, das igrejas antigas, das estradas e do centro do cemitério. É o símbolo do encontro entre os vivos e os espíritos desencarnados (Almas dos Mortos).",
    howToIdentify:
      "Uma ou mais cruzes verticais no ponto riscado indicam imediatamente que a entidade opera sob o Reino dos Cruzeiros, o Reino das Almas ou o Reino da Kalunga Pequena (Cemitério).",
    kingdomsAndEntities:
      "Exu Rei dos 7 Cruzeiros, Exu Rei das Almas, Exu Tranca Ruas das Almas, Exu Meia-Noite, Exu Caveira, Exu Omulu, Pombagira Rainha das Almas, Rosa Caveira, Maria Mulambo da Kalunga.",
    svgPaths: [
      "M 32 8 L 32 44",
      "M 18 20 L 46 20",
      "M 29 12 L 32 7 L 35 12",
      "M 22 17 L 17 20 L 22 23",
      "M 42 17 L 47 20 L 42 23",
      "M 24 44 L 40 44 L 40 48 L 24 48 Z",
      "M 18 48 L 46 48 L 46 52 L 18 52 Z",
      "M 12 52 L 52 52 L 52 56 L 12 56 Z",
      "M 25 13 L 39 27",
      "M 39 13 L 25 27"
    ]
  },
  {
    id: "estrelas-sagradas",
    name: "As Estrelas (5, 6 e 7 Pontas)",
    category: "Cruzes & Estrelas",
    subtitle: "Pentagrama, Selo de Salomão (Hexagrama) e Heptagrama dos 7 Reinos",
    meaning:
      "• ESTRELA DE 5 PONTAS (Pentagrama): Domínio da vontade espiritual sobre os 4 elementos; proteção do corpo e comando mágico.\n• ESTRELA DE 6 PONTAS (Hexagrama / Estrela de Davi): União do Fogo (Δ) e da Água (∇); altíssima sabedoria oculta, equilíbrio de polos e autoridade sobre legiões.\n• ESTRELA DE 7 PONTAS (Heptagrama): O selo supremo da Quimbanda Ypykuéra, unificando os 7 Reinos sob a chama do Maioral.\n• ESTRELAS PEQUENAS ESPALHADAS: Representam luzes guia na escuridão, falanges espirituais de apoio e a regência da madrugada.",
    howToIdentify:
      "Estrela preenchida (preta/cheia) indica força telúrica, oculta ou noturna; estrela vazada (branca/aberta) indica irradiação astral, clareza e orientação.",
    kingdomsAndEntities:
      "Coroas de Exu Rei, Exu Marabô, Exu Sete Estrelas, Exu Meia-Noite, Pombagira Cigana e Pombagira Rainha.",
    svgPaths: [
      "M 32 6 L 43 52 L 10 21 L 54 21 L 21 52 L 32 6 Z",
      "M 6 32 A 26 26 0 1 0 58 32 A 26 26 0 1 0 6 32 Z"
    ]
  },
  {
    id: "chave-portal",
    name: "A Chave Sagrada",
    category: "Armas & Ferramentas",
    subtitle: "O Poder de Abrir Caminhos ou Trancar Portas no Astral e na Terra",
    meaning:
      "A Chave riscada em um ponto (ou formada pelos dentes laterais na haste de um tridente) simboliza a autoridade soberana sobre as passagens. Quem detém a chave decide quem entra, quem sai, qual negócio prospera e qual porta é trancada a sete chaves contra inimigos.",
    howToIdentify:
      "Identificada pelo anel circular/oval numa ponta e pelos dentes retangulares (palhetão) na outra, muitas vezes fundida ao próprio corpo do tridente.",
    kingdomsAndEntities:
      "Assinatura clássica de Exu Tranca Ruas, Exu Sete Chaves, Exu Marabô, Exu Porteira, Exu Veludo e Guardiões de Tronqueira.",
    svgPaths: [
      "M 10 30 A 9 9 0 1 0 28 30 A 9 9 0 1 0 10 30 Z",
      "M 15 30 L 23 30",
      "M 19 26 L 19 34",
      "M 28 30 L 56 30",
      "M 33 26 L 33 34",
      "M 44 30 L 44 42 L 54 42 L 54 30",
      "M 49 30 L 49 38",
      "M 52 26 L 56 30 L 52 34"
    ]
  },
  {
    id: "espada-punhal-faca",
    name: "Espada, Punhal e Faca (Mbele)",
    category: "Armas & Ferramentas",
    subtitle: "O Ferro de Guerra, o Corte de Demanda e a Sentença Implacável",
    meaning:
      "Na Quimbanda, a lâmina riscada não é enfeite: é instrumento cirúrgico e bélico no astral. A Espada representa autoridade militar, comando de legião e justiça; o Punhal ou Faca representa o corte certeiro de amarrações, inveja, feitiços enviados, cordões energéticos parasitários e traições.",
    howToIdentify:
      "Quando o punhal atravessa um coração, indica domínio passional ou corte de sofrimento amoroso; quando cruza com um tridente, indica guarda armada e ponto de combate.",
    kingdomsAndEntities:
      "Exu Marabô, Exu Tranca Ruas, Exu Tiriri, Exu Sete Facadas, Exu Sete Espadas, Exu Quebra Galho, Pombagira Maria Padilha, Maria Quitéria e Rosa Caveira.",
    svgPaths: [
      "M 32 6 L 37 38 L 27 38 Z",
      "M 32 12 L 32 36",
      "M 16 38 C 24 42, 40 42, 48 38",
      "M 29 38 L 29 50 L 35 50 L 35 38",
      "M 29 44 L 35 44",
      "M 28 54 A 4 4 0 1 0 36 54 A 4 4 0 1 0 28 54 Z"
    ]
  },
  {
    id: "caveira-foice-ossos",
    name: "Caveira, Ossos Cruzados e Foice",
    category: "Armas & Ferramentas",
    subtitle: "O Selo da Kalunga Pequena, da Ancestralidade e do Fim de Ciclo",
    meaning:
      "A Caveira e os Ossos Cruzados lembram que diante da Kalunga todas as máscaras caem: representam o segredo dos mortos, a proteção ancestral, a cura de doenças graves e o poder sobre a vida e a morte. A Foice é a ferramenta que ceifa o mal pela raiz, corta o fio de demandas mortais e encerra aquilo que já cumpriu seu tempo.",
    howToIdentify:
      "Sinal imediato da Linha das Caveiras e do Reino da Kalunga Pequena (Cemitério). Nunca deve ser riscado sem respeito e firmeza absoluta.",
    kingdomsAndEntities:
      "Exu Caveira, Tatá Caveira, João Caveira, Exu Quebra Osso, Exu Sete Catacumbas, Exu Brasa, Exu Omulu, Pombagira Rosa Caveira e Maria Mulambo da Kalunga.",
    svgPaths: [
      "M 20 24 C 20 12, 44 12, 44 24 C 44 30, 40 32, 38 36 L 26 36 C 24 32, 20 30, 20 24 Z",
      "M 25 23 A 2.5 2.5 0 1 0 30 23 A 2.5 2.5 0 1 0 25 23 Z",
      "M 34 23 A 2.5 2.5 0 1 0 39 23 A 2.5 2.5 0 1 0 34 23 Z",
      "M 31 29 L 32 26 L 33 29 Z",
      "M 29 33 L 29 36 M 32 33 L 32 36 M 35 33 L 35 36",
      "M 14 42 L 50 56",
      "M 50 42 L 14 56",
      "M 48 34 L 54 10 C 38 6, 22 8, 14 18"
    ]
  },
  {
    id: "coracao-taca-rosa",
    name: "Coração, Taça (Cálice) e Rosa",
    category: "Armas & Ferramentas",
    subtitle: "O Sangue Vital, o Feitiço Passional, a Realeza e o Encanto da Lira",
    meaning:
      "O Coração representa tanto o órgão vital (pulsação, sangue, coragem) quanto o trono das emoções, da paixão e do desejo. A Taça/Cálice é o recipiente sagrado onde a Pombagira mistura o filtro do encanto, a bebida ritual e a embriaguez mágica que domina a mente. A Rosa (com seus espinhos) simboliza a beleza soberana que perfura e sangra quem tenta desrespeitá-la.",
    howToIdentify:
      "Indicam pontos de Pombagira ou Exus da Lira voltados para magnetismo pessoal, sedução, união, domínio afetivo, autoestima real ou cura de feridas da alma.",
    kingdomsAndEntities:
      "Todas as Pombagiras (Maria Padilha, Rainha das 7 Encruzilhadas, Dama da Noite, Sete Saias, Cigana, Rosa Vermelha, Rosa Caveira) e Exus do Cabaré/Lira.",
    svgPaths: [
      "M 32 42 C 32 42, 14 30, 14 19 C 14 12, 23 10, 32 19 C 41 10, 50 12, 50 19 C 50 30, 32 42, 32 42 Z",
      "M 32 42 L 32 56",
      "M 22 56 L 42 56",
      "M 26 49 L 38 49",
      "M 32 19 L 32 7",
      "M 28 11 L 32 6 L 36 11"
    ]
  },
  {
    id: "moeda-dados-balanca",
    name: "Moedas, Dados, Cifrão e Balança",
    category: "Armas & Ferramentas",
    subtitle: "O Domínio do Ouro, da Sorte, do Jogo e da Justiça Financeira",
    meaning:
      "Símbolos ligados à corrente de Caramenguá e Tecoara-Itaiúba dentro dos Pontos Riscados: representam o fluxo de riqueza, a abertura de comércio, a virada de sorte nos jogos da vida, a cobrança de dívidas e o equilíbrio justo entre o dar e o receber.",
    howToIdentify:
      "Aparecem como pequenos círculos marcados (moedas), cubos pontilhados (dados) ou pratos suspensos (balança) ao lado dos tridentes.",
    kingdomsAndEntities:
      "Reino da Lira e das Encruzilhadas: Exu do Ouro, Exu Chama Dinheiro, Exu Lúcifer, Zé Pelintra, Exu Marabô, Pombagira Cigana do Ouro e Maria Padilha.",
    svgPaths: [
      "M 32 10 L 32 52",
      "M 22 52 L 42 52",
      "M 14 20 L 50 20",
      "M 14 20 L 10 34 L 18 34 Z",
      "M 50 20 L 46 34 L 54 34 Z",
      "M 8 34 C 8 39, 20 39, 20 34",
      "M 44 34 C 44 39, 56 39, 56 34",
      "M 28 12 L 32 7 L 36 12"
    ]
  },
  {
    id: "flecha-arco-serpente-folha",
    name: "Flecha, Arco, Serpente e Folha",
    category: "Armas & Ferramentas",
    subtitle: "A Herança Indígena Originária, o Segredo das Ervas e o Bote da Mata",
    meaning:
      "A Flecha e o Arco representam a mira infalível, o alcance à distância e a caça espiritual na floresta; a Serpente (Cobra) representa a força telúrica que rasteja silenciosa, o veneno que mata a demanda e o soro que cura, além da sabedoria de transmutação; a Folha aponta o domínio da fitoterapia oculta e dos encantados da floresta.",
    howToIdentify:
      "Identificam imediatamente que a entidade pertence ou cruza com o Reino das Matas e carrega a herança direta da pajelança e dos povos originários.",
    kingdomsAndEntities:
      "Exu Rei das Matas, Exu das Matas, Exu Arranca Toco, Exu Cobra, Exu Curador, Exu Pantera Negra, Exu Marimbondo, Pombagira das Matas.",
    svgPaths: [
      "M 12 52 L 52 12",
      "M 40 12 L 52 12 L 52 24",
      "M 14 14 C 38 12, 52 26, 50 50",
      "M 14 14 L 50 50",
      "M 20 44 C 24 32, 36 36, 40 24",
      "M 12 46 L 18 52"
    ]
  },
  {
    id: "sol-lua-astros",
    name: "A Lua (Crescente/Minguante) e o Sol",
    category: "Astros, Elementos & Sinais",
    subtitle: "Os Regentes do Tempo Mágico, da Meia-Noite e da Clareza",
    meaning:
      "A Lua (Îasy) no ponto riscado governa a magia noturna, os segredos da meia-noite, o ocultamento, os ciclos femininos, a maré e a intuição psíquica. O Sol (Koaracy) representa o ouro, a realeza, a revelação da verdade oculta, o vigor vital e o triunfo que brilha à vista de todos.",
    howToIdentify:
      "Quando Sol e Lua aparecem juntos no mesmo Ponto Riscado, indicam que a entidade governa as 24 horas do dia (a luz e a escuridão) e possui visão total sobre o visível e o invisível.",
    kingdomsAndEntities:
      "Exu Meia-Noite, Exu Marabô, Exu Lúcifer, Exu Veludo, Exu das Sete Sombras, Pombagira Dama da Noite, Rainha das 7 Encruzilhadas e Pombagira Cigana.",
    svgPaths: [
      "M 28 14 C 14 14, 10 30, 18 42 C 22 48, 30 50, 34 48 C 22 44, 20 22, 28 14 Z",
      "M 38 24 A 7 7 0 1 0 52 24 A 7 7 0 1 0 38 24 Z",
      "M 45 12 L 45 15 M 45 33 L 45 36 M 33 24 L 36 24 M 54 24 L 57 24",
      "M 37 16 L 39 18 M 51 30 L 53 32 M 53 16 L 51 18 M 39 30 L 37 32"
    ]
  },
  {
    id: "ondas-espiral-pingos",
    name: "Ondas d'Água, Espiral de Vento e Pingos de Pemba",
    category: "Astros, Elementos & Sinais",
    subtitle: "As Águas da Kalunga Grande, o Giro do Redemoinho e a Contagem Cabalística",
    meaning:
      "• ONDAS PARALELAS: Assinatura do elemento Água ('Y) e do Reino da Praia / Kalunga Grande — movimento de maré que limpa, traz sorte ou arrasta o mal para o fundo.\n• ESPIRAL / CARACOL: O redemoinho de vento (Ybytu), o giro do tempo e a evolução/transmutação de uma força.\n• PINGOS DE PEMBA (Pontos ou Cruzinhas): Indicam a vibração numérica da entidade (ex: 3 pontos = equilíbrio da tríade; 7 pontos = força dos 7 Reinos, 7 Encruzilhadas, 7 Saias, 7 Catacumbas).",
    howToIdentify:
      "Conte sempre o número de pingos, estrelas ou traços repetidos no ponto: na Quimbanda, a quantidade exata revela o número de força daquela falange.",
    kingdomsAndEntities:
      "Exu Marechal da Praia, Exu do Lodo, Exu Maré, Exu Ventania, Exu Giramundo, Pombagira da Praia, Pombagira Sete Ondas.",
    svgPaths: [
      "M 32 22 C 32 18, 37 18, 37 22 C 37 27, 26 27, 26 21 C 26 14, 42 14, 42 23 C 42 32, 20 32, 20 20",
      "M 8 40 C 16 34, 24 46, 32 40 C 40 34, 48 46, 56 40",
      "M 8 50 C 16 44, 24 56, 32 50 C 40 44, 48 56, 56 50",
      "M 14 14 L 18 14 M 16 12 L 16 16",
      "M 48 14 L 52 14 M 50 12 L 50 16",
      "M 30 56 L 34 56 M 32 54 L 32 58"
    ]
  },
  {
    id: "escada-almas-cruzeiro",
    name: "A Escada Sagrada (Degraus de Subida e Descida)",
    category: "Cruzes & Estrelas",
    subtitle: "A Ponte Vertical entre Ku-Nseke, o Cruzeiro e o Reino das Almas",
    meaning:
      "A Escada (formada por duas hastes paralelas cortadas por 3, 7 ou 9 degraus horizontais) representa a comunicação graduada entre o chão dos vivos e as esferas ancestrais de Ku-Mpemba. Na Quimbanda das Almas e dos Cruzeiros, indica que o espírito tem licença para subir e descer entre as camadas do astral, resgatando almas perdidas, elevando espíritos de sangue ou trazendo sentenças do alto.",
    howToIdentify:
      "Duas linhas paralelas verticais ou inclinadas unidas por degraus retos, quase sempre ao lado da Cruz do Cruzeiro ou na haste central do tridente.",
    kingdomsAndEntities:
      "Reino das Almas e Reino dos Cruzeiros: Exu Rei das Almas, Exu Sete Cruzeiros, Exu Omulu, Exu Tranca Ruas das Almas, Pombagira Rainha das Almas.",
    svgPaths: [
      "M 24 20 L 24 56",
      "M 40 20 L 40 56",
      "M 24 24 L 40 24",
      "M 24 30 L 40 30",
      "M 24 36 L 40 36",
      "M 24 42 L 40 42",
      "M 24 48 L 40 48",
      "M 24 54 L 40 54",
      "M 32 6 L 32 20",
      "M 25 12 L 39 12",
      "M 16 56 L 48 56",
      "M 14 28 L 18 28 M 16 26 L 16 30",
      "M 46 28 L 50 28 M 48 26 L 48 30"
    ]
  },
  {
    id: "ancora-leme-praia",
    name: "A Âncora e o Leme da Kalunga Grande",
    category: "Armas & Ferramentas",
    subtitle: "Firmeza Inabalável no Fundo do Mar e Governo na Tempestade",
    meaning:
      "Na magia da Kalunga Grande (Praia), a Âncora — cuja base curva com duas pontas e haste vertical cruzada no topo é, na verdade, um Tridente Redondo Marítimo — simboliza a capacidade de travar a vida do protegido na rocha submarina para que nenhuma ressaca ou demanda o arraste. O Leme representa o governo de destino em águas turbulentas e comércio ultramarino.",
    howToIdentify:
      "Haste vertical com anel superior, braço horizontal e base em meia-lua terminada em setas (semelhante a um tridente de Pombagira fundido a uma cruz).",
    kingdomsAndEntities:
      "Reino da Praia (Kalunga Grande): Exu Marechal da Praia, Exu Marinheiro/Maré, Exu Sete Ventanias, Pombagira Rainha da Praia, Pombagira Sete Ondas.",
    svgPaths: [
      "M 28 11 A 4 4 0 1 0 36 11 A 4 4 0 1 0 28 11 Z",
      "M 32 15 L 32 52",
      "M 20 24 L 44 24",
      "M 14 36 C 14 54, 50 54, 50 36",
      "M 10 40 L 14 34 L 19 40",
      "M 45 40 L 50 34 L 54 40",
      "M 28 50 L 32 56 L 36 50"
    ]
  },
  {
    id: "corrente-cadeado-laco",
    name: "A Corrente de Elos e o Cadeado",
    category: "Armas & Ferramentas",
    subtitle: "Prisão Astral de Inimigos, Contenção de Fúria e Amarração",
    meaning:
      "Os elos entrelaçados de uma Corrente ou o desenho de um Cadeado dentro do Ponto Riscado têm dupla função na Quimbanda: quando riscados em pontos de defesa e justiça, servem para acorrentar espíritos obsessores, ladrões de sorte e inimigos declarados; quando riscados em pontos da Lira ou das Almas, selam pactos indissolúveis e amarrações afetivas ou financeiras.",
    howToIdentify:
      "Série de anéis ovais interligados cercando o ponto ou cadeado retangular/oval preso à base do tridente.",
    kingdomsAndEntities:
      "Exu Tranca Ruas, Exu Sete Cadeados, Exu Caveira, Exu Marabô, Pombagira Maria Padilha e Rainha das Sete Encruzilhadas.",
    svgPaths: [
      "M 10 18 L 22 18 L 22 24 L 10 24 Z",
      "M 18 20 L 30 20 L 30 26 L 18 26 Z",
      "M 34 20 L 46 20 L 46 26 L 34 26 Z",
      "M 42 18 L 54 18 L 54 24 L 42 24 Z",
      "M 22 36 L 42 36 L 42 54 L 22 54 Z",
      "M 26 36 L 26 30 C 26 24, 38 24, 38 30 L 38 36",
      "M 32 42 L 32 49",
      "M 30 44 L 34 44"
    ]
  },
  {
    id: "cachimbo-charuto-fumaca",
    name: "O Cachimbo, o Charuto e o Sopro de Fumaça",
    category: "Astros, Elementos & Sinais",
    subtitle: "O Veículo de Petum/Ybytu que Leva a Ordem pelo Ar e Defuma a Terra",
    meaning:
      "O desenho do Cachimbo (fornilho e haste) ou do Charuto aceso soltando espirais de fumaça representa a presença dos mestres antigos (Abaúna, Pajés, Pretos Feiticeiros e Exus de Matas/Almas) e o poder do elemento Ar (Ybytu) unido ao Fogo (Tatá). Indica que o trabalho opera pela defumação, pelo sopro encantado à distância e pela limpeza de miasmas.",
    howToIdentify:
      "Fornilho curvo ou cilindro fumegante com três linhas sinuosas ascendentes saindo da ponta.",
    kingdomsAndEntities:
      "Reino das Matas, Reino das Almas e Reino da Lira: Exu das Matas, Exu Arranca Toco, Zé Pelintra, Exu Veludo, Exu Tatá Caveira.",
    svgPaths: [
      "M 12 46 L 36 46 L 36 32 L 50 32 L 50 48 C 50 54, 36 54, 36 46",
      "M 12 42 L 36 42",
      "M 34 32 L 52 32",
      "M 40 26 C 36 21, 44 16, 40 10",
      "M 46 28 C 42 23, 50 18, 46 12",
      "M 52 26 C 48 21, 56 16, 52 10"
    ]
  },
  {
    id: "coroa-imperial-trono",
    name: "A Coroa de Pontas e o Trono Real",
    category: "Cruzes & Estrelas",
    subtitle: "A Insígnia Máxima de Exu Rei, Pombagira Rainha e Soberania de Reino",
    meaning:
      "A Coroa aberta de 3, 5 ou 7 pontas (frequentemente encimada por pequenas pérolas, estrelas ou tridentes) desenhada no topo ou no centro de um Ponto Riscado atesta que aquela entidade possui patente de Realeza (Chefe de Reino ou Cabeça de Legião) ou que o ponto está selando a soberania e o governo absoluto do iniciado.",
    howToIdentify:
      "Base horizontal com aro e pontas triangulares erguidas no topo da firma ou envolvendo a cabeça do tridente central.",
    kingdomsAndEntities:
      "Exu Maioral, Exu Rei das 7 Encruzilhadas, Exu Rei dos 7 Cruzeiros, Exu Rei das Matas, Exu Rei da Kalunga, Exu Rei das Almas, Exu Rei da Lira, Exu Rei da Praia e todas as Pombagiras Rainhas.",
    svgPaths: [
      "M 12 48 L 52 48 L 52 42 L 12 42 Z",
      "M 12 42 L 10 22 L 22 32 L 32 16 L 42 32 L 54 22 L 52 42",
      "M 32 16 L 32 8",
      "M 28 11 L 36 11",
      "M 8 20 L 12 20 M 10 18 L 10 22",
      "M 52 20 L 56 20 M 54 18 L 54 22"
    ]
  },
  {
    id: "olho-maioral-visao",
    name: "O Olho Flamejante (A Visão Que Tudo Vê)",
    category: "Astros, Elementos & Sinais",
    subtitle: "A Onisciência do Maioral, a Vidência Oracular e a Quebra de Traição",
    meaning:
      "O Olho aberto (muitas vezes inscrito dentro de um triângulo de fogo ou no centro do Heptagrama) representa a vigilância implacável do Maioral e dos Guardiões de Coroa. Nada do que é feito no escuro passa despercebido a esse selo: ele arranca máscaras de falsos amigos, revela feitiços ocultos, desperta a vidência nos Búzios e cega espiritualmente quem tenta espionar o terreiro.",
    howToIdentify:
      "Arco duplo amendoado com pupila central radiante, isolado no topo do ponto ou dentro de um triângulo.",
    kingdomsAndEntities:
      "Exu Maioral, Exu Lúcifer, Exu Marabô, Exu Meia-Noite, Exu Sete Sombras, Pombagira Rainha e Oráculo das 7 Caídas.",
    svgPaths: [
      "M 32 8 L 56 50 L 8 50 Z",
      "M 16 36 C 24 26, 40 26, 48 36 C 40 46, 24 46, 16 36 Z",
      "M 27 36 A 5 5 0 1 0 37 36 A 5 5 0 1 0 27 36 Z",
      "M 32 34 L 32 38",
      "M 32 18 L 32 23",
      "M 22 21 L 25 25",
      "M 42 21 L 39 25"
    ]
  },
  {
    id: "taca-serpente-alquimia",
    name: "A Taça Enlaçada pela Serpente",
    category: "Armas & Ferramentas",
    subtitle: "O Filtro de Posanongara e Syguaraiy: Veneno, Antídoto e Encantamento",
    meaning:
      "Quando a Serpente (Mboîa) sobe enroscada pelo pé da Taça/Cálice ou derrama seu veneno dentro dela, temos um dos símbolos mais antigos de alta feitiçaria: a união da sabedoria telúrica da Mata e da Cura (Posanongara) com o cálice de sedução e sangue da Lira (Syguaraiy). Representa o domínio sobre poções, filtros amorosos, garrafadas de cura e transmutação de veneno astral.",
    howToIdentify:
      "Cálice de base curva com linha sinuosa de cabeça triangular contornando a haste e mirando a borda da taça.",
    kingdomsAndEntities:
      "Cruzamento Lira + Matas + Kalunga: Pombagira Rainha, Maria Padilha, Pombagira das Matas, Rosa Caveira, Exu Curador, Exu Cobra e Exu Veludo.",
    svgPaths: [
      "M 18 18 L 46 18 C 46 34, 18 34, 18 18 Z",
      "M 32 30 L 32 52",
      "M 20 52 L 44 52",
      "M 22 48 C 42 42, 22 34, 40 26 C 46 20, 40 10, 32 12",
      "M 32 12 L 28 10 M 32 12 L 28 14"
    ]
  },
  {
    id: "tuia-polvora-raio",
    name: "O Raio e as Tuias de Pólvora (Ponto de Fogo)",
    category: "Astros, Elementos & Sinais",
    subtitle: "O Choque Elétrico de Anhangaratá e a Detonação de Cargas",
    meaning:
      "O Raio em zigue-zague descendente acompanhado de pequenos cones ou círculos marcados com 'X' (local exato onde se depositam as tuias de pólvora e enxofre) indica um Ponto de Fogo e Desmanche. Não é um ponto para ficar aceso por dias, mas uma operação cirúrgica de choque imediato para estourar demandas, limpar médiuns carregados e expulsar espíritos invasores.",
    howToIdentify:
      "Linhas quebradas em zigue-zague agudo (raio) cercadas por 3, 7 ou 21 marcações circulares/cruzadas de pólvora.",
    kingdomsAndEntities:
      "Corrente de Anhangaratá, Exu Pinga Fogo, Exu Brasa, Exu Sete Pedras, Exu Quebra Galho, Exu Tiriri e Exu Arranca Toco.",
    svgPaths: [
      "M 36 8 L 20 28 L 34 28 L 22 54 L 44 30 L 30 30 Z",
      "M 10 16 L 16 22 M 16 16 L 10 22",
      "M 48 16 L 54 22 M 54 16 L 48 22",
      "M 10 44 L 16 50 M 16 44 L 10 50",
      "M 48 44 L 54 50 M 54 44 L 48 50"
    ]
  }
];

export const kingdomSignatureArchetypes7: KingdomSignatureArchetype[] = [
  {
    id: "ponto-matriz-encruzilhada",
    kingdomId: "encruzilhada",
    kingdomName: "1. Reino das Encruzilhadas",
    signatureTitle: "Ponto Real de Domínio dos Quatro Caminhos e Tronqueira",
    subtitle: "Matriz gráfica de Exu Rei das Sete Encruzilhadas, Exu Marabô, Tranca Ruas e Rainha das Sete Encruzilhadas",
    rulingPair: "Exu Rei das 7 Encruzilhadas & Pombagira Rainha das 7 Encruzilhadas",
    geometryBreakdown: [
      "Eixo Central em 'X' e '+' sobrepostos: Governa tanto a Encruzilhada Macho (cardinal/lei) quanto a Encruzilhada Fêmea (oblíqua/feitiço).",
      "Tridente Quadrado Central com Tridente Redondo na Base: A união soberana da força telúrica de Exu com o magnetismo astral de Pombagira.",
      "Chave Sagrada e Espada Cruzadas: O poder de destrancar qualquer porta de comércio ou destino e cortar na lâmina quem atravessar o caminho.",
      "Sete Estrelas / Pingos na Coroa: A confirmação das 7 Encruzilhadas e das 7 passagens do Reino."
    ],
    activationProtocol:
      "Riscar com Pemba Vermelha e Branca sobre tábua ou chão de terra; cravar 7 velas bicolores (preta/vermelha) nos cruzamentos; saudar com marafo ou uísque, charuto de folha escura e padê de dendê.",
    magicalPurpose:
      "Abertura imediata de caminhos trancados, guarda intransponível de porteira, comando sobre negócios e vitória em disputas de rua e justiça.",
    svgPaths: [
      "M 32 6 L 32 58",
      "M 6 32 L 58 32",
      "M 14 14 L 50 50",
      "M 50 14 L 14 50",
      "M 20 24 L 44 24",
      "M 20 24 L 20 12",
      "M 44 24 L 44 12",
      "M 29 10 L 32 5 L 35 10",
      "M 17 16 L 20 11 L 23 16",
      "M 41 16 L 44 11 L 47 16",
      "M 20 40 C 20 52, 44 52, 44 40",
      "M 17 43 L 20 38 L 23 43",
      "M 41 43 L 44 38 L 47 43",
      "M 29 54 L 32 59 L 35 54",
      "M 10 29 L 5 32 L 10 35",
      "M 54 29 L 59 32 L 54 35",
      "M 32 32 L 38 32 L 38 36 M 35 32 L 35 35"
    ]
  },
  {
    id: "ponto-matriz-cruzeiro",
    kingdomId: "cruzeiro",
    kingdomName: "2. Reino dos Cruzeiros",
    signatureTitle: "Ponto de Julgamento Espiritual, Fé e Comando dos Sete Cruzeiros",
    subtitle: "Matriz gráfica de Exu Rei dos Sete Cruzeiros, Exu Meia-Noite, Exu Kaminaloá e Pombagira Rainha dos Cruzeiros",
    rulingPair: "Exu Rei dos 7 Cruzeiros & Pombagira Rainha dos 7 Cruzeiros",
    geometryBreakdown: [
      "Cruz Latina Central sobre 3 Degraus (Calvário): O marco sagrado onde as correntes dos vivos e dos desencarnados são julgadas sob a lei espiritual.",
      "Dois Tridentes Guardiões Flanqueando o Cruzeiro: Um tridente quadrado (rigor da sentença) e um tridente redondo (acolhimento e transmutação).",
      "Meia-Lua e Estrela Guia no Topo: O domínio absoluto da hora grande da meia-noite (Pytuna) e da magia mental oculta.",
      "Círculo Protetor Externo: Retém a autoridade espiritual e funciona como tribunal de defesa do iniciado."
    ],
    activationProtocol:
      "Riscar com Pemba Branca e Roxa (ou Preta); acender velas roxas, pretas e brancas nos degraus da cruz; alimentar com vinho tinto seco ou cachaça de alambique e defumar com mirra, benjoim e petum.",
    magicalPurpose:
      "Quebra de feitiços antigos e maldições antigas, justiça espiritual severa contra caluniadores, proteção na madrugada e fortalecimento da autoridade do sacerdote.",
    svgPaths: [
      "M 6 32 A 26 26 0 1 0 58 32 A 26 26 0 1 0 6 32 Z",
      "M 32 10 L 32 44",
      "M 20 20 L 44 20",
      "M 29 14 L 32 9 L 35 14",
      "M 24 44 L 40 44 L 40 48 L 24 48 Z",
      "M 18 48 L 46 48 L 46 52 L 18 52 Z",
      "M 16 42 L 16 26",
      "M 11 32 L 21 32",
      "M 11 32 L 11 26",
      "M 21 32 L 21 26",
      "M 48 42 L 48 26",
      "M 43 27 C 43 34, 53 34, 53 27",
      "M 17 13 C 13 13, 12 18, 17 18 C 15 16, 15 14, 17 13 Z",
      "M 46 15 L 50 15 M 48 13 L 48 17"
    ]
  },
  {
    id: "ponto-matriz-matas",
    kingdomId: "matas",
    kingdomName: "3. Reino das Matas",
    signatureTitle: "Ponto de Caça Astral, Segredo da Folha (Ka'a) e Bote de Iaguara",
    subtitle: "Matriz gráfica de Exu Rei das Matas, Exu Arranca Toco, Exu Cobra, Exu Pantera Negra e Pombagira das Matas",
    rulingPair: "Exu Rei das Matas & Pombagira Rainha das Matas",
    geometryBreakdown: [
      "Tridente Central em 'V' (Ponta de Lança e Flecha): Velocidade de caça, mira infalível à distância e rompimento de emboscadas.",
      "Arco Indígena Cruzado com Serpente Sinuosa (Mboîa): A aliança direta com os espíritos originários de Pindorama (Ypykuéra), o veneno que mata a demanda e o soro que cura.",
      "Nervuras de Folha Sagrada (Ka'a) na Base: O poder da fitoterapia oculta, das raízes, dos cipós e dos pós de Posanongara.",
      "Quatro Pontas de Garra nos Cantos: A guarda instintiva de Iaguara (a onça e as feras da floresta escura)."
    ],
    activationProtocol:
      "Riscar com Pemba Verde, Branca e Carvão sobre terra de mata ou folha de mamona; acender velas verdes, pretas e brancas; servir cachaça curtida com raízes/mel, melado e soprar fumaça densa de cachimbo com tabaco de corda e jurema.",
    magicalPurpose:
      "Desmanche de bruxarias enterradas, cura de doenças espirituais e físicas, caça implacável de inimigos ocultos e despertar da força xamânica originária.",
    svgPaths: [
      "M 32 56 L 32 8",
      "M 32 34 L 14 14",
      "M 32 34 L 50 14",
      "M 28 13 L 32 7 L 36 13",
      "M 13 20 L 14 13 L 20 16",
      "M 44 16 L 50 13 L 51 20",
      "M 10 38 C 22 18, 42 18, 54 38",
      "M 10 38 L 54 38",
      "M 26 48 C 38 43, 26 36, 38 30",
      "M 32 56 C 22 52, 22 42, 32 42 C 42 42, 42 52, 32 56 Z",
      "M 26 49 L 32 46 L 38 49"
    ]
  },
  {
    id: "ponto-matriz-cemiterio",
    kingdomId: "cemiterio",
    kingdomName: "4. Reino da Kalunga Pequena (Cemitério)",
    signatureTitle: "Ponto de Catacumba, Foice de Teó e Guarda dos Ossos",
    subtitle: "Matriz gráfica de Exu Rei da Kalunga, Exu Caveira, Tatá Caveira, João Caveira, Rosa Caveira e Mulambo da Kalunga",
    rulingPair: "Exu Rei da Kalunga (Sete Catacumbas) & Pombagira Rainha da Kalunga",
    geometryBreakdown: [
      "Quadrado Central de Catacumba (Tumba Fechada): O solo sagrado onde toda vaidade termina e onde demandas mortais são sepultadas a sete palmos.",
      "Cruz Fúnebre com Tridente para Baixo e para Cima: Puxada de cargas para o fundo da terra (Teó) e subida da proteção ancestral dos mortos.",
      "Foice Cruzada com Ossos: O corte cirúrgico e definitivo de feitiços de morte, doenças degenerativas, parasitas e perseguições.",
      "Sete Cruzinhas de Pemba Preta e Branca: As sete legiões que guardam os portões, muros e covas do cemitério."
    ],
    activationProtocol:
      "Riscar com Pemba Preta (Carvão) e Pemba Branca (Tabatinga); acender velas pretas, brancas e roxas; saudar com marafo puro, café amargo ou absinto e defumar com palha de alho, arruda, benjoim e charuto.",
    magicalPurpose:
      "Corte definitivo de magias de morte e destruição, resgate de saúde em casos desenganados, blindagem pelos espíritos da Kalunga e encerramento de ciclos.",
    svgPaths: [
      "M 18 20 L 46 20 L 46 46 L 18 46 Z",
      "M 32 6 L 32 58",
      "M 20 14 L 44 14",
      "M 20 14 L 20 8",
      "M 44 14 L 44 8",
      "M 29 10 L 32 5 L 35 10",
      "M 22 24 L 42 42",
      "M 42 24 L 22 42",
      "M 22 50 L 42 50",
      "M 22 50 L 22 56",
      "M 42 50 L 42 56",
      "M 29 54 L 32 59 L 35 54",
      "M 46 20 C 58 14, 58 32, 46 38",
      "M 8 30 L 14 30 M 11 27 L 11 33",
      "M 50 48 L 56 48 M 53 45 L 53 51"
    ]
  },
  {
    id: "ponto-matriz-almas",
    kingdomId: "almas",
    kingdomName: "5. Reino das Almas",
    signatureTitle: "Ponto da Escada Ancestral, do Tridente das Almas e do Casulo (Ysoko)",
    subtitle: "Matriz gráfica de Exu Rei das Almas, Exu Omulu, Exu Tranca Ruas das Almas, Exu Giramundo e Pombagira Rainha das Almas",
    rulingPair: "Exu Rei das Almas & Pombagira Rainha das Almas",
    geometryBreakdown: [
      "Tridente Real das Almas Coroado no Topo e na Base: O eixo soberano de Exu Rei e Pombagira Rainha das Almas ligando Ku-Nseke a Ku-Mpemba.",
      "Escada Sagrada Central de 7 Degraus: A ponte iniciática pela qual os Ancestrais (Ypykuéra / Abaúna) sobem e descem trazendo sentença, resgate e luz.",
      "Losango Central do Casulo (Ysoko) & Espirais de Vento (Ybytu): A câmara de metamorfose flanqueada pelo sopro que transmuta o luto e a dor em sabedoria.",
      "Cruzes das Almas, Lua e Estrela Guia no Topo: A guarda dos espíritos antigos que iluminam a meia-noite e abrem a vidência do sacerdote."
    ],
    activationProtocol:
      "Riscar com Pemba Branca, Preta e Roxa; acender velas brancas, pretas e roxas; servir vinho moscatel, cachaça branca ou licor fino e soprar fumaça de cachimbo ou cigarro de palha com incenso de olíbano e mirra.",
    magicalPurpose:
      "Harmonização e força da ancestralidade de sangue, cura de angústias, traumas e obsessões psíquicas, elevação espiritual e transmutação de vida.",
    svgPaths: [
      "M 32 6 L 32 58",
      "M 18 18 L 46 18",
      "M 18 18 L 18 10",
      "M 46 18 L 46 10",
      "M 29 10 L 32 5 L 35 10",
      "M 15 14 L 18 9 L 21 14",
      "M 43 14 L 46 9 L 49 14",
      "M 27 22 L 27 46",
      "M 37 22 L 37 46",
      "M 27 24 L 37 24",
      "M 27 29 L 37 29",
      "M 27 34 L 37 34",
      "M 27 39 L 37 39",
      "M 27 44 L 37 44",
      "M 32 20 L 46 34 L 32 48 L 18 34 Z",
      "M 20 50 C 20 57, 44 57, 44 50",
      "M 10 26 L 10 38 M 6 30 L 14 30",
      "M 54 26 L 54 38 M 50 30 L 58 30",
      "M 10 48 C 6 48, 6 54, 12 54 C 16 54, 16 46, 10 44",
      "M 54 48 C 58 48, 58 54, 52 54 C 48 54, 48 46, 54 44"
    ]
  },
  {
    id: "ponto-matriz-lira",
    kingdomId: "lira",
    kingdomName: "6. Reino da Lira (Cabaré, Ouro & Boemia)",
    signatureTitle: "Ponto Real da Taça de Syguaraiy, do Cofre de Caramenguá e da Sorte",
    subtitle: "Matriz gráfica de Exu Rei da Lira (Lúcifer/Sete Liras), Exu do Ouro, Zé Pelintra, Maria Padilha, Cigana e Dama da Noite",
    rulingPair: "Exu Rei das 7 Liras & Pombagira Rainha das 7 Liras (Maria Padilha)",
    geometryBreakdown: [
      "Tridente Redondo em Cálice Cruzado com Tridente Quadrado Dourado: A fusão do fascínio irresistível do Cabaré com o poder financeiro e estratégico da praça.",
      "Taça Sagrada e Coração Flamejante no Centro: O domínio sobre a paixão, a sexualidade livre, o encanto da voz, a arte e o magnetismo pessoal.",
      "Cofre Geométrico (Caramenguá) e Moedas de Ouro (Tecoara-Itaiúba): A chave que destranca a riqueza, atrai clientes, gira a sorte nos negócios e impede a miséria.",
      "Estrela Real e Coroa Radiante: O brilho solar e noturno de quem nasceu para reinar nos salões da vida."
    ],
    activationProtocol:
      "Riscar com Pemba Vermelha e Amarela (Dourada); acender velas vermelhas, amarelas/douradas e pretas; servir champanhe/espumante, uísque, conhaque ou licor de anis, moedas correntes, rosas vermelhas e cigarrilha/charuto fino.",
    magicalPurpose:
      "Prosperidade financeira rápida, abertura de comércio e vendas, sorte em jogos e negócios, sedução, união amorosa ardente e brilho social.",
    svgPaths: [
      "M 32 56 L 32 8",
      "M 14 18 C 14 38, 50 38, 50 18",
      "M 22 24 L 42 24",
      "M 22 24 L 22 14",
      "M 42 24 L 42 14",
      "M 28 13 L 32 7 L 36 13",
      "M 10 22 L 14 16 L 18 22",
      "M 46 22 L 50 16 L 54 22",
      "M 32 39 C 32 39, 24 33, 24 28 C 24 25, 29 24, 32 28 C 35 24, 40 25, 40 28 C 40 33, 32 39, 32 39 Z",
      "M 20 44 L 44 44 L 44 54 L 20 54 Z",
      "M 20 44 L 32 50 L 44 44",
      "M 8 44 L 14 44 M 11 41 L 11 47",
      "M 50 44 L 56 44 M 53 41 L 53 47"
    ]
  },
  {
    id: "ponto-matriz-praia",
    kingdomId: "praia",
    kingdomName: "7. Reino da Praia (Kalunga Grande)",
    signatureTitle: "Ponto das Sete Ondas de 'Y, da Âncora Real e da Virada de Maré",
    subtitle: "Matriz gráfica de Exu Rei da Praia (Marechal), Exu do Lodo, Exu Maré, Pombagira Rainha da Praia e Sete Ondas",
    rulingPair: "Exu Rei da Praia (Marechal) & Pombagira Rainha da Praia",
    geometryBreakdown: [
      "Tridente-Âncora Central Cravado nas Ondas: A autoridade soberana sobre o abismo oceânico (Kalunga Grande), capaz de firmar o barco na tempestade.",
      "Três Faixas de Ondas Sinuosas ('Y): O movimento perpétuo da maré que lava feitiços na espuma, renova a sorte e puxa o mal para o fundo salgado.",
      "Espiral de Ventania (Ybytu) e Lua Crescente (Iasy): A conexão direta entre as fases lunares, os ventos costeiros e o fluxo das emoções e riquezas.",
      "Concha / Kuia Receptora na Base: O segredo que guarda as pérolas e os tesouros trazidos pelo mar."
    ],
    activationProtocol:
      "Riscar com Pemba Branca, Azul/Ciano ou Amarela na areia ou no chão; acender velas brancas, azuis, amarelas ou vermelhas; servir gim, rum, espumante ou água de coco com marafo, frutas tropicais e fumo aromático.",
    magicalPurpose:
      "Limpeza profunda de cargas emocionais e espirituais, virada rápida de maré financeira, fluxo de clientes, equilíbrio passional e proteção em viagens e mudanças.",
    svgPaths: [
      "M 28 10 A 4 4 0 1 0 36 10 A 4 4 0 1 0 28 10 Z",
      "M 32 14 L 32 46",
      "M 20 22 L 44 22",
      "M 20 22 L 20 16",
      "M 44 22 L 44 16",
      "M 14 28 C 14 44, 50 44, 50 28",
      "M 10 32 L 14 26 L 18 32",
      "M 46 32 L 50 26 L 54 32",
      "M 8 48 C 16 42, 24 54, 32 48 C 40 42, 48 54, 56 48",
      "M 8 55 C 16 49, 24 61, 32 55 C 40 49, 48 61, 56 55",
      "M 12 16 C 8 16, 8 22, 13 22 C 16 22, 16 14, 11 12",
      "M 52 14 C 48 14, 48 20, 52 20 C 50 18, 50 16, 52 14 Z"
    ]
  }
];

export const sealSynergyCombos: SealSynergyCombo[] = [
  {
    id: "combo-guarini-anhangarata",
    seal1Id: "guarini",
    seal2Id: "anhangarata",
    title: "Lança de Fogo Infernal & Corte de Demanda Mortal",
    formula: "GUARINI (#04) + ANHANGARATÁ (#05)",
    purpose:
      "Defesa bélica implacável, contra-ataque espiritual imediato, destruição de feitiços de morte e expulsão violenta de inimigos que atentam contra a casa ou a vida do quimbandeiro.",
    ritualExecution:
      "Riscar Guarini no centro e Anhangaratá ao redor com pemba vermelha e preta; cercar com 7 tuias de pólvora e enxofre, cravar um punhal virgem no meio e acender 3 velas pretas e vermelhas na meia-noite.",
    invocation: "Pela lança de Guarini eu corto a emboscada; no fogo bravo de Anhangaratá toda demanda vira cinza!"
  },
  {
    id: "combo-caramengua-tecoara",
    seal1Id: "caramengua",
    seal2Id: "tecoara_itaiuba",
    title: "A Chave Real do Ouro, do Comércio e da Fortuna",
    formula: "CARAMENGUÁ (#03) + TECOARA-ITAIÚBA (#20)",
    purpose:
      "União da arca que retém a riqueza (Caramenguá) com o giro rápido da sorte e do ouro (Tecoara-Itaiúba): atrai dinheiro novo e impede que o ganho escorra pelas mãos.",
    ritualExecution:
      "Traçar os dois selos com pemba amarela/dourada no fundo de um alguidar ou dentro do cofre/carteira; depositar 7 moedas douradas lavadas no uísque ou espumante, 1 imã, canela, louro e acender vela amarela e vermelha.",
    invocation: "Tecoara-Itaiúba traz o ouro na minha mão; Caramenguá guarda a fortuna e tranca a pobreza fora do meu chão!"
  },
  {
    id: "combo-syguaraiy-tata",
    seal1Id: "syguaraiy",
    seal2Id: "tata",
    title: "Chama do Cabaré, Sedução Irresistível & Domínio Passional",
    formula: "SYGUARAIY (#07) + TATÁ (#21)",
    purpose:
      "Acende o fogo sexual, afetivo e magnético ao grau máximo: indicado para reacender casamentos frios, atrair paixão ardente, dominar o pensamento da pessoa amada e brilhar na noite.",
    ritualExecution:
      "Riscar com pemba vermelha sobre prato de barro ou vidro; colocar maçã vermelha, rosas sem espinhos, mel com canela, perfume pessoal, taça de espumante ou licor e acender 7 velas vermelhas.",
    invocation: "Arde Tatá no coração e no sangue; reina Syguaraiy no desejo, no olhar e na vontade!"
  },
  {
    id: "combo-posanongara-kaa",
    seal1Id: "posanongara",
    seal2Id: "kaa",
    title: "O Segredo Supremo de Cura, Bate-Folha e Garrafada",
    formula: "POSANONGARA (#11) + KA'A (#17)",
    purpose:
      "Potencialização máxima de banhos de ervas, defumações, pós rituais e trabalhos de saúde física, mental e espiritual pela união do Mestre Curador com o Sangue Verde da Floresta.",
    ritualExecution:
      "Riscar os dois selos com pemba verde e branca sob a bacia de ágata ou pote de barro onde as folhas frescas são maceradas; soprar fumaça de cachimbo (petum) três vezes e acender vela verde e branca.",
    invocation: "Ka'a desperta o sangue verde da floresta; Posanongara converte a folha em cura e poder no meu corpo!"
  },
  {
    id: "combo-pytuna-iaguara",
    seal1Id: "pytuna",
    seal2Id: "iaguara",
    title: "A Ronda Invisível da Onça na Meia-Noite",
    formula: "PYTUNA (#02) + IAGUARA (#09)",
    purpose:
      "Ocultamento estratégico e proteção letal: torna o iniciado invisível à inveja, espionagem oracular e traição, enquanto mantém o instinto predador alerta para dar o bote antes do inimigo.",
    ritualExecution:
      "Riscar com carvão/jenipapo e pemba branca; cruzar o peito e a nuca com sumo de ervas de guarda, servir marafo em coité (kuia) e acender vela preta na hora grande da meia-noite.",
    invocation: "Oculto no manto negro de Pytuna, vigio com os olhos e as garras de Iaguara!"
  },
  {
    id: "combo-teo-ysoko",
    seal1Id: "teo",
    seal2Id: "ysoko",
    title: "Morte do Passado e Renascimento de Poder na Kalunga",
    formula: "TEÓ (#14) + YSOKO (#18)",
    purpose:
      "Operação profunda de fim de ciclo e metamorfose: enterra definitivamente um passado de derrotas, vícios, luto ou perseguição (Teó) e gesta no casulo (Ysoko) uma nova vida blindada.",
    ritualExecution:
      "Riscar Teó com pemba preta e Ysoko com pemba roxa e branca; passar os elementos de limpeza pelo corpo, encerrar o que deve morrer e acender vela preta, roxa e branca para o Reino das Almas e Kalunga.",
    invocation: "Pela lei de Teó eu sepulto o que passou; no casulo de Ysoko eu me transmuto e renasço maior!"
  },
  {
    id: "combo-yby-ita",
    seal1Id: "yby",
    seal2Id: "ita",
    title: "A Fortaleza Inabalável de Rocha e Terra Firme",
    formula: "YBY (#06) + ITÁ (#15)",
    purpose:
      "Firmeza perpétua de casa, terreiro, assentamento ou propriedade: cria um alicerce telúrico que nenhuma tempestade, crise financeira ou inveja consegue abalar.",
    ritualExecution:
      "Traçar Yby e Itá no fundo do alguidar ou na fundação/entrada do imóvel; assentar uma pedra bruta (Otá) lavada em ervas e marafo sobre terra preta fértil e firmar com vela branca e vermelha.",
    invocation: "Plantado no solo de Yby e cravado na rocha de Itá, meu chão ninguém move e minha casa ninguém derruba!"
  },
  {
    id: "combo-ybytu-y",
    seal1Id: "ybytu",
    seal2Id: "y",
    title: "Tempestade de Limpeza: A Vassoura do Vento e a Lavagem das Águas",
    formula: "YBYTU (#01) + Y [ÁGUA] (#13)",
    purpose:
      "Descarrego completo de ambientes pesados e corpos estagnados: primeiro o vento e a fumaça (Ybytu) varrem as larvas do ar, depois as águas ('Y) lavam, refrescam e abrem o fluxo da sorte.",
    ritualExecution:
      "Defumar toda a casa e a pessoa sob o selo de Ybytu de dentro para fora; em seguida, aplicar o banho lustral ou lavagem de chão consagrado sobre o selo de 'Y (Água).",
    invocation: "Ybytu varre todo miasma no vento; a água viva de Y lava, refresca e traz a bonança!"
  },
  {
    id: "combo-anhanga-abauna",
    seal1Id: "anhanga",
    seal2Id: "abauna",
    title: "O Grito de Soberania do Sangue Indígena e Preto",
    formula: "ANHANGÁ (#16) + ABAÚNA (#19)",
    purpose:
      "Chamada máxima da ancestralidade guerreira de Pindorama e da África: quebra complexos de submissão, perseguições injustas, covardia e opressão, despertando a coroa de Tata/Ngangá.",
    ritualExecution:
      "Riscar com urucum/pemba vermelha, carvão e tabatinga branca; saudar os antepassados de sangue com cachimbo de tabaco forte, coité de cachaça com mel e vela vermelha, preta e branca.",
    invocation: "Corre em mim o sangue antigo de Abaúna; reina em minha coroa a liberdade indomável de Anhangá!"
  },
  {
    id: "combo-koaracy-iasytataguasu",
    seal1Id: "koaracy",
    seal2Id: "iasytataguasu",
    title: "Alinhamento Total do Sol, da Lua e das Estrelas (24 Horas)",
    formula: "KOARACY (#10) + IASY-TATÁ-GUASU (#12)",
    purpose:
      "Clarividência oracular absoluta, revelação de verdades ocultas e proteção contínua sob a luz do dia (Koaracy) e sob o firmamento da noite (Iasy-Tatá-Guasu).",
    ritualExecution:
      "Traçar na tábua de jogo ou sob a taça de água cristalina com pemba branca e amarela; acender uma vela branca e uma amarela/dourada antes de abrir o Oráculo das 7 Caídas.",
    invocation: "Sol de Koaracy que tudo revela de dia, Lua e Estrelas de Iasy-Tatá-Guasu que tudo guiam à noite: clareiem meus olhos!"
  },
  {
    id: "combo-kuia-ubixaba",
    seal1Id: "kuia",
    seal2Id: "ubixaba",
    title: "Consagração Suprema de Ferramentas, Guias e Assentamentos sob o Maioral",
    formula: "KUIA (#08) + UBIXABA (#22)",
    purpose:
      "Batismo e imantação de objetos rituais (guias, punhais, coités, tábuas de jogo, ferros e alguidares) diretamente sob o selo imperial do Maioral (Ubixaba).",
    ritualExecution:
      "Riscar Kuia e Ubixaba com pemba branca, vermelha e dourada; depositar os objetos lavados em banho de folhas sobre os selos, alimentar com bebida ritual, fumaça de charuto e vela ao Maioral.",
    invocation: "Pela coroa suprema de Ubixaba, consagro na Kuia sagrada este instrumento de poder e verdade!"
  }
];

export const pontoReadingSteps: PontoReadingStep[] = [
  {
    stepNumber: 1,
    title: "Leitura do Campo (Aberto ou Fechado)",
    question: "A energia do ponto está contida num escudo ou sendo lançada para o mundo?",
    instruction:
      "Observe a periferia do Ponto Riscado. Se houver um Círculo, Quadrado ou Triângulo fechando todo o desenho, trata-se de um Ponto de Firmeza, Guarda, Proteção ou Contenção. Se não houver círculo (ou se os tridentes e setas atravessarem a borda para fora), trata-se de um Ponto de Chamada, Irradiação, Abertura de Caminhos ou Demanda.",
    example: "Círculo fechado com tridentes internos = Guarda de Terreiro; Cruz em X aberta com tridentes nas 4 pontas = Abertura e domínio de caminhos na rua."
  },
  {
    stepNumber: 2,
    title: "Identificação do Eixo Central (Qual dos 7 Reinos Governa)",
    question: "Qual é a estrutura-mãe no coração do ponto?",
    instruction:
      "Olhe para o centro geométrico da firma: Encruzilhada em '+' ou 'X' aponta o Reino das Encruzilhadas; Cruz alongada sobre degraus aponta o Reino dos Cruzeiros ou das Almas; Cruz com caveira/foice/catacumba aponta a Kalunga Pequena (Cemitério); Arco, flecha, folha ou serpente aponta as Matas; Taça, coração, moeda ou estrela aponta a Lira; Ondas sinuosas apontam a Praia (Kalunga Grande).",
    example: "Cruz central sobre três degraus cercada de estrelas = Entidade que responde no Reino dos Cruzeiros / Almas."
  },
  {
    stepNumber: 3,
    title: "Anatomia dos Tridentes (Quem Assina: Exu ou Pombagira)",
    question: "O tridente é Quadrado, Redondo, em 'V' ou Duplo?",
    instruction:
      "Examine a base de cada tridente riscado. Base QUADRADA (reta) identifica a força masculina, telúrica e direta de Exu. Base REDONDA (meia-lua) identifica a força feminina, magnética e astral de Pombagira (ou regência lunar/fluídica). Base em 'V' identifica ataque rápido e caça. Tridente DUPLO (em cima e embaixo) identifica um Chefe Coroado que governa dois planos, como Exu Marabô.",
    example: "Tridente de base quadrada cruzado com tridente de base redonda = Trabalho cruzado ou firma de casal (Exu e Pombagira atuando juntos)."
  },
  {
    stepNumber: 4,
    title: "Leitura das Ferramentas e Insígnias Acopladas",
    question: "Qual é a especialidade e a arma de trabalho dessa entidade?",
    instruction:
      "Identifique os objetos desenhados junto aos tridentes: Chave = abrir e trancar portas/caminhos; Espada ou Punhal = guerra e corte de feitiço; Caveira/Foice = corte de morte, saúde e Kalunga; Coração/Taça = paixão, encanto e domínio emocional; Moeda/Dados = ouro, comércio e sorte; Sol/Lua = domínio das horas e vidência.",
    example: "Tridente quadrado + Chave + Espada = Guardião de alta patente que abre/fecha caminhos e corta demandas na espada."
  },
  {
    stepNumber: 5,
    title: "Vetor das Pontas e Contagem Cabalística",
    question: "Para onde a força aponta e qual é o número vibratório da falange?",
    instruction:
      "Verifique se as pontas dos tridentes miram para cima/fora (irradiação e defesa na porteira) ou para baixo (aterramento e puxada no solo). Por fim, conte os pingos de pemba, estrelas, cruzes ou traços na haste (1, 3, 5, 7): eles confirmam a contagem sagrada daquela falange (ex: 7 Encruzilhadas, 7 Saias, 7 Facadas, 7 Catacumbas).",
    example: "Sete estrelas ou sete pingos de pemba ao redor de um tridente = Confirmação da vibração septenária no nome ou na legião do espírito."
  }
];

