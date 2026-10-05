// ============================================================================
// QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA) — PROTOCOLO MESTRE DE INTELIGÊNCIA
// E MOTOR DE EXAME TOTAL DE JOGO POR CAÍDA (OS 4 ESTADOS CIRÚRGICOS DA MESA)
// Em honra ao sangue dos ancestrais Indígenas de Pindorama e Pretos Banto-Kongo
// ============================================================================

import {
  CastResult,
  oracleKingdoms,
  caidasDefinitions,
  normalizeKingdomKey,
  isCoinSpiritual,
  getKingdomCombinationByKeys,
  getEntitiesForCast,
  getMacumbaFundamentoForCast
} from './oracle';
import { kingdoms } from './kingdoms';
import { entities } from './entities';
import { herbsData } from './herbs';
import { sacredSymbols22, SacredSymbol22 } from './symbology';
import { lunarPhasesCatalog, sevenPlanetaryDays } from './lunar_astro';
import { getTataPrescriptionForCaida, TataPrescriptionItem } from './tataPrescriptions';

export interface CodexPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  rules: string[];
  operationalDirective: string;
}

export interface CaidaFourStateMatrix {
  plusCara: string;   // Maioral (+) + Moeda Cara (Espiritual / Ku-Mpemba)
  plusCoroa: string;  // Maioral (+) + Moeda Coroa (Material / Ku-Nseke)
  minusCara: string;  // Maioral (−) + Moeda Cara (Espiritual / Ku-Mpemba)
  minusCoroa: string; // Maioral (−) + Moeda Coroa (Material / Ku-Nseke)
}

export interface CaidaTotalExamination {
  caidaNumber: number;
  caidaTitle: string;
  caidaTheme: string;
  customQuestion?: string;
  stateCode: '+CARA' | '+COROA' | '-CARA' | '-COROA';
  stateLabel: string;
  vereditoDireto: string;
  anatomiaDaCausa: string;
  movimentoDoTabuleiro: string;
  exameDoSetorOuPergunta: string;
  diretrizPraticaConsulente: string;
  ordemSacerdotalTata: string;
  activeGuardian: {
    name: string;
    type: 'exu' | 'pombagira';
    meaning: string;
    oracleVoice: string;
    archetypeOrRoot: string;
    offerings: string;
    beverage: string;
    smoke: string;
    herbs: string[];
  };
  tridentGeometry: {
    name: string;
    polarity: string;
    executionMode: string;
  };
  ypykueraSeal: SacredSymbol22;
  secondarySeal: SacredSymbol22;
  astroLunarTiming: {
    planetaryDay: string;
    planetName: string;
    tupiStarName: string;
    candleColors: string;
    incenseAndResins: string;
    lunarPhaseName: string;
    lunarTupiName: string;
    bantuConcept: string;
    lunarSecret: string;
  };
  prescription: TataPrescriptionItem;
}

