import { ancestralEntities, entities } from './entities';
import { AncestralEntity } from '../types';
import { kingdomCombinations21, KingdomCombination, kingdoms } from './kingdoms';
import { herbsData } from './herbs';

export type KingdomId = 'encruzilhada' | 'cruzeiro' | 'matas' | 'cemiterio' | 'almas' | 'lira' | 'praia';

export interface OracleKingdom {
  id: KingdomId;
  name: string;
  number: number;
  principle: string;
  essentialQuestion: string;
  movement: string;
  humanField: string;
  essence: string;
  keyPhrase: string;
  positive: string[];
  negative: string[];
  lovePositive: string;
  loveNegative: string;
  workPositive: string;
  workNegative: string;
  spiritual: string;
}

export const oracleKingdoms: Record<number, OracleKingdom> = {
  1: {
    id: 'encruzilhada',
    name: 'Reino das Encruzilhadas',
    number: 1,
    principle: 'Interseção',
    essentialQuestion: 'Que caminhos existem e qual deles será escolhido?',
    movement: 'Escolher, abrir, fechar, redirecionar',
    humanField: 'Decisões, oportunidades, negociação, estratégia',
    essence: 'Escolhas • Caminhos • Negociação • Redirecionamento',
    keyPhrase: 'A Encruzilhada mostra opções e pede uma escolha.',
    positive: [
      'novas possibilidades abertas',
      'oportunidade que pode ser aproveitada',
      'alternativa para uma situação travada',
      'clareza para escolher entre caminhos',
      'novos contatos ou negociação favorável',
      'comunicação mais direta'
    ],
    negative: [
      'indecisão ou dificuldade para avançar',
      'dispersão de forças em múltiplos rumos',
      'excesso de opções sem concretização',
      'escolha sem avaliar as consequências',
      'promessas contraditórias ou informação incompleta',
      'movimentação desordenada sem direção'
    ],
    lovePositive: 'Favorece conversa clara e decisão mútua sobre o rumo da relação.',
    loveNegative: 'Pode indicar indecisão, promessas não cumpridas ou dificuldade para escolher entre permanecer e partir.',
    workPositive: 'Pode favorecer contatos, propostas e negociações.',
    workNegative: 'Aponta dispersão, propostas sem conclusão ou falta de foco.',
    spiritual: 'Associa-se à abertura e escolha de caminhos; leia junto das demais caídas.'
  },
  2: {
    id: 'cruzeiro',
    name: 'Reino dos Cruzeiros',
    number: 2,
    principle: 'Travessia',
    essentialQuestion: 'O que precisa ser atravessado para chegar ao outro lado?',
    movement: 'Atravessar, comunicar, transferir, mediar',
    humanField: 'Passagem, mediação, proteção, orientação, transição de estado',
    essence: 'Passagem • Limites • Mediação • Transição',
    keyPhrase: 'O Cruzeiro trata de passagens, limites e mediação.',
    positive: [
      'passagem e proteção durante uma transição',
      'possibilidade de superar um obstáculo',
      'mudança de uma etapa para outra',
      'mediação ou orientação',
      'resolução de uma situação de limite'
    ],
    negative: [
      'passagem bloqueada ou etapa incompleta',
      'dificuldade para decidir entre duas situações',
      'atraso para concluir uma transição',
      'falta de clareza sobre a mediação necessária',
      'limites pessoais que precisam ser definidos'
    ],
    lovePositive: 'Pode indicar avanço ou mudança de etapa na relação.',
    loveNegative: 'Aponta dificuldade para resolver conflitos ou definir o rumo do vínculo.',
    workPositive: 'Pode indicar mudança de função ou passagem para uma nova etapa profissional.',
    workNegative: 'Aponta atrasos, barreiras ou disputa de responsabilidades.',
    spiritual: 'Associa-se à mediação e à proteção em passagens; siga o fundamento da casa.'
  },
  3: {
    id: 'matas',
    name: 'Reino das Matas',
    number: 3,
    principle: 'Vitalidade territorial',
    essentialQuestion: 'O que está vivo, crescendo, escondido ou buscando sobreviver?',
    movement: 'Crescer, ocultar, regenerar, caçar, sobreviver',
    humanField: 'Saúde, conhecimento prático, autonomia, subsistência, matéria-prima',
    essence: 'Matas • Raízes • Recursos • Crescimento • Proteção',
    keyPhrase: 'A Mata fala de crescimento, recursos e proteção do território.',
    positive: [
      'recuperação gradual de forças',
      'crescimento consistente de projetos',
      'fortalecimento da autonomia e resistência pessoal',
      'conhecimento prático aplicado com sabedoria',
      'recursos disponíveis e conhecimento prático'
    ],
    negative: [
      'informação oculta ou situação ainda não esclarecida',
      'terreno desconhecido enfrentado sem preparo',
      'reação impulsiva ou conflito por território',
      'crescimento que prejudica outras áreas',
      'isolamento ou falta de preparo'
    ],
    lovePositive: 'Pode indicar lealdade, cuidado e crescimento conjunto.',
    loveNegative: 'Aponta ciúme, controle ou segredos que afetam a relação.',
    workPositive: 'Favorece crescimento gradual, autonomia e uso do conhecimento prático.',
    workNegative: 'Aponta desgaste, falta de recursos ou condições que dificultam o avanço.',
    spiritual: 'Associa-se a folhas, raízes e proteção das Matas; as práticas seguem o fundamento da casa.'
  },
  4: {
    id: 'cemiterio',
    name: 'Reino da Kalunga Pequena (Cemitério)',
    number: 4,
    principle: 'Decomposição e encerramento',
    essentialQuestion: 'O que terminou, precisa morrer ou está sendo transformado?',
    movement: 'Morrer, desfazer, transformar, nivelar',
    humanField: 'Fim de ciclos, desapego, perdas, profundidade, desmanche de ilusões',
    essence: 'Encerramento • Transformação • Retorno da Matéria',
    keyPhrase: 'A Kalunga Pequena trata de encerramentos e transformações.',
    positive: [
      'encerramento de uma etapa que já não funciona',
      'interrupção de um padrão ou hábito prejudicial',
      'transformação profunda da estrutura de vida',
      'aprendizado a partir de uma perda',
      'reorganização após o encerramento'
    ],
    negative: [
      'dificuldade para aceitar um encerramento',
      'luto ou tristeza que requer apoio',
      'deterioração de recursos e energia por insistir no que morreu',
      'ressentimento que dificulta seguir adiante',
      'manutenção de uma situação que já não funciona'
    ],
    lovePositive: 'Pode indicar encerramento de uma dinâmica ou separação acordada.',
    loveNegative: 'Aponta desgaste, medo de encerrar ou conflitos que precisam ser vistos com clareza.',
    workPositive: 'Favorece fechar o que dá prejuízo e reorganizar dívidas ou projetos.',
    workNegative: 'Pode indicar perdas ou dificuldade para encerrar um projeto inviável.',
    spiritual: 'Associa-se à Kalunga Pequena e a trabalhos de encerramento; leia junto das demais caídas.'
  },
  5: {
    id: 'almas',
    name: 'Reino das Almas',
    number: 5,
    principle: 'Continuidade dos mortos',
    essentialQuestion: 'O que do passado continua presente?',
    movement: 'Lembrar, conduzir, influenciar, reparar',
    humanField: 'Ancestralidade, memória, sofrimento, vínculos antigos, herança familiar',
    essence: 'Memória • Ancestralidade • Continuidade',
    keyPhrase: 'As Almas trazem a memória e a ancestralidade para a leitura.',
    positive: [
      'amparo e orientação ancestral',
      'aprendizado profundo com os erros do passado',
      'reconciliação pacífica com a própria história e raízes',
      'atenção à intuição e às lembranças',
      'quebra consciente de padrões de dor herdados da família'
    ],
    negative: [
      'passado interferindo de forma desordenada no presente',
      'culpa crônica, remorso e apego doentio a lembranças',
      'repetição de padrões familiares difíceis',
      'questões espirituais que precisam de confirmação',
      'incapacidade de viver o hoje por estar preso ao que já se foi'
    ],
    lovePositive: 'Pode indicar vínculo sustentado por lealdade e história compartilhada.',
    loveNegative: 'Aponta mágoas antigas ou questões familiares que afetam a relação.',
    workPositive: 'Pode indicar apoio em conhecimentos e práticas transmitidos pela família.',
    workNegative: 'Aponta pendências familiares ou crenças que afetam decisões financeiras.',
    spiritual: 'Associa-se aos Bakulu e à memória ancestral; confirme qualquer encaminhamento no jogo.'
  },
  6: {
    id: 'lira',
    name: 'Reino da Lira',
    number: 6,
    principle: 'Circulação social',
    essentialQuestion: 'O que está sendo desejado, negociado, comunicado ou colocado em circulação entre pessoas?',
    movement: 'Atrair, persuadir, trocar, conquistar, negociar',
    humanField: 'Dinheiro, sexo, arte, comércio, boemia, fama, diplomacia, visibilidade',
    essence: 'Circulação social • Desejo • Dinheiro • Comunicação • Visibilidade',
    keyPhrase: 'A Lira trata de valor, desejo, comunicação e vida social.',
    positive: [
      'boa comunicação e capacidade de negociação',
      'oportunidades de venda ou circulação de dinheiro',
      'visibilidade profissional e reconhecimento',
      'diplomacia para negociar acordos',
      'prazer e convivência social'
    ],
    negative: [
      'aparência enganosa, promessas vazias e manipulação',
      'relações baseadas apenas em interesse financeiro ou sexual',
      'ostentação fútil, descontrole nos gastos e endividamento',
      'compulsões, vícios da noite e necessidade de aprovação alheia',
      'falta de compromisso ou de clareza'
    ],
    lovePositive: 'Pode favorecer atração, prazer e convivência.',
    loveNegative: 'Aponta falta de compromisso, infidelidade ou diferença de expectativas.',
    workPositive: 'Pode favorecer comércio, vendas, artes e comunicação.',
    workNegative: 'Aponta gastos por aparência, apostas arriscadas ou acordos pouco claros.',
    spiritual: 'Associa-se a trabalhos de encanto e atração da Lira, conforme o fundamento da casa.'
  },
  7: {
    id: 'praia',
    name: 'Reino da Praia (Kalunga Grande)',
    number: 7,
    principle: 'Fluxo',
    essentialQuestion: 'O que está se movimentando, chegando, partindo ou mudando de forma?',
    movement: 'Movimentar, transportar, dissolver, renovar, expandir',
    humanField: 'Viagens, distância, emoções, comércio exterior, adaptação, novos ciclos',
    essence: 'Fluxo • Deslocamento • Renovação • Distância',
    keyPhrase: 'A Praia trata de movimento, distância e renovação.',
    positive: [
      'expansão de horizontes e oportunidades vindas de longe',
      'viagens ou mudanças que podem abrir possibilidades',
      'renovação emocional e alívio de tensões',
      'circulação de dinheiro por comércio ou parcerias',
      'adaptação a novas condições'
    ],
    negative: [
      'instabilidade ou falta de direção',
      'emoções intensas que dificultam decisões',
      'recursos que se dispersam',
      'inconstância nos planos e incapacidade de fixação',
      'oscilações emocionais ou materiais'
    ],
    lovePositive: 'Pode indicar renovação da relação, viagem ou aproximação à distância.',
    loveNegative: 'Aponta insegurança, distância ou falta de clareza sobre o futuro do vínculo.',
    workPositive: 'Pode favorecer negócios com outras regiões, turismo ou comércio à distância.',
    workNegative: 'Aponta instabilidade financeira, contratos incertos ou metas pouco claras.',
    spiritual: 'Associa-se às águas da Kalunga Grande e ao Povo do Mar; siga o fundamento da casa.'
  }
};

