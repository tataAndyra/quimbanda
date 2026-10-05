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
    essence: 'Interseção • Escolha • Possibilidade • Abertura e Fechamento • Circulação • Redirecionamento',
    keyPhrase: 'A Encruzilhada conecta e exige escolha: para onde você vai direcionar seu passo?',
    positive: [
      'novas possibilidades abertas',
      'oportunidade inesperada e vantajosa',
      'solução alternativa para situação travada',
      'saída estratégica e capacidade lúcida de escolher',
      'aumento de contatos e negociação favorável',
      'comunicação eficiente e destravamento'
    ],
    negative: [
      'indecisão paralisante',
      'dispersão de forças em múltiplos rumos',
      'excesso de opções sem concretização',
      'escolha mal calculada e caminhos concorrentes',
      'interferência externa e promessas contraditórias',
      'movimentação desordenada sem direção'
    ],
    lovePositive: 'A Encruzilhada pergunta para onde a relação está indo. Em polaridade aberta (+), traz diálogo claro, reaproximação sincera, superação de indefinições e a escolha mútua e consciente de permanecer e construir juntos.',
    loveNegative: 'Indecisão afetiva severa, presença de terceiros ou triangulações, promessas não cumpridas e a sensação de estar dividido entre partir ou continuar em um ciclo vicioso.',
    workPositive: 'Abertura imediata de caminhos comerciais, novos clientes surgindo, propostas profissionais e êxito em negociações e vendas.',
    workNegative: 'Muitas propostas na mesa sem nenhum contrato fechado, falta de foco operacional e dispersão de recursos e tempo.',
    spiritual: 'Trânsito e abertura de caminhos na tronqueira; necessidade de discernimento para identificar qual força espiritual está no comando.'
  },
  2: {
    id: 'cruzeiro',
    name: 'Reino dos Cruzeiros',
    number: 2,
    principle: 'Travessia',
    essentialQuestion: 'O que precisa ser atravessado para chegar ao outro lado?',
    movement: 'Atravessar, comunicar, transferir, mediar',
    humanField: 'Passagem, mediação, proteção, orientação, transição de estado',
    essence: 'Passagem • Limiar • Travessia • Mediação • Proteção de Fronteira • Ponto de Referência',
    keyPhrase: 'O Cruzeiro atravessa e media: a barreira só é vencida quando se aceita a transição.',
    positive: [
      'passagem permitida e proteção de fronteira',
      'superação de obstáculo difícil ou burocracia',
      'transição bem-sucedida de um estado para outro',
      'mediação justa e orientação espiritual segura',
      'resolução de situação limítrofe e quebra de demandas'
    ],
    negative: [
      'passagem bloqueada por negligência ou demanda',
      'pessoa presa entre dois mundos ou duas situações',
      'dificuldade angustiante em concluir uma transição iniciada',
      'influência espiritual atravessada ou desordenada',
      'limite pessoal invadido e falta de firmeza na guarda'
    ],
    lovePositive: 'Superação de uma crise aguda. Transição de status: uma amizade que vira compromisso, uma reconciliação selada com perdão ou a capacidade madura de superar um trauma passado.',
    loveNegative: 'Relação travada na soleira da porta: conflitos constantes, incapacidade de perdoar o que passou e desconfiança que impede o vínculo de avançar.',
    workPositive: 'Transição profissional bem-sucedida, mudança de cargo com aumento de autoridade e superação de barreiras institucionais.',
    workNegative: 'Processos travados em órgãos burocráticos, disputas de território com colegas e sensação de estar estagnado no meio da ponte.',
    spiritual: 'Firmeza e assentamento nos cruzeiros; proteção dos guardiões e encaminhamento com autoridade na mediação entre os planos.'
  },
  3: {
    id: 'matas',
    name: 'Reino das Matas',
    number: 3,
    principle: 'Vitalidade territorial',
    essentialQuestion: 'O que está vivo, crescendo, escondido ou buscando sobreviver?',
    movement: 'Crescer, ocultar, regenerar, caçar, sobreviver',
    humanField: 'Saúde, conhecimento prático, autonomia, subsistência, matéria-prima',
    essence: 'Vitalidade Territorial • Força Primal • Raízes • Cura & Veneno • Crescimento Orgânico • Sobrevivência',
    keyPhrase: 'A Mata nutre e devora: o que cria raízes firmes resiste à qualquer tempestade.',
    positive: [
      'recuperação rápida da vitalidade e saúde',
      'crescimento orgânico e consistente de projetos',
      'fortalecimento da autonomia e resistência pessoal',
      'conhecimento prático aplicado com sabedoria',
      'fertilidade, abundância e descoberta de recursos valiosos'
    ],
    negative: [
      'coisa escondida ou traição agindo em silêncio',
      'terreno desconhecido enfrentado sem preparo',
      'instinto predatório descontrolado e agressividade',
      'crescimento invasivo que sufoca quem está ao redor',
      'perigo camuflado e isolamento excessivo'
    ],
    lovePositive: 'Vínculo que cria raízes profundas, atração instintiva e leal, companheirismo nos momentos de prova e crescimento conjunto a longo prazo.',
    loveNegative: 'Ciúme doentio e territorialismo excessivo; relação sufocante onde um tenta controlar a liberdade do outro, ou segredos graves ocultados.',
    workPositive: 'Desenvolvimento sólido e gradual de uma carreira ou negócio; cultivo de patrimônio real e valorização de conhecimento técnico.',
    workNegative: 'Desgaste físico e mental por excesso de trabalho em ambiente predatório; projetos que custam a dar frutos por falta de adubo correto.',
    spiritual: 'Magia de folhas, cascas e raízes amargas; força telúrica das florestas para blindagem do corpo e corte de feitiçarias.'
  },
  4: {
    id: 'cemiterio',
    name: 'Reino da Kalunga Pequena (Cemitério)',
    number: 4,
    principle: 'Decomposição e encerramento',
    essentialQuestion: 'O que terminou, precisa morrer ou está sendo transformado?',
    movement: 'Morrer, desfazer, transformar, nivelar',
    humanField: 'Fim de ciclos, desapego, perdas, profundidade, desmanche de ilusões',
    essence: 'Encerramento • Decomposição Sagrada • Transformação • Retorno da Matéria • Silêncio • Transmutação',
    keyPhrase: 'O Cemitério ensina a verdade do tempo: existem coisas que precisam morrer para que a vida continue.',
    positive: [
      'encerramento necessário e libertador de um ciclo podre',
      'corte definitivo de padrões tóxicos e vícios',
      'transformação profunda da estrutura de vida',
      'amadurecimento forjado na superação lúcida de perdas',
      'reconstrução sólida e sem dívidas após descarte do inútil'
    ],
    negative: [
      'estagnação absoluta e recusa obstinada em aceitar o fim',
      'luto patológico que paralisa a vontade de viver',
      'deterioração de recursos e energia por insistir no que morreu',
      'obsessão mórbida e ressentimentos que consomem a saúde',
      'situação insustentável mantida artificialmente'
    ],
    lovePositive: 'Morte de uma dinâmica infantil ou doentia para que o relacionamento renasça em bases adultas e verdadeiras, ou separação pacífica e libertadora.',
    loveNegative: 'Relacionamento esgotado e tóxico mantido por medo da solidão ou chantagem emocional; incapacidade de enterrar o que já acabou.',
    workPositive: 'Fechamento cirúrgico de setores deficitários, liquidação de dívidas e reestruturação total da atividade com corte de desperdícios.',
    workNegative: 'Demissões inevitáveis, falência de projetos mal estruturados e perda financeira por não saber a hora de parar.',
    spiritual: 'Descarrego fundo na terra da Kalunga Pequena; desmanche cabal de amarrações e sepultamento de demandas nocivas sob a autoridade de Exu Rei / Omulu e da Rainha do Cemitério.'
  },
  5: {
    id: 'almas',
    name: 'Reino das Almas',
    number: 5,
    principle: 'Continuidade dos mortos',
    essentialQuestion: 'O que do passado continua presente?',
    movement: 'Lembrar, conduzir, influenciar, reparar',
    humanField: 'Ancestralidade, memória, sofrimento, vínculos antigos, herança familiar',
    essence: 'Memória • Ancestralidade • Continuidade • Laços Cármicos • Intuição • Resgate Espiritual',
    keyPhrase: 'As Almas guardam o registro do sangue: o passado não some, ele educa quem sabe ouvir.',
    positive: [
      'proteção e bênção direta dos ancestrais da sua linhagem',
      'aprendizado profundo com os erros do passado',
      'reconciliação pacífica com a própria história e raízes',
      'intuição aguçada e percepção clara do invisível',
      'quebra consciente de padrões de dor herdados da família'
    ],
    negative: [
      'passado interferindo de forma desordenada no presente',
      'culpa crônica, remorso e apego doentio a lembranças',
      'repetição cega de tragédias e desgraças familiares',
      'influência de obsessores espirituais ou almas perturbadas',
      'incapacidade de viver o hoje por estar preso ao que já se foi'
    ],
    lovePositive: 'Vínculo afetivo profundo e maduro, baseado em lealdade, compreensão das feridas mútuas e construção de um lar seguro.',
    loveNegative: 'Ex-parceiros ou mágoas antigas sabotando o relacionamento atual; cobranças injustas motivadas por traumas familiares.',
    workPositive: 'Negócios ou profissões guiados pela sabedoria prática e tradição familiar; respeito e integridade que atraem clientes fiéis.',
    workNegative: 'Herança de dívidas ou litígios familiares; crenças de escassez e medo de prosperar transmitidos pelos antepassados.',
    spiritual: 'Culto e obrigações aos Bakulu/ancestrais; orações e firmatura na lomba das Almas para equilíbrio e proteção mediúnica.'
  },
  6: {
    id: 'lira',
    name: 'Reino da Lira',
    number: 6,
    principle: 'Circulação social',
    essentialQuestion: 'O que está sendo desejado, negociado, comunicado ou colocado em circulação entre pessoas?',
    movement: 'Atrair, persuadir, trocar, conquistar, negociar',
    humanField: 'Dinheiro, sexo, arte, comércio, boemia, fama, diplomacia, visibilidade',
    essence: 'Circulação Social • Desejo & Magnetismo • Dinheiro • Poder da Palavra • Conquista • Visibilidade',
    keyPhrase: 'A Lira negocia o valor e o desejo: quem domina a palavra e a imagem governa a praça.',
    positive: [
      'comunicação magnética, carisma e poder de persuasão',
      'forte entrada de dinheiro e multiplicação de vendas',
      'visibilidade profissional, prestígio e reconhecimento público',
      'habilidade diplomática impecável para desatar nós e acordos',
      'prazer compartilhado, alegria e celebração das vitórias'
    ],
    negative: [
      'aparência enganosa, promessas vazias e manipulação',
      'relações baseadas puramente em interesse financeiro ou sexual',
      'ostentação fútil, descontrole nos gastos e endividamento',
      'compulsões, vícios da noite e necessidade de aprovação alheia',
      'superficialidade que corrói compromissos sérios'
    ],
    lovePositive: 'Forte química física, erotismo refinado, atração magnética, encontros inesquecíveis e dinamismo na relação a dois.',
    loveNegative: 'Sedução barata, infidelidade, mentiras descaradas e relacionamentos superficiais onde o prazer oculta o vazio de compromisso.',
    workPositive: 'Momento excepcional para comércio, fechamento de vendas, contratos publicitários, marketing, artes e expansão de clientes.',
    workNegative: 'Gastos impulsivos para manter aparências, perdas por apostas arriscadas e sociedade com pessoas desonestas.',
    spiritual: 'Trabalhos de encanto, atração e abertura do magnetismo pessoal sob o comando de Exus e Pombagiras da Lira.'
  },
  7: {
    id: 'praia',
    name: 'Reino da Praia (Kalunga Grande)',
    number: 7,
    principle: 'Fluxo',
    essentialQuestion: 'O que está se movimentando, chegando, partindo ou mudando de forma?',
    movement: 'Movimentar, transportar, dissolver, renovar, expandir',
    humanField: 'Viagens, distância, emoções, comércio exterior, adaptação, novos ciclos',
    essence: 'Fluxo Contínuo • Fronteira Móvel • Renovação Emocional • Distância • Deslocamento • Dissolução',
    keyPhrase: 'A Praia é a fronteira viva da maré: o que é rígido quebra, o que flui chega ao destino.',
    positive: [
      'expansão de horizontes e oportunidades vindas de longe',
      'viagens bem-sucedidas e mudanças de cidade favoráveis',
      'renovação emocional profunda e alívio de mágoas represadas',
      'grande fluxo de dinheiro através de comércio e parcerias amplas',
      'alta flexibilidade e capacidade de adaptação aos novos tempos'
    ],
    negative: [
      'instabilidade crônica e falta de chão firme',
      'emoções tempestuosas que afogam a razão e a disciplina',
      'recursos ou pessoas escapando como água entre as mãos',
      'inconstância nos planos e incapacidade de fixação',
      'oscilação constante de altos e baixos emocionais e materiais'
    ],
    lovePositive: 'Relacionamento que ganha novo ar e renovação emocional; viagens a dois prazerosas ou início de um romance com alguém de fora.',
    loveNegative: 'Insegurança causada por distâncias físicas ou afetivas; inconstância e falta de clareza sobre o futuro da relação.',
    workPositive: 'Expansão de mercado para outras regiões, comércio à distância, turismo e negócios em grande fluxo de circulação.',
    workNegative: 'Dinheiro que entra rápido mas escorre com facilidade; instabilidade nos contratos e indefinição de metas.',
    spiritual: 'Descarrego profundo nas águas salgadas; quebra de quizilas pelo sal do mar e invocação das falanges dos Marinheiros e Mestres do Mar.'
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
    essentialQuestion: 'Quem é o consulente no momento e como estão suas forças mentais, atitudes e centro interior?',
    description: 'Estado mental, lucidez estratégica, atitudes, forças internas, discernimento e momento presente do consulente.',
    spiritualFocus: 'Sensibilidade mediúnica, equilíbrio da coroa e conexão com a tronqueira interior.',
    materialFocus: 'Postura prática, clareza para negociar, liderança e capacidade de sustentar escolhas.'
  },
  {
    id: 2,
    title: '2ª Caída: Vida Amorosa & Sentimental',
    theme: 'Vida Amorosa & Sentimental',
    essentialQuestion: 'Como estão os vínculos, o magnetismo, os afetos, a sexualidade e os acordos no campo do amor?',
    description: 'Relacionamentos amorosos, parcerias, magnetismo afetivo, reconciliações, sexualidade e acordos do coração.',
    spiritualFocus: 'Laços sutis, influências espirituais sobre os afetos, adoçamentos e quebra de amarras.',
    materialFocus: 'Convivência, escolhas entre caminhos ou pessoas, alinhamento de expectativas e compromissos concretos.'
  },
  {
    id: 3,
    title: '3ª Caída: Vida Material, Trabalho & Finanças',
    theme: 'Vida Material, Trabalho & Finanças',
    essentialQuestion: 'Como fluem o sustento, o dinheiro, os negócios, os contratos e a estabilidade profissional?',
    description: 'Profissão, comércio, fontes de renda, patrimônio, novos contratos e circulação de prosperidade do Povo do Ouro.',
    spiritualFocus: 'Abertura de caminhos de tronqueira, quebra de quizilas financeiras e firmatura no Povo da Prosperidade.',
    materialFocus: 'Contratos, vendas, gestão de despesas, investimentos e disciplina profissional.'
  },
  {
    id: 4,
    title: '4ª Caída: Saúde & Proteção Espiritual',
    theme: 'Saúde & Proteção Espiritual',
    essentialQuestion: 'Como está a vitalidade física, a imunidade, o descanso e a blindagem energética do corpo?',
    description: 'Vitalidade física, equilíbrio sutil, imunidade corporal, aura, hábitos, banhos de ervas e descarregos de proteção.',
    spiritualFocus: 'Corpo fechado, necessidade de descarrego, banhos de ervas de fundamento e firmatura das guardas.',
    materialFocus: 'Descanso, rotina saudável, cuidados médicos preventivos e controle do esgotamento diário.'
  },
  {
    id: 5,
    title: '5ª Caída: Vitória & Demanda',
    theme: 'Vitória & Demanda',
    essentialQuestion: 'Há demandas, feitiços ou opositores ativos, e como o consulente supera as quizilas para vencer?',
    description: 'Superação de desafios, concorrência, oposição velada, corte de demandas, quebra de feitiçarias e conquista da vitória.',
    spiritualFocus: 'Ataques astrais, feitiçarias, inveja acumulada, necessidade de sacudimento e blindagem pesada de tronqueira.',
    materialFocus: 'Concorrência profissional, litígios, disputas judiciais ou territoriais e estratégia para superar rivais.'
  },
  {
    id: 6,
    title: '6ª Caída: Destino & Caminhos',
    theme: 'Destino & Caminhos',
    essentialQuestion: 'Para onde os passos conduzem e quais os desdobramentos futuros das escolhas feitas na encruzilhada?',
    description: 'Direcionamento dos caminhos futuros, desdobramentos de decisões tomadas, novas portas e consequências cósmicas.',
    spiritualFocus: 'Alinhamento com a missão de vida, ordens espirituais e proteção dos guardiões de destino.',
    materialFocus: 'Mudanças de rumo, viagens, novas oportunidades e planejamento a médio e longo prazo.'
  },
  {
    id: 7,
    title: '7ª Caída: Ancestralidade & Raiz de Coroa',
    theme: 'Ancestralidade & Raiz de Coroa',
    essentialQuestion: 'Qual é a linhagem ancestral, o peso dos mortos e quais Guardiões de Raiz sustentam a coroa?',
    description: 'A linhagem sagrada dos antepassados (Bakulu/Mortos), herança familiar e a revelação do Exu e da Pombagira de Raiz.',
    spiritualFocus: 'Culto aos ancestrais, assentamentos de raiz, confirmação dos espíritos guardiões de frente da coroa.',
    materialFocus: 'Cura de padrões familiares repetitivos, honra ao sangue ancestral e estabilidade de vida.'
  }
];

