// ============================================================================
// QUIMBANDA YPYKUÉRA — TRATADO DE PRESCRIÇÕES SACERDOTAIS INTEGRADO AO ACERVO
// Alimentado 100% pelos módulos autênticos: kingdoms.ts, entities.ts, herbs.ts, lunar_astro.ts e oracle.ts
// ============================================================================

import { kingdoms, kingdomCombinations21 } from './kingdoms';
import { entities } from './entities';
import { herbsData } from './herbs';
import { lunarPhasesCatalog, sevenPlanetaryDays } from './lunar_astro';

export interface TataPrescriptionItem {
  reinoKey: string;
  reinoNome: string;
  directionKingdomKey?: string;
  directionKingdomName?: string;
  coinFace?: 'cara' | 'coroa';
  chosenEntityName?: string;
  maioral: 'positive' | 'negative';
  polarity: 'exu' | 'pombagira';
  caidaNumero: number;
  caidaTitulo: string;
  localDeEntrega: string;
  complementoDoCruzamento?: string;
  exemploDeElementos: string[];
  diaDaSemana: string;
  faseDaLua: string;
  tipoDeSacrificioAnimal: string;
  oferendaPade: string;
  ervasQuentesCorte: string[];
  ervasMornasFirmeza: string[];
  modoPreparoBanho: string;
  defumacao: string;
  atoLiturgico: string;
  entityCaidaReading?: string;
  entityHarmonyOrTension?: string;
  entityPracticeCare?: string;
  combinationTitle?: string;
  combinationEssence?: string;
}

export const TATA_KINGDOM_DETAILS: Record<
  string,
  {
    kingdomIdInCatalog: string;
    primaryDayName: string;
    secondaryDayName: string;
    positiveLunarId: string;
    negativeLunarId: string;
    localPositivo: string;
    localNegativo: string;
    elementosPositivo: string[];
    elementosNegativo: string[];
    diaSemana: string;
    luaPositiva: string;
    luaNegativa: string;
    sacrificioExu: string;
    sacrificioPombagira: string;
    sacrificioCortePesado: string;
    padePositivo: string;
    padeNegativo: string;
    ervasQuentes: string[];
    ervasMornas: string[];
    banhoPositivo: string;
    banhoNegativo: string;
    defumacaoPositiva: string;
    defumacaoNegativa: string;
  }
