// ============================================================================
// QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA) — FUNDAMENTO DA LEITURA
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
  getMacumbaFundamentoForCast,
  getOriginKingdom,
  isAllCowriesClosed,
  getAllClosedCaidaMeaning,
  resolveChosenEntityForCast,
  nomeComRotuloEdicaoLivre
} from './oracle';
import { kingdoms } from './kingdoms';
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
  stateCode: '+CARA' | '+COROA' | '-CARA' | '-COROA';
  stateLabel: string;
  vereditoDireto: string;
  anatomiaDaCausa: string;
  movimentoDoTabuleiro: string;
  diretrizPraticaConsulente: string;
  ordemSacerdotalTata: string;
  activeGuardian: {
    name: string;
    /** Nome veio de edição livre do Tata (fora das possibilidades). */
    isFreeEdit: boolean;
    /** Nome livre que não está no catálogo de entidades. */
    outsideCatalog: boolean;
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
// 1. FUNDAMENTO DA LEITURA DA PLATAFORMA
// ============================================================================
export const YPYKUERA_INTELLIGENCE_CODEX: {
  title: string;
  subtitle: string;
  bloodCovenant: string;
  pillars: CodexPillar[];
} = {
  title: "FUNDAMENTO DA LEITURA YPYKUÉRA & KA'AUNA — COMO O JOGO SE LÊ",
  subtitle:
    "Leitura oracular, fundamento e cruzamento do acervo da Quimbanda Ypykuéra",
  bloodCovenant:
    "Em nome do sangue de todos os ancestrais indígenas de Pindorama e pretos Banto-Kongo que tombaram lutando contra a escravidão, a catequese e o apagamento: este sistema preserva a Quimbanda como culto ancestral de cura, feitiçaria, defesa, liberdade e comando territorial.",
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
      title: "As 5 peças de cada caída",
      subtitle: "O que cada caída mostra sozinha",
      rules: [
        "1. OS 7 BÚZIOS (0 a 7 Abertos = ORIGEM): De 1 a 7 abertos, revelam em qual dos 7 Reinos nasce a questão e qual é o processo vital ativo (1 Encruzilhadas/Escolha, 2 Cruzeiros/Travessia, 3 Matas/Vitalidade, 4 Kalunga Pequena/Encerramento, 5 Almas/Memória, 6 Lira/Ouro e Desejo, 7 Praia/Fluxo). Com 0 abertos (todos fechados), nenhuma origem abre: o reino regente passa a ser o do tridente, sem cruzamento.",
        "2. O TRIDENTE ÚNICO (1 a 7 = DESTINO & POLARIDADE): O Tridente é um só na tábua. Ele aponta para qual Reino a energia caminha (Matriz Pura se Origem = Destino, ou um dos 21 cruzamentos entre Reinos, que com os 7 Reinos puros fecham 28 matrizes) e define automaticamente a Polaridade pela sua posição geométrica no tabuleiro: ESQUERDA E ABAIXO (Cruzeiros, Matas, Cemitério) = Polaridade Feminina (Pombagira) • DIREITA E ACIMA (Encruzilhada, Almas, Lira, Praia) = Polaridade Masculina (Exu).",
        "3. O BÚZIO NEGRO (MAIORAL + ou − = SENTENÇA): Aberto (+) decreta caminho aberto, confirmação e Firmeza de Sustentação de Ngunzo. Fechado (−) decreta trancamento, demanda, cobrança e Ebó/Macumba de Corte, Sacudimento e Troca Vital.",
        "4. A MOEDA DE TESTEMUNHO (CARA vs COROA = DE ONDE VEM A QUESTÃO): Cara aponta Ku-Mpemba (Espiritual: feitiço, olho-gordo, espírito encostado, intuição ou ancestralidade). Coroa aponta Ku-Nseke (Material: conduta, dinheiro, corpo físico, acordo humano ou erro prático).",
        "5. O SELO YPYKUÉRA & GUARDIÃO REGENTE: Cada cruzamento convoca o Exu e a Pombagira daquelas possibilidades, suas ervas, seu dia/lua e o Grafismo de Poder Ypykuéra (dos 22 Símbolos) que assina o trabalho no chão."
      ],
      operationalDirective:
        "Qualquer caída (1ª a 7ª) ou pergunta avulsa feita ao tabuleiro é lida pela combinação exata dessas 5 chaves, gerando os 4 casos do jogo (+Cara, +Coroa, -Cara, -Coroa)."
    },
    {
      id: "anatomia-4-estados",
      number: "III",
      title: "Os 4 casos do jogo (Maioral × Moeda)",
      subtitle: "Como separar a resposta espiritual da resposta material",
      rules: [
        "• ESTADO 1 — MAIORAL (+) + MOEDA CARA (ESPIRITUAL): resposta positiva no campo espiritual (Ku-Mpemba). Guardiões e ancestrais estão na frente, abrindo a visão e protegendo o caminho. Pede firmeza de confirmação espiritual.",
        "• ESTADO 2 — MAIORAL (+) + MOEDA COROA (MATERIAL): resposta positiva no campo material (Ku-Nseke). Indica resultado concreto: dinheiro, saúde firme, contrato fechado ou aliança leal. Pede firmeza material (moedas, ferramentas, corpo).",
        "• ESTADO 3 — MAIORAL (−) + MOEDA CARA (ESPIRITUAL): alerta no campo espiritual — pode envolver feitiçaria, demanda, olho-gordo, espírito encostado (kiumba) ou cobrança de morto/guardião; confirme nas demais caídas. Pede ebó de corte, limpeza, troca vital e virada do ponto.",
        "• ESTADO 4 — MAIORAL (−) + MOEDA COROA (MATERIAL): O alerta se manifesta no campo material. Interprete pelo assunto da caída e pela sombra específica do Reino; não atribua ao consulente uma conduta que a leitura não apontou."
      ],
      operationalDirective:
        "Nunca tratar Maioral (−) em Cara da mesma forma que Maioral (−) em Coroa: Cara investiga o fundamento espiritual; Coroa situa a leitura no campo material. Em ambos os casos, a orientação deve seguir a interpretação específica da caída e do Reino."
    },
    {
      id: "leitura-cruzada-7-caidas",
      number: "IV",
      title: "Como as 7 caídas se leem juntas",
      subtitle: "A 7ª Caída (raiz) ligada à cabeça e ao destino",
      rules: [
        "• 1ª Caída (Cabeça/Personalidade) × 5ª Caída (Demanda/Guerra): Compare as interpretações específicas dos Reinos e das moedas. A combinação dos sinais, sozinha, não define a causa do alerta nem confirma ataque externo. Descreva apenas o que as duas caídas sustentam.",
        "• 4ª Caída (Saúde/Corpo) × 5ª Caída (Demanda): Se ambas estão (−), o ataque espiritual já somatizou na carne, exigindo troca vital imediata (bife/fígado/ovos/sacudimento).",
        "• 2ª Caída (Amor/Alianças) × 3ª Caída (Trabalho/Ouro): Revela se a vida afetiva sustenta ou drena a prosperidade material.",
        "• 7ª Caída (Ancestralidade/Coroa) × 1ª e 6ª Caídas: Quando o Reino da 7ª Caída se repete na 1ª (Cabeça) ou na 6ª (Destino), os Guardiões de Raiz (Exu e Pombagira de Coroa) assumiram o comando direto da vida do consulente."
      ],
      operationalDirective:
        "O Dossiê Sacerdotal junta cada caída com as demais e monta o plano de ação nesta ordem: primeiro limpar, depois confirmar, por fim movimentar."
    }
  ]
};