export type CoinFace = 'espiritual' | 'material' | 'cara' | 'coroa';

export function isCoinSpiritual(coin: CoinFace | string): boolean {
  return coin === 'espiritual' || coin === 'cara';
}

export function isCoinMaterial(coin: CoinFace | string): boolean {
  return coin === 'material' || coin === 'coroa';
}

export interface CastResult {
  fallNumber: number;
  openCowries: number; // 1 to 7 (Reino Principal / Origem)
  maioral: 'positive' | 'negative';
  coin: 'espiritual' | 'material'; // Moeda: Espiritual (Cara) ou Material (Coroa)
  polarity: 'exu' | 'pombagira'; // Punhal (Direita/Macho/Exu) ou Búzio Grande (Esquerda/Fêmea/Pombagira)
  tridentDirection: number; // 1 to 7 (Reino Cruzado / Destino)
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
  const primaryKingdomObj = oracleKingdoms[cast.openCowries];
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
      'Ebó de corte e destrancamento de rua na Encruzilhada: alguidar de barro sem verniz com padê seco de farinha de mandioca crua, cachaça de alambique, azeite de dendê quente, 7 grãos de pimenta-da-costa socados e 3 pimentas malaguetas; 7 bolas de farinha com água e carvão vegetal moído (passadas nos pulsos, nuca e tornozelos para recolher trancamento de caminho); 3 a 7 ovos caipiras crus para absorver miasma; bife bovino cru com pimenta-do-reino preta para reter a demanda no solo; ponto de fogo (tuia/pólvora) e vela preta e vermelha.',
    crossingTouchPositive:
      'Riscar o ponto de chamada com pemba (Mpemba), firmar 3 pimentas-da-costa na borda do alguidar, soprar 3 baforadas de Petum (tabaco) e borrifar marafo em cruz abrindo os 4 rumos.',
    crossingTouchNegative:
      'Cortar os 4 cantos com faca/punhal de aço ou pemba preta e vermelha, estalar o ponto de fogo (tuia) para quebrar a amarra e retirar-se da encruzilhada sem olhar para trás.',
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
      'Separar na mesa o que é luz e água de encaminhamento para as almas errantes do que é firmeza de guarda para o Exu e a Pombagira das Almas, desatrelado o vivo da dor do morto.',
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
      '1ª Caída (Cabeça & Personalidade) em Cara (Invisível): Antes de arriar a firmeza, apresente o alguidar à testa e à nuca. Peça confirmação da intuição, proteção do duplo espiritual e blindagem da coroa mediúnica.',
    positiveMaterial:
      '1ª Caída (Cabeça & Personalidade) em Coroa (Matéria): Toque as 7 moedas na fronte e nas palmas das mãos antes de depositá-las no padê, firmando clareza estratégica, comando de palavra e pulso firme nas decisões.',
    negativeSpiritual:
      '1ª Caída (Cabeça & Personalidade) em Cara (Invisível): Há nuvem astral, feitiço sobre o juízo ou encosto perturbando os pensamentos. Passe as bolas de farinha e os ovos especialmente ao redor da cabeça e nuca (sem derramar bebida alcoólica no topo da coroa) para arrancar a confusão mental.',
    negativeMaterial:
      '1ª Caída (Cabeça & Personalidade) em Coroa (Matéria): O bloqueio nasce de impulsividade, teimosia ou autossabotagem prática. Ao arriar o trabalho de corte, declare em voz firme o hábito, vício ou indecisão que está sendo cortado naquele chão.'
  },
  2: {
    positiveSpiritual:
      '2ª Caída (Amor & Alianças) em Cara (Invisível): Imante a entrega com rosas e mel pedindo alinhamento magnético dos espíritos, limpeza de mágoas antigas e proteção espiritual sobre o vínculo afetivo.',
    positiveMaterial:
      '2ª Caída (Amor & Alianças) em Coroa (Matéria): Firme duas velas lado a lado no mesmo alguidar (ou perfume o trabalho) para consolidar presença física, lealdade, desejo recíproco e estabilidade sob o mesmo teto.',
    negativeSpiritual:
      '2ª Caída (Amor & Alianças) em Cara (Invisível): Indica amarração, olho-gordo sobre o casal, sombra de ex-parceiro ou espírito obsessor causando brigas do nada. Passe os elementos de corte na altura do peito e ventre para rasgar o laço astral parasitário.',
    negativeMaterial:
      '2ª Caída (Amor & Alianças) em Coroa (Matéria): Conflito concreto, traição, frieza ou relação desigual. Use a macumba de corte para esfriar brigas destrutivas ou para separar definitivamente quem traz humilhação e atraso.'
  },
  3: {
    positiveSpiritual:
      '3ª Caída (Trabalho & Ouro) em Cara (Invisível): Sopre a fumaça do charuto/cigarrilha sobre as 7 moedas pedindo que os guardiões abram a visão para negócios ocultos e atraiam clientes e parceiros antes da concorrência.',
    positiveMaterial:
      '3ª Caída (Trabalho & Ouro) em Coroa (Matéria): Retire 1 das 7 moedas já consagradas no padê após a vela queimar e guarde-a na carteira, cofre ou gaveta do comércio como imã físico de faturamento contínuo.',
    negativeSpiritual:
      '3ª Caída (Trabalho & Ouro) em Cara (Invisível): Inveja pesada, feitiço de trancamento de porta ou praga lançada sobre o sustento. Defume a entrada do local de trabalho e as ferramentas profissionais após despachar o trabalho de quebra.',
    negativeMaterial:
      '3ª Caída (Trabalho & Ouro) em Coroa (Matéria): Sangria financeira, dívida, sociedade furada ou estagnação comercial. Passe as moedas e as trouxas de limpeza nas mãos de trabalho para quebrar a maré de prejuízo.'
  },
  4: {
    positiveSpiritual:
      '4ª Caída (Saúde & Vitalidade) em Cara (Invisível): Firmeza voltada à blindagem do corpo, sono reparador e fechamento contra vampirismo energético.',
    positiveMaterial:
      '4ª Caída (Saúde & Vitalidade) em Coroa (Matéria): Peça sustentação para o sangue, nervos e órgãos físicos, aliando a firmeza ritual ao cuidado médico e fortalecimento do vigor diário.',
    negativeSpiritual:
      '4ª Caída (Saúde & Vitalidade) em Cara (Invisível): Carga espiritual densa ou encosto drenando a vitalidade física (dores sem causa clínica, exaustão súbita, insônia). O bife/miúdo e os ovos do trabalho atuam como "troca vital" no chão do Reino: o miasma sai da carne do consulente e fica preso na matéria entregue.',
    negativeMaterial:
      '4ª Caída (Saúde & Vitalidade) em Coroa (Matéria): Alerta de desgaste orgânico real, inflamação ou somatização severa. Execute o sacudimento do pescoço aos pés para aliviar o peso corporal e busque acompanhamento clínico sem negligência.'
  },
  5: {
    positiveSpiritual:
      '5ª Caída (Vitória & Demanda) em Cara (Invisível): A guarda espiritual já está de pé e vigilante. Alimente a tronqueira com o padê de confirmação para manter os inimigos ocultos cegos e distantes.',
    positiveMaterial:
      '5ª Caída (Vitória & Demanda) em Coroa (Matéria): Vitória concreta em disputas judiciais, comerciais ou territoriais. Firme o ponto com pulso de comando para selar a supremacia sobre concorrentes.',
    negativeSpiritual:
      '5ª Caída (Vitória & Demanda) em Cara (Invisível): Demanda espiritual ativa, feitiçaria enviada ou trabalho arriado contra o consulente. A macumba deve ser feita como Contrafeitiço e Virada de Ponto, cravando pimenta-da-costa e tuia (pólvora) ou ferro para que a carga retorne à origem.',
    negativeMaterial:
      '5ª Caída (Vitória & Demanda) em Coroa (Matéria): Perseguição declarada, traição de pessoas próximas, armadilha jurídica ou calúnia. Use o trabalho de corte para trancar a língua e as mãos dos opositores terrenos.'
  },
  6: {
    positiveSpiritual:
      '6ª Caída (Destino & Caminhos) em Cara (Invisível): Confirmação de que a espiritualidade já abriu a estrada à frente; entregue a firmeza agradecendo a condução segura nos próximos passos.',
    positiveMaterial:
      '6ª Caída (Destino & Caminhos) em Coroa (Matéria): Caminho material pavimentado para mudanças, viagens, contratos e expansão; passe os pés próximos à firmeza pedindo passos firmes e prósperos.',
    negativeSpiritual:
      '6ª Caída (Destino & Caminhos) em Cara (Invisível): Sombra espiritual atravessada no futuro próximo tentando desviar o consulente do seu propósito. O sacudimento funciona como limpeza preventiva de estrada.',
    negativeMaterial:
      '6ª Caída (Destino & Caminhos) em Coroa (Matéria): Risco de passo em falso, mudança precipitada ou emboscada material à frente. Faça o trabalho de redirecionamento antes de assinar papéis ou mudar de rumo.'
  },
  7: {
    positiveSpiritual:
      '7ª Caída (Ancestralidade & Coroa) em Cara (Invisível): Aliança sagrada com os Bakulu/Ypykuéra e confirmação direta do Exu e da Pombagira de Raiz. Apresente a firmeza saudando a coroa e a memória do sangue.',
    positiveMaterial:
      '7ª Caída (Ancestralidade & Coroa) em Coroa (Matéria): A força ancestral sustenta o patrimônio, a casa e a dignidade física da família. Firme o agrado aos Guardiões de Raiz para manter a linhagem próspera e protegida.',
    negativeSpiritual:
      '7ª Caída (Ancestralidade & Coroa) em Cara (Invisível): Cobrança de ancestralidade, morto familiar sem luz (Anguéra perturbado) ou afastamento dos Guardiões de Raiz. O trabalho exige separar a mesa: primeiro pacificar e encaminhar a dor dos mortos antigos, depois alimentar o Exu e a Pombagira de Coroa.',
    negativeMaterial:
      '7ª Caída (Ancestralidade & Coroa) em Coroa (Matéria): Repetição de maldição familiar na matéria (ciclos de falência, abandono, vício ou doença que se repetem de pais para filhos). O trabalho de corte na 7ª Caída visa estancar a herança de atraso no sangue.'
  }
};