export interface CaidaDefinition {
  id: number;
  title: string;
  theme: string;
  essentialQuestion: string;
  description: string;
  spiritualFocus: string;
  materialFocus: string;
}

export const caidasDefinitions: CaidaDefinition[] = [
  {
    id: 1,
    title: '1ª Caída: Personalidade & Estado Atual',
    theme: 'Personalidade & Estado Atual',
    essentialQuestion: 'Quem é a pessoa agora e como estão mente, atitude e equilíbrio interior?',
    description: 'Como estão pensamento, clareza, atitude, força interior e capacidade de decidir neste momento.',
    spiritualFocus: 'Sensibilidade, equilíbrio interior e ligação com os guardiões da coroa.',
    materialFocus: 'Postura prática, clareza para negociar, liderança e capacidade de manter a decisão.'
  },
  {
    id: 2,
    title: '2ª Caída: Vida Amorosa & Sentimental',
    theme: 'Vida Amorosa & Sentimental',
    essentialQuestion: 'Como estão vínculos, atração, sentimentos, sexualidade e acordos no amor?',
    description: 'Relacionamentos, parcerias, atração, reconciliação, sexualidade e acordos afetivos.',
    spiritualFocus: 'Ligações espirituais nos afetos, adoçamento, limpeza de mágoas e quebra de amarras.',
    materialFocus: 'Convivência, escolha entre caminhos ou pessoas, expectativas alinhadas e compromissos concretos.'
  },
  {
    id: 3,
    title: '3ª Caída: Vida Material, Trabalho & Finanças',
    theme: 'Vida Material, Trabalho & Finanças',
    essentialQuestion: 'Como estão sustento, dinheiro, negócios, contratos e estabilidade no trabalho?',
    description: 'Profissão, comércio, renda, patrimônio, contratos novos e movimento do dinheiro.',
    spiritualFocus: 'Abertura de caminhos, quebra de travas financeiras e firmeza no Povo do Ouro.',
    materialFocus: 'Contratos, vendas, controle de gastos, investimentos e disciplina no trabalho.'
  },
  {
    id: 4,
    title: '4ª Caída: Saúde & Espiritualidade',
    theme: 'Saúde & Espiritualidade',
    essentialQuestion: 'Como estão energia, saúde, imunidade, descanso e proteção do corpo?',
    description: 'Vitalidade, equilíbrio físico e espiritual, imunidade, sono, hábitos, banhos de ervas e limpeza para proteção.',
    spiritualFocus: 'Corpo fechado, necessidade de limpeza, banhos de ervas e firmeza das guardas.',
    materialFocus: 'Descanso, rotina saudável, cuidado médico preventivo e controle do cansaço.'
  },
  {
    id: 5,
    title: '5ª Caída: Vitória & Demanda',
    theme: 'Vitória & Demanda',
    essentialQuestion: 'Há demanda, feitiço ou opositor ativo? Como a pessoa supera as travas para vencer?',
    description: 'Como enfrentar desafios, concorrência e oposição; corte de demandas, quebra de feitiço e vitória.',
    spiritualFocus: 'Ataques espirituais, feitiçarias, inveja acumulada, necessidade de limpeza e proteção reforçada.',
    materialFocus: 'Concorrência, disputas, processos e estratégia para superar rivais.'
  },
  {
    id: 6,
    title: '6ª Caída: Destino & Caminhos',
    theme: 'Destino & Caminhos',
    essentialQuestion: 'Para onde a pessoa está caminhando e o que vem das escolhas já feitas?',
    description: 'Rumo futuro, resultados das decisões, novas oportunidades e consequências.',
    spiritualFocus: 'Caminhada alinhada ao destino e proteção dos guardiões dos caminhos.',
    materialFocus: 'Mudança de rumo, viagens, novas oportunidades e planos de médio e longo prazo.'
  },
  {
    id: 7,
    title: '7ª Caída: Ancestralidade & Raiz de Coroa',
    theme: 'Ancestralidade & Raiz de Coroa',
    essentialQuestion: 'Qual é a linhagem ancestral, o peso dos antepassados e quais guardiões de raiz sustentam a coroa?',
    description: 'Antepassados (Bakulu), herança familiar e revelação do Exu e da Pombagira de raiz.',
    spiritualFocus: 'Culto aos ancestrais, assentamentos de raiz e confirmação dos guardiões da coroa.',
    materialFocus: 'Cura de padrões familiares repetidos, honra aos antepassados e estabilidade de vida.'
  }
];

export type CoinFace = 'espiritual' | 'material' | 'cara' | 'coroa';

export function isCoinSpiritual(coin: CoinFace | string): boolean {
  return coin === 'espiritual' || coin === 'cara';
}

export function isCoinMaterial(coin: CoinFace | string): boolean {
  return coin === 'material' || coin === 'coroa';
}

/**
 * Retorna o nome curto e legível de um Reino a partir do nome completo.
 * Ex.: "Reino das Encruzilhadas" -> "Encruzilhadas";
 *      "Reino da Kalunga Pequena (Cemitério)" -> "Kalunga Pequena (Cemitério)".
 */
export function getKingdomShortName(fullName: string): string {
  const cleaned = (fullName || '').replace(/^Reino\s+(dos?|das?|da|do|de)\s+/i, '').trim();
  return cleaned || fullName;
}

export interface CastResult {
  fallNumber: number;
  openCowries: number; // 0 (todos fechados) ou 1 a 7 (Reino Principal / Origem)
  maioral: 'positive' | 'negative';
  coin: 'espiritual' | 'material'; // Moeda: Espiritual (Cara) ou Material (Coroa)
  polarity: 'exu' | 'pombagira'; // Punhal (Direita/Macho/Exu) ou Búzio Grande (Esquerda/Fêmea/Pombagira)
  tridentDirection: number; // 1 to 7 (Reino Cruzado / Destino)
}

/** Todos os búzios brancos fechados: nenhuma origem abre. */
export function isAllCowriesClosed(cast: Pick<CastResult, 'openCowries'>): boolean {
  return cast.openCowries === 0;
}

/**
 * Reino de origem da leitura. Com 1–7 búzios abertos, é o número de búzios.
 * Com todos fechados (0), não há origem aberta: a leitura nasce no reino
 * para onde o tridente aponta.
 */
export function getOriginKingdomNumber(
  cast: Pick<CastResult, 'openCowries' | 'tridentDirection'>
): number {
  return cast.openCowries === 0 ? cast.tridentDirection : cast.openCowries;
}