// ============================================================================
// 1. RELATÓRIO E PROTOCOLO MESTRE DE INSTRUÇÃO PERMANENTE DA PLATAFORMA
// ============================================================================
export const YPYKUERA_INTELLIGENCE_CODEX: {
  title: string;
  subtitle: string;
  bloodCovenant: string;
  pillars: CodexPillar[];
} = {
  title: "PROTOCOLO MESTRE YPYKUÉRA & KA'AUNA — ARQUITETURA DE INTELIGÊNCIA DO JOGO",
  subtitle:
    "Diretrizes perpétuas de leitura oracular, pureza de fundamento e cruzamento integral do acervo da Quimbanda Ypykuéra",
  bloodCovenant:
    "Em nome do sangue de todos os ancestrais indígenas de Pindorama e pretos Banto-Kongo que tombaram lutando contra a escravidão, a catequese e o apagamento: este sistema preserva a Quimbanda como ciência soberana de cura, feitiçaria, defesa, liberdade e comando territorial.",
  pillars: [
    {
      id: "lei-pureza-raiz",
      number: "I",
      title: "Lei de Pureza Doutrinária e Fidelidade ao Sangue Ancestral",
      subtitle: "Pindorama (Tupi-Guarani) + Kongo-Angola (Banto) + Magrebe-Mande-Mandinka",
      rules: [
        "1. Rejeição total a qualquer moralismo judaico-cristão/abraâmico (conceitos de pecado, culpa, submissão servil ou evolução cármica kardecista).",
        "2. Rejeição total ao ocultismo europeu e salomônico (goetia, anjos cabalísticos, demônios medievais europeus ou jargões esotéricos vazios).",
        "3. Distinção estrita de matriz: Quimbanda NÃO é culto de Orixá iorubá — jamais misturar obi, orobô, acaçá ou ritos de ori na mesa de Exu e Pombagira.",
        "4. Linguagem reta, firme e técnica de terreiro: sem adjetivos vazios ou inventados ('padê nobre', etc.). Cada elemento citado vem diretamente dos tratados de Reinos, Entidades, Ervas, Simbologia e Astromagia."
      ],
      operationalDirective:
        "Toda leitura e prescrição gerada na plataforma deve cruzar exclusivamente os dados reais de kingdoms.ts, entities.ts, herbs.ts, symbology.ts, lunar_astro.ts e history.ts."
    },
    {
      id: "engenharia-5-pecas",
      number: "II",
      title: "A Engenharia Cirúrgica das Peças em Cada Caída",
      subtitle: "Por que cada Caída já entrega um Exame Total completo da situação ou pergunta",
      rules: [
        "1. OS 7 BÚZIOS (1 a 7 Abertos = ORIGEM): Revelam em qual dos 7 Reinos nasce a questão e qual é o processo vital ativo (1 Encruzilhadas/Escolha, 2 Cruzeiros/Travessia, 3 Matas/Vitalidade, 4 Kalunga Pequena/Encerramento, 5 Almas/Memória, 6 Lira/Ouro e Desejo, 7 Praia/Fluxo).",
        "2. O TRIDENTE ÚNICO (1 a 7 = DESTINO & POLARIDADE): O Tridente é um só na tábua. Ele aponta para qual Reino a energia caminha (Matriz Pura se Origem = Destino, ou um dos 21 Cruzamentos) e define automaticamente a Polaridade pela sua posição geométrica no tabuleiro: ESQUERDA E ABAIXO (Cruzeiros, Matas, Cemitério) = Polaridade Feminina (Pombagira) • DIREITA E ACIMA (Encruzilhada, Almas, Lira, Praia) = Polaridade Masculina (Exu).",
        "3. O BÚZIO NEGRO (MAIORAL + ou − = SENTENÇA): Aberto (+) decreta caminho aberto, confirmação e Firmeza de Sustentação de Ngunzo. Fechado (−) decreta trancamento, demanda, cobrança e Ebó/Macumba de Corte, Sacudimento e Troca Vital.",
        "4. A MOEDA DE TESTEMUNHO (CARA vs COROA = ANATOMIA DA CAUSA): Cara aponta Ku-Mpemba (Invisível/Espiritual: feitiço, olho-gordo, obsessor, intuição ou ancestralidade). Coroa aponta Ku-Nseke (Matéria/Visível: conduta, dinheiro, corpo físico, acordo humano ou erro prático).",
        "5. O SELO YPYKUÉRA & GUARDIÃO REGENTE: Cada cruzamento convoca o Exu e a Pombagira daquela ponte, suas ervas, seu dia/lua e o Grafismo de Poder Ypykuéra (dos 22 Símbolos) que assina o trabalho no chão."
      ],
      operationalDirective:
        "Qualquer caída (1ª a 7ª) ou pergunta avulsa feita ao tabuleiro é lida pela combinação exata dessas 5 chaves, gerando 4 Estados Cirúrgicos (+Cara, +Coroa, -Cara, -Coroa)."
    },
    {
      id: "anatomia-4-estados",
      number: "III",
      title: "Os 4 Estados Cirúrgicos de Jogo (Maioral × Moeda)",
      subtitle: "A chave que separa o diagnóstico certeiro da adivinhação comum",
      rules: [
        "• ESTADO 1 — MAIORAL (+) + MOEDA CARA (ESPIRITUAL): A vitória, proteção ou abertura já está decretada no plano invisível (Ku-Mpemba). Os guardiões e ancestrais estão na frente abrindo a visão e blindando o caminho. Pede Firmeza de confirmação espiritual.",
        "• ESTADO 2 — MAIORAL (+) + MOEDA COROA (MATERIAL): A força já desceu para a Terra (Ku-Nseke). Indica resultado concreto, dinheiro na mão, saúde firme, contrato fechado ou aliança física leal. Pede Firmeza de imantação material (moedas, ferramentas, corpo).",
        "• ESTADO 3 — MAIORAL (−) + MOEDA CARA (ESPIRITUAL): O bloqueio vem do invisível — feitiçaria plantada, demanda enviada, olho-gordo pesado, espírito parasita (kiumba) ou cobrança de morto/guardião. Pede Ebó de Corte, Sacudimento, Troca Vital e Virada de Ponto.",
        "• ESTADO 4 — MAIORAL (−) + MOEDA COROA (MATERIAL): O bloqueio nasce na matéria — autossabotagem, teimosia, imprudência financeira, traição humana concreta, desgaste biológico ou porta aberta por má conduta. Pede Corte de hábito/laço terreno + Ebó de retificação."
      ],
      operationalDirective:
        "Nunca tratar Maioral (−) em Cara da mesma forma que Maioral (−) em Coroa: Cara corta-se o feitiço/espírito; Coroa corrige-se a conduta/matéria junto com o descarrego."
    },
    {
      id: "leitura-cruzada-7-caidas",
      number: "IV",
      title: "A Teia das 7 Caídas e a Soberania da 7ª Caída (Coroa & Raiz)",
      subtitle: "Como as 7 Caídas conversam entre si no Dossiê Sacerdotal",
      rules: [
        "• 1ª Caída (Cabeça/Personalidade) × 5ª Caída (Demanda/Guerra): Se a 1ª está (−) e a 5ª está (+), o inimigo é a própria cabeça do consulente. Se a 1ª está (+) e a 5ª está (−), o consulente está lúcido mas sofre ataque externo real. Se ambas estão (−), a demanda já invadiu a mente.",
        "• 4ª Caída (Saúde/Corpo) × 5ª Caída (Demanda): Se ambas estão (−), o ataque espiritual já somatizou na carne, exigindo troca vital imediata (bife/fígado/ovos/sacudimento).",
        "• 2ª Caída (Amor/Alianças) × 3ª Caída (Trabalho/Ouro): Revela se a vida afetiva sustenta ou drena a prosperidade material.",
        "• 7ª Caída (Ancestralidade/Coroa) × 1ª e 6ª Caídas: Quando o Reino da 7ª Caída se repete na 1ª (Cabeça) ou na 6ª (Destino), os Guardiões de Raiz (Exu e Pombagira de Coroa) assumiram o comando direto da vida do consulente."
      ],
      operationalDirective:
        "O Dossiê Sacerdotal sintetiza automaticamente cada caída individual e a teia cruzada das 7 caídas, gerando o plano de ação em ordem estrita de prioridade ritual."
    }
  ]
};

