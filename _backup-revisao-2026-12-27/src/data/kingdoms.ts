export interface KingdomPeople {
  name: string;
  rulers?: string;
  description: string;
}

export interface KingdomDomainInsight {
  title: string;
  description: string;
}

export interface KingdomTerritoryItem {
  label: string;
  description: string;
  category?: string;
  badge?: string;
}

export interface KingdomOracleCaida {
  caidaNumber: number;
  title: string;
  theme?: string;
  positive?: string;
  tension?: string;
  spiritualAction?: string;
  // Nova estrutura oracular:
  items?: { key: string; value: string }[];
}

export interface KingdomData {
  id: string;
  name: string;
  subhead: string;
  essentialQuestion: string;
  principle: string;
  movement: string;
  humanField: string;
  keyPhrase?: string;
  fundamento: string;
  whenFavorable: string[];
  whenTension: string[];
  domains: {
    love: string;
    financial: string;
    spiritual: string;
  };
  cowrieNumber: number;
  cowrieSignificance: string;
  oracleCaidas7: KingdomOracleCaida[];
  distinctionKey?: string;
  esotericCorrespondences: {
    day: string;
    planet: string;
    metal: string;
    element: string;
    note: string;
  };
  rulersTradition: {
    exu: string;
    pombagira: string;
    note: string;
  };
  territoriesAndMysteries: {
    title: string;
    items: KingdomTerritoryItem[];
  };
  peoples49: KingdomPeople[];
  peoples63: string[];
}

export interface KingdomCombination {
  id: string;
  k1: string;
  k2: string;
  title: string;
  formula: string;
  summary: string;
  positive: string;
  tension: string;
  love: string;
  financial: string;
  spiritual: string;
  personalityImpact?: string;
  ancestralImpact?: string;
}

export const kingdomsEditorialRules = {
  title: "REGRA EDITORIAL DA QUIMBANDA KA'AUNA",
  subtitle: "Distinção Crítica entre História, Tradição e Cosmologia",
  categories: [
    {
      type: "HISTÓRICO / DOCUMENTADO",
      color: "blue",
      badge: "HISTÓRICO",
      description: "Algo sustentado por fontes históricas, linguísticas, antropológicas, arqueológicas ou documentação primária. Exemplo: 'Kimbanda' é registrado em Angola como especialista tradicional de cura, plantas e comunicação ancestral."
    },
    {
      type: "TRADIÇÃO RITUAL",
      color: "amber",
      badge: "TRADIÇÃO",
      description: "Algo transmitido ou praticado por uma determinada família ou escola de Quimbanda. Exemplo: Correspondências planetárias e dias da semana. Não precisa de validação acadêmica para ter eficácia ritual, mas deve ser apresentado como tradição de terreiro."
    },
    {
      type: "INTERPRETAÇÃO COMPARATIVA",
      color: "purple",
      badge: "COMPARATIVO",
      description: "Uso de outra cosmologia para iluminar e refletir sobre uma questão. Exemplo: O Dikenga Bakongo oferece ferramentas férteis para pensar a circularidade da vida e a continuidade dos mortos, sem afirmar anacronicamente que os 7 Reinos nasceram prontos na África."
    },
    {
      type: "COSMOLOGIA KA'AUNA",
      color: "emerald",
      badge: "KA'AUNA",
      description: "Formulações próprias e soberanas da tradição Ka'auna. Exemplo: A Teia do Maioral como modelo vivo para compreender a interdependência dos territórios, forças, mortos, escolhas e movimentos."
    }
  ]
};

export const kingdomsTreatiseIntro = {
  title: "OS SETE REINOS DA QUIMBANDA",
  subtitle: "História, estrutura, territórios, funções, povos e leitura dos cruzamentos",
  approach: "Uma abordagem crítica, afro-brasileira e sem cristianização da Quimbanda",
  dimensions: [
    {
      number: "01",
      title: "Território",
      description: "O espaço físico e telúrico em que determinada força encontra condições específicas de manifestação: cruzamentos, matas, cemitérios, praias, lombas, portos, mercados, ruas, hospitais."
    },
    {
      number: "02",
      title: "Processo",
      description: "O tipo de movimento governado. A Encruzilhada governa interseção e escolha; o Cemitério governa decomposição e encerramento; a Praia governa fluxo e circulação."
    },
    {
      number: "03",
      title: "Experiência Humana",
      description: "Situações vividas do cotidiano: negociação, dinheiro, desejo e sociabilidade (Lira); memória, luto, herança e sofrimento (Almas); saúde e subsistência (Matas)."
    },
    {
      number: "04",
      title: "Populações Espirituais",
      description: "A distribuição de Exus e Pombagiras em Povos e falanges. 'Povo' na Quimbanda não é etnia biológica, mas uma subdivisão funcional e territorial de um Reino."
    },
    {
      number: "05",
      title: "Chave Oracular",
      description: "No oráculo, o Reino não responde sozinho 'sim' ou 'não'; ele informa sobre o que a situação está falando, onde está a raiz e em qual direção a força está se movendo."
    }
  ],
  teiaDefinition: "A Teia do Maioral é o modelo Ka'auna para compreender a interdependência dos territórios, mortos, vivos, forças, escolhas e movimentos que constituem a existência. Os Sete Reinos são sete grandes campos dessa Teia. Nenhum existe completamente isolado dos demais.",
  synthesis7Questions: [
    { kingdom: "ENCRUZILHADAS", question: "Que caminhos existem e qual deles será escolhido?" },
    { kingdom: "CRUZEIROS", question: "O que precisa ser atravessado para chegar ao outro lado?" },
    { kingdom: "MATAS", question: "O que está vivo, crescendo, escondido ou buscando sobreviver?" },
    { kingdom: "KALUNGA PEQUENA / CEMITÉRIO", question: "O que terminou, precisa morrer ou está sendo transformado?" },
    { kingdom: "ALMAS", question: "O que do passado continua presente?" },
    { kingdom: "LIRA", question: "O que está sendo desejado, negociado, comunicado ou colocado em circulação entre pessoas?" },
    { kingdom: "PRAIA / KALUNGA GRANDE", question: "O que está se movimentando, chegando, partindo ou mudando de forma?" }
  ]
};