export function getOriginKingdom(
  cast: Pick<CastResult, 'openCowries' | 'tridentDirection'>
): OracleKingdom {
  return oracleKingdoms[getOriginKingdomNumber(cast)] || oracleKingdoms[1];
}

/**
 * Significado da configuração "todos os búzios fechados" por caída e Maioral.
 * A moeda continua decidindo o campo: Cara = espiritual, Coroa = material.
 */
export const ALL_CLOSED_CAIDA_MEANINGS: Record<
  number,
  { positive: string; negative: string }
> = {
  1: {
    positive:
      'Cabeça sem abertura dos búzios, mas Maioral aberto: a pessoa não mostra o jogo, porém por dentro está lúcida. A decisão vem do foco no reino do tridente, não de abrir caminho novo.',
    negative:
      'Cabeça fechada e búzios fechados: confusão e trava mental. Não force decisão agora; limpe, espere clareza e só avance quando o pensamento abrir.'
  },
  2: {
    positive:
      'Nenhum búzio abre no amor, mas Maioral aberto: o vínculo não se expande sozinho. Se houver reciprocidade, um passo concreto no reino do tridente destrava.',
    negative:
      'Amor fechado dos dois lados da mesa: distância, silêncio ou desgaste. Não cobre abertura que o jogo não deu; trate o fato concreto antes de insistir.'
  },
  3: {
    positive:
      'Dinheiro sem porta aberta pelos búzios, mas Maioral aberto: nada vem fácil. Ganho só pelo ponto exato que o tridente marca — contrato, cobrança ou corte de gasto certo.',
    negative:
      'Trabalho e dinheiro travados: búzios fechados e Maioral fechado. Segure gasto e compromisso; primeiro feche a perda, depois tente de novo.'
  },
  4: {
    positive:
      'Corpo sem abertura dos búzios, mas Maioral aberto: vigor não sobra, mas não há sinal de tombo. Sustentação mínima e cuidado contínuo, sem forçar além do corpo.',
    negative:
      'Corpo fechado nas duas leituras: cansaço e trava. Descanse, cuide da saúde e não exija do corpo o que ele não está entregando.'
  },
  5: {
    positive:
      'Demanda sem porta aberta pelos búzios, mas guarda de pé: o adversário não encontra brecha, porque o Maioral aberto sustenta a defesa no reino do tridente.',
    negative:
      'Tudo fechado contra: búzios e Maioral fechados. Não entre em disputa agora; proteja-se, junte prova e só volte quando a guarda abrir.'
  },
  6: {
    positive:
      'Caminho sem búzios abertos, mas estrada marcada pelo tridente: não há leque de opções, há um rumo só, e ele está aberto. Siga esse rumo sem inventar atalho.',
    negative:
      'Destino travado: búzios e Maioral fechados. Não há rumo aberto agora; segurar e corrigir a rota vale mais do que avançar no escuro.'
  },
  7: {
    positive:
      'Raiz sem búzios abertos, mas Maioral aberto: os ancestrais não abrem caminho novo; sustentam pelo reino do tridente. Honre a linhagem sem pedir porta nova.',
    negative:
      'Raiz fechada nas duas leituras: pendência ancestral pesa e o Maioral não alivia. Primeiro acalme a raiz (luz, água, oferenda); não cobre resposta da coroa agora.'
  }
};

export function getAllClosedCaidaMeaning(
  fallNumber: number,
  maioral: 'positive' | 'negative'
): string {
  const entry = ALL_CLOSED_CAIDA_MEANINGS[fallNumber] || ALL_CLOSED_CAIDA_MEANINGS[1];
  return entry[maioral];
}

export function getGeometricPolarity(tridentKingdomNumber: number): 'exu' | 'pombagira' {
  // Geometria estrita do Tabuleiro Dikenga dos 7 Reinos:
  // Setores 2 (Cruzeiros), 3 (Matas) e 4 (Cemitério) ficam no hemisfério esquerdo (Força Receptiva / Pombagira)
  // Setores 5 (Almas), 6 (Lira) e 7 (Praia) ficam no hemisfério direito (Força Ativa / Exu)
  // Setor 1 (Encruzilhada / Zênite) representa o eixo solar de abertura / Exu
  const angle = (-90 - ((tridentKingdomNumber - 1) * 360) / 7) * (Math.PI / 180);
  const dx = Math.cos(angle);
  return dx < -0.05 ? 'pombagira' : 'exu';
}

export function normalizeKingdomKey(k: string): KingdomId {
  if (k === 'cruzeiro' || k === 'cruzeiros') return 'cruzeiro';
  if (k === 'matas' || k === 'mata') return 'matas';
  if (k === 'cemiterio' || k === 'cemiterios' || k === 'kalunga_pequena') return 'cemiterio';
  if (k === 'almas' || k === 'alma') return 'almas';
  if (k === 'lira') return 'lira';
  if (k === 'praia' || k === 'kalunga_grande') return 'praia';
  return 'encruzilhada';
}

export function getKingdomCombinationByKeys(k1: KingdomId, k2: KingdomId): KingdomCombination | null {
  const match = kingdomCombinations21.find(
    c => (c.k1 === k1 && c.k2 === k2) || (c.k1 === k2 && c.k2 === k1)
  );
  return match || null;
}

export function getConsolidatedCaidaInsight(
  caidaStep: number,
  originKingdomId: string,
  targetKingdomId: string
) {
  const originKingdom = kingdoms.find((k) => k.id === originKingdomId);
  const targetKingdom = kingdoms.find((k) => k.id === targetKingdomId);
  const definition = caidasDefinitions.find((c) => c.id === caidaStep);
  const caidaInsight = originKingdom?.oracleCaidas7.find((c) => c.caidaNumber === caidaStep);
  const crossingTreaty = getKingdomCombinationByKeys(originKingdomId as KingdomId, targetKingdomId as KingdomId);

  return {
    originKingdom,
    targetKingdom,
    definition,
    caidaInsight,
    crossingTreaty
  };
}

export interface CaidaEntitiesResult {
  primaryKingdomName: string;
  crossedKingdomName: string;
  primaryKingdomKey: KingdomId;
  crossedKingdomKey: KingdomId;
  polarity: 'exu' | 'pombagira';
  issueFocus: 'espiritual' | 'material';
  possibleEntities: AncestralEntity[];
  allCrossingEntities: AncestralEntity[];
  crossingExus: AncestralEntity[];
  crossingPombagiras: AncestralEntity[];
  directBridgeEntities: AncestralEntity[];
  ancestralEntities: {
    exuAncestral: AncestralEntity | null;
    pombagiraAncestral: AncestralEntity | null;
  };
}

export function getEntitiesForKingdomCrossing(
  primaryKey: KingdomId,
  crossedKey: KingdomId
): {
  allCrossingEntities: AncestralEntity[];
  crossingExus: AncestralEntity[];
  crossingPombagiras: AncestralEntity[];
  directBridgeEntities: AncestralEntity[];
} {
  const pKey = normalizeKingdomKey(primaryKey);
  const cKey = normalizeKingdomKey(crossedKey);

  // 1. Direct bridges: entities whose primary is pKey and secondary has cKey, or vice versa
  const directBridges = ancestralEntities.filter(ent => {
    const entP = normalizeKingdomKey(ent.primaryKingdom);
    const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
    return (entP === pKey && entS.includes(cKey)) || (entP === cKey && entS.includes(pKey));
  });

  // 2. Entities whose primary kingdom is pKey
  const primaryEntities = ancestralEntities.filter(ent => {
    const entP = normalizeKingdomKey(ent.primaryKingdom);
    return entP === pKey;
  });

  // 3. Entities whose primary kingdom is cKey
  const crossedEntities = ancestralEntities.filter(ent => {
    const entP = normalizeKingdomKey(ent.primaryKingdom);
    return entP === cKey;
  });

  // 4. Entities whose secondary kingdom includes pKey or cKey
  const secondaryEntities = ancestralEntities.filter(ent => {
    const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
    return entS.includes(pKey) || entS.includes(cKey);
  });

  // Combine and deduplicate maintaining sacred order of relevance
  const seenIds = new Set<string>();
  const combined: AncestralEntity[] = [];

  const addUnique = (list: AncestralEntity[]) => {
    for (const item of list) {
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id);
        combined.push(item);
      }
    }
  };

  addUnique(directBridges);
  addUnique(primaryEntities);
  addUnique(crossedEntities);
  addUnique(secondaryEntities);

  // Fallback in case of sparse kingdom: add all matching primary
  if (combined.length === 0) {
    addUnique(ancestralEntities.filter(e => normalizeKingdomKey(e.primaryKingdom) === pKey));
  }

  const crossingExus = combined.filter(e => e.type === 'exu');
  const crossingPombagiras = combined.filter(e => e.type === 'pombagira');

  return {
    allCrossingEntities: combined,
    crossingExus,
    crossingPombagiras,
    directBridgeEntities: directBridges
  };
}