// ============================================================================
// 2. MATRIZ DOS 4 ESTADOS CIRÚRGICOS PARA CADA UMA DAS 7 CAÍDAS
// ============================================================================
export const CAIDA_FOUR_STATE_MATRIX: Record<number, CaidaFourStateMatrix> = {
  1: {
    plusCara:
      "CABEÇA ALINHADA NO ASTRAL (+ CARA): A intuição do consulente está afiada e os guardiões já estão soprando a direção certa nos pensamentos e sonhos. Não há nuvem obsessiva sobre a coroa: o que o espírito sente é aviso real e deve ser ouvido.",
    plusCoroa:
      "COMANDO PRÁTICO E PULSO FIRME (+ COROA): Mente fria, estratégica e lúcida no mundo físico. O consulente está com a rédea da própria vida nas mãos, tomando decisões concretas acertadas e impondo respeito pela postura.",
    minusCara:
      "PERTURBAÇÃO ASTRAL NA CABEÇA (− CARA): Há fumaça espiritual, projeção de feitiço sobre o juízo, olho-gordo ou espírito obsessor soprando confusão, insônia, medo e pensamentos repetitivos que não pertencem ao consulente.",
    minusCoroa:
      "AUTOSSABOTAGEM E ERRO DE CONDUTA (− COROA): O trancamento nasce da própria cabeça do consulente na matéria — teimosia, impulsividade, boca aberta antes da hora, desorganização ou insistência num erro prático."
  },
  2: {
    plusCara:
      "CONEXÃO MAGNÉTICA E ALIANÇA ESPIRITUAL (+ CARA): Há sintonia verdadeira de espírito, proteção da guarda sobre o vínculo e encantamento magnético limpo favorecendo a união, a sedução e a lealdade.",
    plusCoroa:
      "ESTABILIDADE E RECIPROCIDADE CONCRETA (+ COROA): Relação ou parceria firmada em atitudes reais, presença física, desejo correspondido e construção prática sob o mesmo teto ou propósito.",
    minusCara:
      "AMARRAÇÃO, INVEJA AFETIVA OU SOMBRA ESPIRITUAL (− CARA): Interferência oculta sobre a vida amorosa — feitiço passional, olho-gordo sobre o casal, carga de ex-parceiro ou espírito obsessor provocando brigas repentinas e esfriamento sem motivo.",
    minusCoroa:
      "DESGASTE REAL, TRAIÇÃO OU RELAÇÃO DESIGUAL (− COROA): O problema afetivo é concreto e comportamental — falta de respeito, mentira, frieza, dependência emocional ou parceria já morta que o consulente insiste em carregar."
  },
  3: {
    plusCara:
      "CAMINHO DE OURO ABERTO NO INVISÍVEL (+ CARA): A guarda já destrancou as portas no astral; oportunidades, clientes, intuições de negócio e chamados profissionais estão sendo atraídos magneticamente para as mãos do consulente.",
    plusCoroa:
      "FATURAMENTO, CONTRATO E COLHEITA FÍSICA (+ COROA): Dinheiro vivo entrando, trabalho produtivo, negócio bem estruturado e avanço patrimonial sólido pela competência e execução direta na praça.",
    minusCara:
      "TRANCAMENTO ESPIRITUAL DE PORTA E OLHO-GORDO COMERCIAL (− CARA): Há inveja pesada, praga ou trabalho arriado para secar o faturamento, afastar clientes e fazer o dinheiro sumir como água entre os dedos.",
    minusCoroa:
      "SANGRIA FINANCEIRA E ERRO DE GESTÃO (− COROA): O bloqueio material vem de sociedade mal escolhida, desorganização financeira, dívida impensada, contrato mal assinado ou estagnação prática no trabalho."
  },
  4: {
    plusCara:
      "ESCUDO BIOENERGÉTICO BLINDADO (+ CARA): O duplo espiritual e o Ngunzo vital estão fechados contra vampirismo, mantendo o sono reparador, o ânimo elevado e a proteção da guarda sobre o corpo.",
    plusCoroa:
      "VIGOR FÍSICO E RECUPERAÇÃO ORGÂNICA (+ COROA): Corpo resistente, sangue forte e excelente resposta a tratamentos físicos, exercícios e cuidados de saúde no plano terreno.",
    minusCara:
      "DRENAGEM VITAL E CARGA NO CORPO (− CARA): Miasma espiritual, espírito obsessor ou feitiço desceu para a carne — causando exaustão súbita, peso na nuca e costas, insônia ou dores que os exames clínicos não explicam. Exige Troca Vital no chão.",
    minusCoroa:
      "DESGASTE BIOLÓGICO E ALERTA ORGÂNICO (− COROA): O corpo físico está cobrando no plano material — estresse acumulado, inflamação, negligência com a saúde ou falta de descanso. Exige cuidado médico imediato aliado ao banho de recomposição."
  },
  5: {
    plusCara:
      "SENTINELAS EM GUARDA E VITÓRIA OCULTA (+ CARA): A tronqueira espiritual já interceptou e neutralizou as maldades enviadas antes que tocassem o consulente. Os guardiões estão vencendo a guerra no astral.",
    plusCoroa:
      "SUPREMACIA EM DISPUTAS E PROCESSOS (+ COROA): Vitória concreta sobre concorrentes, causas judiciais, disputas de território ou adversários declarados no mundo físico.",
    minusCara:
      "DEMANDA ATIVA E FEITIÇARIA ENVIADA (− CARA): Alerta vermelho de guerra espiritual: há trabalho feito, projeção mental maligna, praga ou espírito mandado atacando diretamente a vida do consulente. Exige Ebó de Corte e Virada de Ponto imediata.",
    minusCoroa:
      "INIMIGO DECLARADO, TRAIÇÃO E ARMADILHA TERRENA (− COROA): O ataque vem de gente viva e próxima — falsos amigos, sócios desleais, calúnia profissional, perseguição jurídica ou emboscada prática. Feche a boca e corte o acesso dos traidores."
  },
  6: {
    plusCara:
      "ESTRADA DESTRANCADA PELA ESPIRITUALIDADE (+ CARA): O destino à frente já foi preparado pelos guardiões; sincronicidades, avisos e encontros decisivos guiarão o próximo ciclo com segurança.",
    plusCoroa:
      "EXPANSÃO MATERIAL E MUDANÇA VITORIOSA (+ COROA): Caminho físico aberto para viagens, mudanças de casa/cidade, novos contratos, promoções e crescimento sólido no curto e médio prazo.",
    minusCara:
      "ARMADILHA ASTRAL NO CAMINHO FUTURO (− CARA): Há uma sombra ou trancamento plantado à frente tentando desviar o consulente do seu destino ou atrasar sua virada de ciclo. Exige limpeza preventiva de estrada.",
    minusCoroa:
      "RISCO DE PASSO EM FALSO NA MATÉRIA (− COROA): Se o consulente avançar no impulso ou repetir a mesma estratégia velha, cairá em prejuízo concreto. É preciso corrigir a rota prática antes de assinar ou mudar."
  },
  7: {
    plusCara:
      "ALIANÇA DE COROA E BÊNÇÃO DOS BAKULU (+ CARA): Os antepassados de sangue (Ypykuéra/Bakulu) e os Guardiões de Raiz (Exu e Pombagira de Coroa) estão de pé, confirmando o chamado espiritual, a mediunidade e a proteção sobre o destino.",
    plusCoroa:
      "HERANÇA DE FORÇA E SUSTENTAÇÃO DE FAMÍLIA (+ COROA): A força da raiz ancestral sustenta o chão material do consulente — protegendo a casa, o patrimônio, a honra do nome e a sobrevivência digna na Terra.",
    minusCara:
      "COBRANÇA DE RAIZ ANCESTRAL OU GUARDIÃO (− CARA): Há pendência séria no fundamento espiritual — guardião de coroa esquecido, promessa não cumprida ou espírito familiar antigo (Anguéra) em sofrimento cobrando luz e ordem na mesa.",
    minusCoroa:
      "MALDIÇÃO HEREDITÁRIA E REPETIÇÃO DE CICLO FAMILIAR (− COROA): O consulente está repetindo na carne e no bolso a mesma sina dolorosa dos antepassados (ciclos de falência, abandono, vício ou divisão familiar). Exige corte de herança de atraso na raiz."
  }
};

