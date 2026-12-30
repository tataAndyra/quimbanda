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
      description: "Uso de outra cosmologia para comparar. Exemplo: a Dikenga bakongo ajuda a pensar a volta da vida e a continuidade dos mortos. Isso não prova que os 7 Reinos nasceram prontos na África."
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
      description: "O espaço físico em que determinada força encontra condições específicas de manifestação: cruzamentos, matas, cemitérios, praias, lombas, portos, mercados, ruas, hospitais."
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
    subhead: "Território onde os caminhos se cruzam e a escolha se faz",
    essentialQuestion: "Que caminhos existem e qual deles será escolhido?",
    principle: "Interseção",
    movement: "Escolher, abrir, fechar, redirecionar",
    humanField: "Decisões, oportunidades, negociação, estratégia",
    keyPhrase: "Na Encruzilhada, caminho aberto não anda sozinho: alguém tem de escolher e sustentar a palavra.",
    fundamento: "A Encruzilhada é o ponto onde caminhos se encontram e se separam. Estrada sozinha só leva adiante; encruzilhada obriga a parar, olhar os rumos e escolher um. É território de encontro e desencontro, de conversa, acordo e palavra dada. Quem responde aqui abre e fecha caminho, mas cobra decisão: caminho demais aberto ao mesmo tempo espalha a força e nenhum anda. A guarda da Encruzilhada protege quem escolhe com cabeça fria e cumpre o combinado; quem promete para todos os lados perde nome e perde a chance.",
    whenFavorable: [
      "Chance nova aparecendo onde antes não havia porta",
      "Saída por outro caminho para situação que estava travada",
      "Contato novo e negociação andando",
      "Cabeça clara para escolher e mudar de rumo na hora certa",
      "Conversa direta destravando acordo e abrindo outra área da vida"
    ],
    whenTension: [
      "Indecisão que para a vida e força espalhada em caminho demais",
      "Opção demais e nenhuma fechada",
      "Escolha feita sem contar o preço, com um caminho anulando o outro",
      "Gente de fora metida na escolha, palavra dupla e promessa que não bate",
      "Corre-corre sem rumo: muito movimento e nenhum caminho fechado"
    ],
    domains: {
      love: "Encruzilhada no amor não quer dizer separação por si só. Quer dizer escolha na mesa: ficar ou partir, assumir ou soltar, falar a verdade ou continuar na dúvida. Pode aparecer outra pessoa, conversa que destrava ou acordo novo entre os dois. O que não anda é relação parada entre dois rumos, com promessa contraditória.",
      financial: "No dinheiro, a Encruzilhada abre proposta, cliente, venda e mudança de trabalho pela conversa e pelo contato. O lado fechado é proposta demais sem fechar nenhuma, força dividida entre frentes que se anulam e dinheiro gasto em caminho que não paga.",
      spiritual: "No fundamento, é onde caminho abre e fecha e onde a pessoa encontra quem guarda a rua. Demanda de trancamento de passo também se mostra aqui: porta que não abre, conversa que não anda, chance que some na hora de fechar. Quem responde é o povo da Encruzilhada, conforme o cruzamento do jogo."
    },
    cowrieNumber: 1,
    cowrieSignificance: "1 búzio aberto — a Encruzilhada responde: caminho, escolha e acordo. Mostra onde a porta está e cobra decisão de quem consulta.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa rápida de cabeça e de palavra, atenta a caminho aberto. Sabe negociar, precisa de liberdade para escolher e ganha quando transforma ideia em decisão fechada." },
          { key: "Maioral +", value: "Percebe a chance na hora, improvisa sob pressão, lê a intenção dos outros e negocia com clareza. Com a cabeça no lugar, decide na hora certa e sustenta a palavra." },
          { key: "Maioral −", value: "Pode pensar demais, ficar entre dois caminhos, prometer no impulso e não cumprir. Força espalhada em projeto demais aumenta a ansiedade e deixa tudo pela metade." },
          { key: "Cara", value: "Na Encruzilhada, a pessoa escolhe o que abrir e o que fechar onde os caminhos se cruzam. É o encontro dos dois mundos, material e espiritual, e a resposta pede decisão." },
          { key: "Coroa", value: "Postura prática, voltada à venda, ao trato com gente e ao acordo bem fechado; resolve trava de dinheiro conversando e se mexendo, sem ficar parado." },
          { key: "Conduta do Reino", value: "Busca caminho e age pela conversa e pelo acordo. Funciona melhor quando escolhe um rumo só e assume a responsabilidade por ele." },
          { key: "Conselho", value: "Compare os caminhos, escolha um e sustente a decisão até fechar. Não prometa o que ainda não pode cumprir nem mantenha dois rumos que se anulam abertos." },
          { key: "Tendência", value: "Encruzilhada chegando: decisão que não dá mais para adiar e que a própria pessoa terá de assumir nos próximos dias." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Conversa franca destravando, assunto pendente sendo falado, gente nova podendo chegar ou acordo do casal renovado, com liberdade e lealdade dos dois." },
          { key: "Negativo", value: "Relação parada na encruzilhada da dúvida: terceira pessoa no meio, palavra que não bate, promessa contraditória e coração dividido entre ficar ou partir." },
          { key: "Cara", value: "O amor está cruzado por força de rua: interferência escondida e demanda sobre a relação travando a conversa dos dois. Limpeza vem antes de cobrar definição do outro." },
          { key: "Coroa", value: "O impasse no amor não é feitiço: é falta de decisão prática sobre convivência, rotina, fidelidade e escolha entre dois caminhos de vida." },
          { key: "Conselho", value: "Diga com honestidade o que você quer construir antes de exigir que o outro decida por você." },
          { key: "Previsão", value: "Conversa definitiva ou encontro inesperado que muda o rumo do amor em pouco tempo." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Porta de trabalho se abrindo: frente nova de ganho, proposta de sociedade, venda destravando, cliente chegando pelo movimento e acordo fechado na conversa direta." },
          { key: "Negativo", value: "Força espalhada em projeto demais, sem dinheiro voltando; contrato mal escrito, intermediário desleal e perda por trocar o certo pelo duvidoso." },
          { key: "Cara", value: "Demanda de trancamento de passo fecha porta de trabalho e de venda mesmo com a pessoa se mexendo. Limpeza vem junto de fechar a perda no caixa." },
          { key: "Coroa", value: "O dinheiro vem de preço certo cobrado sem vergonha, negociação firme, corte de intermediário que só come a margem e escolha do caminho que paga melhor." },
          { key: "Conselho", value: "Compare quanto pagam, quanto custa, prazo e responsabilidade. Leia a condição por escrito, escolha a proposta que se sustenta e acompanhe até fechar; não divida a força entre proposta que anula a outra." },
          { key: "Previsão Positiva", value: "Se escolher um caminho e sustentar o esforço, proposta, contrato ou renda nova tende a se confirmar. Se dividir a atenção entre caminho que anula o outro, a chance passa e o dinheiro não vem." },
          { key: "Previsão Negativa", value: "Se a atenção continuar dividida e o acordo não for conferido, perde dinheiro em proposta fraca ou deixa trabalho sem retorno. Corrigir a condição e concentrar a força limita a perda." },
          { key: "Previsão", value: "Proposta, contrato ou escolha de trabalho chegando e pedindo resposta rápida." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Força do corpo voltando com mudança de ares, costume novo ou tratamento acertado; guarda de rua mantendo o corpo fechado nos deslocamentos." },
          { key: "Negativo", value: "Esgotamento nervoso por excesso de rua e de gente, insônia de cabeça acelerada, agitação constante e sujeira de demanda acumulada no corpo." },
          { key: "Cara", value: "Força cruzada sobre a coroa, com confusão na cabeça e sono ruim. A guarda da rua está bagunçada: limpeza e ordem em quem responde pela pessoa vêm antes de qualquer decisão." },
          { key: "Coroa", value: "O desgaste vem de rotina bagunçada, falta de horário, cabeça cheia de decisão e corpo sobrecarregado no trabalho diário." },
          { key: "Conselho", value: "Diminua o corre-corre, corte compromisso que só gasta força e ponha horário certo para dormir e descansar o corpo." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela cabeça fria: enxergar o passo do inimigo antes, mudar de rota rápido e usar a palavra certa para desarmar antes da briga." },
          { key: "Derrota", value: "Queda por hesitar na hora decisiva, confiar em fofoqueiro, cair em armadilha de caminho ou mostrar o plano antes da hora." },
          { key: "Cara", value: "Demanda plantada em cruzamento ou trabalho de trancamento de passo para confundir a cabeça e fechar as portas da pessoa." },
          { key: "Coroa", value: "Disputa dura por cliente, concorrente desleal, traição de sócio ou intermediário, ou manobra de bastidor na justiça e na política." },
          { key: "Como vencer", value: "Feche a boca sobre o próximo passo, diminua as frentes abertas e mude a rota sem avisar ninguém." },
          { key: "Inimigo típico", value: "Pessoa de duas caras, articulada, que sorri na frente enquanto negocia sua derrota na esquina seguinte." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Caminho aberto para crescer, escolher com liberdade, fechar acordo novo e conquistar território novo no trabalho e na vida." },
          { key: "Negativo", value: "Risco de andar em círculo, voltando sempre à mesma encruzilhada, por medo de assumir o preço de uma escolha definitiva." },
          { key: "Cara", value: "Cobrança da linha da Encruzilhada que não dá para adiar: quem abre as estradas cobra respeito, palavra cumprida e decisão assumida." },
          { key: "Coroa", value: "Uma decisão prática tomada agora (mudança de trabalho, cidade ou parceria) define os próximos anos da pessoa." },
          { key: "O que pode mudar", value: "Assumir a própria estrada, encerrar a dúvida e sustentar a rota escolhida com pulso firme." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Linhagem de gente que desbravou, vendeu, viajou e sobreviveu. O sangue carrega o dom de recomeçar do nada, abrir estrada onde não havia trilha e negociar a própria liberdade em qualquer chão." },
          { key: "Negativo", value: "Herança de família marcada por ruptura brusca, pai ou avô que partiu sem olhar para trás, família dividida em duas casas, promessa quebrada, moradia instável e filho criado no meio de caminho partido." },
          { key: "Cara", value: "Marca do Povo da Encruzilhada na coroa: quem responde na frente é força de comando de rua, cobrando lealdade de palavra e respeito a quem guarda o caminho." },
          { key: "Coroa", value: "História concreta de mudança de cidade, troca constante de ofício, venda na rua e escolha feita cedo para sobreviver." },
          { key: "Pacto de Raiz & Linhagem", value: "A força desta raiz está em andar com direção: honrar os ancestrais da Encruzilhada é não trair a própria palavra e não abandonar no meio da estrada quem a pessoa jurou proteger." },
          { key: "Conselho", value: "Pare de repetir a inconstância da família: a cabeça para abrir caminho veio de herança; agora é firmar, ficar e ganhar no caminho aberto." },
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
      pombagira: "Rainha das Sete Encruzilhadas",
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
          description: "Ocorre onde uma rua desemboca perpendicularmente em outra e encerra seu curso linear, forçando uma escolha binária entre dois rumos (esquerda ou direita). Tradicionalmente consagrada à força de Pombagiras (como Maria Padilha, Maria Mulambo e Rainha das Sete Encruzilhadas) e aos Exus de encruzilhada fechada. Governa dilemas existenciais diretos, decisões irrevogáveis de 'ficar ou partir', acolhimento de pedidos de amor e harmonia, receptividade intuitiva e cortes que não admitem meio-termo."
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
          description: "Cruzamentos assimétricos com desnível (ruas que não se alinham perfeitamente), curvas fechadas em ângulo agudo (cotovelo), travessas quebradas e becos estreitos sem visão frontal. Território de Exu Meia-Noite, Exu do Beco e Pombagira do Beco. Rege o atalho imprevisto, a quebra de perseguição de inimigos, o despiste estratégico de demandas e o segredo. É onde a linha reta do perseguidor é quebrada e uma passagem oculta se abre no imprevisto."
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
          description: "Cruzamentos movimentados onde o asfalto ferve com o trânsito da cidade, a circulação da multidão humana e o dinheiro passando de mão em mão (cruza com o Reino da Lira). Ponto ideal para movimentação financeira rápida, atração massiva de clientes, contratos, fama, visibilidade social e sucesso comercial imediato."
        },
        {
          label: "Encruzilhada das Matas / Cruzamento de Trilhas e Picadas na Vegetação",
          category: "Territórios Físicos & Solos",
          badge: "TRILHAS VERDES / MATA",
          description: "Onde picadas de caça ou trilhas de terra cortam a mata fechada ou clareiras no coração da vegetação nativa (cruza com o Reino das Matas). Território de Exu Tiriri das Matas e Pombagira das Matas. Rege a medicina das ervas bravas, feitiçaria com raízes e cipós, cura de moléstias, proteção contra armadilhas e quebra de demandas enterradas na mata."
        },
        {
          label: "Encruzilhada da Kalunga Pequena / Cruzos Internos e Portão do Cemitério",
          category: "Territórios Físicos & Solos",
          badge: "CAMPO SANTO / CALUNGA",
          description: "Alamedas de terra e ruas de pedra que se cruzam no interior do cemitério, ou o cruzo de chão diante do portão de ferro principal (cruza com a Kalunga Pequena e com o Reino das Almas). Território de Exu Porteira, Exu Tranca Ruas das Almas e Exu Sete Caveiras. Rege o corte cirúrgico e irrevogável de amarras, anulação de magias necromânticas, desmancho definitivo de nós e afastamento de espírito encostado."
        },
        {
          label: "Encruzilhada da Praia / Kalunga Grande / Encontro de Areia, Mar e Manguezais",
          category: "Territórios Físicos & Solos",
          badge: "ORLA & MARÉS",
          description: "Onde caminhos terrestres desembocam na orla de areia batida, foz de rios encontrando as ondas do mar ou esteiros que se cruzam no manguezal (cruza com o Reino da Praia). Território de Exu Maré, Pombagira da Praia e Exu dos Rios. Rege a lavagem fluídica de quizilas pesadas que a terra não absorveu, purificação nas marés, atração e encantamento amoroso aquático e abertura de caminhos para viagens e travessias distantes."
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
          description: "Cruzamentos situados no aclive de morros, topos de serra e gargantas rochosas (cruza com o Reino das Almas). Território de Exu das Almas e Pombagira das Almas (Encruzilhadas da Lomba). Rege a sustentação em horas de provação, a capacidade de carregar fardos pesados, escalada de posição e visão panorâmica sobre as movimentações adversárias."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião das Encruzilhadas das Ruas/Estradas", rulers: "Exu Tranca Ruas das Encruzilhadas e Maria Padilha das Encruzilhadas", description: "Guarda rua, estrada e cruzamento da cidade: abre e fecha caminho, move gente, contato e chance de trabalho." },
      { name: "Povo/Legião das Encruzilhadas da Lira", rulers: "Exu Sete Encruzilhadas e Pombagira Sete Encruzilhadas", description: "Responde onde o caminho cruza com a rua do comércio, da arte e do desejo: venda, nome conhecido e relação que começa pelo encontro." },
      { name: "Povo/Legião das Encruzilhadas da Lomba", rulers: "Exu das Almas e Pombagira das Almas (Encruzilhadas da Lomba)", description: "Guarda cruzamento de lomba e caminho perto do cemitério: conduz quem parte e corta demanda que vem pela via dos mortos." },
      { name: "Povo/Legião das Encruzilhadas dos Trilhos", rulers: "Exu Marabô e Pombagira Maria dos Trilhos", description: "Guarda linha de ferro e estrada de grande movimento: força para quebrar barreira pesada e destravar o que estava parado." },
      { name: "Povo/Legião das Encruzilhadas das Matas", rulers: "Exu Tiriri e Pombagira das Encruzilhadas das Matas", description: "Guarda entrada de mata e cruzamento de trilha: folha, raiz e chão de terra na guarda de quem passa." },
      { name: "Povo/Legião das Encruzilhadas da Kalunga Pequena", rulers: "Exu Sete Caveiras e Pombagira Sete Caveiras", description: "Guarda cruzamento junto ao cemitério: corte de demanda enterrada e proteção contra morto encostado." },
      { name: "Povo/Legião das Encruzilhadas da Kalunga Grande", rulers: "Exu Meia-Noite e Pombagira Sete Gargalhadas", description: "Guarda cruzamento perto da praia: a maré lava o peso e leva embora a carga de demanda." },
    ],
  },
  {
    id: "cruzeiro",
    name: "Reino dos Cruzeiros",
    subhead: "Território da passagem, do limite e de quem guarda a travessia",
    essentialQuestion: "O que precisa ser atravessado para chegar ao outro lado?",
    principle: "Travessia",
    movement: "Atravessar, comunicar, transferir, mediar",
    humanField: "Passagem, mediação, proteção, orientação, mudança de estado",
    keyPhrase: "O Cruzeiro guarda a passagem: quem atravessa respeita o limite e conclui a travessia.",
    fundamento: "Cruzeiro não é Encruzilhada. Encruzilhada escolhe o caminho; Cruzeiro atravessa a barreira. É ponto marcado de passagem e limite: portão, divisa, cruzeiro da praça, cruzeiro das almas, lugar onde uma condição da vida termina e outra começa. A pessoa pode saber exatamente para onde quer ir e mesmo assim não conseguir passar — papelada travada, autoridade barrando, relação presa entre dois tempos, corpo que não aguenta a mudança. Aí a questão é de Cruzeiro. Quem guarda aqui cobra respeito ao limite, palavra cumprida e travessia concluída: ficar parado no meio da passagem é o que mais pesa neste reino.",
    whenFavorable: [
      "Passagem liberada e barreira vencida",
      "Mudança de lugar na vida concluída, com quem ajuda a atravessar",
      "Guarda firme no limite durante a mudança",
      "Conversa que liga dois lados que não se falavam",
      "Resposta clara sobre o que fazer e acerto do que estava pendente no limite"
    ],
    whenTension: [
      "Passagem travada e pessoa presa entre dois tempos da vida",
      "Travessia começada e não concluída",
      "Demanda atravessada na passagem, pesando em quem tenta passar",
      "Limite sem guarda, com gente invadindo o que é da pessoa",
      "Briga entre o tempo que ficou para trás e o tempo novo que pede entrada"
    ],
    domains: {
      love: "No amor, o Cruzeiro mostra relação atravessando de um lugar para outro: crise vencida, reconciliação fechada, amizade virando compromisso, casal assumindo ou separando de vez. Não é rompimento por si só; é mudança de lugar que precisa ser concluída. Relação presa no meio da travessia, nem termina nem assume, é o lado fechado deste reino.",
      financial: "No dinheiro, é mudança de cargo, função ou lugar de trabalho, papelada que precisa liberar, autorização, exame, processo e gente com poder de barrar ou deixar passar. O ganho vem quando a travessia conclui; enquanto o papel está retido, o dinheiro também fica retido.",
      spiritual: "No fundamento, o Cruzeiro é guarda de passagem entre um lado e outro: vivos e mortos, rua e casa, tempo velho e tempo novo. Demanda plantada para barrar passagem se mostra aqui, e é aqui que a guarda responde. Quem atravessa sem respeito ao limite volta travado."
    },
    cowrieNumber: 2,
    cowrieSignificance: "2 búzios abertos — os Cruzeiros respondem: passagem, limite e guarda. Mostram a barreira e cobram concluir a travessia.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa firme e responsável na crise, com facilidade para apartar conflito e atravessar mudança difícil. Valoriza limite claro e palavra cumprida." },
          { key: "Maioral +", value: "Mantém a palavra, impõe limite justo e conduz mudança difícil com firmeza e segurança." },
          { key: "Maioral −", value: "Pode adiar decisão, fechar-se na defensiva ou assumir problema dos outros até se sobrecarregar. Travessia começada pode se arrastar por falta de conclusão." },
          { key: "Cara", value: "No Cruzeiro, a pessoa atravessa a fronteira entre dois mundos e guarda a passagem. Percebe presença no ambiente e tem autoridade para fazer passar quem precisa, com a guarda dos sentinelas dos Cruzeiros." },
          { key: "Coroa", value: "Caráter forjado em mudança concreta de vida, assumindo responsabilidade pesada na família ou no trabalho; comanda pelo exemplo e por sustentar os outros." },
          { key: "Conduta do Reino", value: "Assume responsabilidade e ajuda os outros a concluir mudança difícil. O erro deste jeito é ficar preso em situação que já podia ter sido encerrada, carregando peso que não é seu." },
          { key: "Conselho", value: "Defina o que precisa ser concluído, marque prazo e encerre. Ajude os outros sem assumir sozinho responsabilidade que não é sua." },
          { key: "Tendência", value: "Passagem decisiva que vai exigir postura firme e encerramento das pendências do meio do caminho." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Prova difícil vencida pelo casal; mudança concreta na relação (assumir compromisso sério, morar junto ou reconciliação verdadeira depois da crise)." },
          { key: "Negativo", value: "Relação presa no meio da travessia: nem termina de vez, nem avança para compromisso real; mágoa mal resolvida travando os dois." },
          { key: "Cara", value: "A relação passa por prova na passagem ou carrega cobrança de promessa e ligação antiga. Esse peso precisa ser limpo antes de o casal atravessar para o outro lado." },
          { key: "Coroa", value: "A barreira no amor é prática: distância, terceira pessoa metida na vida do casal ou medo concreto de assumir a responsabilidade da vida nova." },
          { key: "Conselho", value: "Não aceite relação parada no meio: ou o casal atravessa junto e assume o lugar novo, ou cada um segue para o seu lado." },
          { key: "Previsão", value: "Mudança importante na relação depois de enfrentar o obstáculo de frente." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Promoção conquistada depois de período de prova, aprovação em seleção ou na justiça, transferência boa e barreira de papelada vencida." },
          { key: "Negativo", value: "Trabalho e pagamento retidos em papelada, disputa de território no serviço e sensação de carregar o peso todo sem receber o que é devido." },
          { key: "Cara", value: "A passagem do dinheiro exige licença e guarda de fronteira: há inveja ou trava espiritual tentando barrar a subida da pessoa." },
          { key: "Coroa", value: "O obstáculo é de papel, contrato ou exigência técnica: cumpra cada exigência legal e de documento para liberar o dinheiro." },
          { key: "Conselho", value: "Não largue no meio da travessia: cumpra cada exigência de papel e prazo, guarde prova de tudo e defenda seu lugar no trabalho." },
          { key: "Previsão", value: "Barreira de papelada vencida ou passagem para lugar de maior autoridade no trabalho." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Virada boa na saúde: crise forte vencida, tratamento fazendo efeito e guarda espiritual firme na fronteira do corpo e da casa." },
          { key: "Negativo", value: "Cansaço profundo de tensão prolongada, dor nas costas e nas juntas pelo peso carregado e guarda espiritual fraca para carga atravessada." },
          { key: "Cara", value: "Peso no corpo ligado a passagem por lugar carregado ou demanda atravessada na guarda. Limpeza e guarda firme vêm junto do cuidado com a saúde, sem trocar um pelo outro." },
          { key: "Coroa", value: "O corpo está cobrando o preço de mudança brusca de rotina ou responsabilidade demais acumulada sem pausa." },
          { key: "Conselho", value: "Reforce o limite da casa e do corpo; respeite o tempo de se recuperar e não carregue fardo que não é seu." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela resistência firme, defesa dura do próprio território, palavra com peso e corte certeiro no ataque inimigo antes que passe do portão." },
          { key: "Derrota", value: "Perda por deixar inimigo invadir seu limite, hesitar no meio da travessia ou se gastar lutando em território alheio sem retaguarda." },
          { key: "Cara", value: "Demanda atravessada em cruzeiro para bloquear passagem, travar processo na justiça ou romper a guarda espiritual da pessoa." },
          { key: "Coroa", value: "Trava imposta por autoridade, fiscalização, processo na justiça ou rival tentando barrar o avanço no trabalho." },
          { key: "Como vencer", value: "Feche seu limite, cumpra a lei e o papel com rigor, guarde prova e corte o acesso de quem tenta invadir seu território." },
          { key: "Inimigo típico", value: "Inimigo de território, funcionário que trava papel ou rival que tenta bloquear a passagem ou cobrar pedágio indevido." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Travessia vitoriosa para um tempo de mais firmeza, respeito, estabilidade e comando da própria vida." },
          { key: "Negativo", value: "Risco de ficar parado entre dois tempos da vida por medo de encerrar o anterior e assumir o novo." },
          { key: "Cara", value: "Confirmação no fundamento ou chamado para assumir responsabilidade maior perante os guardiões dos Cruzeiros." },
          { key: "Coroa", value: "Mudança concreta de base (cargo, estado civil, cidade ou condição de vida) que exige preparo." },
          { key: "O que pode mudar", value: "Assumir o preço da mudança, atravessar a prova inteira e não voltar para o tempo que ficou para trás." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Linhagem de pilar de família, gente que apartava briga, parteira, soldado, guardião e quem sustentou a família inteira em tempo de crise ou guerra. Sangue de palavra firme e proteção que não quebra." },
          { key: "Negativo", value: "Memória de família marcada por exílio forçado, travessia interrompida, morte em estrada ou longe de casa, promessa não cumprida e descendente que sente carregar o peso do mundo nos ombros." },
          { key: "Cara", value: "Guarda de raiz na força dos Cruzeiros: disciplina dura, palavra reta e cobrança de postura firme. Não tolera traição nem travessia largada pela metade." },
          { key: "Coroa", value: "Família marcada por mudança grande de lugar, reconstrução depois de perda e senso forte de dever e respeito a quem comanda." },
          { key: "Pacto de Raiz & Linhagem", value: "Esta coroa herdou o comando e a travessia da família: honrar os mortos é concluir as passagens que eles não puderam terminar, sem carregar nas costas quem se recusa a andar." },
          { key: "Conselho", value: "Conclua na prática o que ficou suspenso entre duas margens na história da família." },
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
      note: "Governo tradicional de quem guarda a travessia nos Cruzeiros."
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
      { name: "Povo/Legião dos Cruzeiros da Estrada/Rua", rulers: "Exu Tranca Tudo e Pombagira dos Sete Cruzeiros", description: "Guarda cruzeiro de rua e estrada principal: barra demanda lançada na rua e protege quem atravessa." },
      { name: "Povo/Legião dos Cruzeiros da Lira", rulers: "Exu Sete Cruzeiros da Lira e Pombagira dos Sete Cruzeiros da Lira", description: "Guarda praça, feira e lugar de comércio e noite: cliente chegando, dinheiro girando e nome respeitado na rua." },
      { name: "Povo/Legião dos Cruzeiros das Almas", rulers: "Exu Tranca Ruas das Almas e Maria Padilha das Almas", description: "Guarda o Cruzeiro das Almas: passagem dos mortos, palavra dada diante da cruz e afastamento de espírito encostado." },
      { name: "Povo/Legião dos Cruzeiros das Matas", rulers: "Exu Figueira e Pombagira da Figueira", description: "Guarda cruzeiro ao pé de árvore grande e clareira de mata: raiz, tronco e defesa do território." },
      { name: "Povo/Legião dos Cruzeiros da Kalunga Pequena", rulers: "Exu dos Sete Cruzeiros e Maria Mulambo do Cruzeiro", description: "Guarda a porta e o cruzeiro mestre do cemitério: ordem no campo santo e barreira contra invasão do espaço dos mortos." },
      { name: "Povo/Legião dos Cruzeiros da Praça", rulers: "Exu Kirombó e Pombagira do Cruzeiro da Praça", description: "Guarda largo e praça central: gente reunida, boato, nome na rua e disputa por espaço na cidade." },
      { name: "Povo/Legião dos Cruzeiros da Praia / Kalunga Grande", rulers: "Exu Maré (Cruzeiros da Praia) e Pombagira do Cruzeiro da Praia", description: "Guarda cruzeiro perto do mar e do costão: demanda cortada e peso levado pelas águas." },
    ],
  },
  {
    id: "matas",
    name: "Reino das Matas",
    subhead: "Território da terra viva, do sustento e de quem conhece o chão",
    essentialQuestion: "O que está vivo, crescendo, escondido ou buscando sobreviver?",
    principle: "Terra viva e território",
    movement: "Crescer, ocultar, regenerar, caçar, sobreviver",
    humanField: "Corpo, saber de ofício, sustento, terra e material de trabalho",
    keyPhrase: "A Mata sustenta quem conhece o chão e cobra preparo de quem entra sem saber.",
    fundamento: "A Mata não é só cura, e não é boazinha. É território vivo: crescimento devagar, caça, disputa por chão, abrigo, veneno e remédio na mesma folha, coisa escondida e sobrevivência de quem sabe se virar. A Mata alimenta quem conhece o território e derruba quem entra sem preparo, sem saber onde pisa. É reino de raiz, de tempo certo e de sustento tirado da terra e do ofício. Quem responde aqui guarda o território, o corpo e o saber prático; cobra paciência, preparo e respeito ao chão. Pressa e exposição à toa são o que mais custam neste reino.",
    whenFavorable: [
      "Força do corpo voltando e saúde firmando",
      "Trabalho e projeto crescendo devagar e firme, com base",
      "Saber de ofício usado na hora certa para se sustentar",
      "Pessoa se sustentando sozinha e se virando em chão difícil",
      "Guarda do território e material de valor aparecendo na mão"
    ],
    whenTension: [
      "Coisa escondida agindo por trás, ainda não vista",
      "Entrar em chão que não conhece, sem preparo e sem quem mostre o caminho",
      "Disputa dura por território, com rival querendo tomar o chão",
      "Uma área da vida crescendo e sufocando o resto",
      "Isolamento e perigo calado, escondido no mato"
    ],
    domains: {
      love: "No amor, a Mata é relação que cria raiz: lealdade, corpo que se quer, proteção dos dois e construção devagar. O lado fechado é ciúme de território, posse, segredo guardado e um dos dois fechado no silêncio, sufocando quem está do lado.",
      financial: "No dinheiro, a Mata cresce devagar: ofício dominado, material na mão, bem guardado, terra, casa, ferramenta e reserva para o tempo fraco. Não é ganho rápido de rua; é sustento que firma com tempo e trabalho certo. O lado fechado é dinheiro parado, falta de material e perda por agir sem conhecer o chão.",
      spiritual: "No fundamento, a Mata guarda folha, raiz, tronco e chão de terra. É onde mora o saber antigo de quem tira sustento e remédio da terra, e onde demanda escondida também se planta. Quem responde aqui cobra respeito ao território e ao tempo das coisas."
    },
    cowrieNumber: 3,
    cowrieSignificance: "3 búzios abertos — as Matas respondem: terra, raiz, corpo e sustento. Mostram o que está crescendo escondido e o que o chão cobra.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa observadora e reservada, que mede o ambiente antes de confiar. Valoriza se sustentar sozinha, segurança e saber de ofício; só se expõe quando conhece bem o chão." },
          { key: "Maioral +", value: "Resolve problema com prática, aprende com a experiência, é leal a quem confia e persiste até dominar o ofício e firmar o sustento." },
          { key: "Maioral −", value: "Pode desconfiar demais, isolar-se, guardar mágoa e esconder problema até crescer. A necessidade de controlar tudo dificulta pedir ajuda." },
          { key: "Cara", value: "Nas Matas, a força está na raiz, na folha e no instinto de sobreviver. Arrepio e estômago avisam do perigo antes da razão; bicho e espírito da mata respondem nesse território." },
          { key: "Coroa", value: "Jeito prático e cuidadoso com o que tem: busca aprender bem um ofício, manter reserva e garantir o básico em casa." },
          { key: "Conduta do Reino", value: "Observa antes de agir e prefere resolver na prática, com a própria mão. O erro deste jeito é se fechar demais, esconder o problema e não pedir ajuda quando precisa." },
          { key: "Conselho", value: "Guarde sua vida privada, mas peça ajuda quando o peso passar da sua força. Escolha uma tarefa concreta, faça o próximo passo e não deixe o medo de se expor virar isolamento." },
          { key: "Tendência", value: "Plano amadurecendo em silêncio, ganhando corpo longe dos olhos dos outros." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Relação que cria raiz profunda, fidelidade de instinto, corpo que se quer, proteção mútua na dificuldade e abrigo seguro construído a dois." },
          { key: "Negativo", value: "Ciúme que sufoca, posse, segredo guardado a sete chaves ou afastamento frio, com um dos dois fechado no próprio silêncio." },
          { key: "Cara", value: "Relação pesada por força de terra ou demanda escondida plantada contra o casal. Se há sufocamento e segredo, a limpeza vem antes de qualquer acordo novo." },
          { key: "Coroa", value: "A relação exige convivência real, tempo para amadurecer, respeito ao espaço de cada um e construção material passo a passo." },
          { key: "Conselho", value: "Cuide da relação com presença e tempo, sem prender nem sufocar quem caminha ao seu lado. Ciúme de território mata a raiz que a relação criou." },
          { key: "Previsão", value: "O que é de verdade firma devagar; o que estava escondido aparece e precisa ser falado." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Crescimento devagar e firme, domínio do material e de saber raro, bem real guardado (terra, casa, ferramenta de trabalho) e colheita farta no tempo certo." },
          { key: "Negativo", value: "Dinheiro e material parados sem girar, trabalho pesado em lugar predatório, falta de onde mostrar o serviço ou perda por agir sem conhecer o chão." },
          { key: "Cara", value: "O dinheiro responde à guarda do Povo das Matas e ao respeito ao território: demanda escondida contra o sustento fecha a colheita mesmo com trabalho feito." },
          { key: "Coroa", value: "O dinheiro depende de dominar o ofício, planejar a safra e o ano, e guardar reserva para o tempo fraco." },
          { key: "Conselho", value: "Não cobre resultado antes do tempo: cuide da base, proteja sua fonte de renda do olho dos outros, guarde reserva e cresça firme." },
          { key: "Previsão", value: "Base material firmando aos poucos e sustento garantido pelo próprio trabalho." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Corpo com reserva forte, que se refaz bem depois da limpeza e responde ao tratamento certo e ao descanso." },
          { key: "Negativo", value: "Peso acumulado no corpo, raiva engolida em silêncio pesando, gente que só suga sem se mostrar ou esgotamento por falta de contato com terra, água e mato." },
          { key: "Cara", value: "O corpo pede limpeza e volta ao chão: terra, água, ar livre e rotina certa, junto do cuidado médico quando o sintoma pede." },
          { key: "Coroa", value: "Necessidade concreta de rever comida, limpar o corpo, fazer exame e respeitar sono e força." },
          { key: "Conselho", value: "Cuide do corpo e fortaleça a base antes que o cansaço calado vire doença." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela emboscada bem pensada: estudar o inimigo em silêncio, conhecer cada palmo do chão e dar o bote só quando a vitória está garantida." },
          { key: "Derrota", value: "Cair em armadilha por entrar de peito aberto em chão desconhecido, subestimar inimigo calado ou revelar o que tem antes da hora." },
          { key: "Cara", value: "Feitiço escondido ou demanda enterrada ao pé de árvore para minar a força e fechar o caminho de sustento da pessoa." },
          { key: "Coroa", value: "Concorrente predador, gente espionando seu trabalho ou rival agindo no bastidor, esperando um erro seu." },
          { key: "Como vencer", value: "Some no ambiente, observe sem ser visto, fortaleça a defesa e só ataque no ponto certo." },
          { key: "Inimigo típico", value: "Predador calado, gente que arma escondido ou pessoa próxima escondendo a inveja atrás de discrição." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Destino de se sustentar sozinho, construir bem com raiz, dominar saber respeitado e proteger a família com firmeza." },
          { key: "Negativo", value: "Risco de envelhecer isolado, desconfiado de tudo e de todos, perdendo chance de crescer por medo de sair da própria mata." },
          { key: "Cara", value: "Cobrança forte do Reino das Matas: respeito ao território, ao saber da terra e a quem guarda a mata." },
          { key: "Coroa", value: "Futuro firmado em terra, casa, negócio próprio ou trabalho por conta própria para muitos anos." },
          { key: "O que pode mudar", value: "Manter a base firme no próprio chão e, ao mesmo tempo, abrir espaço para acordo novo e gente nova, sem se fechar no isolamento." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Sangue indígena, caboclo, quilombola ou camponês ligado fundo à terra: linhagem de raizeiro, benzedeira, caçador, parteira do mato e lavrador que sobreviveu pela força do braço e pelo segredo das plantas." },
          { key: "Negativo", value: "Herança de família com segredo enterrado no quintal, disputa dura por terra e bem, isolamento, dureza no afeto e desconfiança forte de estranho." },
          { key: "Cara", value: "Guarda de raiz firmada no Reino das Matas: olho certo, mão de cura e defesa dura do território e da família." },
          { key: "Coroa", value: "Memória de família ligada ao campo, interior, mata, trabalho braçal, resistência do corpo e defesa da própria terra." },
          { key: "Pacto de Raiz & Linhagem", value: "Esta ancestralidade é de raiz funda e sangue antigo: honrar o sangue antigo é manter contato com a terra, guardar a liberdade e nunca vender a dignidade por migalha." },
          { key: "Conselho", value: "Guarde a força e o saber da raiz, mas saia do isolamento e do segredo pesado que a família carregou calada." },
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
      exu: "Exu Pantera Negra",
      pombagira: "Pombagira Rainha das Matas",
      note: "Exu Pantera Negra governa as Matas; a Rainha das Matas responde com ele. Exu Rei das Matas também existe como entidade do reino."
    },
    territoriesAndMysteries: {
      title: "Ecossistemas, Vegetações & Territórios Vivos de Poder",
      items: [
        {
          label: "Troncos Mestres, Raízes Profundas e Cascas Medicinais",
          category: "Botânica Oculta & Raiz",
          badge: "FITO-ALQUIMIA / CASCA",
          description: "O sangue vegetal e as seivas amargas que guardam a farmacologia sagrada contra sujeira de demanda e veneno feito. Ponto de firmeza de Exu Mangueira e Pombagira das Matas."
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
          description: "Onde as raízes retorcidas tocam o lodo salobre e as marés (cruza com o Reino da Praia). Território de Exu Kaminaloá; desmancha feitiçarias e amarrações enterradas."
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
      { name: "Povo/Legião das Árvores", rulers: "Exu Mangueira e Pombagira das Matas (Povo das Árvores)", description: "Guarda tronco antigo, raiz e copa: saber da mata, sustento da terra e proteção de quem vive do chão." },
      { name: "Povo/Legião dos Parques", rulers: "Exu Morcego e Maria Farrapo da Praça", description: "Guarda mata dentro da cidade, parque e praça verde: o que se esconde, emboscada e defesa em chão urbano." },
      { name: "Povo/Legião das Matas da Praia / Kalunga Grande", rulers: "Exu Kaminaloá e Pombagira das Matas da Praia", description: "Guarda manguezal e restinga, onde a mata encontra a água salgada: lama, raiz de mangue e travessia entre terra e mar." },
      { name: "Povo/Legião das Campinas", rulers: "Exu Campina e Pombagira das Campinas", description: "Guarda campo aberto, pasto e campina: visão de longe, gado, terra e bem que cresce a céu aberto." },
      { name: "Povo/Legião das Serras", rulers: "Exu Serra Negra e Pombagira da Serra Negra", description: "Guarda mata alta e serra: vigia do alto, vê a demanda de longe e protege quem sobe caminho difícil." },
      { name: "Povo/Legião das Minas", rulers: "Exu Sete Pedreiras e Pombagira das Sete Pedreiras", description: "Guarda o fundo da terra, pedra e veio de minério: bem escondido, dinheiro guardado e o que só aparece cavando." },
      { name: "Povo/Legião das Montanhas", rulers: "Exu Sete Montanhas e Pombagira das Sete Montanhas", description: "Guarda montanha de pedra e mirante alto: firmeza, visão de cima do conflito e guarda de quem se isola para se proteger." },
    ],
  },
  {
    id: "cemiterio",
    name: "Reino da Kalunga Pequena (Cemitério)",
    subhead: "Território do fim, da terra que recebe e do que precisa acabar",
    essentialQuestion: "O que terminou, precisa morrer ou está sendo transformado?",
    principle: "Fim e terra que recebe",
    movement: "Acabar, desfazer, enterrar o que morreu, igualar",
    humanField: "Fim do que acabou, perda, luto e ilusão desfeita",
    keyPhrase: "A Kalunga Pequena encerra o que acabou e recebe na terra; insistir no que morreu apodrece o resto.",
    fundamento: "Kalunga Pequena e Almas não são o mesmo reino. A Kalunga Pequena é o território do fim material: cemitério, cova, terra fria, o que morreu e volta para o chão. As Almas são o que continua depois da morte: memória, nome, dívida e cobrança. Aqui a verdade é seca: tem coisa que acabou e precisa ser enterrada. Nem todo caminho se reabre, nem toda relação se recupera, nem tudo que morreu volta. Quem responde neste reino iguala todo mundo na terra e cobra encerramento: segurar o que já morreu apodrece dinheiro, corpo e cabeça junto.",
    whenFavorable: [
      "Fim de um tempo que já não funciona",
      "Corte de costume que faz mal, sem volta",
      "Vida refeita desde a base depois do fim",
      "Cabeça mais firme depois de atravessar a perda",
      "Casa, conta e vida postas em ordem depois que a ilusão caiu"
    ],
    whenTension: [
      "Vida parada por segurar o que já acabou",
      "Luto pesando no corpo e travando o passo novo",
      "Força do corpo e dinheiro apodrecendo aos poucos",
      "Situação que não se sustenta, mantida à força",
      "Cabeça presa no que morreu e afastamento de todo mundo"
    ],
    domains: {
      love: "Na Kalunga Pequena, o amor mostra o que morreu na relação. Não quer dizer rompimento por si só: quer dizer que o jeito antigo dos dois não existe mais. Se for para continuar, é outro acordo, outra base; voltar para a relação de antes é insistir no que a terra já recebeu. O lado fechado é relação morta mantida por hábito, medo ou dependência.",
      financial: "No dinheiro, é fechar o que dá prejuízo: empresa que não se sustenta, sociedade que só come o caixa, dívida posta em ordem e gasto cortado na raiz. O lado fechado é continuar pagando para manter de pé o que já morreu, até a perda comer o resto.",
      spiritual: "No fundamento, a terra fria recebe o peso e encerra o que acabou. Demanda enterrada, carga de morto e corte definitivo se mostram neste reino. Quem responde aqui cobra respeito à terra e ao fim: o que foi enterrado não se desenterra por saudade."
    },
    cowrieNumber: 4,
    cowrieSignificance: "4 búzios abertos — a Kalunga Pequena responde: fim, terra e corte. Mostra o que acabou e cobra enterrar o que morreu.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa direta e de pouca conversa fiada, que percebe quando uma situação acabou e não finge que ainda vive. Aguenta perda e mudança difícil, mas pode se fechar e ficar fria quando está machucada." },
          { key: "Maioral +", value: "Enxerga a realidade com clareza, consegue deixar para trás o que não funciona e mantém a calma em crises. Tem força para reorganizar a vida depois de uma perda." },
          { key: "Maioral −", value: "Pode se tornar fria, amarga ou pessimista, esconder o que sente e insistir em problemas que já deveriam ser encerrados." },
          { key: "Cara", value: "Na Kalunga Pequena, o que morreu volta para a terra e o que precisa acabar é igualado no chão. É força de corte pesado, de perceber carga e morto encostado, sob a guarda severa das catacumbas e das caveiras." },
          { key: "Coroa", value: "Jeito direto e resolutivo no mundo material: bom para reorganizar crise, pagar pendência, medir risco e cortar excesso sem sentimentalismo." },
          { key: "Conduta do Reino", value: "Reconhece quando uma situação precisa terminar e consegue tomar a decisão difícil. O erro deste jeito é encerrar tudo junto: afastar também as pessoas e as rotinas que sustentam a vida." },
          { key: "Conselho", value: "Encerre o que não tem mais volta, mas mantenha de pé as relações e rotinas que sustentam sua vida. Cortar o que morreu não é se isolar de todo mundo." },
          { key: "Tendência", value: "Morte definitiva de um jeito antigo e começo de reconstrução da vida, sem concessão." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Morte de um jeito doentio de amar, fim de ilusão infantil e vida amorosa renascendo em base madura, honesta e livre de chantagem." },
          { key: "Negativo", value: "Relação já morta mantida por covardia, hábito ou dependência; frieza na cama, mágoa enterrada e desgaste que suga a força dos dois." },
          { key: "Cara", value: "Demanda de cemitério pesando sobre o casal ou carga de morto esfriando desejo e convivência. Esse peso se limpa antes de cobrar calor e acordo do outro." },
          { key: "Coroa", value: "A relação se esgotou na prática: ou se enterra de vez a forma antiga para nascer outro acordo, ou o rompimento definitivo é o único caminho digno." },
          { key: "Conselho", value: "Não tente levantar o que já acabou. Encerre com respeito o que morreu, acerte o que ficou pendente e só depois abra espaço para o novo." },
          { key: "Previsão", value: "Encerramento sem volta de um tempo no amor ou mudança radical na relação." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Conta organizada: dívida quitada, corte de setor ou sociedade que dá prejuízo, partilha resolvida e base refeita limpa." },
          { key: "Negativo", value: "Falência de projeto que não se sustenta, perda de renda que já dava sinal de acabar, dívida acumulada apodrecendo o caixa e trabalho parado." },
          { key: "Cara", value: "Demanda enterrada contra o dinheiro ou carga antiga pesando sobre o negócio: trabalho que não rende e ganho que não fica. A limpeza vem junto do corte do prejuízo." },
          { key: "Coroa", value: "Necessidade de fechar conta que só dá prejuízo, demitir o que não funciona, vender bem parado e estancar a perda de dinheiro agora." },
          { key: "Conselho", value: "Estanque a perda hoje: feche o setor, a sociedade ou o gasto que só dá prejuízo, acerte a dívida e proteja o caixa que ainda resta." },
          { key: "Previsão", value: "Fechamento de uma fase no trabalho ou corte necessário que libera dinheiro retido." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Fim definitivo de infecção ou de costume que faz mal, cirurgia com bom resultado e limpeza profunda de carga e sujeira de demanda." },
          { key: "Negativo", value: "Força do corpo caindo fundo, tristeza profunda, luto pesando no corpo, junta e osso rígidos ou espírito encostado sugando a pessoa." },
          { key: "Cara", value: "Alerta forte na Kalunga Pequena: carga de morto, demanda de cemitério ou espírito encostado comendo a força do corpo. Trabalho de limpeza e médico, os dois, sem trocar um pelo outro." },
          { key: "Coroa", value: "Atenção médica imediata a doença antiga, osso, dente e corpo esgotado por descuido acumulado." },
          { key: "Conselho", value: "Trate corpo e guarda com seriedade: trabalho de limpeza pelo Tata e acompanhamento médico firme, exame feito e tratamento seguido até o fim." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pelo corte definitivo e neutralização total: secar a fonte de alimentação do conflito, sepultar a demanda na raiz e tornar-se inatingível à chantagem." },
          { key: "Derrota", value: "Destruição mútua por vingança cega, insistência em lutar uma guerra já perdida ou desgaste lento até o esgotamento total das próprias forças." },
          { key: "Cara", value: "Demanda pesada de Kalunga Pequena (cova, catacumba, ossário ou forno) feita para secar caminho, saúde e base da pessoa." },
          { key: "Coroa", value: "Inimigo que não quer acordo, quer acabar com você na justiça, no dinheiro ou no nome." },
          { key: "Como vencer", value: "Não alimente o conflito com emoção: corte a ligação, enterre a demanda com autoridade de Kalunga e elimine a causa pela raiz." },
          { key: "Inimigo típico", value: "Pessoa rancorosa, fria e vingativa, ou gente podre que tenta puxar você para o buraco junto." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Libertação pelo fim de um fardo antigo: o terreno fica limpo para erguer vida nova sobre rocha firme." },
          { key: "Negativo", value: "Piora aos poucos se a pessoa insistir, por teimosia, em manter de pé o que o tempo já condenou." },
          { key: "Cara", value: "Cobrança séria da Kalunga Pequena: compromisso com a guarda das Caveiras e respeito ao fim que a terra impõe." },
          { key: "Coroa", value: "Mudança radical e sem volta de vida: encerramento definitivo de uma etapa para começo de outra totalmente distinta." },
          { key: "O que pode mudar", value: "Ter coragem de encerrar por vontade própria antes que a vida corte de forma dura." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Linhagem de resistência enorme diante da morte e da tragédia: antepassado que sobreviveu a epidemia, miséria extrema, viuvez cedo e perda total, deixando sangue que não se dobra diante da desgraça." },
          { key: "Negativo", value: "Família com história pesada: mortes cedo demais ou violentas que ninguém resolveu, suicídios, abortos escondidos, heranças em disputa na família por dinheiro e bens, e lutos antigos que continuam pesando para os descendentes." },
          { key: "Cara", value: "Guarda de raiz de patente alta na Kalunga Pequena: escudo forte contra demanda de morte e contra o peso dos mortos sobre os vivos." },
          { key: "Coroa", value: "História familiar marcada por rupturas definitivas, perdas materiais drásticas e reconstruções do zero absoluto." },
          { key: "Pacto de Raiz & Linhagem", value: "O acerto deste sangue com a Kalunga é respeito e separação justa: honrar os mortos sem deixar a tristeza de quem partiu mandar na mesa dos vivos." },
          { key: "Conselho", value: "Acerte o que ficou pendente com os mortos da linhagem e pare em você a dor e o costume de se destruir que se repetem na família." },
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
      exu: "Exu Rei / Omulu",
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
          description: "O portal frontal onde se pede licença, bate cabeça e saúda Exu Porteira e Exu Sete Porteiras antes de ingressar no campo consagrado. Ponto que barra perseguições de espíritos encostados e cargas pesadas."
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
          description: "O solo direto que recebe a matéria orgânica e neutraliza todo excesso energético pela decomposição natural. Local que absorve e aterra carga pesada de demanda."
        },
        {
          label: "O Forno Crematório, Ossário e Cinzas Funerárias",
          category: "Fogo Alquímico & Ossatura",
          badge: "FORNO / CINZAS & OSSOS",
          description: "Território de Exu Pinga Fogo e Rainha do Forno. A purificação pelo fogo ritual e a solidez mineral dos ossos (Caveiras), desfazendo sujeira de demanda e fechando o corpo."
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
      { name: "Povo/Legião da Porteira da Kalunga Pequena", rulers: "Exu Sete Porteiras e Pombagira Sete Porteiras", description: "Guarda o portão do cemitério: ninguém entra nem sai do campo santo sem licença de quem guarda a porteira." },
      { name: "Povo/Legião das Tumbas", rulers: "Exu Sete Catacumbas e Rainha das Sete Catacumbas", description: "Guarda sepultura e catacumba: o que foi enterrado, demanda de cova e corte do que pesa dos mortos." },
      { name: "Povo/Legião do Forno", rulers: "Exu Pinga Fogo e Pombagira Rainha do Forno", description: "Guarda o forno e a cinza: fogo que consome carga pesada e demanda inimiga até virar cinza." },
      { name: "Povo/Legião das Caveiras", rulers: "Exu Caveira e Pombagira Caveira", description: "Linha de frente da Kalunga Pequena: cobra palavra quebrada, traição e demanda feita contra a família, sem rodeio." },
      { name: "Povo/Legião da Kalunga da Mata", rulers: "Exu Pimenta e Pombagira Maria Pimenta", description: "Guarda onde a mata encontra o cemitério: terra que recebe, planta de chão de morto e corte de demanda enterrada." },
      { name: "Povo/Legião da Lomba", rulers: "Exu Corcunda e Pombagira Rainha da Lomba", description: "Guarda barranco e ladeira do cemitério: beira da cova, limite do campo santo e cobrança de quem cruza sem licença." },
      { name: "Povo/Legião das Mirongas", rulers: "Exu Malê e Pombagira Rainha da Mironga / Mirongueira", description: "Guarda segredo de fundamento da Kalunga: demanda escondida, escrita e saber antigo de quem desfaz o que foi feito no escuro." },
    ],
  },
  {
    id: "almas",
    name: "Reino das Almas",
    subhead: "Território dos mortos que continuam, da memória e da herança da família",
    essentialQuestion: "O que do passado continua presente?",
    principle: "Continuidade dos mortos",
    movement: "Lembrar, conduzir, influenciar, reparar",
    humanField: "Ancestralidade, memória, dor antiga e herança de família",
    keyPhrase: "As Almas trazem o morto e a memória da família para a mesa: o passado continua cobrando e sustentando.",
    fundamento: "Se a Kalunga Pequena pergunta o que morreu, as Almas perguntam o que continuou depois da morte. O corpo morre, mas nome, lembrança, dívida, promessa, mágoa, herança e consequência continuam entre os vivos. É o reino dos Bakulu, dos mortos da família e do que se repete de geração em geração: medo, silêncio, jeito de amar, jeito de perder dinheiro, dor que ninguém acertou. Quem responde aqui sustenta a coroa de quem honra a linhagem e cobra acerto do que ficou pendente. Cobrança de morto se lê no jogo inteiro, caída junto de caída.",
    whenFavorable: [
      "Amparo e aviso dos ancestrais na coroa",
      "Lição tirada do erro antigo e acerto com a própria história",
      "Pendência antiga acertada sem briga",
      "Escuta fina do sonho, do arrepio e da lembrança que avisa",
      "Corte da dor que vem se repetindo na família"
    ],
    whenTension: [
      "Passado bagunçando a vida de hoje",
      "Culpa e remorso que não soltam, preso em quem já partiu",
      "Repetição do mesmo erro e da mesma dor da família",
      "Morto ou pendência antiga pesando na pessoa",
      "Não viver o hoje, preso no que já foi"
    ],
    domains: {
      love: "No amor, as Almas põem o passado dentro da relação: ex que não saiu da cabeça, saudade, culpa, mágoa antiga e o jeito de amar aprendido em casa. A pergunta é direta: a pessoa está amando quem está na frente hoje, ou cobrando do parceiro atual a conta de quem veio antes?",
      financial: "No dinheiro, aparecem herança, dívida antiga cobrando, negócio de família, partilha travada e o jeito de lidar com dinheiro aprendido com pai e mãe. Também aparece o saber de ofício passado de geração em geração, que sustenta quem usa.",
      spiritual: "No fundamento, é o reino dos Bakulu e da memória dos mortos. Sonho, lembrança e arrepio avisam; pendência de morto pesa quando existe. Quem responde aqui cobra honra à linhagem e acerto do que ficou aberto, sem transformar toda dor da vida em cobrança de morto."
    },
    cowrieNumber: 5,
    cowrieSignificance: "5 búzios abertos — as Almas respondem: morto, memória e herança. Mostram o que do passado continua presente e cobrando.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa de percepção fina e atenta às relações, com memória forte e interesse pela história da família. O passado pesa nas escolhas e pode fazê-la sentir responsabilidade por manter ligação antiga." },
          { key: "Maioral +", value: "Entende as pessoas, aconselha com experiência e reconhece o erro que se repete, ajudando a não cair nele de novo." },
          { key: "Maioral −", value: "Pode remoer mágoas, sentir culpa por situações antigas e ter dificuldade para perdoar ou se afastar de quem já não faz parte da vida." },
          { key: "Cara", value: "Nas Almas, os mortos continuam conduzindo os vivos e o passado pede reparação no presente. A escuta vem pelo sonho e pela fala dos Bakulu, com as falanges do Reino das Almas na frente." },
          { key: "Coroa", value: "Comportamento moldado pela história familiar, respeito à tradição, cautela baseada em experiências pregressas e senso de responsabilidade com os seus." },
          { key: "Conduta do Reino", value: "Aprende com a própria história e percebe como o passado mexe nas relações de hoje. O erro deste jeito é deixar a memória decidir tudo no presente, por culpa ou saudade." },
          { key: "Conselho", value: "Use a experiência passada para orientar uma escolha atual. Converse sobre o que ainda pesa, mas não tome decisões apenas por culpa, saudade ou medo de repetir uma história." },
          { key: "Tendência", value: "Questão, pessoa ou pendência antiga voltando e pedindo acerto definitivo de conta." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Ligação profunda, reencontro marcado por lealdade verdadeira, mágoa antiga do casal sendo limpa e intimidade madura, sem máscara dos dois lados." },
          { key: "Negativo", value: "Fantasmas de ex-relacionamentos assombrando a cama atual, cobrança de dívidas afetivas passadas, saudade paralisante de quem já se foi ou repetição cega do casamento infeliz dos pais." },
          { key: "Cara", value: "Ligação antiga ou promessa não acertada entre os dois, ou morto encostado pesando na dor e na mágoa do casal." },
          { key: "Coroa", value: "Interferência direta de parente, filho de relação anterior, ferida de infância não cuidada ou comparação injusta com o passado." },
          { key: "Conselho", value: "Olhe para a pessoa real que está à sua frente hoje e pare de cobrar dela a conta do que outros lhe fizeram no passado." },
          { key: "Previsão", value: "Reaproximação de alguém do passado ou conversa direta de acerto do que ficou pendente." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Cliente antigo e fiel voltando, nome e experiência de trabalho valorizados, herança ou processo antigo destravando, ou bom resultado em ofício de cura, ensino e tradição." },
          { key: "Negativo", value: "Dívidas antigas cobrando juros pesados, litígios familiares por bens, repetição de erros financeiros dos pais e caminho de dinheiro fechado: trabalho que não rende e ganho que não fica na mão." },
          { key: "Cara", value: "Pendência antiga ou promessa não cumprida pesando sobre o dinheiro: ganho que não fica, conta velha cobrando. O acerto com a linhagem vem junto de pôr a conta em ordem." },
          { key: "Coroa", value: "Dívida concreta (imposto atrasado, disputa de partilha, dívida no banco ou sociedade de família mal resolvida) que exige renegociação." },
          { key: "Conselho", value: "Coloque as contas do passado em ordem antes de dar passos maiores: limpe o nome, cumpra o acordado e honre sua experiência." },
          { key: "Previsão", value: "Nome limpo de novo, pagamento antigo que finalmente sai ou acerto de pendência velha." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Amparo direto das falanges de cura (Povo dos Hospitais e das Almas), leitura certeira de problema antigo e cabeça em paz." },
          { key: "Negativo", value: "Sofrimento que aparece no corpo, angústia no peito, insônia, choro sem causa aparente, absorver a dor dos outros ou peso de espírito encostado." },
          { key: "Cara", value: "Peso de alma perdida ou de parente morto grudado na pessoa, pedindo caminho. Isso se confirma no jogo junto das outras caídas, não por sensação sozinha." },
          { key: "Coroa", value: "Atenção a doença que vem da família, nervos, tristeza depois de luto e desgaste prolongado." },
          { key: "Conselho", value: "Separe o que é dor sua do que é peso dos outros e dos mortos. Trabalho de limpeza é com o Tata; sintoma que continua é médico também." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela memória e pelo amparo dos mortos: lembrar exatamente como o inimigo age, usar a experiência acumulada e contar com a proteção da ancestralidade." },
          { key: "Derrota", value: "Ser vencido pelo cansaço, cair duas vezes no mesmo golpe de inimigo antigo ou deixar culpa e pena desarmarem a guarda." },
          { key: "Cara", value: "Envio de alma perturbada, feitiço na lomba ou no cruzeiro das almas, ou cobrança espiritual antiga pedindo cuidado." },
          { key: "Coroa", value: "Rival antigo que retorna, disputa familiar prolongada, ex-sócio/ex-parceiro rancoroso ou processo judicial que se arrasta há anos." },
          { key: "Como vencer", value: "Vá à raiz histórica do conflito, não tenha pena de quem já provou deslealdade no passado e encerre a dívida de uma vez por todas." },
          { key: "Inimigo típico", value: "Pessoa do seu próprio passado, parente ressentido ou adversário que conhece suas feridas antigas e tenta usá-las contra você." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Continuidade honrada do que a família deixou, colheita do que foi plantado com sacrifício no passado e proteção espiritual da coroa por toda a vida." },
          { key: "Negativo", value: "Risco grave de repetir a mesma tragédia, solidão ou fracasso dos pais ou avós se não enxergar o que se repete." },
          { key: "Cara", value: "Responsabilidade espiritual que não passa para outro: a pessoa é quem foi escolhida para acertar e levantar a linha da família." },
          { key: "Coroa", value: "O futuro se decide pelo jeito de cuidar da herança, do sobrenome e das lições da vida." },
          { key: "O que pode mudar", value: "Enxergar com clareza o que se repete na família e fazer, com coragem, um final diferente." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Marca forte de ligação com os Bakulu, os ancestrais: linhagem de rezadeira, curador, conselheiro e matriarca ou patriarca que continua velando pela família do outro lado." },
          { key: "Negativo", value: "Dor passada de geração em geração: repetição de datas e idades de crise na família, culpa ensinada pela religião imposta, costume de aceitar pobreza e sofrimento, e morto que partiu em desespero sem cuidado." },
          { key: "Cara", value: "Coroa governada pelo Reino das Almas: escuta fina desde o nascimento e autoridade para cuidar dos mortos e da memória da família." },
          { key: "Coroa", value: "Peso direto da família: nome repetido, segredo de filiação, filho criado por avó e força da memória de mãe e pai." },
          { key: "Pacto de Raiz & Linhagem", value: "Quem veio antes sustenta esta coroa por trás. Honrar esse sangue é ganhar a vida, firmar a casa e não repetir a dor que eles carregaram; viver na culpa não acerta nada com morto nenhum." },
          { key: "Conselho", value: "Separe a dor que é sua da dor que veio da família. Acerte o que ficou pendente com a linhagem, pare de repetir o padrão e viva a sua vida com as suas escolhas." },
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
      note: "Governo tradicional de quem conduz as almas e guarda a memória da família."
    },
    territoriesAndMysteries: {
      title: "Espaços Ancestrais, Elevações & Casa de Cura das Almas",
      items: [
        {
          label: "Lomba Alta, Morros e Elevações Sagradas",
          category: "Relevos de Terra & Altitude",
          badge: "LOMBA / ELEVAÇÃO",
          description: "Topos de morros e subidas íngremes onde o fumo e o ponto cantado ecoam longe. Ponto de firmeza de Exu Sete Lombas e Maria Mulambo das Sete Lombas."
        },
        {
          label: "Vigílias, Velórios e Espaços de Despedida",
          category: "Limiares de Transição do Espírito",
          badge: "VELÓRIO / DESLIGAMENTO",
          description: "Ambientes e momentos de separação entre o corpo e o espírito. Território de Exu Marabá e Pombagira das Almas para corte de amarras dolorosas e alívio do luto."
        },
        {
          label: "Casa de Cura das Almas",
          category: "Cura, Descarrego & Encaminhamento",
          badge: "CASA DE CURA / ALMAS",
          description: "Falanges de curadores e rezadeiras lideradas por Exu Curador e Maria Quitéria: tiram carga pesada de demanda, afastam espírito encostado e encaminham quem precisa seguir."
        },
        {
          label: "Almas das Matas, Cruzeiros Antigos e Kalungas Rurais",
          category: "Ancestralidade da Terra",
          badge: "MATA & CALUNGA / RAIZ",
          description: "Espíritos antigos de rezadeiros e guerreiros firmados sob a copa de árvores e cemitérios rurais esquecidos. Trazem serenidade, disciplina férrea e firmeza de cabeça."
        },
        {
          label: "Almas do Oriente e Magia das Resinas Sagradas",
          category: "Alquimia Sutil & Resinas",
          badge: "ORIENTE / DEFUMAÇÃO FINA",
          description: "Trabalhos com resinas finas (mirra, benjoim, olíbano) e pós liderados por Exu Sete Poeiras para fechamento de corpo e corte de demanda."
        }
      ]
    },
    peoples49: [
      { name: "Povo/Legião da Lomba", rulers: "Exu Sete Lombas e Maria Mulambo das Sete Lombas", description: "Guarda a subida da lomba das Almas: fardo nas costas, luto que pesa e passo firme até o topo." },
      { name: "Povo/Legião dos Velórios", rulers: "Exu Marabá e Pombagira das Almas (Povo dos Velórios)", description: "Guarda despedida e velório: corta a ligação recente entre morto e vivo e cuida da dor de quem ficou." },
      { name: "Povo/Legião dos Hospitais e Templos", rulers: "Exu Curador e Pombagira Maria Quitéria", description: "Guarda a fronteira entre vida e morte em hospital e casa de cura: recolhe quem parte e trata peso que adoece o corpo." },
      { name: "Povo/Legião das Almas da Mata", rulers: "Exu das Matas e Pombagira das Matas (Almas da Mata)", description: "Mortos antigos de mata e roça, gente que sabia da terra e da folha: guarda saber antigo e cura pelo chão." },
      { name: "Povo/Legião das Almas da Kalunga Pequena", rulers: "Exu Tatá Caveira e Rosa Caveira", description: "Guarda as almas do cemitério e a ordem dos mortos: justiça sobre o que ficou pendente entre vivo e morto." },
      { name: "Povo/Legião das Almas da Kalunga Grande", rulers: "Exu Sete Almas e Pombagira Sete Almas", description: "Guarda quem morreu no mar e nas águas: travessia, saudade de longe e peso levado para o fundo." },
      { name: "Povo/Legião das Almas do Oriente", rulers: "Exu Sete Poeiras e Pombagira Sete Poeiras", description: "Mortos de saber antigo, reza e cura: conhecimento guardado de geração em geração e defesa da coroa." },
    ],
  },
  {
    id: "lira",
    name: "Reino da Lira",
    subhead: "Território da rua, do desejo, do dinheiro e da palavra que convence",
    essentialQuestion: "O que está sendo desejado, negociado, comunicado ou colocado em circulação entre pessoas?",
    principle: "Rua, desejo e dinheiro girando",
    movement: "Atrair, convencer, trocar, conquistar, negociar",
    humanField: "Dinheiro, sexo, arte, venda, noite, nome na rua e palavra que convence",
    keyPhrase: "A Lira gira desejo, dinheiro e palavra na rua; quem não controla o gasto perde o que ganhou.",
    fundamento: "A Lira não é só música nem só cabaré. É a rua onde gente negocia desejo, dinheiro, atenção, prazer, nome e respeito. Praça, mercado, feira, bar, casa noturna, venda, arte e conversa que convence: onde o valor depende do que o outro vê, quer e aceita pagar, ali a Lira responde. Exu Lucifér governa este reino com Maria Padilha: liberdade de ser e de viver, quebra de corrente e de dogma, soberania de quem trabalha, constrói e manda na própria vida. A Lira abre dinheiro e desejo, mas cobra verdade no acordo e controle do gasto: aparência sem caixa vira dívida, e palavra bonita sem entrega vira nome sujo na praça.",
    whenFavorable: [
      "Palavra boa, presença forte e jeito para atrair gente e cliente",
      "Dinheiro entrando e girando, venda andando e cliente novo",
      "Nome conhecido na rua e respeito pelo trabalho",
      "Jeito para negociar e fechar acordo sem briga",
      "Prazer, festa e gente por perto querendo estar junto"
    ],
    whenTension: [
      "Aparência que engana, promessa vazia e conversa torta",
      "Gente falsa e relação só por dinheiro ou só por sexo",
      "Gasto para aparecer, conta estourada e dívida",
      "Vício da noite e viver dependendo do aplauso dos outros",
      "Relação e acordo sem base, que desmancham na primeira dificuldade"
    ],
    domains: {
      love: "No amor, a Lira é atração, desejo, corpo que se quer e conquista. Ela junta duas pessoas pelo desejo, mas sozinha não garante vida construída junto: compromisso, respeito e presença são outra conversa. O lado fechado é relação só de aparência, interesse e tesão passageiro, com ciúme e infidelidade.",
      financial: "No dinheiro, a Lira é venda, comércio, arte, mostrar o trabalho na rua, cliente chegando e dinheiro girando. É reino forte para ganhar; o perigo é gastar na mesma velocidade, por vaidade e aparência, e terminar sem nada guardado.",
      spiritual: "No fundamento, a Lira responde por encanto, atração, palavra que convence e nome na rua, sob Exu Lucifér e Maria Padilha, com o Povo do Ouro, do Cabaré, dos Malandros, do Comércio e das Praças. Cobra liberdade com responsabilidade: desejo e dinheiro sem comando viram vício e dívida."
    },
    cowrieNumber: 6,
    cowrieSignificance: "6 búzios abertos — a Lira responde: rua, desejo, dinheiro e palavra. Mostra o que está girando entre as pessoas e o que a rua cobra.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa sociável, de conversa fácil e poder de convencimento, que sabe se apresentar e negociar. Gosta de reconhecimento e influencia gente pela conversa, pelo encanto e por enxergar a chance na hora." },
          { key: "Maioral +", value: "Fala com confiança, faz amizade e contato, enxerga chance de negócio e usa o encanto com generosidade e iniciativa." },
          { key: "Maioral −", value: "Pode depender demais de aprovação, usar a sedução para manipular, gastar para impressionar ou prometer mais do que consegue entregar." },
          { key: "Cara", value: "Na Lira, desejo, arte e negociação circulam entre pessoas. Voz e olhar encantam, o ponto cantado chama, o perfume firma, e Exus e Pombagiras da Lira respondem pelo que se quer atrair." },
          { key: "Coroa", value: "Jeito para comandar venda, política, arte, comunicação, evento, direito e qualquer lugar onde imagem, palavra e negociação decidem o resultado." },
          { key: "Conduta do Reino", value: "Move gente pela conversa e pelo encanto. O erro deste jeito é viver do aplauso dos outros e gastar para aparecer; contato só vira ganho quando fecha acordo e guarda o dinheiro." },
          { key: "Conselho", value: "Use a conversa para fechar acordo de verdade, cobre o combinado e acompanhe cada gasto. Não compre nome na rua com promessa e despesa que o caixa não sustenta." },
          { key: "Tendência", value: "Nome aparecendo mais, convite chegando, contato importante e exposição na rua." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Atração sexual forte, paixão acesa, poder de conquista em alta, encontro marcante, alegria de viver a dois e desejo renovado na relação." },
          { key: "Negativo", value: "Relação baseada apenas em aparência, interesse ou tesão passageiro; jogos de sedução e ciúme, infidelidade, triangulações de cabaré ou vazio afetivo depois que a festa acaba." },
          { key: "Cara", value: "No amor, a força da Lira atua pela atração e pelo encanto sobre a relação. O que decide é fato: os dois se respeitam, aparecem e sustentam o acordo, ou só há desejo e confusão." },
          { key: "Coroa", value: "A questão passa pela vida social do casal, exposição, dinheiro dividido e necessidade de distinguir paixão do momento de parceria firme." },
          { key: "Conselho", value: "Veja se a atração vem com respeito, presença e continuidade. Desejo forte no começo não é prova de compromisso: converse claro sobre o que cada um quer e cobre atitude, não promessa." },
          { key: "Previsão Positiva", value: "Mantida a abertura, tende a surgir aproximação intensa ou, se já houver relação, o desejo pode se renovar. Sem os dois quererem, o movimento fica só na paixão inicial." },
          { key: "Previsão Negativa", value: "Se ciúme, sedução de duas caras ou falta de clareza continuarem, a relação tende a oscilar e perder confiança. Sem conversa franca, a atração vira desgaste e afastamento." },
          { key: "Previsão", value: "Encontro envolvente, declaração intensa ou movimentação rápida e apaixonada na vida afetiva." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Dinheiro girando rápido: venda disparando, cliente novo atraído pelo seu nome, contrato bom fechado, comissão alta e nome respeitado na rua." },
          { key: "Negativo", value: "Dinheiro que entra pela porta da frente e sai pelo ralo da vaidade; ostentação sem caixa, calote de cliente que encanta, aposta arriscada ou golpe na venda." },
          { key: "Cara", value: "A linha do Ouro e do Comércio da Lira responde direto: firmeza de atração multiplica o giro do negócio." },
          { key: "Coroa", value: "O ponto é mostrar o trabalho na rua, negociar duro, fechar venda e controlar cada real que entra e sai." },
          { key: "Conselho", value: "Transforme nome conhecido em dinheiro guardado; nunca gaste por conta do dinheiro que ainda não entrou." },
          { key: "Previsão", value: "Entrada forte de dinheiro por venda, acordo ou trabalho mostrado na rua." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Corpo com força, desejo saudável, entusiasmo, ânimo de volta, brilho pessoal restaurado e confiança firme." },
          { key: "Negativo", value: "Desgaste por excesso da noite (álcool, fumo, noitada, exagero na comida ou no sexo), estresse por exposição e inveja lançada sobre aparência e brilho." },
          { key: "Cara", value: "Inveja e gente que só suga, atraídas pela exposição na rua, pesando no corpo e no ânimo. Guarda firme e limpeza vêm junto de moderar o excesso da noite." },
          { key: "Coroa", value: "Necessidade de moderar excessos, cuidar do coração, fígado, pressão e sono sem perder a alegria de viver." },
          { key: "Conselho", value: "Mande nos seus prazeres antes que eles mandem no seu corpo: corte o excesso de álcool, noite e comida, durma direito e cuide de coração, fígado e pressão." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pela conversa afiada, nome bem falado na rua, acordo com gente de poder, força do ouro e encanto que desarma o inimigo na mesa de negociação." },
          { key: "Derrota", value: "Queda por escândalo público, fofoca difamatória, soberba de achar que já ganhou, golpe de estelionatário ou armadilha armada através de sedução/interesse." },
          { key: "Cara", value: "Feitiço de fascinação, amarração ou demanda para quebrar o brilho, sujar o nome na praça e secar o cliente da pessoa." },
          { key: "Coroa", value: "Guerra de nome, disputa por cliente, chantagem ou traição de quem se aproximou por interesse." },
          { key: "Como vencer", value: "Mantenha a cabeça fria, proteja seu nome na rua, controle o dinheiro e vença pelo respeito e pela conversa bem feita." },
          { key: "Inimigo típico", value: "Falso amigo bajulador, rival invejoso do seu brilho ou pessoa sedutora que usa o charme como arma de golpe." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Subida para a frente da cena: caminho de riqueza, nome reconhecido, comando entre os seus, bom resultado na arte ou na venda e vida farta." },
          { key: "Negativo", value: "Risco de construir fachada bonita sem base, terminando cercado de interesseiro quando o dinheiro apertar." },
          { key: "Cara", value: "Marca forte das linhas reais da Lira na coroa: liberdade, palavra, desejo e dinheiro sob comando de quem governa este reino." },
          { key: "Coroa", value: "O destino se cumpre no centro da cidade, no negócio, na conversa com muita gente e na conquista de sustento próprio." },
          { key: "O que pode mudar", value: "Use a capacidade de atrair chance junto com controle do gasto para sustentar o que conquistou." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Herança de sangue de artista, músico, comerciante nato, cigano, boêmio e gente de presença forte que abriu porta pelo talento, pela beleza e pela palavra." },
          { key: "Negativo", value: "Padrão familiar marcado por fortunas ganhas e perdidas na noite, jogos, boemia descontrolada, adultérios, filhos fora do casamento, escândalos familiares ou disputas por ouro e vaidade." },
          { key: "Cara", value: "Marca de Raiz da Corte da Lira na coroa: Exus e Pombagiras de atração forte, realeza, malandragem e ouro, que cobram postura altiva e inteligência afiada." },
          { key: "Coroa", value: "História de família da cidade e do comércio, marcada pela luta para subir de vida, pela venda, pela beleza e pelo nome na comunidade." },
          { key: "Pacto de Raiz & Linhagem", value: "Esta linhagem entregou encanto e palavra: o acerto é ganhar com dignidade e guardar o que ganhou, sem repetir o excesso de noite, jogo e gasto que derrubou os antigos." },
          { key: "Conselho", value: "Honre o talento herdado do sangue transformando encanto e palavra em bem guardado, conta paga e respeito que dura." },
        ]
      }
    ],
    distinctionKey: "A Lira atrai e faz girar; guardar o que ganhou é conduta de quem consulta.",
    esotericCorrespondences: {
      day: "Domingo",
      planet: "Sol",
      metal: "Ouro",
      element: "Fogo / Ouro",
      note: "Sol e ouro representando o brilho, a visibilidade, o valor e a nobreza da palavra."
    },
    rulersTradition: {
      exu: "Exu Lucifér / Rei da Lira",
      pombagira: "Maria Padilha Rainha da Lira",
      note: "Soberanos do Reino da Lira: Exu Lucifér, Rei da Lira, e Maria Padilha, Rainha da Lira."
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
          description: "O território do magnetismo, da elegância impecável e da diplomacia diante dos poderosos. Ponto de firmeza de Maria Padilha e Exu Rei dos Cabarés para atração e prestígio."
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
      { name: "Povo/Legião do Inferno", rulers: "Exu Rei dos Sete Infernos e Pombagira Rainha dos Sete Infernos", description: "Sob Exu Lucifér e Maria Padilha, responde na quebra da ordem imposta e da corrente que prende a pessoa: liberdade sem meia medida." },
      { name: "Povo/Legião do Cabaré", rulers: "Exu Rei dos Cabarés e Rainha dos Cabarés", description: "Guarda casa noturna, desejo e negociação da noite: atração, acordo de cama e de dinheiro, e corte de relação que só usa." },
      { name: "Povo/Legião dos Malandros", rulers: "Zé Pelintra e Maria Navalha", description: "Guarda rua, boemia e jogo de cintura: protege trabalhador da noite, desvia armadilha e resolve peleja na conversa." },
      { name: "Povo/Legião do Oriente", rulers: "Exu Pagão e Pombagira do Oriente", description: "Guarda rota de comércio, gente que viaja e saber de fora: ganho em praça nova e leitura do que vem pela frente." },
      { name: "Povo/Legião do Ouro", rulers: "Exu Chama Dinheiro e Pombagira Chama Dinheiro", description: "Guarda dinheiro girando: venda, cliente fiel, cobrança de devedor e bem guardado que fica." },
      { name: "Povo/Legião das Praças", rulers: "Exu Veludo da Lira e Pombagira Sete Saias", description: "Guarda praça e centro da cidade: nome falado na rua, gente reunida, boato e respeito conquistado em público." },
      { name: "Povo/Legião do Comércio", rulers: "Exu Cigano e Pombagira Cigana das Sete Saias", description: "Guarda quem vende e quem compra: devedor pagando o combinado, concorrente barrado e cliente chegando." },
    ],
  },
  {
    id: "praia",
    name: "Reino da Praia (Kalunga Grande)",
    subhead: "Território da água que vai e volta, da viagem e da distância",
    essentialQuestion: "O que está se movimentando, chegando, partindo ou mudando de forma?",
    principle: "Água que vai e volta",
    movement: "Mexer, levar, dissolver, renovar, espalhar",
    humanField: "Viagem, distância, sentimento, venda para longe e começo novo",
    keyPhrase: "A Praia mexe com viagem, distância e maré que renova; sem direção, o dinheiro vai e volta e nada firma.",
    fundamento: "A Praia é a Kalunga Grande: mar, rio, foz, porto, costão e areia onde a onda quebra. Não é terra firme nem é mar aberto; é beira que muda com a maré. É reino de viagem, distância, chegada e partida, venda para longe, gente de fora e começo novo depois da lavagem nas águas. A água leva o peso embora e traz chance de longe, mas também espalha: plano que muda toda hora, humor e dinheiro subindo e descendo como maré, nada firmando. Quem responde aqui cobra direção e reserva: saber a hora de ir com a maré e a hora de firmar o pé na areia.",
    whenFavorable: [
      "Chance vinda de longe e praça nova para vender",
      "Viagem ou mudança de cidade que abre caminho",
      "Peso antigo lavado nas águas e alívio no corpo e na cabeça",
      "Dinheiro girando na venda para longe e contato novo de fora",
      "Jeito de se firmar em lugar novo depois de tempo parado"
    ],
    whenTension: [
      "Instabilidade e dificuldade de firmar qualquer coisa",
      "Sentimento subindo e descendo e atrapalhando a decisão",
      "Dinheiro entrando e saindo sem ficar nada guardado",
      "Força espalhada em plano demais, sem base firme",
      "Humor, dinheiro e plano subindo e descendo como maré"
    ],
    domains: {
      love: "No amor, a Praia é distância, viagem, encontro e desencontro, relação que se renova ou que esfria com a ausência. Pode trazer gente de longe e começo novo. O lado fechado é relação em ida e volta sem fim, sem acordo firme sobre o futuro dos dois.",
      financial: "No dinheiro, é venda para outra região, comércio à distância, turismo, transporte e cliente de longe. Dinheiro gira rápido neste reino; o perigo é não guardar reserva na maré cheia e ficar descoberto na vazante.",
      spiritual: "No fundamento, são as águas da Kalunga Grande: mar, rio, cachoeira, porto e vento da costa, com Rei e Rainha das Praias, Marinheiros e Povo do Mar. A água lava o peso e leva embora; também cobra respeito à maré, porque quem entra sem saber nadar se afoga."
    },
    cowrieNumber: 7,
    cowrieSignificance: "7 búzios abertos — a Praia responde: água, viagem, distância e renovação. Mostra o que está chegando, partindo e mudando de forma.",
    oracleCaidas7: [
      {
        caidaNumber: 1,
        title: "1ª Caída: Personalidade & Estado Atual",
        items: [
          { key: "Núcleo", value: "Pessoa que sente o ambiente rápido, se adapta e precisa de movimento e liberdade. Percebe mudança de humor e de lugar com facilidade; rotina dura demais faz a pessoa se sentir presa e querer partir." },
          { key: "Maioral +", value: "Força para atravessar mudança, boa leitura do sentimento dos outros, capacidade de recomeçar e abertura para gente e experiência diferente. Com a cabeça no lugar, junta sensibilidade e liberdade sem se prender à mágoa." },
          { key: "Maioral −", value: "Oscilação de humor pode atrapalhar a rotina; pode evitar conversa e responsabilidade incômoda, mudar de direção sem concluir o que começou e espalhar tempo e dinheiro." },
          { key: "Cara", value: "Na Praia, a água movimenta o que chega e o que parte, desfazendo situação travada e renovando o caminho. A pessoa sente mais o ambiente e a mudança de tempo, e a oscilação dela é de maré e de sensibilidade, não de demanda de fora." },
          { key: "Coroa", value: "Vida prática marcada por deslocamento, viagem, venda para longe, troca de trabalho e facilidade para lidar com gente de lugar e costume diferente." },
          { key: "Conduta do Reino", value: "Adapta-se rápido e percebe mudança com facilidade. A força deste jeito é mudar de rota sem perder a liberdade; o erro é não firmar em nada e largar tudo começado." },
          { key: "Conselho", value: "Escolha uma prioridade, mantenha uma rotina que caiba na vida real e conclua uma coisa antes de abrir outra. Mude de rota por decisão, não para fugir de cobrança." },
          { key: "Previsão Positiva", value: "Se mantiver a abertura para mudança com prioridade clara, tende a surgir mudança útil de ambiente ou chance nova. A iniciativa pode virar recomeço sem espalhar dinheiro." },
          { key: "Previsão Negativa", value: "Se a fuga de cobranças e a falta de constância continuarem, mudanças de ambiente ou de planos tendem a se repetir sem encerrar as pendências, ampliando o desgaste e a dispersão." },
          { key: "Tendência", value: "Movimentação rápida, viagem, mudança de ambiente ou chegada de uma onda renovadora no cenário atual." },
        ]
      },
      {
        caidaNumber: 2,
        title: "2ª Caída: Vida Amorosa & Sentimental",
        items: [
          { key: "Positivo", value: "Lavagem de mágoa antiga, romance que ganha frescor, viagens a dois ou encontro apaixonante com alguém de fora do seu círculo habitual." },
          { key: "Negativo", value: "Relação em regime de maré (ida e vinda sem fim), instabilidade no amor, distância esfriando a ligação ou parceiro que escorrega e foge de compromisso firme." },
          { key: "Cara", value: "Atração forte das águas atuando sobre o coração: pede limpeza de mágoa ou firmeza de encanto na força das Pombagiras da Praia." },
          { key: "Coroa", value: "Questões práticas de distância geográfica, mudanças de rotina, viagens de trabalho ou falta de ancoragem concreta no dia a dia do casal." },
          { key: "Conselho", value: "Solte o que já passou e, se quiser que o amor fique, feche acordo concreto: presença, rotina dos dois e palavra cumprida, mesmo com distância." },
          { key: "Previsão", value: "Mudança de ares, viagem, notícia vinda de longe ou virada emocional no relacionamento." },
        ]
      },
      {
        caidaNumber: 3,
        title: "3ª Caída: Vida Material, Trabalho & Finanças",
        items: [
          { key: "Positivo", value: "Negócio passando da fronteira da cidade: venda pela internet, venda para fora, transporte, turismo, mudança de cidade vantajosa e dinheiro girando forte." },
          { key: "Negativo", value: "Renda oscilando em marés de fartura seguidas de seca, dinheiro que escorre sem reserva, negócios sem base fixa ou prejuízos com transporte e distância." },
          { key: "Cara", value: "O dinheiro depende de movimento e limpeza nas águas: parada espiritual trava o giro do ganho." },
          { key: "Coroa", value: "Chance concreta em praça nova, cliente de outra região e necessidade urgente de criar reserva de dinheiro." },
          { key: "Conselho", value: "Aproveite o tempo de dinheiro girando para fazer o negócio crescer, mas guarde reserva para o tempo fraco não te pegar descoberto." },
          { key: "Previsão", value: "Praça nova se abrindo, viagem de trabalho ou mudança boa de lugar de atuação." },
        ]
      },
      {
        caidaNumber: 4,
        title: "4ª Caída: Saúde & Espiritualidade",
        items: [
          { key: "Positivo", value: "Limpeza forte do corpo e da cabeça, peso emocional descarregado, melhora da circulação e limpeza pelo sal e pelo vento do mar." },
          { key: "Negativo", value: "Retenção de líquido, oscilação brusca de sentimento, tontura, labirintite, cansaço por deslocamento demais ou absorção de carga pesada em ambiente úmido." },
          { key: "Cara", value: "Peso pedindo limpeza nas águas da Kalunga Grande, com o povo do mar levando a carga embora. Trabalho é com o Tata; corpo com sintoma continua pedindo médico." },
          { key: "Coroa", value: "Cuidar de água no corpo, rim, sono e rotina firme durante viagem ou mudança." },
          { key: "Conselho", value: "Saia do lugar parado: firme horário de sono e de trabalho, mexa o corpo, corte o que pesa e volte a circular. Tristeza que não passa também é caso de médico." },
        ]
      },
      {
        caidaNumber: 5,
        title: "5ª Caída: Vitória & Demanda",
        items: [
          { key: "Vitória", value: "Vitória pelo movimento da maré: não oferecer alvo fixo ao inimigo, contornar a barreira com agilidade ou varrer a oposição como onda de tempestade." },
          { key: "Derrota", value: "Perder o pé em terreno movediço (lodo), deixar-se levar pela tempestade emocional do adversário ou fugir da disputa por falta de firmeza." },
          { key: "Cara", value: "Trabalho feito no lodo, no mangue ou nas águas para desorientar, embriagar o juízo ou afundar a estabilidade da pessoa." },
          { key: "Coroa", value: "Cenário de dinheiro ou trabalho instável, mudança brusca de regra no jogo ou problema de transporte e distância." },
          { key: "Como vencer", value: "Não ofereça alvo parado: mude de posição antes de ser cercado, guarde prova, proteja o dinheiro e avance por onde a barreira está fraca." },
          { key: "Inimigo típico", value: "Adversário escorregadio, inconstante e dissimulado, ou crise externa que muda de forma a todo instante." },
        ]
      },
      {
        caidaNumber: 6,
        title: "6ª Caída: Destino & Caminhos",
        items: [
          { key: "Positivo", value: "Horizonte amplo, mudança de lugar feliz, ligação com gente de outro estado ou país, liberdade de movimento e renovação completa de vida." },
          { key: "Negativo", value: "Destino de viajante sem porto: começar tudo de novo em vários lugares sem nunca firmar casa ou bem." },
          { key: "Cara", value: "Aliança espiritual profunda com a Kalunga Grande, o Povo do Mar, dos Rios e dos Ventos guiando as grandes travessias da sua vida." },
          { key: "Coroa", value: "Mudança provável de cidade, país, ramo ou jeito de viver, trazendo crescimento e ar novo." },
          { key: "O que pode mudar", value: "Juntar coragem de ir longe com firmeza para firmar casa, bem e trabalho onde a vida rende." },
        ]
      },
      {
        caidaNumber: 7,
        title: "7ª Caída: Ancestralidade & Raiz de Coroa",
        items: [
          { key: "Positivo", value: "Memória viva da Kalunga Grande (o oceano atravessado pelos antepassados): linhagem de navegadores, pescadores, imigrantes, povos litorâneos e ribeirinhos que sobreviveram às maiores tempestades e refizeram a vida além-mar." },
          { key: "Negativo", value: "Ferida ancestral de desenraizamento, diáspora, separação familiar por oceanos ou distâncias, parentes que sumiram no mundo sem deixar rastro e sensação crônica de não pertencer a lugar nenhum." },
          { key: "Cara", value: "Guarda de raiz firmada na Kalunga Grande: movimento das águas, limpeza do peso antigo e virada de sorte para quem respeita a maré." },
          { key: "Coroa", value: "Família formada pelo encontro de pessoas de terras distantes, portos, litorais ou rios, marcada pelo movimento contínuo." },
          { key: "Pacto de Raiz & Linhagem", value: "Este sangue venceu travessia de mar aberto e de terra distante: honrar os ancestrais é transformar mudança de lugar em conquista, com casa e sustento firmados." },
          { key: "Conselho", value: "Pare de repetir a fuga da família: quando o tempo aperta, firme o pé, acerte a conta e construa casa e sustento em vez de partir de novo sem base." },
        ]
      }
    ],
    distinctionKey: "Maré cheia traz chance e dinheiro; maré vazante leva o peso e cobra reserva.",
    esotericCorrespondences: {
      day: "Sexta-Feira",
      planet: "Vênus",
      metal: "Cobre",
      element: "Água",
      note: "Vênus e cobre associados ao magnetismo fluido, às marés e às conexões distantes."
    },
    rulersTradition: {
      exu: "Exu Rei das Praias",
      pombagira: "Pombagira Rainha das Praias",
      note: "Governo tradicional de quem comanda mar aberto, costão, porto e marinheiro."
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
      { name: "Povo/Legião dos Rios", rulers: "Exu dos Rios e Pombagira dos Rios", description: "Guarda água doce e corredeira: movimento que contorna a pedra e segue até o mar, sem parar o sustento." },
      { name: "Povo/Legião das Cachoeiras", rulers: "Exu das Sete Cachoeiras e Pombagira das Sete Cachoeiras", description: "Guarda queda d'água: força que bate, lava peso antigo e desfaz ilusão e demanda pesada." },
      { name: "Povo/Legião das Pedras", rulers: "Exu Pedra Lisa e Pombagira da Pedra Preta", description: "Guarda rochedo e costão do mar: firmeza de pedra contra onda, inveja e demanda que bate e volta." },
      { name: "Povo/Legião dos Marinheiros", rulers: "Exu Marinheiro e Pombagira Maria do Cais", description: "Guarda porto, cais e rota de mar: travessia, gente de longe, comércio e limpeza de carga nas águas salgadas." },
      { name: "Povo/Legião do Lodo", rulers: "Exu do Lodo e Pombagira do Lodo", description: "Guarda fundo escuro da água, mangue e lama: o que se esconde no fundo, demanda enterrada na água e corte do que apodrece escondido." },
      { name: "Povo/Legião do Mar", rulers: "Exu Maré (Povo do Mar) e Pombagira Menina da Praia", description: "Guarda mar aberto e onda grande: movimento de maré cheia e vazante, chance de longe e peso levado para o fundo." },
      { name: "Povo/Legião dos Ventos", rulers: "Exu Ventania e Pombagira Rosa dos Ventos", description: "Guarda vento da costa e tempestade: mudança rápida, notícia que chega de longe e varredura do que estava parado." },
    ],
  }
];

export const kingdomCombinations28: KingdomCombination[] = [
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
    financial: "Proposta chegando de vários lados ao mesmo tempo e necessidade de escolher a frente principal de ganho.",
    spiritual: "Abertura e fechamento de caminho na Encruzilhada, com a guarda de quem responde na rua. O trabalho, quando indicado, é definido pelas demais caídas e pela casa.",
    personalityImpact: "Pessoa que enxerga caminho aberto rápido, negocia bem e precisa de liberdade para escolher. Ganha quando fecha uma decisão e sustenta a palavra; perde quando abre caminho demais e não conclui nenhum.",
    ancestralImpact: "Família que mudou de cidade, trocou de ofício e teve de escolher caminho cedo para sobreviver. A decisão de hoje repete esse jeito antigo de abrir estrada; o acerto é firmar no caminho escolhido."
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
    financial: "Processo retido liberado, cargo de comando conquistado e vitória sobre trava de papelada e de autoridade.",
    spiritual: "Guarda e mediação nos Cruzeiros: passagem protegida, limite respeitado e demanda atravessada cortada por quem guarda o cruzeiro.",
    personalityImpact: "Pessoa firme na crise, que assume responsabilidade, põe limite e ajuda os outros a atravessar mudança difícil. Perde quando carrega peso que não é seu e fica presa no meio da travessia.",
    ancestralImpact: "Família que atravessou fronteira, mudou de lugar ou sustentou os seus em tempo de crise. Alguém antes guardou a passagem para os que vieram depois; a cobrança é concluir a travessia sem carregar todo mundo nas costas."
  },
  {
    id: "matas_matas",
    k1: "matas",
    k2: "matas",
    title: "Matas × Matas (Reino Puro)",
    formula: "Raízes e proteção do território",
    summary: "Mata pura: território guardado, raiz funda, corpo e sustento tirados da terra, com crescimento devagar.",
    positive: "Proteção do território, crescimento gradual e valorização do conhecimento.",
    tension: "Isolamento, desconfiança ou conflito por espaço e recursos.",
    love: "Ligação de raiz profunda, lealdade de instinto e proteção dura, mas que exige cuidado contra ciúme de território e fechamento no amor.",
    financial: "Construção firme de bem guardado, terra, casa e negócio próprio que cresce devagar e firma.",
    spiritual: "Raiz, folha e chão de mata: guarda do território e do corpo por quem responde nas Matas, conforme a casa.",
    personalityImpact: "Pessoa observadora, reservada, que mede o chão antes de confiar e prefere resolver na prática. Ganha pelo ofício e pela paciência; perde quando se isola e esconde o problema até crescer.",
    ancestralImpact: "Família ligada à terra, à planta e à caça: gente de roça, mata e quintal, que tirava sustento e remédio do chão. A força da raiz é saber prático e território guardado."
  },
  {
    id: "cemiterio_cemiterio",
    k1: "cemiterio",
    k2: "cemiterio",
    title: "Cemitério × Cemitério (Reino Puro)",
    formula: "Encerramento e transformação na Kalunga",
    summary: "Kalunga Pequena pura: fim do que acabou, terra recebendo o peso e vida refeita depois do corte.",
    positive: "Encerramento do que já terminou, resolução de pendências e possibilidade de recomeço.",
    tension: "Dificuldade para encerrar uma situação ou perdas ligadas à insistência no que não funciona.",
    love: "Fim do jeito antigo da relação, sem volta: ou os dois fecham outro acordo em outra base, ou separam de vez. Recaída no que já faliu só repete o desgaste.",
    financial: "Pagamento total de dívida, fechamento do que dá prejuízo e reconstrução dura sobre base limpa.",
    spiritual: "Encerramento na Kalunga Pequena: a terra recebe o que acabou e corta a ligação com o que já morreu.",
    personalityImpact: "Pessoa direta, que percebe quando uma situação acabou e consegue encerrar o que outros arrastam. Perde quando fica fria, se isola e enterra junto o que ainda sustentava a vida.",
    ancestralImpact: "Família que enterrou os seus, perdeu bem e reconstruiu do zero. Luto antigo ainda pesa em quem ficou; o acerto é encerrar o que morreu sem deixar a tristeza mandar nos vivos."
  },
  {
    id: "almas_almas",
    k1: "almas",
    k2: "almas",
    title: "Almas × Almas (Reino Puro)",
    formula: "Memória e ancestralidade",
    summary: "O Reino das Almas traz o passado, a memória familiar e os ancestrais para o centro da leitura.",
    positive: "Amparo ancestral, reflexão sobre experiências passadas e busca de orientação.",
    tension: "Luto, culpa ou repetição do erro da família, que precisa ser enxergado.",
    love: "Relação com peso grande do passado: mágoa antiga, ex na cabeça e jeito de amar aprendido em casa. Acerto direto do que ficou pendente para o passado não mandar no presente.",
    financial: "Herança resolvida, direito antigo resgatado e dinheiro guiado pelo saber e pela tradição da linhagem.",
    spiritual: "Ancestralidade e memória dos mortos: os Bakulu sustentam e cobram acerto do que ficou pendente. Cobrança de morto só se confirma no jogo.",
    personalityImpact: "Pessoa de memória forte e escuta fina, que percebe o que se repete na família e aconselha com experiência. Perde quando remói mágoa e deixa culpa e saudade decidirem o presente.",
    ancestralImpact: "Alguém na família guardava nome, foto e memória dos mortos, e essa função pode ter caído sobre a pessoa. A cobrança é honrar a linhagem sem carregar a dor de todos."
  },
  {
    id: "lira_lira",
    k1: "lira",
    k2: "lira",
    title: "Lira × Lira (Reino Puro)",
    formula: "Rua, desejo e dinheiro",
    summary: "A Lira concentra a leitura em desejo, dinheiro, conversa, comércio e nome na rua.",
    positive: "Boa circulação para vendas, artes, negociações e vida social.",
    tension: "Vaidade, gastos impulsivos ou relações guiadas apenas pela aparência.",
    love: "Paixão forte, desejo intenso e atração em alta. O cuidado é não reduzir a relação a vaidade e aparência: respeito, presença e acordo é que seguram o casal.",
    financial: "Giro rápido e grande de dinheiro, fechamento de negócio importante, ganho na venda e nome crescendo na praça.",
    spiritual: "Exu Lucifér, Maria Padilha e o Povo do Ouro respondem na Lira: desejo, dinheiro e palavra sob comando, com liberdade e responsabilidade.",
    personalityImpact: "Pessoa de conversa fácil, presença forte e jeito para negociar e atrair gente. Ganha quando fecha acordo e guarda o dinheiro; perde quando vive do aplauso, gasta para aparecer e promete o que não entrega.",
    ancestralImpact: "Família de arte, comércio e vida na rua: gente que vendia, cantava, negociava e fazia o nome na praça. O acerto é transformar encanto e palavra em bem guardado."
  },
  {
    id: "praia_praia",
    k1: "praia",
    k2: "praia",
    title: "Praia × Praia (Reino Puro)",
    formula: "Água que vai e volta e renovação",
    summary: "A Kalunga Grande concentra a leitura em movimento, viagens, mudanças e renovação.",
    positive: "Mudança, lavagem do peso antigo e chance girando.",
    tension: "Instabilidade, dinheiro entrando e saindo sem ficar guardado, e dificuldade de manter uma direção.",
    love: "Relação se renovando ou romance ligado a viagem e distância. Sem acordo firme dos dois, a ida e volta da maré desgasta e esfria a ligação.",
    financial: "Comércio grande, venda pela internet ou para fora, transporte e dinheiro girando rápido.",
    spiritual: "Rei e Rainha das Praias, Marinheiros e Povo do Mar respondem na Kalunga Grande: água que lava o peso e traz chance de longe.",
    personalityImpact: "Pessoa que se adapta rápido, sente o ambiente e precisa de movimento e liberdade. Ganha quando firma direção e reserva; perde quando muda de plano toda hora e nada conclui.",
    ancestralImpact: "Família que viajou, migrou ou viveu do mar e do rio: gente que partiu e refez a vida longe de casa. O acerto é firmar casa e sustento sem repetir a fuga."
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
    positive: "Passagem conquistada depois de escolha lúcida; caminho novo que firma ao superar a etapa necessária.",
    tension: "A pessoa decide mentalmente qual caminho quer seguir, mas permanece travada e incapaz de atravessar a barreira prática diante de si.",
    love: "Decisão na relação que exige atravessar mudança: assumir compromisso, acertar o que ficou pendente entre os dois ou fechar acordo novo.",
    financial: "Chance que depende de passar por papelada, exame ou teste antes de colher o resultado.",
    spiritual: "Caminho aberto na Encruzilhada e passagem guardada no Cruzeiro: a escolha só firma quando a travessia conclui.",
    personalityImpact: "Une cabeça rápida para escolher com firmeza para sustentar a travessia até o fim. Decide e atravessa; o erro é decidir na cabeça e parar diante da barreira prática.",
    ancestralImpact: "Linhagem que tomou decisão dura de ruptura para atravessar fronteira e erguer vida nova. Quem veio antes pagou o preço da passagem; a cobrança é não largar a travessia pela metade."
  },
  {
    id: "encruzilhada_matas",
    k1: "encruzilhada",
    k2: "matas",
    title: "Encruzilhadas + Matas",
    formula: "Caminho + Crescimento",
    summary: "A Encruzilhada abre a escolha e muda o rumo; as Matas fazem o resultado crescer devagar, com material, saber de ofício e continuidade. Decisão ligada a crescimento com raiz, não a ganho rápido.",
    positive: "Escolha bem contada transforma chance em trabalho, ofício e renda que cria raiz. O avanço é aos poucos e depende de preparo e esforço contínuo.",
    tension: "Entrar em chão desconhecido sem preparo ou dividir dinheiro e força entre plano demais deixa tudo pela metade. Cobrar resultado antes de aprender o ofício também trava o ganho.",
    love: "A relação firma quando os dois põem tempo e cuidado. Promessa não é compromisso: o que vale é atitude repetida, presença e acordo cumprido.",
    financial: "Renda nova, proposta de trabalho ou ofício que vende podem surgir. O crescimento é aos poucos: contar custo, aprender o necessário e manter plano que se sustenta.",
    spiritual: "Caminho da Encruzilhada firmado na raiz das Matas: decisão com preparo, tempo e respeito ao chão.",
    personalityImpact: "Enxerga caminho aberto e aprende na prática o que escolheu. Ganha com paciência e ofício; perde quando quer resultado antes de aprender e divide a força entre plano demais.",
    ancestralImpact: "Encontro do sangue andejo das estradas com a raiz de roça e mata: gente que andava e gente que tirava sustento da terra. A força é abrir caminho e fazer o caminho render."
  },
  {
    id: "encruzilhada_cemiterio",
    k1: "encruzilhada",
    k2: "cemiterio",
    title: "Encruzilhadas + Cemitério",
    formula: "Escolha + Encerramento",
    summary: "Decisão importante amarrada ao fim definitivo de alguma coisa. Estrada nova só aparece depois que o que morreu é enterrado.",
    positive: "Coragem de largar caminho esgotado, cortar ligação que só faz mal e começar de novo, sem dívida do passado nas costas.",
    tension: "Insistir em reabrir porta que já fechou e segurar o que faliu, atrasando a própria vida e apodrecendo o resto.",
    love: "Escolha que exige encerrar de vez uma relação ou jeito velho de amar para vida amorosa nova acontecer.",
    financial: "Decisão de cabeça fria: fechar empresa que dá prejuízo, pagar a dívida e largar projeto que não rende, para estancar a perda.",
    spiritual: "Corte na Kalunga Pequena do que bloqueava a decisão: caminho novo só aparece depois que o velho é enterrado.",
    personalityImpact: "Quando decide, encerra de vez: corta o caminho esgotado e não volta para o que enterrou. O erro é demorar para decidir e arrastar o que já morreu.",
    ancestralImpact: "Ancestralidade marcada por corte duro de caminho, partida sem retorno e vida refeita depois de perda total. A cobrança é encerrar por decisão própria, antes que a vida corte à força."
  },
  {
    id: "encruzilhada_almas",
    k1: "encruzilhada",
    k2: "almas",
    title: "Encruzilhadas + Almas",
    formula: "Escolha + Passado",
    summary: "A decisão de hoje está pesando com memória, família e experiência antiga: o passado está sentado na encruzilhada junto da pessoa.",
    positive: "Saber dos antigos clareando a escolha de hoje: decidir com a lição do erro passado, sem repetir a mesma queda.",
    tension: "Repetição do erro da família: decidir por mágoa, culpa ou conta de relação antiga em vez de olhar o fato de hoje.",
    love: "A pergunta é direta: você está escolhendo pela pessoa real na sua frente, ou cobrando dela a conta de amores passados e da família?",
    financial: "Decisão de dinheiro travada pelo medo de faltar, aprendido em casa. Cabeça fria para romper a pobreza que se repete: contar, cobrar e guardar.",
    spiritual: "Aviso direto dos ancestrais na Encruzilhada: a escolha de hoje é lida junto da história da família.",
    personalityImpact: "Cabeça guiada pela memória: usa o que aprendeu com o passado para escolher melhor hoje. O erro é decidir por mágoa, culpa ou conta antiga em vez de olhar o fato de agora.",
    ancestralImpact: "Os Bakulu estão na encruzilhada desta pessoa: a linhagem avisa para não repetir o erro antigo da família na escolha de hoje."
  },
  {
    id: "encruzilhada_lira",
    k1: "encruzilhada",
    k2: "lira",
    title: "Encruzilhadas + Lira",
    formula: "Caminho + Rua e Desejo",
    summary: "Encruzilhada com Lira: o caminho conduz à rua, ao comércio, ao amor e ao nome conhecido.",
    positive: "Cliente multiplicando, proposta boa de dinheiro, atração em alta, amizade nova e chance de negócio.",
    tension: "Promessa bonita sem entrega; escolha guiada só por vaidade, aparência e conversa da noite.",
    love: "Caminho aberto para paquera, conquista forte, encontro prazeroso e vida social movimentada.",
    financial: "Excelente para venda, comércio, mostrar o trabalho, evento e cliente novo chegando por contato certo.",
    spiritual: "Caminho de atração e dinheiro aberto pelas falanges da Lira na Encruzilhada: contato, venda e nome na rua.",
    personalityImpact: "Rápido na conversa, sabe abrir porta na rua e transformar contato em chance de ganho e de relação. O erro é prometer demais, gastar para aparecer e não fechar o acordo.",
    ancestralImpact: "Herança de comerciante, artista de rua e boêmio de cabeça boa, que fez da praça o lugar de ganhar a vida. O acerto é guardar o que a rua rende."
  },
  {
    id: "encruzilhada_praia",
    k1: "encruzilhada",
    k2: "praia",
    title: "Encruzilhadas + Praia",
    formula: "Caminho + Movimento",
    summary: "Caminhos que se abrem através de viagens, mudanças de cidade, contatos com pessoas de fora e novas perspectivas distantes.",
    positive: "Deslocamento bem-sucedido, território novo, ânimo renovado e chance chegando como onda.",
    tension: "Dificuldade de firmar direção porque o cenário muda rápido demais: instabilidade e plano mudando toda hora.",
    love: "Novos encontros trazidos pelo movimento, viagens conjuntas ou relações com pessoas de outra localidade.",
    financial: "Venda para fora, praça nova, turismo ou mercadoria e serviço girando rápido.",
    spiritual: "Estrada que desemboca nas águas: peso lavado na Kalunga Grande e caminho novo vindo de longe.",
    personalityImpact: "Pessoa desenrolada, que enxerga rota onde outros só veem distância. Ganha indo buscar chance longe; perde quando muda de direção toda hora e nada firma.",
    ancestralImpact: "Sangue de viajante e migrante, que cruzou estrada e mar para abrir caminho para quem veio depois. O acerto é transformar movimento em casa e sustento firmados."
  },
  {
    id: "cruzeiro_matas",
    k1: "cruzeiro",
    k2: "matas",
    title: "Cruzeiros + Matas",
    formula: "Travessia + Território Vivo",
    summary: "Travessia para tempo de crescimento com raiz: aprendizado de fundamento, corpo fortalecendo e território guardado.",
    positive: "Fase fraca vencida: saúde e força voltando, com guarda firme da mata sobre corpo e território.",
    tension: "Travessia difícil em chão duro: perigo escondido para quem anda com pressa e sem conhecer o território.",
    love: "A relação vence obstáculo duro e passa a criar raiz, com companheirismo e base firme entre os dois.",
    financial: "Dinheiro posto em aprender ofício e em projeto de anos, começando a atravessar a barreira e firmar.",
    spiritual: "Passagem guardada no Cruzeiro e raiz firmada nas Matas: travessia com preparo, corpo cuidado e território protegido.",
    personalityImpact: "Força calada de resistência: autoridade para pôr limite e paciência de raiz para aguentar o tempo difícil. O erro é aguentar peso demais sem pedir ajuda.",
    ancestralImpact: "Antepassados que guardaram terra e mata e defenderam a família com coragem e saber da terra. A cobrança é proteger o território sem se isolar de todo mundo."
  },
  {
    id: "cruzeiro_cemiterio",
    k1: "cruzeiro",
    k2: "cemiterio",
    title: "Cruzeiros + Kalunga Pequena",
    formula: "Passagem + Fim e terra que recebe",
    summary: "Encerramento definitivo de um tempo, com travessia sem volta: o que acabou fica na terra, e a pessoa passa para outra condição de vida.",
    positive: "Corte completo de demanda antiga e de ligação pesada: quem atravessa sai do outro lado com a vida refeita.",
    tension: "Resistência ao fim que já chegou: dor arrastada por tentar manter de pé o que já desmoronou.",
    love: "Término definitivo da relação ou fim completo do jeito doente dos dois, para viver em outra base ou separar de vez.",
    financial: "Pendência antiga encerrada na lei; fechamento de negócio falido e recomeço do zero com base real.",
    spiritual: "Corte no Cruzeiro Mestre da Kalunga: demanda antiga encerrada, corpo protegido e passagem sem volta para o tempo novo.",
    personalityImpact: "Pessoa que atravessa crise dura sem tremer e corta o problema na raiz. O erro é virar juiz de tudo e encerrar também o que ainda tinha vida.",
    ancestralImpact: "Guarda pesada do Cruzeiro da Kalunga sobre a linhagem: respeito aos mortos e encerramento das cobranças antigas da família, sem arrastar luto para os vivos."
  },
  {
    id: "cruzeiro_almas",
    k1: "cruzeiro",
    k2: "almas",
    title: "Cruzeiros + Almas",
    formula: "Passagem + Mortos / Memória",
    summary: "Conversa e mediação direta com os ancestrais. Travessia de almas, resolução de pendência espiritual e amparo.",
    positive: "Aviso claro dos guardiões e paz depois de acertar a mágoa e honrar quem veio antes.",
    tension: "Morto encostado pesando no corpo e na coroa: peso nos ombros, sono ruim e cabeça confusa.",
    love: "Os dois vencendo dor antiga de família que estava pesando na convivência do casal.",
    financial: "Herança resolvida ou liberação de dinheiro travado por disputa material ou desacordo de família.",
    spiritual: "Guarda do Cruzeiro das Almas: passagem dos mortos conduzida e pendência da linhagem acertada com respeito.",
    personalityImpact: "Pessoa que media briga de família e de geração, escuta os dois lados e carrega saber de conselheiro. O erro é assumir a dor e a pendência de todo mundo como se fosse sua.",
    ancestralImpact: "Ligação direta com o Cruzeiro das Almas: antepassado pede honra e conclusão do que ficou pendente, sem que a pessoa viva a vida dos mortos no lugar da própria."
  },
  {
    id: "cruzeiro_lira",
    k1: "cruzeiro",
    k2: "lira",
    title: "Cruzeiros + Lira",
    formula: "Travessia + Mundo Social",
    summary: "Passagem pela rua e pelo meio social: entrada em emprego novo, roda de amizade, sociedade na venda ou condição de vida nova.",
    positive: "Subida de vida merecida, contrato vantajoso assinado, respeito conquistado e proteção ao circular na rua.",
    tension: "Exposição em ambiente perigoso: traição e intriga ao atravessar disputa de vaidade dos outros.",
    love: "Relação que sai da clandestinidade para ser assumida publicamente perante a sociedade e as famílias.",
    financial: "Entrada em praça que paga melhor; mudança de trabalho com bom resultado, empurrada pelo encanto e pelos contatos.",
    spiritual: "Guarda dos cruzeiros da praça e da cidade: circular na rua protegido, com nome respeitado e acordo fechado.",
    personalityImpact: "Junta palavra firme e limite claro com conversa, encanto e jeito para convencer. Ganha respeito na rua; o erro é se expor em ambiente de disputa e vaidade alheia.",
    ancestralImpact: "Antepassado que conquistou respeito na rua e subiu de vida vencendo barreira de classe e preconceito. O acerto é sustentar o nome sem gastar para provar valor."
  },
  {
    id: "cruzeiro_praia",
    k1: "cruzeiro",
    k2: "praia",
    title: "Cruzeiros + Praia",
    formula: "Travessia + Deslocamento",
    summary: "Viagem de mar, porto e rota de longe: mudança de lugar, distância e ligação com terra distante.",
    positive: "Mudança de cidade ou país bem feita: largar o peso velho e firmar no lugar novo.",
    tension: "Travessia sem direção e sem reserva: insegurança no meio do caminho e risco de voltar para trás.",
    love: "Distância vencida ou relação firmando depois que a mágoa antiga é lavada e acertada entre os dois.",
    financial: "Fronteira de venda alargada, compra e venda com fora e contrato novo com gente de longe.",
    spiritual: "Cruzeiro guardado nas pedras do mar: passagem protegida e peso levado pelas águas da Kalunga Grande.",
    personalityImpact: "Pessoa firme em travessia longa: sabe ir com a maré sem perder o rumo. O erro é partir sem reserva e sem direção fechada.",
    ancestralImpact: "Memória de travessia de mar e de porto na linhagem, guardada por quem vigia costão e cais. O acerto é concluir a passagem e firmar no lugar novo."
  },
  {
    id: "matas_cemiterio",
    k1: "matas",
    k2: "cemiterio",
    title: "Matas + Cemitério",
    formula: "Vida + Terra que Recebe",
    summary: "Lei da terra: o que morre apodrece e alimenta a mata. Força que volta depois da queda, com raiz mais funda.",
    positive: "Força para refazer a vida depois de golpe duro; segredo enterrado que para de fazer mal.",
    tension: "Problema apodrecido escondido e teimosia em sustentar o que já secou e não rende mais nada.",
    love: "Corte de mágoa antiga e funda; melhora de verdade que permite amar de novo sem carregar o passado.",
    financial: "Reorganização do bem guardado depois de perda; venda de bem antigo para levantar negócio novo.",
    spiritual: "Mistério das Kalungas da Mata: vida e morte no mesmo chão, com corte do peso enterrado e guarda do território.",
    personalityImpact: "Pessoa que transforma perda e crise em força de sobrevivência e reconstrução. O erro é guardar segredo e mágoa enterrados até apodrecerem a vida por dentro.",
    ancestralImpact: "Raiz antiga de mata e kalunga: sangue de curandeiro e guerreiro que conhecia a terra, o remédio e o fim das coisas. A cobrança é enterrar o que morreu e proteger o território."
  },
  {
    id: "matas_almas",
    k1: "matas",
    k2: "almas",
    title: "Matas + Almas",
    formula: "Vida Territorial + Ancestralidade",
    summary: "Saber da terra junto do saber dos antepassados: cura, reza antiga e conhecimento passado de geração em geração.",
    positive: "Saber antigo da linhagem ao alcance, família em acordo e corpo melhorando com cuidado certo.",
    tension: "Costume velho e crença dura da família prendendo a pessoa e impedindo de andar.",
    love: "Ligação baseada em valor firme de família, respeito dos dois lados e convivência pacífica guardada pelos ancestrais.",
    financial: "Trabalho ligado à terra, ao cuidado com a saúde e ao saber de planta, ou herança de negócio de família.",
    spiritual: "Saber da terra junto da memória dos mortos: raiz, folha e linhagem respondendo na mesma guarda.",
    personalityImpact: "Guardião de saber antigo, de escuta fina, observador e leal à raiz e à palavra dada. O erro é ficar preso ao costume velho da família e não andar.",
    ancestralImpact: "Marca de antepassado indígena, caboclo e benzedeira do mato, que passou saber de terra e de cura pelo sangue. O acerto é usar o saber sem repetir o isolamento dos antigos."
  },
  {
    id: "matas_lira",
    k1: "matas",
    k2: "lira",
    title: "Matas + Lira",
    formula: "Recurso + Rua e Desejo",
    summary: "Saber de ofício e material na mão virando sustento, dinheiro e nome respeitado na rua.",
    positive: "Transformar saber prático em trabalho que paga; venda de produto artesanal ou natural com grande procura.",
    tension: "Briga entre o tempo que o trabalho leva para amadurecer e a pressa por fama e dinheiro rápido.",
    love: "Atração forte do corpo junto de companheirismo e base firme: desejo com raiz, não só fogo de começo.",
    financial: "Negócio crescendo firme; talento e habilidade prática virando dinheiro.",
    spiritual: "Firmeza da terra e da raiz junto do encanto da palavra: saber prático virando dinheiro na rua.",
    personalityImpact: "Junta saber de ofício e material na mão com jeito para vender, encantar e negociar na praça. O erro é a pressa por fama e dinheiro rápido atropelar o tempo de amadurecer o trabalho.",
    ancestralImpact: "Linhagem que saiu do campo e do interior para conquistar a cidade pelo trabalho, pela arte e pelo comércio. O acerto é guardar o que a cidade rende sem perder a raiz."
  },
  {
    id: "matas_praia",
    k1: "matas",
    k2: "praia",
    title: "Matas + Praia",
    formula: "Terra Viva + Água que Vai e Volta",
    summary: "Encontro de manguezal, restinga e litoral: terra e água juntas, adaptação e fartura para quem sabe se virar.",
    positive: "Grande capacidade de adaptação; dinheiro e chance chegando de vários lados.",
    tension: "Falta de firmeza: chão de areia e lama onde nada cria raiz e o ganho escorre.",
    love: "Relação movimentada, afetiva e calorosa, com viagem e convivência rica em experiência nova.",
    financial: "Negócio ligado a turismo, pesca, comida, transporte ou distribuição ampla de mercadoria.",
    spiritual: "Força das Matas unida às águas da Kalunga Grande em manguezal e restinga: peso escoando e sustento firmando.",
    personalityImpact: "Sabe firmar raiz na terra e, ao mesmo tempo, ir com a maré sem quebrar. O erro é não firmar em lugar nenhum e deixar o ganho escorrer.",
    ancestralImpact: "Ancestralidade de costa, rio e mata: gente que tirava sustento da terra e das águas. A força é se adaptar sem perder a base."
  },
  {
    id: "cemiterio_almas",
    k1: "cemiterio",
    k2: "almas",
    title: "Cemitério + Almas",
    formula: "Morte + Continuidade",
    summary: "Cruzamento de grande responsabilidade no jogo: a Kalunga Pequena fala do fim material; as Almas falam do que continua depois da morte.",
    positive: "Cabeça clara sobre o fim: culpa largada e paz feita com a memória dos mortos.",
    tension: "Luto adoecendo o corpo, cabeça presa no que se perdeu, gente que só suga e morto encostado pesando.",
    love: "Relação que já acabou continua ocupando a cabeça como lembrança que não sai. Hora de encerrar de vez e soltar.",
    financial: "Pendência de herança, dívida antiga cobrando ou conta velha que precisa ser fechada de vez.",
    spiritual: "Acerto com os Bakulu e respeito à Kalunga: morto honrado no lugar dele, vivo livre para viver a própria vida.",
    personalityImpact: "Pessoa de cabeça firme diante da morte e da perda, que enxerga o que acabou e o que continua cobrando. O erro é viver preso ao luto e à culpa.",
    ancestralImpact: "Cobrança forte de Kalunga e Almas sobre a linhagem: separar o lugar dos mortos do lugar dos vivos, com respeito e acerto do que ficou pendente."
  },
  {
    id: "cemiterio_lira",
    k1: "cemiterio",
    k2: "lira",
    title: "Cemitério + Lira",
    formula: "Fim + Desejo / Social",
    summary: "Limpeza na vida social e no dinheiro: cortar relação que só usa e costume caro, para o dinheiro voltar a girar.",
    positive: "Largar vício e companhia interesseira por decisão própria: respeito recuperado e gasto desnecessário cortado.",
    tension: "Fim doloroso de romance, nome desgastado na rua, boato pesado ou perda de dinheiro por excesso.",
    love: "Fim de um relacionamento que era mantido apenas por conveniência, sexo ou interesse material.",
    financial: "Fim de sociedade que faz mal; encerramento de contrato que dava prejuízo para recuperar o dinheiro.",
    spiritual: "Limpeza do nome na rua e do dinheiro: inveja, boato e demanda de cabaré cortados na Kalunga Pequena.",
    personalityImpact: "Encanto firme e palavra que corta: atrai pelo respeito e não aceita ser usado. O erro é cortar relação e gasto no impulso e depois pagar a conta da solidão e do nome na rua.",
    ancestralImpact: "História de família com dinheiro ou paixão cortados de repente. A cobrança é proteger bem guardado e coração sem repetir gasto e relação que só usam."
  },
  {
    id: "cemiterio_praia",
    k1: "cemiterio",
    k2: "praia",
    title: "Cemitério + Praia",
    formula: "Encerramento + Dissolução",
    summary: "A Kalunga Pequena trata do que termina; a Praia movimenta, dissolve e renova. Juntos, mostram como uma perda pesa no sentimento e como a pessoa passa para o tempo novo.",
    positive: "A pessoa reconhece o fim, atravessa a perda e retoma a vida sem fingir que não viveu. O encerramento abre espaço para mudança concreta.",
    tension: "Dificuldade de aceitar a perda: voltar toda hora à lembrança, sentir o vazio e adiar a rotina nova.",
    love: "Encerramento da relação ou aceitação de que ela mudou. Saudade sozinha não quer dizer volta: veja se os dois querem e se há mudança concreta de atitude.",
    financial: "Prejuízo antigo pago e encerrado, o que estava estragado descartado e recomeço com conta limpa.",
    spiritual: "Peso entregue às águas do mar: o sal e a onda desfazem a carga e limpam o caminho para o tempo novo.",
    personalityImpact: "Pessoa que consegue encerrar tempo difícil e retomar a vida sem carregar o peso do que acabou. O erro é voltar toda hora à lembrança e adiar a rotina nova.",
    ancestralImpact: "União das duas Kalungas na guarda da linhagem: a Pequena encerra o que morreu, a Grande lava e leva o peso embora."
  },
  {
    id: "almas_lira",
    k1: "almas",
    k2: "lira",
    title: "Almas + Lira",
    formula: "Passado + Vida Social",
    summary: "A Lira movimenta desejo, conversa e rua; as Almas trazem memória, ligação antiga e erro herdado. Juntos, põem o passado dentro das escolhas de hoje: lição, reencontro ou repetição.",
    positive: "Experiência passada usada com cabeça fria para fechar acordo e relação mais firme. Sinal bom é atitude diferente hoje, não só lembrança bonita.",
    tension: "Mágoa, boato e história antiga pesando na convivência de hoje. Sem conversa franca e limite, a cobrança do passado manda na relação e no nome na rua.",
    love: "No amor, este cruzamento traz lembrança, reencontro e jeito de amar aprendido em casa. Ligação antiga pode se reaproximar, mas saudade não prova que os dois querem: julgue pelas atitudes de hoje e pela mudança concreta.",
    financial: "Antigos clientes voltando a comprar; cobrança justa de serviços prestados no passado.",
    spiritual: "Memória e linhagem pesando nas escolhas da rua: sonho e padrão que se repete são lidos junto das demais caídas, sem concluir demanda só por este cruzamento.",
    personalityImpact: "A experiência acumulada ajuda a entender gente e a conversar com jeito na rua. O erro é deixar lembrança antiga e vontade de aplauso decidirem as escolhas de hoje.",
    ancestralImpact: "Antepassado ligado à arte, à música, ao comércio e ao saber popular, cuja força continua na palavra e no trabalho da pessoa."
  },
  {
    id: "almas_praia",
    k1: "almas",
    k2: "praia",
    title: "Almas + Praia",
    formula: "Ancestralidade + Distância",
    summary: "História de família ligada a migração, gente que partiu para longe, saudade funda e memória dolorosa pedindo acerto.",
    positive: "Paz com a história da família, notícia boa de parente distante e linhagem sustentando por trás.",
    tension: "Saudade que para a vida, de quem está longe ou já morreu: tristeza pesando no dia a dia e travando o passo.",
    love: "Relação de ligação forte, mas marcada por distância e tempo de ausência que precisa de acordo claro.",
    financial: "Dinheiro chegando de fora da cidade, por herança ou parceria antiga acertada.",
    spiritual: "Ancestrais que atravessaram as águas da Kalunga Grande honrados, com a guarda do mar acalmando o peso da linhagem.",
    personalityImpact: "Escuta fina e memória funda: percebe sentimento à distância e aviso que vem de longe. O erro é ficar preso à saudade e parar a vida de hoje.",
    ancestralImpact: "Linhagem marcada por travessia das águas e saudade de terra distante. O acerto com os mortos passa pelas águas: honrar quem partiu e firmar a vida onde está."
  },
  {
    id: "lira_praia",
    k1: "lira",
    k2: "praia",
    title: "Lira + Praia",
    formula: "Comércio + Água que Vai e Volta",
    summary: "Cruzamento forte para dinheiro girando, nome conhecido, viagem de trabalho ou lazer e gente nova chegando de longe.",
    positive: "Dinheiro girando forte, venda andando, cliente novo de vários lugares e nome crescendo na rua.",
    tension: "Dinheiro entra fácil e sai na mesma velocidade em gasto à toa; relação sem base desmancha na primeira dificuldade.",
    love: "Romance apaixonado, encontro em viagem ou praia, desejo forte e tempo bom junto. Sem acordo, fica só no momento.",
    financial: "Excelente para venda pela internet, turismo, moda, festa, comércio à distância e evento de grande público.",
    spiritual: "Guarda das Pombagiras da Praia e do povo cigano da Lira: encanto, venda para longe e dinheiro girando com direção.",
    personalityImpact: "Encanto leve e conversa boa: faz amigo e negócio em qualquer praça e porto. O erro é gastar na mesma velocidade em que ganha e não firmar base nenhuma.",
    ancestralImpact: "Sangue de mercador, navegador, cigano e artista, que ganhou a vida andando entre cidades e povos. O acerto é guardar reserva e firmar casa sem perder a liberdade."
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