export function getEntitiesForCast(cast: CastResult): CaidaEntitiesResult {
  const primaryKingdomObj = getOriginKingdom(cast);
  const crossedKingdomObj = oracleKingdoms[cast.tridentDirection];

  const pKey = normalizeKingdomKey(primaryKingdomObj.id);
  const cKey = normalizeKingdomKey(crossedKingdomObj.id);
  const polarity = cast.polarity;

  const { allCrossingEntities, crossingExus, crossingPombagiras, directBridgeEntities } = 
    getEntitiesForKingdomCrossing(pKey, cKey);

  // Filter possibleEntities according to the cast's geometric polarity
  const matchingPolarity = allCrossingEntities.filter(ent => ent.type === polarity);
  let possibleEntities = matchingPolarity.length > 0 ? matchingPolarity : (polarity === 'exu' ? crossingExus : crossingPombagiras);

  if (possibleEntities.length === 0) {
    possibleEntities = ancestralEntities.filter(ent => ent.type === polarity).slice(0, 4);
  }

  // Prioritized resolution for Exu Ancestral & Pombagira Ancestral:
  // 1. If pure kingdom (pKey === cKey), prioritize the Sovereign Rulers or pure legionary chiefs modulated by witnesses
  // 2. If crossed kingdoms (pKey !== cKey), prioritize Direct Bridges (primary === pKey && secondary includes cKey),
  //    then Reverse Bridges (primary === cKey && secondary includes pKey), modulated by Maioral & Coin witnesses
  const witnessOffset = (cast.maioral === 'positive' ? 0 : 1) + (isCoinSpiritual(cast.coin) ? 0 : 1);

  const resolveGuardianByType = (type: 'exu' | 'pombagira'): AncestralEntity | null => {
    const pool = type === 'exu' ? crossingExus : crossingPombagiras;
    if (pool.length === 0) {
      return ancestralEntities.find(ent => ent.type === type) || null;
    }

    if (pKey === cKey) {
      const purePrimary = pool.filter(ent => normalizeKingdomKey(ent.primaryKingdom) === pKey);
      if (purePrimary.length > 0) {
        return purePrimary[witnessOffset % purePrimary.length];
      }
    }

    // 1. Direct bridge from Origin Kingdom (pKey) pointing to Trident Kingdom (cKey)
    const originToTargetBridges = pool.filter(ent => {
      const entP = normalizeKingdomKey(ent.primaryKingdom);
      const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
      return entP === pKey && entS.includes(cKey);
    });
    if (originToTargetBridges.length > 0) {
      return originToTargetBridges[witnessOffset % originToTargetBridges.length];
    }

    // 2. Reverse bridge from Trident Kingdom (cKey) linked to Origin Kingdom (pKey)
    const targetToOriginBridges = pool.filter(ent => {
      const entP = normalizeKingdomKey(ent.primaryKingdom);
      const entS = ent.secondaryKingdoms.map(normalizeKingdomKey);
      return entP === cKey && entS.includes(pKey);
    });
    if (targetToOriginBridges.length > 0) {
      return targetToOriginBridges[witnessOffset % targetToOriginBridges.length];
    }

    // 3. Fallback to primary kingdom entities modulated by Trident direction & witnesses
    const primaryMatches = pool.filter(ent => normalizeKingdomKey(ent.primaryKingdom) === pKey);
    if (primaryMatches.length > 0) {
      const idx = (cast.tridentDirection + witnessOffset) % primaryMatches.length;
      return primaryMatches[idx];
    }

    return pool[0];
  };

  const exuAncestral = resolveGuardianByType('exu');
  const pombagiraAncestral = resolveGuardianByType('pombagira');

  return {
    primaryKingdomName: primaryKingdomObj.name,
    crossedKingdomName: crossedKingdomObj.name,
    primaryKingdomKey: pKey,
    crossedKingdomKey: cKey,
    polarity: polarity,
    issueFocus: cast.coin,
    possibleEntities,
    allCrossingEntities,
    crossingExus,
    crossingPombagiras,
    directBridgeEntities,
    ancestralEntities: {
      exuAncestral,
      pombagiraAncestral
    }
  };
}

export interface MacumbaFundamento {
  tipoOperacao: string;
  subtituloOperacao: string;
  localDeEntrega: string;
  padeEAlquimiaMaterial: string;
  complementoDoCruzamento: string;
  atoLiturgicoDaCaida: string;
  ervasRecommendadas: string[];
  banhoEDefumacao: string;
}

const KINGDOM_MACUMBA_BASE: Record<
  KingdomId,
  {
    kingdomRefId: string;
    territorio: string;
    positivePade: string;
    negativeMacumba: string;
    crossingTouchPositive: string;
    crossingTouchNegative: string;
    defaultHerbsPositive: string[];
    defaultHerbsNegative: string[];
  }