// ============================================================================
// 3. MAPEAMENTO DOS 22 SÍMBOLOS YPYKUÉRA POR REINO, CAÍDA E OPERAÇÃO
// ============================================================================
const KINGDOM_PRIMARY_SEALS: Record<string, { positiveSealId: string; negativeSealId: string }> = {
  encruzilhada: { positiveSealId: 'tata', negativeSealId: 'guarini' },
  cruzeiro: { positiveSealId: 'ubixaba', negativeSealId: 'anhangarata' },
  matas: { positiveSealId: 'kaa', negativeSealId: 'iaguara' },
  cemiterio: { positiveSealId: 'ita', negativeSealId: 'teo' },
  almas: { positiveSealId: 'abauna', negativeSealId: 'pytuna' },
  lira: { positiveSealId: 'tecoara-itaiuba', negativeSealId: 'syguaraiy' },
  praia: { positiveSealId: 'y', negativeSealId: 'ysoko' }
};

const CAIDA_THEMATIC_SEALS: Record<number, string> = {
  1: 'ubixaba',         // 1ª Cabeça / Comando
  2: 'syguaraiy',       // 2ª Amor / Fascínio
  3: 'caramengua',      // 3ª Trabalho / Balança do Ouro
  4: 'posanongara',     // 4ª Saúde / Ciência da Cura
  5: 'guarini',         // 5ª Guerra / Demanda
  6: 'ybytu',           // 6ª Destino / Sopro do Caminho
  7: 'abauna'           // 7ª Raiz Ancestral Indígena e Preta
};