> = {
  encruzilhada: {
    kingdomIdInCatalog: 'encruzilhadas',
    primaryDayName: 'Quarta-feira',
    secondaryDayName: 'Terça-feira',
    positiveLunarId: 'crescente',
    negativeLunarId: 'minguante',
    localPositivo:
      'Encruzilhada Aberta (4 Cantos em + ou X), Encruzilhada em T (3 Caminhos), Estrada de Terra / Chão Batido ou Porteira / Entrada.',
    localNegativo:
      'Encruzilhada de 4 cantos ou em T de terra batida, na quina esquerda ou porteira de contenção.',
    elementosPositivo: [
      'Alguidar de barro forrado com folha de mamona',
      'Padê de farinha de mandioca torrada com azeite de dendê morno ou mel silvestre',
      'Bife bovino acebolado passado no dendê com 7 rodelas de cebola roxa',
      '7 Moedas correntes lavadas em cachaça de alambique (marafo)',
      'Charuto de folha escura ou cigarrilha',
      'Coité de marafo de alambique',
      'Vela bicolor vermelha e preta (Cores do Reino: Vermelho, Preto e Cinza Chumbo)'
    ],
    elementosNegativo: [
      'Alguidar de barro cru sem verniz',
      'Padê de farinha de mandioca crua com cachaça de alambique, dendê quente e 7 pimentas-da-costa socadas',
      '7 Bolas de farinha com água e carvão vegetal moído (passadas nos pulsos, nuca e tornozelos)',
      '3 a 7 Ovos caipiras crus para absorver miasma e trancamento de rua',
      'Bife bovino cru com pimenta-do-reino preta para reter a demanda na encruzilhada',
      'Pólvora (tuia) para ponto de fogo e vela preta e vermelha'
    ],
    diaSemana: 'Terça-feira (Marte / Tatá-Guasu — Combate e Defesa) e Quarta-feira (Mercúrio / Ñe\'ẽ-Jára — Caminhos e Encruzilhadas)',
    luaPositiva: 'Lua Crescente (Jasy Kakuaa — Tukula): abertura de caminhos, atração, prosperidade e fortalecimento de Ngunzo',
    luaNegativa: 'Lua Minguante (Jasy Kañy — Luvemba): quebra de demandas, banimento, limpeza e desmanche de trancamentos',
    sacrificioExu: 'Menga de confirmação (Exu): 1 Galo preto ou vermelho de espora firme consagrado na tronqueira/encruzilhada.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira): 1 Franga preta ou vermelha de bico e pés escuros.',
    sacrificioCortePesado: 'Menga de corte e desmanche (−): 1 Galo preto passado nos 4 cantos para retenção de demanda e quebra de feitiço de rua.',
    padePositivo:
      'Padê de dendê e mel em alguidar de barro com bife acebolado, 7 moedas correntes lavadas no marafo, charuto ou cigarrilha e vela vermelha e preta.',
    padeNegativo:
      'Padê de cachaça forte, dendê quente e pimenta-da-costa socada, cercado pelas 7 bolas de farinha com carvão vegetal e ponto de fogo (tuia).',
    ervasQuentes: ['Arruda', 'Guiné', 'Espada-de-São-Jorge', 'Aroeira', 'Pinhão-Roxo', 'Urtiga'],
    ervasMornas: ['Abre-Caminho', 'Manjericão-Roxo', 'Gengibre', 'Alecrim', 'Canela'],
    banhoPositivo:
      'Banho de Abre-Caminho, Manjericão-Roxo e Gengibre do pescoço para baixo para abertura de estradas, movimento comercial e atração.',
    banhoNegativo:
      'Banho de descarrego do pescoço para baixo com Arruda, Guiné, Espada-de-São-Jorge e Aroeira para cortar olho-gordo e trancamento.',
    defumacaoPositiva:
      'Tabaco Sagrado (Petum), Canela, Cravo-da-Índia, Louro e Anis-Estrelado para chamada de movimento e abertura de caminhos.',
    defumacaoNegativa:
      'Tabaco Sagrado (Petum), Arruda seca, Casca de Alho, Pimenta-da-Costa e Enxofre (uso externo) para quebrar demandas e larvas astrais.'
  },

  cruzeiro: {
    kingdomIdInCatalog: 'cruzeiros',
    primaryDayName: 'Sábado',
    secondaryDayName: 'Segunda-feira',
    positiveLunarId: 'crescente',
    negativeLunarId: 'minguante',
    localPositivo:
      'Cruzeiro Mestre, Encruzilhada em T (3 Caminhos), Portão Principal / Entrada de Cemitério ou Praça da Matriz Antiga.',
    localNegativo:
      'Pé do Cruzeiro Mestre ou encruzilhada em T de terra preta à meia-noite.',
    elementosPositivo: [
      'Alguidar de barro com padê dividido em duas bandas (azeite de dendê morno e mel)',
      'Costela bovina ou carne assada na brasa com azeite',
      '7 Moedas correntes apontando para a travessia',
      'Coité de marafo ou taça de vinho tinto escuro',
      'Charuto de folha escura ou cigarrilha e flores escuras',
      'Vela roxa, preta ou vermelha e preta firmada na base do Cruzeiro'
    ],
    elementosNegativo: [
      'Padê de dendê quente com cebola roxa picada e pimenta-do-reino preta',
      '7 Trouxinhas de morim preto ou roxo com milho torrado, feijão preto e terra de caminho',
      'Coração ou fígado bovino aberto ao meio para reter perseguição e demanda judicial',
      'Fita preta e roxa com 7 nós cortados a punhal sobre o alguidar',
      'Fumo de corda picado e vela preta e roxa'
    ],
    diaSemana: 'Sábado (Saturno / Itá-Kûara — Lei e Travessia) e Segunda-feira (Lua / Îasy — Almas e Cruzeiros)',
    luaPositiva: 'Lua Crescente (Jasy Kakuaa) ou Lua Cheia (Jasy Guasu): confirmação de travessia, autoridade e proteção de fronteira',
    luaNegativa: 'Lua Minguante (Jasy Kañy): corte de perseguições, demandas judiciais, bloqueios de estrada e laços opressores',
    sacrificioExu: 'Menga de confirmação (Exu): 1 Galo preto ou carijó consagrado aos pés do Cruzeiro.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira): 1 Franga carijó ou preta e vermelha.',
    sacrificioCortePesado: 'Menga de corte e travessia (−): 1 Galo preto ou carijó para romper bloqueio de passagem e perseguição.',
    padePositivo:
      'Padê de dendê e mel, carne assada na brasa, 7 moedas correntes apontando para frente, vinho tinto escuro ou marafo e vela roxa/preta.',
    padeNegativo:
      'Padê de dendê quente com cebola roxa e pimenta, corte dos 7 nós da fita preta/roxa a punhal e retenção da demanda aos pés do Cruzeiro.',
    ervasQuentes: ['Arruda', 'Guiné', 'Pinhão-Roxo', 'Aroeira', 'Losna'],
    ervasMornas: ['Alecrim', 'Alfazema', 'Manjericão-Roxo', 'Mirra', 'Rosa Branca'],
    banhoPositivo:
      'Banho de maceração de Alecrim, Alfazema e Manjericão-Roxo do pescoço para baixo para clareza estratégica e travessia segura.',
    banhoNegativo:
      'Banho de descarrego com Arruda, Guiné e Pinhão-Roxo do pescoço para baixo para desatar amarras e cortar perseguições.',
    defumacaoPositiva:
      'Mirra, Olíbano (Incenso), Benjoim, Alfazema e Petum para alinhar o eixo de autoridade e abrir os portais.',
    defumacaoNegativa:
      'Mirra, Cipreste, Arruda seca, Palha de Alho e Petum para banir espíritos perseguidores e selar a porteira.'
  },

  matas: {
    kingdomIdInCatalog: 'matas',
    primaryDayName: 'Quinta-feira',
    secondaryDayName: 'Terça-feira',
    positiveLunarId: 'crescente',
    negativeLunarId: 'minguante',
    localPositivo:
      'Mata Fechada (Ka\'a-ypype), Pé de Árvore Antiga (Gameleira, Figueira, Jaqueira), Clareira de Mata ou Trilha / Picada.',
    localNegativo:
      'Mata fechada em raiz exposta ou oco de árvore antiga de terra preta.',
    elementosPositivo: [
      'Folha larga de bananeira ou mamona estendida na terra preta da mata',
      'Padê de farinha de mandioca com mel silvestre, azeite de dendê e gengibre ralado',
      'Frutas da mata (banana-da-terra, maçã, manga, coco seco)',
      'Carne de caça, suína ou bovina assada na brasa',
      'Coité (cabaça) com cachaça curtida em raízes/ervas ou vinho tinto',
      'Cachimbo de barro ou palha de milho com fumo de corda desfiado (Petum)',
      'Vela verde-escura, marrom, preta ou vermelha'
    ],
    elementosNegativo: [
      'Feixe de ramos frescos de Aroeira, Guiné, Arruda e Espada-de-São-Jorge para sacudimento de bate-folha',
      'Padê de farinha crua com cachaça forte, dendê e pimenta',
      '3 Ovos caipiras e 3 bolas de farinha com cinza de fogueira passados nas costas e juntas',
      'Carne bovina crua com enxofre vegetal para reter feitiço oculto na mata',
      'Fumo de corda picado e vela preta e verde'
    ],
    diaSemana: 'Quinta-feira (Júpiter / Tupã-Rendy — Poder da Floresta Ka\'a, Expansão e Cura) e Terça-feira (Marte — Caça e Combate)',
    luaPositiva: 'Lua Crescente (Jasy Kakuaa) ou Lua Cheia (Jasy Guasu): subida da seiva vegetal, vigor físico, cura e aliança com Ka\'auna',
    luaNegativa: 'Lua Minguante (Jasy Kañy) ou Lua Nova (Jasy Pyahu): corte de feitiço vegetal, veneno astral, vampirismo e emboscadas',
    sacrificioExu: 'Menga de confirmação (Exu das Matas): 1 Galo caipira vermelho ou carijó de terreiro.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira das Matas): 1 Franga vermelha ou carijó de bico escuro.',
    sacrificioCortePesado: 'Menga de corte na Mata (−): 1 Galo caipira imolado na raiz/oco de árvore para estancar doença espiritual e feitiço oculto.',
    padePositivo:
      'Padê de mel silvestre, dendê e gengibre sobre folha de bananeira/mamona, cercado de frutas, carne assada, coité de cachaça de raiz e Petum.',
    padeNegativo:
      'Sacudimento de bate-folha no corpo com Aroeira e Guiné; arriar o padê de cachaça e dendê com a carne e o enxofre na raiz da árvore.',
    ervasQuentes: ['Aroeira', 'Urtiga', 'Pinhão-Roxo', 'Espada-de-São-Jorge', 'Arruda', 'Jurema-Preta'],
    ervasMornas: ['Alecrim', 'Guiné', 'Samambaia', 'Gengibre', 'Abre-Caminho'],
    banhoPositivo:
      'Banho de folhas frescas de Samambaia, Alecrim e Guiné maceradas em água para expansão de aura, vigor e proteção na mata.',
    banhoNegativo:
      'Sacudimento de bate-folha com galhos de Aroeira, Espada-de-São-Jorge e Pinhão-Roxo, seguido de banho do pescoço para baixo.',
    defumacaoPositiva:
      'Resina de Breu-Branco, Folhas Secas da Mata, Louro, Noz-Moscada e Tabaco Sagrado (Petum).',
    defumacaoNegativa:
      'Casca de Aroeira seca, Fumo de Corda (Petum), Breu-Branco, Casca de Alho e Pimenta para limpar feitiçaria oculta.'
  },

  cemiterio: {
    kingdomIdInCatalog: 'kalunga',
    primaryDayName: 'Sábado',
    secondaryDayName: 'Segunda-feira',
    positiveLunarId: 'cheia',
    negativeLunarId: 'minguante',
    localPositivo:
      'Kalunga Pequena: Portão do Cemitério (Porteira), Cruzeiro das Almas (Cruzeiro Mestre) ou Catacumba Antiga.',
    localNegativo:
      'Kalunga Pequena: Cruzeiro Mestre do Cemitério, Cova Rasa / Terra Preta ou Portão à meia-noite.',
    elementosPositivo: [
      'Alguidar de barro forrado com pipoca (doborô) estourada na areia sem sal',
      'Padê de farinha de mandioca com azeite de dendê',
      'Bife de fígado bovino passado no dendê',
      '9 Moedas correntes',
      '1 Coité de café amargo sem açúcar e 1 de cachaça pura de alambique',
      'Charuto escuro e vela preta, branca ou roxa'
    ],
    elementosNegativo: [
      'Sacudimento com pipoca estourada no dendê e 9 bolas de farinha de mandioca com carvão vegetal moído',
      'Padê de dendê quente, cachaça forte, pimenta-da-costa e cinzas',
      'Bife de fígado ou bofe bovino cru para troca vital (retenção de doença espiritual ou obsessor)',
      '7 ou 9 Ovos caipiras quebrados no alguidar para estourar o miasma',
      'Vela de sebo ou cera preta'
    ],
    diaSemana: 'Sábado (Saturno / Itá-Kûara — Kalunga Pequena e Encerramento Kármico) e Segunda-feira (Lua / Îasy — Almas e Mortos)',
    luaPositiva: 'Lua Cheia (Jasy Guasu — apenas para firmeza de guarda de iniciados) ou Lua Minguante (fechamento de corpo e proteção)',
    luaNegativa: 'Lua Minguante (Jasy Kañy — Luvemba) ou Lua Nova (Jasy Pyahu — Kala): sepultamento de demandas, vícios, doenças e obsessores',
    sacrificioExu: 'Menga de confirmação (Exu de Kalunga): 1 Galo preto de bico e pés escuros.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira de Kalunga): 1 Franga preta fechada sem penas claras.',
    sacrificioCortePesado: 'Menga de corte e troca vital na Kalunga (−): 1 Galo preto (ou cabrito preto em obrigação maior) para sepultar demanda de morte.',
    padePositivo:
      'Alguidar forrado de pipoca sem sal, padê de dendê, fígado bovino passado no dendê, 9 moedas, café amargo, cachaça e vela preta.',
    padeNegativo:
      'Passar as 9 bolas de carvão, a pipoca no dendê e os ovos do pescoço aos pés; depositar sobre o fígado/bofe cru no alguidar para enterrar o mal.',
    ervasQuentes: ['Aroeira', 'Losna', 'Arruda', 'Pinhão-Roxo', 'Mamona', 'Urtiga'],
    ervasMornas: ['Manjericão-Roxo', 'Alecrim', 'Alfazema', 'Mirra', 'Rosa Branca'],
    banhoPositivo:
      'Banho de Manjericão-Roxo, Alecrim e Alfazema do pescoço para baixo para fechamento de corpo e pacificação após ritos de Kalunga.',
    banhoNegativo:
      'Banho forte de descarrego do pescoço para baixo com Aroeira, Losna, Arruda e Pinhão-Roxo para arrancar miasmas cadavéricos e encostos.',
    defumacaoPositiva:
      'Resina de Mirra pura, Cipreste, Terra de Cemitério consagrada, Café torrado e Petum para blindagem da tronqueira.',
    defumacaoNegativa:
      'Mirra, Losna seca, Palha de Cebola Roxa, Pó de Café, Breu e Petum para desintegrar larvas astrais e miasmas de morte.'
  },

  almas: {
    kingdomIdInCatalog: 'almas',
    primaryDayName: 'Segunda-feira',
    secondaryDayName: 'Sábado',
    positiveLunarId: 'crescente',
    negativeLunarId: 'minguante',
    localPositivo:
      'Lomba / Colina (Subida de Ladeira), Cruzeiro das Almas, Igreja Antiga / Capela ou Estrada Solitária.',
    localNegativo:
      'Pé de Lomba / Ladeira de terra batida ou Cruzeiro das Almas à noite.',
    elementosPositivo: [
      'Alguidar ou travessa de barro',
      'Padê de farinha de mandioca com mel de abelha e azeite doce (ou dendê)',
      '7 ou 9 Fatias de pão ou bolo de fubá sem sal',
      'Flores brancas e roxas (crisântemos ou rosas)',
      '1 Copo de água mineral cristalina (indispensável para refrigeração dos Bakulu)',
      '1 Taça de vinho tinto ou cachaça de alambique',
      'Fumo de rolo ou charuto e vela branca, preta ou roxa'
    ],
    elementosNegativo: [
      'Bolas de farinha branca fria e pipoca sem sal passadas no peito e nas costas',
      'Padê de farinha, água e azeite de dendê',
      '7 ou 9 Tiras de fita preta e branca medidas no peito e cortadas a ferro',
      '3 Ovos caipiras crus para recolher choro e luto crônico',
      'Copo de água e vela preta e branca'
    ],
    diaSemana: 'Segunda-feira (Lua / Îasy — Dia Consagrado ao Reino das Almas e aos Bakulu) e Sábado (Saturno — Memória Ancestral)',
    luaPositiva: 'Lua Crescente (Jasy Kakuaa) ou Lua Cheia (Jasy Guasu): conexão com os antepassados (Bakulu), intuição, cura emocional e sabedoria',
    luaNegativa: 'Lua Minguante (Jasy Kañy): desligamento de cobrança ancestral, encaminhamento de espíritos sofredores e quebra de maldição familiar',
    sacrificioExu: 'Menga de confirmação (Exu das Almas): 1 Galo carijó ou galo preto consagrado na Lomba.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira das Almas): 1 Franga carijó ou preta.',
    sacrificioCortePesado: 'Menga de corte na Lomba (−): 1 Pombo escuro ou galo carijó para romper pacto de sofrimento hereditário e cobrança de morto.',
    padePositivo:
      'Padê de mel e azeite cercado de pão/bolo de fubá sem sal e flores brancas/roxas, elevando o copo de água limpa e o vinho aos Bakulu.',
    padeNegativo:
      'Sacudimento com pipoca sem sal e farinha fria recolhendo o peso ancestral; cortar as fitas preta e branca a punhal e firmar luz e água.',
    ervasQuentes: ['Arruda', 'Losna', 'Guiné', 'Pinhão-Roxo', 'Aroeira'],
    ervasMornas: ['Alfazema', 'Alecrim', 'Rosa Branca', 'Manjericão-Roxo', 'Mirra'],
    banhoPositivo:
      'Banho de Rosa Branca, Alfazema e Alecrim em infusão/maceração morna para paz de espírito, clareza mediúnica e proteção dos antigos.',
    banhoNegativo:
      'Banho de descarrego do pescoço para baixo com Arruda, Losna e Guiné para limpar melancolia, choro sem causa e encosto de alma errante.',
    defumacaoPositiva:
      'Mirra, Benjoim, Alfazema, Sândalo e fumaça suave de Petum para elevação ancestral e harmonia da coroa.',
    defumacaoNegativa:
      'Mirra, Benjoim, Arruda seca, Casca de Alho e Breu para afastar espíritos vampirizadores e limpar o ambiente.'
  },

  lira: {
    kingdomIdInCatalog: 'lira',
    primaryDayName: 'Sexta-feira',
    secondaryDayName: 'Domingo',
    positiveLunarId: 'cheia',
    negativeLunarId: 'minguante',
    localPositivo:
      'Cabaré / Casa Noturna, Praça Boêmia, Teatro / Palco, Mercado / Feira Livre ou Encruzilhada Comercial.',
    localNegativo:
      'Encruzilhada em T de zona boêmia/comercial ou praça de movimento noturno.',
    elementosPositivo: [
      'Prato de barro ou alguidar',
      'Padê de farinha de mandioca com mel de abelha, canela em pau e 7 cravos-da-índia',
      'Frutas frescas (maçã vermelha cortada em 7 gomos, uvas, morangos ou figos)',
      '7 Moedas douradas correntes lavadas no champanhe, licor ou vinho',
      'Taça de champanhe, licor (anis, menta ou cacau), conhaque, whisky ou gim',
      '3 ou 7 Rosas vermelhas abertas sem espinhos',
      'Cigarrilha ou charuto e vela vermelha, dourada/amarela ou multicolorida'
    ],
    elementosNegativo: [
      'Padê de cachaça, azeite de dendê quente, pó de café amargo e pimenta malagueta',
      '7 Rosas vermelhas com espinhos (para cortar amarração passional e olho-gordo comercial)',
      '1 Cebola roxa aberta em 4 partes com sal grosso e dendê para estancar calúnia e traição',
      '7 Moedas lavadas na cachaça com sal grosso para limpar quizila financeira',
      'Charuto ou cigarrilha e vela preta e vermelha'
    ],
    diaSemana: 'Sexta-feira (Vênus / Syguaraiy — Sedução, Encanto, Amor e Fortuna) e Domingo (Sol / Kuarahy — Ouro, Brilho e Soberania)',
    luaPositiva: 'Lua Cheia (Jasy Guasu — Luvemba/Tukula): magnetismo pessoal, sedução, paixão, fama, clientes e brilho do ouro',
    luaNegativa: 'Lua Minguante (Jasy Kañy): corte de amarrações forçadas, ilusão passional, rivais, traição de sócios e inveja sobre o brilho',
    sacrificioExu: 'Menga de confirmação (Exu da Lira): 1 Galo vermelho ou carijó de plumagem brilhante.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira da Lira): 1 Franga vermelha ou escura de penas lustrosas.',
    sacrificioCortePesado: 'Menga de corte ou aliança na Lira: Casal de aves vermelhas/escuras ou 1 ave de corte sobre o alguidar para rasgar feitiço passional/financeiro.',
    padePositivo:
      'Padê de mel, canela e cravo com maçã vermelha e frutas, 7 moedas douradas, rosas vermelhas sem espinhos, champanhe/licor/conhaque e cigarrilha/charuto.',
    padeNegativo:
      'Padê de dendê quente com pó de café e pimenta, cebola roxa em 4 partes no centro e 7 rosas com espinhos voltados para fora para cortar traição e inveja.',
    ervasQuentes: ['Arruda', 'Losna', 'Guiné', 'Aroeira', 'Pinhão-Roxo'],
    ervasMornas: ['Canela', 'Rosa Vermelha', 'Manjericão-Roxo', 'Alecrim', 'Gengibre'],
    banhoPositivo:
      'Banho atrativo morno de pétalas de Rosa Vermelha, Canela em pau, Cravo-da-Índia e mel do pescoço para baixo para magnetismo, sedução e abertura financeira.',
    banhoNegativo:
      'Banho de descarrego do pescoço para baixo com Arruda, Losna e Guiné para limpar olho-gordo amoroso/comercial e amarração.',
    defumacaoPositiva:
      'Rosa Vermelha, Canela, Cravo-da-Índia, Sândalo, Açúcar Mascavo e Tabaco Sagrado (Petum) para atrair ouro, clientes e fascínio.',
    defumacaoNegativa:
      'Pó de Café torrado, Palha de Alho, Arruda seca, Casca de Aroeira e Petum para cortar inveja de rivais e falsos aliados.'
  },

  praia: {
    kingdomIdInCatalog: 'praia',
    primaryDayName: 'Sexta-feira',
    secondaryDayName: 'Segunda-feira',
    positiveLunarId: 'cheia',
    negativeLunarId: 'minguante',
    localPositivo:
      'Kalunga Grande: Beira-Mar (Onde a onda quebra na areia), Rochas / Costão, Dunas / Restinga ou Encontro das Águas (Foz de rio com o mar).',
    localNegativo:
      'Beira da praia na maré vazante ou rochedo marinho batido pela espuma de sal.',
    elementosPositivo: [
      'Alguidar de barro na areia firme ou folha de mamona',
      'Padê de farinha de mandioca com mel de abelha, azeite doce e coco fresco em lascas',
      'Frutas doces e tropicais (melão, uva, pera, manga)',
      'Peixe assado na folha ou frutos do mar (camarão seco grelhado no azeite)',
      '7 Moedas correntes lavadas na água salgada do mar',
      'Taça de champanhe, vinho branco, licor ou rum',
      'Flores brancas ou vermelhas e vela azul-marinho, branca, prateada ou vermelha'
    ],
    elementosNegativo: [
      'Pipoca estourada na areia sem sal, farinha de mandioca crua e 3 ovos caipiras',
      'Padê de cachaça e azeite de dendê entregue na maré vazante',
      'Ramos de Arruda, Guiné e Alfazema para sacudimento na beira d\'água',
      'Lavar nuca e pulsos na água salgada para descarregar larvas astrais no mar',
      'Vela preta ou azul-marinho firmada na areia'
    ],
    diaSemana: 'Sexta-feira (Vênus / Syguaraiy — Kalunga Grande, Encanto e Águas) e Segunda-feira (Lua / Îasy — Regência das Marés e Emoções)',
    luaPositiva: 'Lua Cheia (Jasy Guasu) na maré cheia: fluxo de riqueza, renovação emocional, magnetismo e abertura de horizontes',
    luaNegativa: 'Lua Minguante (Jasy Kañy) na maré vazante: limpeza profunda no sal para arrastar feitiços, mágoas, tormentas emocionais e atrasos',
    sacrificioExu: 'Menga de confirmação (Exu da Praia): 1 Ave escura ou marreco/pato consagrado aos guardiões da Kalunga Grande.',
    sacrificioPombagira: 'Menga de confirmação (Pombagira da Praia): 1 Franga preta ou carijó consagrada na areia.',
    sacrificioCortePesado: 'Menga de corte na Kalunga Grande (−): Descarrego na maré vazante para que o oceano engula e dissolva a demanda no sal.',
    padePositivo:
      'Padê de mel, azeite doce e lascas de coco com frutas tropicais, peixe/camarão, 7 moedas lavadas no mar e champanhe/vinho branco/rum na subida da maré.',
    padeNegativo:
      'Passar a pipoca sem sal, a farinha crua, os ovos e as ervas pelo corpo durante a maré vazante, entregando à onda que recua sem olhar para trás.',
    ervasQuentes: ['Arruda', 'Guiné', 'Aroeira', 'Espada-de-São-Jorge', 'Losna'],
    ervasMornas: ['Alfazema', 'Alecrim', 'Rosa Branca', 'Manjericão-Roxo'],
    banhoPositivo:
      'Banho de Alfazema, Alecrim e Rosa Branca do pescoço para baixo para equilíbrio emocional, fluidez e atração.',
    banhoNegativo:
      'Banho de descarrego na água salgada (do pescoço para baixo), seguido de banho de maceração de Guiné e Alfazema em água doce.',
    defumacaoPositiva:
      'Alfazema, Alecrim, Benjoim, Sândalo e Petum para purificar o ambiente e atrair o movimento da maré cheia.',
    defumacaoNegativa:
      'Arruda seca, Casca de Alho, Mirra, Breu e Petum para dissolver miasmas pesados e estagnação emocional.'
  }
};