> = {
  encruzilhada: {
    kingdomRefId: 'encruzilhadas',
    territorio: 'Encruzilhada Aberta (4 Cantos em + ou X), Encruzilhada em T (3 Caminhos), Estrada de Terra / Chão Batido ou Porteira / Entrada',
    positivePade:
      'Farinha de mandioca torrada traçada com azeite de dendê morno ou mel silvestre em alguidar de barro forrado com folha de mamona; bife bovino passado no dendê com 7 rodelas de cebola roxa; 7 moedas correntes lavadas em cachaça de alambique (marafo); charuto de folha escura ou cigarrilha; coité de marafo e vela bicolor vermelha e preta (cores do Reino: Vermelho, Preto e Cinza Chumbo).',
    negativeMacumba:
      'Ebó de corte e destrancamento de rua na Encruzilhada: alguidar de barro sem verniz com padê seco de farinha de mandioca crua, cachaça de alambique, azeite de dendê, 7 grãos de pimenta-da-costa socados e 3 pimentas malaguetas; 7 bolas de farinha com água e carvão vegetal moído para recolher trancamento de caminho; 3 a 7 ovos caipiras crus para absorver miasma; bife bovino cru com pimenta-do-reino preta para reter a demanda no solo; vela preta e vermelha.',
    crossingTouchPositive:
      'Riscar o ponto de chamada com pemba (Mpemba), firmar 3 pimentas-da-costa na borda do alguidar, soprar 3 baforadas de Petum (tabaco) e borrifar marafo em cruz abrindo os 4 rumos.',
    crossingTouchNegative:
      'A forma de corte e o encerramento do trabalho devem seguir o fundamento confirmado pelo Tata; não presumir uso de armas ou pólvora.',
    defaultHerbsPositive: ['Abre-Caminho', 'Manjericão-Roxo', 'Gengibre', 'Pinhão-Roxo'],
    defaultHerbsNegative: ['Arruda', 'Guiné', 'Espada-de-São-Jorge', 'Aroeira']
  },
  cruzeiro: {
    kingdomRefId: 'cruzeiros',
    territorio: 'Cruzeiro Mestre, Encruzilhada em T, Portão Principal / Entrada de Cemitério ou Praça da Matriz Antiga',
    positivePade:
      'Alguidar de barro ao pé do Cruzeiro com padê de farinha de mandioca dividido em duas bandas (metade azeite de dendê morno, metade mel); costela bovina ou bife assado na brasa regado com azeite; 7 moedas correntes apontando para a travessia; coité de marafo ou vinho tinto escuro; charuto de folha escura ou cigarrilha; flores escuras e vela roxa, preta ou bicolor vermelha e preta.',
    negativeMacumba:
      'Ebó de quebra de perseguição, demanda judicial e bloqueio de passagem no Cruzeiro: padê de dendê quente com cebola roxa picada e pimenta-do-reino preta; 7 trouxinhas de morim preto ou roxo com milho torrado, feijão preto e terra de caminho passadas pelo corpo; coração ou fígado bovino aberto ao meio para reter a força opositora; fita preta e roxa com 7 nós cortados a punhal sobre o alguidar; fumo de corda picado e vela preta e roxa.',
    crossingTouchPositive:
      'Saudar a guarda do Cruzeiro Mestre com 3 toques no chão (Ku-Nseke), traçar a ponte de passagem com pemba branca e roxa/vermelha e soprar Petum nos degraus da cruz.',
    crossingTouchNegative:
      'Cortar a ferro os 7 nós da fita preta/roxa sobre o alguidar aos pés do Cruzeiro, enterrar ou firmar o trabalho de retenção e sair sem olhar para trás.',
    defaultHerbsPositive: ['Alecrim', 'Alfazema', 'Manjericão-Roxo', 'Mirra'],
    defaultHerbsNegative: ['Arruda', 'Guiné', 'Pinhão-Roxo', 'Aroeira']
  },
  matas: {
    kingdomRefId: 'matas',
    territorio: 'Mata Fechada (Ka\'a-ypype), Pé de Árvore Antiga (Gameleira, Figueira, Jaqueira), Clareira de Mata ou Trilha / Picada',
    positivePade:
      'Folha larga de bananeira ou mamona estendida diretamente na terra preta da mata; padê de farinha de mandioca com mel silvestre, azeite de dendê e gengibre ralado; frutas da mata (banana-da-terra, maçã, manga, coco seco); carne de caça, suína ou bovina assada na brasa; coité (cabaça) com cachaça curtida em raízes e ervas ou vinho tinto; fumo de corda desfiado em cachimbo de barro ou palha de milho e vela verde-escura, marrom, preta ou vermelha.',
    negativeMacumba:
      'Sacudimento de Bate-Folha e Ebó de Corte na Mata (Ka\'auna) contra feitiço oculto e vampirismo vital: feixe de ramos frescos de Aroeira, Guiné, Arruda e Espada-de-São-Jorge batido dos ombros aos pés; padê de farinha crua com cachaça forte, dendê e pimenta; 3 ovos caipiras e 3 bolas de farinha com cinza de fogueira passados nas costas e juntas; pedaço de carne bovina crua com enxofre vegetal e fumo de corda picado entregue em raiz exposta ou oco de árvore.',
    crossingTouchPositive:
      'Forrar a terra com folhas frescas da mata, soprar 3 baforadas densas de Petum (cachimbo ou charuto) no tronco da árvore antiga e saudar os Caboclos Quimbandeiros e Guardiões de Ka\'auna.',
    crossingTouchNegative:
      'Executar o bate-folha firme no corpo, queimar breu branco, casca de alho, fumo de rolo e aroeira seca para cegar emboscadas e despachar os ramos na mata fechada.',
    defaultHerbsPositive: ['Jurema-Preta', 'Alecrim', 'Guiné', 'Samambaia'],
    defaultHerbsNegative: ['Aroeira', 'Urtiga', 'Pinhão-Roxo', 'Espada-de-São-Jorge']
  },
  cemiterio: {
    kingdomRefId: 'kalunga',
    territorio: 'Kalunga Pequena: Portão do Cemitério, Cruzeiro das Almas (Cruzeiro Mestre), Catacumba Antiga ou Cova Rasa / Terra Preta',
    positivePade:
      'Alguidar de barro forrado com pipoca (doborô) estourada na areia limpa sem sal; padê de farinha de mandioca com azeite de dendê; bife de fígado bovino passado no dendê; 9 moedas correntes; coité de café amargo sem açúcar e coité de cachaça pura de alambique; charuto escuro e vela preta, branca ou roxa firmada com respeito aos Reis e Guardiões da Kalunga Pequena.',
    negativeMacumba:
      'Ebó pesado de sepultamento de demanda, corte de feitiço de morte e afastamento de obsessor na Kalunga Pequena: sacudimento com pipoca estourada no dendê e 9 bolas de farinha de mandioca com carvão vegetal moído passadas do pescoço aos pés; padê de dendê quente, cachaça forte, pimenta-da-costa e cinza; bife de fígado ou bofe bovino cru para troca vital (onde o carrego ou enfermidade espiritual fica retido); 7 ou 9 ovos caipiras quebrados no alguidar e vela preta.',
    crossingTouchPositive:
      'Pedir licença na porteira da Kalunga a Exu Porteira e Exu Caveira, circundar a entrega com pipoca branca sem sal e firmar a guarda de fechamento de corpo.',
    crossingTouchNegative:
      'Ao retirar-se do cemitério após o ebó de corte, jogar 3 punhados de terra ou água por cima do ombro esquerdo sem olhar para trás e lavar-se com banho de ervas chegando em casa.',
    defaultHerbsPositive: ['Manjericão-Roxo', 'Alecrim', 'Alfazema', 'Mirra'],
    defaultHerbsNegative: ['Aroeira', 'Losna', 'Arruda', 'Pinhão-Roxo']
  },
  almas: {
    kingdomRefId: 'almas',
    territorio: 'Lomba / Colina (Subida de Ladeira), Cruzeiro das Almas, Igreja Antiga / Capela ou Estrada Solitária',
    positivePade:
      'Alguidar ou travessa de barro na Lomba ou Cruzeiro das Almas; padê de farinha de mandioca com mel de abelha e azeite doce (ou dendê); 7 ou 9 fatias de pão ou bolo de fubá sem sal; flores brancas e roxas (crisântemos ou rosas); 1 copo de água mineral cristalina (indispensável para refrigeração dos Bakulu) e 1 taça de vinho tinto ou cachaça; fumo de rolo ou charuto e vela branca, preta ou roxa.',
    negativeMacumba:
      'Ebó de desligamento de cobrança ancestral, luto crônico e maldição familiar na Lomba/Almas: passar pelo corpo bolas de farinha branca fria e pipoca sem sal para recolher o peso e o choro dos mortos; padê de farinha, água e dendê; 7 ou 9 tiras de fita preta e branca medidas no peito do consulente e cortadas a ferro para romper laços de sofrimento hereditário; 3 ovos caipiras e defumação de mirra, benjoim e incenso ao pé da ladeira.',
    crossingTouchPositive:
      'Elevar o copo de água limpa e o vinho saudando a memória dos antepassados (Bakulu / Ypykuéra) antes de firmar no chão da Lomba, pedindo direção, intuição e bênção de sangue.',
    crossingTouchNegative:
      'Separar na mesa o que é luz e água de encaminhamento para as Almas perdidas do que é firmeza de guarda para o Exu e a Pombagira das Almas, desatando o vivo da dor do morto.',
    defaultHerbsPositive: ['Alfazema', 'Alecrim', 'Rosa Branca', 'Manjericão-Roxo'],
    defaultHerbsNegative: ['Arruda', 'Losna', 'Guiné', 'Pinhão-Roxo']
  },
  lira: {
    kingdomRefId: 'lira',
    territorio: 'Cabaré / Casa Noturna, Praça Boêmia, Teatro / Palco ou Mercado / Feira Livre e Encruzilhada Comercial',
    positivePade:
      'Prato de barro ou alguidar; padê de farinha de mandioca com mel de abelha, canela em pau, 7 cravos-da-índia e frutas frescas (maçã vermelha, uvas, morangos ou figos); 7 moedas douradas correntes lavadas em champanhe, licor ou vinho tinto; taça de champanhe, licor (anis, menta ou cacau), conhaque, whisky ou gim; 3 ou 7 rosas vermelhas abertas sem espinhos; cigarrilha ou charuto e vela vermelha, dourada/amarela ou multicolorida.',
    negativeMacumba:
      'Ebó de corte de amarração passional, traição, calúnia e trancamento comercial no Reino da Lira: padê de cachaça, azeite de dendê quente, pó de café amargo e pimenta malagueta; 7 rosas vermelhas com espinhos (para rasgar olho-gordo sobre o amor e o comércio); 1 cebola roxa aberta em 4 partes com sal grosso e dendê para estancar fofoca e língua de falsos sócios; 7 moedas lavadas na cachaça com sal para limpar quizila financeira; charuto/cigarrilha e vela preta e vermelha.',
    crossingTouchPositive:
      'Perfumar a entrega com essência de rosas ou especiarias (canela/cravo), soprar a fumaça sobre as 7 moedas douradas e saudar o Trono da Lira para chamada de ouro, magnetismo e abertura de portas.',
    crossingTouchNegative:
      'Posicionar os espinhos das rosas voltados para fora do alguidar para rechaçar inveja e parasitismo afetivo/comercial, deixando a carga cortada na encruzilhada comercial.',
    defaultHerbsPositive: ['Canela', 'Rosa Vermelha', 'Manjericão-Roxo', 'Alecrim'],
    defaultHerbsNegative: ['Arruda', 'Losna', 'Guiné', 'Aroeira']
  },
  praia: {
    kingdomRefId: 'praia',
    territorio: 'Kalunga Grande: Beira-Mar (Onde a onda quebra na areia), Rochas / Costão, Dunas / Restinga ou Encontro das Águas (Foz de rio com o mar)',
    positivePade:
      'Alguidar de barro ou folha na areia firme onde a espuma da onda toca; padê de farinha de mandioca com mel de abelha, azeite doce (ou dendê) e coco fresco em lascas; frutas doces e tropicais (melão, uva, pera, manga); peixe assado na folha ou frutos do mar (camarão seco preparado no azeite); 7 moedas correntes lavadas na água salgada; taça de champanhe, vinho branco, licor ou rum; flores brancas ou vermelhas e vela azul-marinho, branca, prateada ou vermelha.',
    negativeMacumba:
      'Sacudimento de maré vazante na Kalunga Grande para arrastar tormenta emocional, amarração e estagnação: na maré que recua, passar pelo corpo pipoca sem sal, farinha de mandioca crua, 3 ovos caipiras e ramos de Arruda, Guiné e Alfazema, entregando na onda vazante para o mar profundo dissolver no sal; padê de cachaça e dendê firmado na areia; lavar nuca, cabeça e pulsos na água do mar para cortar larvas astrais.',
    crossingTouchPositive:
      'Entregar na subida da maré cheia, saudando os Reis da Praia e o povo marujo para que o movimento contínuo das ondas traga fartura, renovação emocional e abertura de negócios.',
    crossingTouchNegative:
      'Entregar na maré vazante e retirar-se da beira-mar caminhando sem olhar para a espuma onde o sacudimento foi lançado.',
    defaultHerbsPositive: ['Alfazema', 'Alecrim', 'Rosa Branca', 'Manjericão-Roxo'],
    defaultHerbsNegative: ['Arruda', 'Guiné', 'Losna', 'Aroeira']
  }
};

export const CAIDA_RITUAL_SPECIFICS: Record<
  number,
  {
    positiveSpiritual: string;
    positiveMaterial: string;
    negativeSpiritual: string;
    negativeMaterial: string;
  }