// ============================================================================
// 2. MATRIZ DOS 4 ESTADOS CIRÚRGICOS PARA CADA UMA DAS 7 CAÍDAS
// ============================================================================
export const CAIDA_FOUR_STATE_MATRIX: Record<number, CaidaFourStateMatrix> = {
  1: {
    plusCara: "Mente clara no plano espiritual. Intuição boa e guardiões orientando.",
    plusCoroa: "Mente prática firme. Decisão certa e postura segura.",
    minusCara: "Alerta no campo espiritual: confusão, sono pesado ou influência externa a confirmar nas demais caídas.",
    minusCoroa: "Alerta no campo material. O significado depende do Reino e da caída."
  },
  2: {
    plusCara: "Atração e proteção no vínculo.",
    plusCoroa: "Relação estável na prática: reciprocidade e construção juntos.",
    minusCara: "Alerta espiritual no vínculo: pode haver amarração ou inveja afetiva; confirme nas demais caídas.",
    minusCoroa: "Desgaste concreto: falta de respeito, reciprocidade baixa ou relação esgotada."
  },
   3: {
    plusCara: "Caminhos abertos no plano espiritual. Oportunidades a caminho.",
    plusCoroa: "Ganho e contrato concretos.",
    minusCara: "Alerta espiritual no trabalho e no dinheiro: travas e possível olho-gordo comercial; confirme nas demais caídas.",
    minusCoroa: "Perda ou atraso concreto: erro de gestão, dívida ou sociedade ruim."
  },
   4: {
    plusCara: "Proteção boa e sono reparador.",
    plusCoroa: "Corpo com vigor e boa resposta aos cuidados.",
    minusCara: "Alerta espiritual ligado ao corpo: cansaço ou peso sem causa prática clara; investigue com cuidado.",
    minusCoroa: "Desgaste físico concreto. Procure avaliação médica e descanso."
  },
  5: {
    plusCara: "Guarda forte. Emboscadas afastadas.",
    plusCoroa: "Vitória em disputa concreta.",
    minusCara: "Alerta espiritual de demanda: pode haver feitiço ou cobrança; confirme antes de agir.",
    minusCoroa: "Oposição concreta: traição, disputa declarada ou armadilha prática."
  },
  6: {
    plusCara: "Caminho aberto no plano espiritual.",
    plusCoroa: "Mudança e expansão concretas, com bom resultado.",
    minusCara: "Alerta espiritual no caminho futuro: armadilha ou desvio a evitar.",
    minusCoroa: "Risco de passo errado. Corrija a rota antes de agir."
  },
  7: {
    plusCara: "Ligação forte com os antepassados. Raiz protegida.",
    plusCoroa: "Família e patrimônio sustentados.",
    minusCara: "Alerta espiritual na raiz: cobrança ou pendência ancestral a confirmar.",
    minusCoroa: "Padrão familiar repetido afetando a vida prática."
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
  lira: { positiveSealId: 'tecoara_itaiuba', negativeSealId: 'syguaraiy' },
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
// 4. MOTOR DE EXAME TOTAL DE JOGO POR CAÍDA
// ============================================================================
export function generateCompleteCaidaExamination(
  cast: CastResult,
  chosenEntityName?: string,
  chosenEntityFreeEdit = false
): CaidaTotalExamination {
  const stepNum = cast.fallNumber >= 1 && cast.fallNumber <= 7 ? cast.fallNumber : 1;
  const def = caidasDefinitions.find((c) => c.id === stepNum) || caidasDefinitions[0];

  const originKingdom = getOriginKingdom(cast);
  const targetKingdom = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
  const originKey = normalizeKingdomKey(originKingdom.id);
  const targetKey = normalizeKingdomKey(targetKingdom.id);

  const isPos = cast.maioral === 'positive';
  const isCara = isCoinSpiritual(cast.coin);
  const allCowriesClosed = isAllCowriesClosed(cast);

  const stateCode: CaidaTotalExamination['stateCode'] = isPos
    ? isCara
      ? '+CARA'
      : '+COROA'
    : isCara
    ? '-CARA'
    : '-COROA';

  const stateLabelBase = isPos
    ? isCara
      ? 'Maioral (+) Aberto × Moeda Cara (campo espiritual)'
      : 'Maioral (+) Aberto × Moeda Coroa (campo material)'
    : isCara
    ? 'Maioral (−) Fechado × Moeda Cara (campo espiritual)'
    : 'Maioral (−) Fechado × Moeda Coroa (campo material)';
  const stateLabel = allCowriesClosed
    ? `${stateLabelBase} • Todos os búzios fechados (reino do tridente)`
    : stateLabelBase;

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
  const vereditoDireto = isPos ? 'SIM' : 'NÃO';

  // Entities for this cast: nome escolhido só vale nas possibilidades
  // do cruzamento atual (regra antiga), ou como edição livre
  // explicitamente marcada.
  // Nome velho de outro cruzamento, sem a marca, é descartado e volta
  // o sugerido das possibilidades (ou a ausência honesta).
  const resolvedChosen = resolveChosenEntityForCast(cast, chosenEntityName, chosenEntityFreeEdit);
  const activeEntity = resolvedChosen.entity;

  // Polaridade Geométrica do Tridente Único no Tabuleiro (< Esquerda e Abaixo = Feminino/Pombagira | Direita e Acima = Masculino/Exu >)
  const tridentGeometry =
    cast.polarity === 'pombagira'
      ? {
          name: 'Tridente para a esquerda e para baixo (Pombagira)',
          polarity: 'Pombagira',
          executionMode:
            'O tridente aponta para Cruzeiros, Matas ou Kalunga Pequena: a resposta vem na polaridade de Pombagira.'
        }
      : {
          name: 'Tridente para a direita e para cima (Exu)',
          polarity: 'Exu',
          executionMode:
            'O tridente aponta para Encruzilhadas, Almas, Lira ou Praia: a resposta vem na polaridade de Exu.'
        };

  // Ypykuéra Seals from symbology.ts
  const kingdomSeals = KINGDOM_PRIMARY_SEALS[originKey] || KINGDOM_PRIMARY_SEALS.encruzilhada;
  const primarySealId = isPos ? kingdomSeals.positiveSealId : kingdomSeals.negativeSealId;
  const secondarySealId = CAIDA_THEMATIC_SEALS[stepNum] || 'ubixaba';
  const ypykueraSeal = findSealById(primarySealId);
  const secondarySeal = findSealById(secondarySealId);

  // Macumba & Prescription
  const macumba = getMacumbaFundamentoForCast(cast, resolvedChosen.name, resolvedChosen.isFreeEdit);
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
      chosenEntityName: resolvedChosen.name || '',
      chosenEntityDetails: activeEntity
        ? {
            name: activeEntity.name,
            offerings: activeEntity.offerings,
            beverage: activeEntity.beverage,
            smoke: activeEntity.smoke,
            herbs: activeEntity.herbs
          }
        : undefined,
      macumbaFundamento: macumba
    }
  );

  // Astro & Lunar details from lunar_astro.ts
  const stripAccents = (s: string) =>
    (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const originToken = stripAccents(originKey);
  const dayMatch =
    sevenPlanetaryDays.find((d) =>
      d.kingdomsAligned.some((k) => stripAccents(k).includes(originToken))
    ) || sevenPlanetaryDays[0];
  const lunarId = isPos ? (originKey === 'lira' || originKey === 'praia' ? 'cheia' : 'crescente') : 'minguante';
  const lunarMatch = lunarPhasesCatalog.find((l) => l.id === lunarId) || lunarPhasesCatalog[0];

  // Build reading texts
  const allClosedNote = allCowriesClosed
    ? `Todos os búzios fechados — nenhuma origem abre; a leitura nasce no reino do tridente (${targetKingdom.name}): ${getAllClosedCaidaMeaning(stepNum, cast.maioral)} `
    : '';
  const anatomiaDaCausa = `${allClosedNote}${caidaNucleo ? `${caidaNucleo} • ` : ''}No ${originKingdom.name}, o Maioral respondeu ${isPos ? 'aberto (+)' : 'fechado (−)'} e a moeda caiu em ${isCara ? 'Cara (campo espiritual)' : 'Coroa (campo material)'}. ${caidaMaioralItem || (isPos ? originKingdom.positive.slice(0, 3).join(', ') : originKingdom.negative.slice(0, 3).join(', '))}. ${caidaMoedaItem || (isCara ? 'A questão é espiritual' : 'A questão é material e prática')}.`;

  const movimentoDoTabuleiro = allCowriesClosed
    ? `Reino único definido pelo tridente (${targetKingdom.name}): com todos os búzios fechados, nenhuma origem abre e não há cruzamento. A leitura nasce e permanece neste Reino.`
    : originKey === targetKey
      ? `Reino puro (${originKingdom.name} para ${targetKingdom.name}): búzios e tridente apontaram para o mesmo Reino. A leitura fica concentrada nele. ${
          comb ? `${comb.summary} (${isPos ? comb.positive : comb.tension})` : ''
        }`
      : `Cruzamento (${originKingdom.name} para ${targetKingdom.name}): a questão nasce no ${originKingdom.name} (${originKingdom.movement}) e segue para o ${targetKingdom.name} (${targetKingdom.movement}). ${
          comb ? `No cruzamento ${comb.title} (${comb.formula}): ${isPos ? comb.positive : comb.tension}` : ''
        }`;

  const cleanConselho = caidaConselhoItem ? caidaConselhoItem.replace(/\.+$/, '') : '';
  const diretrizPraticaConsulente = `${cleanConselho ? `${cleanConselho}. ` : ''}${
    isPos
      ? `Firme o caminho do ${originKingdom.name} para o ${targetKingdom.name} e avance sem expor plano.`
      : `Limpe primeiro, corte o que pesa e só depois avance do ${originKingdom.name} para o ${targetKingdom.name}.`
  }`;

  const guardianDisplayName = resolvedChosen.name
    ? nomeComRotuloEdicaoLivre(resolvedChosen.name, resolvedChosen.isFreeEdit) +
      (resolvedChosen.isFreeEdit && !activeEntity ? ' — fora do catálogo' : '')
    : '';
  const ordemSacerdotalTata = `${prescription.atoLiturgico} Desenhe o ponto Ypykuéra do selo ${ypykueraSeal.name} (${ypykueraSeal.subtitle}) junto do selo ${secondarySeal.name}, sob a regência de ${guardianDisplayName || 'nenhuma entidade possível neste cruzamento'}.`;

  return {
    caidaNumber: stepNum,
    caidaTitle: def.title,
    caidaTheme: def.theme,
    stateCode,
    stateLabel,
    vereditoDireto,
    anatomiaDaCausa,
    movimentoDoTabuleiro,
    diretrizPraticaConsulente,
    ordemSacerdotalTata,
    activeGuardian: {
      // Nome livre fora do catálogo não some em silêncio: aparece com
      // rótulo e a ausência de ficha dita.
      name: guardianDisplayName,
      isFreeEdit: resolvedChosen.isFreeEdit,
      outsideCatalog: !!resolvedChosen.name && !activeEntity,
      type: activeEntity?.type === 'pombagira' ? 'pombagira' : cast.polarity,
      meaning:
        activeEntity?.meaning ||
        (resolvedChosen.name
          ? 'Nome de edição livre do Tata, fora do catálogo de entidades: sem descrição catalogada.'
          : 'Nenhuma entidade possível neste cruzamento.'),
      oracleVoice: activeEntity?.oracleVoice || '',
      archetypeOrRoot:
        (stepNum === 7 ? activeEntity?.ancestralRootRole : activeEntity?.personalityArchetype) ||
        activeEntity?.description ||
        '',
      offerings: activeEntity?.offerings || '',
      beverage: activeEntity?.beverage || '',
      smoke: activeEntity?.smoke || '',
      herbs: activeEntity?.herbs || []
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