export interface TataPrescriptionExtraContext {
  directionKingdomKey?: string;
  directionKingdomName?: string;
  coinFace?: 'cara' | 'coroa';
  chosenEntityName?: string;
  chosenEntityDetails?: {
    name: string;
    offerings: string;
    beverage: string;
    smoke: string;
    herbs: string[];
  } | null;
  macumbaFundamento?: {
    localDeEntrega: string;
    padeEAlquimiaMaterial: string;
    complementoDoCruzamento: string;
    atoLiturgicoDaCaida: string;
    ervasRecommendadas: string[];
    banhoEDefumacao: string;
  } | null;
}

export function getTataPrescriptionForCaida(
  caidaNumero: number,
  caidaTitulo: string,
  reinoKey: string,
  reinoNome: string,
  maioral: 'positive' | 'negative',
  polarity: 'exu' | 'pombagira',
  extra?: TataPrescriptionExtraContext
): TataPrescriptionItem {
  const normKey = reinoKey.toLowerCase().replace(/[^a-z]/g, '');
  const foundKey = Object.keys(TATA_KINGDOM_DETAILS).find((k) => normKey.includes(k)) || 'encruzilhada';
  const data = TATA_KINGDOM_DETAILS[foundKey];
  const isPos = maioral === 'positive';

  const dirNormKey = extra?.directionKingdomKey
    ? extra.directionKingdomKey.toLowerCase().replace(/[^a-z]/g, '')
    : foundKey;
  const foundDirKey =
    Object.keys(TATA_KINGDOM_DETAILS).find((k) => dirNormKey.includes(k)) || foundKey;
  const dirData = TATA_KINGDOM_DETAILS[foundDirKey];
  const dirName = extra?.directionKingdomName || reinoNome;

  // 1. Lookup authentic Kingdom & Combination from src/data/kingdoms.ts
  const originCatalogKingdom = kingdoms.find((k) => k.id === foundKey);
  const catalogCombination = kingdomCombinations21.find(
    (c) => (c.k1 === foundKey && c.k2 === foundDirKey) || (c.k1 === foundDirKey && c.k2 === foundKey)
  );

  // 2. Lookup full Entity from src/data/entities.ts
  const targetEntityName = extra?.chosenEntityDetails?.name || extra?.chosenEntityName || '';
  const fullEntity = targetEntityName
    ? entities.find((e) => e.name.toLowerCase() === targetEntityName.toLowerCase())
    : undefined;

  // 3. Local de Entrega (Territórios do Reino em kingdoms.ts)
  const baseLocal = isPos ? data.localPositivo : data.localNegativo;
  const territoriesSummary = originCatalogKingdom?.territoriesAndMysteries?.items
    ? originCatalogKingdom.territoriesAndMysteries.items
        .slice(0, 2)
        .map((t) => `${t.label} (${t.description})`)
        .join(' • ')
    : '';
  const territoryNote = territoriesSummary ? ` | Territórios do Reino: ${territoriesSummary}` : '';
  const local =
    foundDirKey === foundKey
      ? `${baseLocal} (Matriz Pura concentrada no ${reinoNome})${territoryNote}`
      : `${baseLocal} ➔ Direcionando a frente da entrega para a vibração do ${dirName}${territoryNote}`;

  // 4. Elementos (Elementos do Reino + Oferendas, Bebida e Fumo exatos da Entidade em entities.ts)
  const baseElementos = isPos ? data.elementosPositivo : data.elementosNegativo;
  const elementosSet = new Set<string>(baseElementos);
  if (originCatalogKingdom?.esotericCorrespondences?.note) {
    elementosSet.add(
      `Correspondência do ${originCatalogKingdom.name}: Metal ${originCatalogKingdom.esotericCorrespondences.metal} • Elemento ${originCatalogKingdom.esotericCorrespondences.element}`
    );
  }
  if (fullEntity) {
    elementosSet.add(`Oferenda de ${fullEntity.name} (${fullEntity.meaning}): ${fullEntity.offerings}`);
    elementosSet.add(`Bebida e Fumo de ${fullEntity.name}: ${fullEntity.beverage} • ${fullEntity.smoke}`);
  } else if (extra?.chosenEntityDetails) {
    elementosSet.add(
      `Elementos de ${extra.chosenEntityDetails.name}: ${extra.chosenEntityDetails.offerings} (${extra.chosenEntityDetails.beverage} • ${extra.chosenEntityDetails.smoke})`
    );
  }
  const elementos = Array.from(elementosSet);

  // 5. Dia Planetário e Fase da Lua reais de src/data/lunar_astro.ts
  const primaryDayObj = sevenPlanetaryDays.find(
    (d) => d.dayName.toLowerCase() === data.primaryDayName.toLowerCase()
  );
  const diaDaSemana = primaryDayObj
    ? `${data.diaSemana} — Astro: ${primaryDayObj.planet} (${primaryDayObj.tupiStarName} • ${primaryDayObj.energeticEssence}) • Velas: ${primaryDayObj.candleColors}`
    : data.diaSemana;

  const targetLunarId = isPos ? data.positiveLunarId : data.negativeLunarId;
  const lunarObj = lunarPhasesCatalog.find((l) => l.id === targetLunarId);
  const lua = lunarObj
    ? `${isPos ? data.luaPositiva : data.luaNegativa} — ${lunarObj.bantuConcept} • Segredo Ritual: ${lunarObj.ritualSecret}`
    : isPos
    ? data.luaPositiva
    : data.luaNegativa;

  // 6. Padê e Alquimia Material
  const basePade = extra?.macumbaFundamento?.padeEAlquimiaMaterial || (isPos ? data.padePositivo : data.padeNegativo);
  const pade =
    fullEntity && !basePade.includes(fullEntity.name)
      ? `${basePade} | Elementos de ${fullEntity.name}: ${fullEntity.offerings} • Bebida: ${fullEntity.beverage} • Fumo: ${fullEntity.smoke}.`
      : basePade;

  // 7. Complemento do Cruzamento (usando kingdomCombinations21.spiritual + positive/tension)
  const combFocusText = catalogCombination
    ? `${catalogCombination.title} (${catalogCombination.formula}): ${isPos ? catalogCombination.positive : catalogCombination.tension} • Fundamento Espiritual: ${catalogCombination.spiritual}`
    : '';
  const complementoDoCruzamento =
    extra?.macumbaFundamento?.complementoDoCruzamento ||
    (foundDirKey === foundKey
      ? `Matriz Pura (${reinoNome} × ${reinoNome}): sustentar o ponto no próprio trono.${combFocusText ? ` ${combFocusText}` : ''}`
      : `Cruzamento ${reinoNome} ➔ ${dirName}: ${combFocusText || `saudar o trono de origem e apontar o pedido para ${dirName}.`}`);

  // 8. Ervas Reais classificadas pelo Catálogo Botânico (src/data/herbs.ts)
  const rawHerbNames = new Set<string>();
  if (fullEntity?.herbs) {
    fullEntity.herbs.forEach((h) => rawHerbNames.add(h));
  } else if (extra?.chosenEntityDetails?.herbs) {
    extra.chosenEntityDetails.herbs.forEach((h) => rawHerbNames.add(h));
  }
  if (extra?.macumbaFundamento?.ervasRecommendadas) {
    extra.macumbaFundamento.ervasRecommendadas.forEach((h) => rawHerbNames.add(h));
  }
  if (isPos) {
    data.ervasMornas.forEach((h) => rawHerbNames.add(h));
  } else {
    data.ervasQuentes.forEach((h) => rawHerbNames.add(h));
  }

  const quentesSet = new Set<string>(data.ervasQuentes);
  const mornasSet = new Set<string>(data.ervasMornas);
  const catalogPreparations: string[] = [];

  Array.from(rawHerbNames).forEach((hName) => {
    const clean = hName.toLowerCase().trim();
    const matchedHerb = herbsData.find(
      (cat) =>
        cat.nomePopular.toLowerCase().includes(clean) ||
        clean.includes(cat.nomePopular.toLowerCase().split(' ')[0]) ||
        cat.outrosNomes.some((o) => o.toLowerCase().includes(clean))
    );
    if (matchedHerb) {
      if (matchedHerb.classificacaoEnergia.toLowerCase().includes('quente')) {
        quentesSet.add(`${matchedHerb.nomePopular} (${matchedHerb.classificacaoEnergia})`);
      } else {
        mornasSet.add(`${matchedHerb.nomePopular} (${matchedHerb.classificacaoEnergia})`);
      }
      if (catalogPreparations.length < 3) {
        const finalidade = isPos
          ? matchedHerb.magiaPositiva?.aberturaCaminhos || matchedHerb.magiaPositiva?.protecao || matchedHerb.usosEspirituais
          : matchedHerb.magiaNegativa?.banimento || matchedHerb.usosEspirituais;
        const preparo = matchedHerb.magiaNegativa?.banhos || matchedHerb.partes?.detalhePartes || '';
        catalogPreparations.push(
          `${matchedHerb.nomePopular} [${matchedHerb.classificacaoEnergia} — ${finalidade}]${preparo ? `: ${preparo}` : ''}`
        );
      }
    } else if (isPos) {
      mornasSet.add(hName);
    } else {
      quentesSet.add(hName);
    }
  });

  const banho =
    catalogPreparations.length > 0
      ? `${isPos ? data.banhoPositivo : data.banhoNegativo} | Preparo Tradicional do Acervo: ${catalogPreparations.join(' • ')}`
      : extra?.macumbaFundamento?.banhoEDefumacao || (isPos ? data.banhoPositivo : data.banhoNegativo);

  const defumacao =
    primaryDayObj?.incenseAndResins
      ? `${isPos ? data.defumacaoPositiva : data.defumacaoNegativa} (Incensos e Resinas do Astro ${primaryDayObj.planet}: ${primaryDayObj.incenseAndResins})`
      : isPos
      ? data.defumacaoPositiva
      : data.defumacaoNegativa;

  const sacrificio = isPos
    ? polarity === 'exu'
      ? data.sacrificioExu
      : data.sacrificioPombagira
    : data.sacrificioCortePesado;

  // 9. Leitura específica do Reino naquela Caída (oracleCaidas7 de kingdoms.ts) + Voz da Entidade (entities.ts)
  const kingdomCaidaObj = originCatalogKingdom?.oracleCaidas7?.find((c) => c.caidaNumber === caidaNumero);
  const activeCaidaItem = kingdomCaidaObj?.items?.find((it) =>
    isPos ? it.key.includes('Positivo') || it.key.includes('Maioral +') : it.key.includes('Negativo') || it.key.includes('Maioral −')
  );
  const entityCaidaReading = fullEntity?.oracleVoice || activeCaidaItem?.value;
  const entityHarmonyOrTension = isPos
    ? originCatalogKingdom?.whenFavorable?.slice(0, 3).join('; ')
    : originCatalogKingdom?.whenTension?.slice(0, 3).join('; ');

  const baseAto =
    extra?.macumbaFundamento?.atoLiturgicoDaCaida ||
    (isPos
      ? `Operação de Firmeza de Ngunzo e Confirmação no ${reinoNome} (${extra?.coinFace === 'cara' ? 'Moeda Cara / Campo Espiritual' : 'Moeda Coroa / Campo Material'}): bater paó, saudar com marafo/bebida da legião e firmar o ponto.`
      : `Operação de Ebó de Corte e Quebra de Demanda no ${reinoNome} (${extra?.coinFace === 'cara' ? 'Moeda Cara / Campo Espiritual' : 'Moeda Coroa / Campo Material'}): passar os elementos do pescoço para baixo, virar o ponto e retirar-se sem olhar para trás.`);

  const ato = fullEntity?.oracleVoice
    ? `${baseAto} | Sentença de ${fullEntity.name}: "${fullEntity.oracleVoice}"`
    : baseAto;

  return {
    reinoKey: foundKey,
    reinoNome,
    directionKingdomKey: foundDirKey,
    directionKingdomName: dirName,
    coinFace: extra?.coinFace || 'coroa',
    chosenEntityName: fullEntity?.name || targetEntityName,
    maioral,
    polarity,
    caidaNumero,
    caidaTitulo,
    localDeEntrega: local,
    complementoDoCruzamento,
    exemploDeElementos: elementos,
    diaDaSemana,
    faseDaLua: lua,
    tipoDeSacrificioAnimal: sacrificio,
    oferendaPade: pade,
    ervasQuentesCorte: Array.from(quentesSet),
    ervasMornasFirmeza: Array.from(mornasSet),
    modoPreparoBanho: banho,
    defumacao,
    atoLiturgico: ato,
    entityCaidaReading,
    entityHarmonyOrTension,
    entityPracticeCare: fullEntity?.ancestralRootRole || fullEntity?.personalityArchetype,
    combinationTitle: catalogCombination?.title,
    combinationEssence: catalogCombination?.summary
  };
}