> = {
  1: {
    positiveSpiritual:
      '1ª Caída (Cabeça e Personalidade) em Cara (Espiritual): antes de colocar a firmeza, apresente o alguidar perto da testa e da nuca. Peça clareza de intuição, equilíbrio espiritual e proteção da coroa.',
    positiveMaterial:
      '1ª Caída (Cabeça e Personalidade) em Coroa (Material): toque as 7 moedas na testa e nas palmas das mãos antes de colocá-las no padê. Peça clareza para decidir, firmeza na palavra e segurança nas escolhas.',
    negativeSpiritual:
      '1ª Caída (Cabeça e Personalidade) em Cara (Espiritual): alerta no campo espiritual. Leia esta caída junto das demais; sozinha, ela não confirma feitiço nem causa específica.',
    negativeMaterial:
      '1ª Caída (Cabeça e Personalidade) em Coroa (Material): o alerta aparece no campo material, conforme o Reino que saiu. Corrija hábito ou conduta somente quando esta caída indicar o ponto concreto de correção.'
  },
  2: {
    positiveSpiritual:
      '2ª Caída (Amor e Alianças) em Cara (Espiritual): mantenha rosas e mel na entrega e peça equilíbrio entre os dois, limpeza de mágoas antigas e proteção espiritual do vínculo.',
    positiveMaterial:
      '2ª Caída (Amor e Alianças) em Coroa (Material): coloque duas velas lado a lado no mesmo alguidar (ou perfume o trabalho) e peça presença, lealdade, desejo dos dois lados e estabilidade na convivência.',
    negativeSpiritual:
      '2ª Caída (Amor e Alianças) em Cara (Espiritual): tensão no campo espiritual do vínculo, mas não confirma amarração, inveja ou interferência de terceiros. Compare com as outras caídas e com as anotações do Tata.',
    negativeMaterial:
      '2ª Caída (Amor e Alianças) em Coroa (Material): conflito ou desequilíbrio concreto na relação. Observe fatos, limites e reciprocidade antes de decidir o próximo passo.'
  },
  3: {
    positiveSpiritual:
      '3ª Caída (Trabalho e Ouro) em Cara (Espiritual): sopre a fumaça do charuto/cigarrilha sobre as 7 moedas e peça que os guardiões abram oportunidades de negócio e atraiam clientes e parceiros antes da concorrência.',
    positiveMaterial:
      '3ª Caída (Trabalho e Ouro) em Coroa (Material): depois que a vela queimar, retire 1 das 7 moedas consagradas no padê e guarde-a na carteira, no cofre ou na gaveta do comércio como firmeza para sustentar o faturamento contínuo.',
    negativeSpiritual:
      '3ª Caída (Trabalho e Ouro) em Cara (Espiritual): alerta para obstáculos no campo espiritual ligados ao trabalho; não confirma inveja, feitiço ou praga sem confirmação nas demais caídas.',
    negativeMaterial:
      '3ª Caída (Trabalho e Ouro) em Coroa (Material): pode indicar dívida, prejuízo ou problema em acordos. Confira contas e contratos para localizar o ponto concreto da perda.'
  },
  4: {
    positiveSpiritual:
      '4ª Caída (Saúde e Vitalidade) em Cara (Espiritual): firmeza para proteger o corpo, ter sono reparador e fechar o corpo contra desgaste de energia.',
    positiveMaterial:
      '4ª Caída (Saúde e Vitalidade) em Coroa (Material): peça sustentação do corpo e, junto da firmeza, mantenha cuidado médico e rotina de recuperação do vigor diário.',
    negativeSpiritual:
      '4ª Caída (Saúde e Vitalidade) em Cara (Espiritual): alerta no campo espiritual ligado à saúde. A caída não define a causa dos sintomas nem substitui avaliação médica.',
    negativeMaterial:
      '4ª Caída (Saúde e Vitalidade) em Coroa (Material): atenção à saúde física. Sintomas devem ser avaliados por um profissional de saúde; o jogo não é diagnóstico médico.'
  },
  5: {
    positiveSpiritual:
      '5ª Caída (Vitória e Demanda) em Cara (Espiritual): a proteção está de pé e vigilante. Alimente a tronqueira com o padê de confirmação para manter adversários ocultos afastados.',
    positiveMaterial:
      '5ª Caída (Vitória e Demanda) em Coroa (Material): vitória concreta em disputa judicial, comercial ou territorial. Firme o ponto com ordem e firmeza para confirmar sua posição sobre os concorrentes.',
    negativeSpiritual:
      '5ª Caída (Vitória e Demanda) em Cara (Espiritual): alerta para conflito no campo espiritual, sem confirmar sozinho feitiço ou trabalho enviado. A leitura não autoriza retaliação nem devolução de carga contra alguém; confirmação e encaminhamento cabem ao Tata.',
    negativeMaterial:
      '5ª Caída (Vitória e Demanda) em Coroa (Material): alerta para disputa ou oposição no campo material. Confirme os fatos e proteja seus direitos por meios adequados; não presuma perseguição ou traição.'
  },
  6: {
    positiveSpiritual:
      '6ª Caída (Destino e Caminhos) em Cara (Espiritual): os caminhos estão abertos no campo espiritual. Entregue a firmeza agradecendo pela condução segura dos próximos passos.',
    positiveMaterial:
      '6ª Caída (Destino e Caminhos) em Coroa (Material): caminho material aberto para mudança, viagem, contrato e expansão. Passe ao lado da firmeza pedindo passos firmes e bons resultados.',
    negativeSpiritual:
      '6ª Caída (Destino e Caminhos) em Cara (Espiritual): incerteza ou obstáculo nos caminhos, no campo espiritual. A caída não identifica a causa sozinha; confirme nas demais peças do jogo.',
    negativeMaterial:
      '6ª Caída (Destino e Caminhos) em Coroa (Material): cautela com decisões, mudanças e compromissos. Confira as condições concretas antes de assumir um caminho.'
  },
  7: {
    positiveSpiritual:
      '7ª Caída (Ancestralidade e Coroa) em Cara (Espiritual): ligação com os Bakulu/Ypykuéra e confirmação do Exu e da Pombagira de raiz. Apresente a firmeza saudando a coroa e a memória dos antepassados.',
    positiveMaterial:
      '7ª Caída (Ancestralidade e Coroa) em Coroa (Material): a força ancestral sustenta casa, patrimônio e dignidade da família. Firme a oferenda aos guardiões de raiz para manter a linhagem protegida e estável.',
    negativeSpiritual:
      '7ª Caída (Ancestralidade e Coroa) em Cara (Espiritual): atenção à ancestralidade e à raiz da questão. Não confirma cobrança, perturbação de morto ou afastamento dos guardiões sem confirmação no jogo.',
    negativeMaterial:
      '7ª Caída (Ancestralidade e Coroa) em Coroa (Material): pode apontar padrões familiares que afetam a vida material. Observe a história e as condições atuais sem concluir que há maldição.'
  }
};