export function getMacumbaFundamentoForCast(cast: CastResult, chosenEntityName?: string): MacumbaFundamento {
  const originKingdom = oracleKingdoms[cast.openCowries] || oracleKingdoms[1];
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
  const activeEntity = chosenEntityName
    ? entities.find(e => e.name === chosenEntityName) ||
      (cast.polarity === 'exu' ? entitiesInfo.ancestralEntities.exuAncestral : entitiesInfo.ancestralEntities.pombagiraAncestral)
    : cast.polarity === 'exu'
    ? entitiesInfo.ancestralEntities.exuAncestral
    : entitiesInfo.ancestralEntities.pombagiraAncestral;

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

  // Match authentic herbs from herbsData (src/data/herbs.ts)
  const matchedCatalogHerbs = ervasRecommendadas
    .map(name => {
      const clean = name.toLowerCase().trim();
      return herbsData.find(
        h =>
          h.nomePopular.toLowerCase().includes(clean) ||
          clean.includes(h.nomePopular.toLowerCase().split(' ')[0]) ||
          h.outrosNomes.some(o => o.toLowerCase().includes(clean))
      );
    })
    .filter(Boolean);

  const tipoOperacao = isPositive
    ? 'Firmeza de Sustentação, Confirmação & Alimentação de Ngunzo (+)'
    : 'Ebó / Macumba de Corte, Sacudimento, Troca Vital & Virada de Ponto (−)';

  const subtituloOperacao = isPositive
    ? `Maioral Positivo (+) • Moeda em ${isSpiritual ? 'Cara (Campo Espiritual)' : 'Coroa (Campo Material)'} — Firmeza de confirmação e alimentação do Ngunzo com os fundamentos de ${originKingdom.name}${activeEntity ? ` e ${activeEntity.name}` : ''}.`
    : `Maioral Negativo (−) • Moeda em ${isSpiritual ? 'Cara (Origem no Invisível / Feitiço)' : 'Coroa (Origem na Matéria / Conduta)'} — Exige limpeza de carrego, ebó/macumba de retenção de demanda e virada de ponto em ${originKingdom.name}.`;

  const territoriesList = originKingdomAuthentic?.territoriesAndMysteries?.items
    ? originKingdomAuthentic.territoriesAndMysteries.items
        .slice(0, 3)
        .map(t => `${t.label} (${t.description})`)
        .join(' • ')
    : '';
  const territoriesNote = territoriesList ? ` Territórios de Força do ${originKingdom.name}: ${territoriesList}.` : '';

  const localDeEntrega =
    originKey === targetKey
      ? `${originBase.territorio} (Matriz Pura concentrada em ${originKingdom.name}).${territoriesNote}`
      : `Arriar no território de Origem (${originBase.territorio}) direcionando a frente da entrega para a vibração de ${targetKingdom.name}.${territoriesNote}`;

  const entityOfferingsNote = activeEntity
    ? ` Elementos de ${activeEntity.name} (${activeEntity.meaning}): Oferenda: ${activeEntity.offerings} • Bebida: ${activeEntity.beverage} • Fumo: ${activeEntity.smoke}.`
    : '';

  const padeEAlquimiaMaterial = `${isPositive ? originBase.positivePade : originBase.negativeMacumba}${entityOfferingsNote}`;

  const combRitualNote = combAuthentic?.spiritual
    ? ` Fundamento Espiritual do Cruzamento (${combAuthentic.title} — ${combAuthentic.formula}): ${combAuthentic.spiritual}`
    : '';

  const complementoDoCruzamento =
    originKey === targetKey
      ? isPositive
        ? `Matriz Pura (${originKingdom.name} × ${originKingdom.name}): ${originBase.crossingTouchPositive}${combRitualNote}`
        : `Matriz Pura em Tensão (${originKingdom.name} × ${originKingdom.name}): ${originBase.crossingTouchNegative}${combRitualNote}`
      : isPositive
      ? `Cruzamento ${originKingdom.name} ➔ ${targetKingdom.name}: ${targetBase.crossingTouchPositive}${combRitualNote} Guardiões na Linha: ${exuGuard?.name || 'Exu Regente'} (${exuGuard?.beverage || 'Marafo'}, ${exuGuard?.smoke || 'Charuto'}) e ${pombaGuard?.name || 'Pombagira Regente'}.`
      : `Corte no Cruzamento ${originKingdom.name} ➔ ${targetKingdom.name}: ${targetBase.crossingTouchNegative}${combRitualNote} Invoque a guarda de ${exuGuard?.name || 'Exu Regente'} e ${pombaGuard?.name || 'Pombagira Regente'} para trancar a passagem do mal.`;

  const atoLiturgicoDaCaida = isPositive
    ? isSpiritual
      ? caidaSpecific.positiveSpiritual
      : caidaSpecific.positiveMaterial
    : isSpiritual
    ? caidaSpecific.negativeSpiritual
    : caidaSpecific.negativeMaterial;

  const herbPreparationDetails = matchedCatalogHerbs
    .slice(0, 3)
    .map(h => {
      if (!h) return '';
      const uso = isPositive
        ? h.magiaPositiva?.aberturaCaminhos || h.magiaPositiva?.protecao || h.usosEspirituais
        : h.magiaNegativa?.banimento || h.usosEspirituais;
      const banhoInfo = h.magiaNegativa?.banhos || h.partes?.detalhePartes || '';
      return `${h.nomePopular} (${h.classificacaoEnergia} — ${uso}${banhoInfo ? ` • Preparo: ${banhoInfo}` : ''})`;
    })
    .filter(Boolean)
    .join(' | ');

  const banhoEDefumacao = isPositive
    ? `Banho de Confirmação e Atração (${ervasRecommendadas.join(', ')}): ${herbPreparationDetails || 'Macerar ou preparar conforme a parte usada em água morna e jogar do pescoço para baixo.'} Defumação com Petum (tabaco sagrado), resinas e ervas aromáticas do ${originKingdom.name}.`
    : `Banho de Descarrego e Corte de Demanda DO PESCOÇO PARA BAIXO (${ervasRecommendadas.join(', ')}): ${herbPreparationDetails || 'Preparar as ervas quentes/protetoras e banhar-se do pescoço para baixo ao entardecer ou meia-noite.'} Defumação de limpeza com casca de alho, Petum (fumo de rolo), breu branco e aroeira.`;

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

  const k1 = oracleKingdoms[c1.openCowries];
  const k5 = oracleKingdoms[c5.openCowries];
  const k6 = oracleKingdoms[c6.openCowries];
  const k7 = oracleKingdoms[c7.openCowries];
  const k7Target = oracleKingdoms[c7.tridentDirection];
  const c7Entities = getEntitiesForCast(c7);

  // 1. Veredito Geral da Mesa
  let overallVerdictTitle = '';
  let overallVerdictSummary = '';
  if (posCount >= 5) {
    overallVerdictTitle = `Mesa de Caminhos Abertos e Soberania (${posCount}/7 Positivas)`;
    overallVerdictSummary = `A maioria das portas respondeu em Maioral Positivo (+). A teia espiritual do consulente encontra-se com forte sustentação para avanço, exigindo apenas firmeza de alimentação nos pontos abertos e correção pontual nas ${negCount} caída(s) em tensão.`;
  } else if (posCount >= 3) {
    overallVerdictTitle = `Mesa de Disputa e Encruzilhada Crítica (${posCount} Positivas × ${negCount} Negativas)`;
    overallVerdictSummary = `O jogo revela um campo em disputa ativa: existem portas abertas que sustentam o consulente, mas há travas reais (${negCount} caídas em Maioral Negativo) que drenam parte da força e exigem macumba de corte antes de novos passos arriscados.`;
  } else {
    overallVerdictTitle = `Mesa sob Demanda Pesada e Trancamento (${negCount}/7 Negativas)`;
    overallVerdictSummary = `Alerta sacerdotal severo: a mesa respondeu com predominância de Maioral Negativo (−). Não é momento de improviso nem de expor planos; a prioridade absoluta é executar sacudimento, trabalho de corte e fechamento de corpo antes de qualquer empreitada.`;
  }

  // 2. Cruzamento 1ª Caída (Cabeça) × 5ª Caída (Demanda)
  let headVsDemandDiagnosis = {
    title: 'Eixo Cabeça (1ª Caída) × Guerra e Demanda (5ª Caída)',
    badge: '',
    analysis: ''
  };

  if (c1.maioral === 'negative' && c5.maioral === 'positive') {
    headVsDemandDiagnosis.badge = 'CAUSA INTERNA / AUTOSSABOTAGEM';
    headVsDemandDiagnosis.analysis = `A 1ª Caída (Personalidade em ${k1.name}) caiu em Negativo (−), enquanto a 5ª Caída (Demandas em ${k5.name}) respondeu Positiva (+). Regra de Mesa Ka'auna: o maior inimigo do consulente hoje NÃO é feitiço externo, é a própria cabeça (${isCoinSpiritual(c1.coin) ? 'perturbação emocional/mediúnica interna' : 'atitude precipitada, teimosia e desorganização prática'}). A guarda contra terceiros está de pé, mas o próprio consulente vem abrindo brechas por conduta ou mente instável.`;
  } else if (c1.maioral === 'positive' && c5.maioral === 'negative') {
    headVsDemandDiagnosis.badge = 'ATAQUE EXTERNO / DEMANDA ATIVA';
    headVsDemandDiagnosis.analysis = `A 1ª Caída (Personalidade em ${k1.name}) está Positiva (+), provando que o consulente está lúcido e tentando agir certo, mas a 5ª Caída (Guerra em ${k5.name}) caiu em Negativo (−) na face ${isCoinSpiritual(c5.coin) ? 'Cara (feitiçaria enviada, olho-gordo pesado ou espírito obsessor mandado)' : 'Coroa (traição concreta, perseguição profissional ou inimigo declarado)'}. O atraso não é culpa da mente do consulente: há oposição externa real que precisa ser cortada na raiz com a macumba da 5ª Caída.`;
  } else if (c1.maioral === 'negative' && c5.maioral === 'negative') {
    headVsDemandDiagnosis.badge = 'ALERTA MÁXIMO: DUPLA VULNERABILIDADE';
    headVsDemandDiagnosis.analysis = `Tanto a 1ª Caída (Cabeça em ${k1.name}) quanto a 5ª Caída (Demanda em ${k5.name}) responderam em Negativo (−). Isso indica que a carga externa ou feitiçaria encontrou a guarda mental/espiritual do consulente fragilizada e já infiltrou seus pensamentos e decisões. É obrigatório fazer primeiro a macumba de corte da 5ª Caída e, no mesmo ciclo, o sacudimento e firmeza de cabeça da 1ª Caída.`;
  } else {
    headVsDemandDiagnosis.badge = 'GUARDA BLINDADA E LUCIDEZ';
    headVsDemandDiagnosis.analysis = `Tanto a 1ª Caída (${k1.name}) quanto a 5ª Caída (${k5.name}) responderam em Maioral Positivo (+). A cabeça está centrada e a tronqueira de defesa está vencendo as oposições. Mantenha o silêncio estratégico e alimente a guarda para preservar essa superioridade.`;
  }

  // 3. Cruzamento 4ª Caída (Saúde/Corpo) × 5ª Caída (Demanda)
  let bodyAndHealthDiagnosis = {
    title: 'Reflexo no Corpo Físico e Vitalidade (4ª Caída × 5ª Caída)',
    analysis: ''
  };

  if (c4.maioral === 'negative' && c5.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `A tensão da 5ª Caída já desceu para o corpo na 4ª Caída (${oracleKingdoms[c4.openCowries].name} em −, Moeda em ${isCoinSpiritual(c4.coin) ? 'Cara: vampirismo espiritual, insônia, peso nas costas e drenagem de força vital' : 'Coroa: somatização física, exaustão nervosa e queda de imunidade'}). O trabalho de troca vital na 4ª Caída e os banhos de descarrego do pescoço para baixo são urgentes.`;
  } else if (c4.maioral === 'negative') {
    bodyAndHealthDiagnosis.analysis = `Mesmo sem demanda externa vitoriosa na 5ª Caída, a 4ª Caída (${oracleKingdoms[c4.openCowries].name}) acusa queda de vitalidade (${isCoinSpiritual(c4.coin) ? 'desalinhamento energético e fadiga espiritual' : 'desgaste físico por excesso de tensão e falta de cuidado corporal'}). Requer banho de recomposição e atenção à saúde física.`;
  } else {
    bodyAndHealthDiagnosis.analysis = `A 4ª Caída (${oracleKingdoms[c4.openCowries].name}) respondeu Positiva (+), confirmando que o escudo vital do corpo está íntegro e resistindo bem às pressões do momento.`;
  }

  // 4. Cruzamento 2ª Caída (Amor) × 3ª Caída (Ouro/Trabalho)
  let loveAndGoldDiagnosis = {
    title: 'Interseção entre Afetos (2ª Caída) e Ouro/Trabalho (3ª Caída)',
    analysis: ''
  };

  if (c2.maioral === 'negative' && c3.maioral === 'negative') {
    loveAndGoldDiagnosis.analysis = `Há um bloqueio simultâneo no campo afetivo (${oracleKingdoms[c2.openCowries].name}) e no fluxo financeiro (${oracleKingdoms[c3.openCowries].name}). Desgastes emocionais e conflitos íntimos estão drenando a força produtiva e travando a entrada de dinheiro. Não misture decisões passionais com patrimônio e limpe ambos os setores.`;
  } else if (c2.maioral === 'negative' && c3.maioral === 'positive') {
    loveAndGoldDiagnosis.analysis = `Os caminhos de trabalho e dinheiro (3ª Caída em ${oracleKingdoms[c3.openCowries].name} +) estão favoráveis, mas a vida afetiva (2ª Caída em ${oracleKingdoms[c2.openCowries].name} −) exige cautela. Vigie para que turbulências amorosas, ciúmes ou parcerias instáveis não venham sabotar sua prosperidade material.`;
  } else if (c2.maioral === 'positive' && c3.maioral === 'negative') {
    loveAndGoldDiagnosis.analysis = `O campo afetivo e magnético (2ª Caída em ${oracleKingdoms[c2.openCowries].name} +) oferece apoio e aliança, mas o setor financeiro/profissional (3ª Caída em ${oracleKingdoms[c3.openCowries].name} −) exige trabalho de destravamento de porta e corte de olho-gordo comercial.`;
  } else {
    loveAndGoldDiagnosis.analysis = `Alinhamento raro e poderoso: tanto o campo afetivo (2ª Caída em ${oracleKingdoms[c2.openCowries].name}) quanto o financeiro (3ª Caída em ${oracleKingdoms[c3.openCowries].name}) responderam abertos (+). Momento propício para firmar alianças, fechar contratos e expandir conquistas.`;
  }

  // 5. Eco de Coroa: 7ª Caída (Raiz) × 1ª Caída (Cabeça) × 6ª Caída (Destino)
  const sameRootAsHead = c7.openCowries === c1.openCowries || c7.tridentDirection === c1.openCowries;
  const sameRootAsDestiny = c7.openCowries === c6.openCowries || c7.tridentDirection === c6.openCowries;

  let ancestralCrownEcho = {
    title: 'Selo da 7ª Caída: Raiz Ancestral, Coroa & Destino',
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
    ancestralCrownEcho.analysis = `CONFIRMAÇÃO TRIPLA DE COROA: O Reino da 7ª Caída (${k7.name} ➔ ${k7Target.name}) repete-se tanto na 1ª Caída (Personalidade) quanto na 6ª Caída (Destino). Isso é o sinal mais forte da tábua Ypykuéra: ${guardiansNames} estão na frente da cabeça e do destino do consulente. ${c7.maioral === 'positive' ? 'A linhagem está abençoando e abrindo a estrada.' : 'A cobrança ou herança familiar precisa ser apaziguada imediatamente para liberar todo o destino.'}`;
  } else if (sameRootAsHead) {
    ancestralCrownEcho.analysis = `ESPELHAMENTO DE CABEÇA E RAIZ: A 7ª Caída (${k7.name}) compartilha o mesmo fundamento da 1ª Caída (Personalidade). A personalidade atual do consulente está sendo diretamente moldada pela presença de ${guardiansNames}. ${c7.maioral === 'positive' ? 'Firme sua vela e marafo para manter essa sintonia.' : 'Limpe as dores herdadas do sangue (7ª Caída em −) para que sua mente recupere a paz.'}`;
  } else if (sameRootAsDestiny) {
    ancestralCrownEcho.analysis = `CONVERGÊNCIA DE DESTINO E ANCESTRALIDADE: O futuro apontado na 6ª Caída (${k6.name}) está sob a tutela direta da 7ª Caída (${k7.name} — ${guardiansNames}). O próximo ciclo da vida do consulente é um resgate de missão ancestral.`;
  } else {
    ancestralCrownEcho.analysis = `A 7ª Caída revela que a raiz espiritual repousa no cruzamento de ${k7.name} com ${k7Target.name}, sob a regência de ${guardiansNames}. ${c7.maioral === 'positive' ? 'Os mortos da linhagem (Bakulu) e os Guardiões de Coroa dão sustentação firme à caminhada.' : 'A 7ª Caída em Negativo (−) adverte que há pendências ancestrais, promessas antigas ou padrões familiares não resolvidos que precisam de trabalho de limpeza e firmeza na raiz.'}`;
  }

  // 6. Ordem de Prioridade Litúrgica (3 Passos)
  const priorityOrder: { step: number; title: string; instruction: string }[] = [];

  if (c5.maioral === 'negative' || c4.maioral === 'negative') {
    priorityOrder.push({
      step: 1,
      title: '1º Passo — Descarrego, Corte de Demanda e Limpeza de Corpo',
      instruction: `Antes de pedir prosperidade ou amor, execute a Macumba de Corte da ${c5.maioral === 'negative' ? `5ª Caída (${k5.name})` : `4ª Caída (${oracleKingdoms[c4.openCowries].name})`} e o banho de ervas quentes do pescoço para baixo para arrancar o miasma e fechar as brechas.`
    });
  } else {
    priorityOrder.push({
      step: 1,
      title: '1º Passo — Saudação e Firmeza de Tronqueira (Defesa Ativa)',
      instruction: `Com a 5ª Caída aberta em ${k5.name}, inicie saudando a guarda com marafo, vela e charuto/cigarrilha para manter o caminho limpo contra olhos atravessados.`
    });
  }

  if (c7.maioral === 'negative') {
    priorityOrder.push({
      step: 2,
      title: '2º Passo — Pacificação da Raiz Ancestral e Alinhamento de Coroa (7ª Caída)',
      instruction: `A 7ª Caída em ${k7.name} respondeu em Negativo (−). Separe a obrigação: acenda luz e água para apaziguar a memória dos antepassados (Bakulu) e arrie o agrado de ${guardiansNames} pedindo perdão de falhas e alinhamento de guarda.`
    });
  } else {
    priorityOrder.push({
      step: 2,
      title: '2º Passo — Confirmação dos Guardiões de Raiz (7ª Caída)',
      instruction: `Firme o ponto e o padê de confirmação para ${guardiansNames} no fundamento de ${k7.name} ➔ ${k7Target.name}, consolidando a força da sua coroa.`
    });
  }

  const materialOrLoveNeg = c3.maioral === 'negative' ? c3 : c2.maioral === 'negative' ? c2 : c6;
  const targetCaidaNum = materialOrLoveNeg.fallNumber;
  const targetCaidaKingdom = oracleKingdoms[materialOrLoveNeg.openCowries];

  priorityOrder.push({
    step: 3,
    title: `3º Passo — Movimentação de Caminho (${targetCaidaNum}ª Caída — ${targetCaidaKingdom.name})`,
    instruction:
      materialOrLoveNeg.maioral === 'negative'
        ? `Com o corpo limpo e a coroa firmada, execute o trabalho específico da ${targetCaidaNum}ª Caída em ${targetCaidaKingdom.name} para destravar o campo prático e virar o ponto para a vitória.`
        : `Finalize entregando a Firmeza de Abertura da ${targetCaidaNum}ª Caída em ${targetCaidaKingdom.name}, imantando as moedas e pedidos para acelerar os resultados materiais e afetivos.`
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
  const openCowries = Math.floor(Math.random() * 7) + 1;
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