function findSealById(id: string): SacredSymbol22 {
  return sacredSymbols22.find((s) => s.id === id) || sacredSymbols22[0];
}

// ============================================================================
// 4. MOTOR DE EXAME TOTAL DE JOGO POR CAÍDA (OU PERGUNTA ESPECÍFICA)
// ============================================================================
export function generateCompleteCaidaExamination(
  cast: CastResult,
  chosenEntityName?: string,
  customQuestion?: string
): CaidaTotalExamination {
  const stepNum = cast.fallNumber >= 1 && cast.fallNumber <= 7 ? cast.fallNumber : 1;
  const def = caidasDefinitions.find((c) => c.id === stepNum) || caidasDefinitions[0];

  const originKingdom = oracleKingdoms[cast.openCowries] || oracleKingdoms[1];
  const targetKingdom = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
  const originKey = normalizeKingdomKey(originKingdom.id);
  const targetKey = normalizeKingdomKey(targetKingdom.id);

  const isPos = cast.maioral === 'positive';
  const isCara = isCoinSpiritual(cast.coin);

  const stateCode: CaidaTotalExamination['stateCode'] = isPos
    ? isCara
      ? '+CARA'
      : '+COROA'
    : isCara
    ? '-CARA'
    : '-COROA';

  const stateLabel = isPos
    ? isCara
      ? 'Maioral (+) Aberto × Moeda Cara (Espiritual / Ku-Mpemba)'
      : 'Maioral (+) Aberto × Moeda Coroa (Material / Ku-Nseke)'
    : isCara
    ? 'Maioral (−) Fechado × Moeda Cara (Demanda / Invisível / Ku-Mpemba)'
    : 'Maioral (−) Fechado × Moeda Coroa (Trava na Matéria / Conduta / Ku-Nseke)';

  const matrix = CAIDA_FOUR_STATE_MATRIX[stepNum] || CAIDA_FOUR_STATE_MATRIX[1];
  const vereditoBase = isPos
    ? isCara
      ? matrix.plusCara
      : matrix.plusCoroa
    : isCara
    ? matrix.minusCara
    : matrix.minusCoroa;

  // Lookup Kingdom & 21 Combinations from kingdoms.ts
  const originCatalog = kingdoms.find((k) => k.id === originKey);
  const targetCatalog = kingdoms.find((k) => k.id === targetKey);
  const comb = getKingdomCombinationByKeys(originKey, targetKey);

  // Lookup Kingdom's specific Caída item from kingdoms.ts (oracleCaidas7)
  const kingdomCaida = originCatalog?.oracleCaidas7?.find((c) => c.caidaNumber === stepNum);
  const caidaNucleo = kingdomCaida?.items?.find((i) => i.key.includes('Núcleo'))?.value || '';
  const caidaMaioralItem =
    kingdomCaida?.items?.find((i) =>
      isPos
        ? i.key.includes('Positivo') || i.key.includes('Maioral +') || i.key.includes('Vitória')
        : i.key.includes('Negativo') || i.key.includes('Maioral −') || i.key.includes('Derrota')
    )?.value || '';
  const caidaMoedaItem =
    kingdomCaida?.items?.find((i) => (isCara ? i.key.includes('Cara') : i.key.includes('Coroa')))?.value || '';
  const caidaConselhoItem =
    kingdomCaida?.items?.find((i) => i.key.includes('Conselho') || i.key.includes('Como vencer'))?.value || '';

  // Entities for this cast
  const entitiesInfo = getEntitiesForCast(cast);
  const explicitEntity = chosenEntityName
    ? entities.find((e) => e.name.toLowerCase() === chosenEntityName.toLowerCase())
    : undefined;
  const fallbackEntity =
    cast.polarity === 'exu'
      ? entitiesInfo.ancestralEntities.exuAncestral
      : entitiesInfo.ancestralEntities.pombagiraAncestral;
  const activeEntity = explicitEntity || fallbackEntity || entities[0];

  // Polaridade Geométrica do Tridente Único no Tabuleiro (< Esquerda e Abaixo = Feminino/Pombagira | Direita e Acima = Masculino/Exu >)
  const tridentGeometry =
    cast.polarity === 'pombagira'
      ? {
          name: 'Tridente à Esquerda e Abaixo (Hemisfério Feminino / Pombagira)',
          polarity: 'Feminina / Receptiva (Pombagira)',
          executionMode:
            'Ponteiro apontado para Esquerda e Abaixo no tabuleiro (Cruzeiros, Matas ou Kalunga Pequena): responde na polaridade Feminina (Pombagira).'
        }
      : {
          name: 'Tridente à Direita e Acima (Hemisfério Masculino / Exu)',
          polarity: 'Masculina / Ativa (Exu)',
          executionMode:
            'Ponteiro apontado para Direita e Acima no tabuleiro (Encruzilhadas, Almas, Lira ou Praia): responde na polaridade Masculina (Exu).'
        };

  // Ypykuéra Seals from symbology.ts
  const kingdomSeals = KINGDOM_PRIMARY_SEALS[originKey] || KINGDOM_PRIMARY_SEALS.encruzilhada;
  const primarySealId = isPos ? kingdomSeals.positiveSealId : kingdomSeals.negativeSealId;
  const secondarySealId = CAIDA_THEMATIC_SEALS[stepNum] || 'ubixaba';
  const ypykueraSeal = findSealById(primarySealId);
  const secondarySeal = findSealById(secondarySealId);

  // Macumba & Prescription
  const macumba = getMacumbaFundamentoForCast(cast, activeEntity.name);
  const prescription = getTataPrescriptionForCaida(
    stepNum,
    def.title,
    originKingdom.id,
    originKingdom.name,
    cast.maioral,
    cast.polarity,
    {
      directionKingdomKey: targetKingdom.id,
      directionKingdomName: targetKingdom.name,
      coinFace: isCara ? 'cara' : 'coroa',
      chosenEntityName: activeEntity.name,
      chosenEntityDetails: {
        name: activeEntity.name,
        offerings: activeEntity.offerings,
        beverage: activeEntity.beverage,
        smoke: activeEntity.smoke,
        herbs: activeEntity.herbs
      },
      macumbaFundamento: macumba
    }
  );

  // Astro & Lunar details from lunar_astro.ts
  const dayMatch =
    sevenPlanetaryDays.find((d) =>
      d.kingdomsAligned.some((k) => k.toLowerCase().includes(originKey))
    ) || sevenPlanetaryDays[0];
  const lunarId = isPos ? (originKey === 'lira' || originKey === 'praia' ? 'cheia' : 'crescente') : 'minguante';
  const lunarMatch = lunarPhasesCatalog.find((l) => l.id === lunarId) || lunarPhasesCatalog[0];

  // Build surgical texts
  const vereditoDireto = customQuestion?.trim()
    ? `RESPOSTA DIRETA À PERGUNTA ("${customQuestion.trim()}"): ${
        isPos ? 'SIM — CAMINHO ABERTO E CONFIRMADO PELO MAIORAL (+)' : 'NÃO / ALERTA DE BLOQUEIO — MAIORAL FECHADO (−) EXIGE CORTE ANTES DE AVANÇAR'
      }. ${vereditoBase}`
    : vereditoBase;

  const anatomiaDaCausa = `${caidaNucleo ? `${caidaNucleo} • ` : ''}Na raiz do ${originKingdom.name} (${originKingdom.principle}: "${originKingdom.essentialQuestion}"), o Maioral respondeu ${
    isPos ? 'ABERTO (+)' : 'FECHADO (−)'
  } (${caidaMaioralItem || (isPos ? originKingdom.positive.slice(0, 3).join(', ') : originKingdom.negative.slice(0, 3).join(', '))}) e a Moeda caiu em ${
    isCara ? 'CARA (Invisível / Ku-Mpemba)' : 'COROA (Matéria / Ku-Nseke)'
  } (${caidaMoedaItem || (isCara ? 'a raiz opera no plano espiritual/oculto' : 'a raiz opera nas atitudes e condições materiais')}).`;

  const movimentoDoTabuleiro =
    originKey === targetKey
      ? `MATRIZ PURA CONCENTRADA (${originKingdom.name} ➔ ${targetKingdom.name}): Os Búzios e o Tridente cravaram no mesmo Reino. A energia não se espalha: ela dobra de peso dentro do próprio ${originKingdom.name}. ${
          comb ? `${comb.summary} (${isPos ? comb.positive : comb.tension})` : ''
        }`
      : `CRUZAMENTO DE FORÇAS (${originKingdom.name} ➔ ${targetKingdom.name}): A questão nasce no ${originKingdom.name} (${originKingdom.movement}) e corre na direção do ${targetKingdom.name} (${targetKingdom.movement}). ${
          comb ? `Pelo Tratado de ${comb.title} (${comb.formula}): ${isPos ? comb.positive : comb.tension}` : ''
        }`;

  const sectorSpecificText =
    stepNum === 1
      ? comb?.personalityImpact || originCatalog?.fundamento || ''
      : stepNum === 2
      ? `${isPos ? originKingdom.lovePositive : originKingdom.loveNegative} ${comb?.love || ''}`
      : stepNum === 3
      ? `${isPos ? originKingdom.workPositive : originKingdom.workNegative} ${comb?.financial || ''}`
      : stepNum === 7
      ? `${comb?.ancestralImpact || originKingdom.spiritual} ${activeEntity.ancestralRootRole || ''}`
      : `${originKingdom.spiritual} ${comb?.spiritual || ''}`;

  const exameDoSetorOuPergunta = customQuestion?.trim()
    ? `Exame específico para "${customQuestion.trim()}" na ${def.title}: ${sectorSpecificText}`
    : `${sectorSpecificText}`;

  const cleanConselho = caidaConselhoItem ? caidaConselhoItem.replace(/\.+$/, '') : '';
  const diretrizPraticaConsulente = `${
    cleanConselho ? `${cleanConselho}. ` : ''
  }Na conduta diária (${isCara ? 'guardando absoluto sigilo espiritual' : 'agindo com firmeza prática e decisão'}), ${
    isPos
      ? `aproveite a força aberta do ${originKingdom.name} caminhando para o ${targetKingdom.name} sem hesitar e sem expor seus planos a ninguém.`
      : `corte imediatamente os pontos de vulnerabilidade (${originCatalog?.whenTension?.slice(0, 2).map((t) => t.toLowerCase()).join(' e ') || 'desgaste e exposição'}) e aguarde a limpeza espiritual antes de dar novos passos.`
  }`;

  const ordemSacerdotalTata = `${prescription.atoLiturgico} Riscar/ativar o selo Ypykuéra ${ypykueraSeal.name} (${ypykueraSeal.subtitle}) cruzado com ${secondarySeal.name} sob a regência de ${activeEntity.name}.`;

  return {
    caidaNumber: stepNum,
    caidaTitle: def.title,
    caidaTheme: def.theme,
    customQuestion: customQuestion?.trim() || undefined,
    stateCode,
    stateLabel,
    vereditoDireto,
    anatomiaDaCausa,
    movimentoDoTabuleiro,
    exameDoSetorOuPergunta,
    diretrizPraticaConsulente,
    ordemSacerdotalTata,
    activeGuardian: {
      name: activeEntity.name,
      type: (activeEntity.type === 'pombagira' ? 'pombagira' : 'exu'),
      meaning: activeEntity.meaning,
      oracleVoice: activeEntity.oracleVoice || 'Quem caminha na lei da encruza nunca anda sozinho.',
      archetypeOrRoot:
        (stepNum === 7 ? activeEntity.ancestralRootRole : activeEntity.personalityArchetype) ||
        activeEntity.description,
      offerings: activeEntity.offerings,
      beverage: activeEntity.beverage,
      smoke: activeEntity.smoke,
      herbs: activeEntity.herbs
    },
    tridentGeometry,
    ypykueraSeal,
    secondarySeal,
    astroLunarTiming: {
      planetaryDay: dayMatch.dayName,
      planetName: `${dayMatch.planet} ${dayMatch.planetSymbol}`,
      tupiStarName: dayMatch.tupiStarName,
      candleColors: dayMatch.candleColors,
      incenseAndResins: dayMatch.incenseAndResins,
      lunarPhaseName: lunarMatch.name,
      lunarTupiName: lunarMatch.tupiName,
      bantuConcept: lunarMatch.bantuConcept,
      lunarSecret: lunarMatch.ritualSecret
    },
    prescription
  };
}