export function getMacumbaFundamentoForCast(cast: CastResult, chosenEntityName?: string): MacumbaFundamento {
  const originKingdom = getOriginKingdom(cast);
  const targetKingdom = oracleKingdoms[cast.tridentDirection] || oracleKingdoms[1];
  const originKey = normalizeKingdomKey(originKingdom.id);
  const targetKey = normalizeKingdomKey(targetKingdom.id);
  const isPositive = cast.maioral === 'positive';
  const isSpiritual = isCoinSpiritual(cast.coin);

  const originBase = KINGDOM_MACUMBA_BASE[originKey];
  const targetBase = KINGDOM_MACUMBA_BASE[targetKey];
  const caidaSpecific = CAIDA_RITUAL_SPECIFICS[cast.fallNumber] || CAIDA_RITUAL_SPECIFICS[1];

  const originKingdomAuthentic = kingdoms.find(k => k.id === originKey);
  const combAuthentic = getKingdomCombinationByKeys(originKey, targetKey);

  const entitiesInfo = getEntitiesForCast(cast);
  const fallbackByPolarity =
    cast.polarity === 'exu'
      ? entitiesInfo.ancestralEntities.exuAncestral
      : entitiesInfo.ancestralEntities.pombagiraAncestral;
  const nameMatches = chosenEntityName
    ? entities.filter((e) => e.name.toLowerCase() === chosenEntityName.trim().toLowerCase())
    : [];
  const nameMatchScore = (e: (typeof nameMatches)[number]) => {
    if (e.type !== cast.polarity) return -1;
    const p = normalizeKingdomKey(e.primaryKingdom);
    const sec = e.secondaryKingdoms.map(normalizeKingdomKey);
    if (p === originKey && sec.includes(targetKey)) return 100;
    if (p === originKey) return 80;
    if (p === targetKey && sec.includes(originKey)) return 70;
    if (p === targetKey) return 60;
    if (sec.includes(originKey)) return 40;
    if (sec.includes(targetKey)) return 30;
    return 10;
  };
  const nameMatch = [...nameMatches].sort((a, b) => nameMatchScore(b) - nameMatchScore(a))[0];
  const activeEntity = chosenEntityName ? nameMatch || fallbackByPolarity : fallbackByPolarity;

  const exuGuard = entitiesInfo.ancestralEntities.exuAncestral;
  const pombaGuard = entitiesInfo.ancestralEntities.pombagiraAncestral;

  // Combine herbs from the matched entity + kingdom authentic correspondences
  const herbSet = new Set<string>();
  if (activeEntity?.herbs) activeEntity.herbs.forEach(h => herbSet.add(h));
  if (exuGuard?.herbs) exuGuard.herbs.forEach(h => herbSet.add(h));
  if (pombaGuard?.herbs) pombaGuard.herbs.forEach(h => herbSet.add(h));
  const fallbackHerbs = isPositive ? originBase.defaultHerbsPositive : originBase.defaultHerbsNegative;
  fallbackHerbs.forEach(h => herbSet.add(h));
  const ervasRecommendadas = Array.from(herbSet).slice(0, 6);

  const tipoOperacao = isPositive
    ? 'Firmeza de confirmação e sustentação (+)'
    : 'Ebó de corte e limpeza (−)';

  const subtituloOperacao = isPositive
    ? `Maioral positivo (+) • Moeda em ${isSpiritual ? 'Cara (campo espiritual)' : 'Coroa (campo material)'} — Firmeza para confirmar e sustentar em ${originKingdom.name}${activeEntity ? ` com ${activeEntity.name}` : ''}.`
    : `Maioral negativo (−) • Moeda em ${isSpiritual ? 'Cara (campo espiritual)' : 'Coroa (campo material)'} — Limpeza, corte e virada do ponto em ${originKingdom.name}.`;

  const localDeEntrega =
    originKey === targetKey
      ? `${originBase.territorio} (Matriz Pura em ${originKingdom.name}).`
      : `Arriar em ${originBase.territorio} (${originKingdom.name}), direcionando a frente da entrega para ${targetKingdom.name}.`;

  const padeEAlquimiaMaterial = isPositive ? originBase.positivePade : originBase.negativeMacumba;

  const complementoDoCruzamento =
    originKey === targetKey
      ? originBase.crossingTouchPositive && isPositive
        ? originBase.crossingTouchPositive
        : originBase.crossingTouchNegative
      : isPositive
      ? `${targetBase.crossingTouchPositive} (Cruzamento ${originKingdom.name} ➔ ${targetKingdom.name}).`
      : `${targetBase.crossingTouchNegative} (Corte no Cruzamento ${originKingdom.name} ➔ ${targetKingdom.name}).`;

  const atoLiturgicoDaCaida = isPositive
    ? isSpiritual
      ? caidaSpecific.positiveSpiritual
      : caidaSpecific.positiveMaterial
    : isSpiritual
    ? caidaSpecific.negativeSpiritual
    : caidaSpecific.negativeMaterial;

  const banhoEDefumacao = isPositive
    ? `Banho morno de confirmação (do pescoço para baixo) com ${ervasRecommendadas.join(', ')}. Defume a casa da porta para dentro com Petum, canela, louro e ervas aromáticas.`
    : `Banho de limpeza e corte (do pescoço para baixo) com ${ervasRecommendadas.join(', ')}. Defume do fundo da casa em direção à porta com casca de alho, fumo de rolo, breu branco e aroeira.`;

  return {
    tipoOperacao,
    subtituloOperacao,
    localDeEntrega,
    padeEAlquimiaMaterial,
    complementoDoCruzamento,
    atoLiturgicoDaCaida,
    ervasRecommendadas,
    banhoEDefumacao
  };
}

export interface CrossedTableSynthesis {
  overallVerdictTitle: string;
  overallVerdictSummary: string;
  headVsDemandDiagnosis: {
    title: string;
    badge: string;
    analysis: string;
  };
  bodyAndHealthDiagnosis: {
    title: string;
    analysis: string;
  };
  loveAndGoldDiagnosis: {
    title: string;
    analysis: string;
  };
  ancestralCrownEcho: {
    title: string;
    analysis: string;
  };
  priorityOrder: {
    step: number;
    title: string;
    instruction: string;
  }[];
  consolidatedHerbs: {
    corteEDescarrego: string[];
    firmezaEAbertura: string[];
  };
}