export const kingdoms: KingdomData[] = [
  {
    id: "encruzilhada",
    name: "Reino das Encruzilhadas",
    subhead: "O Território da Interseção, da Possibilidade e da Escolha Consciente",
    essentialQuestion: "Que caminhos existem e qual deles será escolhido?",
    principle: "Interseção",
    movement: "Escolher, abrir, fechar, redirecionar",
    humanField: "Decisões, oportunidades, negociação, estratégia",
    keyPhrase: "A Encruzilhada conecta e exige escolha: para onde você vai direcionar seu passo?",
    fundamento: "A Encruzilhada é o território da interseção. Não é necessário transformá-la em uma abstração excessivamente filosófica: sua própria estrutura física já explica boa parte de seu fundamento. Caminhos independentes chegam ao mesmo ponto e, depois dele, podem seguir rumos diferentes. Uma estrada isolada conduz; uma encruzilhada conecta. Ela governa a liberdade de movimento, o encontro, o desencontro e a capacidade de deliberar.",
    whenFavorable: [
      "Novas possibilidades e oportunidades inesperadas",
      "Solução alternativa e saída de uma situação travada",
      "Aumento de contatos e negociação favorável",
      "Capacidade lúcida de escolha e redirecionamento de rumo",
      "Comunicação eficiente e abertura para outros campos da vida"
    ],
    whenTension: [
      "Indecisão paralisante e dispersão de forças",
      "Excesso de possibilidades sem definição prática",
      "Escolha mal calculada e caminhos concorrentes",
      "Interferência externa, duplicidade e promessas contraditórias",
      "Movimentação frenética sem direção concreta (a mesma força que abre caminhos pode perder quem não tem centro)"
    ],
    domains: {
      love: "A Encruzilhada não significa automaticamente separação. Ela faz a pergunta crucial: para onde essa relação está indo? Indica a escolha consciente entre permanecer ou partir, presença de alternativas, mudança na dinâmica do casal, reaproximação pela comunicação clara ou necessidade inadiável de decisão.",
      financial: "Excelente para novas oportunidades, prospecção de clientes, propostas comerciais, vendas, negociação e mudança profissional. Em tensão, alerta para excesso de propostas sem concretização, falta de foco e dispersão de recursos.",
      spiritual: "Indica trânsito, abertura de caminhos, cruzamento de influências astrais e necessidade de discernir com rigor qual força ou entidade está realmente atuando."
    },
    cowrieNumber: 1,
    cowrieSignificance: "1 Búzio Aberto — Abertura, dinamismo e direção. Responde o Senhor das Sete Encruzilhadas indicando o ponto de escolha, a chave que destrava ou o caminho que se bifurca.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa rápida, articulada e atenta a alternativas. Costuma identificar opções e negociar, mas precisa de liberdade para escolher e se beneficia de transformar ideias em decisões concretas." },
          { key: "Maioral +", value: "Percebe oportunidades, improvisa sob pressão, lê intenções e negocia com clareza. Quando centrada, decide no momento adequado e sustenta a própria palavra." },
          { key: "Maioral −", value: "Pode pensar demais, hesitar entre caminhos, prometer no impulso e não cumprir. A dispersão entre projetos aumenta a ansiedade e deixa tarefas inacabadas." },
          { key: "Cara", value: "Conexão direta com o Povo da Encruzilhada e com o que a encruzilhada representa: o encontro dos dois mundos, material e espiritual, no ponto onde os caminhos se cruzam e a pessoa escolhe o que abrir e o que fechar." },
          { key: "Coroa", value: "Postura pragmática, voltada ao comércio, articulação política, alianças estratégicas e resolução rápida de entraves materiais; governa pelo diálogo e pela mobilidade." },
          { key: "Arquétipo de Conduta", value: "Busca alternativas e tende a agir pela conversa e pela negociação. Funciona melhor quando escolhe uma prioridade e assume responsabilidade por ela." },
          { key: "Conselho", value: "Compare as opções, escolha uma prioridade e sustente a decisão até concluir. Não prometa o que ainda não pode cumprir nem mantenha caminhos incompatíveis abertos." },
          { key: "Tendência", value: "Bifurcação iminente provocada por uma decisão inadiável que o próprio consulente terá de assumir nos próximos dias." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Abertura franca para o diálogo, destravamento de conversas pendentes, chegada de novas possibilidades afetivas ou renovação do acordo entre o casal com liberdade e lealdade consciente." },
          { key: "Negativo", value: "Relação estacionada na encruzilhada da dúvida: triangulações, presença de terceiros interferindo, palavra ambígua, promessas contraditórias e divisão afetiva entre ficar ou partir." },
          { key: "Cara", value: "O campo afetivo está cruzado por correntes espirituais de rua ou encantamentos: há interferência sutil ou necessidade de alinhar a guarda antes de cobrar definições do parceiro." },
          { key: "Coroa", value: "O impasse amoroso não é feitiço: é falta de posicionamento prático sobre convivência, rotina, fidelidade de trato e escolha objetiva entre dois caminhos de vida." },
          { key: "Conselho", value: "Defina com honestidade brutal o que você quer construir antes de exigir que o outro decida por você." },
          { key: "Previsão", value: "Conversa definitiva ou encontro inesperado que mudará o rumo da vida sentimental a curto prazo." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Portas comerciais se abrindo, surgimento de novas frentes de ganho, propostas de sociedade, destravamento de vendas, clientes chegando pelo movimento e êxito em negociações diretas." },
          { key: "Negativo", value: "Energia produtiva pulverizada em múltiplos projetos sem retorno financeiro real; contratos mal redigidos, intermediários desleais e perda de dinheiro por trocar o certo pelo duvidoso." },
          { key: "Cara", value: "A tronqueira financeira pede movimento e firmeza: caminhos materiais influenciados diretamente pela abertura ou trancamento espiritual das estradas do consulente." },
          { key: "Coroa", value: "A chave do lucro está na estratégia comercial pura: precificação, negociação firme, corte de intermediários inúteis e foco na rota mais rentável." },
          { key: "Conselho", value: "Compare remuneração, custos, prazos e responsabilidades. Leia as condições por escrito, escolha a opção mais viável e acompanhe até concluir; não divida seu esforço entre propostas incompatíveis." },
          { key: "Previsão Positiva", value: "Se escolher uma rota e sustentar o esforço, tende a surgir ou se confirmar uma proposta, contrato ou nova fonte de renda. Se dividir a atenção entre opções incompatíveis, a oportunidade pode passar sem resultado financeiro." },
          { key: "Previsão Negativa", value: "Se a atenção continuar dividida e os acordos não forem conferidos, há risco de perder dinheiro em propostas frágeis ou deixar projetos sem retorno. Corrigir as condições e concentrar esforços limita as perdas." },
          { key: "Previsão", value: "Chegada de proposta, contrato ou bifurcação profissional exigindo resposta rápida." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Recuperação rápida do tônus vital através de mudança de ares, novos hábitos ou acerto de tratamento; proteção ativa dos guardiões de rua mantendo o corpo fechado nos deslocamentos." },
          { key: "Negativo", value: "Esgotamento nervoso por excesso de estímulos, insônia por mente acelerada, agitação constante e absorção de poeira astral acumulada nas ruas e ambientes carregados." },
          { key: "Cara", value: "Cruzamento de múltiplas correntes espirituais sobre a coroa gerando confusão mental; exige sacudimento e firmeza de ponto na tronqueira para ordenar quem responde na guarda." },
          { key: "Coroa", value: "O desgaste vem da rotina caótica, falta de horários, estresse decisório e sobrecarga física no trabalho diário." },
          { key: "Conselho", value: "Desacelere o passo, limpe a poeira da estrada com banho de ervas de movimento e estabeleça disciplina para o corpo descansar." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Triunfo pela inteligência tática, antecipação de movimentos, mudança rápida de rota e uso certeiro da comunicação para desarmar adversários antes do embate." },
          { key: "Derrota", value: "Queda por hesitação no momento crítico, confiança em informantes falsos, armadilhas de caminho ou exposição prematura dos próprios planos." },
          { key: "Cara", value: "Demanda plantada em cruzamento ou trabalho de trancamento de passos visando confundir o raciocínio e fechar portas do consulente." },
          { key: "Coroa", value: "Disputa comercial acirrada, concorrência desleal, traição de sócio/intermediário ou manobra jurídica/política de bastidor." },
          { key: "Como vencer", value: "Feche a boca sobre seus próximos passos, reduza as frentes abertas e mude a rota sem avisar ninguém." },
          { key: "Inimigo típico", value: "Pessoa de duas caras, articulada, que sorri na frente enquanto negocia sua derrota na esquina seguinte." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Caminhos francamente abertos para expansão, autonomia de escolha, novas alianças estratégicas e conquista de novos territórios profissionais e pessoais." },
          { key: "Negativo", value: "Risco de andar em círculos voltando sempre à mesma encruzilhada por covardia de assumir o preço de uma escolha definitiva." },
          { key: "Cara", value: "Chamado espiritual inadiável na linha dos Exus e Pombagiras de Encruzilhada: o destino exige alinhamento e respeito com quem abre seus caminhos." },
          { key: "Coroa", value: "Uma decisão prática tomada agora (mudança de carreira, cidade ou parceria) redefinirá os próximos anos do consulente." },
          { key: "O que pode mudar", value: "Assumir o comando do próprio leme, encerrar a dúvida e sustentar a rota escolhida com pulso firme." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Linhagem de desbravadores, comerciantes, viajantes e sobreviventes natos. O sangue ancestral carrega o dom de recomeçar do nada, abrir estradas onde não havia trilha e negociar a própria liberdade em qualquer terreno." },
          { key: "Negativo", value: "Herança familiar marcada por rupturas bruscas, pais ou avós que partiram sem olhar para trás, famílias divididas em duas casas, promessas quebradas, instabilidade crônica de moradia e filhos criados em meio a caminhos partidos." },
          { key: "Cara", value: "Assinatura real do Povo da Encruzilhada na coroa: responde na frente um Exu ou Pombagira de comando de rua e estratégia, exigindo lealdade de palavra, preceito em dia e respeito absoluto à tronqueira." },
          { key: "Coroa", value: "Histórico concreto de migrações internas, mudanças constantes de ofício, comércio de rua e necessidade de fazer escolhas precoces para sobreviver." },
          { key: "Pacto de Raiz & Linhagem", value: "A força da sua raiz está no movimento com direção: honrar os ancestrais da Encruzilhada exige jamais trair a própria palavra e nunca abandonar no meio da estrada aquilo que jurou proteger." },
          { key: "Conselho", value: "Quebre a maldição da inconstância familiar: você herdou a inteligência para abrir caminhos, agora construa a firmeza para permanecer e prosperar neles." },
        ]
      }
    ],
    distinctionKey: "Encruzilhada escolhe ('Qual caminho?'). Cruzeiro atravessa ('Como atravessar?').",
    esotericCorrespondences: {
      day: "Quarta-Feira",
      planet: "Mercúrio",
      metal: "Mercúrio",
      element: "Ar / Fogo",
      note: "Correspondência esotérica/planetária adotada na tradição ritual de certas escolas."
    },
    rulersTradition: {
      exu: "Exu Rei das Sete Encruzilhadas",
      pombagira: "Pombagira Rainha das Sete Encruzilhadas",
      note: "Nomenclatura tradicional de governo adotada em famílias de Quimbanda."
    },
    territoriesAndMysteries: {
      title: "Morfologia Geométrica & Territórios Físicos de Atuação",
      items: [
        // Morfologia Geométrica
        {
          label: "Encruzilhada em T (Aberta / Fêmea / Bifurcação de 3 Pontas)",
          category: "Morfologia & Geometria do Cruzo",
          badge: "3 PONTAS / FÊMEA",
          description: "Ocorre onde uma rua desemboca perpendicularmente em outra e encerra seu curso linear, forçando uma escolha binária entre dois rumos (esquerda ou direita). Tradicionalmente consagrada à força de Pombagiras (como Maria Padilha, Maria Mulambo e Rainha das 7 Encruzilhadas) e aos Exus de encruzilhada fechada. Governa dilemas existenciais diretos, decisões irrevogáveis de 'ficar ou partir', acolhimento de pedidos de amor e harmonia, receptividade intuitiva e cortes que não admitem meio-termo."
        },
        {
          label: "Encruzilhada em Cruz ou em X (Macho / 4 Pontas / Mbangi)",
          category: "Morfologia & Geometria do Cruzo",
          badge: "4 PONTAS / MACHO",
          description: "Cruzamento perpendicular a 90° ou oblíquo em X onde quatro caminhos independentes se tocam no centro. O centro distributivo cósmico onde os quatro ventos e as quatro direções cardeais se encontram. Domínio de Exu Tranca Ruas, Exu Sete Encruzilhadas e Exu Tiriri. Rege a dispersão e a abertura plena de caminhos, comunicação veloz, expansão material, descarrego total e firmezas mestras de tronqueira."
        },
        {
          label: "Encruzilhada em Estrela (5, 6, 7 ou mais Pontas / Rotatórias e Largos)",
          category: "Morfologia & Geometria do Cruzo",
          badge: "MÚLTIPLAS PONTAS / ESTRELA",
          description: "Grandes rótulas de trânsito, praças circulares e entroncamentos viários onde cinco ou mais vias convergem para um mesmo ponto nodal. Território de Exu Rei das Sete Encruzilhadas. Rege a complexidade estratégica, a quebra de impasses que pareciam sem solução pela lógica linear e o desdobramento de caminhos inéditos. Ideal para negócios em rede, expansão para outros mercados e desatar nós existenciais de grande complexidade."
        },
        {
          label: "Encruzilhada Torta, Quebrada ou em Ziguezague (Cotovelo, Beco e Travessa)",
          category: "Morfologia & Geometria do Cruzo",
          badge: "DESVIO / ATALHO OCULTO",
          description: "Cruzamentos assimétricos com desnível (ruas que não se alinham perfeitamente), curvas fechadas em ângulo agudo (cotovelo), travessas quebradas e becos estreitos sem visão frontal. Território de Exu da Meia-Noite, Exu do Beco e Pombagira do Beco. Rege o atalho imprevisto, a quebra de perseguição de inimigos, o despiste estratégico de demandas e o segredo. É onde a linha reta do perseguidor é quebrada e uma passagem oculta se abre no imprevisto."
        },
        // Territórios Físicos, Biomas & Solos
        {
          label: "Encruzilhada de Chão Puro / Estrada de Barro / Terra Batida",
          category: "Territórios Físicos & Solos",
          badge: "CHÃO CRU / TERRA VIRGEM",
          description: "Estradas de terra batida, caminhos rurais e roças sem calçamento ou asfalto. Onde a oferenda toca o solo telúrico direto e sem barreiras artificiais. Território do Povo da Encruzilhada da Estrada e do Chão Batido. Conexão primordial com os ancestrais da terra, firmezas de raiz profunda, pactuações de chão e descarregos absorvidos pelas entranhas da terra."
        },
        {
          label: "Encruzilhada Urbana / Próxima a Mercados, Feiras e Centros Comerciais",
          category: "Territórios Físicos & Solos",
          badge: "ASFALTO & COMÉRCIO",
          description: "Cruzamentos movimentados onde o asfalto ferve com o trânsito da cidade, a circulação da multidão humana e o dinheiro passando de mão em mão (interpenetração direta com o Reino da Lira). Ponto ideal para movimentação financeira rápida, atração massiva de clientes, contratos, fama, visibilidade social e sucesso comercial imediato."
        },
        {
          label: "Encruzilhada das Matas / Cruzamento de Trilhas e Picadas na Vegetação",
          category: "Territórios Físicos & Solos",
          badge: "TRILHAS VERDES / MATA",
          description: "Onde picadas de caça ou trilhas de terra cortam a mata fechada ou clareiras no coração da vegetação nativa (interpenetração com o Reino das Matas). Território de Exu Tiriri das Matas e Pombagira das Matas. Rege a medicina das ervas bravas, feitiçaria com raízes e cipós, cura de moléstias, proteção contra armadilhas e quebra de demandas enterradas na mata."
        },
        {
          label: "Encruzilhada da Kalunga Pequena / Cruzos Internos e Portão do Cemitério",
          category: "Territórios Físicos & Solos",
          badge: "CAMPO SANTO / CALUNGA",
          description: "Alamedas de terra e ruas de pedra que se cruzam no interior do cemitério, ou o cruzo de chão diante do portão de ferro principal (interpenetração com o Reino do Cemitério e das Almas). Território de Exu Porteira, Exu Tranca Ruas das Almas e Exu Sete Caveiras. Rege o corte cirúrgico e irrevogável de amarras, anulação de magias necromânticas, desmancho definitivo de nós e afastamento de espíritos obsessores."
        },
        {
          label: "Encruzilhada da Praia / Kalunga Grande / Encontro de Areia, Mar e Manguezais",
          category: "Territórios Físicos & Solos",
          badge: "ORLA & MARÉS",
          description: "Onde caminhos terrestres desembocam na orla de areia batida, foz de rios encontrando as ondas do mar ou esteiros que se cruzam no manguezal (interpenetração com o Reino da Praia). Território de Exu Maré, Pombagira da Praia e Exu dos Rios. Rege a lavagem fluídica de quizilas pesadas que a terra não absorveu, purificação nas marés, atração e encantamento amoroso aquático e abertura de caminhos para viagens e travessias distantes."
        },
        {
          label: "Encruzilhada de Trilhos de Ferro / Linha do Trem (O Corte do Aço)",
          category: "Territórios Físicos & Solos",
          badge: "LINHA FÉRREA / AÇO",
          description: "O ponto onde uma estrada corta a linha férrea ou onde duas linhas de trem se cruzam. Território de Exu Marabô dos Trilhos e Pombagira Maria dos Trilhos. Rege a força do ferro e fogo, o corte fulminante, velocidade implacável e destruição de barreiras gigantescas que pareciam intransponíveis."
        },
        {
          label: "Encruzilhada de Lomba / Morros, Subidas e Gargantas",
          category: "Territórios Físicos & Solos",
          badge: "ACLIVE / LOMBA",
          description: "Cruzamentos situados no aclive de morros, topos de serra e gargantas rochosas (interpenetração com o Reino das Almas). Território de Exu das Almas da Lomba. Rege a sustentação em horas de provação, a capacidade de carregar fardos pesados, escalada de posição e visão panorâmica sobre as movimentações adversárias."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião das Encruzilhadas das Ruas/Estradas", rulers: "Exu Tranca Ruas das Encruzilhadas e Maria Padilha das Encruzilhadas", description: "Falange responsável pela abertura e fechamento de caminhos materiais, regendo a circulação urbana, o trânsito de pessoas e oportunidades táticas." },
      { name: "Povo/Legião das Encruzilhadas da Lira", rulers: "Exu Sete Encruzilhadas e Pombagira Sete Encruzilhadas", description: "Atua no cruzamento de energias ligadas à sedução, comércio, arte e magnetismo pessoal, abrindo portas para negócios e relações." },
      { name: "Povo/Legião das Encruzilhadas da Lomba", rulers: "Exu das Almas e Pombagira das Almas", description: "Domina os cruzamentos próximos aos cemitérios, encaminhando espíritos perdidos e cortando demandas enviadas por vias mortas." },
      { name: "Povo/Legião das Encruzilhadas dos Trilhos", rulers: "Exu Marabô e Pombagira Maria dos Trilhos", description: "Rege os caminhos de ferro e estradas de grande fluxo. Especialistas em quebrar obstáculos pesados e acelerar processos estagnados." },
      { name: "Povo/Legião das Encruzilhadas das Matas", rulers: "Exu Tiriri e Pombagira das Encruzilhadas das Matas", description: "Falange que opera nas entradas de florestas e trilhas de terra. Trabalha com a magia verde e a força telúrica para descarrego e proteção." },
      { name: "Povo/Legião das Encruzilhadas da Kalunga Pequena", rulers: "Exu Sete Caveiras e Pombagira Sete Caveiras", description: "Sentinelas das cruzes nos muros dos cemitérios. Especialistas em magia de sepultamento de demandas e proteção contra obsessores." },
      { name: "Povo/Legião das Encruzilhadas da Kalunga Grande", rulers: "Exu Meia Noite e Pombagira Sete Gargalhadas", description: "Atua nos cruzamentos próximos às praias e calçadões, lidando com a força das marés para limpar e escoar cargas magnéticas pesadas." },
    ],
    peoples63: [
      "Encruzilhada da Rua", "Encruzilhada da Lira", "Encruzilhada da Lomba",
      "Encruzilhada dos Trilhos", "Encruzilhada da Mata", "Encruzilhada da Kalunga",
      "Encruzilhada da Praça", "Encruzilhada do Espaço", "Encruzilhada da Praia"
    ]
  },
  {
    id: "cruzeiro",
    name: "Reino dos Cruzeiros",
    subhead: "O Território da Passagem, do Marco de Fronteira e da Mediação",
    essentialQuestion: "O que precisa ser atravessado para chegar ao outro lado?",
    principle: "Travessia",
    movement: "Atravessar, comunicar, transferir, mediar",
    humanField: "Passagem, mediação, proteção, orientação, mudança de estado",
    keyPhrase: "O Cruzeiro atravessa e media: a barreira só é vencida quando se aceita a transição.",
    fundamento: "Cruzeiro e Encruzilhada não são sinônimos. Ritual e historicamente, cruzeiro designa um ponto marcado, referência espacial, memorial ou limiar cuja presença cria uma relação particular entre territórios. O Cruzeiro deve ser compreendido principalmente através da ideia de passagem: é o lugar onde uma condição encontra outra. Uma pessoa pode saber exatamente qual caminho escolher (Encruzilhada) e ainda assim não conseguir atravessar a barreira à sua frente; nesse momento, a questão tornou-se Cruzeiro.",
    whenFavorable: [
      "Passagem permitida e superação de barreiras difíceis",
      "Transição de vida e mediação bem-sucedida",
      "Proteção de fronteira e amparo durante mudanças",
      "Comunicação direta entre diferentes campos ou estados",
      "Obtenção de orientação clara e resolução de situações limítrofes"
    ],
    whenTension: [
      "Passagem bloqueada e pessoa presa entre dois estados",
      "Dificuldade de concluir uma transição iniciada",
      "Influência espiritual atravessada ou desordenada",
      "Limite territorial mal protegido ou invadido",
      "Conflito doloroso entre o que ficou para trás e o novo estágio"
    ],
    domains: {
      love: "Indica relacionamento em plena transição. Não necessariamente rompimento, mas passagem de status: superação de uma crise, reconciliação formal, passagem de amizade para compromisso ou necessidade imperativa de superar um acontecimento passado para seguir em frente.",
      financial: "Transição profissional, mudança de cargo, superação de obstáculos burocráticos ou passagem para uma nova fase de negócios que exige autorização e mediação.",
      spiritual: "Mediação entre o visível e o invisível. Ponto consagrado de assentamento, quebra de demandas e encaminhamento espiritual com autoridade de tronqueira."
    },
    cowrieNumber: 2,
    cowrieSignificance: "2 Búzios Abertos — A travessia, o limiar e a firmeza. Responde o Senhor dos Cruzeiros exigindo coragem para passar de uma margem à outra e honrar o peso da transição.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa firme e responsável em momentos de crise, com facilidade para mediar conflitos e atravessar mudanças difíceis. Valoriza limites claros e respeito aos próprios compromissos." },
          { key: "Maioral +", value: "Mantém a palavra, impõe limites justos e consegue conduzir mudanças complexas com maturidade e segurança." },
          { key: "Maioral −", value: "Pode adiar decisões, tornar-se defensiva ou assumir problemas alheios até se sobrecarregar. Uma transição iniciada pode se prolongar por falta de conclusão." },
          { key: "Cara", value: "Conexão direta com o Povo dos Cruzeiros e com o que o cruzeiro representa: o limiar que separa e une dois mundos, o ponto onde se atravessa e se medeia, onde a passagem exige coragem e proteção. Forte mediunidade de limiar e guarda: percepção nítida de presenças no ambiente, autoridade espiritual para encaminhamento e conexão direta com os sentinelas dos Cruzeiros." },
          { key: "Coroa", value: "Caráter forjado em mudanças concretas de fase, assumindo responsabilidades pesadas na família ou no trabalho; lidera pelo exemplo e pela sustentação." },
          { key: "Arquétipo de Conduta", value: "Assume responsabilidades e ajuda a concluir mudanças difíceis. Seu desafio é não permanecer preso a uma situação que já pode ser encerrada." },
          { key: "Conselho", value: "Defina o que precisa ser concluído, estabeleça um prazo e encerre a etapa. Ajude os outros sem assumir sozinho responsabilidades que não são suas." },
          { key: "Tendência", value: "Passagem decisiva de estágio que exigirá postura firme e encerramento de pendências intermediárias." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Superação madura de uma prova difícil entre o casal; mudança concreta de patamar na relação (assumir compromisso sério, morar junto ou selar reconciliação verdadeira após crise)." },
          { key: "Negativo", value: "Vínculo aprisionado em um limbo afetivo: nem termina de vez, nem avança para um compromisso real; mágoas mal atravessadas bloqueando a entrega mútua." },
          { key: "Cara", value: "A relação passa por um teste espiritual de limiar ou carrega cobranças de juras e vínculos antigos que precisam ser limpos no Cruzeiro." },
          { key: "Coroa", value: "A barreira afetiva é prática: distância, interferência de terceiros na fronteira do casal ou medo concreto de assumir as responsabilidades da nova fase." },
          { key: "Conselho", value: "Não aceite viver indefinidamente na sala de espera afetiva: ou o casal atravessa junto para o próximo nível, ou cada um segue sua margem." },
          { key: "Previsão", value: "Mudança importante de status sentimental após o enfrentamento direto de um obstáculo." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Promoção conquistada com mérito após período de prova, aprovação em processos seletivos ou judiciais, transferência vantajosa e superação de barreiras burocráticas." },
          { key: "Negativo", value: "Projetos e pagamentos retidos em entraves burocráticos, disputas de jurisdição ou território no ambiente de trabalho e sensação de carregar o peso da operação sem receber o devido retorno." },
          { key: "Cara", value: "A passagem financeira exige licença e proteção de fronteira: há inveja ou bloqueio espiritual tentando barrar sua ascensão de patamar." },
          { key: "Coroa", value: "O obstáculo é institucional, contratual ou técnico: cumpra rigorosamente cada exigência legal e documental para liberar o recurso." },
          { key: "Conselho", value: "Não abandone o barco no meio da travessia; cumpra as etapas com rigor técnico e defenda seu espaço profissional." },
          { key: "Previsão", value: "Superação de barreira burocrática ou transição para uma posição de maior autoridade." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Fase de virada positiva na saúde: superação de crise aguda, eficácia em tratamentos de transição e blindagem espiritual firme nas fronteiras do corpo e da casa." },
          { key: "Negativo", value: "Fadiga profunda causada por períodos prolongados de tensão, dores nas costas/articulações pelo peso suportado e guarda espiritual vulnerável a cargas atravessadas." },
          { key: "Cara", value: "Sintomas ligados a choque de correntes ou passagem por locais carregados sem a devida proteção; pede sacudimento e firmeza imediata no Cruzeiro." },
          { key: "Coroa", value: "O corpo está cobrando o preço de uma mudança brusca de rotina ou excesso de responsabilidades acumuladas sem pausa." },
          { key: "Conselho", value: "Reforce os limites da sua casa e do seu corpo; respeite o tempo de convalescença e não carregue fardos que não lhe pertencem." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela resistência inabalável, defesa implacável do próprio território, autoridade moral e corte certeiro das investidas inimigas antes que ultrapassem seu portão." },
          { key: "Derrota", value: "Perda por permitir que opositores invadam seus limites pessoais, hesitação no meio da travessia ou desgaste por lutar em território alheio sem retaguarda." },
          { key: "Cara", value: "Demanda atravessada em cruzeiro visando bloquear passagens, travar processos ou romper a guarda espiritual do consulente." },
          { key: "Coroa", value: "Bloqueio imposto por autoridade, fiscalização, litígio judicial ou rival que tenta barrar seu avanço profissional." },
          { key: "Como vencer", value: "Firme sua guarda nos seus limites, cumpra a lei com rigor e corte sem piedade quem tentar invadir sua jurisdição." },
          { key: "Inimigo típico", value: "Adversário territorial, burocrata ou rival que tenta bloquear sua passagem ou cobrar pedágio indevido." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Travessia vitoriosa para um ciclo de maior maturidade, respeito, estabilidade e autoridade sobre a própria vida." },
          { key: "Negativo", value: "Risco de estagnação prolongada entre duas fases da vida por medo de encerrar o estágio anterior e assumir o novo." },
          { key: "Cara", value: "Iniciação, confirmação de grau espiritual ou chamado para assumir responsabilidade maior perante os guardiões dos Cruzeiros." },
          { key: "Coroa", value: "Mudança estrutural concreta (mudança de cargo, estado civil, cidade ou patamar socioeconômico) que exige preparo." },
          { key: "O que pode mudar", value: "Aceitar o preço do amadurecimento, atravessar a prova de cabeça erguida e não olhar para trás." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Linhagem de pilares familiares, mediadores, parteiras, soldados, guardiões e pessoas que sustentaram a família inteira em tempos de crise ou guerra. Sangue de palavra firme e proteção inquebrantável." },
          { key: "Negativo", value: "Memória genealógica marcada por exílios forçados, travessias interrompidas, mortes em estrada ou longe de casa, promessas não cumpridas e descendentes que sentem carregar o peso do mundo nos ombros." },
          { key: "Cara", value: "Guardiões de Raiz assentados na força dos Cruzeiros: espíritos de alta patente, disciplina férrea e corte reto, que cobram postura íntegra e não toleram fraqueza moral ou traição." },
          { key: "Coroa", value: "Família marcada por grandes deslocamentos geográficos, reconstruções após perdas de fronteira e forte senso de dever e hierarquia." },
          { key: "Pacto de Raiz & Linhagem", value: "Sua coroa herdou o bastão de comando e travessia da família: honre seus mortos concluindo as passagens que eles foram impedidos de terminar, mas sem se sacrificar pelos que recusam caminhar." },
          { key: "Conselho", value: "Conclua simbolicamente e na prática o que ficou suspenso entre duas margens na sua história familiar." },
        ]
      }
    ],
    distinctionKey: "Encruzilhada escolhe. Cruzeiro atravessa.",
    esotericCorrespondences: {
      day: "Terça-Feira",
      planet: "Marte",
      metal: "Ferro",
      element: "Fogo",
      note: "Correspondência de marte/ferro simbolizando o corte, a firmeza e a passagem."
    },
    rulersTradition: {
      exu: "Exu Rei dos Cruzeiros",
      pombagira: "Pombagira Rainha dos Cruzeiros",
      note: "Regência tradicional dos mestres da travessia e sustentação."
    },
    territoriesAndMysteries: {
      title: "Portais de Limiar, Tipologias de Cruzeiro & Espaços de Sustentação",
      items: [
        {
          label: "Cruzeiro das Almas (No Terreiro e no Campo Santo)",
          category: "Marcos & Limiares Sagrados",
          badge: "ALMAS / CENTRAL",
          description: "O marco central no cemitério ou o cruzeiro sagrado erguido no chão do terreiro. Ponto de oração das almas, mediação com os ancestrais e descarga profunda de dores e quizilas."
        },
        {
          label: "Cruzeiro da Estrada e da Rua (Divisa Territorial)",
          category: "Marcos & Limiares Sagrados",
          badge: "FRONTEIRA / ESTRADA",
          description: "Marcos de divisa entre cidades, bairros ou estradas. Fecham e abrem passagens, blindam territórios contra invasões e barram demandas atravessadas."
        },
        {
          label: "Cruzeiro das Matas (No Pé de Árvores de Tronco Mestre)",
          category: "Marcos & Limiares Sagrados",
          badge: "VEGETAL / ÁRVORE-MESTRE",
          description: "Cruzeiros firmados nas raízes de figueiras, gameleiras ou árvores seculares. Unem as raízes profundas da terra ao firmamento, mediando o trato vegetal."
        },
        {
          label: "Cruzeiro da Kalunga Pequena (Cruzeiro Mestre das Catacumbas)",
          category: "Marcos & Limiares Sagrados",
          badge: "CAMPO SANTO / CORTE",
          description: "A grande cruz central do cemitério onde todas as almas se curvam. Ponto supremo de corte de amarras mortais e assentamento de guardiões de alta autoridade."
        },
        {
          label: "Cruzeiro da Praça & Centros Urbanos",
          category: "Marcos & Limiares Sagrados",
          badge: "URBANO / AUTORIDADE",
          description: "Monumentos, obeliscos e cruzes em praças públicas de grande movimento. Rege a mediação social, a autoridade perante multidões e a quebra da soberba dos contrários."
        },
        {
          label: "Cruzeiro da Praia e Costões Rochosos",
          category: "Marcos & Limiares Sagrados",
          badge: "COSTEIRO / ÁGUA & PEDRA",
          description: "Marcos erguidos sobre pedras à beira-mar ou promontórios costeiros. Ponto de mediação onde as cinzas de trabalhos pesados são levadas pelas ondas vivas."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião dos Cruzeiros da Estrada/Rua", rulers: "Exu Tranca Tudo e Pombagira dos Sete Cruzeiros", description: "Sentinelas dos grandes cruzamentos urbanos e vias principais. Trabalham com firmeza e autoridade na quebra de magias lançadas nas ruas." },
      { name: "Povo/Legião dos Cruzeiros da Lira", rulers: "Exu Sete Cruzeiros da Lira e Pombagira dos Sete Cruzeiros da Lira", description: "Regem os espaços abertos de comércio e boemia, praças e feiras. Promovem atração de clientes e domínio sobre o fluxo de dinheiro." },
      { name: "Povo/Legião dos Cruzeiros das Almas", rulers: "Exu Tranca Ruas das Almas e Maria Padilha das Almas", description: "Atuam nos cruzeiros centrais dos cemitérios (Cruzeiro das Almas), onde se firmam pactos e se afastam espíritos obsessores sob forte autoridade." },
      { name: "Povo/Legião dos Cruzeiros das Matas", rulers: "Exu Figueira e Pombagira da Figueira", description: "Sentinelas dos troncos cortados e espaços abertos na floresta. Trabalham com a feitiçaria de raízes e troncos para amarração ou defesa." },
      { name: "Povo/Legião dos Cruzeiros da Kalunga Pequena", rulers: "Exu dos Sete Cruzeiros e Maria Mulambo do Cruzeiro", description: "Guardiões da porta e do cruzeiro mestre do cemitério. Responsáveis pelo peso e ordem no campo santo, barrando invasões no espaço dos mortos." },
      { name: "Povo/Legião dos Cruzeiros da Praça", rulers: "Exu Kirombó e Pombagira do Cruzeiro da Praça", description: "Atuam em largos e praças centrais das cidades, influenciando multidões, boatos, popularidade e a política local." },
      { name: "Povo/Legião dos Cruzeiros da Praia / Kalunga Grande", rulers: "Exu Maré e Pombagira do Cruzeiro da Praia", description: "Sentinelas dos cruzeiros próximos ao mar. Atuam na quebra de demandas e no escoamento de magias pesadas nas águas." },
    ],
    peoples63: [
      "Cruzeiro da Rua", "Cruzeiro da Praça", "Cruzeiro da Lira",
      "Cruzeiro da Mata", "Cruzeiro da Kalunga", "Cruzeiro das Almas",
      "Cruzeiro do Espaço", "Cruzeiro da Praia", "Cruzeiro do Mar"
    ]
  },
  {
    id: "matas",
    name: "Reino das Matas",
    subhead: "O Território da Vitalidade Territorial, da Sobrevivência e da Força Primal",
    essentialQuestion: "O que está vivo, crescendo, escondido ou buscando sobreviver?",
    principle: "Vitalidade territorial",
    movement: "Crescer, ocultar, regenerar, caçar, sobreviver",
    humanField: "Saúde, conhecimento prático, autonomia, subsistência, matéria-prima",
    keyPhrase: "A Mata nutre e devora: o que cria raízes firmes resiste a qualquer tempestade.",
    fundamento: "A Mata não deve ser reduzida à palavra genérica 'cura'. A floresta é território de crescimento, caça, disputa, abrigo, veneno, remédio, reprodução, decomposição, ocultamento e sobrevivência. A natureza não é uma abstração boazinha: ela alimenta e mata, protege e devora, cura e envenena. Seu princípio fundamental é a vitalidade territorial — a vida que ocupa espaço, a raiz que rompe o chão e a planta que sintetiza o remédio e a toxina pela mesma capacidade bioquímica.",
    whenFavorable: [
      "Recuperação da vitalidade física e fortalecimento da saúde",
      "Crescimento orgânico e sólido de projetos a médio e longo prazo",
      "Conhecimento prático acumulado e estratégia de sobrevivência",
      "Autonomia pessoal, fertilidade e adaptação a terrenos hostis",
      "Proteção natural e descoberta de recursos valiosos"
    ],
    whenTension: [
      "Coisa escondida agindo nos bastidores sem ser percebida",
      "Terreno desconhecido enfrentado sem preparo ou orientação",
      "Competição predatória e instintos territoriais descontrolados",
      "Crescimento invasivo que sufoca a liberdade individual",
      "Isolamento excessivo e perigo silencioso camuflado"
    ],
    domains: {
      love: "Vínculo que cria raízes profundas, atração instintiva, proteção mútua e crescimento conjunto. Em tensão, alerta para relação sufocante, ciúme possessivo e territorial, ou sentimentos e segredos mantidos ocultos.",
      financial: "Crescimento orgânico, lento e consistente. Construção de base sólida, matéria-prima, cultivo de habilidades e desenvolvimento de patrimônio que precisa amadurecer antes da colheita.",
      spiritual: "Manipulação de ervas, cascas e pós de fundamento; proteção vegetal e ligação telúrica com as forças indomáveis da terra."
    },
    cowrieNumber: 3,
    cowrieSignificance: "3 Búzios Abertos — A vitalidade primal, a floresta e o instinto. Responde o Senhor das Matas revelando o que está crescendo em segredo, curando ou exigindo sobrevivência.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa observadora e reservada, que avalia o ambiente antes de confiar. Valoriza autonomia, segurança e conhecimento prático; costuma se expor apenas quando conhece bem a situação." },
          { key: "Maioral +", value: "Resolve problemas com praticidade, aprende com experiência, é leal a quem confia e persiste até desenvolver habilidade e segurança material." },
          { key: "Maioral −", value: "Pode desconfiar demais, isolar-se, guardar ressentimentos e esconder problemas até que cresçam. A necessidade de controle pode dificultar pedir ajuda." },
          { key: "Cara", value: "Conexão direta com o Povo das Matas e com o que a mata representa: o território vivo onde tudo cresce, se esconde e se regenera, no ponto onde o instinto e a raiz sustentam a sobrevivência. Ligação telúrica nata com a força das folhas, raízes, animais de poder e espíritos da floresta; intuição visceral no estômago e no arrepio da pele que avisa do perigo antes da razão." },
          { key: "Coroa", value: "Perfil prático e cuidadoso com os recursos: busca aprender bem um ofício, manter uma reserva e garantir o básico em casa." },
          { key: "Arquétipo de Conduta", value: "Observa antes de agir e prefere resolver as coisas por meios práticos. Seu desafio é equilibrar privacidade com colaboração e não se fechar quando precisa de apoio." },
          { key: "Conselho", value: "Proteja sua privacidade, mas procure apoio quando necessário. Escolha uma tarefa concreta, defina o próximo passo e não deixe o receio de se expor virar isolamento." },
          { key: "Tendência", value: "Amadurecimento silencioso de um plano ou estrutura que está ganhando corpo longe dos olhos alheios." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Relação que cria raízes profundas, fidelidade instintiva, química corporal intensa, proteção mútua nas dificuldades e construção de um abrigo seguro a dois." },
          { key: "Negativo", value: "Ciúme territorial sufocante, posse, segredos guardados a sete chaves dentro da relação ou afastamento frio em que um dos parceiros se fecha no próprio silêncio." },
          { key: "Cara", value: "Vínculo sob forte influência telúrica ou feitiçaria de amarração/ocultamento plantada em mata; exige limpeza com folhas de corte se houver sufocamento." },
          { key: "Coroa", value: "A relação exige convivência real, tempo de maturação, respeito ao espaço individual e construção material passo a passo." },
          { key: "Conselho", value: "Nutra a relação como terra fértil, sem tentar enjaular ou sufocar quem caminha ao seu lado." },
          { key: "Previsão", value: "Consolidação lenta e firme do que é verdadeiro, ou revelação de algo que estava camuflado." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Crescimento orgânico e inabalável, domínio de matéria-prima ou conhecimento técnico raro, acumulação de patrimônio real (terra, imóveis, estrutura) e colheita farta a médio prazo." },
          { key: "Negativo", value: "Recursos parados ou escondidos sem girar, trabalho pesado em ambiente predatório, falta de vitrine comercial ou perda por agir sem conhecer o terreno." },
          { key: "Cara", value: "A prosperidade responde diretamente aos assentamentos de força telúrica, banhos de folhas de atração e firmeza com o Povo das Matas." },
          { key: "Coroa", value: "O sucesso financeiro depende de especialização técnica, planejamento de safra/longo prazo e reserva estratégica de capital." },
          { key: "Conselho", value: "Não queira colher no dia seguinte ao plantio: adube a base, proteja sua fonte de renda do olho alheio e cresça com consistência." },
          { key: "Previsão", value: "Fortalecimento progressivo da base material e conquista de autonomia financeira." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Forte reserva biológica, alta capacidade de regeneração celular e energética, resposta excelente a tratamentos naturais, fitoterapia e banhos de folhas frescas." },
          { key: "Negativo", value: "Intoxicação acumulada, somatização de raivas engolidas em silêncio, parasitas energéticos camuflados ou esgotamento por falta de contato com elementos naturais." },
          { key: "Cara", value: "O corpo pede medicina da floresta: sacudimento com folhas bravas, defumação de resinas e reconexão urgente com o chão de mata e água viva." },
          { key: "Coroa", value: "Necessidade concreta de rever alimentação, desintoxicar o organismo, fazer exames preventivos e respeitar o ciclo biológico de sono e força." },
          { key: "Conselho", value: "Recorra ao poder das folhas e fortaleça a raiz física antes que o cansaço silencioso vire enfermidade." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Triunfo pela emboscada estratégica: estudar o adversário em silêncio absoluto, conhecer cada palmo do terreno e dar o bote certeiro apenas quando a vitória já está garantida." },
          { key: "Derrota", value: "Cair em armadilha por entrar de peito aberto em terreno desconhecido, subestimar um inimigo silencioso ou revelar seus recursos antes da hora." },
          { key: "Cara", value: "Feitiçaria oculta ou demanda enterrada ao pé de árvore/mata visando minar a vitalidade e fechar o caminho de caça do consulente." },
          { key: "Coroa", value: "Concorrência predatória, espionagem profissional ou rival que age nos bastidores esperando um erro seu." },
          { key: "Como vencer", value: "Mimetize-se no ambiente, observe sem ser visto, fortaleça suas defesas e só ataque no ponto vital." },
          { key: "Inimigo típico", value: "Predador silencioso, estrategista oculto ou pessoa próxima que esconde a própria inveja sob máscara de discrição." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Destino de autonomia soberana, construção de patrimônio enraizado, domínio de um saber respeitado e proteção inabalável para a família." },
          { key: "Negativo", value: "Risco de envelhecer isolado, desconfiado de tudo e de todos, perdendo oportunidades de expansão por medo de sair da própria mata." },
          { key: "Cara", value: "Chamado profundo para o estudo das folhas, alquimia vegetal, pajelança e firmeza com os Exus e Pombagiras das Matas." },
          { key: "Coroa", value: "Futuro ancorado em propriedade, terra, negócio próprio ou carreira autônoma de longo prazo." },
          { key: "O que pode mudar", value: "Manter as raízes firmes no chão, mas permitir que a copa da árvore se abra para o sol e novas alianças." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Sangue indígena, caboclo, quilombola ou camponês de profunda conexão com a terra: linhagem de raizeiros, benzedeiras, caçadores, parteiras do mato e lavradores que sobreviveram pela força do braço e pelo segredo das plantas." },
          { key: "Negativo", value: "Herança familiar de segredos enterrados no quintal, disputas sangrentas por terras ou posses, isolamento social, dureza afetiva e desconfiança severa contra estranhos." },
          { key: "Cara", value: "Guardiões de Raiz firmados no Reino das Matas (linhagens de Pantera Negra, Tiriri das Matas, Mangueira, Serra Negra e Rainha das Matas), conferindo mão de cura, olho clínico e defesa feroz de território." },
          { key: "Coroa", value: "Memória familiar ligada ao campo, interior, floresta, trabalho braçal, resistência física extrema e defesa da própria terra." },
          { key: "Pacto de Raiz & Linhagem", value: "Sua ancestralidade é árvore de tronco grosso: honre o sangue antigo mantendo o contato com as folhas sagradas, preservando sua autonomia e jamais vendendo sua dignidade por migalhas." },
          { key: "Conselho", value: "Preserve a força e o saber da sua raiz ancestral, mas liberte-se do isolamento e dos segredos tóxicos do passado familiar." },
        ]
      }
    ],
    distinctionKey: "A Mata não é apenas floresta: inclui matas de serra, campinas, minas e restingas.",
    esotericCorrespondences: {
      day: "Quinta-Feira",
      planet: "Júpiter",
      metal: "Estanho",
      element: "Terra / Fogo",
      note: "Correspondência tradicional ligada à expansão, abundância e sustentação."
    },
    rulersTradition: {
      exu: "Exu Rei das Matas",
      pombagira: "Pombagira Rainha das Matas",
      note: "Liderança tradicional das falanges de caçadores, folhas bravas e raízes."
    },
    territoriesAndMysteries: {
      title: "Ecossistemas, Vegetações & Territórios Vivos de Poder",
      items: [
        {
          label: "Troncos Mestres, Raízes Profundas e Cascas Medicinais",
          category: "Botânica Oculta & Raiz",
          badge: "FITO-ALQUIMIA / CASCA",
          description: "O sangue vegetal e as seivas amargas que guardam a farmacologia sagrada contra miasmas e venenos astrais. Ponto de firmeza de Exu Mangueira e Pombagira das Matas."
        },
        {
          label: "Clareiras de Silêncio, Chão Batido e Assentamentos de Mata",
          category: "Espaços Rituais da Floresta",
          badge: "CLAREIRA / TRONQUEIRA",
          description: "Espaços circulares abertos no coração da floresta onde a luz do sol rompe a copa das árvores. Onde o quimbandeiro firma alianças telúricas duradouras com os donos da terra."
        },
        {
          label: "Serras Altas, Espigões Rochosos e Mirantes",
          category: "Altitudes & Relevos",
          badge: "SERRA / VIGILÂNCIA",
          description: "Elevações íngremes de rocha coberta por vegetação densa. Território de Exu Serra Negra e Sete Montanhas, conferindo visão estratégica elevada e proteção contra emboscadas."
        },
        {
          label: "Campinas Abertas, Campos e Capoeiras",
          category: "Campos & Descanso",
          badge: "CAMPINA / VENTO & SOL",
          description: "Vastas extensões de gramíneas e arbustos abertos ao sol e ao vento livre. Território de Exu Campina; rege descarregos com pós vegetais, defumações secas e clareza mental."
        },
        {
          label: "Manguezais, Restingas e Matas de Praia",
          category: "Zonas de Transição Úmida",
          badge: "MANGUE / LODO SAGRADO",
          description: "Onde as raízes retorcidas tocam o lodo salobre e as marés (interpenetração com o Reino da Praia). Território de Exu Kaminaloá; desmancha feitiçarias e amarrações enterradas."
        },
        {
          label: "Minas de Água Doce, Olhos d'Água e Fontes de Mata",
          category: "Águas Vivas da Selva",
          badge: "FONTE / VITALIDADE",
          description: "Nascentes de água doce usadas em descarregos e banhos de recomposição, conforme o fundamento do trabalho."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião das Árvores", rulers: "Exu Mangueira e Pombagira das Matas", description: "Mestres na alquimia vegetal e na sabedoria dos troncos antigos. Trabalham com curas intensas e manipulação de resinas e madeiras." },
      { name: "Povo/Legião dos Parques", rulers: "Exu Morcego e Maria Farrapo da Praça", description: "Falange que adapta a força da natureza ao ambiente urbano. Especialistas em magias de ocultamento, emboscadas e feitiços plantados." },
      { name: "Povo/Legião das Matas da Praia / Kalunga Grande", rulers: "Exu Kaminaloá e Pombagira das Matas da Praia", description: "Atuam nos manguezais e restingas. Feiticeiros que manipulam a lama e as raízes do mangue para trabalhos de peso e amarração profunda." },
      { name: "Povo/Legião das Campinas", rulers: "Exu Campina e Pombagira das Campinas", description: "Falange dos campos abertos e pastos. Trabalham com a força dos ventos rasos e o domínio de gados e riquezas materiais." },
      { name: "Povo/Legião das Serras", rulers: "Exu Serra Negra e Pombagira da Serra Negra", description: "Regem as matas altas e montanhas. Entidades de muita elevação tática, visão ampla de demandas e magia de isolamento." },
      { name: "Povo/Legião das Minas", rulers: "Exu Sete Pedreiras e Pombagira das Sete Pedreiras", description: "Sentinelas das profundezas da terra e escavações. Especialistas em ocultar feitiços e em magias de enriquecimento pelo ouro e pedras." },
      { name: "Povo/Legião das Montanhas", rulers: "Exu Sete Montanhas e Pombagira das Sete Montanhas", description: "Regem as montanhas de rocha e mirantes altos. Entidades de poder isolado que lidam com ataques de longa distância e visões espirituais táticas." },
    ],
    peoples63: [
      "Árvores", "Parques", "Mata da Praia", "Campinas",
      "Serranias", "Minas", "Cobras", "Flores", "Sementeira"
    ]
  },
  {
    id: "cemiterio",
    name: "Reino da Kalunga Pequena (Cemitério)",
    subhead: "O Território do Fim Material, da Decomposição e da Transformação",
    essentialQuestion: "O que terminou, precisa morrer ou está sendo transformado?",
    principle: "Decomposição e encerramento",
    movement: "Morrer, desfazer, transformar, nivelar",
    humanField: "Fim de ciclos, perdas, rupturas, profundidade, desapego",
    keyPhrase: "O Cemitério ensina a verdade do tempo: existem coisas que precisam morrer para que a vida continue.",
    fundamento: "Cemitério e Almas não são o mesmo Reino. O Cemitério trabalha sobretudo com o território e os processos ligados à morte material e decomposição. As Almas trabalham com a continuidade, memória e circulação dos mortos. O Cemitério ensina uma verdade radical: existem coisas que precisam terminar. Nem todo caminho deve ser reaberto, nem toda relação deve ser recuperada, e nem tudo que morreu deve ser ressuscitado. Na matéria nada se aniquila; tudo se transmuta.",
    whenFavorable: [
      "Encerramento necessário de um ciclo esgotado",
      "Corte definitivo de padrões nocivos e libertação",
      "Transformação profunda da estrutura de vida",
      "Amadurecimento pessoal conquistado através da superação de perdas",
      "Reconstrução sólida após a dissolução do que era ilusório"
    ],
    whenTension: [
      "Estagnação e paralisação provocada pelo apego ao passado",
      "Luto não elaborado que impede novos começos",
      "Deterioração e desgaste contínuo de forças vitais",
      "Situação insustentável sendo mantida à força",
      "Obsessão mórbida e isolamento autodestrutivo"
    ],
    domains: {
      love: "Cemitério não significa automaticamente rompimento, mas exige observar se a forma antiga da relação ainda tem condições de existir. Mesmo em reconciliações, avisa: vocês não podem voltar para a relação anterior; aquela configuração morreu para que uma nova possa nascer.",
      financial: "Encerramento de empresas inviáveis, liquidação definitiva de dívidas, cancelamento de projetos deficitários ou corte drástico de despesas que drenavam recursos.",
      spiritual: "Absorção de cargas pesadas pela terra fria, quebra de amarrações, assentamento de tronqueira com segurança de chão e respeito à ancestralidade funerária."
    },
    cowrieNumber: 4,
    cowrieSignificance: "4 Búzios Abertos — A decomposição sagrada, a terra fria e o corte. Responde o Senhor da Kalunga Pequena exigindo sepultamento do que morreu e transmutação do ser.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa profunda e seletiva, que prefere relações sinceras e percebe quando uma situação perdeu sentido. Consegue enfrentar perdas e mudanças difíceis, mas pode se fechar quando está ferida." },
          { key: "Maioral +", value: "Enxerga a realidade com clareza, consegue deixar para trás o que não funciona e mantém a calma em crises. Tem força para reorganizar a vida depois de uma perda." },
          { key: "Maioral −", value: "Pode se tornar fria, amarga ou pessimista, esconder o que sente e insistir em problemas que já deveriam ser encerrados." },
          { key: "Cara", value: "Conexão direta com o Povo da Kalunga Pequena e com o que o cemitério representa: o encerramento sagrado, a decomposição que transforma, no ponto onde o que morreu retorna à terra e o que precisa desfazer-se é nivelado. Mediunidade densa e profunda de Kalunga Pequena: mão para descarrego pesado, percepção imediata de cargas pesadas e espíritos obsessores, e proteção severa dos guardiões das catacumbas e caveiras." },
          { key: "Coroa", value: "Personalidade cirúrgica e resolutiva no mundo material: excelente para reestruturar crises, liquidar pendências, gerenciar riscos e cortar excessos sem sentimentalismo." },
          { key: "Arquétipo de Conduta", value: "Reconhece quando uma situação precisa terminar e consegue tomar decisões difíceis. Seu desafio é encerrar o que passou sem se afastar das pessoas e atividades que fazem bem." },
          { key: "Conselho", value: "Encerre o que já não pode ser recuperado, mas mantenha as relações e rotinas que sustentam sua vida. Não confunda desapego com isolamento." },
          { key: "Tendência", value: "Morte definitiva de uma postura antiga e início de uma reconstrução estrutural sem concessões." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Morte de um padrão afetivo doentio, fim de ilusões românticas infantis e renascimento da vida amorosa em bases maduras, honestas e livres de chantagem." },
          { key: "Negativo", value: "Relacionamento clinicamente morto mantido por covardia, hábito ou dependência; frieza no leito, ressentimento enterrado e desgaste que drena a vitalidade de ambos." },
          { key: "Cara", value: "Atuação de feitiçaria de sepultamento/amarração fria em cemitério ou presença de carga mortuária esfriando o desejo e a harmonia do casal." },
          { key: "Coroa", value: "O ciclo afetivo esgotou-se na prática: ou se sepulta de vez a forma antiga da relação para nascer outro acordo, ou o rompimento definitivo é o único caminho digno." },
          { key: "Conselho", value: "Não faça respiração boca a boca no que já virou cinza; enterre com respeito o que acabou para abrir espaço ao novo." },
          { key: "Previsão", value: "Encerramento irreversível de um ciclo ou transformação radical na dinâmica afetiva." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Organização financeira: quitação de dívidas, corte de setor ou sociedade que dá prejuízo, questões materiais e de partilha resolvidas e reestruturação limpa." },
          { key: "Negativo", value: "Falência de projeto insustentável, perda de fonte de renda que já dava sinais de esgotamento, dívidas acumuladas apodrecendo o caixa e paralisia produtiva." },
          { key: "Cara", value: "Demanda de enterramento financeiro ou miasma de escassez agindo sobre o negócio; requer descarrego pesado na terra fria da Kalunga." },
          { key: "Coroa", value: "Necessidade objetiva de fechar contas deficitárias, demitir o que não funciona, vender ativos mortos e estancar a sangria financeira imediatamente." },
          { key: "Conselho", value: "Estanque o vazamento hoje: é melhor cortar um galho podre agora do que perder a árvore inteira amanhã." },
          { key: "Previsão", value: "Fechamento de uma fase profissional ou corte necessário que liberará recursos retidos." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Eliminação definitiva de foco infeccioso ou padrão nocivo, sucesso em procedimentos cirúrgicos/erradicadores e limpeza profunda de larvas e miasmas astrais." },
          { key: "Negativo", value: "Queda severa de vitalidade, estados depressivos, luto somatizado no corpo, rigidez articular/óssea ou vampirização por espíritos obsessores." },
          { key: "Cara", value: "Alerta máximo na Kalunga Pequena: carga mortuária, feitiço de cemitério ou obsessor acoplado drenando o tônus vital; exige sacudimento e ebó de troca/descarrego." },
          { key: "Coroa", value: "Atenção médica imediata a processos crônicos, ossos, dentes, imunidade e exaustão física acumulada por negligência." },
          { key: "Conselho", value: "Trate o corpo e o espírito com seriedade absoluta: descarregue a terra fria acumulada e busque acompanhamento médico rigoroso." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pelo corte definitivo e neutralização total: secar a fonte de alimentação do conflito, sepultar a demanda na raiz e tornar-se inatingível à chantagem." },
          { key: "Derrota", value: "Destruição mútua por vingança cega, insistência em lutar uma guerra já perdida ou desgaste lento até o esgotamento total das próprias forças." },
          { key: "Cara", value: "Demanda pesada de Kalunga Pequena (cova, catacumba, ossário ou forno) feita para secar caminhos, saúde ou estrutura do consulente." },
          { key: "Coroa", value: "Adversário implacável que não busca acordo, mas a liquidação jurídica, financeira ou moral da sua posição." },
          { key: "Como vencer", value: "Não alimente o conflito com emoção: corte o vínculo, sepulte a demanda com autoridade de Kalunga e elimine a causa pela raiz." },
          { key: "Inimigo típico", value: "Pessoa rancorosa, fria e vingativa, ou estrutura podre que tenta puxar você para o buraco junto com ela." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Libertação profunda através do fim de um fardo antigo: o terreno fica totalmente limpo para erguer uma vida nova sobre rocha firme." },
          { key: "Negativo", value: "Deterioração progressiva se o consulente insistir por teimosia em manter de pé o que o tempo já condenou." },
          { key: "Cara", value: "Passagem iniciática profunda pelos mistérios da Kalunga Pequena; compromisso sério de guarda com a linha das Caveiras e do Cemitério." },
          { key: "Coroa", value: "Mudança radical e irreversível de ciclo de vida: encerramento definitivo de uma etapa para início de outra totalmente distinta." },
          { key: "O que pode mudar", value: "Ter a coragem de passar a régua antes que a vida corte de forma traumática." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Linhagem de tremenda resiliência diante da morte e da tragédia: antepassados que sobreviveram a epidemias, miséria extrema, viuvez precoce e perdas totais, transmitindo um sangue que não se dobra diante do infortúnio." },
          { key: "Negativo", value: "Família com história pesada: mortes cedo demais ou violentas que ninguém resolveu, suicídios, abortos escondidos, heranças em disputa na família por dinheiro e bens, e lutos antigos que continuam pesando para os descendentes." },
          { key: "Cara", value: "Guardiões de Raiz de altíssima patente na Kalunga Pequena (Exu Rei da Kalunga, Omulu, Caveira, Tatá Caveira, Sete Catacumbas, Rainha do Cemitério, Rosa Caveira): escudos intransponíveis contra feitiçaria mortal." },
          { key: "Coroa", value: "História familiar marcada por rupturas definitivas, perdas materiais drásticas e reconstruções do zero absoluto." },
          { key: "Pacto de Raiz & Linhagem", value: "O pacto do seu sangue com a Kalunga é de respeito e separação justa: honre os seus mortos no altar e no campo santo, mas jamais permita que a tristeza dos que partiram governe a mesa dos vivos." },
          { key: "Conselho", value: "Dê descanso digno aos mortos da sua linhagem e encerre em você os ciclos de dor e autodestruição da família." },
        ]
      }
    ],
    distinctionKey: "Cemitério pergunta: 'O que morreu?'. Almas pergunta: 'O que continuou depois da morte?'.",
    esotericCorrespondences: {
      day: "Sábado",
      planet: "Saturno",
      metal: "Chumbo",
      element: "Terra",
      note: "Saturno e chumbo simbolizando o tempo inapelável, a gravidade e o corte de limites."
    },
    rulersTradition: {
      exu: "Exu Rei da Kalunga Pequena",
      pombagira: "Pombagira Rainha do Cemitério",
      note: "Regentes principais do Reino da Kalunga Pequena (Cemitério)."
    },
    territoriesAndMysteries: {
      title: "Limiares Sagrados, Jazigos & Espaços Funerários de Poder",
      items: [
        {
          label: "Porteira Principal de Ferro e Cal",
          category: "Portais de Entrada & Guarda",
          badge: "PORTEIRA / GUARDA",
          description: "O portal frontal onde se pede licença, bate cabeça e saúda Exu Porteira e Exu Sete Porteiras antes de ingressar no campo consagrado. Ponto que barra perseguições astrais."
        },
        {
          label: "Catacumbas, Túmulos de Pedra e Jazigos Perpétuos",
          category: "Entranhas de Pedra & Absorção",
          badge: "CATACUMBA / SEPULTAMENTO",
          description: "Estruturas de pedra e mármore onde operam Exu Sete Catacumbas e Rainha das Sete Catacumbas. Território de corte cirúrgico, sepultamento de malefícios e anulação definitiva de amarras."
        },
        {
          label: "Covas Rasas e Terra Fria das Sepulturas",
          category: "Terra Telúrica Funerária",
          badge: "TERRA FRIA / TRANSMUTAÇÃO",
          description: "O solo direto que recebe a matéria orgânica e neutraliza todo excesso energético pela decomposição natural. Local de absorção e aterramento de miasmas virulentos."
        },
        {
          label: "O Forno Crematório, Ossário e Cinzas Funerárias",
          category: "Fogo Alquímico & Ossatura",
          badge: "FORNO / CINZAS & OSSOS",
          description: "Território de Exu Pinga Fogo e Rainha do Forno. A purificação pelo fogo ritual e a solidez mineral dos ossos (Caveiras), desfazendo larvas astrais e selando a inviolabilidade."
        },
        {
          label: "O Cruzeiro Central do Campo Santo",
          category: "Marcos & Limiares Sagrados",
          badge: "CRUZEIRO MESTRE / CORTE",
          description: "A coluna central da Kalunga onde Exu Rei / Omulu e a Rainha do Cemitério recebem descarregos de alta densidade e firmam a autoridade inapelável da Quimbanda."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião da Porteira da Kalunga Pequena", rulers: "Exu Sete Porteiras e Pombagira Sete Porteiras", description: "Vigilantes dos portões de ferro do cemitério. Nenhuma força entra ou sai do campo santo sem o aval e a liberação severa desta falange." },
      { name: "Povo/Legião das Tumbas", rulers: "Exu Sete Catacumbas e Rainha das Sete Catacumbas", description: "Atuam diretamente nas sepulturas. Manipulam restos mortais e terras de cova para magias extremas de destruição ou resgate de vida." },
      { name: "Povo/Legião do Forno", rulers: "Exu Pinga Fogo e Pombagira Rainha do Forno", description: "Especialistas na cremação de energias pesadas e destruição de cordões magnéticos espessos. Destroem e derretem demandas inimigas pelo fogo." },
      { name: "Povo/Legião das Caveiras", rulers: "Exu Caveira e Pombagira Caveira", description: "A linha de frente do cemitério (Tatá Caveira, João Caveira). Operadores rigorosos e letais na cobrança de pactos quebrados, traições e feitiçarias." },
      { name: "Povo/Legião da Kalunga da Mata", rulers: "Exu Pimenta e Pombagira Maria Pimenta", description: "Unem a alquimia verde e a força de decomposição da morte. Entidades que trabalham com plantas nocivas, ervas rasteiras de cemitério e magia de putrefação." },
      { name: "Povo/Legião da Lomba", rulers: "Exu Corcunda e Pombagira Rainha da Lomba", description: "Atuam nos barrancos e ladeiras que contornam o cemitério, cobrando taxas de passagem e guardando as fronteiras do espaço sagrado." },
      { name: "Povo/Legião das Mirongas", rulers: "Exu Malê e Pombagira Rainha da Mironga / Mirongueira", description: "Mestres de feitiçarias intrincadas, maldições obscuras e pactos cruzados. Atuam no ocultamento de demandas para que o inimigo jamais consiga desfazer o laço." },
    ],
    peoples63: [
      "Portas da Kalunga", "Tumbas", "Catacumbas", "Fornos",
      "Caveiras", "Mata da Kalunga", "Lomba da Kalunga", "Covas", "Mirongas e Trevas"
    ]
  },
  {
    id: "almas",
    name: "Reino das Almas",
    subhead: "O Território da Memória, da Continuidade dos Mortos e da Herança Ancestral",
    essentialQuestion: "O que do passado continua presente?",
    principle: "Continuidade dos mortos",
    movement: "Lembrar, conduzir, influenciar, reparar",
    humanField: "Ancestralidade, memória, sofrimento, vínculos antigos, herança familiar",
    keyPhrase: "As Almas guardam o registro do sangue: o passado não some, ele educa quem sabe ouvir.",
    fundamento: "Se o Cemitério pergunta 'o que morreu?', as Almas perguntam 'o que continuou depois da morte?'. A morte física não elimina imediatamente relações, lembranças, nomes, dívidas, afetos, promessas, traumas, heranças e consequências. É esse campo de continuidade que caracteriza as Almas. Na vida familiar, esse reino revela padrões herdados: medos, silêncios, valores, conflitos e formas de amar transmitidas através de gerações.",
    whenFavorable: [
      "Proteção e bênção ancestral direta na coroa do consulente",
      "Aprendizagem com o passado e reconciliação com a própria história",
      "Resolução pacífica de pendências antigas e resgates de alma",
      "Intuição aguçada, lucidez mental e percepção profunda do invisível",
      "Cura e quebra consciente de padrões de repetição familiar"
    ],
    whenTension: [
      "Passado interferindo de maneira desordenada e sufocante no presente",
      "Sentimento de culpa, remorso e apego a quem já partiu",
      "Repetição inconsciente de dores e tragédias da linhagem",
      "Influência de espíritos obsessores ou vínculos não resolvidos",
      "Pessoa vivendo mais naquilo que aconteceu do que na realidade atual"
    ],
    domains: {
      love: "Almas costuma colocar o passado dentro da leitura: ex-relacionamentos, lembranças, saudade, culpa e experiências familiares herdadas condicionando as atitudes do presente. Pergunta-se: estou amando pelo presente ou repetindo mágoas antigas?",
      financial: "Heranças, dívidas do passado sendo cobradas, negócios familiares, intuição orientando decisões práticas ou necessidade de quebrar crenças de escassez herdadas.",
      spiritual: "Culto aos ancestrais venerados, desobsessão, encaminhamento de Almas perdidas e firmeza da linha de frente de curadores e rezadeiras."
    },
    cowrieNumber: 5,
    cowrieSignificance: "5 Búzios Abertos — A continuidade dos mortos, a memória e a herança. Responde o Senhor das Almas revelando o que do passado continua presente e as alianças espirituais ativas.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa intuitiva e atenta às relações humanas, com memória forte e interesse pela história da família. A experiência passada pesa nas escolhas e pode fazê-la sentir responsabilidade por manter antigos vínculos." },
          { key: "Maioral +", value: "Compreende as pessoas com empatia e discernimento, aconselha com experiência e reconhece padrões que ajudam a evitar erros repetidos." },
          { key: "Maioral −", value: "Pode remoer mágoas, sentir culpa por situações antigas e ter dificuldade para perdoar ou se afastar de quem já não faz parte da vida." },
          { key: "Cara", value: "Conexão direta com o Povo das Almas e com o que o reino das Almas representa: a continuidade dos mortos que ainda conduzem e influenciam os vivos, no ponto onde a memória do passado se torna presente e pede reparação. Mediunidade de audição, psicometria, sonhos premonitórios e sintonia direta com os Bakulu (ancestrais), Pretos Velhos de Quimbanda e falanges do Reino das Almas." },
          { key: "Coroa", value: "Comportamento moldado pela história familiar, respeito à tradição, cautela baseada em experiências pregressas e senso de responsabilidade com os seus." },
          { key: "Arquétipo de Conduta", value: "Aprende com a própria história e costuma perceber como experiências antigas afetam as relações atuais. Seu desafio é usar essa memória sem deixar que ela decida tudo no presente." },
          { key: "Conselho", value: "Use a experiência passada para orientar uma escolha atual. Converse sobre o que ainda pesa, mas não tome decisões apenas por culpa, saudade ou medo de repetir uma história." },
          { key: "Tendência", value: "Retorno de uma questão, pessoa ou pendência antiga exigindo acerto definitivo de contas e libertação emocional." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Vínculo de alma profundo, reencontro marcado por lealdade verdadeira, cura de mágoas antigas entre o casal e construção de intimidade madura onde ambos se acolhem sem máscaras." },
          { key: "Negativo", value: "Fantasmas de ex-relacionamentos assombrando a cama atual, cobrança de dívidas afetivas passadas, saudade paralisante de quem já se foi ou repetição cega do casamento infeliz dos pais." },
          { key: "Cara", value: "Laço espiritual antigo ou promessa não resolvida entre as partes, ou interferência de espírito familiar/obsessor alimentando-se da dor e da mágoa do casal." },
          { key: "Coroa", value: "Interferência direta de parentes, filhos de relações anteriores, traumas de infância não tratados ou comparações injustas com o passado." },
          { key: "Conselho", value: "Olhe para a pessoa real que está à sua frente hoje e pare de cobrar dela a conta do que outros lhe fizeram no passado." },
          { key: "Previsão", value: "Reaproximação de alguém do passado ou conversa profunda de lavagem da alma e perdão." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Retorno de antigos clientes fiéis, valorização da reputação e da bagagem profissional acumulada, destravamento de heranças/processos antigos ou sucesso em ofícios de cura, ensino e tradição." },
          { key: "Negativo", value: "Dívidas antigas cobrando juros pesados, litígios familiares por bens, repetição de erros financeiros dos pais e bloqueio de prosperidade por crença inconsciente de não merecimento." },
          { key: "Cara", value: "Pendência espiritual ou promessa antiga não cumprida interferindo na abertura financeira; pede preceito e vela branca/preta para apaziguar a linha das Almas." },
          { key: "Coroa", value: "Passivo financeiro concreto (impostos atrasados, disputa de partilha, dívida bancária ou sociedade familiar mal resolvida) que exige renegociação." },
          { key: "Conselho", value: "Coloque as contas do passado em ordem antes de dar passos maiores: limpe o nome, cumpra o acordado e honre sua experiência." },
          { key: "Previsão", value: "Resgate de crédito, pagamento antigo que finalmente sai ou acerto de pendência retroativa." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Amparo direto das falanges de cura espiritual (Povo dos Hospitais e das Almas), diagnóstico certeiro de problema antigo e fortalecimento da paz mental." },
          { key: "Negativo", value: "Sofrimento psicossomático, angústia no peito, insônia noturna, choro sem causa aparente, absorção de dores alheias (mediunidade esponja) ou influência de espírito obsessor." },
          { key: "Cara", value: "Mediunidade cobrando educação e doutrina: Almas perdidas ou parentes falecidos apegados ao campo, pedindo socorro e caminho de volta." },
          { key: "Coroa", value: "Atenção a doenças hereditárias/genéticas da família, sistema nervoso, depressão pós-luto e desgaste emocional prolongado." },
          { key: "Conselho", value: "Separe o que é dor sua do que é carga espiritual alheia; faça defumação de benjoim/mirra e banhos de alívio na força das Almas." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Triunfo pela memória estratégica e pelo amparo dos mortos: lembrar exatamente como o inimigo age, usar a experiência acumulada e contar com a proteção invisível da ancestralidade." },
          { key: "Derrota", value: "Ser vencido pelo cansaço emocional, cair duas vezes no mesmo golpe de um inimigo antigo ou deixar que a culpa e a piedade desarmem sua guarda." },
          { key: "Cara", value: "Envio de almas perturbadas, feitiço na lomba/cruzeiro das almas ou cobrança espiritual antiga precisando de encaminhamento ritual." },
          { key: "Coroa", value: "Rival antigo que retorna, disputa familiar prolongada, ex-sócio/ex-parceiro rancoroso ou processo judicial que se arrasta há anos." },
          { key: "Como vencer", value: "Vá à raiz histórica do conflito, não tenha pena de quem já provou deslealdade no passado e encerre a dívida de uma vez por todas." },
          { key: "Inimigo típico", value: "Pessoa do seu próprio passado, parente ressentido ou adversário que conhece suas feridas antigas e tenta usá-las contra você." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Continuidade honrada de um legado, colheita madura de tudo o que foi plantado com sacrifício no passado e proteção espiritual vitalícia da coroa." },
          { key: "Negativo", value: "Risco grave de repetir exatamente a mesma tragédia, solidão ou fracasso vivido pelos pais ou avós se não houver tomada de consciência." },
          { key: "Cara", value: "Missão espiritual intransferível de resgate familiar: você é o elo escolhido pela espiritualidade para curar e elevar a linha da sua família." },
          { key: "Coroa", value: "O futuro será decidido pela forma como você administra sua herança material, seu sobrenome e suas lições de vida." },
          { key: "O que pode mudar", value: "Enxergar com clareza o roteiro repetitivo da família e escrever, com coragem, um final diferente." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "A mais forte assinatura de conexão com os Bakulu (Ancestrais Sagrados): linhagem de rezadeiras, médiuns, curadores, conselheiros e matriarcas/patriarcas que continuam velando pela família do outro lado do véu." },
          { key: "Negativo", value: "Transmissão transgeracional de dor: síndrome do aniversário (repetição de datas e idades de crise na família), culpas religiosas, votos de pobreza/sofrimento e mortos da família que partiram em desespero sem encaminhamento." },
          { key: "Cara", value: "Coroa governada diretamente pelo Reino das Almas (Exu Rei das Almas, Sete Lombas, Marabá, Curador, Tatá Caveira, Rainha das Almas, Maria Quitéria, Mulambo das Lombas): mediunidade nata e autoridade de encaminhamento." },
          { key: "Coroa", value: "Peso direto da genealogia: nomes repetidos na família, segredos de filiação, filhos criados por avós e forte influência da memória materna/paterna." },
          { key: "Pacto de Raiz & Linhagem", value: "Você é a voz viva dos seus antepassados: quando você prospera e encontra paz, toda a fila de mortos atrás de você se ilumina; quando você se abate na culpa, o sacrifício deles fica em vão." },
          { key: "Conselho", value: "Identifique qual dor pertence aos seus antepassados, devolva a eles com honra e oração, e assuma a bênção de viver a sua própria vida em plenitude." },
        ]
      }
    ],
    distinctionKey: "A morte do corpo não apaga a história do espírito.",
    esotericCorrespondences: {
      day: "Segunda-Feira",
      planet: "Lua",
      metal: "Prata",
      element: "Éter / Ar",
      note: "Lua e prata associadas à memória, intuição, noite e espelho da alma."
    },
    rulersTradition: {
      exu: "Exu Rei das Almas",
      pombagira: "Pombagira Rainha das Almas",
      note: "Mestres da condução das almas, dos hospitais astrais e da sabedoria ancestral."
    },
    territoriesAndMysteries: {
      title: "Espaços Ancestrais, Elevações & Hospitais Astrais das Almas",
      items: [
        {
          label: "Lomba Alta, Morros e Elevações Sagradas",
          category: "Relevos Telúricos & Altitude",
          badge: "LOMBA / ELEVAÇÃO",
          description: "Topos de morros e subidas íngremes onde o fumo e o ponto cantado ecoam com longo alcance astral. Ponto de firmeza de Exu Sete Lombas e Maria Mulambo das Sete Lombas."
        },
        {
          label: "Vigílias, Velórios e Espaços de Despedida",
          category: "Limiares de Transição do Espírito",
          badge: "VELÓRIO / DESLIGAMENTO",
          description: "Ambientes e momentos de separação entre o corpo físico e o corpo astral. Território de Exu Marabá e Pombagira das Almas para corte de amarras dolorosas e alívio do luto."
        },
        {
          label: "Santuários, Hospitais Astrais e Enfermarias de Cura",
          category: "Socorro Espiritual & Desobsessão",
          badge: "HOSPITAL ASTRAL / CURA",
          description: "Falanges de médicos, rezadeiras e curadores astrais lideradas por Exu Curador e Maria Quitéria, atuando na extração de miasmas virulentos e desobsessão cirúrgica."
        },
        {
          label: "Almas das Matas, Cruzeiros Antigos e Kalungas Rurais",
          category: "Ancestralidade Telúrica",
          badge: "MATA & CALUNGA / RAIZ",
          description: "Espíritos antigos de rezadeiros e guerreiros firmados sob a copa de árvores e cemitérios rurais esquecidos. Trazem serenidade, disciplina férrea e firmeza de cabeça."
        },
        {
          label: "Almas do Oriente e Magia das Resinas Sagradas",
          category: "Alquimia Sutil & Resinas",
          badge: "ORIENTE / DEFUMAÇÃO FINA",
          description: "Trabalhos astrais com resinas finas (mirra, benjoim, olíbano) e pós sutis liderados por Exu Sete Poeiras para selamento áurico e cirurgias espirituais."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião da Lomba", rulers: "Exu Sete Lombas e Maria Mulambo das Sete Lombas", description: "Atuam nos barrancos e ladeiras que contornam o cemitério, cobrando taxas de passagem e guardando as fronteiras do espaço sagrado." },
      { name: "Povo/Legião dos Velórios", rulers: "Exu Marabá e Pombagira das Almas", description: "Especialistas em cortar os laços recentes entre o morto e os vivos, lidando com a dor, o luto e o apego." },
      { name: "Povo/Legião dos Hospitais e Templos", rulers: "Exu Curador e Pombagira Maria Quitéria", description: "Atuam na fronteira entre a vida e a morte dentro de hospitais, recolhendo os que partem e quebrando magias de enfermidade." },
      { name: "Povo/Legião das Almas da Mata", rulers: "Exu das Matas e Pombagira das Matas", description: "Espíritos antigos de feiticeiros e pajés mortos. Trabalham com feitiçarias ancestrais esquecidas e curas pela terra." },
      { name: "Povo/Legião das Almas da Kalunga Pequena", rulers: "Exu Tatá Caveira e Rosa Caveira", description: "Zeladores das almas que habitam o cemitério. Operam na justiça do submundo e na organização das falanges de mortos." },
      { name: "Povo/Legião das Almas da Kalunga Grande", rulers: "Exu Sete Almas e Pombagira Sete Almas", description: "Espíritos dos afogados e dos que morreram no mar. Falange densa que carrega magias para o fundo do oceano, sem retorno." },
      { name: "Povo/Legião das Almas do Oriente", rulers: "Exu Sete Poeiras e Pombagira Sete Poeiras", description: "Entidades de antigos iniciados e curandeiros. Possuem conhecimento oculto profundo de alquimia, cura e magia defensiva." },
    ],
    peoples63: [
      "Almas da Lomba", "Almas do Cativeiro", "Almas do Velório",
      "Almas dos Hospitais", "Almas da Praia", "Almas das Igrejas e Templos",
      "Almas do Mato", "Almas da Kalunga", "Almas do Oriente"
    ]
  },
  {
    id: "lira",
    name: "Reino da Lira",
    subhead: "O Território da Circulação Social, do Desejo, da Astúcia e da Conquista",
    essentialQuestion: "O que está sendo desejado, negociado, comunicado ou colocado em circulação entre pessoas?",
    principle: "Circulação social",
    movement: "Atrair, persuadir, trocar, conquistar, negociar",
    humanField: "Dinheiro, sexo, arte, comércio, boemia, fama, diplomacia, visibilidade",
    keyPhrase: "A Lira negocia o valor e o desejo: quem domina a palavra e a imagem governa a praça.",
    fundamento: "A Lira é frequentemente reduzida apenas à música ou ao cabaré, mas seu território verdadeiro é a circulação social humana. Onde houver pessoas negociando atenção, prazer, dinheiro, influência, aparência, entretenimento, informação ou prestígio, ali opera a lógica da Lira. É o reino em que alguém precisa compreender não apenas o que possui, mas como isso é percebido, valorizado e negociado pelo outro.",
    whenFavorable: [
      "Comunicação brilhante, carisma e poder magnético de atração",
      "Entrada e circulação de dinheiro, novas vendas e clientes",
      "Visibilidade pública, reconhecimento social e êxito artístico",
      "Habilidade impecável de negociação e diplomacia nas disputas",
      "Celebração, prazer compartilhado e capacidade de sedução"
    ],
    whenTension: [
      "Aparência sem conteúdo e promessas sedutoras ilusórias",
      "Manipulação desonesta, falsidade e relações puramente interesseiras",
      "Ostentação vazia, gastos excessivos e endividamento",
      "Compulsões, vícios da noite e necessidade doentia de aprovação externa",
      "Superficialidade que desgasta vínculos e impede construções sólidas"
    ],
    domains: {
      love: "Reino diretamente associado à atração, conquista, erotismo, desejo, química corporal e encontros. Atenção: a Lira sozinha não garante vínculo duradouro. Ela faz duas pessoas se desejarem intensamente, mas não garante que saibam construir uma vida juntas.",
      financial: "Um dos campos mais poderosos para comércio, vendas, publicidade, clientela ativa, negócios da noite, arte, propaganda e circulação contínua de capital.",
      spiritual: "Trabalhos de magnetismo, encanto, poder de oratória, quebra de hipocrisias morais e fortalecimento da autoimagem do praticante."
    },
    cowrieNumber: 6,
    cowrieSignificance: "6 Búzios Abertos — A circulação social, o desejo, o ouro e a astúcia. Responde o Senhor da Lira revelando o poder de atração, o comércio, a fama e a negociação.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa sociável, comunicativa e persuasiva, que percebe como se apresentar e negociar com os outros. Gosta de reconhecimento e pode influenciar pessoas pela conversa, pelo carisma e pelo senso de oportunidade." },
          { key: "Maioral +", value: "Comunica-se com confiança, cria conexões, percebe oportunidades comerciais e usa o carisma com generosidade e iniciativa." },
          { key: "Maioral −", value: "Pode depender demais de aprovação, usar a sedução para manipular, gastar para impressionar ou prometer mais do que consegue entregar." },
          { key: "Cara", value: "Conexão direta com o Povo da Lira e com o que a lira representa: a circulação do desejo, da arte e da negociação entre pessoas, no ponto onde o encantamento e a palavra colocam em movimento o que se quer atrair. Força de encantamento nata na voz e no olhar: facilidade para magia de atração, canto, ponto cantado, perfumaria ritual e sintonia direta com Exus e Pombagiras da Lira." },
          { key: "Coroa", value: "Vocação natural para liderança comercial, vendas, política, artes, comunicação, eventos, direito ou qualquer arena onde a imagem e a negociação decidam o jogo." },
          { key: "Arquétipo de Conduta", value: "Mobiliza pessoas pela comunicação e pelo carisma. Seu desafio é separar confiança verdadeira da necessidade de aprovação e transformar contatos em relações consistentes." },
          { key: "Conselho", value: "Use sua comunicação para construir alianças reais e acompanhe seus gastos. Não busque reconhecimento com promessas ou despesas que não pode sustentar." },
          { key: "Tendência", value: "Aumento imediato de visibilidade pública, convites, contatos estratégicos e exposição social." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Forte magnetismo sexual, paixão acesa, poder de conquista em alta, encontros marcantes, alegria de viver a dois e renovação do desejo e do encanto no relacionamento." },
          { key: "Negativo", value: "Relação baseada apenas em aparência, interesse ou tesão passageiro; jogos de sedução e ciúme, infidelidade, triangulações de cabaré ou vazio afetivo depois que a festa acaba." },
          { key: "Cara", value: "Na vida afetiva, a espiritualidade pode atuar pelo magnetismo, pelo encanto e pela força colocada sobre o vínculo. Pode haver trabalho espiritual ou uma atração espiritual intensa, mas esta caída, sozinha, não confirma adoçamento nem amarração. Observe se a influência fortalece uma troca recíproca ou alimenta apego e confusão." },
          { key: "Coroa", value: "A questão passa pela vida social do casal, exposição pública, finanças compartilhadas e necessidade de distinguir paixão momentânea de parceria sólida." },
          { key: "Conselho", value: "Observe se a atração vem acompanhada de respeito, presença e continuidade. Não trate a intensidade inicial como prova de compromisso; converse com clareza sobre o que cada pessoa quer." },
          { key: "Previsão Positiva", value: "Mantida a abertura, tende a surgir uma aproximação intensa ou, se já houver vínculo, o desejo pode se renovar. Sem reciprocidade, o movimento tende a ficar apenas na paixão inicial." },
          { key: "Previsão Negativa", value: "Se ciúme, sedução ambígua ou falta de clareza continuarem, o vínculo tende a oscilar e perder confiança. Sem conversa franca, a atração pode virar desgaste e afastamento." },
          { key: "Previsão", value: "Encontro envolvente, declaração intensa ou movimentação rápida e apaixonada na vida afetiva." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Ouro em circulação acelerada: explosão de vendas, novos clientes atraídos pelo seu nome, contratos publicitários/comerciais lucrativos, comissões altas e prestígio no mercado." },
          { key: "Negativo", value: "Dinheiro que entra pela porta da frente e sai pelo ralo da vaidade; ostentação sem caixa, calotes de clientes sedutores, apostas arriscadas ou golpes comerciais." },
          { key: "Cara", value: "A linha do Ouro e do Comércio da Lira responde diretamente: firmezas de atração e prosperidade multiplicam o giro do negócio." },
          { key: "Coroa", value: "O foco é marketing, posicionamento de marca, negociação comercial agressiva, fechamento de vendas e controle rigoroso do fluxo de caixa." },
          { key: "Conselho", value: "Transforme fama e visibilidade em patrimônio líquido guardado; nunca gaste por conta do dinheiro que ainda não entrou." },
          { key: "Previsão", value: "Entrada expressiva de recursos através de vendas, acordos ou exposição do seu trabalho." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Alto tônus vital, libido saudável, entusiasmo, recuperação do ânimo, brilho pessoal restaurado e fortalecimento da autoconfiança." },
          { key: "Negativo", value: "Desgaste por excessos da noite (álcool, fumo, noitadas, compulsões alimentares ou sexuais), estresse por exposição pública e inveja direta lançada sobre sua aparência e brilho." },
          { key: "Cara", value: "Olho-gordo, quebranto e vampirismo energético atraídos pela sua exposição social; pede banho de brilho e proteção com ervas solares (louro, alecrim, canela, rosas)." },
          { key: "Coroa", value: "Necessidade de moderar excessos, cuidar do coração, fígado, pressão e sono sem perder a alegria de viver." },
          { key: "Conselho", value: "Governe os seus prazeres com rédea firme para que os seus prazeres jamais governem ou destruam o seu corpo." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela diplomacia afiada, domínio da narrativa pública, alianças com pessoas de poder, poder do ouro e charme que desarma o inimigo na própria mesa de negociação." },
          { key: "Derrota", value: "Queda por escândalo público, fofoca difamatória, soberba de achar que já ganhou, golpe de estelionatário ou armadilha armada através de sedução/interesse." },
          { key: "Cara", value: "Feitiço de fascinação, amarração ou demanda para quebrar o brilho, sujar o nome na praça e secar a clientela do consulente." },
          { key: "Coroa", value: "Guerra de reputação, disputa de mercado por clientes, chantagem ou traição de alguém que se aproximou por interesse." },
          { key: "Como vencer", value: "Mantenha a elegância fria, blinde sua reputação, controle o dinheiro e vença pelo prestígio e pela astúcia." },
          { key: "Inimigo típico", value: "Falso amigo bajulador, rival invejoso do seu brilho ou pessoa sedutora que usa o charme como arma de golpe." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Ascensão ao protagonismo: caminho de riqueza, reconhecimento público, liderança social, sucesso artístico/comercial e vida farta." },
          { key: "Negativo", value: "Risco de construir um castelo de vitrine sem alicerce, terminando cercado de interesseiros quando a maré financeira oscilar." },
          { key: "Cara", value: "Coroação espiritual nas linhas reais da Lira (Exu Lucifér, Rei da Lira, Maria Padilha, Rainha dos Cabarés, Zé Pelintra, Povo do Ouro e Cigano)." },
          { key: "Coroa", value: "O destino se cumpre no centro da vida urbana, nos negócios, na comunicação de massa e na conquista de independência financeira." },
          { key: "O que pode mudar", value: "Use sua capacidade de atrair oportunidades junto com disciplina financeira para sustentar o sucesso." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Herança de sangue de artistas, músicos, comerciantes natos, ciganos, boêmios, diplomatas e mulheres/homens de presença magnética que abriram portas pelo talento, pela beleza e pela palavra." },
          { key: "Negativo", value: "Padrão familiar marcado por fortunas ganhas e perdidas na noite, jogos, boemia descontrolada, adultérios, filhos fora do casamento, escândalos familiares ou disputas por ouro e vaidade." },
          { key: "Cara", value: "Assinatura de Raiz da Corte da Lira na coroa: Exus e Pombagiras de altíssimo magnetismo, realeza, malandragem e ouro, que exigem altar impecável, postura altiva e inteligência afiada." },
          { key: "Coroa", value: "Histórico familiar urbano e mercantil, marcado pela luta por ascensão social, comércio, estética e forte impacto na comunidade." },
          { key: "Pacto de Raiz & Linhagem", value: "Sua linhagem lhe entregou a coroa do encanto e da palavra: seu dever ancestral é prosperar com dignidade, sem repetir a autodestruição pelos excessos que derrubaram os antigos." },
          { key: "Conselho", value: "Honre o brilho e o talento herdados do seu sangue transformando carisma em patrimônio sólido e respeito duradouro." },
        ]
      }
    ],
    distinctionKey: "A Lira atrai e encanta; a construção exige maturidade e base.",
    esotericCorrespondences: {
      day: "Domingo",
      planet: "Sol",
      metal: "Ouro",
      element: "Fogo / Ouro",
      note: "Sol e ouro representando o brilho, a visibilidade, o valor e a nobreza da palavra."
    },
    rulersTradition: {
      exu: "Exu Rei da Lira",
      pombagira: "Maria Padilha Rainha da Lira",
      note: "Forma de nomeação tradicionalmente registrada em certas escolas de Quimbanda."
    },
    territoriesAndMysteries: {
      title: "Territórios da Malandragem, Mercados & Espaços de Circulação Social",
      items: [
        {
          label: "Praças Públicas, Mercados Centrais e Feiras Livres",
          category: "Centros Comerciais & Circulação",
          badge: "MERCADO / FLUXO DE DINHEIRO",
          description: "Onde o dinheiro troca de mãos a cada segundo, a voz persuasiva vence o negócio e a fartura é conquistada com inteligência rápida. Ponto de Exu Chama Dinheiro e Exu Cigano."
        },
        {
          label: "Cabarets, Casas Noturnas, Salões e Cassinos",
          category: "Boemia & Encanto Noturno",
          badge: "CABARET / SEDUÇÃO",
          description: "O território do magnetismo, da elegância impecável e da diplomacia diante dos poderosos. Ponto de firmeza de Maria Padilha e Exu dos Cabarés para atração e prestígio."
        },
        {
          label: "Calçadas de Esquina, Bares e Bocas da Noite",
          category: "Territórios da Malandragem",
          badge: "CALÇADA / MALANDRAGEM",
          description: "O território de Zé Pelintra e Maria Navalha. O drible estratégico contra a opressão injusta, a proteção ao trabalhador da rua e a defesa inquebrantável da palavra empenhada."
        },
        {
          label: "Caravanas, Rotas Mercantis e Rotas Ciganas",
          category: "Comércio Itinerante & Tradição",
          badge: "ROTA / OURO & TROCA",
          description: "Magia ancestral do ouro, leitura de mãos, perfumes aromáticos e alianças de negócios protegidas pelo Povo Cigano e Povo do Oriente da Lira."
        },
        {
          label: "A Lucidez do Pensamento & Desmistificação Mental",
          category: "Alquimia da Mente & Luz Própria",
          badge: "LUCIDEZ / SOBERANIA",
          description: "O fogo luciferino do conhecimento que queima preconceitos morais e culpas coloniais, concedendo ao quimbandeiro autoconfiança inabalável e oratória persuasiva."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião do Inferno", rulers: "Exu Rei dos Sete Infernos e Pombagira Rainha dos Sete Infernos", description: "Comando central da Lira e do reino. Magia pesada e irrestrita. Falange que atua na quebra absoluta de ordem e na subversão de valores." },
      { name: "Povo/Legião do Cabaré", rulers: "Exu Rei dos Cabarés e Rainha dos Cabarés", description: "Especialistas em fascinação, sedução e domínio dos instintos. Quebram casamentos, firmam alianças sexuais e dominam pela paixão." },
      { name: "Povo/Legião dos Malandros", rulers: "Zé Pelintra e Maria Navalha", description: "Mestres da astúcia, do jogo e da boemia. Protegem contra emboscadas na rua, trazem sorte no jogo e desviam armadilhas táticas." },
      { name: "Povo/Legião do Oriente", rulers: "Exu Pagão e Pombagira do Oriente", description: "Falange dos ciganos de esquerda. Trabalham com encantos comerciais, visão do futuro, trapaças, lucros e atração de riquezas voláteis." },
      { name: "Povo/Legião do Ouro", rulers: "Exu Chama Dinheiro e Pombagira Chama Dinheiro", description: "Especialistas na atração e circulação de dinheiro. Trabalham para alavancar comércios e trazer luxo, joias e influência financeira." },
      { name: "Povo/Legião das Praças", rulers: "Exu Veludo e Pombagira Sete Saias", description: "Atuam nos centros de reunião urbana. Especialistas em criar boatos, espalhar fascínio, atrair público e manipular a fama." },
      { name: "Povo/Legião do Comércio", rulers: "Exu Cigano / Exu Chama Dinheiro e Pombagira Cigana das Sete Saias", description: "Protetores dos comerciantes, que fazem cada devedor honrar o seu acordo. Quebram a concorrência, abrem vendas e firmam o fluxo de clientes e mercadorias." },
    ],
    peoples63: [
      "Infernos", "Cabarés", "Lira", "Ciganos",
      "Oriente", "Malandros", "Lixo", "Luar", "Comércio"
    ]
  },
  {
    id: "praia",
    name: "Reino da Praia (Kalunga Grande)",
    subhead: "O Território do Fluxo, da Distância, da Fronteira Móvel e da Renovação",
    essentialQuestion: "O que está se movimentando, chegando, partindo ou mudando de forma?",
    principle: "Fluxo",
    movement: "Movimentar, transportar, dissolver, renovar, expandir",
    humanField: "Viagens, distância, emoções, comércio exterior, adaptação, novos ciclos",
    keyPhrase: "A Praia é a fronteira viva da maré: o que é rígido quebra, o que flui chega ao destino.",
    fundamento: "A água não permanece estática: ela evapora, cai, corre, infiltra, desemboca e retorna. O Reino da Praia é fundamentalmente um reino de fluxo e deslocamento. A praia é uma fronteira viva: não é inteiramente terra nem inteiramente mar, mas margem cujo desenho muda com o ritmo das marés. Isso a torna o símbolo primordial da adaptação, da despedida, da chegada, das trocas distantes e da dissolução do que estava cristalizado.",
    whenFavorable: [
      "Expansão de horizontes e oportunidades vindas de longe",
      "Viagens proveitosas, deslocamentos e mudanças de cidade favoráveis",
      "Renovação emocional profunda e liberação de pesos antigos",
      "Grande circulação financeira, importação/exportação e novos contatos",
      "Alta capacidade de adaptação e movimento após longos períodos de estagnação"
    ],
    whenTension: [
      "Instabilidade crônica e dificuldade severa de fixação",
      "Emoções oscilantes que afogam a razão prática",
      "Recursos ou pessoas escapando como água entre os dedos",
      "Dispersão de energia sem ancoragem ou base sólida",
      "Situações sujeitas a constantes marés de altos e baixos imprevisíveis"
    ],
    domains: {
      love: "Pode indicar distância física (relacionamento com pessoa de outra cidade/país), encontros e desencontros periódicos, relação fluida ou necessidade de deixar determinada emoção seguir seu curso natural sem tentar represá-la à força.",
      financial: "Excelente para comércio à distância, importação/exportação, viagens a negócios, turismo, transporte e negócios com público diversificado de várias regiões.",
      spiritual: "Dissolvimento de quizilas pesadas nas marés, banhos de descarrego com sal grosso e água do mar, e firmeza dos guardiões das águas e ventos marinhos."
    },
    cowrieNumber: 7,
    cowrieSignificance: "7 Búzios Abertos — O mar aberto, o fluxo infinito e a renovação total. Responde a Senhora da Praia e o Senhor das Águas lavando quizilas e abrindo travessias distantes.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa sensível, adaptável e emocionalmente intensa, que precisa de movimento e valoriza a autonomia. Percebe mudanças de ambiente e de humor com facilidade; rotinas rígidas podem fazê-la sentir-se limitada." },
          { key: "Maioral +", value: "Resiliência diante de mudanças, boa leitura emocional, capacidade de recomeçar e abertura para pessoas e experiências diferentes. Quando centrada, combina sensibilidade com autonomia sem se prender ao ressentimento." },
          { key: "Maioral −", value: "Oscilações de humor podem atrapalhar a rotina; pode evitar conversas e responsabilidades incômodas, mudar de direção sem concluir o que começou e dispersar tempo, dinheiro e energia." },
          { key: "Cara", value: "No campo espiritual, a Praia movimenta o que chega e o que parte, dissolvendo e renovando situações. Pode aumentar a sensibilidade a ambientes, emoções e mudanças de ciclo; observe o efeito dessa sensibilidade sem tomar cada oscilação como sinal de interferência externa." },
          { key: "Coroa", value: "Vida prática marcada por deslocamentos, viagens, comércio amplo, múltiplos ciclos profissionais e facilidade para lidar com pessoas de diferentes culturas e lugares." },
          { key: "Arquétipo de Conduta", value: "Adapta-se rápido e percebe mudanças com facilidade. Sua força é ajustar a rota sem perder autonomia; seu desafio é manter constância e concluir o que começa." },
          { key: "Conselho", value: "Defina uma prioridade, mantenha uma rotina possível e conclua uma tarefa antes de abrir outra. Mude de rota por escolha, não para fugir de cobrança ou desconforto." },
          { key: "Previsão Positiva", value: "Se mantiver a abertura para mudanças com uma prioridade clara, tende a surgir uma mudança útil de ambiente ou uma nova oportunidade. A iniciativa pode virar recomeço sem dispersar recursos." },
          { key: "Previsão Negativa", value: "Se a fuga de cobranças e a falta de constância continuarem, mudanças de ambiente ou de planos tendem a se repetir sem encerrar as pendências, ampliando o desgaste e a dispersão." },
          { key: "Tendência", value: "Movimentação rápida, viagem, mudança de ambiente ou chegada de uma onda renovadora no cenário atual." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Renovação emocional profunda, lavagem de mágoas antigas, romance que ganha frescor, viagens a dois ou encontro apaixonante com alguém de fora do seu círculo habitual." },
          { key: "Negativo", value: "Relacionamento em regime de maré (idas e vindas intermináveis), instabilidade afetiva, distância física esfriando o laço ou parceiro que escorrega e foge de compromissos firmes." },
          { key: "Cara", value: "Forte magnetismo das águas atuando sobre o coração: pede limpeza de mágoas salgadas ou firmeza de encanto na força das Pombagiras da Praia." },
          { key: "Coroa", value: "Questões práticas de distância geográfica, mudanças de rotina, viagens de trabalho ou falta de ancoragem concreta no dia a dia do casal." },
          { key: "Conselho", value: "Deixe a maré levar o que já passou, mas construa um cais seguro se quiser que o amor atraca e permaneça." },
          { key: "Previsão", value: "Mudança de ares, viagem, notícia vinda de longe ou virada emocional no relacionamento." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Expansão de negócios para além das fronteiras locais: comércio digital, importação/exportação, logística, turismo, mudanças de cidade vantajosas e fluxo intenso de capital." },
          { key: "Negativo", value: "Renda oscilando em marés de fartura seguidas de seca, dinheiro que escorre sem reserva, negócios sem base fixa ou prejuízos com transporte e distância." },
          { key: "Cara", value: "O fluxo financeiro depende de movimento e limpeza de quizilas nas águas: estagnação espiritual trava o giro da prosperidade." },
          { key: "Coroa", value: "Oportunidades concretas em novos mercados, clientes de outras regiões e necessidade urgente de criar fundo de reserva financeira." },
          { key: "Conselho", value: "Aproveite a maré cheia para expandir seus negócios, mas construa diques e reservas para não ficar descoberto na vazante." },
          { key: "Previsão", value: "Abertura de mercado externo, viagem de negócios ou mudança positiva de local de atuação." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Purificação fluídica intensa, descarrego emocional completo, melhora na circulação de líquidos/hormônios e renovação da aura pelo sal e pelo vento do mar." },
          { key: "Negativo", value: "Retenção de líquidos, oscilações emocionais bruscas, tonturas, labirintite, cansaço por excesso de deslocamento ou absorção de cargas densas em ambientes úmidos." },
          { key: "Cara", value: "Necessidade imediata de descarrego nas águas (mar, rio ou cachoeira) ou trabalho com o Povo da Kalunga Grande para levar miasmas para o fundo do oceano." },
          { key: "Coroa", value: "Cuidar da hidratação, rins, sistema linfático, qualidade do sono e estabilidade da rotina física durante viagens ou mudanças." },
          { key: "Conselho", value: "Lave o corpo e a cabeça das águas paradas da tristeza; estabilize seus horários e deixe a energia circular." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela fluidez e pelo impacto da maré: não oferecer alvo fixo ao inimigo, contornar a barreira com agilidade ou varrer a oposição como onda de tempestade." },
          { key: "Derrota", value: "Perder o pé em terreno movediço (lodo), deixar-se levar pela tempestade emocional do adversário ou fugir da disputa por falta de firmeza." },
          { key: "Cara", value: "Trabalho feito no lodo, no mangue ou nas águas visando desorientar, embriagar o juízo ou afundar a estabilidade do consulente." },
          { key: "Coroa", value: "Cenário econômico ou profissional instável, mudanças bruscas de regra no jogo ou problemas logísticos/geográficos." },
          { key: "Como vencer", value: "Seja pedra preta diante do ataque e água corrente para avançar: mude de posição antes que tentem cercar você." },
          { key: "Inimigo típico", value: "Adversário escorregadio, inconstante e dissimulado, ou crise externa que muda de forma a todo instante." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Horizontes amplos, mudanças geográficas felizes, conexões internacionais ou interestaduais, liberdade de movimento e renovação completa de ciclo." },
          { key: "Negativo", value: "Destino de eterno viajante sem porto: começar tudo de novo em vários lugares sem jamais consolidar casa ou patrimônio." },
          { key: "Cara", value: "Aliança espiritual profunda com a Kalunga Grande, o Povo do Mar, dos Rios e dos Ventos guiando as grandes travessias da sua vida." },
          { key: "Coroa", value: "Mudança provável de cidade, país, ramo ou estilo de vida trazendo expansão e novos ares." },
          { key: "O que pode mudar", value: "Unir a coragem de navegar longe com a sabedoria de fincar porto seguro onde sua alma prospera." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Memória viva da Kalunga Grande (o oceano atravessado pelos antepassados): linhagem de navegadores, pescadores, imigrantes, povos litorâneos e ribeirinhos que sobreviveram às maiores tempestades e refizeram a vida além-mar." },
          { key: "Negativo", value: "Ferida ancestral de desenraizamento, diáspora, separação familiar por oceanos ou distâncias, parentes que sumiram no mundo sem deixar rastro e sensação crônica de não pertencer a lugar nenhum." },
          { key: "Cara", value: "Guardiões de Raiz assentados na Kalunga Grande (Exu Rei das Praias, Exu Maré, Marinheiro, Exu do Lodo, Ventania, Rainha da Praia, Menina da Praia, Maria do Cais): mestres do fluxo, da limpeza profunda e da virada de sorte." },
          { key: "Coroa", value: "Família formada pelo encontro de pessoas de terras distantes, portos, litorais ou rios, marcada pelo movimento contínuo." },
          { key: "Pacto de Raiz & Linhagem", value: "O seu sangue venceu a travessia do mar aberto: honre seus ancestrais transformando o deslocamento em conquista e fazendo do seu próprio peito o seu território sagrado." },
          { key: "Conselho", value: "Cure a síndrome do desterro familiar: você não precisa fugir quando a maré sobe; construa seu porto com a força de quem carrega o oceano na coroa." },
        ]
      }
    ],
    distinctionKey: "A maré cheia projeta expansão; a maré vazante arrasta e limpa.",
    esotericCorrespondences: {
      day: "Sexta-Feira",
      planet: "Vênus",
      metal: "Cobre",
      element: "Água",
      note: "Vênus e cobre associados ao magnetismo fluido, às marés e às conexões distantes."
    },
    rulersTradition: {
      exu: "Exu Rei da Praia",
      pombagira: "Pombagira Rainha da Praia",
      note: "Comando das falanges do mar aberto, costões, portos e marinheiros."
    },
    territoriesAndMysteries: {
      title: "Costões, Mar Aberto & Territórios Aquáticos de Poder",
      items: [
        {
          label: "Mar Aberto & Profundezas Oceânicas (Kalunga Inan)",
          category: "Águas Profundas & Memória",
          badge: "ALTO-MAR / TRAVESSIA",
          description: "A imensidão oceânica onde a memória dolorosa da travessia se transmutou em realeza espiritual. Território de Exu Maré e Menina da Praia para afundar cargas contrárias."
        },
        {
          label: "Arrebentação, Costões e Pedras Batidas",
          category: "Impacto & Resistência Mineral",
          badge: "COSTÃO / CORTE NAS ONDAS",
          description: "O impacto rítmico das ondas violentas sobre a rocha preta. Território de Exu Pedra Lisa e Pombagira da Pedra Preta; quebra a inércia e forja armadura invencível."
        },
        {
          label: "Foz dos Rios, Estuários e Encontro das Águas",
          category: "Cruzamentos Hidrográficos",
          badge: "FOZ / ENCONTRO DE ÁGUAS",
          description: "Onde o rio doce encontra a salmoura do mar. Território de fertilidade suprema, transição fluida, desmancho de quizilas e renovação da capacidade de adaptação."
        },
        {
          label: "Cais dos Portos, Docas e Atracadouros",
          category: "Comércio Exterior & Chegadas",
          badge: "PORTO / CARGA & VIAGEM",
          description: "Onde navios atracam e partem carregados de mercadorias do mundo. Ponto de firmeza de Exu Marinheiro e Maria do Cais para prosperidade em comércio distante e viagens."
        },
        {
          label: "Ventos da Costa e Regime das Marés",
          category: "Meteorologia Mágica & Marés",
          badge: "VENTANIA / RITMO VIVO",
          description: "A força dos ventos costeiros regidos por Exu Ventania e Rosa dos Ventos. Sopram para longe o ar estagnado e trazem respostas rápidas ao consulente."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião dos Rios", rulers: "Exu dos Rios e Pombagira dos Rios", description: "Falange que opera nas águas doces e corredeiras. Trabalha com a fluidez das emoções, descarrego contínuo e magias de prosperidade constante." },
      { name: "Povo/Legião das Cachoeiras", rulers: "Exu das Sete Cachoeiras e Pombagira das Sete Cachoeiras", description: "Operam nas quedas d'água. Trazem a força de impacto da água para quebrar magias, desmanchar ilusões afetivas e limpar demandas violentas." },
      { name: "Povo/Legião das Pedras", rulers: "Exu Pedra Lisa e Pombagira da Pedra Preta", description: "Guardiões dos rochedos do mar. Entidades de estabilidade e firmeza inabalável que resistem ao impacto e barram investidas ocultas contínuas." },
      { name: "Povo/Legião dos Marinheiros", rulers: "Exu Marinheiro e Pombagira Maria do Cais", description: "Falange ligada às águas salgadas, às travessias e à limpeza de cargas." },
      { name: "Povo/Legião do Lodo", rulers: "Exu do Lodo e Pombagira do Lodo", description: "Atuam no fundo escuro das águas, no esgoto e no mangue. Feiticeiros perigosíssimos em magias de ocultamento, putrefação e afundamento de alvos." },
      { name: "Povo/Legião do Mar", rulers: "Exu Maré e Pombagira Menina da Praia", description: "Reúnem a força de destruição e renovação das ondas. Escoam magias para o abismo oceânico e trazem novas rotas e contatos comerciais de longe." },
      { name: "Povo/Legião dos Ventos", rulers: "Exu Ventania e Pombagira Rosa dos Ventos", description: "Atuam nas ventanias e tempestades litorâneas. Rápidos e voláteis, carregam feitiços a longas distâncias e provocam mudanças bruscas no cenário material." },
    ],
    peoples63: [
      "Rios", "Cachoeiras", "Pedreira", "Marinheiros",
      "Mar", "Lodo", "Baianos", "Ventos", "Ilha"
    ]
  }
];

export const kingdomCombinations21: KingdomCombination[] = [
  // ============================================================================
  // OS 7 CRUZAMENTOS DE REINO PURO / CONCENTRAÇÃO DUPLA (ORIGEM = ALVO)
  // ============================================================================
  {
    id: "encruzilhada_encruzilhada",
    k1: "encruzilhada",
    k2: "encruzilhada",
    title: "Encruzilhadas × Encruzilhadas (Reino Puro)",
    formula: "Escolha e direção",
    summary: "A Encruzilhada concentra a leitura em escolhas e direções. O caminho pede uma decisão concreta.",
    positive: "Abertura de caminhos e clareza para negociar e decidir.",
    tension: "Dificuldade para escolher entre opções ou dispersão de esforços.",
    love: "Hora da verdade na relação: ou se escolhe caminhar junto com clareza total de rumo, ou cada um toma sua estrada sem meias-palavras.",
    financial: "Multiplicação rápida de rotas comerciais, propostas simultâneas e necessidade de escolher a frente principal de ganho.",
    spiritual: "Associa-se à abertura de caminhos; a indicação de trabalho depende das demais caídas e do fundamento da casa.",
    personalityImpact: "Tendência a buscar alternativas e assumir decisões.",
    ancestralImpact: "Pode apontar histórias familiares ligadas a mudanças e escolhas importantes."
  },
  {
    id: "cruzeiro_cruzeiro",
    k1: "cruzeiro",
    k2: "cruzeiro",
    title: "Cruzeiros × Cruzeiros (Reino Puro)",
    formula: "Travessia e proteção",
    summary: "O Cruzeiro concentra a leitura em passagens, limites e mediação entre etapas.",
    positive: "Proteção durante uma transição e possibilidade de superar um obstáculo.",
    tension: "Atraso ou dificuldade para concluir uma etapa e seguir adiante.",
    love: "Passagem solene de estágio afetivo: superação de prova dura que sela a aliança ou fecha definitivamente a porteira para o que passou.",
    financial: "Liberação de processos retidos, conquista de cargo de comando e vitória sobre entraves institucionais ou burocráticos.",
    spiritual: "Associa-se à guarda e à mediação; qualquer trabalho depende do fundamento confirmado pela casa.",
    personalityImpact: "Tendência a assumir responsabilidades e mediar conflitos.",
    ancestralImpact: "Pode apontar histórias familiares de travessia, mudança ou proteção."
  },
  {
    id: "matas_matas",
    k1: "matas",
    k2: "matas",
    title: "Matas × Matas (Reino Puro)",
    formula: "Raízes e proteção do território",
    summary: "Reúne proteção do território, uso das folhas e trabalhos de cura nas matas fechadas.",
    positive: "Proteção do território, crescimento gradual e valorização do conhecimento.",
    tension: "Isolamento, desconfiança ou conflito por espaço e recursos.",
    love: "Vínculo de raiz profunda, lealdade instintiva e proteção feroz, mas que exige cuidado contra o ciúme territorial e o fechamento afetivo.",
    financial: "Construção sólida de patrimônio, terra, imóveis e negócios próprios que crescem como árvore de tronco grosso.",
    spiritual: "Associa-se ao uso de folhas e raízes conforme o fundamento da casa.",
    personalityImpact: "Tendência à observação, reserva e autonomia.",
    ancestralImpact: "Pode apontar vínculos familiares com a terra, as plantas ou a caça."
  },
  {
    id: "cemiterio_cemiterio",
    k1: "cemiterio",
    k2: "cemiterio",
    title: "Cemitério × Cemitério (Reino Puro)",
    formula: "Encerramento e transformação na Kalunga",
    summary: "Combina início e encerramento no Reino da Kalunga Pequena; encerra o que já terminou para preservar a vida.",
    positive: "Encerramento do que já terminou, resolução de pendências e possibilidade de recomeço.",
    tension: "Dificuldade para encerrar uma situação ou perdas ligadas à insistência no que não funciona.",
    love: "Fim inapelável de uma configuração afetiva: proíbe recaídas no que já faliu e exige transformação radical de postura.",
    financial: "Liquidação total de passivos, fechamento do que dá prejuízo e reconstrução austera sobre base limpa.",
    spiritual: "Associa-se à Kalunga Pequena e a trabalhos de encerramento; siga o fundamento da casa.",
    personalityImpact: "Tendência a buscar respostas definitivas diante de perdas ou mudanças.",
    ancestralImpact: "Pode apontar histórias familiares de luto, encerramentos e reconstrução."
  },
  {
    id: "almas_almas",
    k1: "almas",
    k2: "almas",
    title: "Almas × Almas (Reino Puro)",
    formula: "Memória e ancestralidade",
    summary: "O Reino das Almas traz o passado, a memória familiar e os ancestrais para o centro da leitura.",
    positive: "Amparo ancestral, reflexão sobre experiências passadas e busca de orientação.",
    tension: "Luto, culpa ou repetição de padrões familiares que precisam ser examinados.",
    love: "Encontro de almas com forte bagagem pregressa; pede libertação de mágoas antigas para que o passado não governe o presente.",
    financial: "Resolução de heranças, resgate de direitos antigos e prosperidade guiada pela sabedoria e tradição da linhagem.",
    spiritual: "Associa-se à ancestralidade e à memória; não presume cobrança dos mortos sem confirmação.",
    personalityImpact: "Pode indicar sensibilidade à memória e à história da família.",
    ancestralImpact: "Pode apontar um papel de cuidado com a memória familiar."
  },
  {
    id: "lira_lira",
    k1: "lira",
    k2: "lira",
    title: "Lira × Lira (Reino Puro)",
    formula: "Circulação, desejo e valor",
    summary: "A Lira concentra a leitura em desejo, dinheiro, comunicação, comércio e visibilidade.",
    positive: "Boa circulação para vendas, artes, negociações e vida social.",
    tension: "Vaidade, gastos impulsivos ou relações guiadas apenas pela aparência.",
    love: "Paixão vulcânica, erotismo intenso e poder de atração no auge; exige maturidade para não reduzir a relação a um jogo de vaidades.",
    financial: "Giro rápido e volumoso de dinheiro, fechamento de grandes negócios, lucro comercial e expansão de marca.",
    spiritual: "Associa-se a Exu Lucifér, Maria Padilha e ao Povo do Ouro; a indicação depende das demais caídas.",
    personalityImpact: "Tendência à comunicação, criatividade e busca de reconhecimento.",
    ancestralImpact: "Pode apontar histórias familiares ligadas à arte, ao comércio ou à vida social."
  },
  {
    id: "praia_praia",
    k1: "praia",
    k2: "praia",
    title: "Praia × Praia (Reino Puro)",
    formula: "Fluxo e renovação",
    summary: "A Kalunga Grande concentra a leitura em movimento, viagens, mudanças e renovação.",
    positive: "Possibilidade de mudança, renovação emocional e circulação de oportunidades.",
    tension: "Instabilidade, dispersão financeira ou dificuldade para manter uma direção.",
    love: "Renovação total dos sentimentos ou romance ligado a viagem e distância; pede leito firme para não se perder na inconstância.",
    financial: "Comércio em larga escala, negócios digitais ou exteriores, logística e circulação rápida de recursos.",
    spiritual: "Associa-se aos Reis da Praia, aos Marinheiros e ao Povo do Mar; siga o fundamento da casa.",
    personalityImpact: "Tendência à adaptação e à busca por movimento.",
    ancestralImpact: "Pode apontar histórias familiares de viagem, mudança ou migração."
  },
  // ============================================================================
  // OS 21 CRUZAMENTOS HETEROGÊNEOS ENTRE OS 7 REINOS
  // ============================================================================
  {
    id: "encruzilhada_cruzeiro",
    k1: "encruzilhada",
    k2: "cruzeiro",
    title: "Encruzilhadas + Cruzeiros",
    formula: "Escolha + Passagem",
    summary: "Existe um caminho, mas será necessário atravessar uma condição ou obstáculo para alcançá-lo. Decisão que produz transição obrigatória.",
    positive: "Passagem conquistada após escolha lúcida; abertura de novos horizontes que se consolida ao superar uma etapa necessária.",
    tension: "A pessoa decide mentalmente qual caminho quer seguir, mas permanece travada e incapaz de atravessar a barreira prática diante de si.",
    love: "Decisão no relacionamento que exige passar por uma prova ou transição (mudança de status, perdão mútuo ou formalização de um novo acordo).",
    financial: "Oportunidade que depende de superar trâmites burocráticos, exames ou testes de qualificação antes de colher os resultados.",
    spiritual: "Abertura que requer assentamento ou firmeza de passagem no cruzeiro para consolidar os passos.",
    personalityImpact: "Une a rapidez estratégica de escolher (Encruzilhada) com a firmeza moral de sustentar a travessia até o fim (Cruzeiro).",
    ancestralImpact: "Linhagem que precisou tomar decisões drásticas de ruptura para atravessar fronteiras e erguer nova vida."
  },
  {
    id: "encruzilhada_matas",
    k1: "encruzilhada",
    k2: "matas",
    title: "Encruzilhadas + Matas",
    formula: "Caminho + Crescimento",
    summary: "Encruzilhadas abre escolhas e redireciona; Matas faz o resultado crescer por meio de recursos, conhecimento prático e continuidade. A combinação liga uma decisão a um desenvolvimento gradual, não a um ganho instantâneo.",
    positive: "Uma escolha bem avaliada pode transformar uma oportunidade em projeto, habilidade ou fonte de renda que cria raízes. O avanço é gradual e depende de preparo, autonomia e esforço contínuo.",
    tension: "Entrar em uma área desconhecida sem preparo ou dividir recursos entre muitos planos pode deixar tudo pela metade. Há risco de esperar resultado antes de aprender e sustentar o trabalho.",
    love: "Um vínculo pode ganhar consistência quando as duas pessoas investem tempo e cuidado. Não confunda potencial com compromisso já firmado: observe a continuidade das atitudes.",
    financial: "Pode surgir uma nova renda, proposta de trabalho ou habilidade comercializável. O crescimento tende a ser gradual e depende de avaliar custos, aprender o necessário e manter um plano viável.",
    spiritual: "Caminho espiritual guiado pelo aprendizado das folhas, ervas e fortalecimento da saúde do médium.",
    personalityImpact: "Combina facilidade para perceber alternativas com capacidade de aprender na prática e desenvolver o que escolheu. O desafio é manter foco até que o esforço produza resultado.",
    ancestralImpact: "Encontro entre o sangue andejo das estradas e a raiz cabocla/rural do conhecimento das matas."
  },
  {
    id: "encruzilhada_cemiterio",
    k1: "encruzilhada",
    k2: "cemiterio",
    title: "Encruzilhadas + Cemitério",
    formula: "Escolha + Encerramento",
    summary: "Uma decisão vital está diretamente atrelada ao fim definitivo de alguma coisa. A nova estrada só aparece após o sepultamento do que já morreu.",
    positive: "Coragem de abandonar um caminho esgotado, cortar amarras tóxicas e iniciar um recomeço limpo e sem dívidas do passado.",
    tension: "Insistir em reabrir portas apodrecidas; incapacidade de desapegar do que faliu, atrasando a própria vida.",
    love: "Escolha que exige encerrar de vez uma relação ou padrão afetivo arcaico para que uma nova vida amorosa aconteça.",
    financial: "Decisão lúcida de fechar uma empresa deficitária, liquidar dívidas ou abandonar um projeto infrutífero para estancar prejuízos.",
    spiritual: "Descarrego de fundo e corte de demandas enterradas; quebra definitiva de magias que bloqueavam as decisões.",
    personalityImpact: "Decisão fria e cirúrgica: pessoa que quando decide virar a página, enterra o capítulo anterior sem olhar para trás.",
    ancestralImpact: "Ancestralidade marcada por cortes radicais de caminho, partidas sem retorno e capacidade de renascer após perdas totais."
  },
  {
    id: "encruzilhada_almas",
    k1: "encruzilhada",
    k2: "almas",
    title: "Encruzilhadas + Almas",
    formula: "Escolha + Passado",
    summary: "A decisão presente está sendo profundamente condicionada por memórias, família, ancestralidade ou experiências anteriores.",
    positive: "Sabedoria ancestral iluminando a escolha atual; agir com a maturidade de quem aprendeu com os erros do passado.",
    tension: "Repetição cega de padrões familiares doentios; tomar decisões movido por mágoa, culpa ou dívidas emocionais de ex-relacionamentos.",
    love: "A encruzilhada pergunta: você está escolhendo pela pessoa real diante de você ou projetando fantasmas e feridas de amores passados?",
    financial: "Decisões práticas afetadas por crenças de escassez herdadas da família; necessidade de lucidez para romper padrões de pobreza.",
    spiritual: "Orientação e aviso direto de espíritos ancestrais; conselho de guardiões alertando sobre escolhas decisivas de destino.",
    personalityImpact: "Estrategista guiado pela memória e pela intuição: usa o aprendizado do passado para escolher melhor no presente.",
    ancestralImpact: "Os Bakulu presentes na encruzilhada do consulente sopram o caminho certo para evitar a repetição dos erros antigos da família."
  },
  {
    id: "encruzilhada_lira",
    k1: "encruzilhada",
    k2: "lira",
    title: "Encruzilhadas + Lira",
    formula: "Caminho + Circulação Social",
    summary: "O princípio da Encruzilhada da Lira: o caminho conduz ao campo social, comercial, afetivo e da visibilidade humana.",
    positive: "Multiplicação de clientes, propostas financeiras vantajosas, magnetismo em alta, novas amizades e oportunidades de negócios.",
    tension: "Excesso de promessas sedutoras sem entrega; escolhas guiadas apenas por vaidade, aparência ou ilusões da noite.",
    love: "Caminhos abertos para paquera, conquista magnética, encontros prazerosos e dinamismo na vida social.",
    financial: "Excelente para vendas, comércio, marketing, eventos e expansão de clientela através de contatos estratégicos.",
    spiritual: "Abertura de caminhos de atração e prosperidade através das falanges de Exu e Pombagira da Lira.",
    personalityImpact: "Articulador carismático, rápido na lábia, mestre em abrir portas sociais e transformar contatos em oportunidades.",
    ancestralImpact: "Herança de comerciantes, artistas de rua e boêmios estrategistas que fizeram da praça pública seu território de vitória."
  },
  {
    id: "encruzilhada_praia",
    k1: "encruzilhada",
    k2: "praia",
    title: "Encruzilhadas + Praia",
    formula: "Caminho + Movimento",
    summary: "Caminhos que se abrem através de viagens, mudanças de cidade, contatos com pessoas de fora e novas perspectivas distantes.",
    positive: "Deslocamento bem-sucedido, expansão para novos territórios, renovação de ânimo e fluxo de oportunidades que chegam como ondas.",
    tension: "Dificuldade em fixar uma direção porque o cenário muda com rapidez excessiva; instabilidade e planos flutuantes.",
    love: "Novos encontros trazidos pelo movimento, viagens conjuntas ou relações com pessoas de outra localidade.",
    financial: "Comércio exterior, expansão para outras praças, turismo ou circulação ágil de mercadorias e serviços.",
    spiritual: "Descarrego de estradas nas águas salgadas; renovação dos votos e limpeza de poeira acumulada nos passos.",
    personalityImpact: "Espírito livre, versátil e cosmopolita, que enxerga rotas de expansão onde outros temem a distância.",
    ancestralImpact: "Sangue de viajantes e migrantes que cruzaram estradas e mares para abrir novos horizontes para a descendência."
  },
  {
    id: "cruzeiro_matas",
    k1: "cruzeiro",
    k2: "matas",
    title: "Cruzeiros + Matas",
    formula: "Travessia + Território Vivo",
    summary: "Passagem para uma etapa de profundo crescimento, aprendizado de fundamentos e fortalecimento da estrutura física e espiritual.",
    positive: "Superação de uma fase frágil com entrada em um período de recuperação da saúde, vitalidade e proteção vegetal sólida.",
    tension: "Travessia difícil em terreno hostil; perigo de tropeçar em raízes ocultas por falta de prudência ou pressa.",
    love: "A relação supera um obstáculo árduo e passa a se enraizar com maior companheirismo e solidez.",
    financial: "Investimento em capacitação e projetos de longo prazo que começam a atravessar a barreira da consolidação.",
    spiritual: "Iniciação e aprofundamento na magia das ervas; consagração de assentamentos no pé das árvores sagradas.",
    personalityImpact: "Força de resistência silenciosa: une a autoridade moral do Cruzeiro com a paciência e raiz profunda da Mata.",
    ancestralImpact: "Antepassados guardiões de terras e matas que defenderam a família com coragem e conhecimento das folhas."
  },
  {
    id: "cruzeiro_cemiterio",
    k1: "cruzeiro",
    k2: "cemiterio",
    title: "Cruzeiros + Cemitério",
    formula: "Passagem + Morte Simbólica / Material",
    summary: "Uma das combinações mais profundas da Quimbanda: encerramento definitivo de um ciclo com travessia irreversível para outra realidade.",
    positive: "Corte cabal de demandas antigas; libertação de amarras pesadas e renascimento de quem passou pela noite escura.",
    tension: "Resistência desesperada ao fim inevitável; dor prolongada por tentar manter de pé o que já desmoronou.",
    love: "Término definitivo de uma relação ou morte cabal de uma fase doentia para que o casal reine em outra base.",
    financial: "Extinção legal de pendências antigas; fechamento de negócios falidos e recomeço do zero com base real.",
    spiritual: "Corte supremo no Cruzeiro Mestre da Kalunga; anulação de quizilas graves e fechamento de corpo.",
    personalityImpact: "Postura de juiz e executor de crises: atravessa provações extremas sem tremer e corta o mal pela raiz.",
    ancestralImpact: "Guarda ancestral pesada do Cruzeiro da Kalunga, exigindo respeito absoluto aos preceitos e encerramento das cobranças de sangue da linhagem."
  },
  {
    id: "cruzeiro_almas",
    k1: "cruzeiro",
    k2: "almas",
    title: "Cruzeiros + Almas",
    formula: "Passagem + Mortos / Memória",
    summary: "Comunicação e mediação direta com o plano ancestral. Travessia de almas, resolução de pendências espirituais e amparo.",
    positive: "Orientação espiritual lúcida recebida dos guardiões; paz de espírito após perdoar mágoas e honrar quem veio antes.",
    tension: "Espíritos perturbados atravessando o campo áurico; sensação de peso nos ombros e confusão emocional desordenada.",
    love: "Superação conjunta de traumas familiares antigos que estavam contaminando a harmonia do casal.",
    financial: "Heranças resolvidas ou liberação de recursos que estavam travados por disputas por questões materiais ou desacordo familiar.",
    spiritual: "Firmeza no Cruzeiro das Almas; orações e agrados aos Bakulu e antepassados para apaziguamento de coroa.",
    personalityImpact: "Mediador nato entre gerações e mundos; carrega sabedoria de conselheiro e autoridade espiritual para encaminhar dores.",
    ancestralImpact: "Conexão direta com o Cruzeiro das Almas: antepassados que pedem luz, honra e conclusão de sua missão através de você."
  },
  {
    id: "cruzeiro_lira",
    k1: "cruzeiro",
    k2: "lira",
    title: "Cruzeiros + Lira",
    formula: "Travessia + Mundo Social",
    summary: "Passagem que ocorre através do meio social: entrada em novo emprego, círculo de amizades, sociedade comercial ou novo patamar de vida.",
    positive: "Ascensão social merecida, contratos vantajosos assinados, conquista de respeito e proteção ao circular em público.",
    tension: "Exposição a ambientes perigosos; traições ou intrigas ao atravessar disputas de ego e vaidade alheia.",
    love: "Relação que sai da clandestinidade para ser assumida publicamente perante a sociedade e as famílias.",
    financial: "Entrada em um mercado mais lucrativo; transição profissional de sucesso impulsionada pelo carisma e contatos.",
    spiritual: "Proteção das Pombagiras e Malandros nos cruzeiros da praça e das cidades para circular sem ser atingido.",
    personalityImpact: "Alia postura de comando e palavra firme (Cruzeiro) com diplomacia, charme e poder de persuasão (Lira).",
    ancestralImpact: "Ancestrais que conquistaram respeito público e ascensão social superando barreiras de classe e preconceito."
  },
  {
    id: "cruzeiro_praia",
    k1: "cruzeiro",
    k2: "praia",
    title: "Cruzeiros + Praia",
    formula: "Travessia + Deslocamento",
    summary: "Combinação clássica de viagem marítima, porto, rota de navegação, transição emocional e conexão com terras distantes.",
    positive: "Mudança bem-sucedida de país ou cidade; libertação de velhos apegos e fluidez para navegar em novas águas.",
    tension: "Sensação de estar à deriva em meio a mar tempestuoso; insegurança na travessia por falta de âncora.",
    love: "Superação da distância física ou amadurecimento emocional após deixar mágoas se dissolverem nas águas.",
    financial: "Expansão de fronteiras comerciais, importação, exportação e novos contratos com pessoas de longe.",
    spiritual: "Firmeza de cruzeiro nas pedras do mar; entrega de oferendas de agradecimento ao Povo Marinheiro.",
    personalityImpact: "Timoneiro firme em mar aberto: sabe fluir com as ondas sem jamais perder o rumo da bússola.",
    ancestralImpact: "Memória ancestral das grandes travessias marítimas e portuárias, protegida pelos guardiões dos costões e do cais."
  },
  {
    id: "matas_cemiterio",
    k1: "matas",
    k2: "cemiterio",
    title: "Matas + Cemitério",
    formula: "Vida + Decomposição",
    summary: "O ciclo eterno da natureza: a matéria morta que se decompõe para se tornar o adubo mais fértil da floresta. Regeneração após a queda.",
    positive: "Capacidade impressionante de renascer mais forte após um trauma severo; segredos enterrados que deixam de fazer mal.",
    tension: "Coisas apodrecidas escondidas debaixo do tapete; teimosia em sustentar raízes secas que não dão mais frutos.",
    love: "Corte curativo de mágoas enraizadas; cura emocional profunda que permite amar novamente sem medo.",
    financial: "Reestruturação de patrimônio após perdas; venda de ativos antigos para financiar um empreendimento promissor.",
    spiritual: "Mistério das Kalungas da Mata; manipulação de pós de cascas e ossos para defesa extrema de terreiro.",
    personalityImpact: "Alquimista nato da própria dor: transforma perdas e crises em força bruta de sobrevivência e reconstrução.",
    ancestralImpact: "Forte raiz de feitiçaria antiga de mata e kalunga: sangue de curandeiros e guerreiros que dominavam o segredo da vida e da morte."
  },
  {
    id: "matas_almas",
    k1: "matas",
    k2: "almas",
    title: "Matas + Almas",
    formula: "Vida Territorial + Ancestralidade",
    summary: "A união entre o saber da terra e a sabedoria dos antepassados. Tradição de cura, rezas antigas, pajelança e transmissão familiar.",
    positive: "Acesso a conhecimentos ancestrais profundos; harmonia familiar e cura de males físicos através da medicina das folhas.",
    tension: "Tradições arcaicas e crenças familiares rígidas criando raízes profundas que impedem a evolução pessoal.",
    love: "Vínculo baseado em valores familiares sólidos, respeito mútuo e convivência pacífica abençoada pelos ancestrais.",
    financial: "Trabalhos ligados à terra, medicina, farmácia natural ou herança de negócios familiares tradicionais.",
    spiritual: "Pajelança e catimbó; invocações de caboclos feiticeiros e espíritos curadores das matas e das almas.",
    personalityImpact: "Guardião de saberes antigos, intuitivo, observador e profundamente leal às suas raízes e à sua palavra.",
    ancestralImpact: "Assinatura direta de antepassados indígenas, caboclos e benzedeiras do mato que transmitiram o dom da cura no sangue."
  },
  {
    id: "matas_lira",
    k1: "matas",
    k2: "lira",
    title: "Matas + Lira",
    formula: "Recurso + Circulação Social",
    summary: "Transformação do talento e da matéria-prima em valor de mercado, sustento e reconhecimento público.",
    positive: "Transformar conhecimento prático em trabalho rentável; comércio de produtos artesanais ou naturais com grande procura.",
    tension: "Conflito entre o tempo natural que as coisas levam para amadurecer e a pressa ansiosa por fama e retorno financeiro rápido.",
    love: "União entre atração física magnética (Lira) e companheirismo profundo com base sólida (Matas).",
    financial: "Crescimento sustentável de negócios; monetização de talentos criativos e habilidades práticas.",
    spiritual: "Equilíbrio entre a firmeza telúrica das folhas e o encanto magnético dos perfumes e da palavra.",
    personalityImpact: "Une conteúdo real e domínio técnico (Matas) com saber vender, encantar e negociar na praça (Lira).",
    ancestralImpact: "Linhagem que saiu do campo/interior para conquistar a cidade através do trabalho, da arte e do comércio."
  },
  {
    id: "matas_praia",
    k1: "matas",
    k2: "praia",
    title: "Matas + Praia",
    formula: "Terra Viva + Fluxo",
    summary: "O encontro entre dois grandes ecossistemas (o manguezal, a restinga e o litoral). Adaptação, fertilidade e fartura.",
    positive: "Grande capacidade de adaptação aos ambientes mais diversos; recursos e oportunidades fluindo de múltiplos lados.",
    tension: "Falta de fixação: terreno arenoso ou lamoso onde nada consegue fincar raízes com estabilidade duradoura.",
    love: "Relacionamento dinâmico, afetivo e caloroso, com viagens e convivência rica em novas experiências.",
    financial: "Negócios ligados a turismo ecológico, pesca, alimentação, logística ou distribuição ampla de bens.",
    spiritual: "Trabalhos de descarga nos manguezais e restingas; união das forças de Oxóssi/Mata com as Mães d'Água na Quimbanda.",
    personalityImpact: "Força de manguezal: sabe ser raiz firme na terra e ao mesmo tempo fluir com as marés sem quebrar.",
    ancestralImpact: "Ancestralidade costeira, ribeirinha e cabocla, habituada a tirar o sustento tanto da mata quanto das águas."
  },
  {
    id: "cemiterio_almas",
    k1: "cemiterio",
    k2: "almas",
    title: "Cemitério + Almas",
    formula: "Morte + Continuidade",
    summary: "A combinação de maior responsabilidade oracular. O Cemitério fala do fim material; as Almas falam daquilo que continua depois.",
    positive: "Compreensão lúcida da finitude; libertação de culpas e paz definitiva com a memória dos falecidos.",
    tension: "Luto patológico, obsessão pelo que se perdeu, vampirismo energético ou influência de espíritos desencarnados perturbados.",
    love: "Uma relação que já morreu na matéria continua assombrando a mente como lembrança obsessiva; hora de soltar.",
    financial: "Pendências de herança, cobranças de dívidas de falecidos ou necessidade de fechar de vez livros contábeis antigos.",
    spiritual: "Obrigação solene aos Antepassados (Bakulu); respeito estrito aos preceitos da Kalunga para apaziguamento da casa.",
    personalityImpact: "Espírito profundamente maduro e destemido, que enxerga além das aparências e compreende os mistérios da vida e da morte.",
    ancestralImpact: "Chamado ancestral supremo na Kalunga e nas Almas: exige separar o reino dos mortos do reino dos vivos com preceito e honra."
  },
  {
    id: "cemiterio_lira",
    k1: "cemiterio",
    k2: "lira",
    title: "Cemitério + Lira",
    formula: "Fim + Desejo / Social",
    summary: "Limpeza profunda na vida social e financeira: cortar relações fúteis e hábitos dispendiosos para permitir uma nova circulação de valor.",
    positive: "Abandono consciente de vícios e companhias interesseiras; recuperação do amor-próprio e corte de gastos desnecessários.",
    tension: "Encerramento doloroso de romance; desgaste grave de reputação, fofocas destruidoras ou perda financeira por excessos.",
    love: "Fim de um relacionamento que era mantido apenas por conveniência, sexo ou interesse material.",
    financial: "Dissolução de sociedades nocivas; encerramento de contratos que davam prejuízo para recuperar a saúde financeira.",
    spiritual: "Descarrego de invejas e miasmas de cabaré; quebra de feitiços de amarração feitos por vingança ou ciúme.",
    personalityImpact: "Charme sóbrio e magnetismo cortante: seduz pela profundidade e corta sem piedade quem tenta manipulá-lo.",
    ancestralImpact: "Histórico familiar de fortunas ou paixões intensas que sofreram cortes bruscos; pede sabedoria para proteger o patrimônio e o coração."
  },
  {
    id: "cemiterio_praia",
    k1: "cemiterio",
    k2: "praia",
    title: "Cemitério + Praia",
    formula: "Encerramento + Dissolução",
    summary: "Cemitério trata do que termina e se transforma; Praia movimenta, dissolve e renova. Juntos, mostram como uma perda ou encerramento afeta a vida emocional e a passagem para uma nova etapa.",
    positive: "A pessoa consegue reconhecer o fim, atravessar a perda e retomar a vida sem negar o que viveu. O encerramento libera espaço para uma mudança concreta.",
    tension: "Pode haver dificuldade em aceitar uma perda ou encerramento; a pessoa tende a voltar às lembranças, sentir vazio e adiar a construção de uma nova rotina.",
    love: "Pode indicar o encerramento de uma relação ou a necessidade de aceitar que ela mudou. Saudade, por si só, não significa retorno; observe se existe intenção recíproca e mudança concreta.",
    financial: "Liquidação total de prejuízos antigos; descarte do que estava estragado e recomeço com mente limpa.",
    spiritual: "Entrega de cargas pesadas nas águas do mar para que o sal e as ondas façam a decomposição e purificação do axé.",
    personalityImpact: "Capacidade rara de encerrar ciclos difíceis e lavar a alma nas águas da renovação sem guardar veneno.",
    ancestralImpact: "União das duas Kalungas (Pequena e Grande) na guarda ancestral: descarrego, corte e transmutação."
  },
  {
    id: "almas_lira",
    k1: "almas",
    k2: "lira",
    title: "Almas + Lira",
    formula: "Passado + Vida Social",
    summary: "A Lira movimenta desejo, comunicação e vida social; Almas traz memória, vínculos antigos e padrões herdados. Juntos, fazem o passado participar das escolhas e relações atuais, seja como aprendizado, reencontro ou repetição.",
    positive: "A experiência passada pode ser usada com maturidade para criar acordos e relações mais estáveis. O sinal favorável aparece quando há atitudes diferentes no presente, não apenas lembranças.",
    tension: "Mágoas, boatos ou histórias antigas podem contaminar a convivência atual. Sem conversa franca e limites, cobranças do passado tendem a dominar a relação ou a imagem pública.",
    love: "Na vida amorosa, esse encontro pode trazer lembranças, reencontros ou padrões aprendidos. Um vínculo passado pode se reaproximar, mas nostalgia não prova reciprocidade: avalie a relação pelas atitudes atuais e pela mudança concreta.",
    financial: "Antigos clientes voltando a comprar; cobrança justa de serviços prestados no passado.",
    spiritual: "A espiritualidade pode trazer à tona memórias afetivas e influências ancestrais sobre as escolhas. Observe sonhos e padrões recorrentes sem concluir, por esse cruzamento sozinho, que exista trabalho feito ou interferência específica.",
    personalityImpact: "A experiência acumulada ajuda a compreender pessoas e a se comunicar com sensibilidade. O desafio é não deixar que a necessidade de aprovação ou lembranças antigas conduzam as escolhas atuais.",
    ancestralImpact: "Ancestrais ligados à arte, música, comércio tradicional e sabedoria popular que continuam inspirando o consulente."
  },
  {
    id: "almas_praia",
    k1: "almas",
    k2: "praia",
    title: "Almas + Praia",
    formula: "Ancestralidade + Distância",
    summary: "Histórias familiares ligadas a migrações, pessoas que partiram para longe, saudades profundas e liberação de memórias dolorosas.",
    positive: "Paz emocional profunda; notícias boas de parentes distantes e reconexão serena com a história de sua linhagem.",
    tension: "Saudade paralisante de quem está longe ou faleceu; melancolia que paralisa as ações do dia a dia.",
    love: "Relacionamento com forte vínculo de almas, mas marcado por distâncias geográficas ou períodos de ausência.",
    financial: "Recursos chegando de fora da cidade através de heranças ou parcerias antigas.",
    spiritual: "Homenagem aos ancestrais que atravessaram as águas da Kalunga Grande; rezas de apaziguamento espiritual.",
    personalityImpact: "Sensibilidade oceânica e memória profunda; capta emoções à distância e possui forte intuição espiritual.",
    ancestralImpact: "Linhagem marcada pela travessia das águas e saudades de terras distantes; cura ancestral pelo elemento água."
  },
  {
    id: "lira_praia",
    k1: "lira",
    k2: "praia",
    title: "Lira + Praia",
    formula: "Comércio + Fluxo",
    summary: "Uma das combinações mais favoráveis para a circulação material, visibilidade, viagens a lazer/trabalho e expansão de popularidade.",
    positive: "Grande giro de dinheiro, sucesso comercial, novos clientes de diversas localidades, festas inesquecíveis e carisma radiante.",
    tension: "O dinheiro entra fácil e sai com a mesma velocidade em gastos fúteis; relações superficiais que se desfazem na primeira maré.",
    love: "Romance apaixonado e leve, encontros em viagens ou praias, química física intensa e momentos de diversão.",
    financial: "Excelente para vendas online, turismo, moda, entretenimento, comércio à distância e eventos de grande público.",
    spiritual: "Firmeza das Pombagiras da Praia e Povo Cigano; agrados com perfumes, champanhe e rosas na beira do mar.",
    personalityImpact: "Carisma solar e fluidez adaptável: faz amigos e negócios em qualquer porto, brilhando pela leveza e persuasão.",
    ancestralImpact: "Sangue de mercadores, navegadores, ciganos e artistas que prosperaram no fluxo livre entre cidades e culturas."
  }
];

export const readingOrderGuide = {
  title: "COMO LER A ORDEM DE DOIS REINOS",
  subtitle: "Origem → Desenvolvimento → Destino",
  examples: [
    {
      order: "Encruzilhada → Lira",
      explanation: "O caminho (Encruzilhada) conduz ao campo social, financeiro ou afetivo (Lira). Exemplo: Aparece uma nova oportunidade através de um contato, cliente, convite social ou conversa agradável."
    },
    {
      order: "Lira → Encruzilhada",
      explanation: "Uma situação social, afetiva ou financeira (Lira) produz a necessidade de uma decisão (Encruzilhada). Exemplo: Uma proposta de negócio ou impasse amoroso obriga a pessoa a escolher entre dois rumos."
    }
  ],
  principle: "Quando o oráculo permite identificar direção, trabalha-se com Origem → Desenvolvimento → Destino. Quando atuam juntos sem direção linear, lê-se como um 'Cruzo' de forças interpenetradas."
};