export function generateCrossedTableSynthesis(
  caidas: CastResult[],
  customGuardians?: { exuAncestral?: string; pombagiraAncestral?: string }
): CrossedTableSynthesis | null {
  if (!caidas || caidas.length < 7) return null;

  const c1 = caidas[0]; // 1ª Personalidade / Cabeça
  const c2 = caidas[1]; // 2ª Amor
  const c3 = caidas[2]; // 3ª Trabalho / Ouro
  const c4 = caidas[3]; // 4ª Saúde / Corpo
  const c5 = caidas[4]; // 5ª Demandas / Guerra
  const c6 = caidas[5]; // 6ª Futuro / Destino
  const c7 = caidas[6]; // 7ª Ancestralidade / Raiz

  const posCount = caidas.filter(c => c.maioral === 'positive').length;
  const negCount = 7 - posCount;

  const k1 = getOriginKingdom(c1);
  const k5 = getOriginKingdom(c5);
  const k6 = getOriginKingdom(c6);
  const k7 = getOriginKingdom(c7);
  const k7Target = oracleKingdoms[c7.tridentDirection];
  const c7Entities = getEntitiesForCast(c7);
  const c1NegativeReading = kingdoms
    .find(kingdom => kingdom.id === k1.id)
    ?.oracleCaidas7.find(caida => caida.caidaNumber === 1)
    ?.items.find(item =>
      ['Negativo', 'Maioral −', 'Maioral -'].includes(item.key)
    )?.value;

  // 1. Veredito Geral da Mesa
  let overallVerdictTitle = '';
  let overallVerdictSummary = '';
  if (posCount >= 5) {
    overallVerdictTitle = `Mesa favorável (${posCount}/7 positivas)`;
    overallVerdictSummary = `Maioria positiva. ${posCount === 7 ? 'Todas as caídas responderam positivas.' : `Atenção apenas onde houve alerta (${negCount} caída(s)).`}`;
  } else if (posCount >= 3) {
    overallVerdictTitle = `Mesa em disputa (${posCount} positivas × ${negCount} negativas)`;
    overallVerdictSummary = `Há abertura e trava ao mesmo tempo (${negCount} negativa(s)). Faça corte e limpeza antes de começar coisa nova.`;
  } else {
    overallVerdictTitle = `Mesa com bloqueios (${negCount}/7 negativas)`;
    overallVerdictSummary = `Predominam os alertas. Primeiro: limpeza, corte e fechamento do corpo. Depois, qualquer outro passo.`;
  }

  // 2. Cruzamento 1ª Caída (Cabeça) × 5ª Caída (Demanda)
  let headVsDemandDiagnosis = {
    title: 'Cabeça (1ª Caída) × Demanda (5ª Caída)',
    badge: '',
    analysis: ''
  };

  if (c1.maioral === 'negative' && c5.maioral === 'positive') {
    headVsDemandDiagnosis.badge = 'ALERTA NA 1ª CAÍDA';
    headVsDemandDiagnosis.analysis = `A 1ª caída está negativa no ${k1.name}: ${c1NegativeReading || 'leia o Maioral (−) deste Reino junto da moeda.'} A 5ª está positiva no ${k5.name}. Esse contraste, sozinho, não define a causa. Compare as duas caídas e as moedas antes de concluir.`;
  } else if (c1.maioral === 'positive' && c5.maioral === 'negative') {
    headVsDemandDiagnosis.badge = 'ALERTA NA 5ª CAÍDA';
    headVsDemandDiagnosis.analysis = `A cabeça está positiva no ${k1.name}, mas a 5ª caída está negativa no ${k5.name} (${isCoinSpiritual(c5.coin) ? 'campo espiritual' : 'campo material'}). É alerta de demanda/oposição nessa área; o cruzamento sozinho não confirma feitiço nem quem agiu. Faça o corte/limpeza indicado e leia com as demais caídas.`;
  } else if (c1.maioral === 'negative' && c5.maioral === 'negative') {
    headVsDemandDiagnosis.badge = 'ALERTA NA 1ª E NA 5ª';
    headVsDemandDiagnosis.analysis = `Cabeça e demanda estão negativas. Comece pela limpeza da 5ª caída e depois cuide da 1ª; não avance com a proteção baixa.`;
  } else {
    headVsDemandDiagnosis.badge = 'GUARDA FIRME';
    headVsDemandDiagnosis.analysis = `Cabeça e defesa positivas no ${k1.name} e no ${k5.name}. Mantenha sigilo e firmeza.`;
  }

  // 3. Cruzamento 4ª Caída (Saúde/Corpo) × 5ª Caída (Demanda)
  let bodyAndHealthDiagnosis = {
    title: 'Corpo e saúde (4ª Caída × 5ª Caída)',
    analysis: ''
  };

  if (c4.maioral === 'negative' && c5.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `A 4ª e a 5ª caídas estão negativas: o problema já aparece no corpo (${getOriginKingdom(c4).name}; ${isCoinSpiritual(c4.coin) ? 'cansaço, sono ruim ou sensação de peso' : 'desgaste físico e queda de energia'}). Faça limpeza/troca vital no fundamento e cuide da saúde com avaliação adequada.`;
  } else if (c4.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `A 4ª caída está negativa no ${getOriginKingdom(c4).name} (${isCoinSpiritual(c4.coin) ? 'peso e cansaço' : 'desgaste físico'}). Banho de recomposição, descanso e cuidado com a saúde.`;
  } else {
    bodyAndHealthDiagnosis.analysis = `A 4ª caída está positiva no ${getOriginKingdom(c4).name}: o corpo responde bem, sem sinal de peso trazido pela 5ª caída.`;
  }

  // 4. Cruzamento 2ª Caída (Amor) × 3ª Caída (Ouro/Trabalho)
  let loveAndGoldDiagnosis = {
    title: 'Amor (2ª Caída) × Trabalho e dinheiro (3ª Caída)',
    analysis: ''
  };

  if (c2.maioral === 'negative' && c3.maioral === 'negative') {
    loveAndGoldDiagnosis.analysis = `Amor e finanças estão negativos (${getOriginKingdom(c2).name} e ${getOriginKingdom(c3).name}). O desgaste afetivo pode estar drenando o financeiro. Limpe os dois campos antes de decidir.`;
  } else if (c2.maioral === 'negative' && c3.maioral === 'positive') {
    loveAndGoldDiagnosis.analysis = `O dinheiro está aberto no ${getOriginKingdom(c3).name}, mas o amor está negativo no ${getOriginKingdom(c2).name}. Resolva o desgaste afetivo para não prejudicar o que está fluindo.`;
  } else if (c2.maioral === 'positive' && c3.maioral === 'negative') {
    loveAndGoldDiagnosis.analysis = `O amor está aberto no ${getOriginKingdom(c2).name} e pode apoiar você, mas o financeiro está negativo no ${getOriginKingdom(c3).name}. Destrave contas e acordos antes de novo passo.`;
  } else {
    loveAndGoldDiagnosis.analysis = `Amor e finanças positivos (${getOriginKingdom(c2).name} e ${getOriginKingdom(c3).name}). Bom momento para alianças, acordos e decisões junto de quem está do seu lado.`;
  }

  // 5. Eco de Coroa: 7ª Caída (Raiz) × 1ª Caída (Cabeça) × 6ª Caída (Destino)
  const sameRootAsHead =
    getOriginKingdomNumber(c7) === getOriginKingdomNumber(c1) ||
    c7.tridentDirection === getOriginKingdomNumber(c1);
  const sameRootAsDestiny =
    getOriginKingdomNumber(c7) === getOriginKingdomNumber(c6) ||
    c7.tridentDirection === getOriginKingdomNumber(c6);

  let ancestralCrownEcho = {
    title: 'Raiz ancestral (7ª Caída) × Cabeça e Destino',
    analysis: ''
  };

  const resolvedExuName =
    customGuardians?.exuAncestral?.trim() ||
    c7Entities.ancestralEntities.exuAncestral?.name ||
    'Exu de Raiz';
  const resolvedPombagiraName =
    customGuardians?.pombagiraAncestral?.trim() ||
    c7Entities.ancestralEntities.pombagiraAncestral?.name ||
    'Pombagira de Raiz';
  const guardiansNames = `${resolvedExuName} e ${resolvedPombagiraName}`;

  if (sameRootAsHead && sameRootAsDestiny) {
    ancestralCrownEcho.analysis = `${guardiansNames} ligam a raiz à cabeça e ao destino. A 7ª caída em ${k7.name} para ${k7Target.name} repete o ${k1.name} da 1ª e o ${k6.name} da 6ª. ${c7.maioral === 'positive' ? 'Linhagem sustentando.' : 'Pendências para apaziguar.'}`;
  } else if (sameRootAsHead) {
    ancestralCrownEcho.analysis = `A raiz repete o Reino da cabeça: ${guardiansNames} sustentam mente e decisões. 7ª em ${k7.name} para ${k7Target.name}; 1ª em ${k1.name}. ${c7.maioral === 'positive' ? 'Clareza sustentada.' : 'Limpe dores e padrões herdados.'}`;
  } else if (sameRootAsDestiny) {
    ancestralCrownEcho.analysis = `A raiz repete o Reino do destino: ${guardiansNames} acompanham os próximos passos. 7ª em ${k7.name} para ${k7Target.name}; 6ª em ${k6.name}. Ciclo de correção de rumo.`;
  } else {
    ancestralCrownEcho.analysis = `Raiz em ${k7.name} para ${k7Target.name}, sob ${guardiansNames}. ${c7.maioral === 'positive' ? 'Sustentação ancestral.' : 'Pendências familiares para resolver.'}`;
  }

  // 6. Ordem de Prioridade Litúrgica (3 Passos)
  const priorityOrder: { step: number; title: string; instruction: string }[] = [];

  if (c5.maioral === 'negative' || c4.maioral === 'negative') {
    priorityOrder.push({
      step: 1,
      title: '1º passo — Limpeza e corte (demanda/corpo)',
      instruction: `Antes de pedir amor, dinheiro ou viagem, faça o trabalho de corte da ${c5.maioral === 'negative' ? `5ª caída (${k5.name})` : `4ª caída (${getOriginKingdom(c4).name})`} e o banho de limpeza do pescoço para baixo. Remova o peso e feche o corpo.`
    });
  } else {
    priorityOrder.push({
      step: 1,
      title: '1º passo — Saudar a guarda e firmar a tronqueira',
      instruction: `Com a 5ª caída positiva no ${k5.name}, comece saudando a guarda com marafo, vela e charuto/cigarrilha. Mantenha os caminhos limpos e não exponha seus planos.`
    });
  }

  if (c7.maioral === 'negative') {
    priorityOrder.push({
      step: 2,
      title: '2º passo — Cuidar da raiz ancestral (7ª Caída)',
      instruction: `A 7ª caída respondeu negativa no ${k7.name}. Acenda luz e água para os antepassados (Bakulu), firme a oferenda de ${guardiansNames}, reconheça as falhas e peça equilíbrio e alinhamento da coroa.`
    });
  } else {
    priorityOrder.push({
      step: 2,
      title: '2º passo — Confirmar os guardiões de raiz (7ª Caída)',
      instruction: `Faça a firmeza e o padê de confirmação para ${guardiansNames} no cruzamento ${k7.name} para ${k7Target.name}, sustentando sua coroa.`
    });
  }

  const materialOrLoveNeg = c3.maioral === 'negative' ? c3 : c2.maioral === 'negative' ? c2 : c6;
  const targetCaidaNum = materialOrLoveNeg.fallNumber;
  const targetCaidaKingdom = getOriginKingdom(materialOrLoveNeg);

  priorityOrder.push({
    step: 3,
    title: `3º passo — Agir na área (${targetCaidaNum}ª Caída — ${targetCaidaKingdom.name})`,
    instruction:
      materialOrLoveNeg.maioral === 'negative'
        ? `Com o corpo limpo e a coroa firmada, faça o trabalho específico da ${targetCaidaNum}ª caída no ${targetCaidaKingdom.name} para destravar a área prática.`
        : `Termine com a firmeza de abertura da ${targetCaidaNum}ª caída no ${targetCaidaKingdom.name} para movimentar a área prática e confirmar o resultado.`
  });

  // 7. Consolidado de Ervas da Mesa
  const corteSet = new Set<string>();
  const firmezaSet = new Set<string>();

  caidas.forEach(c => {
    const mac = getMacumbaFundamentoForCast(c);
    if (c.maioral === 'negative') {
      mac.ervasRecommendadas.forEach(h => corteSet.add(h));
    } else {
      mac.ervasRecommendadas.forEach(h => firmezaSet.add(h));
    }
  });

  if (corteSet.size === 0) {
    ['Arruda', 'Guiné', 'Aroeira'].forEach(h => corteSet.add(h));
  }
  if (firmezaSet.size === 0) {
    ['Alecrim', 'Manjericão', 'Abre-Caminho'].forEach(h => firmezaSet.add(h));
  }

  return {
    overallVerdictTitle,
    overallVerdictSummary,
    headVsDemandDiagnosis,
    bodyAndHealthDiagnosis,
    loveAndGoldDiagnosis,
    ancestralCrownEcho,
    priorityOrder,
    consolidatedHerbs: {
      corteEDescarrego: Array.from(corteSet).slice(0, 6),
      firmezaEAbertura: Array.from(firmezaSet).slice(0, 6)
    }
  };
}

export function generateCast(): CastResult {
  // 0 = todos os búzios fechados (leitura pelo reino do tridente); 1–7 = origem aberta por reino
  const openCowries = Math.floor(Math.random() * 8);
  const maioral = Math.random() > 0.5 ? 'positive' : 'negative';
  const coin = Math.random() > 0.5 ? 'espiritual' : 'material';
  const tridentDirection = Math.floor(Math.random() * 7) + 1;
  
  // Derivação geométrica exata a partir da posição do tridente no Tabuleiro Dikenga:
  const polarity = getGeometricPolarity(tridentDirection);
  
  return {
    fallNumber: 0,
    openCowries,
    maioral,
    coin,
    polarity,
    tridentDirection
  };
}

export function generateReading(): CastResult[] {
  return [1, 2, 3, 4, 5, 6, 7].map(num => ({
    ...generateCast(),
    fallNumber: num
  }));
}
